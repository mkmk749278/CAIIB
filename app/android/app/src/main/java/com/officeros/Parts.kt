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
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.*
import androidx.compose.ui.text.style.*
import androidx.compose.ui.unit.*

val Ground = Color(0xFF12171C); val Slate = Color(0xFF1B232B); val Lift = Color(0xFF26313B); val Line = Color(0xFF3A4753)
val Ivory = Color(0xFFF5F0E6); val Soft = Color(0xFFB4BEC8); val Amber = Color(0xFFE8B05C); val Sage = Color(0xFF62C79B); val Coral = Color(0xFFF08A78); val Ink = Color(0xFF1C1509)
val Sans = FontFamily(Font(R.font.dm_sans_400, FontWeight.Normal), Font(R.font.dm_sans_500, FontWeight.Medium), Font(R.font.dm_sans_700, FontWeight.Bold))
val Hand = FontFamily(Font(R.font.caveat_700, FontWeight.Bold))
val R16 = RoundedCornerShape(16.dp); val R14 = RoundedCornerShape(14.dp); val R12 = RoundedCornerShape(12.dp); val Pill = RoundedCornerShape(50)

object T {
    private fun s(size: Int, line: Float, w: FontWeight = FontWeight.Normal, f: FontFamily = Sans, gap: Float = 0f) =
        TextStyle(fontFamily = f, fontSize = size.sp, lineHeight = (size * line).sp, fontWeight = w, letterSpacing = gap.em, color = Ivory, lineBreak = LineBreak.Paragraph)
    val body = s(17, 1.47f); val bodyB = body.copy(fontWeight = FontWeight.Bold); val bodyM = body.copy(fontWeight = FontWeight.Medium)
    val small = s(15, 1.4f).copy(color = Soft); val tiny = s(14, 1.4f).copy(color = Soft)
    val row = s(18, 1.32f, FontWeight.Medium); val ask = s(23, 1.33f, FontWeight.Medium, gap = -.005f)
    val h1 = s(28, 1.14f, FontWeight.Bold, gap = -.015f).copy(lineBreak = LineBreak.Heading); val h2 = s(20, 1.2f, FontWeight.Bold, gap = -.01f)
    val chalk = s(44, 1f, FontWeight.Bold, Hand).copy(color = Amber, lineBreak = LineBreak.Heading); val note = s(31, 1.1f, FontWeight.Bold, Hand).copy(lineBreak = LineBreak.Heading)
    val digits = s(18, 1.2f, FontWeight.Bold).copy(fontFeatureSettings = "tnum")
}

@Composable fun Look(content: @Composable () -> Unit) = MaterialTheme(
    colorScheme = darkColorScheme(primary = Amber, onPrimary = Ink, background = Ground, onBackground = Ivory, surface = Slate, onSurface = Ivory, onSurfaceVariant = Soft, surfaceContainerHigh = Slate, surfaceContainerLow = Slate,
        surfaceContainerHighest = Lift, secondaryContainer = Lift, onSecondaryContainer = Ivory, outline = Line, outlineVariant = Line)
) { CompositionLocalProvider(LocalTextStyle provides T.body, content = content) }

/** Every press in the app: gives way under the finger, a light tick, and a ripple cut to its shape. The scale is read while drawing, so a press never recomposes the screen. */
@Composable fun Modifier.tap(shape: Shape = R16, fill: Color = Color.Transparent, edge: Color? = null, edgeWidth: Dp = 1.5.dp, enabled: Boolean = true, role: Role = Role.Button, chosen: Boolean? = null, label: String? = null, onClick: () -> Unit): Modifier {
    val src = remember { MutableInteractionSource() }
    val down by src.collectIsPressedAsState()
    val k = animateFloatAsState(if (down) .97f else 1f, spring(dampingRatio = .6f, stiffness = 900f), label = "press")
    val feel = LocalHapticFeedback.current
    val act = { feel.performHapticFeedback(HapticFeedbackType.ContextClick); onClick() }
    val base = graphicsLayer { scaleX = k.value; scaleY = k.value }.clip(shape).background(fill).then(if (edge != null) Modifier.border(edgeWidth, edge, shape) else Modifier)
    return (if (chosen != null) base.selectable(chosen, src, ripple(color = Ivory), enabled, role, act) else base.clickable(src, ripple(color = Ivory), enabled, role = role, onClick = act))
        .then(if (label != null) Modifier.semantics { contentDescription = label } else Modifier)
}

@Composable fun Main(text: String, modifier: Modifier = Modifier, onClick: () -> Unit) = Box(modifier.fillMaxWidth().tap(fill = Amber, onClick = onClick).heightIn(min = 56.dp).padding(16.dp, 10.dp), Alignment.Center) {
    Text(text, style = T.row.copy(color = Ink, fontWeight = FontWeight.Bold), textAlign = TextAlign.Center)
}
@Composable fun Quiet(text: String, modifier: Modifier = Modifier, onClick: () -> Unit) = Box(modifier.tap(onClick = onClick).heightIn(min = 48.dp).padding(horizontal = 12.dp), Alignment.Center) {
    Text(text, style = T.small.copy(textDecoration = TextDecoration.Underline), textAlign = TextAlign.Center)
}
@Composable fun IconBtn(icon: ImageVector, label: String, tint: Color = Ivory, enabled: Boolean = true, chosen: Boolean? = null, onClick: () -> Unit) =
    Box(Modifier.size(48.dp).tap(R14, enabled = enabled, chosen = chosen, label = label, onClick = onClick), Alignment.Center) { Icon(icon, null, Modifier.size(25.dp), if (enabled) tint else Line) }

/** The school slate: faint chalk squares. */
fun Modifier.slate(fill: Color = Slate) = drawBehind {
    drawRect(fill); val g = 32.dp.toPx(); val c = Color(0x08FFFFFF); val w = 1.dp.toPx()
    var x = g; while (x < size.width) { drawLine(c, Offset(x, 0f), Offset(x, size.height), w); x += g }
    var y = g; while (y < size.height) { drawLine(c, Offset(0f, y), Offset(size.width, y), w); y += g }
}
@Composable fun SlateBox(modifier: Modifier = Modifier, content: @Composable ColumnScope.() -> Unit) = Column(modifier.fillMaxWidth().slate().padding(24.dp, 26.dp, 24.dp, 28.dp), content = content)

/** One board line, written by hand from left to right and then underlined. */
@Composable fun Board(text: String, modifier: Modifier = Modifier) {
    val p = remember(text) { Animatable(0f) }
    LaunchedEffect(text) { p.animateTo(1f, tween(1150, 120, LinearEasing)) }
    Text(text, modifier.padding(vertical = 6.dp).drawWithContent {
        val write = FastOutSlowInEasing.transform((p.value / .68f).coerceAtMost(1f)); val rule = FastOutSlowInEasing.transform(((p.value - .68f) / .32f).coerceAtLeast(0f))
        clipRect(left = -20f, right = size.width * write + if (write == 1f) 20f else 0f, top = -20f, bottom = size.height) { this@drawWithContent.drawContent() }
        if (rule > 0f) clipRect(right = size.width * rule, bottom = size.height + 20f) {
            val y = size.height - 5.dp.toPx(); val w = size.width
            drawPath(Path().apply { moveTo(w * .013f, y + 1.dp.toPx()); cubicTo(w * .23f, y - 4.dp.toPx(), w * .63f, y - 3.dp.toPx(), w * .987f, y) }, Amber, style = Stroke(2.6.dp.toPx(), cap = StrokeCap.Round))
        }
    }.padding(bottom = 11.dp), style = T.note)
}

/** The teacher's ring around the right answer, drawn in one go. */
@Composable fun Modifier.ring(on: Boolean, color: Color = Sage): Modifier {
    if (!on) return this
    val p = remember { Animatable(0f) }
    LaunchedEffect(Unit) { p.animateTo(1f, tween(620, easing = CubicBezierEasing(.4f, 0f, .2f, 1f))) }
    return drawWithCache {
        val sx = (size.width + 14.dp.toPx()) / 300f; val sy = (size.height + 12.dp.toPx()) / 70f; val dx = -7.dp.toPx(); val dy = -6.dp.toPx()
        fun x(v: Float) = v * sx + dx
        fun y(v: Float) = v * sy + dy
        val path = Path().apply { moveTo(x(26f), y(18f)); cubicTo(x(80f), y(2f), x(236f), y(0f), x(280f), y(22f)); cubicTo(x(304f), y(36f), x(288f), y(58f), x(228f), y(64f)); cubicTo(x(150f), y(72f), x(40f), y(70f), x(14f), y(48f)); cubicTo(x(0f), y(34f), x(12f), y(20f), x(52f), y(12f)) }
        val m = PathMeasure().apply { setPath(path, false) }; val part = Path(); val st = Stroke(2.6.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        onDrawWithContent { drawContent(); part.reset(); m.getSegment(0f, m.length * p.value, part, true); drawPath(part, color, style = st) }
    }
}

@Composable fun Head(title: String, right: String = "", back: (() -> Unit)? = null, logo: Boolean = false, modifier: Modifier = Modifier, end: @Composable RowScope.() -> Unit = {}) =
    Row(modifier.fillMaxWidth().statusBarsPadding().height(64.dp).padding(start = if (back != null) 6.dp else 18.dp, end = 18.dp), Arrangement.spacedBy(10.dp), Alignment.CenterVertically) {
        if (back != null) IconBtn(Ic.back, "Back", onClick = back)
        if (logo) Image(painterResource(R.drawable.logo), null, Modifier.size(34.dp), contentScale = ContentScale.Fit)
        Text(title, Modifier.weight(1f).semantics { heading() }, style = T.row.copy(fontWeight = FontWeight.Bold), maxLines = 1, overflow = TextOverflow.Ellipsis)
        if (right.isNotEmpty()) Text(right, style = T.small)
        end()
    }

@Composable fun Bar(part: Float, modifier: Modifier = Modifier, color: Color = Amber) {
    val p = animateFloatAsState(part.coerceIn(0f, 1f), spring(stiffness = 200f), label = "bar")
    Box(modifier.fillMaxWidth().height(6.dp).drawBehind { val r = CornerRadius(size.height / 2); drawRoundRect(Line, cornerRadius = r); if (p.value > 0f) drawRoundRect(color, size = Size(size.width * p.value, size.height), cornerRadius = r) })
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
    Column(modifier.tap(fill = if (on) Lift else Color.Transparent, edge = if (on) Amber else Line, edgeWidth = if (on) 2.5.dp else 1.5.dp, role = Role.RadioButton, chosen = on, onClick = onClick).padding(14.dp, 12.dp)) {
        Text(title, style = T.bodyB); Text(sub, style = T.tiny)
    }
@Composable fun Note(title: String, sub: String, onClick: () -> Unit) = Row(Modifier.fillMaxWidth().tap(fill = Slate, edge = Line, onClick = onClick).height(IntrinsicSize.Min)) {
    Box(Modifier.width(4.dp).fillMaxHeight().background(Amber))
    Column(Modifier.padding(14.dp, 12.dp)) { Text(title, style = T.bodyB); Text(sub, style = T.tiny) }
}
@OptIn(ExperimentalMaterial3Api::class)
@Composable fun Sheet(title: String, onClose: () -> Unit, content: @Composable ColumnScope.() -> Unit) = ModalBottomSheet(onClose, sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true), containerColor = Slate, scrimColor = Color(0x99000000)) {
    Column(Modifier.fillMaxWidth().padding(horizontal = 18.dp).padding(bottom = 16.dp)) { Text(title, Modifier.padding(bottom = 8.dp).semantics { heading() }, style = T.h2); content() }
}

object Ic {
    private fun line(name: String, vararg d: String, fill: Boolean = false) = lazy(LazyThreadSafetyMode.NONE) {
        ImageVector.Builder(name, 24.dp, 24.dp, 24f, 24f).apply { d.forEach { addPath(PathParser().parsePathString(it).toNodes(), fill = if (fill) SolidColor(Color.White) else null, stroke = if (fill) null else SolidColor(Color.White), strokeLineWidth = 1.9f, strokeLineCap = StrokeCap.Round, strokeLineJoin = StrokeJoin.Round) } }.build()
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
