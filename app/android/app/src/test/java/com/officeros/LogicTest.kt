package com.officeros

import org.junit.Assert.*
import org.junit.Test
import java.io.File
import kotlin.math.abs

val CONTENT = JSON.decodeFromString<Content>(File("src/main/assets/content.json").readText())

/** A made-up pack of a paid subject, built from BFM's own questions. */
fun fakePack(sub: String = "abm"): Pack { val cl = CONTENT.courses.first { it.id == sub }.classes
    val q = CONTENT.questions.mapIndexed { i, q -> val m = cl.filter { it.m == "ABCD"[i % 4].toString() }; q.copy(id = "$sub.q$i", c = m[i % m.size].id) }; fun ids(f: (Question) -> Boolean) = q.filter(f).map { it.id }
    return Pack(1, q, mapOf("full" to q.map { it.id }, "full2" to q.reversed().map { it.id }, "full3" to q.map { it.id }, "full4" to q.map { it.id }, "cases" to q.take(20).map { it.id }, "ten" to q.take(10).map { it.id }, "quiz.$sub.A01" to q.take(5).map { it.id }) + MODS.flatMap { m -> listOf("mod$m" to ids { it.module == m }, "mod${m}2" to ids { it.module == m }.reversed()) })
}
/** A bank pack: the real one if tools/app/bank_pack.py has just made it, else one made up here (the questions never lie in this repo). */
fun bankPack(real: Boolean = false): Pack { val f = File("../../../.cache/packs/bank.json"); if (real && f.exists()) return JSON.decodeFromString(f.readText())
    val q = listOf("M02", "M03", "R17", "R22").flatMap { c -> (0 until 20).map { i -> Ask("$c.$i", c, "$c, number $i: ${i + 2} × 25 = ?", listOf("5", "7", "${(i + 2) * 25}", "9", "11"), 2, "a quarter of a hundred", 20, k = "k${i % 3}", s = mapOf("0" to "a zero lost")) } } + (0 until 20).map { i -> Ask("R01.$i", "R01", "Who lives on floor ${i % 8 + 1}?", listOf("A", "B", "C", "D", "E"), i % 5, "from the top: A B C", 35, set = "Eight people live on eight floors.\nNote ${i / 4}") }
    return Pack(1, emptyList(), emptyMap(), sample = true, bank = Bank(mapOf("M" to "Maths", "R" to "Reasoning"), listOf("M02" to "Adding fast", "M03" to "Multiplying fast", "R01" to "Eight floors", "R17" to "All, some, no", "R22" to "Bigger, smaller").map { (c, t) -> Clazz("bank.$c", c.take(1), c.drop(1).toInt(), t, h = "One way") }, mapOf("M02" to Tip("A chain", "Partners first", "The wrong way", "Never")), listOf(Way("M02", "Two plus", "Three numbers", "1 + 2", listOf("Add"), "3", "So it is", "Look twice")), q,
        listOf(Paper("all", "Two rooms", listOf(Room("Maths", listOf("M"), 1, 5), Room("Reasoning", listOf("R"), 1, 12)))), 110)) }
class LogicTest {
    private fun bench(s: Saved = Saved()) = Store(CONTENT, s, { id -> if (id == BANK) bankPack() else null }).also { it.course(BANK) }
    private fun Store.say(f: (Int, Ask) -> Act) = sit()!!.ids.forEachIndexed { i, id -> act(id) { f(i, bank.by.getValue(id)) } }
    @Test fun theBankSection() {
        val st = bench(); assertEquals("Bank exams", st.c.label); assertEquals(100, st.bank.q.size); assertTrue(st.subjects().none { it.id == BANK }); assertTrue(free("bank.M02") && !free("abm.A02"))
        st.ten(kotlin.random.Random(1)); val x = st.sit()!!; val q = x.ids.map(st.bank.by::getValue); assertEquals(10, q.toSet().size); assertEquals(360, x.hall.left); assertEquals("one set, whole, at the end", 4, q.takeLast(4).map { it.set }.toSet().let { s -> q.count { it.set in s && it.set != null } }); assertEquals(5, q.map { it.c }.toSet().size)
        // 5 right, 2 slow, 1 wrong with a slip, 1 wrong guess, 1 left
        st.say { i, k -> when { i < 5 -> Act(k.a, 9_000); i < 7 -> Act(k.a, 90_000); i == 7 -> Act((k.a + 3) % 5, 9_000); i == 8 -> Act((k.a + 1) % 5, 9_000, guess = true); else -> Act(-1, 5_000) } }
        val m = Sum(q, st.sit()!!.a); assertEquals(7 * 4 - 2, m.marks); assertEquals("6½", quarters(m.marks)); assertEquals(-1, m.won); assertEquals("−¼", quarters(m.won)); assertEquals(1, m.inTime); assertTrue(m.over > 100)
        st.finish(100); assertTrue(st.sit()!!.done); assertEquals(5, st.s.bank.book.size); assertEquals(1, st.s.bank.past.size); assertEquals(0, st.lost(100).size); assertEquals(5, st.lost(101).size); assertEquals(2, st.s.bank.why[q[5].id]); st.finish(100); assertEquals("once only", 1, st.s.bank.past.size)
        st.because(q[9].id, 3); assertEquals(3, st.s.bank.why[q[9].id])
        // the same without a clock leaves the book alone
        st.calm(); assertFalse(st.sit()!!.clock); assertEquals(7, st.sit()!!.was); st.say { _, k -> Act(k.a, 99_000) }; st.finish(100); assertEquals(5, st.s.bank.book.size); assertEquals(1, st.s.bank.past.size); assertEquals(10, st.sit()!!.calm)
        // won back: twice, on two days
        fun win(day: Long) { st.winBack(st.lost(day)); st.say { _, k -> Act(k.a, 1_000) }; st.finish(day) }
        win(101); assertEquals(5, st.s.bank.book.size); assertEquals(0, st.lost(102).size); win(104); assertEquals(0, st.s.bank.book.size); assertTrue(st.s.bank.why.isEmpty())
        // from a file, and from another phone
        val back = JSON.decodeFromString<Saved>(JSON.encodeToString(st.s)); assertEquals(st.s, back); val far = back.copy(bank = back.bank.copy(book = mapOf(q[5].id to Box(0, 9)), ticks = back.bank.ticks - q[5].id, t = 1)); assertTrue("what was won back stays so", join(st.s, far).bank.book.isEmpty()); assertEquals(3, join(st.s, far).bank.past.size)
        st.course("bfm"); assertEquals("BFM", st.c.short); assertEquals(3, st.s.bank.past.size); st.edit { it.copy(course = BANK) }; assertEquals(BANK, st.c.id)
    }
    @Test fun aTopicAndTheRooms() {
        val st = bench(); st.tenOf("M02", kotlin.random.Random(2)); assertEquals(3, st.sit()!!.ids.take(3).map { st.bank.by.getValue(it).k }.toSet().size); assertEquals("Adding fast", st.sit()!!.name)
        val one = st.sit()!!.ids.toSet(); st.say { _, k -> Act(k.a, 1) }; st.finish(); st.tenOf("M02"); assertTrue("new ones first", st.sit()!!.ids.none { it in one }); st.tries("R01"); assertEquals(1, st.sit()!!.ids.map { st.bank.by.getValue(it).set }.toSet().size); st.tenOf("R01"); assertEquals(8, st.sit()!!.ids.size)
        st.exam(st.bank.exams[0]); val x = st.sit()!!; assertEquals(listOf(5, 12), x.halls.map { it.ids.size }); assertTrue(x.halls[1].ids.all { it[0] == 'R' }); st.shut(); assertEquals(1, st.sit()!!.r); assertFalse(st.sit()!!.done); st.shut(); assertTrue(st.sit()!!.done); assertEquals(0, st.s.bank.past.last().marks)
        for (i in 1..200) { val r = kotlin.random.Random(i); st.ten(r); val q = st.sit()!!.ids.map(st.bank.by::getValue); assertEquals(10, q.toSet().size); st.say { _, k -> Act(r.nextInt(-1, 5), r.nextInt(60_000)) }; st.finish(i.toLong()); q.filter { it.set != null }.groupBy { it.set }.values.forEach { assertEquals(4, it.size) } }
        assertEquals(60, st.s.bank.past.size); assertTrue(JSON.encodeToString(st.s.bank).length < 60_000)
        bankPack(true).bank!!.let { b -> assertTrue(b.q.all { it.a in it.o.indices && it.o.size == 5 && it.c in b.of && b.classes.any { k -> k.id == "bank.${it.c}" } }); assertEquals(b.q.size, b.by.size) }
    }
    /** The owner, 2 Jan 2027: the tests were too easy. A test takes questions as hard as the exam and keeps their sets whole; a topic is learned with the easy ones. */
    @Test fun testsAreAsHardAsTheExam() {
        fun ask(c: String, lv: Int, i: Int, set: String? = null) = Ask("$c.$lv.$i", c, "q $i", listOf("1", "2", "3", "4", "5"), 0, "w", 40, k = "k${i % 3}", set = set, lv = lv)
        val q = listOf("M02", "M03", "M04").flatMap { c -> (0 until 30).map { ask(c, it % 3 + 1, it) } + (100 until 130).map { ask(c, 4, it) } } + listOf("R01", "R05").flatMap { c -> (0 until 20).map { ask(c, 2, it, "$c easy ${it / 4}") } + (100 until 150).map { ask(c, 4, it, "$c hard ${it / 5}") } } + (200 until 240).map { ask("R22", 4, it) }
        val b = Bank(mapOf("M" to "Maths", "R" to "Reasoning"), emptyList(), q = q, exams = listOf(Paper("x", "Room", listOf(Room("Reasoning", listOf("R"), 20, 35, 20)))))
        val st = Store(CONTENT, Saved(), { id -> if (id == BANK) Pack(1, emptyList(), emptyMap(), sample = true, bank = b) else null }).also { it.course(BANK) }
        for (i in 1..50) { val r = kotlin.random.Random(i); st.ten(r); var x = st.sit()!!.ids.map(b.by::getValue); assertEquals(10, x.size); assertTrue(x.all { it.lv == 4 }); x.filter { it.set != null }.groupBy { it.set }.values.forEach { assertEquals(5, it.size) }
            st.exam(b.exams[0], r); x = st.sit()!!.ids.map(b.by::getValue); assertEquals(35, x.size); assertEquals(20, x.count { it.set != null }); assertTrue(x.all { it.lv == 4 }) }
        st.tries("R01"); assertTrue(st.sit()!!.ids.map(b.by::getValue).let { x -> x.size == 4 && x.all { it.lv == 2 } }); st.tries("M02"); assertTrue(st.sit()!!.ids.map(b.by::getValue).all { it.lv < 4 }); st.tenOf("R05"); assertEquals(10, st.sit()!!.ids.size)
    }
    @Test fun aSubjectClosesOnItsDay() {
        val now = System.currentTimeMillis() / 1000; var told = emptySet<String>(); val p = Purse(Mine(has = mapOf("abm" to Own(now + 99), "ppb" to Own(now - 1)))) { _, c -> told = c }
        assertTrue(p.open("bfm") && p.open("abm") && !p.open("ppb") && !p.open("brbl")); p.set(Mine(has = mapOf("brbl" to Own(now + 99)))); assertEquals(setOf("abm", "brbl"), told)
        val st = Store(CONTENT, Saved(course = "abm"), { id -> fakePack().takeIf { it.sample || p.open(id) } }); assertTrue(st.c.tests.isEmpty()); p.set(Mine(has = mapOf("abm" to Own(now + 99)))); st.again(); assertTrue(st.c.tests.isNotEmpty())
        assertEquals("the same sum as on our server", "2db5c78f7021eea9ce788b952ccea5ca0bb0f1423d385eee83f775a5f1147c41", account("u1")); assertTrue(sample("abm.A01") && !sample("abm.A01b"))
    }
    @Test fun everySubjectIsThere() {
        assertEquals(listOf("abm", "abfm", "brbl", "ieifs", "ppb", "afm", "rbwm"), CONTENT.courses.map { it.id }); assertTrue(CONTENT.courses.sumOf { it.classes.size } > 800)
        val all = CONTENT.courses.flatMap { it.classes } + CONTENT.classes; assertEquals(all.size, all.map { it.id }.toSet().size); CONTENT.courses.forEach { c -> assertEquals(MODS, c.modules.keys.toList()); assertTrue(c.classes.all { it.id.startsWith(c.id + ".") && it.t.length in 3..66 }) }
    }
    /** Everything here comes from outside, without a new version of the app. */
    @Test fun changedFromOutside() {
        val q = CONTENT.questions.take(6).map { it.id }; val d = 100L; fun day(n: Long) = java.time.LocalDate.ofEpochDay(n).toString()
        val set = Setup(listOf(News("a", "A"), News("b", "B", until = day(d - 1)), News("c", "C", from = day(d + 1)), News("e", "E", course = "abm"), News("f", "F", under = 5), News("g", "G", from = day(d), until = day(d))), listOf(Kind("rules", "New rules", minutes = 9), Kind("cases", "Case studies")), rules = mapOf("abm" to "R"))
        val st = Store(CONTENT.copy(setup = set), Saved()); assertEquals(listOf("a", "g"), st.news(d, 5).map { it.id }); assertEquals(listOf("a", "f", "g"), st.news(d, 4).map { it.id })
        st.edit { it.copy(read = listOf("a")) }; assertEquals(listOf("g"), st.news(d, 5).map { it.id }); assertTrue(st.others().isEmpty())
        st.add("bfm", Pack(1, emptyList(), mapOf("rules" to q, "rules2" to q, "odd" to q))); assertEquals(listOf("rules"), st.others()); assertEquals("New rules 2", st.title("rules2")); assertEquals("Case studies", st.title("cases")); st.start("rules2"); assertEquals(540, st.run("rules2")!!.left); assertEquals("rules2", st.papers.first { it == "rules2" })
        st.course("abm"); assertEquals("R", st.c.rules); assertTrue(st.news(d, 5).any { it.id == "e" }); assertTrue(CONTENT.rules.startsWith("Rules as at"))
        // a class, a card and a test taken away: nothing of the student's breaks
        val old = Store(CONTENT, Saved(seen = mapOf("A05" to Seen(700, false, 1)), deck = q, runs = mapOf("full" to Run(CONTENT.questions.map { it.id }, false, 60)))); old.renew(CONTENT.copy(classes = CONTENT.classes.filter { it.id != "A05" }, questions = CONTENT.questions.drop(6), ten = emptyList()))
        assertNull(old.going()); assertNull(old.run("full")); assertTrue(old.missed().isEmpty()); assertNotNull(old.next())
    }
    @Test fun eachSubjectKeepsItsOwn() {
        val st = Store(CONTENT, Saved()); assertEquals(listOf("full"), st.many("full")); assertEquals(28, st.ids("modA").size); st.start("full"); st.answer("full", 0) { it.copy(v = "0") }; st.done("A00", true)
        st.course("abm"); assertEquals("CAIIB ABM", st.c.label); assertTrue(st.c.tests.isEmpty()); assertNull(st.run("full")); assertNull(st.waiting()); assertTrue(st.pool().isEmpty()); assertEquals(CONTENT.courses.single { it.id == "abm" }.classes.firstOrNull { it.out() }?.id, st.next()?.id)
        st.add("abfm", fakePack("abfm")); assertTrue("a late answer for another subject is not taken", st.c.tests.isEmpty()); st.add("abm", fakePack())
        assertEquals(4, st.many("full").size); assertEquals("Full paper 2", st.title("full2")); assertEquals("Module B, test 2", st.title("modB2")); assertEquals("A", st.questions(Run(st.ids("modA"), false, 1)).map { it.module }.distinct().single())
        val z = "quiz.abm.A01"; st.start(z); assertTrue(st.run(z)!!.coach); st.questions(st.run(z)!!).forEachIndexed { i, q -> st.answer(z, i) { it.copy(v = if (q.typed) "0.001" else "${(q.a + 1) % 4}") } }; assertEquals(z, st.waiting()); st.finish(z)
        assertEquals(0, st.last(z)); assertEquals(5, st.missed().size); assertEquals("full", st.s.paper); st.start("full2"); st.finish("full2"); assertEquals(0, st.last("full2")); assertNotNull(st.weakest())
        st.course("bfm"); assertEquals("full", st.waiting()); assertTrue(st.missed().isEmpty()); assertTrue(st.seen("A00").done); assertEquals("Full paper", st.title("full"))
        val back = Store(CONTENT, JSON.decodeFromString(JSON.encodeToString(st.s.copy(course = "abm"))), { fakePack() }); assertEquals("ABM", back.c.short); assertEquals(0, back.last("full2"))
        back.renew(CONTENT); assertEquals(4, back.many("full").size); back.edit { it.copy(course = "bfm") }; assertEquals("another phone chose BFM", "BFM", back.c.short)
    }
    @Test fun calculatorMatchesTheWebApp() {
        val L = JSON.decodeFromString<List<List<String>>>(javaClass.getResource("/calc.json")!!.readText())
        val bad = L.mapNotNull { (k, want) -> val c = Calc(); k.split(" ").forEach(c::press); if (c.shown == want || (want == "-0" && c.shown == "0")) null else "$k → ${c.shown}, web $want" }
        assertTrue("${bad.size} of ${L.size}: ${bad.take(8)}", bad.isEmpty())
    }
    @Test fun theWordsFollowTheVoice() {
        val w = Words.read("""{"v":1,"c":[[0.5,2.0,"One",0],[2.0,3.0,"two.",0],[9.0,10.0,"Three",1]]}""")!!
        assertEquals(listOf(-1, 0, 1, 1, 2), listOf(0f, .5f, 2.5f, 8f, 50f).map(w::line)); assertEquals(listOf("", "One", "two.", "", "Three"), listOf(0f, 1f, 4f, 6f, 9.5f).map(w::shown)); assertEquals(2, w.parts.size); assertEquals(listOf(0, 0, 1), listOf(0, 1, 2).map(w::part)); assertNull(Words.read("""{"v":2,"c":[]}"""))
        assertEquals(listOf("1×", "1.25×", "0.9×", "2×"), listOf(1f, 1.25f, .9f, 2f).map(::rate)); assertEquals(listOf("bfm/B07b", "abm/A01"), listOf(Clazz("B07b", "B", 1, ""), Clazz("abm.A01", "A", 1, "")).map { it.path })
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
    @Test fun aFailedCodeSaysWhy() {
        val t = "It did not work this time. Try again in a minute."
        assertEquals("$t (REGION NOT ALLOWED)", failed("ERROR_OPERATION_NOT_ALLOWED", "SMS unable to be sent until this region enabled by the app developer."))
        assertEquals("$t (BILLING NOT ENABLED)", failed(null, "An internal error has occurred. [ BILLING_NOT_ENABLED ]"))
        assertEquals("$t (APP NOT AUTHORIZED)", failed("ERROR_APP_NOT_AUTHORIZED", "This app is not authorized."))
        assertEquals("$t (CODE 39)", failed(null, "Error code:39")); assertEquals(t, failed(null, null)); assertEquals(t, failed(null, "key AIza_Xy for +910000000000"))
    }
    @Test fun googleSaysWhy() {
        assertEquals("", googleFailed(true, false, false, "activity is cancelled by the user.")); assertTrue("our own fault is never silent", "GOOGLE 16" in googleFailed(true, false, false, "[16] Account reauth failed."))
        assertTrue("28444" in googleFailed(false, true, false, "[28444] Developer console is not set up correctly.")); assertTrue("No Google account" in googleFailed(false, true, false, "No credentials available"))
    }
    @Test fun aRunWhoseQuestionIsGoneIsDropped() { val st = Store(CONTENT, Saved(runs = mapOf("ten" to Run(listOf("gone"), false, 60)))); assertNull(st.run("ten")); assertNull(st.waiting()) }
    @Test fun twoPhonesBecomeOne() {
        val a = Saved(seen = mapOf("A00" to Seen(0, true, 10), "A01" to Seen(50, false, 11)), deck = listOf("x"), days = listOf(3, 5), exam = 9, t = 20); val b = Saved(seen = mapOf("A01" to Seen(900, false, 30)), deck = listOf("y"), days = listOf(4, 5), prefs = Prefs("sand"), t = 30)
        val j = join(a, b); assertEquals(j, join(b, a).copy(deck = j.deck)); assertTrue(j.seen.getValue("A00").done); assertEquals(900, j.seen.getValue("A01").at); assertEquals(setOf("x", "y"), j.deck.toSet()); assertEquals(listOf(3L, 4L, 5L), j.days); assertEquals(9L, j.exam); assertEquals("sand", j.prefs.theme)
        val clean = Saved(born = 40, t = 40); assertEquals(clean, join(clean, j)); assertEquals(clean, join(j, clean))
        val run = Run(listOf("q1", "q2"), false, 60); assertEquals(1, join(Saved(runs = mapOf("ten" to run.copy(a = listOf(Ans("1"), Ans()))), t = 1), Saved(runs = mapOf("ten" to run), t = 2)).runs.getValue("ten").answered)
    }
    @Test fun numbers() { listOf("9876543210", "+91 98765 43210", "09876543210", "0091-9876543210", "919876543210").forEach { assertEquals(it, "9876543210", tenDigits(it)) }; assertTrue(mobile("9876543210")); assertFalse(mobile("1234567890")); assertFalse(mobile("98765")); assertEquals("9:05 PM", clock(1265)); assertEquals("12:00 AM", clock(0)); assertEquals("12:30 PM", clock(750)) }
    /** Letters must be readable in every theme: 4.5 to 1 against whatever they stand on. */
    @Test fun everyThemeIsReadable() {
        fun c(a: androidx.compose.ui.graphics.Color, b: androidx.compose.ui.graphics.Color): Float { val x = a.luminance2(); val y = b.luminance2(); return (maxOf(x, y) + .05f) / (minOf(x, y) + .05f) }
        SHADES.values.forEach { s -> listOf(s.ground, s.panel, s.sheet).forEach { g -> listOf("strong" to s.strong, "soft" to s.soft, "accent" to s.accent, "good" to s.good, "bad" to s.bad).forEach { (n, k) -> assertTrue("${s.name} $n ${c(k, g)}", c(k, g) >= 4.5f) } }; assertTrue("${s.name} button", c(s.strong, s.ground) >= 7f); assertTrue("${s.name} soft on lift ${c(s.soft, s.lift)}", c(s.soft, s.lift) >= 4.4f) }
    }
    private fun androidx.compose.ui.graphics.Color.luminance2(): Float { fun f(v: Float) = if (v <= .04045f) v / 12.92f else Math.pow((v + .055) / 1.055, 2.4).toFloat()
        return .2126f * f(red) + .7152f * f(green) + .0722f * f(blue) }
    @Test fun search() {
        fun ids(t: String, first: String = "bfm") = find(CONTENT, CONTENT.cards, t, first)
        for (t in listOf("letter of credit", "crar", "duration", "LRS", "npa", "Forward")) assertTrue(t, ids(t).isNotEmpty())
        assertTrue(ids("LC").any { it.k.id == "A08" }); assertTrue(ids("letter of credit").size >= ids("LC").size / 2); assertTrue(ids("capital adequacy").any { it.k.m == "B" })
        assertTrue(ids("zzqq").isEmpty()); assertTrue(ids("a").isEmpty()); assertTrue(ids("  ").isEmpty())
        assertEquals("abm", ids("statistics", "abm").first().course.id); val L = ids("risk"); assertTrue(L.first().k.out()); assertEquals(L.size, L.map { it.course.id + it.k.id }.toSet().size)
    }
}
