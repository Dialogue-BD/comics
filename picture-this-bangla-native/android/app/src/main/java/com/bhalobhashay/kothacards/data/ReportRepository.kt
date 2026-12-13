package com.bhalobhashay.kothacards.data

import android.content.Context
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import kotlinx.serialization.encodeToString
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import java.io.File

sealed interface ReportSubmitOutcome {
    data class Sent(val reportId: Long?) : ReportSubmitOutcome
    data object QueuedOffline : ReportSubmitOutcome
    data class Rejected(val message: String) : ReportSubmitOutcome
}

class ReportRepository(
    context: Context,
    private val httpClient: OkHttpClient
) {
    private val queueFile = File(context.filesDir, "ptb_report_queue.json")
    private val jsonMediaType = "application/json; charset=utf-8".toMediaType()

    suspend fun submitReport(
        payload: ReportPayload,
        baseOrigin: String = "https://bhalo-bhashay.com"
    ): ReportSubmitOutcome = withContext(Dispatchers.IO) {
        val url = "${baseOrigin.trimEnd('/')}/api/ptb/report"
        val bodyText = JsDataParser.json.encodeToString(payload)
        try {
            val reply = postJson(url, bodyText)
            ReportSubmitOutcome.Sent(reply.id)
        } catch (err: HttpRejectedException) {
            ReportSubmitOutcome.Rejected(err.message ?: "Request failed")
        } catch (_: Throwable) {
            enqueue(payload)
            ReportSubmitOutcome.QueuedOffline
        }
    }

    suspend fun flushQueuedReports(
        baseOrigin: String = "https://bhalo-bhashay.com"
    ): Int = withContext(Dispatchers.IO) {
        val current = loadQueue()
        if (current.isEmpty()) return@withContext 0
        val url = "${baseOrigin.trimEnd('/')}/api/ptb/report"
        val remaining = mutableListOf<ReportPayload>()
        var sentCount = 0
        for (payload in current) {
            try {
                postJson(url, JsDataParser.json.encodeToString(payload))
                sentCount++
            } catch (_: HttpRejectedException) {
                // Drop invalid payload rejected by server with 4xx
            } catch (_: Throwable) {
                remaining += payload
            }
        }
        saveQueue(remaining)
        sentCount
    }

    fun queuedCount(): Int = loadQueue().size

    private fun postJson(url: String, jsonBody: String): ReportSubmitReply {
        val req = Request.Builder()
            .url(url)
            .post(jsonBody.toRequestBody(jsonMediaType))
            .build()
        httpClient.newCall(req).execute().use { resp ->
            val raw = resp.body?.string().orEmpty()
            val parsed = try {
                if (raw.isNotBlank()) JsDataParser.json.decodeFromString<ReportSubmitReply>(raw)
                else ReportSubmitReply()
            } catch (_: Throwable) {
                ReportSubmitReply()
            }
            if (!resp.isSuccessful) {
                throw HttpRejectedException(parsed.error ?: "HTTP ${resp.code}")
            }
            return parsed
        }
    }

    @Synchronized
    private fun enqueue(payload: ReportPayload) {
        val next = (loadQueue() + payload).takeLast(20)
        saveQueue(next)
    }

    @Synchronized
    private fun loadQueue(): List<ReportPayload> {
        if (!queueFile.isFile) return emptyList()
        return try {
            JsDataParser.json.decodeFromString(queueFile.readText(Charsets.UTF_8))
        } catch (_: Throwable) {
            emptyList()
        }
    }

    @Synchronized
    private fun saveQueue(items: List<ReportPayload>) {
        if (items.isEmpty()) {
            queueFile.delete()
        } else {
            queueFile.writeText(JsDataParser.json.encodeToString(items), Charsets.UTF_8)
        }
    }

    private class HttpRejectedException(message: String) : Exception(message)
}
