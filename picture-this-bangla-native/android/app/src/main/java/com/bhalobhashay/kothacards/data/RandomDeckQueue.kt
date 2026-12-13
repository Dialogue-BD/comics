package com.bhalobhashay.kothacards.data

import java.security.SecureRandom

/**
 * Runtime-randomized lookahead queue for the "New card" (shuffle) button.
 *
 * Guarantees:
 * - Uses [SecureRandom] dynamically on every draw — NEVER uses a fixed seed or
 *   deterministic successor mapping (so card A never predictably precedes card B).
 * - Maintains a lookahead buffer of `lookaheadSize` upcoming card indices so the
 *   UI can prefetch front/back images and word audio before the user taps "New card".
 * - Avoids immediate repeats across consecutive draws using a short recent-history buffer.
 * - Smart cached-pool fallback: when offline, draws exclusively from locally ready cards
 *   in the active theme so the user never lands on a broken/blank card.
 */
class RandomDeckQueue(
    private val lookaheadSize: Int = 4,
    private val random: SecureRandom = SecureRandom()
) {
    private val queue = ArrayDeque<Int>()
    private val recentIds = ArrayDeque<String>()

    var lastPoolStats: PoolStats = PoolStats(eligible = 0, total = 0, offlineFiltered = false)
        private set

    data class PoolStats(
        val eligible: Int,
        val total: Int,
        val offlineFiltered: Boolean
    )

    fun reset() {
        queue.clear()
        recentIds.clear()
    }

    fun peekUpcoming(): List<Int> = queue.toList()

    /**
     * Draws the next random card index in [cards] (different from [currentIndex] when possible)
     * and refills the lookahead queue. Calls [onNewCardQueued] for newly selected lookahead cards
     * so callers can prefetch them in the background.
     */
    fun nextRandomIndex(
        cards: List<CardEntry>,
        currentIndex: Int,
        isOnline: Boolean,
        isLocallyReady: (CardEntry) -> Boolean,
        onNewCardQueued: (Int, CardEntry) -> Unit = { _, _ -> }
    ): Int {
        if (cards.isEmpty()) return 0
        if (cards.size == 1) {
            lastPoolStats = PoolStats(eligible = 1, total = 1, offlineFiltered = false)
            return 0
        }

        // Prune queued entries that became invalid or unavailable when offline
        val validQueued = queue.filter { idx ->
            idx in cards.indices && idx != currentIndex && (isOnline || isLocallyReady(cards[idx]))
        }
        queue.clear()
        queue.addAll(validQueued)

        if (currentIndex in cards.indices) {
            recordRecent(cards[currentIndex].id, maxHistory = (cards.size / 3).coerceIn(1, 20))
        }

        // Ensure head exists
        if (queue.isEmpty()) {
            refillQueue(cards, currentIndex, isOnline, isLocallyReady, onNewCardQueued)
        }

        val picked = if (queue.isNotEmpty()) {
            queue.removeFirst()
        } else {
            // Absolute fallback if only 1 card is ready offline
            currentIndex.coerceIn(cards.indices)
        }

        if (picked in cards.indices) {
            recordRecent(cards[picked].id, maxHistory = (cards.size / 3).coerceIn(1, 20))
        }

        refillQueue(cards, picked, isOnline, isLocallyReady, onNewCardQueued)
        return picked
    }

    fun warmQueue(
        cards: List<CardEntry>,
        currentIndex: Int,
        isOnline: Boolean,
        isLocallyReady: (CardEntry) -> Boolean,
        onNewCardQueued: (Int, CardEntry) -> Unit = { _, _ -> }
    ) {
        if (cards.size <= 1) return
        val validQueued = queue.filter { idx ->
            idx in cards.indices && idx != currentIndex && (isOnline || isLocallyReady(cards[idx]))
        }
        queue.clear()
        queue.addAll(validQueued)
        refillQueue(cards, currentIndex, isOnline, isLocallyReady, onNewCardQueued)
    }

    private fun refillQueue(
        cards: List<CardEntry>,
        activeIndex: Int,
        isOnline: Boolean,
        isLocallyReady: (CardEntry) -> Boolean,
        onNewCardQueued: (Int, CardEntry) -> Unit
    ) {
        val readyIndices = if (isOnline) {
            cards.indices.toList()
        } else {
            cards.indices.filter { isLocallyReady(cards[it]) }
        }
        val poolIndices = readyIndices.ifEmpty { cards.indices.toList() }
        lastPoolStats = PoolStats(
            eligible = readyIndices.size,
            total = cards.size,
            offlineFiltered = !isOnline && readyIndices.size < cards.size
        )

        val targetDepth = minOf(lookaheadSize, maxOf(1, poolIndices.size - 1))
        while (queue.size < targetDepth) {
            val excluded = buildSet {
                add(activeIndex)
                addAll(queue)
            }
            var candidates = poolIndices.filter { idx ->
                idx !in excluded && !recentIds.contains(cards[idx].id)
            }
            if (candidates.isEmpty()) {
                candidates = poolIndices.filter { it !in excluded }
            }
            if (candidates.isEmpty()) break

            val chosen = candidates[random.nextInt(candidates.size)]
            queue.addLast(chosen)
            onNewCardQueued(chosen, cards[chosen])
        }
    }

    private fun recordRecent(cardId: String, maxHistory: Int) {
        if (recentIds.contains(cardId)) return
        recentIds.addLast(cardId)
        while (recentIds.size > maxHistory) {
            recentIds.removeFirst()
        }
    }
}
