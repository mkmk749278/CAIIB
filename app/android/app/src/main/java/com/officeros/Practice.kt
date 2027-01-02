package com.officeros

import androidx.compose.animation.*
import androidx.compose.animation.core.*
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.material3.Icon
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.*
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.*
import androidx.compose.ui.unit.*
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LocalLifecycleOwner
import androidx.lifecycle.repeatOnLifecycle
import kotlinx.coroutines.delay

/** The first page of the bank section: one thing to do now, ten questions in six minutes. */
@Composable fun BankHome(st: Store, me: Account, nav: Nav, list: LazyListState) {
    val b = st.bank; val s = st.s.bank; val sit = st.sit()?.takeIf { !it.done }; val lost = remember(s.book, st.c) { st.lost().count { it.set == null }.coerceAtMost(6) }
    val tens = s.past.size; var pick by rememberSaveable { mutableStateOf(false) }
    fun go() = nav.go(Screen.Sitting)
    Page(list) {
        item { Head("Practise", tab = true) { Subject(st); Box(Modifier.size(48.dp).tap(Pill, label = "You and settings") { nav.go(Screen.You) }, Alignment.Center) { Face(st.s.prefs.name, 38.dp) } } }
        st.news().forEach { n -> item("news ${n.id}") { NewsCard(n, st, nav) } }
        item { Hero {
            if (b.q.isEmpty()) { Text("Your questions are on the way", Modifier.semantics { heading() }, style = T.title); Text(st.why.ifEmpty { "They are fetched once. After that you can practise without internet." }, Modifier.padding(top = 10.dp)) }
            else if (sit != null) { Text(sit.name, Modifier.semantics { heading() }, style = T.title)
                Text("Question ${sit.i + 1} of ${sit.hall.ids.size}" + if (sit.clock && sit.kind != "try") ", ${mmss(sit.hall.left)} on the clock. It stands still until you are back." else ".", Modifier.padding(top = 10.dp)); Main("Go on", Modifier.padding(top = 20.dp)) { go() }; Quiet("Start a new ten", Modifier.align(Alignment.CenterHorizontally).padding(top = 4.dp)) { st.ten(); go() } }
            else { Text(if (s.past.any { it.d == today() }) "Another ten" else "Your ten for today", Modifier.semantics { heading() }, style = T.title)
                Text("Ten questions, six minutes: the pace of the real exam." + if (lost > 0) " ${if (lost == 1) "One is" else "$lost are"} from your mistakes." else "", Modifier.padding(top = 10.dp)); Main("Start the clock", Modifier.padding(top = 20.dp)) { st.ten(); go() } }
        } }
        if (b.q.isNotEmpty()) {
            if (me.ready && me.who == null && st.askToKeep()) item { KeepCard(st, nav) } else if (tens > 0 && st.s.prefs.bell == null && !st.s.prefs.noBell) item { BellCard(st) }
            item { Column(Side.padding(top = 14.dp)) {
                b.parts.forEach { (k, name) -> val n = b.classes.count { it.m == k }; if (n > 0) RowLine("Ten of ${name.low()}", "From ${plural(n, "topic")}") { st.ten(k); go() } }
                b.exams.forEach { p -> RowLine(p.name, p.rooms.joinToString(", ") { "${it.n} in ${it.minutes} minutes" }) { st.exam(p); go() } }
                val left = st.s.exam?.let { (it - today()).toInt() }
                RowLine(if (left == null || left < 0) "Set your exam date" else if (left == 0) "Your exam is today" else "${plural(left, "day")} to your exam", if (left == 0) "Take the easy marks first. Leave what does not open up." else if (left == null || left < 0) "To see the days you have" else "${plural(s.ticks.values.count { it.last == GOOD }, "question")} right and in time so far") { pick = true }
            } }
            if (s.past.isNotEmpty()) item { Column(Side.padding(top = 28.dp)) { Text("Your last rounds", Modifier.padding(bottom = 4.dp).semantics { heading() }, style = T.h2)
                s.past.takeLast(5).reversed().forEach { p -> Row(Modifier.fillMaxWidth().padding(vertical = 11.dp).semantics(true) {}, Arrangement.spacedBy(14.dp), Alignment.CenterVertically) { Column(Modifier.weight(1f)) { Text(p.name, style = T.bodyM); Text("${p.right} right, ${p.wrong} wrong, ${p.n - p.right - p.wrong} left" + if (p.over > 9) " · ${secs(p.over)} over" else "", style = T.tiny) }; Text("${quarters(p.marks)} of ${p.n}", style = T.bodyM) }; Rule() } } }
            item { Column(Side.padding(top = 28.dp)) { Week(st) } }
            if (b.classes.size < b.topics) item { Text("${b.classes.size} of ${b.topics} topics of the first exam are ready. New ones come by themselves. When enough are ready, the whole room of 20 minutes opens, and then the first exam with its three rooms.", Side.padding(top = 20.dp), style = T.tiny) }
        }
        item { Text("A right answer is one mark, a wrong one costs a quarter, leaving it costs nothing. ${st.c.rules} OfficerOS is independent and not affiliated with IBPS or any bank.", Side.padding(top = 20.dp), style = T.tiny) }
    }
    if (pick) ExamDate(st.s.exam, { pick = false }) { d -> st.edit { it.copy(exam = d) }; pick = false }
}
private fun secs(n: Int) = if (n < 100) "$n seconds" else "${mmss(n)} minutes"

@Composable fun BankLearn(st: Store, nav: Nav, list: LazyListState) {
    val b = st.bank; val t = st.s.bank.ticks
    Page(list) {
        item { Head("Learn", tab = true) { Subject(st) } }
        if (b.classes.isEmpty()) item { Hero { Text("The topics are on the way", style = T.title); Text(st.why.ifEmpty { "They come here once you are connected." }, Modifier.padding(top = 10.dp)) } }
        b.parts.forEach { (k, name) -> val L = b.classes.filter { it.m == k }; if (L.isNotEmpty()) {
            item("p$k") { Text(name, Side.padding(top = 18.dp, bottom = 4.dp).semantics { heading() }, style = T.h1) }
            items(L, { it.id }) { x -> val q = b.of[x.id.substringAfter('.')].orEmpty(); val seen = q.count { it.id in t }; val good = q.count { t[it.id]?.last == GOOD }
                Column(Side) { RowLine(x.t, if (seen == 0) x.h else "$good of $seen right and in time") { nav.go(Screen.Topic(x.id.substringAfter('.'))) } } }
        } }
    }
}

@Composable fun TopicScreen(st: Store, nav: Nav, id: String) {
    val b = st.bank; val k = b.classes.firstOrNull { it.id == "$BANK.$id" }; if (k == null) { LaunchedEffect(Unit) { nav.back() }; return }
    val tip = b.tips[id]; val ways = b.ways.filter { it.c == id }
    Column(Modifier.fillMaxSize().background(Ground)) {
        Head(b.parts[k.m].orEmpty(), back = nav::back)
        Page(rememberLazyListState(), 28.dp, false) {
            item { Column(Side, Arrangement.spacedBy(10.dp)) { Text(k.t, Modifier.semantics { heading() }, style = T.title); Text(k.h, Modifier.padding(bottom = 8.dp), style = T.body.copy(color = Soft))
                if (k.out()) Note(if (st.seen(k.id).done) "Watch the class again" else "Watch the class", mins(k.len)) { nav.go(Screen.Lesson(k.id)) }
                Main("Try a few, explained one by one") { st.tries(id); nav.go(Screen.Sitting) }
                Box(Modifier.fillMaxWidth().tap(edge = Line) { st.tenOf(id); nav.go(Screen.Sitting) }.heightIn(min = 54.dp), Alignment.Center) { Text("Ten against the clock", style = T.row) } } }
            if (tip != null) item { Column(Side.padding(top = 26.dp), Arrangement.spacedBy(16.dp)) { listOf("How it is asked" to tip.asked, "The fast way" to tip.fast, "Where marks are lost" to tip.care, "Leave it when" to tip.leave).forEach { (h, t) -> if (t.isNotEmpty()) Column { Text(h, style = T.bodyB); Text(t, Modifier.padding(top = 2.dp)) } } } }
            if (ways.isNotEmpty()) item { Text("Shown on an example", Side.padding(top = 30.dp).semantics { heading() }, style = T.h1) }
            items(ways) { w -> Hero(Modifier.padding(top = 12.dp)) {
                Text(w.k, style = T.small); Text(w.ex, Modifier.padding(top = 8.dp), style = T.ask); w.steps.forEachIndexed { i, x -> Row(Modifier.padding(top = 9.dp)) { Text("${i + 1}", Modifier.width(26.dp), style = T.body.copy(color = Accent)); Text(x) } }
                Text("= ${w.ans}".replace("= =", "="), Modifier.padding(top = 10.dp), style = T.point); if (w.why.isNotEmpty()) Text(w.why, Modifier.padding(top = 8.dp), style = T.small); if (w.care.isNotEmpty()) Text("Careful: ${w.care.replaceFirstChar { if (w.care.drop(1).take(1).any(Char::isLowerCase)) it.lowercase() else it.toString() }}", Modifier.padding(top = 8.dp), style = T.small.copy(color = Strong))
            } }
        }
    }
}

@Composable fun SittingScreen(st: Store, nav: Nav) {
    val x = st.sit(); if (x == null || x.done) { LaunchedEffect(Unit) { nav.swap(if (x == null) Screen.Today else Screen.SitResult) }; return }
    val qs = x.hall.ids.map(st.bank.by::getValue); val n = qs.size; val i = x.i.coerceIn(0, n - 1); val q = qs[i]; val me = x.a[q.id] ?: Act(); val coach = x.kind == "try"; val feel = feel()
    var shown by rememberSaveable(x.r, i) { mutableStateOf(coach && me.v >= 0) }; var left by remember(x.r) { mutableIntStateOf(x.hall.left) }; var end by rememberSaveable { mutableStateOf(false) }; var list by rememberSaveable { mutableStateOf(false) }
    val spent = remember(q.id) { mutableIntStateOf(me.ms) }; val stop by rememberUpdatedState(shown || end)
    fun keep(go: Int = i) { val ms = spent.intValue; val l = left; st.sit { s -> s.copy(i = go, a = s.a + (q.id to (s.a[q.id] ?: Act()).copy(ms = ms)), halls = s.halls.mapIndexed { k, h -> if (k == s.r) h.copy(left = l) else h }) } }
    fun over() { keep(); end = false; st.shut(); feel.performHapticFeedback(HapticFeedbackType.Confirm) }
    fun next() { if (i < n - 1) keep(i + 1) else if (!coach && x.clock && left > 20 && qs.any { (x.a[it.id]?.v ?: -1) < 0 && it.id != q.id || it.id == q.id && me.v < 0 }) { keep(); end = true } else over() }
    val life = LocalLifecycleOwner.current
    LaunchedEffect(x.r, q.id, life) { life.lifecycle.repeatOnLifecycle(Lifecycle.State.RESUMED) {
        var t = android.os.SystemClock.elapsedRealtime(); var ms = left * 1000L; var n0 = 0
        try { while (true) { delay(250); val now = android.os.SystemClock.elapsedRealtime(); val d = now - t; t = now; if (!stop) spent.intValue += d.toInt()
            if (!coach && x.clock) { ms -= d; left = maxOf(0L, (ms + 999) / 1000).toInt(); if (ms <= 0) { over(); break } }
            if (++n0 % 60 == 0) keep(st.sit()?.i ?: break) } }
        finally { if (st.sit()?.let { !it.done && it.hall.ids.getOrNull(it.i) == q.id } == true) keep() }
    } }
    Column(Modifier.fillMaxSize().background(Ground), horizontalAlignment = Alignment.CenterHorizontally) {
        Row(Modifier.fillMaxWidth().statusBarsPadding().height(60.dp).padding(start = 6.dp, end = 18.dp), Arrangement.spacedBy(8.dp), Alignment.CenterVertically) {
            IconBtn(Ic.back, "Pause and go back", onClick = nav::back); Text(if (x.halls.size > 1) x.hall.name else x.name, Modifier.weight(1f), style = T.small, maxLines = 1, overflow = TextOverflow.Ellipsis)
            if (!coach && x.clock) Text(mmss(left), Modifier.clearAndSetSemantics { contentDescription = "${mins(left)} left" }, style = T.digits.copy(fontSize = T.h1.fontSize, color = if (left < 60) Bad else Strong)) else if (!x.clock) Text("No clock", style = T.small)
        }
        if (n <= 12) Row(Modifier.widthIn(max = 640.dp).fillMaxWidth().padding(horizontal = 14.dp), Arrangement.spacedBy(4.dp)) { qs.indices.forEach { k -> val has = (x.a[qs[k].id]?.v ?: -1) >= 0
            Box(Modifier.weight(1f).height(44.dp).tap(R12, if (has) Lift else Color.Transparent, if (k == i) Strong else if (has) null else Line, if (k == i) 2.dp else 1.dp, enabled = !coach, label = "Question ${k + 1}${if (has) ", answered" else ""}") { keep(k) }, Alignment.Center) { Text("${k + 1}", style = T.small.copy(color = if (has || k == i) Strong else Soft)) } } }
        else Row(Modifier.widthIn(max = 640.dp).fillMaxWidth().padding(horizontal = 18.dp).tap(R12) { list = true }.heightIn(min = 44.dp), Arrangement.spacedBy(14.dp), Alignment.CenterVertically) { Text("${i + 1} of $n", style = T.bodyM); Bar(qs.count { (x.a[it.id]?.v ?: -1) >= 0 } / n.toFloat(), Modifier.weight(1f)); Text("All", style = T.small.copy(color = Strong)) }
        val scroll = key(x.r, i) { rememberScrollState() }
        LaunchedEffect(shown) { if (shown) { delay(80); scroll.animateScrollTo(scroll.maxValue, spring(1f, 120f)) } }
        Column(Modifier.weight(1f).widthIn(max = 640.dp).fillMaxWidth().verticalScroll(scroll).padding(18.dp, 14.dp, 18.dp, 24.dp)) {
            val late = spent.intValue > q.t * 1000 + 3000
            Row(Modifier.padding(bottom = 12.dp).semantics(true) {}, Arrangement.spacedBy(12.dp), Alignment.CenterVertically) { Bar(spent.intValue / (q.t * 1000f), Modifier.width(72.dp), if (late) Soft else Accent); Text(if (late) "Over the time of ${q.t} seconds" else "${q.t} seconds for this one", style = T.tiny) }
            q.set?.let { Clues(it, x.r to it, q.c.startsWith("E")) }
            Text(q.q, Modifier.semantics { heading() }, style = T.ask)
            Column(Modifier.padding(top = 18.dp).semantics { selectableGroup() }, Arrangement.spacedBy(8.dp)) { q.o.forEachIndexed { k, o -> val on = me.v == k; val good = shown && k == q.a; val tone = if (!shown) Strong else if (good) Good else if (on) Bad else Soft
                Row(Modifier.fillMaxWidth().marked(good).tap(fill = if (on && !shown) Color.Transparent else Panel, edge = if (on && !shown) Strong else null, edgeWidth = 2.dp, enabled = !shown, role = Role.RadioButton, chosen = on) {
                    val ms = spent.intValue; st.act(q.id) { it.copy(v = k, ms = ms) }; if (coach) { shown = true; feel.performHapticFeedback(if (k == q.a) HapticFeedbackType.Confirm else HapticFeedbackType.Reject) } }.heightIn(min = 54.dp).padding(16.dp, 10.dp), Arrangement.spacedBy(14.dp), Alignment.CenterVertically) {
                    Text("ABCDE"[k].toString(), Modifier.width(18.dp), style = T.bodyM.copy(color = if (good) Good else Soft)); Text(o, style = T.body.copy(color = tone, textDecoration = if (shown && on && !good) TextDecoration.LineThrough else null)) } } }
            if (shown) Solved(st, nav, q, me, Modifier.padding(top = 18.dp))
            else if (!coach && me.v >= 0) Row(Modifier.padding(top = 12.dp).tap(Pill, if (me.guess) Strong else Color.Transparent, if (me.guess) null else Line, role = Role.Checkbox, chosen = me.guess) { st.act(q.id) { it.copy(guess = !it.guess) } }.heightIn(min = 48.dp).padding(horizontal = 18.dp), verticalAlignment = Alignment.CenterVertically) { Text("This is a guess", style = T.small.copy(color = if (me.guess) Ground else Strong)) }
        }
        Rule()
        Row(Modifier.widthIn(max = 640.dp).navigationBarsPadding().padding(14.dp, 10.dp), Arrangement.spacedBy(8.dp)) {
            if (!shown) Box(Modifier.weight(1f).tap(edge = Line) { if (coach) { st.act(q.id) { it.copy(v = -1) }; shown = true } else { st.act(q.id) { it.copy(v = -1, guess = false) }; next() } }.heightIn(min = 54.dp).padding(horizontal = 6.dp), Alignment.Center) { Text(if (coach) "Show me" else "Leave it", style = T.row) }
            if (!coach || shown) Main(if (i == n - 1) (if (x.r < x.halls.lastIndex) "Next room" else "Finish") else "Next", Modifier.weight(1f)) { next() }
        }
    }
    if (end) Sheet("${mmss(left)} still on the clock", { end = false }) { val blank = qs.indices.filter { (x.a[qs[it].id]?.v ?: -1) < 0 }
        Text("You left ${plural(blank.size, "question")}. A second look often finds one that opens up.", Modifier.padding(bottom = 18.dp)); Main("Look at number ${blank.firstOrNull()?.plus(1) ?: 1}") { end = false; keep(blank.firstOrNull() ?: 0) }; Quiet(if (x.r < x.halls.lastIndex) "Close this room" else "Finish now", Modifier.align(Alignment.CenterHorizontally).padding(top = 6.dp)) { over() } }
    if (list) Sheet("All questions", { list = false }) { Column(Modifier.verticalScroll(rememberScrollState()), Arrangement.spacedBy(8.dp)) { qs.indices.chunked(6).forEach { row -> Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { row.forEach { k -> val has = (x.a[qs[k].id]?.v ?: -1) >= 0; Box(Modifier.weight(1f).height(48.dp).tap(R12, if (has) Lift else Color.Transparent, if (k == i) Strong else if (has) null else Line) { list = false; keep(k) }, Alignment.Center) { Text("${k + 1}", style = T.bodyM) } }; repeat(6 - row.size) { Spacer(Modifier.weight(1f)) } } } } }
}
/** What several questions share, clues or a passage to read; it folds away to make room. */
@Composable private fun Clues(t: String, key: Any, read: Boolean = false) { var open by rememberSaveable(key.toString()) { mutableStateOf(true) }
    Column(Modifier.padding(bottom = 16.dp).fillMaxWidth().tap(fill = Panel, label = if (open) null else if (read) "Show the passage" else "Show the clues") { open = !open }.padding(16.dp, 12.dp).animateContentSize(spring(1f, 420f))) {
        if (open) { t.split("\n").forEachIndexed { i, l -> Text(l, Modifier.padding(vertical = 2.dp), style = if (i == 0 && !read) T.bodyM else T.body) }; Text(if (read) "Tap here to fold the passage." else "Draw it on paper first. Tap here to fold the clues.", Modifier.padding(top = 6.dp), style = T.tiny) } else Text(if (read) "Show the passage again" else "Show the clues again", style = T.bodyM) } }

/** The right answer, what went wrong, and the working in one line. */
@Composable private fun Solved(st: Store, nav: Nav, q: Ask, me: Act, modifier: Modifier = Modifier, link: Boolean = true) = Column(modifier.liveRegion()) {
    val e = q.end(me); val took = me.ms / 1000
    Text(when (e) { GOOD -> "Right, in $took seconds."; SLOW -> "Right, but it took $took seconds, not ${q.t}."; else -> "The answer is ${q.o[q.a]}." }, style = T.h2.copy(color = if (e == GOOD) Good else Strong))
    if (e == WRONG) Text(q.s[me.v.toString()]?.let { "${q.o[me.v]}: $it." } ?: "You chose ${q.o[me.v]}.", Modifier.padding(top = 4.dp), style = T.body.copy(color = Bad))
    Text(q.w.capital(), Modifier.padding(top = 8.dp)); if (link) Quiet("The fast way for this kind", Modifier.offset(x = (-12).dp).padding(top = 4.dp)) { nav.go(Screen.Topic(q.c)) }
    var wrong by rememberSaveable(q.id) { mutableStateOf(false) }; if (link) Quiet("Report a mistake", Modifier.offset(x = (-12).dp)) { wrong = true }
    if (wrong) Report("question bank.${q.id}", listOf("The answer is wrong", "Two answers can be right", "Hard to understand", "Something else"), me.v.toString()) { wrong = false }
}

@Composable fun SitResult(st: Store, nav: Nav) {
    val x = st.sit(); if (x == null || !x.done) { LaunchedEffect(Unit) { nav.back() }; return }
    val qs = remember(x.halls, st.c) { x.ids.map(st.bank.by::getValue) }; val m = remember(x.a, x.halls) { Sum(qs, x.a) }; val lost = qs.filter { it.end(x.a[it.id]).let { e -> e != GOOD && (x.clock || e != SLOW) } }; val good = qs - lost.toSet(); var open by rememberSaveable { mutableStateOf("") }
    Column(Modifier.fillMaxSize().background(Ground)) {
        Head("Your result", x.name, back = { nav.tab(Screen.Today) })
        Page(rememberLazyListState(), 28.dp, false) {
            item { Hero {
                if (x.kind == "try" || !x.clock) { Row(verticalAlignment = Alignment.Bottom) { Text("${m.right.size}", style = T.title.copy(fontSize = 64.sp, lineHeight = 68.sp)); Text(" of ${qs.size} right", Modifier.padding(bottom = 10.dp), style = T.h1.copy(color = Soft)) }
                    if (!x.clock) Text(when { m.right.size > x.was -> "Against the clock it was ${x.was}. So you know more than the clock lets you show: what is missing is speed, and speed comes from doing the same kind often."; m.right.size == x.was -> "The same as against the clock. More time does not help here: learn the fast way first, then come back."; else -> "Against the clock it was ${x.was}. Some of those were luck. Learn the fast way first." }, Modifier.padding(top = 12.dp)) }
                else { Row(Modifier.clearAndSetSemantics { contentDescription = "${quarters(m.marks)} marks of ${qs.size}"; heading() }, verticalAlignment = Alignment.Bottom) { Text(quarters(m.marks), style = T.title.copy(fontSize = 64.sp, lineHeight = 68.sp)); Text(" of ${qs.size} marks", Modifier.padding(bottom = 10.dp), style = T.h1.copy(color = Soft)) }
                    Text("${m.right.size} right, ${m.wrong.size} wrong, ${m.left.size} left." + if (m.wrong.isNotEmpty()) " The wrong ones cost ${quarters(m.wrong.size)}." else "", Modifier.padding(top = 12.dp))
                    if (m.guesses > 0) Text("Your ${if (m.guesses == 1) "guess" else "${m.guesses} guesses"} brought ${if (m.won > 0) "+" else ""}${quarters(m.won)}. Without ${if (m.guesses == 1) "it" else "them"}: ${quarters(m.marks - m.won)}.", Modifier.padding(top = 6.dp))
                    if (m.over > 9) Text("${secs(m.over).capital()} went over the time the questions deserve.", Modifier.padding(top = 6.dp)) else if (m.right.size * 2 >= qs.size) Text("You kept the time. Well done.", Modifier.padding(top = 6.dp))
                    if (m.inTime > 0) Text("You left ${if (m.inTime == 1) "one" else "${m.inTime}"} before ${if (m.inTime == 1) "its" else "their"} time was up. Leaving early is a skill too.", Modifier.padding(top = 6.dp)) }
            } }
            if (x.halls.size > 1) item { Column(Side.padding(top = 20.dp), Arrangement.spacedBy(6.dp)) { x.halls.forEach { h -> val z = Sum(h.ids.map(st.bank.by::getValue), x.a); Row { Text(h.name, Modifier.weight(1f), style = T.bodyM); Text("${quarters(z.marks)} of ${h.ids.size}", style = T.bodyM) } } } }
            item { Column(Side.padding(top = 18.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                if (x.kind == "try") { val c = qs[0].c; Main("Ten of these against the clock") { st.tenOf(c); nav.swap(Screen.Sitting) } }
                else { Main("Another ten") { st.ten(); nav.swap(Screen.Sitting) }; if (x.clock && lost.isNotEmpty() && x.halls.size == 1) Quiet("The same again, without a clock", Modifier.padding(top = 4.dp)) { st.calm(); nav.swap(Screen.Sitting) } }
            } }
            if (lost.isNotEmpty()) item { Column(Side.padding(top = 24.dp, bottom = 4.dp)) { Text("To win back  ${lost.size}", Modifier.semantics { heading() }, style = T.h2); if (x.clock) Text("They come again tomorrow, mixed into your ten. Change the reason if we got it wrong.", style = T.small) } }
            items(lost, { it.id }) { q -> Line1(st, nav, q, x.a[q.id] ?: Act(), open == q.id, x.clock) { open = if (open == q.id) "" else q.id } }
            if (good.isNotEmpty()) { item { Text("${if (x.clock) "Right and in time" else "Right"}  ${good.size}", Side.padding(top = 24.dp, bottom = 4.dp).semantics { heading() }, style = T.h2) }; items(good, { it.id }) { q -> Line1(st, nav, q, x.a[q.id] ?: Act(), open == q.id, false) { open = if (open == q.id) "" else q.id } } }
            item { Text("Practice marks show where to look. They cannot say whether a bank will select you.", Side.padding(top = 20.dp), style = T.tiny) }
        }
    }
}
@Composable private fun Line1(st: Store, nav: Nav, q: Ask, me: Act, on: Boolean, tag: Boolean, tap: () -> Unit) = Column(Side.animateContentSize(spring(1f, 420f))) {
    val w = if (me.why >= 0) me.why else q.blame(me)
    Column(Modifier.fillMaxWidth().tap(R12, onClick = tap).padding(2.dp, 13.dp).semantics { stateDescription = if (on) "open" else "closed" }) { Text(st.bank.name(q.c) + if (tag) " · ${WHY[w]}" else "", style = T.tiny); Text(q.q, style = T.bodyM, maxLines = if (on) 20 else 2, overflow = TextOverflow.Ellipsis) }
    if (on) Column(Modifier.padding(bottom = 16.dp)) { q.set?.let { Text(it, Modifier.padding(bottom = 12.dp).clip(R16).background(Panel).padding(16.dp, 12.dp)) }; Solved(st, nav, q, me); if (tag) Reasons(w) { st.because(q.id, it) } }
    Rule()
}
@OptIn(ExperimentalLayoutApi::class)
@Composable private fun Reasons(now: Int, set: (Int) -> Unit) = FlowRow(Modifier.padding(top = 10.dp).semantics { selectableGroup() }, Arrangement.spacedBy(8.dp), Arrangement.spacedBy(8.dp)) { WHY.forEachIndexed { k, t -> val on = k == now; Box(Modifier.tap(Pill, if (on) Strong else Color.Transparent, if (on) null else Line, role = Role.RadioButton, chosen = on) { set(k) }.heightIn(min = 48.dp).padding(horizontal = 14.dp), Alignment.Center) { Text(t, style = T.small.copy(color = if (on) Ground else Strong)) } } }

private val CURE = listOf("Learn the fast way of these topics, then try four of each.", "You know these. Read the question to its last word, then look once at your answer.", "Right, but too dear. The same kind again until the hand does it alone.", "These ate the time of two others. Leave them at the first long look.")
/** The mistake book: every lost question by its reason, until it went well twice. */
@Composable fun BankBook(st: Store, nav: Nav, list: LazyListState) {
    val b = st.s.bank; val by = remember(b.book, b.why, st.c) { b.book.keys.mapNotNull(st.bank.by::get).groupBy { b.why[it.id] ?: 0 }.toSortedMap() }; val n = by.values.sumOf { it.size }; var open by rememberSaveable { mutableStateOf("") }
    Page(list) {
        item { Head("Mistakes", tab = true) { Subject(st) } }
        item { Hero { Text(if (n == 0) "Nothing to win back" else if (n == 1) "One question to win back" else "$n questions to win back", Modifier.semantics { heading() }, style = T.title)
            Text(if (n == 0) "What you lose in a round comes here by itself, with the reason." else "Each one leaves when you got it right and in time on two different days.", Modifier.padding(top = 10.dp))
            if (n > 0) { val due = st.lost(); Main(if (due.isEmpty()) "Practise them now" else "Win back ${minOf(10, due.size)}", Modifier.padding(top = 20.dp)) { st.winBack(due.ifEmpty { by.values.flatten() }); nav.go(Screen.Sitting) } } else Main("Start a ten", Modifier.padding(top = 20.dp)) { if (st.bank.q.isNotEmpty()) { st.ten(); nav.go(Screen.Sitting) } } } }
        by.forEach { (w, L) -> item("w$w") { Column(Side.padding(top = 26.dp, bottom = 4.dp)) { Text("${WHY[w]}  ${L.size}", Modifier.semantics { heading() }, style = T.h2); Text(CURE[w], style = T.small) } }
            items(L, { it.id }) { q -> Column(Side.animateContentSize(spring(1f, 420f))) { val on = open == q.id
                Column(Modifier.fillMaxWidth().tap(R12) { open = if (on) "" else q.id }.padding(2.dp, 13.dp)) { Text(st.bank.name(q.c), style = T.tiny); Text(q.q, style = T.bodyM, maxLines = if (on) 20 else 2, overflow = TextOverflow.Ellipsis) }
                if (on) Column(Modifier.padding(bottom = 14.dp)) { q.set?.let { Text(it, Modifier.padding(bottom = 12.dp).clip(R16).background(Panel).padding(16.dp, 12.dp)) }; Text("The answer is ${q.o[q.a]}.", style = T.h2); Text(q.w.capital(), Modifier.padding(top = 6.dp)); Quiet("The fast way for this kind", Modifier.offset(x = (-12).dp)) { nav.go(Screen.Topic(q.c)) }; Reasons(w) { st.because(q.id, it) } }
                Rule() } } }
    }
}
