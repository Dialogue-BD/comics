package com.bhalobhashay.kothacards

import com.bhalobhashay.kothacards.data.CardEntry
import com.bhalobhashay.kothacards.data.RandomDeckQueue
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class RandomDeckQueueTest {

    private fun sampleCards(count: Int): List<CardEntry> {
        return (1..count).map { i ->
            CardEntry(
                id = "card-$i",
                number = i,
                title = "Card $i",
                front = "pages/$i-front.jpg",
                back = "pages/$i-back.jpg"
            )
        }
    }

    @Test
    fun drawsTrulyVariedRandomSequencesAndPrefetchesLookahead() {
        val cards = sampleCards(40)
        val sequences = (1..3).map {
            val queue = RandomDeckQueue(lookaheadSize = 4)
            var current = 0
            val prefetched = mutableListOf<Int>()
            val seq = (1..12).map {
                val next = queue.nextRandomIndex(
                    cards = cards,
                    currentIndex = current,
                    isOnline = true,
                    isLocallyReady = { true },
                    onNewCardQueued = { idx, _ -> prefetched += idx }
                )
                assertNotEquals("Should never immediately repeat current card", current, next)
                current = next
                next
            }
            assertTrue("Lookahead queue should trigger prefetching", prefetched.isNotEmpty())
            assertTrue("Lookahead queue should keep upcoming items", queue.peekUpcoming().isNotEmpty())
            seq
        }

        // Three fresh runs with SecureRandom must not produce identical predetermined orders
        assertTrue(
            "Expected varied random sequences across independent sessions: $sequences",
            sequences.toSet().size > 1
        )
    }

    @Test
    fun offlineFallbackDrawsOnlyFromCachedPool() {
        val cards = sampleCards(30)
        val cachedIds = setOf("card-1", "card-5", "card-12", "card-24", "card-29")
        val queue = RandomDeckQueue(lookaheadSize = 3)
        var current = 0

        repeat(20) {
            val next = queue.nextRandomIndex(
                cards = cards,
                currentIndex = current,
                isOnline = false,
                isLocallyReady = { cachedIds.contains(it.id) }
            )
            assertTrue(
                "Offline draw picked uncached card ${cards[next].id}",
                cachedIds.contains(cards[next].id)
            )
            assertNotEquals(current, next)
            current = next
        }

        assertTrue(queue.lastPoolStats.offlineFiltered)
        assertEquals(5, queue.lastPoolStats.eligible)
        assertEquals(30, queue.lastPoolStats.total)

        // When back online, offlineFiltered clears on refill
        queue.warmQueue(cards, current, isOnline = true, isLocallyReady = { cachedIds.contains(it.id) })
        assertFalse(queue.lastPoolStats.offlineFiltered)
        assertEquals(30, queue.lastPoolStats.eligible)
    }
}
