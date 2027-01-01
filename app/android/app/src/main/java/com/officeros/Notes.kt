package com.officeros

import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.pdf.PdfRenderer
import android.os.CancellationSignal
import android.os.ParcelFileDescriptor
import android.print.*
import androidx.compose.foundation.*
import androidx.compose.foundation.gestures.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.*
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.*
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.*
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.*
import androidx.core.content.FileProvider
import kotlinx.coroutines.*
import java.io.File
import java.net.HttpURLConnection
import java.net.URL

/** The notes of a class as pages (tools/app/notes.py), kept on the phone after the first time. */
object Notes {
    /** [a4]: the same notes laid out for paper. */
    fun file(c: Context, k: Clazz, a4: Boolean = false) = File(File(c.filesDir, "notes").apply { mkdirs() }, "OfficerOS ${k.path.replace('/', ' ').uppercase()} notes ${if (a4) "to print " else ""}${k.pdf}.pdf")
    suspend fun get(c: Context, k: Clazz, a4: Boolean = false, pass: suspend () -> String?): File {
        val f = file(c, k, a4); if (f.exists()) return f
        val p = pass(); return withContext(Dispatchers.IO) {
            val h = URL("${BuildConfig.GATE}/${if (a4) "print" else "notes"}/${k.path}").openConnection() as HttpURLConnection
            try {
                h.connectTimeout = 10_000; h.readTimeout = 30_000; h.setRequestProperty("x-phone", Gate.phone); if (p != null) h.setRequestProperty("Authorization", "Bearer $p")
                when (h.responseCode) { 200 -> {}; 401 -> throw Said("Sign in to read these notes.", 401); 402 -> throw Said("These notes are part of the full course.", 402); 409 -> throw Said("Your subjects are open on another phone.", 409); else -> throw Said("The notes could not be fetched. Try again in a minute.") }
                val part = File(f.path + ".part"); h.inputStream.use { i -> part.outputStream().use { i.copyTo(it) } }
                f.parentFile!!.listFiles { x -> x.name.substringBeforeLast(' ') == f.name.substringBeforeLast(' ') && x != part }?.forEach { it.delete() }
                if (!part.renameTo(f)) throw Said("There is no room left on this phone."); f
            } catch (e: java.io.IOException) { throw Said("No internet. Check it and try again.") } finally { h.disconnect() }
        }
    }
}
/** The A4 pages go to the phone's own print page, which can also save them. */
private fun print(c: Context, f: File) = c.getSystemService(PrintManager::class.java).print(f.nameWithoutExtension.substringBeforeLast(' '), object : PrintDocumentAdapter() {
    override fun onLayout(old: PrintAttributes?, new: PrintAttributes?, stop: CancellationSignal?, done: LayoutResultCallback, x: android.os.Bundle?) { if (stop?.isCanceled == true) done.onLayoutCancelled() else done.onLayoutFinished(PrintDocumentInfo.Builder("${f.nameWithoutExtension.substringBeforeLast(' ')}.pdf").setContentType(PrintDocumentInfo.CONTENT_TYPE_DOCUMENT).build(), old != new) }
    override fun onWrite(pages: Array<out PageRange>?, to: ParcelFileDescriptor, stop: CancellationSignal?, done: WriteResultCallback) { try { f.inputStream().use { i -> ParcelFileDescriptor.AutoCloseOutputStream(to).use { i.copyTo(it) } }; done.onWriteFinished(arrayOf(PageRange.ALL_PAGES)) } catch (e: java.io.IOException) { done.onWriteFailed(null) } }
}, PrintAttributes.Builder().setMediaSize(PrintAttributes.MediaSize.ISO_A4).build())
private fun send(c: Context, f: File) = runCatching { c.startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("application/pdf").putExtra(Intent.EXTRA_STREAM, FileProvider.getUriForFile(c, "${c.packageName}.files", f)).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION), null)) }

/** One page at a time is drawn, off the main thread. */
private class Sheets(f: File) {
    private val pdf = PdfRenderer(ParcelFileDescriptor.open(f, ParcelFileDescriptor.MODE_READ_ONLY)); private var over = false
    val n = pdf.pageCount; val shape = pdf.openPage(0).use { it.width / it.height.toFloat() }
    @Synchronized fun draw(i: Int, w: Int): Bitmap? = if (over) null else pdf.openPage(i).use { p -> Bitmap.createBitmap(w, w * p.height / p.width, Bitmap.Config.ARGB_8888).also { it.eraseColor(-1); p.render(it, null, null, PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY) } }
    @Synchronized fun end() { if (!over) { over = true; pdf.close() } }
}

@Composable fun NotesScreen(st: Store, me: Account, nav: Nav, id: String) {
    val k = st.c.klass[id]; if (k?.pdf == null) { LaunchedEffect(Unit) { nav.back() }; return }
    val ctx = LocalContext.current; var bad by remember { mutableStateOf("") }; var tries by remember { mutableIntStateOf(0) }; var file by remember { mutableStateOf<File?>(null) }; var pages by remember { mutableStateOf<Sheets?>(null) }
    LaunchedEffect(tries) { bad = ""; try { val f = Notes.get(ctx, k, pass = me::pass); pages = withContext(Dispatchers.IO) { Sheets(f) }; file = f } catch (e: CancellationException) { throw e } catch (e: Said) { bad = e.message!! } catch (e: Exception) { Notes.file(ctx, k).delete(); bad = "The notes did not open. Try again." } }
    var ask by rememberSaveable { mutableStateOf(false) }; var busy by remember { mutableStateOf(false) }; var said by remember { mutableStateOf("") }; val scope = rememberCoroutineScope()
    DisposableEffect(Unit) { onDispose { pages?.end() } }
    val white = st.s.prefs.white; val free = st.c.id == "bfm" || sample(k.id); val w = ctx.activity()?.window
    if (!free) DisposableEffect(w) { w?.addFlags(android.view.WindowManager.LayoutParams.FLAG_SECURE); onDispose { w?.clearFlags(android.view.WindowManager.LayoutParams.FLAG_SECURE) } }
    Column(Modifier.fillMaxSize().background(Panel)) {
        Head("Notes", back = nav::back, modifier = Modifier.background(Ground)) { if (file != null && (free || shadeName() != "paper")) IconBtn(Ic.send, if (free) "Print, save or send" else "How the pages look") { said = ""; ask = true } }
        if (ask) Sheet("Your notes", { ask = false }) {
            if (shadeName() != "paper") Switch("Pages in my theme", "Off: white pages. Printing is always on white.", !white) { on -> st.edit { it.copy(prefs = it.prefs.copy(white = !on)) } }
            fun a4(act: (File) -> Unit) { if (!busy) { busy = true; said = ""; scope.launch { try { act(Notes.get(ctx, k, true, me::pass)); ask = false } catch (e: CancellationException) { throw e } catch (e: Said) { said = e.message!! } catch (e: Exception) { said = "It did not work this time. Try again." }; busy = false } } }
            if (free) { RowLine("Print on A4 paper", "Book-size letters in two columns, little ink") { a4 { print(ctx.activity() ?: ctx, it) } }
            RowLine("Save or send the A4 pages", "To print at a shop, or from a computer") { a4 { send(ctx, it) } }
            RowLine("Save or send the phone pages", "Large letters, to read on a screen") { file?.let { send(ctx, it) }; ask = false } }
            if (said.isNotEmpty()) Text(said, Modifier.padding(top = 10.dp), style = T.small.copy(color = Bad))
        }
        val s = pages
        if (s == null) Column(Modifier.weight(1f).fillMaxWidth().padding(28.dp), Arrangement.Center, Alignment.CenterHorizontally) { Text(bad.ifEmpty { "Opening your notes" }, style = T.row, textAlign = TextAlign.Center); if (bad.isNotEmpty()) Main("Try again", Modifier.padding(top = 20.dp)) { tries++ } }
        else BoxWithConstraints(Modifier.weight(1f).fillMaxWidth()) { val full = maxWidth
            var zoom by rememberSaveable { mutableFloatStateOf(1f) }; val side = rememberScrollState(); val pinch = rememberTransformableState { z, _, _ -> zoom = (zoom * z).coerceIn(1f, 3f) }
            val look = if (white) null else inks(); val room = minOf(full, 720.dp); val wide = with(LocalDensity.current) { (room * zoom).roundToPx() }; val sharp = with(LocalDensity.current) { (room * if (zoom > 1.2f) 2f else 1f).roundToPx() }
            Box(Modifier.fillMaxSize().transformable(pinch, canPan = { false }).pointerInput(Unit) { detectTapGestures(onDoubleTap = { zoom = if (zoom > 1.1f) 1f else 2f }) }.horizontalScroll(side), Alignment.TopCenter) {
                LazyColumn(Modifier.width(with(LocalDensity.current) { maxOf(full, wide.toDp()) }).fillMaxHeight(), contentPadding = PaddingValues(0.dp, 10.dp, 0.dp, 24.dp + WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding()), verticalArrangement = Arrangement.spacedBy(10.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                    items(s.n, { it }) { i ->
                        val pic by produceState<ImageBitmap?>(null, i, sharp) { value = withContext(Dispatchers.IO) { s.draw(i, sharp)?.asImageBitmap() } ?: value }
                        Box(Modifier.width(with(LocalDensity.current) { wide.toDp() }).aspectRatio(s.shape).background(if (look == null) Color.White else Ground)) { pic?.let { Image(it, "Page ${i + 1} of ${s.n}", Modifier.fillMaxSize(), contentScale = ContentScale.FillBounds, colorFilter = look) } }
                    }
                }
            }
        }
    }
}
