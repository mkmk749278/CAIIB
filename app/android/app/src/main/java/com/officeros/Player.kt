package com.officeros

import android.content.Context
import androidx.activity.compose.BackHandler
import androidx.compose.animation.*
import androidx.compose.animation.core.*
import androidx.compose.foundation.*
import androidx.compose.foundation.gestures.*
import androidx.compose.foundation.interaction.collectIsDraggedAsState
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.*
import androidx.compose.ui.draw.*
import androidx.compose.ui.geometry.*
import androidx.compose.ui.graphics.*
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.*
import androidx.compose.ui.unit.*
import kotlinx.coroutines.*
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.*
import java.io.File

/** The spoken words of a class (tools/app/captions.py): [start, end, text, paragraph]. */
@Immutable class Words(val lines: List<Line>) {
    @Immutable class Line(val from: Float, val to: Float, val text: String, val part: Int)
    /** A paragraph is what the teacher says in one breath; [first] is its first line. */
    @Immutable class Part(val first: Int, val lines: List<Line>)
    val parts: List<Part> = lines.withIndex().groupBy { it.value.part }.values.map { L -> Part(L[0].index, L.map { it.value }) }
    private val of = IntArray(lines.size).also { a -> parts.forEachIndexed { i, p -> p.lines.indices.forEach { a[p.first + it] = i } } }
    /** The line being spoken at [t], or the last one before it; -1 before the first word. */
    fun line(t: Float): Int { var a = 0; var b = lines.size; while (a < b) { val m = (a + b) / 2; if (lines[m].from <= t) a = m + 1 else b = m }; return a - 1 }
    fun part(line: Int) = if (line < 0) 0 else of[line]
    /** What stands under the picture; it goes a moment after the voice stops. */
    fun shown(t: Float) = line(t).let { i -> if (i >= 0 && t < lines[i].to + 1.2f) lines[i].text else "" }

    companion object {
        fun read(s: String): Words? = JSON.parseToJsonElement(s).jsonObject.let { o -> if (o["v"]?.jsonPrimitive?.int != 1) null else Words(o.getValue("c").jsonArray.map { l -> val a = l.jsonArray; Line(a[0].jsonPrimitive.float, a[1].jsonPrimitive.float, a[2].jsonPrimitive.content, a[3].jsonPrimitive.int) }).takeIf { it.lines.isNotEmpty() } }
        /** From the phone, else from our server; kept, so that the next time needs no internet. Null when it cannot be had now: the class plays without. */
        suspend fun of(c: Context, k: Clazz, pass: suspend () -> String?): Words? {
            val mark = k.cc ?: return null; val name = "read-${k.id}-"; val f = File(c.filesDir, "$name$mark.json")
            return try {
                withContext(Dispatchers.IO) { if (f.exists()) runCatching { read(f.readText()) }.getOrNull() else null } ?: run {
                    val (n, t) = Gate.ask("GET", "/read/${k.path}", pass(), null); if (n != 200) return null
                    withContext(Dispatchers.IO) { read(t)?.also { c.filesDir.listFiles { x -> x.name.startsWith(name) }?.forEach { it.delete() }; Source.write(f, t) } }
                }
            } catch (e: CancellationException) { throw e } catch (e: Exception) { null }
        }
    }
}
/** "abm.A01" is kept as abm/A01, BFM's own "A01" as bfm/A01. */
val Clazz.path get() = if ('.' in id) id.replace('.', '/') else "bfm/$id"

fun rate(v: Float) = "%.2f".format(java.util.Locale.ENGLISH, v).trimEnd('0').trimEnd('.') + "×"
/** The sizes a class of ours is kept in, with what an hour of it takes (measured on ABM A01). */
val SHARP = listOf(Triple(0, "Auto", "Follows your connection"), Triple(1080, "1080p", "Sharpest, about 100 MB an hour"), Triple(720, "720p", "Clear on a phone, about 75 MB an hour"), Triple(480, "480p", "Saves data, about 60 MB an hour"))

/* ---------- under the picture ---------- */

/** A small switch or setting in the row under the picture. */
@Composable fun Chip(text: String, icon: ImageVector? = null, on: Boolean? = null, label: String? = null, onClick: () -> Unit) =
    Row(Modifier.tap(Pill, if (on == true) Strong else Panel, role = if (on != null) Role.Switch else Role.Button, label = label, onClick = onClick).then(if (on != null) Modifier.semantics { toggleableState = androidx.compose.ui.state.ToggleableState(on) } else Modifier).heightIn(min = 44.dp).padding(horizontal = 13.dp), Arrangement.spacedBy(6.dp), Alignment.CenterVertically) {
        val c = if (on == true) Ground else Strong
        if (icon != null) Icon(icon, null, Modifier.size(if (text.isEmpty()) 22.dp else 19.dp), c); if (text.isNotEmpty()) Text(text, style = T.small.copy(color = c, fontWeight = FontWeight.Medium), maxLines = 1)
    }

/** The words below the picture, never on it: the sums at the foot of a board stay free. The height does not jump. */
@Composable fun Strip(w: Words, clock: FloatState) {
    val t by remember(w) { derivedStateOf { w.shown(clock.floatValue) } }
    Box(Modifier.fillMaxWidth().background(Panel).heightIn(min = 68.dp).padding(18.dp, 9.dp), Alignment.Center) { Text(t, style = T.bodyM, textAlign = TextAlign.Center) }
}

/** The whole class as text. The words being spoken are marked and stay in view; a touch on a paragraph plays from there. */
@Composable fun ReadAlong(w: Words, k: Clazz, clock: FloatState, modifier: Modifier, play: (Int) -> Unit) {
    val list = rememberLazyListState(); val line by remember(w) { derivedStateOf { w.line(clock.floatValue) } }; val here = w.part(line)
    var follow by rememberSaveable { mutableStateOf(true) }; val drag by list.interactionSource.collectIsDraggedAsState(); LaunchedEffect(drag) { if (drag) follow = false }
    val heads = remember(w, k) { val m = HashMap<Int, String>(); k.ch.forEach { c -> val i = w.parts.indexOfFirst { it.lines.last().to > c.at + .5f }; if (i >= 0) m.putIfAbsent(i, c.t) }; m }
    val lift = with(androidx.compose.ui.platform.LocalDensity.current) { 90.dp.roundToPx() }; val first = remember { booleanArrayOf(true) }
    LaunchedEffect(here, follow) { if (follow) { if (first[0]) list.scrollToItem(here, -lift) else list.animateScrollToItem(here, -lift); first[0] = false } }
    Box(modifier) {
        LazyColumn(Modifier.fillMaxSize(), list, PaddingValues(18.dp, 8.dp, 18.dp, 90.dp + WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding())) {
            itemsIndexed(w.parts, { i, _ -> i }) { i, p ->
                Column {
                    heads[i]?.let { Text(it, Modifier.padding(top = 20.dp, bottom = 4.dp).semantics { heading() }, style = T.h2) }
                    val on = i == here && line >= 0; val now = if (on) line - p.first else -1; val mark = Accent
                    Text(if (!on) AnnotatedString(p.lines.joinToString(" ") { it.text }) else buildAnnotatedString { p.lines.forEachIndexed { n, l -> if (n > 0) append(" "); if (n == now) withStyle(SpanStyle(color = mark, fontWeight = FontWeight.Medium)) { append(l.text) } else append(l.text) } },
                        Modifier.fillMaxWidth().tap(R12) { follow = true; play(p.lines[0].from.toInt()) }.padding(6.dp, 7.dp), style = T.body.copy(color = if (on) Strong else Soft))
                }
            }
        }
        AnimatedVisibility(!follow, Modifier.align(Alignment.BottomCenter).navigationBarsPadding().padding(bottom = 18.dp), fadeIn() + slideInVertically { it }, fadeOut() + slideOutVertically { it }) {
            Row(Modifier.tap(Pill, Strong) { follow = true }.heightIn(min = 48.dp).padding(horizontal = 20.dp), verticalAlignment = Alignment.CenterVertically) { Text("Back to the voice", style = T.small.copy(color = Ground, fontWeight = FontWeight.Medium)) }
        }
    }
}
@Composable private fun Text(text: AnnotatedString, modifier: Modifier, style: TextStyle) = androidx.compose.material3.Text(text, modifier, style = style)

/* ---------- settings ---------- */

/** [fine]: our own player takes any speed; YouTube's only steps of a quarter. */
@OptIn(ExperimentalMaterial3Api::class)
@Composable fun SpeedSheet(now: Float, len: Int, fine: Boolean, close: () -> Unit, set: (Float) -> Unit) = Sheet("Speed", close) {
    Column(Modifier.verticalScroll(rememberScrollState()), horizontalAlignment = Alignment.CenterHorizontally) {
        Text(rate(now), Modifier.liveRegion(), style = T.title.copy(fontFeatureSettings = "tnum")); if (len > 0) Text("This class takes ${mins((len / now).toInt())}", style = T.small)
        if (fine) {
            Row(Modifier.fillMaxWidth().padding(top = 8.dp), Arrangement.spacedBy(6.dp), Alignment.CenterVertically) {
                fun step(d: Int) = set((Math.round(now * 20) + d).coerceIn(10, 40) / 20f)
                IconBtn(Ic.less, "Slower", enabled = now > .5f) { step(-1) }
                Slider(now, { v -> set(Math.round(v * 20) / 20f) }, Modifier.weight(1f).semantics { contentDescription = "Speed" }, valueRange = .5f..2f, colors = SliderDefaults.colors(thumbColor = Strong, activeTrackColor = Strong, inactiveTrackColor = Lift))
                IconBtn(Ic.more, "Faster", enabled = now < 2f) { step(1) }
            }
        }
        Row(Modifier.fillMaxWidth().padding(top = 12.dp).semantics { selectableGroup() }, Arrangement.spacedBy(6.dp)) { listOf(.75f, 1f, 1.25f, 1.5f, 1.75f, 2f).forEach { v -> val on = v == now
            Box(Modifier.weight(1f).tap(R12, if (on) Strong else Panel, role = Role.RadioButton, chosen = on, label = rate(v)) { set(v) }.heightIn(min = 48.dp), Alignment.Center) { Text(rate(v).dropLast(1), style = T.small.copy(color = if (on) Ground else Strong, fontWeight = FontWeight.Medium), maxLines = 1) } } }
        Text(if (fine) "Kept for every class. Hold a finger on the picture for double speed." else "Kept for every class.", Modifier.padding(top = 14.dp, bottom = 6.dp), style = T.tiny, textAlign = TextAlign.Center)
    }
}
@Composable fun SharpSheet(now: Int, seen: Int, close: () -> Unit, set: (Int) -> Unit) = Sheet("Video quality", close) {
    Column(Modifier.verticalScroll(rememberScrollState())) { SHARP.forEach { (h, t, sub) -> val on = h == now
        Row(Modifier.fillMaxWidth().tap(R12, role = Role.RadioButton, chosen = on) { set(h); close() }.padding(2.dp, 11.dp), Arrangement.spacedBy(12.dp), Alignment.CenterVertically) {
            Column(Modifier.weight(1f)) { Text(t, style = T.row); Text(if (h == 0 && now == 0 && seen > 0) "Follows your connection, ${seen}p now" else sub, style = T.small) }; if (on) Icon(Ic.tick, null, Modifier.size(22.dp), Accent)
        } } }
}

/* ---------- on the picture of our own player ---------- */

private val Veil = Color(0x8C000000)
@Composable private fun Knob(icon: ImageVector, label: String, size: Dp = 48.dp, glyph: Dp = 25.dp, on: Boolean = false, onClick: () -> Unit) =
    Box(Modifier.size(size).tap(Pill, if (on) Color.White else Color.Transparent, label = label, onClick = onClick), Alignment.Center) { Icon(icon, null, Modifier.size(glyph), if (on) Color.Black else Color.White) }

/** Play, ten seconds either way, the line of the class with its chapters, captions, settings, whole screen. A touch shows or hides it; a double touch at a side skips; a held finger doubles the speed. */
@Composable fun BoxScope.Controls(p: Stream, k: Clazz, words: Words?, caps: Boolean, big: Boolean, setCaps: (Boolean) -> Unit, setBig: (Boolean) -> Unit, speed: () -> Unit, sharp: () -> Unit) {
    var shown by remember { mutableStateOf(true) }; var touch by remember { mutableIntStateOf(0) }; var want by remember { mutableFloatStateOf(-1f) }; var fast by remember { mutableStateOf(false) }; var jump by remember { mutableIntStateOf(0) }
    val feel = feel()
    LaunchedEffect(shown, touch, p.playing, want >= 0) { if (shown && p.playing && want < 0) { delay(3200); shown = false } }
    LaunchedEffect(jump, touch) { if (jump != 0) { delay(650); jump = 0 } }
    fun skip(d: Int) { p.skip(d); jump = if (jump * d > 0) jump + d else d; touch++; feel.performHapticFeedback(androidx.compose.ui.hapticfeedback.HapticFeedbackType.ContextClick) }
    Box(Modifier.matchParentSize().pointerInput(p) {
        detectTapGestures(onDoubleTap = { o -> if (o.x < size.width * .38f) skip(-10) else if (o.x > size.width * .62f) skip(10) else p.toggle() }, onLongPress = { if (p.playing) { fast = true; p.hurry(true) } }, onTap = { shown = !shown; touch++ },
            onPress = { tryAwaitRelease(); if (fast) { fast = false; p.hurry(false) } })
    }.semantics { contentDescription = if (shown) "Video" else "Video. Touch twice for the controls"; onClick { shown = true; touch++; true } })
    if (fast) Row(Modifier.align(Alignment.TopCenter).padding(top = 12.dp).clip(Pill).background(Veil).padding(14.dp, 7.dp)) { Text("2× while you hold", style = T.small.copy(color = Color.White, fontWeight = FontWeight.Medium)) }
    if (jump != 0) Box(Modifier.align(if (jump < 0) Alignment.CenterStart else Alignment.CenterEnd).padding(horizontal = if (big) 90.dp else 34.dp).clip(Pill).background(Veil).padding(16.dp, 10.dp)) { Text("${if (jump > 0) "+" else "−"}${kotlin.math.abs(jump)} s", style = T.bodyB.copy(color = Color.White)) }
    if (p.busy) CircularProgressIndicator(Modifier.align(Alignment.Center).size(if (big) 76.dp else 62.dp), Color.White, 2.5.dp, Color.Transparent)

    // on the whole screen the words lie over the foot of the picture, and move up when the controls come
    if (caps && big && words != null) { val t by remember(words) { derivedStateOf { words.shown(p.at / 1000f) } }; val up by animateDpAsState(if (shown) 84.dp else 18.dp, label = "caption")
        if (t.isNotEmpty()) Box(Modifier.align(Alignment.BottomCenter).offset { IntOffset(0, -up.roundToPx()) }.padding(horizontal = 60.dp).clip(RoundedCornerShape(8.dp)).background(Color(0xB8000000)).padding(12.dp, 5.dp)) { Text(t, style = T.row.copy(color = Color.White), textAlign = TextAlign.Center) } }

    AnimatedVisibility(shown && !fast, Modifier.matchParentSize(), fadeIn(tween(140)), fadeOut(tween(200))) {
        Box(Modifier.fillMaxSize().background(Brush.verticalGradient(0f to Color(0x73000000), .3f to Color(0x26000000), .6f to Color(0x26000000), 1f to Color(0xB3000000))).then(if (big) Modifier.windowInsetsPadding(WindowInsets.displayCutout).padding(horizontal = 12.dp, vertical = 6.dp) else Modifier)) {
            Row(Modifier.align(Alignment.TopEnd).fillMaxWidth(), Arrangement.End, Alignment.CenterVertically) {
                if (big) { Knob(Ic.back, "Small picture") { setBig(false) }; Text(k.t, Modifier.weight(1f).padding(horizontal = 6.dp), style = T.bodyM.copy(color = Color.White), maxLines = 1, overflow = TextOverflow.Ellipsis) }
                if (big && words != null) { Knob(Ic.cc, "Captions", on = caps, glyph = 24.dp) { touch++; setCaps(!caps) }; Spacer(Modifier.width(4.dp)) }
                if (big) Box(Modifier.tap(Pill, label = "Speed ${rate(p.rate)}") { touch++; speed() }.heightIn(min = 48.dp).padding(horizontal = 12.dp), Alignment.Center) { Text(rate(p.rate), style = T.bodyM.copy(color = Color.White)) }
                if (big) Knob(Ic.gear, "Video quality") { touch++; sharp() }
            }
            Row(Modifier.align(Alignment.Center), Arrangement.spacedBy(if (big) 44.dp else 26.dp), Alignment.CenterVertically) {
                Knob(Ic.back10, "Back ten seconds", 56.dp, 31.dp) { skip(-10) }
                Box(Modifier.size(if (big) 76.dp else 62.dp).tap(Pill, Veil, label = if (p.playing) "Pause" else "Play") { touch++; p.toggle() }, Alignment.Center) { Icon(if (p.playing) Ic.pause else Ic.play, null, Modifier.size(if (big) 38.dp else 32.dp), Color.White) }
                Knob(Ic.on10, "Forward ten seconds", 56.dp, 31.dp) { skip(10) }
            }
            Column(Modifier.align(Alignment.BottomCenter).fillMaxWidth()) {
                val at = if (want >= 0) want * p.len else p.at.toFloat()
                Row(Modifier.fillMaxWidth().padding(start = 14.dp), verticalAlignment = Alignment.Bottom) {
                    Text("${mmss((at / 1000).toInt())} / ${mmss((p.len / 1000).toInt())}", Modifier.padding(bottom = 6.dp), style = T.tiny.copy(color = Color.White, fontFeatureSettings = "tnum"))
                    val c = k.ch.lastOrNull { it.at * 1000f <= at + 400 }?.t.orEmpty(); Text(if (c.isEmpty()) "" else "  ·  $c", Modifier.weight(1f).padding(bottom = 6.dp), style = T.tiny.copy(color = Color.White), maxLines = 1, overflow = TextOverflow.Ellipsis)
                    Knob(if (big) Ic.small else Ic.whole, if (big) "Small picture" else "Whole screen") { setBig(!big) }
                }
                Line(p, k, want, { want = it; touch++ }) { p.seek((want * p.len / 1000).toInt(), false); want = -1f; touch++ }
            }
        }
    }
}
/** The line of the class: a small gap at every chapter; a finger anywhere on it moves it. */
@Composable private fun Line(p: Stream, k: Clazz, want: Float, drag: (Float) -> Unit, drop: () -> Unit) {
    val go by rememberUpdatedState(drag); val end by rememberUpdatedState(drop); val grow by animateFloatAsState(if (want >= 0) 1f else 0f, label = "line")
    Canvas(Modifier.fillMaxWidth().height(30.dp).pointerInput(Unit) {
        val pad = 14.dp.toPx(); fun f(x: Float) = ((x - pad) / (size.width - 2 * pad)).coerceIn(0f, 1f)
        awaitEachGesture {
            val d = awaitFirstDown(); d.consume(); go(f(d.position.x))
            while (true) { val e = awaitPointerEvent().changes.firstOrNull { it.id == d.id } ?: break; e.consume(); if (!e.pressed) break; go(f(e.position.x)) }
            end()
        }
    }
        .semantics { contentDescription = "Place in the class"; progressBarRangeInfo = ProgressBarRangeInfo((p.at / maxOf(1f, p.len.toFloat())).coerceIn(0f, 1f), 0f..1f); setProgress { v -> go(v.coerceIn(0f, 1f)); end(); true } }) {
        val n = maxOf(1f, p.len.toFloat()); val pad = 14.dp.toPx(); val w = size.width - 2 * pad; val h = (3.5f + 2.5f * grow).dp.toPx(); val y = size.height * .42f; val at = if (want >= 0) want else (p.at / n).coerceIn(0f, 1f); val gap = 1.5.dp.toPx()
        val cuts = (listOf(0f) + k.ch.drop(1).map { (it.at * 1000f / n).coerceIn(0f, 1f) } + 1f).zipWithNext()
        fun part(c: Color, to: Float) = cuts.forEach { (a, b) -> val z = minOf(b, to); val x = pad + a * w + if (a > 0) gap else 0f; val e = pad + z * w - if (z == b && b < 1) gap else 0f; if (e > x) drawRoundRect(c, Offset(x, y - h / 2), Size(e - x, h), CornerRadius(h / 2)) }
        part(Color(0x59FFFFFF), 1f); part(Color(0x73FFFFFF), (p.ahead / n).coerceIn(0f, 1f)); part(Color.White, at); drawCircle(Color.White, (5.5f + 3 * grow).dp.toPx(), Offset(pad + at * w, y))
    }
}
