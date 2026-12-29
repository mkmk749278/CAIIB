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

val JSON = Json { ignoreUnknownKeys = true; encodeDefaults = false; explicitNulls = false }

@Immutable @Serializable data class Chapter(val at: Int, val t: String)
@Immutable @Serializable data class Clazz(val id: String, val m: String, val n: Int, val t: String, val h: String = "", val v: String? = null, val on: String? = null, val len: Int = 0,
    val ch: List<Chapter> = emptyList(), val pts: List<String> = emptyList()) {
    val opens: Long by lazy { on?.let { Instant.parse(it).toEpochMilli() } ?: Long.MAX_VALUE }
    fun out(now: Long = System.currentTimeMillis()) = v != null && opens <= now
}
@Immutable @Serializable data class CardText(val id: String, val c: String, val q: String, val a: String)
@Immutable @Serializable data class Opt(val t: String, val why: String? = null)
@Immutable @Serializable data class Slip(val v: Double, val tol: Double, val why: String)
@Immutable @Serializable data class Question(val id: String, val topic: String, val c: String, val q: String, val story: String? = null, val list: List<String> = emptyList(), val ask: String = "", val case: Boolean = false,
    val board: String, val why: String, val opts: List<Opt> = emptyList(), val a: Int = 0, val ans: Double = 0.0, val tol: Double = 0.0, val show: String = "", val unit: String = "",
    val slips: List<Slip> = emptyList(), val keys: String? = null, val note: String? = null, val at: Int? = null) {
    val typed get() = opts.isEmpty()
    val module get() = c.take(1)
}
@Immutable @Serializable data class Warm(val q: String, val opts: List<String>, val a: Int, val board: String, val right: String, val wrong: String)
@Immutable @Serializable data class Content(val v: Int, val modules: Map<String, String>, val warm: Warm, val classes: List<Clazz>, val cards: List<CardText>, val questions: List<Question>, val ten: List<String>) {
    val byId: Map<String, Question> by lazy { questions.associateBy { it.id } }
    val klass: Map<String, Clazz> by lazy { classes.associateBy { it.id } }
    val deck: Map<String, List<CardText>> by lazy { cards.groupBy { it.c } }
}

/** Classes, questions and cards: the copy inside the app, or a newer one fetched earlier. Kept as a file, so everything but the videos works without internet. */
object Source {
    private const val FROM = "https://raw.githubusercontent.com/mkmk749278/CAIIB/main/app/android/app/src/main/assets/content.json"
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
        val f = file(c); val tag = File(c.filesDir, "${f.name}.tag")
        if (tag.exists() && System.currentTimeMillis() - tag.lastModified() < 3 * 3600_000L) return null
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
