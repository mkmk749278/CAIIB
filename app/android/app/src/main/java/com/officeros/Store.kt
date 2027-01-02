package com.officeros

import android.content.Context
import android.util.AtomicFile
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.channels.Channel
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.serialization.Serializable
import java.io.File
import java.time.LocalDate
import kotlin.math.abs

@Immutable @Serializable data class Ans(val v: String? = null, val sure: Boolean? = null, val flag: Boolean = false, val shown: Boolean = false) { val has get() = !v.isNullOrEmpty() }
@Immutable @Serializable data class Run(val ids: List<String>, val coach: Boolean, val left: Int, val i: Int = 0, val a: List<Ans> = List(ids.size) { Ans() }, val done: Boolean = false) {
    val answered get() = a.count { it.has }
    val waiting get() = !done && answered > 0
}
@Immutable @Serializable data class Seen(val at: Int = 0, val done: Boolean = false, val t: Long = 0)
@Immutable @Serializable data class Box(val b: Int, val d: Long)
@Immutable @Serializable data class Saved(val runs: Map<String, Run> = emptyMap(), val lasts: Map<String, Int> = emptyMap(), val paper: String = "full", val coach: Boolean = false, val warm: Int? = null,
    val module: String = "A", val course: String = "bfm", val seen: Map<String, Seen> = emptyMap(), val cards: Map<String, Box> = emptyMap(), val deck: List<String> = emptyList(), val days: List<Long> = emptyList(), val exam: Long? = null, val read: List<String> = emptyList(),
    val prefs: Prefs = Prefs(), val born: Long = 0, val t: Long = 0, val bank: Bench = Bench())

/** What the student chose in the settings. theme: "auto" or a name in SHADES; bell: minutes after midnight; no, noTill: how often "Not now" was said to signing in, and the day we may ask again. */
@Immutable @Serializable data class Prefs(val theme: String = "auto", val size: Float = 1f, val feel: Boolean = true, val speed: Float = 1f, val bell: Int? = null, val name: String = "", val no: Int = 0, val noTill: Long = 0, val noBell: Boolean = false,
    /** sharp: the height of our own videos, 0 follows the connection; caps: the words under the picture. */
    val sharp: Int = 0, val caps: Boolean = false,
    /** the pages of the notes as white paper, whatever the theme. */
    val white: Boolean = false)

/** A card to revise: one written for a class, or a test question answered wrong. */
@Immutable data class Card(val id: String, val c: String, val q: String, val a: String, val x: Question? = null)

fun today() = LocalDate.now().toEpochDay()
fun mmss(s: Int) = "${s / 60}:${(s % 60).toString().padStart(2, '0')}"
fun mins(s: Int) = "${maxOf(1, Math.round(s / 60f))} min"
fun plural(n: Int, w: String) = "$n $w${if (n == 1) "" else if (w.endsWith("s")) "es" else "s"}"
fun num(s: String?) = s?.replace(Regex("[,\\s₹%]"), "")?.toDoubleOrNull()
val MODS = listOf("A", "B", "C", "D")

fun Question.right(r: Ans) = r.has && if (typed) num(r.v)?.let { abs(it - ans) <= tol } == true else r.v == a.toString()
fun Question.reason(r: Ans): String = when {
    !r.has -> "You left this one blank. There is no negative marking, so always answer."
    !typed -> opts.getOrNull(r.v!!.toInt())?.why ?: ""
    else -> slips.find { s -> num(r.v)?.let { abs(s.v - it) <= s.tol } == true }?.why ?: "That is not one of the usual slips. Follow the keys below and find where yours turned."
}
fun money(v: String, u: String) = when { u == "rupees" -> "₹$v"; u.startsWith("₹") -> "₹$v${u.drop(1)}"; u.startsWith("%") -> v + u; else -> "$v $u".trim() }
fun Question.mark() = if (typed) money(show, unit) else opts[a].t
fun Question.yours(r: Ans) = if (typed) money(r.v!!, unit) else opts[r.v!!.toInt()].t

/** The number of a paper: full is 1, full2 is 2, modB is 1, modB2 is 2. */
fun nth(p: String) = p.takeLastWhile(Char::isDigit).ifEmpty { "1" }.toInt()
fun minutes(n: Int) = (n * 12 + 9) / 10

/** The student's progress and every rule about it. It stays on the phone, and in the account of a student who signs in. */
class Store(private var home: Content, start: Saved, private val packs: (String) -> Pack? = { null }, private val write: (Saved) -> Unit = {}) {
    private var pack: Pair<String, Pack?> = start.course to packs(start.course)
    /** The subject being studied now. Each subject keeps its own tests, classes and cards; days and settings are shared. */
    /** BFM with the list of all other subjects, whatever is chosen now. */
    val all get() = home
    var c by mutableStateOf(home.of(start.course, pack.second)); private set
    var s by mutableStateOf(start); private set
    /** Why there are no tests yet, when the gate said so. */
    var why by mutableStateOf("")
    fun course(id: String) { if (id == s.course) return; why = ""; pack = id to packs(id); edit { it.copy(course = id, paper = "full", module = "A") } ; c = home.of(id, pack.second) }
    /** A newer list of classes, or the questions of a subject, have arrived. */
    fun renew(h: Content) { home = h; c = h.of(s.course, pack.second) }
    /** The subject's questions may or may not be opened now: look again. */
    fun again() { pack = s.course to packs(s.course); c = home.of(s.course, pack.second) }
    fun add(id: String, p: Pack) { if (id == s.course) { pack = id to p; why = ""; c = home.of(id, p) } }
    /** Every subject of the app, in the order of the two exams. */
    /** In the order of the papers in the exam: ABM, BFM, ABFM, BRBL, then the electives; JAIIB comes in its own order from the content. */
    fun subjects(): List<Course> = Course(home.id, home.paper, home.short, home.name, home.modules, home.classes).let { b -> val L = home.courses; val at = L.indexOfFirst { it.id == "abm" } + 1; L.take(at) + b + L.drop(at) }
    private fun settle() { if (s.course != c.id && (s.course == BANK || home.courses.any { it.id == s.course }) || s.course == home.id && c.id != home.id) { pack = s.course to packs(s.course); c = home.of(s.course, pack.second) } }
    private fun key(p: String) = if (c.id == "bfm") p else "${c.id}.$p"
    fun last(p: String) = s.lasts[key(p)]
    fun edit(mine: Boolean = true, f: (Saved) -> Saved) { s = f(s).let { if (mine) it.copy(t = System.currentTimeMillis()) else it }; if (s.course != c.id) settle(); write(s) }
    fun clear() = edit { Saved(prefs = it.prefs, course = it.course, born = System.currentTimeMillis()) }

    /* tests */
    fun ids(p: String): List<String> = if (p == "fix") s.runs[key(p)]?.ids.orEmpty() else c.tests[p].orEmpty()
    /** The tests of one kind, in order: many("full"), many("modB"). */
    fun many(kind: String) = c.tests.keys.filter { it.trimEnd { x -> x.isDigit() } == kind }.sortedBy(::nth)
    /** What we said from outside about this kind of test ([Kind]). */
    fun kind(p: String) = c.setup.kinds.firstOrNull { it.id == p.trimEnd { x -> x.isDigit() } }
    fun time(p: String, n: Int) = kind(p)?.minutes?.takeIf { it > 0 } ?: minutes(n)
    /** Tests of a kind this version was not built with: shown with the name we sent. */
    fun others() = c.tests.keys.map { it.trimEnd { x -> x.isDigit() } }.distinct().filter { k -> k !in OWN && !k.startsWith("quiz.") && !k.startsWith("mod") && kind(k)?.name?.isNotEmpty() == true }
    fun news(day: Long = today(), version: Int = BuildConfig.VERSION_CODE) = c.setup.news.filter { it.id !in s.read && it.on(c.id, day, version) }.take(3)
    fun title(p: String) = kind(p)?.name?.ifEmpty { null }?.let { it + if (many(p.trimEnd { x -> x.isDigit() }).size > 1) " ${nth(p)}" else "" } ?: when { p == "ten" -> "Quick ten"; p == "fix" -> "Your misses"; p == "cases" -> "Long cases"; p.startsWith("quiz.") -> "Class quiz"; p.startsWith("mod") -> "Module ${p[3]}" + if (many(p.take(4)).size > 1) ", test ${nth(p)}" else ""; else -> "Full paper" + if (many("full").size > 1) " ${nth(p)}" else "" }
    /** The run of this paper, if every question in it still exists. */
    fun run(p: String): Run? = s.runs[key(p)]?.takeIf { r -> r.ids.isNotEmpty() && r.a.size == r.ids.size && r.ids.all(c.byId::containsKey) }
    fun questions(r: Run) = r.ids.map { c.byId.getValue(it) }
    fun start(p: String, ids: List<String> = ids(p), coach: Boolean = s.coach) = edit { val quiz = p.startsWith("quiz.")
        it.copy(paper = if (quiz) it.paper else p, runs = (if (quiz) it.runs.filterKeys { k -> "quiz." !in k } else it.runs) + (key(p) to Run(ids, coach || quiz || p == "fix", time(p, ids.size) * 60))) }  // of the class quizzes only the newest is kept; the scores stay in lasts
    fun run(p: String, f: (Run) -> Run) { s.runs[key(p)]?.let { r -> edit { it.copy(runs = it.runs + (key(p) to f(r))) } } }
    fun answer(p: String, i: Int, f: (Ans) -> Ans) { run(p) { r -> r.copy(a = r.a.mapIndexed { k, a -> if (k == i) f(a) else a }) }; did() }
    fun finish(p: String) {
        val r = run(p) ?: return; if (r.done) return
        val q = questions(r); val wrong = q.indices.filter { r.a[it].has && !q[it].right(r.a[it]) }.map { q[it].id }
        edit { it.copy(runs = it.runs + (key(p) to r.copy(done = true)), lasts = it.lasts + (key(p) to score(r)), deck = (it.deck + wrong).distinct(), cards = it.cards - wrong.map { w -> "q:$w" }.toSet()) }
    }
    fun score(r: Run) = questions(r).withIndex().count { (i, q) -> q.right(r.a[i]) }
    /** The weakest module: from the last full paper, else from the module tests taken. */
    fun weakest(): Triple<String, Int, Int>? {
        val full = many("full").reversed().firstNotNullOfOrNull { p -> run(p)?.takeIf { it.done } }
        val all = if (full != null) byModule(full) else MODS.mapNotNull { m -> last("mod$m")?.let { Triple(m, it, ids("mod$m").size) } }
        return all.filter { it.third > 0 && it.second < it.third }.minByOrNull { it.second / it.third.toFloat() }
    }
    fun byModule(r: Run) = questions(r).let { q -> MODS.map { m -> val k = q.indices.filter { q[it].module == m }; Triple(m, k.count { q[it].right(r.a[it]) }, k.size) } }
    val papers get() = c.tests.keys.filter { !it.startsWith("quiz.") } + "fix" + listOfNotNull(s.runs.keys.firstOrNull { "quiz." in it && it.startsWith(key("quiz.")) }?.let { if (c.id == "bfm") it else it.substringAfter("${c.id}.") })
    fun waiting(except: String? = null) = papers.firstOrNull { it != except && run(it)?.waiting == true }

    /* classes */
    fun seen(id: String) = s.seen[id] ?: Seen()
    fun place(k: Clazz) = seen(k.id).let { if (it.done) 1f else if (k.len == 0) 0f else (it.at / k.len.toFloat()).coerceAtMost(.99f) }
    fun at(id: String, t: Int) = edit { it.copy(seen = it.seen + (id to seen(id).copy(at = t, t = System.currentTimeMillis()))) }
    fun done(id: String, v: Boolean) { edit { it.copy(seen = it.seen + (id to seen(id).copy(done = v, t = System.currentTimeMillis()))) }; if (v) did() }
    fun going() = c.classes.filter { it.out() && seen(it.id).run { at > 20 && !done } }.maxByOrNull { seen(it.id).t }
    fun next() = c.classes.firstOrNull { it.out() && !seen(it.id).done }

    /* revision */
    fun did() { val d = today(); if (s.days.lastOrNull() != d) edit { it.copy(days = (it.days + d).takeLast(60)) } }
    fun missed() = s.deck.mapNotNull(c.byId::get).map { Card("q:${it.id}", it.c, it.q, it.mark(), it) }
    fun deck(id: String) = c.deck[id].orEmpty().map { Card(it.id, it.c, it.q, it.a) }
    fun pool() = missed() + c.cards.filter { seen(it.c).done }.map { Card(it.id, it.c, it.q, it.a) }
    fun isDue(k: Card) = (s.cards[k.id]?.d ?: 0) <= today()
    fun due() = pool().filter(::isDue)
    fun firm(k: Card) = (s.cards[k.id]?.b ?: 0) >= 2
    /** first = the first look in this sitting. Known: it comes back after 1, 3, 7, 16, 35 days. Missed: the same night. */
    fun grade(k: Card, ok: Boolean, first: Boolean) {
        val b = s.cards[k.id]?.b ?: 0
        val n = if (!ok) Box(0, today()) else if (first) Box(minOf(b + 1, GAPS.size), today() + GAPS[minOf(b, GAPS.size - 1)]) else Box(0, today() + 1)
        edit { it.copy(cards = it.cards + (k.id to n)) }; did()
    }

    companion object {
        val GAPS = listOf(1, 3, 7, 16, 35)
        const val SESSION = 20
        private val OWN = setOf("full", "ten", "cases", "fix")
        /** Opens the saved progress and keeps it saved: at most one write a second, off the main thread. */
        fun open(ctx: Context, content: Content, may: (String) -> Boolean = { true }): Store {
            val f = File(ctx.filesDir, "state.json")
            val old = if (!f.exists() && !File(ctx.filesDir, "state.json.bak").exists()) Saved() else runCatching { JSON.decodeFromString<Saved>(AtomicFile(f).readFully().decodeToString()) }.getOrElse {
                runCatching { f.copyTo(File(ctx.filesDir, "state-broken.json"), true) }; Saved() }
            val q = Channel<Saved>(Channel.CONFLATED)
            CoroutineScope(SupervisorJob() + Dispatchers.IO).launch { for (x in q) { runCatching { Source.write(f, JSON.encodeToString(x)) }; delay(700) } }
            return Store(content, old, { id -> Packs.kept(ctx, id)?.takeIf { it.sample || may(id) } }) { q.trySend(it) }
        }
    }
}
