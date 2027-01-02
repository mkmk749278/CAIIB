package com.officeros

import androidx.compose.runtime.Immutable
import kotlinx.serialization.Serializable
import kotlin.math.abs
import kotlin.random.Random

/** The section for the bank exams (clerk and officer): short practice against the clock. Everything it knows comes from outside as a pack (tools/app/bank_pack.py): topics, questions, ways, rooms. */
const val BANK = "bank"

/** One question with five options. [set]: the clues or the row it shares with its neighbours; [a]: the right option; [w]: the working in one line; [s]: what went wrong with a wrong option; [t]: the seconds it deserves; [lv]: 1 to 3 to learn the topic, 4 as in the first exam, 5 as in the main exam. */
@Immutable @Serializable data class Ask(val id: String, val c: String, val q: String, val o: List<String>, val a: Int, val w: String, val t: Int, val k: String? = null, val set: String? = null, val s: Map<String, String> = emptyMap(), val lv: Int = 0)
@Immutable @Serializable data class Tip(val asked: String = "", val fast: String = "", val care: String = "", val leave: String = "")
@Immutable @Serializable data class Way(val c: String, val k: String, val spot: String, val ex: String, val steps: List<String>, val ans: String, val why: String = "", val care: String = "")
/** A room of the exam: [n] questions of [parts] in [minutes]; it shuts by itself, and what is left of its time is lost. [sets]: how many of them hang together in sets (a puzzle, a table, a passage). */
@Immutable @Serializable data class Room(val name: String, val parts: List<String>, val minutes: Int, val n: Int, val sets: Int = n / 2)
@Immutable @Serializable data class Paper(val id: String, val name: String, val rooms: List<Room>)
@Immutable @Serializable data class Bank(val parts: Map<String, String> = emptyMap(), val classes: List<Clazz> = emptyList(), val tips: Map<String, Tip> = emptyMap(), val ways: List<Way> = emptyList(), val q: List<Ask> = emptyList(), val exams: List<Paper> = emptyList(), val topics: Int = 0) {
    val by: Map<String, Ask> by lazy { q.associateBy { it.id } }
    val of: Map<String, List<Ask>> by lazy { q.groupBy { it.c } }
    /** What a test is made of: questions as hard as the exam; while there are too few of them, at least not the easiest ones. */
    fun test(of: List<Ask>, n: Int) = of.filter { it.lv >= 4 }.takeIf { it.size >= n * 2 } ?: of.filter { it.lv != 1 }.takeIf { it.size >= n * 2 } ?: of
}

/** What became of a question. */
const val LEFT = 0; const val WRONG = 1; const val SLOW = 2; const val GOOD = 3
/** Why a question was lost; the app guesses, the student may change it. */
val WHY = listOf("Did not know", "Slip", "Too slow", "Should have left it")

/** One answer: the option or -1, the time looked at it in milliseconds, a guess or not, and why it was lost (-1: what the app thinks). */
@Immutable @Serializable data class Act(val v: Int = -1, val ms: Int = 0, val guess: Boolean = false, val why: Int = -1)
@Immutable @Serializable data class Hall(val name: String, val ids: List<String>, val left: Int)
/** One sitting: "try" (each question explained at once), "ten", or a room. [r]: the room open now. [clock] off: the same again, without hurry; [was] is then the number right against the clock. */
@Immutable @Serializable data class Sit(val kind: String, val name: String, val halls: List<Hall>, val r: Int = 0, val i: Int = 0, val a: Map<String, Act> = emptyMap(), val clock: Boolean = true, val was: Int = -1, val done: Boolean = false, val calm: Int = -1) {
    val ids get() = halls.flatMap { it.ids }
    val hall get() = halls[r]
}
/** What the student did with a question before: how often, how often right in time, the last day and how it ended. */
@Immutable @Serializable data class Tick(val n: Int = 0, val ok: Int = 0, val d: Long = 0, val last: Int = 0)
/** A sitting that is over, in one line. Marks in quarters. */
@Immutable @Serializable data class Past(val name: String, val d: Long, val n: Int, val marks: Int, val right: Int, val wrong: Int, val over: Int, val t: Long = 0)
/** All of the student's practice. [book]: the questions to win back: how often they went well since, and the day they come again. [why]: why each was lost. */
@Immutable @Serializable data class Bench(val ticks: Map<String, Tick> = emptyMap(), val book: Map<String, Box> = emptyMap(), val why: Map<String, Int> = emptyMap(), val past: List<Past> = emptyList(), val sit: Sit? = null, val t: Long = 0)

fun join(new: Bench, old: Bench): Bench {
    val (a, b) = if (new.t >= old.t) new to old else old to new
    val ticks = b.ticks + a.ticks.mapValues { (k, v) -> b.ticks[k]?.takeIf { it.n > v.n } ?: v }
    // a question won back on one phone does not return from the other, unless it was lost there after that
    val book = a.book + b.book.filter { (k, _) -> k !in a.book && (k !in a.ticks || (b.ticks[k]?.n ?: 0) > a.ticks.getValue(k).n) }
    return Bench(ticks, book, (b.why + a.why).filterKeys(book::containsKey), (a.past + b.past).distinct().sortedBy { it.t }.takeLast(PAST), a.sit, a.t)
}
private const val PAST = 60

fun Ask.end(x: Act?) = when { x == null || x.v < 0 -> LEFT; x.v != a -> WRONG; x.ms > t * 1000 + 3000 -> SLOW; else -> GOOD }  // three seconds are not worth a word
/** What the app thinks went wrong. Nobody has to fill in a form to get a plan. */
fun Ask.blame(x: Act?): Int = when { end(x) == SLOW -> 2; x == null || x.v < 0 -> if ((x?.ms ?: 0) > t * 1500) 3 else 0; x.why >= 0 -> x.why; s.containsKey(x.v.toString()) -> 1; x.ms > t * 2000 -> 3; else -> 0 }
fun quarters(x: Int): String { val n = abs(x); val f = listOf("", "¼", "½", "¾")[n % 4]; return (if (x < 0) "−" else "") + if (n >= 4 || f.isEmpty()) "${n / 4}$f" else f }

/** The result of a sitting. */
class Sum(val q: List<Ask>, a: Map<String, Act>) {
    val right = q.filter { a[it.id]?.v == it.a }; val wrong = q.filter { a[it.id].let { x -> x != null && x.v >= 0 && x.v != it.a } }; val left = q.filter { (a[it.id]?.v ?: -1) < 0 }
    val marks = right.size * 4 - wrong.size
    private val guess = q.filter { a[it.id]?.guess == true && a[it.id]!!.v >= 0 }; val guesses = guess.size; val won = guess.count { a[it.id]!!.v == it.a } * 4 - guess.count { a[it.id]!!.v != it.a }
    /** Seconds spent beyond what the questions deserved. */
    val over = q.sumOf { maxOf(0, (a[it.id]?.ms ?: 0) / 1000 - it.t) }
    val inTime = left.count { (a[it.id]?.ms ?: 0) in 1..it.t * 1000 }
}

/** The questions of a sitting: topics take turns, those the student has not seen or has not seen for long come first, and a set of clues stays whole at the end. */
fun Bank.pick(of: List<Ask>, n: Int, ticks: Map<String, Tick>, rnd: Random, first: List<Ask> = emptyList(), share: Int = (n + 1) / 2): List<Ask> {
    val out = first.take(n).toMutableList(); val sets = ArrayList<List<Ask>>(); fun room() = n - out.size - sets.sumOf { it.size }
    val piles = of.filter { it !in out }.groupBy { it.c }.values.shuffled(rnd)
        .map { L -> L.groupBy { it.set.orEmpty().ifEmpty { it.id } }.values.flatMap { it.chunked(5) }.shuffled(rnd).sortedBy { g -> g.sumOf { (ticks[it.id]?.d ?: 0) } / g.size } }
        .map { L -> ArrayDeque(if (L.any { it.size > 1 }) L else spread(L).sortedBy { ticks[it[0].id]?.d ?: 0 }) }.sortedBy { p -> p.flatten().let { x -> x.sumOf { ticks[it.id]?.ok ?: 0 } * 10 / x.size } }
    val many = piles.size > 1
    while (room() > 0) { var any = false
        for (p in piles) { if (room() <= 0) break; val g = p.firstOrNull() ?: continue
            if (g.size > 1) { if (g.size > room() || many && sets.sumOf { it.size } + g.size > share) continue; sets += p.removeFirst() } else out += p.removeFirst().single()
            any = true }
        if (!any) break }
    return out + sets.flatten()
}
/** One kind of question after the other, so that ten of a topic are not ten times the same. */
private fun spread(L: List<List<Ask>>): List<List<Ask>> { val k = L.groupBy { it[0].k }.values.map { ArrayDeque(it) }; return buildList { while (size < L.size) k.forEach { it.removeFirstOrNull()?.let(::add) } } }

/** Exam pace: 100 questions in 60 minutes. */
fun pace(n: Int) = n * 36
fun Store.bench(f: (Bench) -> Bench) = edit { it.copy(bank = f(it.bank).copy(t = System.currentTimeMillis())) }
val Store.bank get() = c.bank ?: Bank()
/** The sitting, if all its questions still exist. */
fun Store.sit() = s.bank.sit?.takeIf { x -> x.r in x.halls.indices && x.halls.all { it.ids.isNotEmpty() } && x.ids.all(bank.by::containsKey) }
fun Store.sit(f: (Sit) -> Sit) = bench { b -> b.copy(sit = b.sit?.let(f)) }
fun Store.act(id: String, f: (Act) -> Act) = sit { it.copy(a = it.a + (id to f(it.a[id] ?: Act()))) }
/** The lost questions whose day has come, the oldest first. */
fun Store.lost(day: Long = today()) = s.bank.book.entries.filter { it.value.d <= day && it.key in bank.by }.sortedBy { it.value.d }.map { bank.by.getValue(it.key) }
private fun Store.sitDown(kind: String, name: String, q: List<Ask>, secs: Int = pace(q.size)) { if (q.isNotEmpty()) bench { it.copy(sit = Sit(kind, name, listOf(Hall(name, q.map { x -> x.id }, secs)))) } }
/** Today's ten: at most six to win back, the rest new, the weakest topics first. */
fun Store.ten(rnd: Random = Random) = sitDown("ten", "Your ten", bank.pick(bank.test(bank.q, 10), 10, s.bank.ticks, rnd, lost().filter { it.set == null }.take(6)))
fun Store.ten(part: String, rnd: Random = Random) = sitDown("ten", "Ten of ${bank.parts[part].orEmpty().low()}", bank.pick(bank.test(bank.q.filter { it.c.startsWith(part) }, 10), 10, s.bank.ticks, rnd))
fun Store.tenOf(topic: String, rnd: Random = Random) = sitDown("ten", bank.name(topic), bank.pick(bank.test(bank.of[topic].orEmpty(), 10), 10, s.bank.ticks, rnd))
fun Store.tries(topic: String, rnd: Random = Random) {  // learning goes from easy to hard: the lowest level the student has not finished
    val all = bank.of[topic].orEmpty(); val t = s.bank.ticks; val of = all.filter { it.lv < 4 }.ifEmpty { all }
    val one = of.filter { it.set != null }.groupBy { it.set }.values.minWithOrNull(compareBy({ g -> g.sumOf { t[it.id]?.n ?: 0 } }, { g -> g.maxOf { it.lv } }))
    sitDown("try", bank.name(topic), one?.sortedBy { t[it.id]?.n ?: 0 }?.take(5) ?: bank.pick(of, 4, t, rnd).sortedBy { it.lv })
}
fun Store.winBack(q: List<Ask>) = sitDown("ten", "Your mistakes", q.take(10))
fun Store.exam(p: Paper, rnd: Random = Random) = bench { it.copy(sit = Sit("room", p.name, p.rooms.map { r -> Hall(r.name, bank.pick(bank.test(bank.q.filter { q -> q.c.take(1) in r.parts }, r.n), r.n, it.ticks, rnd, share = r.sets).map { q -> q.id }, r.minutes * 60) }.filter { h -> h.ids.isNotEmpty() })) }
fun Bank.name(topic: String) = classes.firstOrNull { it.id == "$BANK.$topic" }?.t ?: topic

/** The room shuts: on to the next one, or the end. */
fun Store.shut() { val x = sit() ?: return; if (x.r < x.halls.lastIndex) sit { it.copy(r = it.r + 1, i = 0) } else finish() }
fun Store.finish(day: Long = today()) {
    val x = sit() ?: return; if (x.done) return; val q = x.ids.map(bank.by::getValue); val sum = Sum(q, x.a)
    bench { b ->
        if (!x.clock) return@bench b.copy(sit = x.copy(done = true, calm = sum.right.size))
        val book = b.book.toMutableMap(); val why = b.why.toMutableMap()
        for (k in q) when (k.end(x.a[k.id])) {
            GOOD -> if (x.a[k.id]!!.guess) { book[k.id] = Box(0, day + 1); why[k.id] = 0 } else book[k.id]?.let { o -> if (o.d > day) Unit else if (o.b >= 1) { book -= k.id; why -= k.id } else book[k.id] = Box(1, day + 3) }
            else -> { book[k.id] = Box(0, day + 1); why[k.id] = k.blame(x.a[k.id]) }
        }
        val ticks = b.ticks + q.associate { k -> val o = b.ticks[k.id] ?: Tick(); val e = k.end(x.a[k.id]); k.id to Tick(o.n + 1, o.ok + if (e == GOOD) 1 else 0, day, e) }
        b.copy(ticks = ticks, book = book, why = why, sit = x.copy(done = true), past = if (x.kind == "try") b.past else (b.past + Past(x.name, day, q.size, sum.marks, sum.right.size, sum.wrong.size, sum.over, System.currentTimeMillis())).takeLast(PAST))
    }
    did()
}
/** The same questions again without a clock: what the student can do when nobody hurries. It changes nothing in the book. */
fun Store.calm() { val x = sit() ?: return; val n = Sum(x.ids.map(bank.by::getValue), x.a).right.size; bench { it.copy(sit = Sit(x.kind, x.name, listOf(Hall(x.name, x.ids, 0)), clock = false, was = n)) } }
fun Store.because(id: String, w: Int) = bench { b -> b.copy(why = b.why + (id to w), sit = b.sit?.let { x -> if (id in x.a) x.copy(a = x.a + (id to x.a.getValue(id).copy(why = w))) else x }) }
/** "Maths" inside a sentence is "maths", but English keeps its capital. */
fun String.low() = if (this == "English") this else lowercase()
