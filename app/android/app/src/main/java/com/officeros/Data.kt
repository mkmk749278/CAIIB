package com.officeros

import android.content.Context
import android.util.AtomicFile
import androidx.compose.runtime.Immutable
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.time.Instant

/** How long a phone waits before it asks again whether something changed. */
const val LOOK = 30 * 60_000L
val JSON = Json { ignoreUnknownKeys = true; encodeDefaults = false; explicitNulls = false }

@Immutable @Serializable data class Chapter(val at: Int, val t: String)
@Immutable @Serializable data class Clazz(val id: String, val m: String, val n: Int, val t: String, val h: String = "", val v: String? = null, val s: String? = null, val on: String? = null, val len: Int = 0,
    val ch: List<Chapter> = emptyList(), val pts: List<String> = emptyList(),
    /** The marks of its captions and of its notes (a PDF of [pp] pages); none: not made yet. */
    val cc: String? = null, val pdf: String? = null, val pp: Int = 0,
    /** The mark of its video in our own store: a mended video has another one, so a phone that keeps the class knows. */
    val r: String? = null) {
    val opens: Long by lazy { on?.let { Instant.parse(it).toEpochMilli() } ?: Long.MAX_VALUE }
    fun out(now: Long = System.currentTimeMillis()) = (v != null || s != null) && opens <= now
}
@Immutable @Serializable data class CardText(val id: String, val c: String, val q: String, val a: String)
@Immutable @Serializable data class Opt(val t: String, val why: String? = null)
@Immutable @Serializable data class Slip(val v: Double, val tol: Double, val why: String)
@Immutable @Serializable data class Question(val id: String, val topic: String, val c: String, val q: String, val story: String? = null, val list: List<String> = emptyList(), val ask: String = "", val case: Boolean = false,
    val board: String, val why: String, val opts: List<Opt> = emptyList(), val a: Int = 0, val ans: Double = 0.0, val tol: Double = 0.0, val show: String = "", val unit: String = "",
    val slips: List<Slip> = emptyList(), val keys: String? = null, val note: String? = null, val at: Int? = null) {
    val typed get() = opts.isEmpty()
    val module get() = c.substringAfter('.').take(1)
}
@Immutable @Serializable data class Warm(val q: String, val opts: List<String>, val a: Int, val board: String, val right: String, val wrong: String)
@Immutable @Serializable data class Content(val v: Int = 1, val modules: Map<String, String>, val warm: Warm? = null, val classes: List<Clazz>, val cards: List<CardText> = emptyList(), val questions: List<Question> = emptyList(), val ten: List<String> = emptyList(),
    val courses: List<Course> = emptyList(), val id: String = "bfm", val paper: String = "CAIIB", val short: String = "BFM", val name: String = "Bank Financial Management", val own: Map<String, List<String>> = emptyMap(), val setup: Setup = Setup(),
    /** The practice of the bank exams; only in the section "bank" ([BANK]). */
    val bank: Bank? = null) {
    val label get() = "$paper $short".trim()
    /** Every test of the subject and its questions: full, full2 …, modA, modA2 …, cases, ten, quiz.<class>. */
    val tests: Map<String, List<String>> by lazy {
        val base = if (questions.isEmpty() || own.containsKey("full")) emptyMap() else mapOf("full" to questions.take(100).map { it.id }) + MODS.associate { m -> "mod$m" to questions.take(100).filter { it.module == m }.map { it.id } }
        (base + (if (ten.isEmpty()) emptyMap() else mapOf("ten" to ten)) + own).filter { (_, q) -> q.isNotEmpty() && q.all(byId::containsKey) }
    }
    val byId: Map<String, Question> by lazy { questions.associateBy { it.id } }
    val klass: Map<String, Clazz> by lazy { classes.associateBy { it.id } }
    val deck: Map<String, List<CardText>> by lazy { cards.groupBy { it.c } }
}

/** One subject as the list of classes names it; its questions come apart, as a [Pack]. */
@Immutable @Serializable data class Course(val id: String, val paper: String, val short: String, val name: String, val modules: Map<String, String>, val classes: List<Clazz>)
/** The questions, tests and cards of one subject (app/stream/worker.js, /pack/<subject>). [sample]: only the free part of it. */
@Immutable @Serializable data class Pack(val v: Int, val questions: List<Question>, val tests: Map<String, List<String>>, val cards: List<CardText> = emptyList(), val pages: List<Leaf> = emptyList(), val kinds: List<Kind> = emptyList(), val sample: Boolean = false, val bank: Bank? = null)

/** The subject [id] as the screens see it. This content is BFM's own, with the list of the others. */
fun Content.of(id: String, pack: Pack?): Content {
    if (id == BANK) return Content(modules = pack?.bank?.parts.orEmpty(), classes = pack?.bank?.classes.orEmpty(), id = BANK, paper = "", short = "Bank exams", name = "Clerk and officer", courses = courses, setup = setup, bank = pack?.bank ?: Bank())
    val x = if (id == this.id) this else courses.firstOrNull { it.id == id }?.let { Content(modules = it.modules, classes = it.classes, id = it.id, paper = it.paper, short = it.short, name = it.name, courses = courses, setup = setup) } ?: this
    if (pack == null || x.id != id) return x
    val mine = pack.questions.mapTo(HashSet()) { it.id }
    return x.copy(questions = x.questions.filter { it.id !in mine } + pack.questions, cards = x.cards + pack.cards, ten = pack.tests["ten"] ?: x.ten, own = x.tests + pack.tests, setup = setup.copy(pages = setup.pages + pack.pages, kinds = pack.kinds + setup.kinds))
}

/** The questions of a subject, kept on the phone so that tests work without internet; a newer pack replaces the old one. */
object Packs {
    private fun file(c: Context, id: String) = File(c.filesDir, "pack-$id.json")
    private fun read(s: String) = JSON.decodeFromString<Pack>(s).takeIf { it.v == 1 }
    fun kept(c: Context, id: String): Pack? = file(c, id).takeIf { it.exists() }?.let { runCatching { read(it.readText()) }.getOrNull() }
    /** What the student has of these subjects has changed: ask again at once. */
    fun old(c: Context, ids: Collection<String>) = ids.forEach { File(c.filesDir, "pack-$it.json.tag").delete() }
    /** The new pack; null when nothing is new. Throws [Said] with words for the student. */
    fun fresh(c: Context, id: String, pass: String?): Pack? {
        val f = file(c, id); val tag = File(c.filesDir, "${f.name}.tag")
        if (f.exists() && System.currentTimeMillis() - tag.lastModified() < LOOK) return null
        val h = URL("${BuildConfig.GATE}/pack/$id").openConnection() as HttpURLConnection
        try {
            h.connectTimeout = 10_000; h.readTimeout = 30_000; h.setRequestProperty("x-phone", Gate.phone); if (pass != null) h.setRequestProperty("Authorization", "Bearer $pass"); if (f.exists() && tag.exists()) h.setRequestProperty("If-None-Match", tag.readText())
            when (h.responseCode) {
                200 -> { val t = h.inputStream.bufferedReader().use { it.readText() }; val p = read(t) ?: return null; Source.write(f, t); tag.writeText(h.getHeaderField("ETag") ?: ""); return p }
                304 -> { tag.setLastModified(System.currentTimeMillis()); return null }
                401 -> throw Said("Sign in to open the tests of this subject.", 401)
                402 -> throw Said("The tests of this subject are part of the full course.", 402)
                409 -> throw Said("Your subjects are open on another phone.", 409)
                404 -> throw Said("The tests of this subject are being written. They come here by themselves.")
                else -> throw Said("The tests could not be fetched. Try again in a minute.")
            }
        } catch (e: java.io.IOException) { throw Said("No internet. The tests come here once you are connected.") } finally { h.disconnect() }
    }
}

/** Classes, questions and cards: the copy inside the app, or a newer one fetched earlier. Kept as a file, so everything but the videos works without internet. */
object Source {
    private const val FROM = BuildConfig.CONTENT
    private const val VERSION = 1
    private fun file(c: Context) = File(c.filesDir, "content-${c.packageManager.getPackageInfo(c.packageName, 0).lastUpdateTime}.json")
    private fun read(s: String) = JSON.decodeFromString<Content>(s).takeIf { it.v == VERSION && it.classes.isNotEmpty() && it.questions.size >= 10 && it.ten.all(it.byId::containsKey) }

    fun load(c: Context): Content {
        val f = file(c)
        if (f.exists()) runCatching { read(f.readText()) }.getOrNull()?.let { return it }
        return read(c.assets.open("content.json").bufferedReader().use { it.readText() })!!
    }

    /** Looks for new classes. Returns the new content, or null when there is nothing new. Sends nothing about the student. */
    fun fresh(c: Context): Content? = runCatching {
        if (FROM.isEmpty()) return null
        val f = file(c); val tag = File(c.filesDir, "${f.name}.tag")
        if (tag.exists() && System.currentTimeMillis() - tag.lastModified() < LOOK) return null
        val h = URL(FROM).openConnection() as HttpURLConnection
        h.connectTimeout = 10_000; h.readTimeout = 15_000
        if (tag.exists()) h.setRequestProperty("If-None-Match", tag.readText())
        try {
            if (h.responseCode == 304) { tag.setLastModified(System.currentTimeMillis()); return null }
            if (h.responseCode != 200) return null
            val text = h.inputStream.bufferedReader().use { it.readText() }
            val new = read(text) ?: return null
            c.filesDir.listFiles { x -> x.name.startsWith("content-") }?.forEach { it.delete() }
            write(f, text); tag.writeText(h.getHeaderField("ETag") ?: "")
            new
        } finally { h.disconnect() }
    }.getOrNull()

    /** Whole file or nothing: a phone that dies while saving keeps the last good copy. */
    fun write(f: File, text: String) { val a = AtomicFile(f); val o = a.startWrite(); try { o.write(text.toByteArray()); a.finishWrite(o) } catch (e: Exception) { a.failWrite(o); throw e } }
}
