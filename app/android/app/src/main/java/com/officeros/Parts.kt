package com.officeros

import androidx.compose.animation.core.*
import androidx.compose.foundation.*
import androidx.compose.foundation.gestures.*
import androidx.compose.foundation.interaction.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.*
import androidx.compose.foundation.selection.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.draw.*
import androidx.compose.ui.geometry.*
import androidx.compose.ui.graphics.*
import androidx.compose.ui.graphics.drawscope.*
import androidx.compose.ui.graphics.vector.*
import androidx.compose.ui.hapticfeedback.*
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.*
import androidx.compose.ui.text.style.*
import androidx.compose.ui.unit.*

val Sans = FontFamily(Font(R.font.dm_sans_400, FontWeight.Normal), Font(R.font.dm_sans_500, FontWeight.Medium), Font(R.font.dm_sans_700, FontWeight.Bold))

/** Five quiet themes. Each has one accent, for progress and the place you are at; green and red only ever mean right and wrong. */
class Shade(val name: String, val dark: Boolean, ground: Long, panel: Long, lift: Long, line: Long, strong: Long, soft: Long, accent: Long, good: Long, bad: Long, sheet: Long) {
    val ground = Color(ground); val panel = Color(panel); val lift = Color(lift); val line = Color(line); val strong = Color(strong); val soft = Color(soft); val accent = Color(accent); val good = Color(good); val bad = Color(bad); val sheet = Color(sheet)
}
val SHADES = linkedMapOf(
    "paper" to Shade("Paper", false, 0xFFFFFFFF, 0xFFF5F5F6, 0xFFE9E9EC, 0xFFE4E4E8, 0xFF111113, 0xFF65656E, 0xFF2F5BE0, 0xFF0B7A4B, 0xFFC2362B, 0xFFFFFFFF),
    "sand" to Shade("Sand", false, 0xFFFAF6EE, 0xFFF1EBDF, 0xFFE5DDCD, 0xFFE0D8C8, 0xFF2A231A, 0xFF6A5F50, 0xFFA34A1F, 0xFF1F6B45, 0xFFB03024, 0xFFFDFAF4),
    "mist" to Shade("Mist", false, 0xFFF4F8F7, 0xFFE8EFED, 0xFFD9E4E1, 0xFFD5E0DD, 0xFF10231F, 0xFF52655F, 0xFF0B6E69, 0xFF0A7245, 0xFFB5322A, 0xFFF9FCFB),
    "night" to Shade("Night", true, 0xFF0C0C0D, 0xFF18181A, 0xFF27272A, 0xFF2B2B2F, 0xFFF4F4F5, 0xFFA2A2AB, 0xFF8CA8FF, 0xFF55C592, 0xFFFF8A7D, 0xFF141416),
    "ocean" to Shade("Ocean", true, 0xFF0B1420, 0xFF14202F, 0xFF21303F, 0xFF253546, 0xFFEAF1F8, 0xFF9DB0C3, 0xFF62C8DC, 0xFF5CCB98, 0xFFFF9184, 0xFF101B29))
private var shade by mutableStateOf(SHADES.getValue("paper")); private var letters by mutableStateOf(Type(shade.strong, shade.soft, 1f)); private var ticks = true
/** The four colours the notes are printed in (paper, ink, blue, amber) become the theme's own; every shade between them follows. Null: the Paper theme, nothing to change. */
fun inks(): ColorFilter? { val s = shade; if (s === SHADES["paper"]) return null
    val from = listOf(0xFFFFFFFF, 0xFF111113, 0xFF2F5BE0, 0xFF8A5A00).map { Color(it) }; val to = listOf(s.ground, s.strong, s.accent, Color(if (s.dark) 0xFFF0C36A else 0xFF8A5A00))
    fun rgb(c: Color) = doubleArrayOf(c.red * 255.0, c.green * 255.0, c.blue * 255.0)
    val a = Array(4) { i -> rgb(from[i]) + 1.0 + rgb(to[i]) }   // 4 equations, solved for the three outputs together
    for (c in 0..3) { val p = (c..3).maxBy { kotlin.math.abs(a[it][c]) }; val x = a[c]; a[c] = a[p]; a[p] = x
        for (j in 6 downTo c) a[c][j] /= a[c][c]; for (r in 0..3) if (r != c) { val k = a[r][c]; for (j in c..6) a[r][j] -= k * a[c][j] } }
    return ColorFilter.colorMatrix(ColorMatrix(FloatArray(20).also { m -> for (o in 0..2) { for (i in 0..2) m[o * 5 + i] = a[i][4 + o].toFloat(); m[o * 5 + 4] = a[3][4 + o].toFloat() }; m[18] = 1f }))
}
fun shadeName() = SHADES.entries.first { it.value === shade }.key
val Ground get() = shade.ground; val Panel get() = shade.panel; val Lift get() = shade.lift; val Line get() = shade.line; val Strong get() = shade.strong; val Soft get() = shade.soft
val Accent get() = shade.accent; val Good get() = shade.good; val Bad get() = shade.bad; val T get() = letters
val R20 = RoundedCornerShape(20.dp); val R16 = RoundedCornerShape(16.dp); val R14 = RoundedCornerShape(14.dp); val R12 = RoundedCornerShape(12.dp); val Pill = RoundedCornerShape(50)

class Type(strong: Color, soft: Color, val scale: Float) {
    private val base = TextStyle(fontFamily = Sans, color = strong, lineBreak = LineBreak.Paragraph)
    private fun s(size: Int, line: Float, w: FontWeight = FontWeight.Normal, gap: Float = 0f) = base.copy(fontSize = (size * scale).sp, lineHeight = (size * line * scale).sp, fontWeight = w, letterSpacing = gap.em)
    val body = s(16, 1.5f); val bodyB = body.copy(fontWeight = FontWeight.Bold); val bodyM = body.copy(fontWeight = FontWeight.Medium)
    val small = s(15, 1.42f).copy(color = soft); val tiny = s(14, 1.42f).copy(color = soft)
    val row = s(17, 1.35f, FontWeight.Medium); val ask = s(21, 1.36f, FontWeight.Medium, -.01f)
    val title = s(30, 1.14f, FontWeight.Bold, -.025f).copy(lineBreak = LineBreak.Heading); val h1 = s(24, 1.2f, FontWeight.Bold, -.02f).copy(lineBreak = LineBreak.Heading); val h2 = s(18, 1.3f, FontWeight.Bold, -.01f)
    val point = s(20, 1.35f, FontWeight.Bold, -.012f).copy(lineBreak = LineBreak.Heading)
    val digits = s(17, 1.2f, FontWeight.Medium).copy(fontFeatureSettings = "tnum")
}

@Composable fun Look(p: Prefs = Prefs(), night: Boolean = isSystemInDarkTheme(), content: @Composable () -> Unit) {
    val s = SHADES[p.theme] ?: SHADES.getValue(if (night) "night" else "paper"); ticks = p.feel
    if (shade !== s || letters.scale != p.size) { shade = s; letters = Type(s.strong, s.soft, p.size) }
    val c = remember(s) { (if (s.dark) darkColorScheme() else lightColorScheme()).copy(primary = s.strong, onPrimary = s.ground, primaryContainer = s.lift, onPrimaryContainer = s.strong, background = s.ground, onBackground = s.strong, surface = s.sheet, onSurface = s.strong, onSurfaceVariant = s.soft,
        surfaceContainerHigh = s.sheet, surfaceContainerLow = s.sheet, surfaceContainerHighest = s.lift, secondaryContainer = s.lift, onSecondaryContainer = s.strong, tertiaryContainer = s.lift, onTertiaryContainer = s.strong, outline = s.soft, outlineVariant = s.line, error = s.bad) }
    MaterialTheme(c) { CompositionLocalProvider(LocalTextStyle provides T.body, content = content) }
}
/** The light tick under the finger, unless the student turned it off. */
class Feel(private val h: HapticFeedback) { fun performHapticFeedback(t: HapticFeedbackType) { if (ticks) h.performHapticFeedback(t) } }
@Composable fun feel(): Feel { val h = LocalHapticFeedback.current; return remember(h) { Feel(h) } }

/** Every press in the app: gives way under the finger, a light tick, and a ripple cut to its shape. The scale is read while drawing, so a press never recomposes the screen. */
@Composable fun Modifier.tap(shape: Shape = R16, fill: Color = Color.Transparent, edge: Color? = null, edgeWidth: Dp = 1.dp, enabled: Boolean = true, role: Role = Role.Button, chosen: Boolean? = null, label: String? = null, onClick: () -> Unit): Modifier {
    val src = remember { MutableInteractionSource() }
    val down by src.collectIsPressedAsState()
    val k = animateFloatAsState(if (down) .97f else 1f, spring(dampingRatio = .6f, stiffness = 900f), label = "press")
    val feel = feel()
    val act = { feel.performHapticFeedback(HapticFeedbackType.ContextClick); onClick() }
    val base = graphicsLayer { scaleX = k.value; scaleY = k.value }.clip(shape).background(fill).then(if (edge != null) Modifier.border(edgeWidth, edge, shape) else Modifier)
    return (if (chosen != null) base.selectable(chosen, src, ripple(color = Strong), enabled, role, act) else base.clickable(src, ripple(color = Strong), enabled, role = role, onClick = act))
        .then(if (label != null) Modifier.semantics { contentDescription = label } else Modifier)
}

@Composable fun Main(text: String, modifier: Modifier = Modifier, onClick: () -> Unit) = Box(modifier.fillMaxWidth().tap(fill = Strong, onClick = onClick).heightIn(min = 54.dp).padding(16.dp, 10.dp), Alignment.Center) {
    Text(text, style = T.row.copy(color = Ground), textAlign = TextAlign.Center)
}
@Composable fun Quiet(text: String, modifier: Modifier = Modifier, onClick: () -> Unit) = Box(modifier.tap(onClick = onClick).heightIn(min = 48.dp).padding(horizontal = 12.dp), Alignment.Center) {
    Text(text, style = T.small.copy(color = Strong, fontWeight = FontWeight.Medium), textAlign = TextAlign.Center)
}
@Composable fun IconBtn(icon: ImageVector, label: String, tint: Color = Strong, enabled: Boolean = true, chosen: Boolean? = null, onClick: () -> Unit) =
    Box(Modifier.size(48.dp).tap(R14, enabled = enabled, chosen = chosen, label = label, onClick = onClick), Alignment.Center) { Icon(icon, null, Modifier.size(25.dp), if (enabled) tint else Line) }

/** The one thing this page is about. */
@Composable fun Hero(modifier: Modifier = Modifier, content: @Composable ColumnScope.() -> Unit) = Column(modifier.padding(horizontal = 14.dp).fillMaxWidth().clip(R20).background(Panel).padding(20.dp, 22.dp), content = content)

/** The one line to remember: it stands out by size alone. */
@Composable fun Point(text: String, modifier: Modifier = Modifier) = Text(text.capital(), modifier.padding(vertical = 8.dp), style = T.point)
fun String.capital() = replaceFirstChar { it.titlecase() }

/** The right answer gets a green edge. */
@Composable fun Modifier.marked(on: Boolean, color: Color = Good): Modifier {
    if (!on) return this
    val p = remember { Animatable(0f) }
    LaunchedEffect(Unit) { p.animateTo(1f, tween(260)) }
    return drawWithContent { drawContent(); val w = 2.dp.toPx(); drawRoundRect(color, Offset(w / 2, w / 2), Size(size.width - w, size.height - w), CornerRadius(15.dp.toPx()), Stroke(w), alpha = p.value) }
}

@Composable fun Head(title: String, right: String = "", back: (() -> Unit)? = null, tab: Boolean = false, modifier: Modifier = Modifier, end: @Composable RowScope.() -> Unit = {}) =
    Row(modifier.fillMaxWidth().statusBarsPadding().heightIn(min = if (tab) 76.dp else 60.dp).padding(start = if (back != null) 6.dp else 18.dp, end = 18.dp), Arrangement.spacedBy(10.dp), Alignment.CenterVertically) {
        if (back != null) IconBtn(Ic.back, "Back", onClick = back)
        Text(title, Modifier.weight(1f).semantics { heading() }, style = if (tab) T.title else T.row, maxLines = 1, overflow = TextOverflow.Ellipsis)
        if (right.isNotEmpty()) Text(right, style = T.small)
        end()
    }

@Composable fun Bar(part: Float, modifier: Modifier = Modifier, color: Color = Accent) {
    val p = animateFloatAsState(part.coerceIn(0f, 1f), spring(stiffness = 200f), label = "bar")
    Box(modifier.fillMaxWidth().height(4.dp).drawBehind { val r = CornerRadius(size.height / 2); drawRoundRect(Line, cornerRadius = r); if (p.value > 0f) drawRoundRect(color, size = Size(size.width * p.value, size.height), cornerRadius = r) })
}
@Composable fun RowLine(title: String, sub: String, onClick: () -> Unit) = Column(Modifier.fillMaxWidth()) {
    Row(Modifier.fillMaxWidth().tap(R12, onClick = onClick).padding(2.dp, 14.dp), Arrangement.spacedBy(12.dp), Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) { Text(title, style = T.row); Text(sub, style = T.small) }
        Icon(Ic.go, null, Modifier.size(20.dp), Soft)
    }
    Rule()
}
@Composable fun Rule() = Box(Modifier.fillMaxWidth().height(1.dp).background(Line))

/** Two or more choices beside each other. */
@Composable fun Choice(title: String, sub: String, on: Boolean, modifier: Modifier = Modifier, side: Dp = 14.dp, onClick: () -> Unit) =
    Column(modifier.tap(fill = if (on) Color.Transparent else Panel, edge = if (on) Strong else null, edgeWidth = 2.dp, role = Role.RadioButton, chosen = on, onClick = onClick).padding(side, 12.dp)) {
        Text(title, style = T.bodyM); Text(sub, style = T.tiny)
    }
@Composable fun Note(title: String, sub: String, onClick: () -> Unit) = Row(Modifier.fillMaxWidth().tap(fill = Panel, onClick = onClick).padding(16.dp, 14.dp), Arrangement.spacedBy(12.dp), Alignment.CenterVertically) {
    Column(Modifier.weight(1f)) { Text(title, style = T.bodyM); Text(sub, style = T.tiny) }; Icon(Ic.go, null, Modifier.size(20.dp), Soft)
}
/** A subject as students say it, its full name in brackets behind it (2 Jan 2027: "they don't read the full subject name"). */
@Composable fun Paper(k: Course) = Text(androidx.compose.ui.text.buildAnnotatedString { pushStyle(androidx.compose.ui.text.SpanStyle(fontWeight = FontWeight.Bold)); append(k.short); pop(); append("  "); pushStyle(androidx.compose.ui.text.SpanStyle(Soft, T.small.fontSize, FontWeight.Normal)); append("(${k.name})"); pop() }, style = T.bodyM)
/** The subject being studied, and the way to another one. */
@Composable fun Subject(st: Store) {
    var open by androidx.compose.runtime.saveable.rememberSaveable { mutableStateOf(false) }; val shop = LocalShop.current
    Row(Modifier.tap(Pill, Panel, label = "${st.c.label}. Change the subject") { open = true }.heightIn(min = 48.dp).padding(start = 16.dp, end = 12.dp), Arrangement.spacedBy(6.dp), Alignment.CenterVertically) {
        Text(st.c.short, style = T.small.copy(color = Strong, fontWeight = FontWeight.Medium), maxLines = 1); Icon(Ic.down, null, Modifier.size(18.dp), Soft)
    }
    if (open) Sheet(if (st.c.id == BANK) "What are you studying for?" else "Choose a subject", { open = false }) {
        Column(Modifier.verticalScroll(rememberScrollState())) {
            @Composable fun way(title: String, sub: String, on: Boolean, id: String) = Row(Modifier.fillMaxWidth().tap(R12, role = Role.RadioButton, chosen = on) { open = false; st.course(id) }.padding(2.dp, 11.dp), Arrangement.spacedBy(12.dp), Alignment.CenterVertically) { Column(Modifier.weight(1f)) { Text(title, style = T.bodyM); Text(sub, style = T.tiny) }; if (on) Icon(Ic.tick, "Chosen", Modifier.size(22.dp), Accent) }
            if (st.c.id == BANK) { way("Bank exams", "Clerk and officer, practice against the clock, free", true, BANK); way("CAIIB and JAIIB", "For those who already work in a bank", false, "bfm"); return@Column }
            st.subjects().groupBy { it.paper }.forEach { (paper, L) ->
                Text(paper, Modifier.padding(top = 14.dp, bottom = 6.dp).semantics { heading() }, style = T.small)
                L.forEach { k -> val on = k.id == st.c.id; val out = k.classes.count { it.out() }
                    Row(Modifier.fillMaxWidth().tap(R12, role = Role.RadioButton, chosen = on) { open = false; st.course(k.id) }.padding(2.dp, 11.dp), Arrangement.spacedBy(12.dp), Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) { Paper(k); Text(if (k.id != "bfm" && shop?.purse?.open(k.id) == true) "open until ${day(shop.purse.mine.has.getValue(k.id).until)}" else if (out > 0) "$out of ${k.classes.size} classes open${if (k.id == "bfm") ", free" else ""}" else "${k.classes.size} classes, being made", style = T.tiny) }
                        if (on) Icon(Ic.tick, "Chosen", Modifier.size(22.dp), Accent)
                    }
                }
            }
            Text("Want to join a bank?", Modifier.padding(top = 14.dp, bottom = 6.dp).semantics { heading() }, style = T.small); way("Bank exams", "Clerk and officer, practice against the clock, free", false, BANK)
        }
    }
}
@OptIn(ExperimentalMaterial3Api::class)
@Composable fun Sheet(title: String, onClose: () -> Unit, content: @Composable ColumnScope.() -> Unit) = ModalBottomSheet(onClose, sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true), containerColor = MaterialTheme.colorScheme.surface, scrimColor = Color(0x99000000)) {
    Column(Modifier.fillMaxWidth().padding(horizontal = 18.dp).padding(bottom = 16.dp)) { Text(title, Modifier.padding(bottom = 8.dp).semantics { heading() }, style = T.h2); content() }
}

object Ic {
    private fun line(name: String, vararg d: String, fill: Boolean = false) = lazy(LazyThreadSafetyMode.NONE) {
        ImageVector.Builder(name, 24.dp, 24.dp, 24f, 24f).apply { d.forEach { addPath(PathParser().parsePathString(it).toNodes(), fill = if (fill) SolidColor(Color.White) else null, stroke = if (fill) null else SolidColor(Color.White), strokeLineWidth = 1.7f, strokeLineCap = StrokeCap.Round, strokeLineJoin = StrokeJoin.Round) } }.build()
    }
    private fun box(x: Float, y: Float, w: Float, h: Float, r: Float) = "M${x + r},${y}h${w - 2 * r}a$r,$r 0 0 1 $r,${r}v${h - 2 * r}a$r,$r 0 0 1 -$r,${r}h-${w - 2 * r}a$r,$r 0 0 1 -$r,-${r}v-${h - 2 * r}a$r,$r 0 0 1 $r,-${r}z"
    val back by line("back", "M15,5l-7,7l7,7"); val down by line("down", "M6,9l6,6l6,-6"); val go by line("go", "M9,6l6,6l-6,6"); val tick by line("tick", "M5,12.5l4.5,4.5L19,7.5"); val play by line("play", "M8,5.5v13l10.5,-6.5z", fill = true)
    val calc by line("calc", box(5f, 3f, 14f, 18f, 2.5f), "M8.5,7.5h7M8.5,12h.01M12,12h.01M15.5,12h.01M8.5,16h.01M12,16h.01M15.5,16h.01")
    val flag by line("flag", "M6,21V4h11l-2,4l2,4H6"); val flagOn by line("flagOn", "M5.2,3.2h13.2l-2.4,4.8l2.4,4.8H7v8.2H5.2z", fill = true)
    val grid by line("grid", box(4f, 4f, 6.5f, 6.5f, 1.5f), box(13.5f, 4f, 6.5f, 6.5f, 1.5f), box(4f, 13.5f, 6.5f, 6.5f, 1.5f), box(13.5f, 13.5f, 6.5f, 6.5f, 1.5f))
    val cards by line("cards", box(3.5f, 7.5f, 13f, 13f, 2.5f), "M8,4h10a2.5,2.5 0 0 1 2.5,2.5V16")
    val person by line("person", "M12,11.5a3.8,3.8 0 1 0 0,-7.6a3.8,3.8 0 0 0 0,7.6z", "M4.8,20.2c.7,-3.6 3.6,-5.6 7.2,-5.6s6.5,2 7.2,5.6"); val home by line("home", "M4,11l8,-7l8,7v8.5a1.5,1.5 0 0 1 -1.5,1.5H15v-6H9v6H5.5A1.5,1.5 0 0 1 4,19.5z")
    val cc by line("cc", box(3f, 5f, 18f, 14f, 3f), "M10.6,10.6a2.2,2.2 0 1 0 0,2.8M17.2,10.6a2.2,2.2 0 1 0 0,2.8"); val read by line("read", "M5,6h14M5,10.5h14M5,15h14M5,19.5h8"); val page by line("page", "M7,3.5h7l4.5,4.5v11a1.5,1.5 0 0 1 -1.5,1.5H7a1.5,1.5 0 0 1 -1.5,-1.5V5A1.5,1.5 0 0 1 7,3.5z", "M13.5,3.5V8.5H18.5M9,13h6M9,16.5h4")
    val find by line("find", "M10.5,17a6.5,6.5 0 1 0 0,-13a6.5,6.5 0 0 0 0,13z", "M15.3,15.3L20,20"); val keep by line("keep", "M12,4v11M7.5,11L12,15.5L16.5,11M5,19.5h14"); val pause by line("pause", "M7,5h3.4v14H7zM13.6,5H17v14h-3.4z", fill = true); val less by line("less", "M6,12h12"); val more by line("more", "M6,12h12M12,6v12"); val send by line("send", "M12,15V4M7.5,8L12,3.5L16.5,8M5,13v5.5A1.5,1.5 0 0 0 6.5,20h11a1.5,1.5 0 0 0 1.5,-1.5V13")
    val whole by line("whole", "M4,9V4.5H9M15,4.5h5V9M20,15v4.5H15M9,19.5H4V15"); val small by line("small", "M9,4.5V9H4M20,9H15V4.5M15,19.5V15h5M4,15H9v4.5")
    val gear by line("gear", "M4,7h9M17,7h3M4,17h3M11,17h9", "M15,9.2a2.2,2.2 0 1 0 0,-4.4a2.2,2.2 0 0 0 0,4.4zM9,19.2a2.2,2.2 0 1 0 0,-4.4a2.2,2.2 0 0 0 0,4.4z")
    val back10 by line("back10", "M12,4.5H8M10.5,2L8,4.5l2.5,2.5", "M8,4.5H12a8,8 0 1 1 -8,8", "M9.2,10.6l1.5,-1v6.2M13,11.4a1.6,1.6 0 0 1 3.2,0v2.6a1.6,1.6 0 0 1 -3.2,0z")
    val on10 by line("on10", "M13.5,2L16,4.5l-2.5,2.5", "M16,4.5H12a8,8 0 1 0 8,8", "M8.2,10.6l1.5,-1v6.2M12,11.4a1.6,1.6 0 0 1 3.2,0v2.6a1.6,1.6 0 0 1 -3.2,0z")
    val video by line("video", box(3f, 5f, 18f, 14f, 3f), "M10.5,9.3v5.4l4.5,-2.7z"); val test by line("test", box(5f, 4f, 14f, 17f, 2.5f), "M9,3.5h6v2.5H9zM8.8,13l2.2,2.2l4.2,-4.4")
}
