package com.officeros

import android.content.Context
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.unit.*
import kotlinx.coroutines.*
import java.io.File
import java.io.FileOutputStream
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL

/** Classes kept on the phone. A class is two files of our own store (tools/app/hls.sh): the list, and one file for the picture and the voice. They lie where only this app can read,
 *  are never copied to a backup, and a paid class plays only while its subject is open. YouTube does not allow its videos to be saved, so BFM too plays from our own store. */
object Offline {
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main); private val jobs = HashMap<String, Job>()
    /** How far a class has come, 0 to 1. */
    val going = mutableStateMapOf<String, Float>()
    /** The kept classes and their bytes. */
    val kept = mutableStateMapOf<String, Long>()
    /** The mark of the video that was kept ([Clazz.r]). */
    val marks = mutableStateMapOf<String, String>()
    /** Why the last try stopped. */
    val why = mutableStateMapOf<String, String>()
    private fun root(c: Context) = File(c.noBackupFilesDir, "classes")
    private fun dir(c: Context, id: String) = File(root(c), id)
    fun look(c: Context) { scope.launch { val m = withContext(Dispatchers.IO) { root(c).listFiles { x -> x.isDirectory && File(x, "done").exists() }.orEmpty().associate { it.name to (File(it, "all.m4s").length() to File(it, "done").readText()) } }; kept.clear(); marks.clear(); m.forEach { (i, x) -> kept[i] = x.first; marks[i] = x.second } } }
    /** What the player opens, or null. */
    fun play(c: Context, k: Clazz): String? = dir(c, k.id).takeIf { File(it, "done").exists() }?.let { File(it, "list.m3u8").path }
    fun what(k: Clazz) = k.s?.takeIf { !it.startsWith("https") }

    fun start(c: Context, k: Clazz, h: Int, pass: suspend () -> String?) {
        if (k.id in going || k.id in kept) return; val app = c.applicationContext; val what = what(k) ?: return; why.remove(k.id); going[k.id] = 0f
        jobs[k.id] = scope.launch {
            try { try { fetch(app, k, Gate.link(what, pass), h) } catch (e: Over) { fetch(app, k, Gate.link(what, pass), h) }; marks[k.id] = k.r.orEmpty(); kept[k.id] = File(dir(app, k.id), "all.m4s").length() }
            catch (e: CancellationException) { throw e } catch (e: Said) { why[k.id] = e.message!! }
            catch (e: IOException) { why[k.id] = if (root(app).usableSpace < 30_000_000) "There is no room left on this phone." else "The internet stopped. Touch again to go on from there." }
            catch (e: Exception) { why[k.id] = "It could not be saved. Try again in a minute." } finally { going.remove(k.id); jobs.remove(k.id) }
        }
    }
    /** The same class once more, because its video was mended. */
    fun again(c: Context, k: Clazz, h: Int, pass: suspend () -> String?) { kept.remove(k.id); marks.remove(k.id); val d = dir(c, k.id); scope.launch { withContext(Dispatchers.IO) { File(d, "done").delete(); d.deleteRecursively() }; start(c, k, h, pass) } }
    fun stop(c: Context, id: String) { val j = jobs[id]; scope.launch { j?.cancelAndJoin(); drop(c, id) } }
    fun drop(c: Context, id: String) { kept.remove(id); why.remove(id); val d = dir(c, id); scope.launch(Dispatchers.IO) { File(d, "done").delete(); d.deleteRecursively() } }
    private class Over : Exception()
    private fun open(u: String, from: Long) = (URL(u).openConnection() as HttpURLConnection).apply { connectTimeout = 10_000; readTimeout = 20_000; setRequestProperty("x-phone", Gate.phone); if (from > 0) setRequestProperty("Range", "bytes=$from-") }
    private suspend fun fetch(c: Context, k: Clazz, link: String, h: Int) = withContext(Dispatchers.IO) {
        val id = k.id; val want = "$h ${k.r}"; val from = link.substringBeforeLast('/') + "/v$h/"; val d = dir(c, id).apply { mkdirs() }; val size = File(d, "size"); val all = File(d, "all.m4s")
        if (!size.exists() || size.readText() != want) { all.delete(); size.writeText(want) }  // another quality or video than the last try: from the start
        val l = open(from + "list.m3u8", 0); try { if (l.responseCode == 403) throw Over(); if (l.responseCode != 200) throw IOException(); File(d, "list.m3u8").writeText(l.inputStream.bufferedReader().use { it.readText() }) } finally { l.disconnect() }
        val have = all.length(); val v = open(from + "all.m4s", have)
        try {
            val n = v.responseCode; if (n == 403) throw Over(); if (n != 200 && n != 206) { all.delete(); throw IOException() }
            val at = if (n == 206) have else 0L; val whole = v.getHeaderField("Content-Range")?.substringAfter('/')?.toLongOrNull() ?: v.contentLengthLong; if (whole <= 0) throw IOException()
            v.inputStream.use { i -> FileOutputStream(all, n == 206).use { o -> val b = ByteArray(65536); var got = at; var told = 0L; while (true) { ensureActive(); val r = i.read(b); if (r < 0) break; o.write(b, 0, r); got += r; if (got - told > 300_000) { told = got; val p = got / whole.toFloat(); scope.launch { if (id in going) going[id] = p } } }; o.fd.sync() } }
            if (all.length() != whole) throw IOException(); File(d, "done").writeText(k.r.orEmpty())
        } finally { v.disconnect() }
    }
}
fun mb(n: Long) = "${maxOf(1, Math.round(n / 1e6))} MB"

/** Everything kept on this phone, and the way to make room. */
@Composable fun KeptSheet(st: Store, c: Context, close: () -> Unit) = Sheet("Saved classes", close) {
    val all = remember(st.c) { st.subjects().flatMap { s -> s.classes.map { it.id to (s.short to it.t) } }.toMap() }
    Column(Modifier.verticalScroll(rememberScrollState())) {
        if (Offline.kept.isEmpty()) Text("Nothing is saved now.", Modifier.padding(bottom = 16.dp))
        Offline.kept.entries.sortedBy { it.key }.forEach { (id, n) -> Row(Modifier.fillMaxWidth().padding(vertical = 6.dp), Arrangement.spacedBy(8.dp), Alignment.CenterVertically) {
            Column(Modifier.weight(1f)) { Text(all[id]?.second ?: id, style = T.bodyM); Text("${all[id]?.first.orEmpty()} · ${mb(n)}", style = T.tiny) }; Quiet("Remove") { Offline.drop(c, id) } } }
    }
}
