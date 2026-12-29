package com.officeros

import org.junit.Assert.*
import org.junit.Test
import java.io.File
import kotlin.math.abs

val CONTENT = JSON.decodeFromString<Content>(File("src/main/assets/content.json").readText())

class LogicTest {
    @Test fun calculatorMatchesTheWebApp() {
        val L = JSON.decodeFromString<List<List<String>>>(javaClass.getResource("/calc.json")!!.readText())
        val bad = L.mapNotNull { (k, want) -> val c = Calc(); k.split(" ").forEach(c::press); if (c.shown == want || (want == "-0" && c.shown == "0")) null else "$k → ${c.shown}, web $want" }
        assertTrue("${bad.size} of ${L.size}: ${bad.take(8)}", bad.isEmpty())
    }
    @Test fun lcd() { assertEquals("12,34,567".replace("12,34", "1,234"), Calc.lcd("1234567")); assertEquals("-1,234.5", Calc.lcd("-1234.5")); assertEquals("Error", Calc.lcd("Error")) }
    @Test fun everyQuestionCanBeAnsweredAndExplained() {
        assertEquals(100, CONTENT.questions.size); assertEquals(74, CONTENT.classes.size)
        CONTENT.questions.forEach { q ->
            assertTrue(q.id, q.c in CONTENT.klass)
            if (q.typed) {
                assertTrue(q.id, q.right(Ans(q.show))); q.slips.forEach { s -> val a = Ans(s.v.toBigDecimal().toPlainString()); assertFalse(q.id, q.right(a)); assertTrue(q.id, q.reason(a).isNotEmpty()) }
            } else q.opts.indices.forEach { k -> val a = Ans("$k"); assertEquals(q.id, k == q.a, q.right(a)); if (k != q.a) assertTrue(q.id, q.reason(a).isNotEmpty()) }
            q.keys?.let { val c = Calc(); it.split(" ").forEach(c::press); if (q.typed) assertTrue(q.id, listOf(c.value, c.value / 1e5, -c.value, 1 / c.value).any { v -> abs(v - q.ans) <= q.tol }) }
        }
    }
    @Test fun aWholePaper() {
        val st = Store(CONTENT, Saved()); st.start("full"); assertEquals(120 * 60, st.run("full")!!.left); assertNull(st.waiting())
        val qs = st.questions(st.run("full")!!)
        qs.forEachIndexed { i, q -> val good = i % 3 != 0; st.answer("full", i) { it.copy(v = if (q.typed) (if (good) q.show else "0.001") else if (good) "${q.a}" else "${(q.a + 1) % 4}", sure = i % 2 == 0) } }
        assertEquals("full", st.waiting()); st.finish("full"); assertEquals(66, st.score(st.run("full")!!)); assertEquals(66, st.s.lasts["full"]); assertEquals(34, st.s.deck.size); assertEquals(100, st.byModule(st.run("full")!!).sumOf { it.third }); assertNotNull(st.weakest())
        assertEquals(34, st.due().size); val k = st.due().first(); st.grade(k, true, true); assertEquals(33, st.due().size); assertEquals(today() + 1, st.s.cards[k.id]!!.d)
        st.grade(k, true, true); assertEquals(today() + 3, st.s.cards[k.id]!!.d); st.grade(k, false, true); assertTrue(st.isDue(k)); st.grade(k, true, false); assertEquals(today() + 1, st.s.cards[k.id]!!.d)
        val back = JSON.decodeFromString<Saved>(JSON.encodeToString(st.s)); assertEquals(st.s, back)
    }
    @Test fun aFinishedClassBringsItsCards() { val st = Store(CONTENT, Saved()); assertEquals("A00", st.next()!!.id); st.at("A00", 700); assertEquals("A00", st.going()!!.id); assertTrue(st.due().isEmpty()); st.done("A00", true); assertEquals(CONTENT.deck["A00"]!!.size, st.due().size); assertEquals("A01", st.next()!!.id); assertEquals(1, st.s.days.size) }
    @Test fun aRunWhoseQuestionIsGoneIsDropped() { val st = Store(CONTENT, Saved(runs = mapOf("ten" to Run(listOf("gone"), false, 60)))); assertNull(st.run("ten")); assertNull(st.waiting()) }
}
