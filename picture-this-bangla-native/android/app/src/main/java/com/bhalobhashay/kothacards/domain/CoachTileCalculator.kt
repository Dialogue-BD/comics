package com.bhalobhashay.kothacards.domain

import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.util.LruCache
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

/**
 * Exact Kotlin port of `computeCoachTiles(img)` from `index.html`.
 * Measures the title bottom and the ink bounding box inside each of the 6 template cells
 * `[[1,8],[51,8],[1,32],[51,32],[1,56],[51,56]]` (48% x 24%) so Coach Me! can hide the
 * printed word list and display all 6 pictures at a uniform scale below the title.
 */
object CoachTileCalculator {

    data class NormalizedRect(
        val left: Float,
        val top: Float,
        val width: Float,
        val height: Float
    )

    data class TileGeometry(
        val panelTopFraction: Float,
        val tileRects: List<NormalizedRect>,
        val cropRects: List<NormalizedRect>
    )

    private val TEMPLATE_CELLS = listOf(
        1 to 8,
        51 to 8,
        1 to 32,
        51 to 32,
        1 to 56,
        51 to 56
    )

    private val cache = LruCache<String, TileGeometry>(64)

    fun getOrCompute(key: String, bitmapLoader: () -> Bitmap?): TileGeometry {
        cache.get(key)?.let { return it }
        val bmp = bitmapLoader() ?: return fallbackGeometry()
        val geom = computeFromBitmap(bmp)
        cache.put(key, geom)
        return geom
    }

    fun decodeSampledBitmapForMeasurement(pathOrBytes: Any): Bitmap? {
        return try {
            when (pathOrBytes) {
                is String -> {
                    val opts = BitmapFactory.Options().apply { inJustDecodeBounds = true }
                    BitmapFactory.decodeFile(pathOrBytes, opts)
                    opts.inSampleSize = calculateInSampleSize(opts.outWidth, 412)
                    opts.inJustDecodeBounds = false
                    BitmapFactory.decodeFile(pathOrBytes, opts)
                }
                is ByteArray -> {
                    val opts = BitmapFactory.Options().apply { inJustDecodeBounds = true }
                    BitmapFactory.decodeByteArray(pathOrBytes, 0, pathOrBytes.size, opts)
                    opts.inSampleSize = calculateInSampleSize(opts.outWidth, 412)
                    opts.inJustDecodeBounds = false
                    BitmapFactory.decodeByteArray(pathOrBytes, 0, pathOrBytes.size, opts)
                }
                else -> null
            }
        } catch (_: Throwable) {
            null
        }
    }

    private fun calculateInSampleSize(srcWidth: Int, targetWidth: Int): Int {
        var inSampleSize = 1
        if (srcWidth > targetWidth * 2) {
            var half = srcWidth / 2
            while (half / inSampleSize >= targetWidth) {
                inSampleSize *= 2
                half = srcWidth / 2
            }
        }
        return inSampleSize
    }

    fun computeFromBitmap(source: Bitmap): TileGeometry {
        val w = 412
        val h = max(1, (w.toFloat() * source.height / max(1, source.width)).roundToInt())
        val scaled = if (source.width == w && source.height == h) {
            source
        } else {
            Bitmap.createScaledBitmap(source, w, h, true)
        }
        val pixels = IntArray(w * h)
        scaled.getPixels(pixels, 0, w, 0, 0, w, h)
        if (scaled !== source) scaled.recycle()

        val ink = BooleanArray(w * h)
        for (i in pixels.indices) {
            val c = pixels[i]
            val r = (c shr 16) and 0xFF
            val g = (c shr 8) and 0xFF
            val b = c and 0xFF
            ink[i] = (r * 0.299f + g * 0.587f + b * 0.114f) < 235f
        }

        fun rowHasInk(y: Int, x0: Int, x1: Int): Boolean {
            val base = y * w
            for (x in x0 until x1) {
                if (ink[base + x]) return true
            }
            return false
        }

        val px0 = (w * 0.095f).roundToInt()
        val px1 = (w * 0.905f).roundToInt()
        val gapRows = max(2, (h * 0.01f).roundToInt())
        val maxTitle = (h * 0.14f).roundToInt().coerceAtMost(h)

        var y = 0
        while (y < maxTitle && !rowHasInk(y, px0, px1)) y++
        var titleBottom = y
        var blank = 0
        while (y < maxTitle) {
            if (rowHasInk(y, px0, px1)) {
                titleBottom = y + 1
                blank = 0
            } else {
                blank++
                if (blank >= gapRows) break
            }
            y++
        }
        if (titleBottom > h * 0.105f || titleBottom < h * 0.02f) {
            titleBottom = (h * 0.075f).roundToInt()
        }

        data class Box(
            val zx0: Int, val zy0: Int, val zx1: Int, val zy1: Int,
            val bx0: Float, val by0: Float, val bx1: Float, val by1: Float
        )

        val boxes = TEMPLATE_CELLS.mapIndexed { index, (leftPct, topPct) ->
            val zx0 = (w * leftPct / 100f).roundToInt()
            val zx1 = (w * (leftPct + 48) / 100f).roundToInt().coerceAtMost(w)
            var zy0 = (h * topPct / 100f).roundToInt()
            val zy1 = (h * (topPct + 24) / 100f).roundToInt().coerceAtMost(h)
            if (index < 2) zy0 = max(zy0, titleBottom + (h * 0.005f).roundToInt())

            var bx0 = zx1
            var by0 = zy1
            var bx1 = zx0
            var by1 = zy0
            for (yy in zy0 until zy1) {
                val base = yy * w
                for (xx in zx0 until zx1) {
                    if (!ink[base + xx]) continue
                    if (xx < bx0) bx0 = xx
                    if (xx >= bx1) bx1 = xx + 1
                    if (yy < by0) by0 = yy
                    if (yy >= by1) by1 = yy + 1
                }
            }
            if (bx1 <= bx0 || by1 <= by0) {
                bx0 = zx0
                by0 = zy0
                bx1 = zx1
                by1 = zy1
            }
            Box(
                zx0 = zx0, zy0 = zy0, zx1 = zx1, zy1 = zy1,
                bx0 = max(zx0.toFloat(), bx0 - w * 0.01f),
                by0 = max(zy0.toFloat(), by0 - h * 0.008f),
                bx1 = min(zx1.toFloat(), bx1 + w * 0.01f),
                by1 = min(zy1.toFloat(), by1 + h * 0.008f)
            )
        }

        val cw = boxes.maxOf { it.bx1 - it.bx0 }
        val ch = boxes.maxOf { it.by1 - it.by0 }

        val panelTop = titleBottom + h * 0.006f
        val areaTop = panelTop + h * 0.008f
        val areaH = h * 0.99f - areaTop
        val scale = min(min((w * 0.475f) / cw, (areaH - 2f * h * 0.012f) / 3f / ch), 1.9f)
        val tileW = cw * scale
        val tileH = ch * scale
        val gapX = (w * 0.97f - 2f * tileW) / 3f
        val gapY = (areaH - 3f * tileH) / 4f

        val tileRects = ArrayList<NormalizedRect>(6)
        val cropRects = ArrayList<NormalizedRect>(6)
        boxes.forEachIndexed { index, box ->
            val cropX = min(max((box.bx0 + box.bx1 - cw) / 2f, box.zx0.toFloat()), box.zx1 - cw)
            val cropY = min(max((box.by0 + box.by1 - ch) / 2f, box.zy0.toFloat()), box.zy1 - ch)
            val col = index % 2
            val row = index / 2
            tileRects += NormalizedRect(
                left = (w * 0.015f + gapX + col * (tileW + gapX)) / w,
                top = (areaTop + gapY + row * (tileH + gapY)) / h,
                width = tileW / w,
                height = tileH / h
            )
            cropRects += NormalizedRect(
                left = (cropX / w).coerceIn(0f, 1f),
                top = (cropY / h).coerceIn(0f, 1f),
                width = (cw / w).coerceIn(0.01f, 1f),
                height = (ch / h).coerceIn(0.01f, 1f)
            )
        }

        return TileGeometry(
            panelTopFraction = (panelTop / h).coerceIn(0.05f, 0.15f),
            tileRects = tileRects,
            cropRects = cropRects
        )
    }

    fun fallbackGeometry(): TileGeometry {
        val rects = TEMPLATE_CELLS.map { (l, t) ->
            NormalizedRect(l / 100f, t / 100f, 0.48f, 0.24f)
        }
        return TileGeometry(panelTopFraction = 0.075f, tileRects = rects, cropRects = rects)
    }
}
