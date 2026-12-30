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

/** Plain paper by day, plain black by night, as the phone is set. One accent, for progress and the place you are at; green and red only ever mean right and wrong. */
class Shade(val ground: Color, val panel: Color, val lift: Color, val line: Color, val strong: Color, val soft: Color, val accent: Color, val good: Color, val bad: Color, val sheet: Color) { val type = Type(strong, soft) }
private val Day = Shade(Color(0xFFFFFFFF), Color(0xFFF5F5F6), Color(0xFFE9E9EC), Color(0xFFE4E4E8), Color(0xFF111113), Color(0xFF65656E), Color(0xFF2F5BE0), Color(0xFF0B7A4B), Color(0xFFC2362B), Color(0xFFFFFFFF))
private val Night = Shade(Color(0xFF0C0C0D), Color(0xFF18181A), Color(0xFF27272A), Color(0xFF2B2B2F), Color(0xFFF4F4F5), Color(0xFFA2A2AB), Color(0xFF8CA8FF), Color(0xFF55C592), Color(0xFFFF8A7D), Color(0xFF141416))
private var shade by mutableStateOf(Night)
val Ground get() = shade.ground; val Panel get() = shade.panel; val Lift get() = shade.lift; val Line get() = shade.line; val Strong get() = shade.strong; val Soft get() = shade.soft
val Accent get() = shade.accent; val Good get() = shade.good; val Bad get() = shade.bad; val T get() = shade.type
val R20 = RoundedCornerShape(20.dp); val R16 = RoundedCornerShape(16.dp); val R14 = RoundedCornerShape(14.dp); val R12 = RoundedCornerShape(12.dp); val Pill = RoundedCornerShape(50)

class Type(strong: Color, soft: Color) {
    private val base = TextStyle(fontFamily = Sans, color = strong, lineBreak = LineBreak.Paragraph)
    private fun s(size: Int, line: Float, w: FontWeight = FontWeight.Normal, gap: Float = 0f) = base.copy(fontSize = size.sp, lineHeight = (size * line).sp, fontWeight = w, letterSpacing = gap.em)
    val body = s(16, 1.5f); val bodyB = body.copy(fontWeight = FontWeight.Bold); val bodyM = body.copy(fontWeight = FontWeight.Medium)
    val small = s(15, 1.42f).copy(color = soft); val tiny = s(14, 1.42f).copy(color = soft)
    val row = s(17, 1.35f, FontWeight.Medium); val ask = s(21, 1.36f, FontWeight.Medium, -.01f)
    val title = s(30, 1.14f, FontWeight.Bold, -.025f).copy(lineBreak = LineBreak.Heading); val h1 = s(24, 1.2f, FontWeight.Bold, -.02f).copy(lineBreak = LineBreak.Heading); val h2 = s(18, 1.3f, FontWeight.Bold, -.01f)
    val point = s(20, 1.35f, FontWeight.Bold, -.012f).copy(lineBreak = LineBreak.Heading)
    val digits = s(17, 1.2f, FontWeight.Medium).copy(fontFeatureSettings = "tnum")
}

@Composable fun Look(night: Boolean = isSystemInDarkTheme(), content: @Composable () -> Unit) {
    val s = if (night) Night else Day; if (shade !== s) shade = s
    val c = if (night) darkColorScheme() else lightColorScheme()
    MaterialTheme(c.copy(primary = s.strong, onPrimary = s.ground, background = s.ground, onBackground = s.strong, surface = s.sheet, onSurface = s.strong, onSurfaceVariant = s.soft, surfaceContainerHigh = s.sheet, surfaceContainerLow = s.sheet,
        surfaceContainerHighest = s.lift, secondaryContainer = s.lift, onSecondaryContainer = s.strong, outline = s.line, outlineVariant = s.line)) { CompositionLocalProvider(LocalTextStyle provides T.body, content = content) }
}

/** Every press in the app: gives way under the finger, a light tick, and a ripple cut to its shape. The scale is read while drawing, so a press never recomposes the screen. */
@Composable fun Modifier.tap(shape: Shape = R16, fill: Color = Color.Transparent, edge: Color? = null, edgeWidth: Dp = 1.dp, enabled: Boolean = true, role: Role = Role.Button, chosen: Boolean? = null, label: String? = null, onClick: () -> Unit): Modifier {
    val src = remember { MutableInteractionSource() }
    val down by src.collectIsPressedAsState()
    val k = animateFloatAsState(if (down) .97f else 1f, spring(dampingRatio = .6f, stiffness = 900f), label = "press")
    val feel = LocalHapticFeedback.current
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
@Composable fun Choice(title: String, sub: String, on: Boolean, modifier: Modifier = Modifier, onClick: () -> Unit) =
    Column(modifier.tap(fill = if (on) Color.Transparent else Panel, edge = if (on) Strong else null, edgeWidth = 2.dp, role = Role.RadioButton, chosen = on, onClick = onClick).padding(14.dp, 12.dp)) {
        Text(title, style = T.bodyM); Text(sub, style = T.tiny)
    }
@Composable fun Note(title: String, sub: String, onClick: () -> Unit) = Row(Modifier.fillMaxWidth().tap(fill = Panel, onClick = onClick).padding(16.dp, 14.dp), Arrangement.spacedBy(12.dp), Alignment.CenterVertically) {
    Column(Modifier.weight(1f)) { Text(title, style = T.bodyM); Text(sub, style = T.tiny) }; Icon(Ic.go, null, Modifier.size(20.dp), Soft)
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
    val back by line("back", "M15,5l-7,7l7,7"); val go by line("go", "M9,6l6,6l-6,6"); val tick by line("tick", "M5,12.5l4.5,4.5L19,7.5"); val play by line("play", "M8,5.5v13l10.5,-6.5z", fill = true)
    val calc by line("calc", box(5f, 3f, 14f, 18f, 2.5f), "M8.5,7.5h7M8.5,12h.01M12,12h.01M15.5,12h.01M8.5,16h.01M12,16h.01M15.5,16h.01")
    val flag by line("flag", "M6,21V4h11l-2,4l2,4H6"); val flagOn by line("flagOn", "M5.2,3.2h13.2l-2.4,4.8l2.4,4.8H7v8.2H5.2z", fill = true)
    val grid by line("grid", box(4f, 4f, 6.5f, 6.5f, 1.5f), box(13.5f, 4f, 6.5f, 6.5f, 1.5f), box(4f, 13.5f, 6.5f, 6.5f, 1.5f), box(13.5f, 13.5f, 6.5f, 6.5f, 1.5f))
    val cards by line("cards", box(3.5f, 7.5f, 13f, 13f, 2.5f), "M8,4h10a2.5,2.5 0 0 1 2.5,2.5V16")
    val home by line("home", "M4,11l8,-7l8,7v8.5a1.5,1.5 0 0 1 -1.5,1.5H15v-6H9v6H5.5A1.5,1.5 0 0 1 4,19.5z")
    val video by line("video", box(3f, 5f, 18f, 14f, 3f), "M10.5,9.3v5.4l4.5,-2.7z"); val test by line("test", box(5f, 4f, 14f, 17f, 2.5f), "M9,3.5h6v2.5H9zM8.8,13l2.2,2.2l4.2,-4.4")
}
