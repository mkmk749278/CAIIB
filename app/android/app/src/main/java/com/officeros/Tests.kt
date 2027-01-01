package com.officeros

import android.content.Intent
import androidx.compose.animation.*
import androidx.compose.animation.core.*
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.lazy.grid.*
import androidx.compose.foundation.pager.*
import androidx.compose.foundation.text.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.*
import androidx.compose.ui.draw.*
import androidx.compose.ui.geometry.*
import androidx.compose.ui.graphics.*
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.*
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.*
import androidx.compose.ui.text.style.*
import androidx.compose.ui.unit.*
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LocalLifecycleOwner
import androidx.lifecycle.repeatOnLifecycle
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

private val SHORT = mapOf("A" to "International", "B" to "Risk", "C" to "Treasury", "D" to "Balance sheet")

@Composable fun TestsScreen(st: Store, nav: Nav, list: LazyListState) {
    val s = st.s; val fulls = remember(st.c) { st.many("full") }; val p = s.paper.takeIf { if (it == "fix") st.run("fix") != null else it in st.c.tests } ?: fulls.firstOrNull() ?: st.c.tests.keys.firstOrNull { !it.startsWith("quiz.") }.orEmpty(); val r = st.run(p); val open = r != null && !r.done; val ids = r?.ids ?: st.ids(p); val n = ids.size
    val mod = p.startsWith("mod"); val weak = remember(s.runs, s.lasts, st.c) { st.weakest() }; val other = if (open) null else st.waiting(p); val sums = ids.count { st.c.byId.getValue(it).typed }
    var just by remember { mutableStateOf(false) }; val warmTop = st.c.warm != null && (just || (s.warm == null && !open && other == null))
    fun pick(x: String) = st.edit { it.copy(paper = x) }
    Page(list) {
        item { Head("Tests", tab = true) { Subject(st) } }
        if (p.isEmpty()) { item { Hero { Text("${st.c.short} tests are on the way", Modifier.semantics { heading() }, style = T.title); Text(st.why.ifEmpty { "The tests of this subject are being written. They come here by themselves." }, Modifier.padding(top = 10.dp))
            Text("Coming: a quiz after every class, two tests for each module, four full papers and a test of long cases.", Modifier.padding(top = 10.dp), style = T.small) } }; item { Offer(st, nav, Modifier.padding(14.dp, 14.dp)) }; return@Page }
        item { Offer(st, nav, Modifier.padding(14.dp, 7.dp)) }
        if (warmTop) item("warm") { WarmUp(st) { just = true } }
        item {
            Column(Side.padding(top = 24.dp), Arrangement.spacedBy(12.dp)) {
                if (other != null) { val o = st.run(other)!!; Note("Pick up where you left off: ${st.title(other)}", "${o.answered} of ${o.ids.size} answered · ${mmss(o.left)} left") { nav.go(Screen.Test(other)) } }
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) { if (fulls.isNotEmpty()) Choice(if (fulls.size > 1) "Full papers" else "Full paper", if (fulls.size > 1) "${fulls.size} of 100 each" else "100 in 2 hours", p in fulls, Modifier.weight(1f)) { if (p !in fulls) pick(fulls.firstOrNull { st.last(it) == null } ?: fulls[0]) }; if (st.c.ten.isNotEmpty()) Choice("Quick ten", "10 in 12 minutes", p == "ten", Modifier.weight(1f)) { pick("ten") } }
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    if ("modA" in st.c.tests) Choice("One module", "15 to 30 questions", mod, Modifier.weight(1f)) { if (!mod) pick("mod${weak?.first ?: "A"}") }
                    if ("cases" in st.c.tests) Choice("Long cases", "${st.ids("cases").size} questions", p == "cases", Modifier.weight(1f)) { pick("cases") }
                }
                st.others().chunked(2).forEach { two -> Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) { two.forEach { k -> val z = st.many(k); val y = st.kind(k)!!
                    Choice(y.name, y.sub.ifEmpty { if (z.size > 1) "${z.size} tests" else "${st.ids(z[0]).size} questions" }, p in z, Modifier.weight(1f)) { if (p !in z) pick(z.firstOrNull { st.last(it) == null } ?: z[0]) } } } }
                if (st.run("fix") != null) Row {
                    st.run("fix")?.let { Choice("Your misses", "${it.ids.size} to fix", p == "fix", Modifier.weight(1f)) { pick("fix") } }
                }
                AnimatedVisibility(mod) {
                    Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        if (weak != null) Text("Weakest last time: Module ${weak.first} (${st.c.modules[weak.first]}, ${weak.second} of ${weak.third}).", style = T.small.copy(color = Strong))
                        MODS.chunked(2).forEach { two -> Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) { two.forEach { m ->
                            val c = st.ids("mod$m").size; val two = st.many("mod$m"); val o = st.run("mod$m"); val l = st.last("mod$m")
                            Choice("$m · ${if (st.c.id == "bfm") SHORT[m] else st.c.modules[m]}", if (two.size > 1) "${two.size} tests of $c" else if (o?.waiting == true) "${o.answered} of $c done" else if (l != null) "Last: $l of $c" else "$c in ${minutes(c)} min", p.startsWith("mod$m"), Modifier.weight(1f)) { if (!p.startsWith("mod$m")) pick(two.firstOrNull { st.last(it) == null } ?: "mod$m") }
                        } } }
                    }
                }
                // the papers of the chosen kind, each with its last score
                val row = if (p in fulls) fulls else if (mod) st.many(p.take(4)) else if (p == "fix") emptyList() else st.many(p.trimEnd { it.isDigit() })
                if (row.size > 1) Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { row.forEach { k -> val l = st.last(k); Choice(if (mod) "Test ${nth(k)}" else "${nth(k)}", if (st.run(k)?.waiting == true) "Open" else if (l != null) (if (mod) "Last: $l of ${st.ids(k).size}" else "$l") else "New", k == p, Modifier.weight(1f), if (row.size > 2) 9.dp else 14.dp) { pick(k) } } }
                Text(if (open) "Your test is waiting" else if (st.kind(p)?.name?.isNotEmpty() == true) st.title(p) else if (p == "fix") "Only what you missed" else if (mod) "Module ${p[3]}: ${st.c.modules[p.substring(3, 4)]}" else if (p == "cases") "Long cases, against the clock" else if (n > 20) (if (fulls.size > 1) "Full paper ${nth(p)}" else "The whole paper") else "Ten, at exam pace", Modifier.padding(top = 14.dp).semantics { heading() }, style = T.h1)
                if (open) {
                    Text("${r.answered} of $n answered, ${mmss(r.left)} left.", style = T.body.copy(color = Soft))
                    Main("Continue the test") { nav.go(Screen.Test(p)) }
                    Quiet("Start again", Modifier.align(Alignment.CenterHorizontally)) { st.start(p, r.ids); nav.go(Screen.Test(p)) }
                } else {
                    Text(if (st.kind(p)?.text?.isNotEmpty() == true) "$n questions in ${st.time(p, n)} minutes. ${st.kind(p)!!.text}" else if (p == "fix") "${plural(n, "question")} from your last test." else if (mod) "$n questions in ${minutes(n)} minutes, at exam pace. $sums sums have no options." else if (p == "cases") "$n questions on long cases, in ${minutes(n)} minutes. It trains you to read fast." else if (n > 20) "All four modules, mixed as in the exam, with case studies. $sums sums have no options. Close it any time: it keeps your place and stops the clock." else "$n questions in ${minutes(n)} minutes. $sums sums have no options, as in the exam.", style = T.body.copy(color = Soft))
                    if (p != "fix") Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) { Choice("Exam", "Answers at the end", !s.coach, Modifier.weight(1f)) { st.edit { it.copy(coach = false) } }; Choice("Coach", "Explained as you go", s.coach, Modifier.weight(1f)) { st.edit { it.copy(coach = true) } } }
                    Main("Start the test") { st.start(p, ids); nav.go(Screen.Test(p)) }
                    if (r?.done == true) Quiet("See your last result: ${st.score(r)} of $n", Modifier.align(Alignment.CenterHorizontally)) { nav.go(Screen.Result(p)) }
                }
            }
        }
        if (!warmTop && st.c.warm != null) item("warm") { WarmUp(st, Modifier.padding(top = 28.dp)) {} }
        item { Text("The questions are our own, not IIBF’s. ${st.c.rules}", Side.padding(top = 24.dp), style = T.tiny) }
    }
}
@Composable private fun WarmUp(st: Store, modifier: Modifier = Modifier, done: () -> Unit) = Hero(modifier) {
    val w = st.c.warm ?: return@Hero; val me = st.s.warm
    Text("Try one now", Modifier.semantics { heading() }, style = T.title); Text(w.q, Modifier.padding(top = 14.dp, bottom = 22.dp), style = T.ask)
    Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) { w.opts.forEachIndexed { i, o ->
        Box(Modifier.weight(1f).marked(me != null && i == w.a).tap(fill = Lift, enabled = me == null) { done(); st.edit { it.copy(warm = i) } }.heightIn(min = 64.dp), Alignment.Center) { Text(o, style = T.row.copy(fontWeight = FontWeight.Bold, color = if (me == null) Strong else if (i == w.a) Good else if (i == me) Bad else Soft, textDecoration = if (me != null && i == me && i != w.a) TextDecoration.LineThrough else null)) }
    } }
    AnimatedVisibility(me != null) { Column(Modifier.padding(top = 16.dp).liveRegion()) { Point(w.board); Text(if (me == w.a) w.right else w.wrong) } }
}

@Composable fun TestScreen(st: Store, nav: Nav, p: String) {
    val r = st.run(p); if (r == null || r.done) { LaunchedEffect(Unit) { nav.swap(if (r == null) Screen.Tests else Screen.Result(p)) }; return }
    val qs = remember(r.ids, st.c) { st.questions(r) }; val n = qs.size
    val pager = rememberPagerState(r.i.coerceIn(0, n - 1)) { n }; val scope = rememberCoroutineScope(); val feel = feel(); val focus = LocalFocusManager.current
    var left by remember { mutableIntStateOf(r.left) }; var calc by rememberSaveable { mutableStateOf(false) }; var grid by rememberSaveable { mutableStateOf("") }; val machine = remember { Calc() }
    val i = pager.settledPage; val now = pager.currentPage; val me = r.a[now]; val open = r.coach && me.has && !me.shown
    fun finish() { st.run(p) { it.copy(left = left) }; st.finish(p); grid = ""; feel.performHapticFeedback(HapticFeedbackType.Confirm); nav.swap(Screen.Result(p)) }
    // the clock runs only while the test is on the screen
    val life = LocalLifecycleOwner.current
    LaunchedEffect(p, life) {
        life.lifecycle.repeatOnLifecycle(Lifecycle.State.RESUMED) {
            var t = android.os.SystemClock.elapsedRealtime(); var ms = left * 1000L
            try { while (true) { delay(1000 - (android.os.SystemClock.elapsedRealtime() % 1000)); val x = android.os.SystemClock.elapsedRealtime(); ms -= x - t; t = x; left = maxOf(0L, ms / 1000).toInt(); if (left % 15 == 0) st.run(p) { it.copy(left = left) }; if (left <= 0) { finish(); break } } }
            finally { if (st.run(p)?.done == false) st.run(p) { it.copy(left = left) } }
        }
    }
    LaunchedEffect(i) { if (st.run(p)?.i != i) st.run(p) { it.copy(i = i) } }
    LaunchedEffect(now) { focus.clearFocus() }
    fun to(k: Int) { scope.launch { if (kotlin.math.abs(k - now) > 2) pager.scrollToPage(k) else pager.animateScrollToPage(k, animationSpec = spring(1f, 420f)) } }
    fun next() {
        if (open) { focus.clearFocus(); st.answer(p, now) { it.copy(shown = true) }; feel.performHapticFeedback(if (qs[now].right(me)) HapticFeedbackType.Confirm else HapticFeedbackType.Reject) }
        else if (now < n - 1) to(now + 1) else if (r.answered < n) grid = "end" else finish()
    }
    Column(Modifier.fillMaxSize().background(Ground).imePadding(), horizontalAlignment = Alignment.CenterHorizontally) {
        Row(Modifier.fillMaxWidth().statusBarsPadding().height(64.dp).padding(start = 6.dp, end = 18.dp), Arrangement.spacedBy(10.dp), Alignment.CenterVertically) {
            IconBtn(Ic.back, "Pause and go back", onClick = nav::back); Track(r, now, Modifier.weight(1f)); Text(mmss(left), Modifier.widthIn(min = 58.dp).clearAndSetSemantics { contentDescription = "${mins(left)} left" }, style = T.digits.copy(color = if (left < 120) Bad else Strong), textAlign = TextAlign.End)
        }
        HorizontalPager(pager, Modifier.weight(1f).widthIn(max = 640.dp), beyondViewportPageCount = 1, key = { qs[it].id }) { k -> QuestionPage(st, nav, p, qs[k], k, n, r.a[k], r.coach && r.a[k].shown, k == now) }
        Rule()
        Row(Modifier.widthIn(max = 640.dp).navigationBarsPadding().padding(10.dp, 8.dp, 14.dp, 8.dp), verticalAlignment = Alignment.CenterVertically) {
            IconBtn(Ic.calc, "Calculator") { focus.clearFocus(); calc = true }
            IconBtn(if (me.flag) Ic.flagOn else Ic.flag, "Mark for review", if (me.flag) Accent else Strong, chosen = me.flag) { st.answer(p, now) { it.copy(flag = !it.flag) } }
            IconBtn(Ic.grid, "All questions") { focus.clearFocus(); grid = "all" }
            Main(if (open) "Check" else if (now == n - 1) "Finish" else if (me.has) "Next" else "Skip", Modifier.weight(1f).padding(start = 8.dp)) { next() }
        }
    }
    if (calc) CalcSheet(machine, if (qs[now].typed && !me.shown) { v -> val u = if (qs[now].unit == "₹ lakh" && kotlin.math.abs(v) >= 100000) v / 100000 else v
        st.answer(p, now) { it.copy(v = java.math.BigDecimal(u).setScale(4, java.math.RoundingMode.HALF_UP).stripTrailingZeros().toPlainString()) }; calc = false } else null) { calc = false }
    if (grid.isNotEmpty()) GridSheet(r, now, grid, { grid = "" }, { grid = ""; to(it) }, ::finish)
}

/** One thin line for the whole paper: answered, marked, and where you are. */
@Composable private fun Track(r: Run, now: Int, modifier: Modifier) {
    val at = animateFloatAsState(now.toFloat(), spring(1f, 420f), label = "at"); val n = r.ids.size
    Canvas(modifier.height(20.dp).clearAndSetSemantics { }) {
        val w = size.width / n; val gap = if (n > 40) 0f else 2.5.dp.toPx(); val h = 6.dp.toPx(); val y = (size.height - h) / 2; val c = CornerRadius(if (n > 40) 0f else h / 2)
        r.a.forEachIndexed { k, a -> drawRoundRect(if (a.flag) Accent else if (a.has) Soft else Line, Offset(k * w + gap, y), Size(w - 2 * gap + if (gap == 0f) .5f else 0f, h), c) }
        val x = (at.value + .5f) * w; drawRoundRect(Ground, Offset(x - 4.dp.toPx(), 0f), Size(8.dp.toPx(), size.height), CornerRadius(4.dp.toPx())); drawRoundRect(Strong, Offset(x - 2.dp.toPx(), 1.dp.toPx()), Size(4.dp.toPx(), size.height - 2.dp.toPx()), CornerRadius(2.dp.toPx()))
    }
}

@Composable private fun QuestionPage(st: Store, nav: Nav, p: String, q: Question, i: Int, n: Int, me: Ans, shut: Boolean, front: Boolean) {
    val scroll = rememberScrollState(); val ok = q.right(me)
    Column(Modifier.fillMaxSize().verticalScroll(scroll).padding(18.dp, 10.dp, 18.dp, 28.dp)) {
        Text("Question ${i + 1} of $n${if (q.case) " · Case" else ""}", Modifier.padding(bottom = 10.dp), style = T.small)
        q.story?.let { Text(it, Modifier.padding(bottom = 18.dp).clip(R16).background(Panel).padding(18.dp, 16.dp)) }
        Text(q.q, Modifier.semantics { heading() }, style = T.ask); Numbered(q.list); if (q.ask.isNotEmpty()) Text(q.ask, Modifier.padding(top = 14.dp), style = T.bodyB)
        if (!q.typed) Column(Modifier.padding(top = 22.dp).semantics { selectableGroup() }, Arrangement.spacedBy(10.dp)) {
            q.opts.forEachIndexed { k, o ->
                val on = me.v == k.toString(); val good = shut && k == q.a; val tone = if (!shut) Strong else if (good) Good else if (on) Bad else Soft
                Row(Modifier.fillMaxWidth().marked(good).tap(fill = if (on && !shut) Color.Transparent else Panel, edge = if (on && !shut) Strong else null, edgeWidth = 2.dp, enabled = !shut, role = Role.RadioButton, chosen = on) { st.answer(p, i) { it.copy(v = k.toString()) } }.heightIn(min = 62.dp).padding(16.dp, 12.dp), Arrangement.spacedBy(14.dp), Alignment.CenterVertically) {
                    Text("ABCD"[k].toString(), Modifier.width(18.dp), style = T.bodyM.copy(color = if (good) Good else Soft)); Text(o.t, style = T.body.copy(color = tone, textDecoration = if (shut && on && !good) TextDecoration.LineThrough else null))
                }
            }
        } else Typed(q, me, shut, ok) { v -> st.answer(p, i) { it.copy(v = v) } }
        AnimatedVisibility(me.has && !shut, enter = fadeIn() + expandVertically(), exit = fadeOut() + shrinkVertically()) {
            Row(Modifier.fillMaxWidth().padding(top = 18.dp), Arrangement.spacedBy(8.dp), Alignment.CenterVertically) {
                Text("How sure are you?", Modifier.weight(1f), style = T.small)
                listOf(true to "Sure", false to "Guessing").forEach { (v, t) -> val on = me.sure == v; Box(Modifier.tap(Pill, if (on) Strong else Color.Transparent, if (on) null else Line, role = Role.RadioButton, chosen = on) { st.answer(p, i) { it.copy(sure = v) } }.heightIn(min = 48.dp).padding(horizontal = 16.dp), Alignment.Center) { Text(t, style = T.small.copy(color = if (on) Ground else Strong, fontWeight = if (on) FontWeight.Bold else FontWeight.Normal)) } }
            }
        }
        if (shut) Tell(st, nav, q, me, if (p == "fix") st.run(p)?.let { r -> "Right. Fixed ${st.questions(r).withIndex().count { (k, x) -> r.a[k].shown && x.right(r.a[k]) }} of $n." } else null)
    }
    val was = remember { shut }; LaunchedEffect(shut) { if (shut && !was && front) { delay(80); scroll.animateScrollTo(minOf(scroll.maxValue, scroll.value + 900), spring(1f, 120f)) } }
}
@Composable private fun Typed(q: Question, me: Ans, shut: Boolean, ok: Boolean, set: (String?) -> Unit) = Column(Modifier.padding(top = 24.dp)) {
    val tone = if (!shut) Strong else if (ok) Good else Bad; val focus = LocalFocusManager.current
    Text("Type your answer", style = T.small)
    Row(Modifier.fillMaxWidth().padding(top = 4.dp), Arrangement.spacedBy(12.dp), Alignment.CenterVertically) {
        BasicTextField(me.v.orEmpty(), { t -> val x = t.filter { it.isDigit() || it in ".,-" }.take(16); set(x.ifEmpty { null }) }, Modifier.weight(1f).semantics { contentDescription = "Your answer, ${q.unit}" }, enabled = !shut, singleLine = true, cursorBrush = SolidColor(Accent),
            textStyle = T.digits.copy(fontSize = 36.sp, lineHeight = 44.sp, color = tone, textDecoration = if (shut && !ok) TextDecoration.LineThrough else null), keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal, imeAction = ImeAction.Done), keyboardActions = KeyboardActions { focus.clearFocus() })
        Text(q.unit, style = T.body.copy(color = Soft))
    }
    Box(Modifier.padding(top = 8.dp).fillMaxWidth().height(2.dp).background(if (shut) tone else Strong))
}

/** The answer, why yours was wrong, the board line, the keys and the moment of the class that teaches it. */
@Composable fun Tell(st: Store, nav: Nav, q: Question, me: Ans, good: String? = null) = Column(Modifier.padding(top = 20.dp).liveRegion()) {
    val ok = q.right(me)
    Text(if (ok) good ?: "Right." else "The answer is ${q.mark()}.", style = T.h2.copy(color = if (ok) Good else Strong)); if (!ok) Text(q.reason(me), Modifier.padding(top = 4.dp), style = T.body.copy(color = Bad))
    Point(q.board, Modifier.padding(top = 10.dp)); Text(q.why); if (q.keys != null) Keys(q); Watch(st, nav, q)
    var wrong by rememberSaveable(q.id) { mutableStateOf(false) }; Quiet("Report a mistake", Modifier.padding(top = 6.dp)) { wrong = true }
    if (wrong) Report("question " + q.id, listOf("The answer is wrong", "Two answers can be right", "Old rule or figure", "Hard to understand", "Something else"), me.v.orEmpty()) { wrong = false }
}
@OptIn(ExperimentalLayoutApi::class)
@Composable private fun Keys(q: Question) {
    val ks = remember(q.id) { q.keys!!.split(" ") }; var at by remember(q.id) { mutableIntStateOf(-1) }; var lcd by remember(q.id) { mutableStateOf("0") }; var go by remember(q.id) { mutableIntStateOf(0) }; val feel = feel()
    LaunchedEffect(go) { if (go > 0) { val c = Calc(); at = -1; lcd = "0"; ks.forEachIndexed { i, k -> delay(330); c.press(k); at = i; lcd = Calc.lcd(c.shown); feel.performHapticFeedback(HapticFeedbackType.VirtualKey) } } }
    Column(Modifier.padding(top = 16.dp).fillMaxWidth().clip(R16).background(Panel).padding(16.dp, 6.dp, 16.dp, 14.dp)) {
        Row(Modifier.tap(R12) { go++ }.heightIn(min = 48.dp).padding(end = 10.dp), Arrangement.spacedBy(8.dp), Alignment.CenterVertically) { Icon(Ic.play, null, Modifier.size(22.dp), Accent); Text("Show it on the calculator", style = T.bodyB.copy(color = Accent)) }
        AnimatedVisibility(go > 0) { Lcd(lcd, Modifier.padding(bottom = 10.dp)) }
        FlowRow(horizontalArrangement = Arrangement.spacedBy(5.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) { ks.forEachIndexed { i, k ->
            val hit = i == at; val lift = animateFloatAsState(if (hit) 1f else 0f, spring(.5f, 900f), label = "key")
            Box(Modifier.graphicsLayer { translationY = -3.dp.toPx() * lift.value }.defaultMinSize(minWidth = 28.dp).height(30.dp).clip(androidx.compose.foundation.shape.RoundedCornerShape(7.dp)).background(if (hit) Strong else if (i < at) Line else Lift).padding(horizontal = 6.dp), Alignment.Center) { Text(k, style = T.small.copy(color = if (hit) Ground else Strong, fontWeight = FontWeight.Medium)) }
        } }
        q.note?.let { Text(it, Modifier.padding(top = 8.dp), style = T.tiny) }
    }
}
@Composable private fun Lcd(t: String, modifier: Modifier = Modifier) = Text(t, modifier.fillMaxWidth().clip(androidx.compose.foundation.shape.RoundedCornerShape(10.dp)).background(Lift).padding(14.dp, 6.dp).liveRegion(), style = T.digits.copy(fontSize = 30.sp, lineHeight = 40.sp), textAlign = TextAlign.End, maxLines = 1)

@Composable private fun CalcSheet(c: Calc, use: ((Double) -> Unit)?, close: () -> Unit) = Sheet("Exam calculator", close) {
    var lcd by remember { mutableStateOf(Calc.lcd(c.shown)) }
    Lcd(lcd, Modifier.padding(bottom = 12.dp))
    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) { Calc.KEYS.chunked(4).forEach { row -> Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { row.forEach { k ->
        val digit = k[0].isDigit() || k == "."; Box(Modifier.weight(if (k == "0") 2.2f else 1f).height(52.dp).tap(R14, if (k == "=") Strong else if (digit) Panel else Lift, label = NAMES[k]) { c.press(k); lcd = Calc.lcd(c.shown) }, Alignment.Center) { Text(k, style = (if (k.length > 2) T.bodyB else T.ask).copy(color = if (k == "=") Ground else Strong)) }
    } } } }
    Text("Basic calculator, as IIBF allows. Tax keys are set at ${c.tax}%.", Modifier.padding(top = 12.dp), style = T.tiny); if (use != null) Main("Use this as my answer", Modifier.padding(top = 12.dp)) { use(c.value) }
}
private val NAMES = mapOf("⌫" to "Delete", "√" to "Square root", "%" to "Per cent", "÷" to "Divide", "×" to "Times", "−" to "Minus", "+" to "Plus", "=" to "Equals", "AC" to "Clear")

@Composable private fun GridSheet(r: Run, now: Int, why: String, close: () -> Unit, to: (Int) -> Unit, finish: () -> Unit) = Sheet("All questions", close) {
    var f by rememberSaveable { mutableStateOf(if (why == "end") "blank" else "all") }; val n = r.a.size; val blank = n - r.answered; val flags = r.a.count { it.flag }
    if (why == "end") Text("${plural(blank, "question")} ${if (blank == 1) "is" else "are"} still blank. There is no negative marking, so answer every one.", Modifier.padding(bottom = 10.dp), style = T.small.copy(color = Strong))
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { listOf("all" to "All $n", "blank" to "Blank $blank", "flag" to "Marked $flags").forEach { (k, t) -> val on = f == k; Box(Modifier.tap(Pill, if (on) Strong else Color.Transparent, if (on) null else Line, role = Role.Tab, chosen = on) { f = k }.heightIn(min = 48.dp).padding(horizontal = 14.dp), Alignment.Center) { Text(t, style = T.tiny.copy(color = if (on) Ground else Soft, fontWeight = if (on) FontWeight.Bold else FontWeight.Normal)) } } }
    val L = r.a.indices.filter { f == "all" || f == "blank" && !r.a[it].has || f == "flag" && r.a[it].flag }
    if (L.isEmpty()) Text(if (f == "blank") "No blank questions left." else "No marked questions yet.", Modifier.fillMaxWidth().padding(vertical = 28.dp), style = T.small, textAlign = TextAlign.Center)
    else LazyVerticalGrid(GridCells.Adaptive(52.dp), Modifier.padding(vertical = 14.dp).heightIn(max = 340.dp), rememberLazyGridState(maxOf(0, L.indexOf(now) - 12)), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        items(L, { it }) { i -> val a = r.a[i]; Box(Modifier.height(50.dp).tap(R12, if (a.has) Lift else Color.Transparent, if (i == now) Strong else if (a.flag) Accent else if (a.has) null else Line, if (i == now) 2.5.dp else 1.5.dp, label = "Question ${i + 1}, ${if (a.has) "answered" else "blank"}${if (a.flag) ", marked" else ""}") { to(i) }, Alignment.Center) { Text("${i + 1}", style = T.bodyM.copy(color = if (a.flag) Accent else if (a.has) Strong else Soft)) } }
    }
    Main(if (blank > 0) "Finish with $blank blank" else "Finish the test", onClick = finish)
}

private class Group(val name: String, val text: String, private val tone: () -> Color, val on: (Boolean, Ans) -> Boolean) { val color get() = tone() }
private val GROUPS = listOf(Group("Sure, but wrong", "Fix these first. In the exam you would not even look twice.", { Bad }) { ok, a -> !ok && a.sure == true }, Group("Missed", "Learn the board line, then try again.", { Bad.copy(alpha = .5f) }) { ok, a -> !ok && a.sure != true },
    Group("Right, but guessing", "You got the mark. Make it safe.", { Soft }) { ok, a -> ok && a.sure == false }, Group("You know these", "Leave them alone until revision week.", { Good }) { ok, a -> ok && a.sure != false })

@Composable fun ResultScreen(st: Store, nav: Nav, p: String) {
    val r = st.run(p); if (r == null || !r.done) { LaunchedEffect(Unit) { nav.back() }; return }
    val ctx = LocalContext.current; val qs = remember(r) { st.questions(r) }; val n = qs.size; val score = remember(r) { st.score(r) }; val sets = remember(r) { GROUPS.map { g -> qs.indices.filter { g.on(qs[it].right(r.a[it]), r.a[it]) } } }
    val danger = sets[0].size; val missed = sets[0] + sets[1]; var open by rememberSaveable { mutableIntStateOf(missed.firstOrNull() ?: -1) }
    val mods = remember(r) { if (p.startsWith("full")) st.byModule(r) else emptyList() }; val weak = if (p.startsWith("full") && score < n) st.weakest() else null
    fun again(p: String, ids: List<String>) { st.start(p, ids); nav.swap(Screen.Test(p)) }
    Column(Modifier.fillMaxSize().background(Ground)) {
        Head("Your result", st.title(p), back = nav::back)
        Page(rememberLazyListState(), 28.dp, false) {
            item { Score(score, n, sets.map { it.size }, if (score == n) "Every one right." else if (danger > 0) "You were sure of ${if (danger == 1) "one answer that was" else "$danger answers that were"} wrong. Start there." else if (score * 2 >= n) "Past the halfway line. Now close the gaps." else "Below the halfway line today. The list below is your plan.", "${mmss(minutes(n) * 60 - r.left)} used of ${minutes(n)}:00") }
            if (mods.isNotEmpty()) item {
                Column(Side.padding(top = 24.dp), Arrangement.spacedBy(12.dp)) { Text("By module", style = T.h2); mods.forEach { (m, got, of) -> val low = m == weak?.first; Column { Row { Text("$m  ${st.c.modules[m]}", Modifier.weight(1f), style = T.bodyM); Text("$got of $of", style = T.small.copy(color = if (low) Strong else Soft)) }; Bar(if (of == 0) 0f else got / of.toFloat(), Modifier.padding(top = 6.dp), if (low) Strong else Accent) } } }
            }
            item {
                Column(Side.padding(top = 20.dp), Arrangement.spacedBy(8.dp), Alignment.CenterHorizontally) {
                    if (weak != null) Note("Tomorrow night: start with Module ${weak.first}", "${st.c.modules[weak.first]} · ${weak.second} of ${weak.third}") { again("mod${weak.first}", st.ids("mod${weak.first}")) }
                    // a short test ends at the class that closes the biggest gap: most misses first, and among equals the one the student was sure of
                    val gap = if (p.startsWith("full")) null else remember(r) { missed.groupBy { qs[it].c }.maxByOrNull { it.value.size }?.let { g -> st.c.classes.firstOrNull { it.id == g.key && it.out() }?.let { it to qs[g.value.first()].topic } } }
                    if (gap != null) Note("Watch next: ${gap.first.t}", "You missed ${gap.second.replaceFirstChar { if (it.isUpperCase() && gap.second.drop(1).take(1).any(Char::isLowerCase)) it.lowercase() else it.toString() }}. Module ${gap.first.m}, class ${gap.first.n}, ${mins(gap.first.len)}") { nav.go(Screen.Lesson(gap.first.id)) }
                    if (missed.isNotEmpty()) {
                        if (danger > 0 && missed.size > danger) { Main("Fix the ${if (danger == 1) "one" else "$danger"} you were sure of first") { again("fix", sets[0].map { qs[it].id }) }; Quiet("Or practise all ${missed.size} you missed") { again("fix", missed.map { qs[it].id }) } }
                        else Main("Practise the ${if (missed.size == 1) "one" else "${missed.size}"} you missed") { again("fix", missed.map { qs[it].id }) }
                        Quiet("Send these to my notes") { ctx.startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, "OfficerOS · ${st.c.label} · my misses\n\n" + missed.joinToString("\n") { "${qs[it].topic}: ${qs[it].board}" }), null)) }
                    } else Main("Take it again") { again(p, r.ids) }
                }
            }
            GROUPS.forEachIndexed { g, x -> if (sets[g].isNotEmpty()) {
                item("g$g") { Column(Side.padding(top = 28.dp, bottom = 6.dp)) { Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) { Box(Modifier.size(12.dp).clip(Pill).background(x.color)); Text("${x.name}  ${sets[g].size}", style = T.h2) }; Text(x.text, style = T.small) } }
                items(sets[g], { it }) { i -> val q = qs[i]; val on = open == i
                    Column(Side.animateContentSize(spring(1f, 420f))) {
                        Column(Modifier.fillMaxWidth().tap(R12) { open = if (on) -1 else i }.padding(2.dp, 13.dp).semantics { stateDescription = if (on) "open" else "closed" }) { Text(q.topic, style = T.tiny); Text(q.q, style = T.bodyM, maxLines = if (on) 20 else 2, overflow = TextOverflow.Ellipsis) }
                        if (on) Column(Modifier.padding(bottom = 18.dp)) { q.story?.let { Text(it, Modifier.padding(bottom = 8.dp).clip(R16).background(Panel).padding(18.dp, 14.dp)) }; Numbered(q.list); if (r.a[i].has) Text("Your answer: ${q.yours(r.a[i])}", Modifier.padding(top = 8.dp), style = T.small); Tell(st, nav, q, r.a[i]) }
                        Rule()
                    }
                }
            } }
            item { Column(Side.fillMaxWidth().padding(top = 18.dp), horizontalAlignment = Alignment.CenterHorizontally) { if (missed.isNotEmpty()) Quiet("Take it again") { again(p, r.ids) }; Text("A practice score shows where to look, not whether you will pass.", Modifier.padding(top = 8.dp), style = T.tiny) } }
        }
    }
}
@Composable private fun Score(score: Int, n: Int, sets: List<Int>, line: String, time: String) = Hero {
    var go by rememberSaveable { mutableStateOf(false) }; LaunchedEffect(Unit) { go = true }
    val p = animateFloatAsState(if (go) 1f else 0f, tween(900, easing = FastOutSlowInEasing), label = "score")
    Row(Modifier.clearAndSetSemantics { contentDescription = "$score of $n"; heading() }, verticalAlignment = Alignment.Bottom) { Text("${Math.round(score * p.value)}", style = T.title.copy(fontSize = 72.sp, lineHeight = 76.sp)); Text(" of $n", Modifier.padding(bottom = 11.dp), style = T.h1.copy(color = Soft)) }
    Canvas(Modifier.padding(top = 16.dp).fillMaxWidth().height(30.dp).clearAndSetSemantics { }) {
        val h = 16.dp.toPx(); val gap = if (n <= 20) 3.dp.toPx() else 0f; val u = size.width / n; var k = 0
        clipRect(right = size.width * p.value) { listOf(3, 2, 1, 0).forEach { g -> repeat(sets[g]) { drawRoundRect(GROUPS[g].color, Offset(k * u, 7.dp.toPx()), Size(u - gap + if (gap == 0f) .5f else 0f, h), CornerRadius(if (gap > 0) 4.dp.toPx() else 0f)); k++ } } }
        drawLine(Strong, Offset(size.width / 2, 0f), Offset(size.width / 2, size.height), 2.dp.toPx())
    }
    Text("pass line, 50%", Modifier.fillMaxWidth(), style = T.tiny, textAlign = TextAlign.Center); Text(line, Modifier.padding(top = 12.dp)); Text(time, Modifier.padding(top = 6.dp), style = T.tiny)
}
private inline fun androidx.compose.ui.graphics.drawscope.DrawScope.clipRect(right: Float, block: androidx.compose.ui.graphics.drawscope.DrawScope.() -> Unit) = with(this) { drawContext.canvas.save(); drawContext.canvas.clipRect(0f, 0f, right, size.height); block(); drawContext.canvas.restore() }
