package com.officeros

import androidx.compose.animation.*
import androidx.compose.animation.core.*
import androidx.compose.foundation.*
import androidx.compose.foundation.gestures.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.*
import androidx.compose.ui.draw.*
import androidx.compose.ui.graphics.*
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.*
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.*
import kotlinx.coroutines.launch
import java.time.*
import java.time.format.DateTimeFormatter
import java.util.Locale
import kotlin.math.abs

private val India = DateTimeFormatter.ofPattern("d MMM, h:mm a", Locale.ENGLISH).withZone(ZoneId.of("Asia/Kolkata"))
private fun opens(k: Clazz) = India.format(Instant.ofEpochMilli(k.opens))
private val R8 = androidx.compose.foundation.shape.RoundedCornerShape(8.dp)
val Side = Modifier.padding(horizontal = 18.dp)

@Composable fun TodayScreen(st: Store, me: Account, nav: Nav, list: LazyListState) {
    val s = st.s; val going = remember(s, st.c) { st.going() }; val k = going ?: st.next()
    val total = st.c.classes.size; val done = remember(s, st.c) { st.c.classes.count { st.seen(it.id).done } }; val due = remember(s, st.c) { st.due().size }; val wait = st.waiting()
    var pick by rememberSaveable { mutableStateOf(false) }
    Page(list) {
        item { val tight = LocalConfiguration.current.let { it.screenWidthDp / it.fontScale < 300 }; Head(if (tight) "Today" else "OfficerOS", tab = true) { Subject(st); Box(Modifier.size(48.dp).tap(Pill, label = "You and settings") { nav.go(Screen.You) }, Alignment.Center) { Face(s.prefs.name, 38.dp) } } }
        val news = st.news(); news.filter { it.top }.forEach { n -> item("news ${n.id}") { NewsCard(n, st, nav) } }
        item {
            Hero {
                if (k != null) {
                    val at = st.seen(k.id).at
                    Text(if (going != null) "Carry on from here" else if (done > 0) "Your next class" else "Start with this class", Modifier.semantics { heading() }, style = T.title)
                    Column(Modifier.fillMaxWidth().padding(top = 14.dp).tap(R12) { nav.go(Screen.Lesson(k.id)) }.padding(vertical = 4.dp)) {
                        Text("Module ${k.m}, class ${k.n}", style = T.small); Text(k.t, Modifier.padding(vertical = 4.dp), style = T.row); Text(if (going != null) "${mins(k.len - at)} left" else mins(k.len), style = T.small)
                    }
                    if (going != null) Bar(st.place(k), Modifier.padding(top = 12.dp))
                    Main(if (going != null) "Continue at ${mmss(at)}" else "Watch it now", Modifier.padding(top = 20.dp)) { nav.go(Screen.Lesson(k.id, at)) }
                } else {
                    val soon = st.c.classes.filter { (it.v != null || it.s != null) && !it.out() }.minByOrNull { it.opens }
                    val none = st.c.classes.none { it.out() }
                    Text(if (none) "${st.c.short} is on the way" else "You are up to date", style = T.title); Text(if (none && soon == null) "${plural(total, "class")} in four modules are being made. Each one opens here by itself." else if (soon != null) "The next class opens ${opens(soon)}." else "New classes are on the way.", Modifier.padding(top = 10.dp))
                    if (none) Main("See the classes", Modifier.padding(top = 20.dp)) { nav.tab(Screen.Classes) }
                }
            }
        }
        news.filter { !it.top }.forEach { n -> item("news ${n.id}") { NewsCard(n, st, nav) } }
        item { Offer(st, nav, Modifier.padding(14.dp, 7.dp)) }
        if (me.ready && me.who == null && st.askToKeep()) item { KeepCard(st, nav) }
        else if (done > 0 && s.prefs.bell == null && !s.prefs.noBell) item { BellCard(st) }
        item {
            Column(Side.padding(top = 14.dp)) {
                RowLine(if (due > 0) "${plural(due, "card")} to revise" else "Revision cards", if (due > 0) "About ${mins(maxOf(60, minOf(due, Store.SESSION) * 20))}" else if (st.pool().isNotEmpty()) "Nothing due today" else "They start when you finish a class") { nav.tab(Screen.Revise) }
                if (wait != null) { val r = st.run(wait)!!; RowLine("Your test is waiting", "${st.title(wait)} · ${r.answered} of ${r.ids.size} answered · ${mmss(r.left)} left") { nav.go(Screen.Test(wait)) } }
                else if (st.c.ten.isNotEmpty() && s.seen.isEmpty() && s.runs.isEmpty() && s.lasts.isEmpty()) RowLine("Studied this before?", "Ten quick questions show where you stand") { st.start("ten"); nav.go(Screen.Test("ten")) }
                else if (st.c.tests.isNotEmpty()) RowLine("Mock test", "Full paper, one module, or quick ten") { nav.tab(Screen.Tests) }
                val left = s.exam?.let { (it - today()).toInt() }
                RowLine(if (left == null || left < 0) "Set your exam date" else if (left == 0) "Your exam is today" else "${plural(left, "day")} to your exam",
                    if (left == null || left < 0) "See how many classes a week you need" else if (left == 0) "Answer every question. There is no negative marking." else if (total == done) "Every class finished. Revise and take tests." else "${plural(total - done, "class")} left, about ${pace(total - done, left)} a week") { pick = true }
            }
        }
        item {
            Column(Side.padding(top = 28.dp)) {
                Week(st)
                Text("$done of $total classes finished", style = T.tiny)
            }
        }
        item { Text("${st.c.rules} OfficerOS is independent and not affiliated with IIBF.", Side.padding(top = 28.dp), style = T.tiny) }
    }
    if (pick) ExamDate(s.exam, { pick = false }) { d -> st.edit { it.copy(exam = d) }; pick = false }
}

/** The last seven days: on which of them did the student study? */
@Composable fun Week(st: Store) {
    Text("This week", style = T.h2)
    Row(Modifier.padding(top = 12.dp, bottom = 10.dp), Arrangement.spacedBy(8.dp)) {
        val now = today()
        (now - 6..now).forEach { d ->
            val on = d in st.s.days
            Box(Modifier.weight(1f).height(44.dp).then(if (d == now) Modifier.border(2.dp, Strong, R12) else Modifier).padding(if (d == now && on) 4.dp else 0.dp).clip(if (d == now && on) R8 else R12).background(if (on) Accent else if (d == now) Color.Transparent else Panel)
                .clearAndSetSemantics { contentDescription = LocalDate.ofEpochDay(d).dayOfWeek.name.lowercase() + if (on) ", studied" else "" }, Alignment.Center) {
                Text("SMTWTFS"[((d + 4) % 7).toInt()].toString(), style = T.small.copy(color = if (on) Ground else Soft, fontWeight = if (on) FontWeight.Bold else FontWeight.Medium))
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable fun ExamDate(old: Long?, close: () -> Unit, save: (Long) -> Unit) {
    val first = today(); val day = 86_400_000L
    val d = rememberDatePickerState(initialSelectedDateMillis = old?.takeIf { it >= first }?.times(day), initialDisplayedMonthMillis = maxOf(old ?: 0, first) * day,
        selectableDates = object : SelectableDates { override fun isSelectableDate(utcTimeMillis: Long) = utcTimeMillis / day >= first; override fun isSelectableYear(year: Int) = year >= LocalDate.now().year && year <= LocalDate.now().year + 3 })
    DatePickerDialog(close, { TextButton({ d.selectedDateMillis?.let { save(it / day) } }, enabled = d.selectedDateMillis != null) { Text("Save the date") } }, dismissButton = { TextButton(close) { Text("Close") } }) {
        DatePicker(d, title = { Text("The date on your admit letter. A rough date is fine for now.", Modifier.padding(24.dp, 16.dp, 24.dp, 0.dp), style = T.small) }, showModeToggle = false)
    }
}

@Composable fun ClassesScreen(st: Store, nav: Nav, list: LazyListState) {
    val m = st.s.module; val L = remember(m, st.c) { st.c.classes.filter { it.m == m } }; val ready = L.count { it.out() }; val done = L.count { st.seen(it.id).done }
    Page(list) {
        item { Head("Classes", tab = true) { IconBtn(Ic.find, "Search") { nav.go(Screen.Find) }; Subject(st) } }
        item {
            Column(Side) {
                Row(Modifier.padding(top = 4.dp, bottom = 22.dp), Arrangement.spacedBy(8.dp)) {
                    MODS.forEach { k -> Box(Modifier.weight(1f).height(50.dp).tap(R14, if (k == m) Strong else Panel, role = Role.Tab, chosen = k == m, label = "Module $k, ${st.c.modules[k]}") { st.edit { it.copy(module = k) } }, Alignment.Center) { Text(k, style = T.h2.copy(color = if (k == m) Ground else Soft)) } }
                }
                Text(st.c.modules[m].orEmpty(), Modifier.semantics { heading() }, style = T.h1)
                Text(if (ready > 0) "$ready of ${L.size} classes open${if (done > 0) ", $done finished" else ""}.${if (st.c.id == "bfm") " Free to watch." else ""}" else "${plural(L.size, "class")}, being made. Each opens here by itself.", Modifier.padding(top = 4.dp, bottom = 10.dp), style = T.tiny)
                Offer(st, nav, Modifier.padding(bottom = 10.dp))
            }
        }
        items(L, { it.id }) { k ->
            val p = st.place(k); val o = k.out()
            Column(Side) {
                Row(Modifier.fillMaxWidth().then(if (o) Modifier.tap(R12) { nav.go(Screen.Lesson(k.id)) } else Modifier).padding(2.dp, 13.dp), Arrangement.spacedBy(14.dp)) {
                    Box(Modifier.size(38.dp).clip(R12).background(if (p == 1f) Accent else if (o) Panel else Color.Transparent), Alignment.Center) {
                        if (p == 1f) Icon(Ic.tick, "Finished", Modifier.size(22.dp), Ground) else Text("${k.n}", style = T.bodyM.copy(color = if (o) Strong else Soft))
                    }
                    Column(Modifier.weight(1f)) {
                        Text(k.t, style = T.bodyM.copy(color = if (o) Strong else Soft))
                        Text(if (o) (if (p > 0 && p < 1) "${mins(k.len - st.seen(k.id).at)} left of ${mins(k.len)}" else mins(k.len) + if (k.s != null && sample(k.id) && LocalShop.current?.purse?.open(st.c.id) != true) " · free sample" else "") else if (k.v != null || k.s != null) "Opens ${opens(k)}" else "Being made", Modifier.padding(top = 2.dp), style = T.tiny)
                        if (p > 0 && p < 1) Bar(p, Modifier.padding(top = 10.dp))
                    }
                }
                Rule()
            }
        }
    }
}

@Composable fun ReviseScreen(st: Store, nav: Nav, list: LazyListState) {
    val s = st.s; val pool = remember(s.seen, s.deck, st.c) { st.pool() }; val due = pool.count(st::isDue)
    val L = remember(st.c) { st.c.classes.filter { it.out() && st.c.deck[it.id] != null } }
    Page(list) {
        item { Head("Revise", tab = true) { Subject(st) } }
        item {
            Hero {
                Text(if (due > 0) "Before you sleep" else if (pool.isNotEmpty()) "Nothing due today" else "Your cards start here", Modifier.semantics { heading() }, style = T.title)
                val back = pool.mapNotNull { s.cards[it.id]?.d }.filter { it > today() }.minOrNull()?.let { (it - today()).toInt() }
                Text(if (due > 0) "${plural(due, "card")} ${if (due == 1) "is" else "are"} due. Say the answer aloud, then look." else if (back != null) "Your next cards come back ${if (back == 1) "tomorrow" else "in ${plural(back, "day")}"}." else "Finish a class or take a test. Its cards, and every question you got wrong, come here by themselves.", Modifier.padding(top = 10.dp))
                if (due > 0) Main(if (due > Store.SESSION) "Start with ${Store.SESSION}" else "Start", Modifier.padding(top = 20.dp)) { nav.go(Screen.Cards()) }
            }
        }
        item { Text("A card you know comes back after 1 day, then 3, 7, 16 and 35. One you miss comes back the same night. Swipe a card right if you knew it, left if not.", Side.padding(top = 16.dp, bottom = 26.dp), style = T.tiny) }
        val pages = st.c.setup.pages.filter { it.course == st.c.id }
        if (pages.isNotEmpty()) { item { Text("Pages to read", Side.padding(bottom = 4.dp), style = T.h2) }; items(pages, { "page ${it.id}" }) { p -> Column(Side) { RowLine(p.title, p.sub.ifEmpty { "Read it in a few minutes" }) { nav.go(Screen.Read(p.id)) } } }; item { Spacer(Modifier.height(26.dp)) } }
        item { Text("Cards by class", Side.padding(bottom = 4.dp), style = T.h2) }
        if (s.deck.isNotEmpty()) item { Column(Side) { Deck("Questions you got wrong", st, st.missed(), true) { nav.go(Screen.Cards("missed")) } } }
        items(L, { it.id }) { k -> Column(Side) { Deck(k.t, st, remember(k.id, st.c) { st.deck(k.id) }, st.seen(k.id).done) { nav.go(Screen.Cards(k.id)) } } }
    }
}
@Composable private fun Deck(name: String, st: Store, k: List<Card>, live: Boolean, go: () -> Unit) {
    val due = if (live) k.count(st::isDue) else 0; val firm = k.count(st::firm)
    RowLine(name, plural(k.size, "card") + (if (due > 0) " · $due due" else "") + if (firm > 0) " · $firm firm" else "", go)
}

/** Cards: look, answer aloud, then throw it right (knew it) or left (again). The buttons do the same. */
@Composable fun CardsScreen(st: Store, nav: Nav, of: String) {
    val start = rememberSaveable { (if (of == "missed") st.missed() else if (of.isNotEmpty()) st.deck(of) else st.due().take(Store.SESSION)).map { it.id }.toTypedArray() }
    val all = remember { (st.missed() + st.c.cards.map { Card(it.id, it.c, it.q, it.a) }).associateBy { it.id } }
    var hand by rememberSaveable { mutableStateOf(start) }; var i by rememberSaveable { mutableIntStateOf(0) }; var knew by rememberSaveable { mutableIntStateOf(0) }
    val n = start.size; val k = hand.getOrNull(i)?.let(all::get)
    fun grade(ok: Boolean) { val c = k ?: return; val first = i < n; st.grade(c, ok, first); if (ok && first) knew++; if (!ok) hand += c.id; i++ }
    Column(Modifier.fillMaxSize().background(Ground)) {
        Row(Modifier.fillMaxWidth().statusBarsPadding().height(64.dp).padding(start = 6.dp, end = 18.dp), Arrangement.spacedBy(10.dp), Alignment.CenterVertically) {
            IconBtn(Ic.back, "Stop here", onClick = nav::back)
            if (k != null) { Bar(i / hand.size.toFloat(), Modifier.weight(1f)); Text(if (i < n) "${i + 1} of $n" else "Again · ${i - n + 1} of ${hand.size - n}", style = T.small) } else Text("Done for tonight", style = T.bodyB)
        }
        if (k == null) Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState())) {
            Hero { Text(if (knew < n) "That is how it sticks" else "All of them, first time", style = T.title); Text("$knew of $n known at first look.${if (knew < n) " The rest came round again, and will come back tomorrow." else ""}", Modifier.padding(top = 10.dp)) }
            Main("Back to Today", Side.padding(top = 22.dp)) { nav.tab(Screen.Today) }
            Quiet("See all cards", Modifier.align(Alignment.CenterHorizontally).padding(top = 8.dp)) { nav.tab(Screen.Revise) }
        } else key(i) { CardFace(st, nav, k, ::grade) }
    }
}
@Composable private fun ColumnScope.CardFace(st: Store, nav: Nav, k: Card, grade: (Boolean) -> Unit) {
    var open by rememberSaveable { mutableStateOf(false) }
    val x = remember { Animatable(0f) }; val rise = remember { Animatable(0f) }; val scope = rememberCoroutineScope(); val feel = feel()
    val wide = LocalWindowInfo.current.containerSize.width.toFloat(); val scroll = rememberScrollState()
    LaunchedEffect(Unit) { rise.animateTo(1f, spring(.8f, 380f)) }
    LaunchedEffect(open) { if (open) scroll.animateScrollTo(scroll.maxValue) }
    fun leave(ok: Boolean) { if (x.targetValue != 0f && abs(x.targetValue) > wide) return; scope.launch { feel.performHapticFeedback(if (ok) HapticFeedbackType.Confirm else HapticFeedbackType.Reject); x.animateTo((if (ok) 1.3f else -1.3f) * wide, tween(210)); grade(ok) } }
    Box(Modifier.weight(1f).fillMaxWidth().padding(14.dp, 6.dp, 14.dp, 14.dp).clipToBounds(), Alignment.TopCenter) {
        Column(Modifier.widthIn(max = 640.dp).fillMaxWidth().fillMaxHeight().graphicsLayer { translationX = x.value; rotationZ = x.value / wide * 9f; val r = .94f + .06f * rise.value; scaleX = r; scaleY = r; alpha = rise.value.coerceIn(0f, 1f); translationY = (1 - rise.value) * 24.dp.toPx() }
            .pointerInput(open) {
                if (open) detectHorizontalDragGestures(onDragEnd = { if (abs(x.value) > wide * .24f) leave(x.value > 0) else scope.launch { x.animateTo(0f, spring(.7f, 400f)) } }, onDragCancel = { scope.launch { x.animateTo(0f) } }) { c, d -> c.consume(); scope.launch { x.snapTo(x.value + d) } }
            }.clip(RoundedCorner24).background(Panel).then(if (open) Modifier else Modifier.clickable(null, null) { open = true }).verticalScroll(scroll).padding(24.dp)) {
            Box(Modifier.fillMaxWidth()) {
                Text(k.x?.topic ?: st.c.klass[k.c]?.t.orEmpty(), Modifier.graphicsLayer { alpha = 1f - (abs(x.value) / (wide * .15f)).coerceAtMost(1f) }, style = T.small)
                Text("I knew it", Modifier.graphicsLayer { alpha = (x.value / (wide * .24f)).coerceIn(0f, 1f) }.clearAndSetSemantics { }, style = T.point.copy(color = Good))
                Text("Again", Modifier.align(Alignment.TopEnd).graphicsLayer { alpha = (-x.value / (wide * .24f)).coerceIn(0f, 1f) }.clearAndSetSemantics { }, style = T.point.copy(color = Bad))
            }
            k.x?.story?.let { Text(it, Modifier.padding(top = 14.dp).clip(R16).background(Lift).padding(18.dp, 14.dp)) }
            Text(k.q, Modifier.padding(top = 10.dp), style = T.ask)
            k.x?.let { q -> Numbered(q.list); if (q.ask.isNotEmpty()) Text(q.ask, Modifier.padding(top = 6.dp)); q.opts.forEach { Rule(); Text(it.t, Modifier.padding(vertical = 8.dp)) } }
            AnimatedVisibility(open, enter = expandVertically(spring(.85f, 380f)) + fadeIn()) {
                Column(Modifier.padding(top = 22.dp).liveRegion()) {
                    Rule()
                    Text(k.a, Modifier.padding(top = 18.dp), style = T.point)
                    k.x?.let { q -> Point(q.board, Modifier.padding(top = 8.dp)); Text(q.why); Watch(st, nav, q) }
                }
            }
        }
    }
    Column(Modifier.fillMaxWidth().background(Ground)) {
        Rule()
        Row(Modifier.navigationBarsPadding().padding(14.dp, 10.dp), Arrangement.spacedBy(8.dp)) {
            if (!open) Main("Show the answer") { open = true } else {
                Box(Modifier.weight(1f).tap(edge = Line) { leave(false) }.heightIn(min = 56.dp), Alignment.Center) { Text("Again", style = T.row.copy(fontWeight = FontWeight.Bold), textAlign = TextAlign.Center) }
                Main("I knew it", Modifier.weight(1.4f)) { leave(true) }
            }
        }
    }
}
private val RoundedCorner24 = androidx.compose.foundation.shape.RoundedCornerShape(24.dp)
fun Modifier.liveRegion() = semantics { liveRegion = LiveRegionMode.Polite }
@Composable fun Numbered(list: List<String>) = Column(Modifier.padding(top = if (list.isEmpty()) 0.dp else 14.dp), Arrangement.spacedBy(8.dp)) { list.forEachIndexed { i, t -> Row { Text("${i + 1}.", Modifier.width(28.dp), style = T.body.copy(color = Soft)); Text(t) } } }
