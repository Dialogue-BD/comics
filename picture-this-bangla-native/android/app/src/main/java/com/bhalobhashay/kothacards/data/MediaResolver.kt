package com.bhalobhashay.kothacards.data

import android.content.Context
import android.net.ConnectivityManager
import android.net.Network
import android.net.NetworkCapabilities
import android.net.Uri
import coil.ImageLoader
import coil.request.CachePolicy
import coil.request.ImageRequest
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import okhttp3.OkHttpClient
import okhttp3.Request
import java.io.File
import java.util.concurrent.TimeUnit

/**
 * 3-tier offline-first media resolver:
 *   1. Permanent offline storage (`filesDir/kotha_offline/<relPath>`) & disk cache (`cacheDir/kotha_media/<relPath>`)
 *   2. Bundled APK assets (`assets/kotha/<relPath>`) — O(1) indexed at startup
 *   3. Remote streaming from `remoteBaseUrl` (https://bhalo-bhashay.com/kotha-cards/) with atomic disk caching
 */
class MediaResolver(
    private val context: Context,
    val imageLoader: ImageLoader,
    val httpClient: OkHttpClient = defaultHttpClient()
) {
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)

    private val offlineRoot = File(context.filesDir, "kotha_offline").apply { mkdirs() }
    private val cacheRoot = File(context.cacheDir, "kotha_media").apply { mkdirs() }

    private val _isOnline = MutableStateFlow(checkCurrentConnectivity())
    val isOnline: StateFlow<Boolean> = _isOnline.asStateFlow()

    @Volatile
    var remoteBaseUrl: String = "https://bhalo-bhashay.com/kotha-cards"

    private val bundledAssets: Set<String> by lazy { indexBundledAssets() }

    private val connectivityManager =
        context.getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager

    init {
        registerConnectivityListener()
        scope.launch { bundledAssets }
    }

    private fun registerConnectivityListener() {
        val cm = connectivityManager ?: return
        try {
            cm.registerDefaultNetworkCallback(object : ConnectivityManager.NetworkCallback() {
                override fun onAvailable(network: Network) {
                    _isOnline.value = true
                }

                override fun onLost(network: Network) {
                    _isOnline.value = checkCurrentConnectivity()
                }

                override fun onCapabilitiesChanged(network: Network, caps: NetworkCapabilities) {
                    _isOnline.value = caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
                }
            })
        } catch (_: Throwable) {
            // Fallback to polling checkCurrentConnectivity()
        }
    }

    fun checkCurrentConnectivity(): Boolean {
        val cm = connectivityManager ?: return true
        val net = cm.activeNetwork ?: return false
        val caps = cm.getNetworkCapabilities(net) ?: return false
        return caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
    }

    private fun indexBundledAssets(): Set<String> {
        val set = HashSet<String>(4096)
        val flatFolders = listOf("pages", "audio", "title-audio", "question-audio", "nurturer-audio")
        val am = context.assets
        for (folder in flatFolders) {
            val files = try {
                am.list("kotha/$folder")
            } catch (_: Throwable) {
                null
            } ?: continue
            for (name in files) {
                set.add("$folder/$name")
            }
        }
        fun walkBrand(prefix: String) {
            val children = try {
                am.list(prefix)
            } catch (_: Throwable) {
                null
            } ?: return
            if (children.isEmpty()) {
                if (prefix.startsWith("kotha/")) {
                    set.add(prefix.removePrefix("kotha/"))
                }
            } else {
                for (child in children) {
                    walkBrand("$prefix/$child")
                }
            }
        }
        walkBrand("kotha/brand")
        return set
    }

    fun stripQuery(pathWithQuery: String): String {
        return pathWithQuery.substringBefore('?').trimStart('/')
    }

    fun offlineFile(relPath: String): File = File(offlineRoot, stripQuery(relPath))

    fun cacheFile(relPath: String): File = File(cacheRoot, stripQuery(relPath))

    fun isBundled(relPath: String): Boolean = bundledAssets.contains(stripQuery(relPath))

    fun isLocallyAvailable(relPath: String): Boolean {
        if (relPath.isBlank()) return false
        val clean = stripQuery(relPath)
        return offlineFile(clean).isFile || cacheFile(clean).isFile || bundledAssets.contains(clean)
    }

    fun isCardLocallyReady(card: CardEntry): Boolean {
        return isLocallyAvailable(card.front) && isLocallyAvailable(card.back)
    }

    /**
     * Returns an immediately usable Uri or asset string for Coil image rendering:
     * local file:// if cached/pinned, file:///android_asset/kotha/... if bundled, or remote https:// URL.
     */
    fun imageModel(pathWithQuery: String): Any {
        val clean = stripQuery(pathWithQuery)
        val pinned = offlineFile(clean)
        if (pinned.isFile) return pinned
        val cached = cacheFile(clean)
        if (cached.isFile) return cached
        if (bundledAssets.contains(clean)) return "file:///android_asset/kotha/$clean"
        return remoteUrl(pathWithQuery)
    }

    fun remoteUrl(pathWithQuery: String): String {
        val trimmed = pathWithQuery.trimStart('/')
        return "${remoteBaseUrl.trimEnd('/')}/$trimmed"
    }

    /**
     * Resolves an audio clip to a playable local/remote Uri.
     * If not bundled or cached locally, downloads & caches it atomically on IO dispatcher when online.
     */
    suspend fun resolvePlayableAudioUri(pathWithQuery: String): Uri? = withContext(Dispatchers.IO) {
        if (pathWithQuery.isBlank()) return@withContext null
        val clean = stripQuery(pathWithQuery)
        val pinned = offlineFile(clean)
        if (pinned.isFile && pinned.length() > 0) return@withContext Uri.fromFile(pinned)

        val cached = cacheFile(clean)
        if (cached.isFile && cached.length() > 0) return@withContext Uri.fromFile(cached)

        if (bundledAssets.contains(clean)) {
            return@withContext Uri.parse("asset:///kotha/$clean")
        }

        val downloaded = downloadToFile(remoteUrl(pathWithQuery), cached)
        if (downloaded) Uri.fromFile(cached) else null
    }

    /**
     * Resolves an image file on disk (copying bundled asset to cache if needed for Bitmap pixel inspection).
     */
    suspend fun resolveLocalImageFile(pathWithQuery: String): File? = withContext(Dispatchers.IO) {
        val clean = stripQuery(pathWithQuery)
        val pinned = offlineFile(clean)
        if (pinned.isFile && pinned.length() > 0) return@withContext pinned

        val cached = cacheFile(clean)
        if (cached.isFile && cached.length() > 0) return@withContext cached

        if (bundledAssets.contains(clean)) {
            cached.parentFile?.mkdirs()
            val tmp = File(cached.parentFile, "${cached.name}.tmp")
            return@withContext try {
                context.assets.open("kotha/$clean").use { input ->
                    tmp.outputStream().use { output -> input.copyTo(output) }
                }
                if (tmp.renameTo(cached)) cached else tmp
            } catch (_: Throwable) {
                tmp.delete()
                null
            }
        }

        if (downloadToFile(remoteUrl(pathWithQuery), cached)) cached else null
    }

    fun prefetchCardAsync(
        card: CardEntry,
        audioIndex: AudioIndexFile,
        questionRecord: QuestionCardRecord? = null,
        includeExtraAudio: Boolean = false
    ) {
        scope.launch {
            prefetchImage(card.front)
            prefetchImage(card.back)
            val version = audioIndex.version
            if (audioIndex.titles.ids.contains(card.id)) {
                prefetchAudio("title-audio/${Uri.encode(card.id)}.mp3?v=$version")
            }
            for (item in card.items) {
                if (audioIndex.ids.contains(item.id)) {
                    prefetchAudio("audio/${Uri.encode(item.id)}.mp3?v=$version")
                }
            }
            if (includeExtraAudio && questionRecord != null) {
                for (qId in questionRecord.ids) {
                    if (audioIndex.questions.ids.contains(qId)) {
                        prefetchAudio("question-audio/${Uri.encode(qId)}.mp3?v=$version")
                    }
                }
            }
        }
    }

    suspend fun prefetchImage(pathWithQuery: String) = withContext(Dispatchers.IO) {
        if (pathWithQuery.isBlank()) return@withContext
        val clean = stripQuery(pathWithQuery)
        if (!isLocallyAvailable(clean) && isOnline.value) {
            downloadToFile(remoteUrl(pathWithQuery), cacheFile(clean))
        }
        val req = ImageRequest.Builder(context)
            .data(imageModel(pathWithQuery))
            .memoryCachePolicy(CachePolicy.ENABLED)
            .diskCachePolicy(CachePolicy.ENABLED)
            .build()
        imageLoader.enqueue(req)
    }

    suspend fun prefetchAudio(pathWithQuery: String) = withContext(Dispatchers.IO) {
        if (pathWithQuery.isBlank()) return@withContext
        val clean = stripQuery(pathWithQuery)
        if (isLocallyAvailable(clean) || !isOnline.value) return@withContext
        downloadToFile(remoteUrl(pathWithQuery), cacheFile(clean))
    }

    suspend fun downloadToOfflinePack(pathWithQuery: String): Boolean = withContext(Dispatchers.IO) {
        val clean = stripQuery(pathWithQuery)
        val dst = offlineFile(clean)
        if (dst.isFile && dst.length() > 0) return@withContext true
        if (bundledAssets.contains(clean)) return@withContext true
        val cached = cacheFile(clean)
        if (cached.isFile && cached.length() > 0) {
            dst.parentFile?.mkdirs()
            return@withContext try {
                cached.copyTo(dst, overwrite = true)
                true
            } catch (_: Throwable) {
                false
            }
        }
        downloadToFile(remoteUrl(pathWithQuery), dst)
    }

    private fun downloadToFile(url: String, target: File): Boolean {
        if (!isOnline.value) return false
        target.parentFile?.mkdirs()
        val tmp = File(target.parentFile, "${target.name}.part.${System.nanoTime()}")
        return try {
            val req = Request.Builder().url(url).build()
            httpClient.newCall(req).execute().use { resp ->
                if (!resp.isSuccessful) return false
                val body = resp.body ?: return false
                tmp.outputStream().use { out ->
                    body.byteStream().copyTo(out)
                }
            }
            if (target.exists()) target.delete()
            if (tmp.renameTo(target)) true else {
                tmp.copyTo(target, overwrite = true)
                tmp.delete()
                true
            }
        } catch (_: Throwable) {
            tmp.delete()
            false
        }
    }

    fun totalCacheBytes(): Long {
        fun dirSize(dir: File): Long {
            if (!dir.exists()) return 0L
            return dir.walkTopDown().filter { it.isFile }.sumOf { it.length() }
        }
        return dirSize(cacheRoot) + dirSize(offlineRoot)
    }

    fun clearAllCachedMedia() {
        cacheRoot.deleteRecursively()
        cacheRoot.mkdirs()
        offlineRoot.deleteRecursively()
        offlineRoot.mkdirs()
        imageLoader.memoryCache?.clear()
    }

    companion object {
        fun defaultHttpClient(): OkHttpClient {
            return OkHttpClient.Builder()
                .connectTimeout(12, TimeUnit.SECONDS)
                .readTimeout(20, TimeUnit.SECONDS)
                .build()
        }
    }
}
