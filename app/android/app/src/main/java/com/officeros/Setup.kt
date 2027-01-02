package com.officeros

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.runtime.*
import androidx.compose.ui.*
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.style.*
import androidx.compose.ui.unit.*
import androidx.compose.material3.LocalTextStyle
import kotlinx.serialization.Serializable
import java.time.LocalDate

/* What we can change in the app without a new version: app/mock/app.json, sent with the list of classes. Every field has a default, and an older app passes over what it does not know. */

/** A card on Today. [link]: see [Nav.link]. [from], [until]: days as 2027-01-05, both included. [under]: only for versions below this number. [top]: above the next class. */
@Immutable @Serializable data class News(val id: String, val title: String, val text: String = "", val button: String = "", val link: String = "", val from: String? = null, val until: String? = null, val course: String? = null, val under: Int = 0, val top: Boolean = false, val keep: Boolean = false) {
    fun on(course: String, day: Long, version: Int) = (this.course == null || this.course == course) && (under == 0 || version < under) && (from?.let(::dayOf) ?: day) <= day && (until?.let(::dayOf) ?: day) >= day
}
private fun dayOf(s: String) = runCatching { LocalDate.parse(s).toEpochDay() }.getOrNull()
/** A kind of test: its name, line, words and time. A new kind appears as soon as a test "<id>" (or "<id>2" …) of it exists; for full, cases and ten it replaces what the app says. */
@Immutable @Serializable data class Kind(val id: String, val name: String = "", val sub: String = "", val text: String = "", val minutes: Int = 0)
/** One piece of a page: a heading, a paragraph, a point, the line to remember, a row of a table, or a button. */
@Immutable @Serializable data class Bit(val h: String? = null, val p: String? = null, val li: String? = null, val key: String? = null, val row: List<String>? = null, val button: String? = null, val link: String = "")
/** A page to read: a formula sheet, a rule that changed, the notes of a class ([c]). */
@Immutable @Serializable data class Leaf(val id: String, val title: String, val sub: String = "", val course: String = "bfm", val c: String? = null, val parts: List<Bit> = emptyList())
/** [least]: the oldest version that may still be used. [words]: a fixed sentence of the app, and what it should say instead. [rules]: the line about the rules, for one subject or "all". */
@Immutable @Serializable data class Setup(val news: List<News> = emptyList(), val kinds: List<Kind> = emptyList(), val pages: List<Leaf> = emptyList(), val rules: Map<String, String> = emptyMap(), val least: Int = 0, val words: Map<String, String> = emptyMap(), val same: Map<String, String> = emptyMap())

val Content.rules get() = setup.rules[id] ?: (if (id == BANK) "The questions are our own. They follow the official pattern of the exams, never a past paper." else null) ?: setup.rules["all"] ?: "Rules as at 31 December 2026, for the May/June 2027 exam."
var words by mutableStateOf(emptyMap<String, String>())

/** Every text of the app goes through here, so that a fixed sentence can be mended from outside. */
@Composable fun Text(text: String, modifier: Modifier = Modifier, color: Color = Color.Unspecified, textAlign: TextAlign? = null, maxLines: Int = Int.MAX_VALUE, overflow: TextOverflow = TextOverflow.Clip, style: TextStyle = LocalTextStyle.current) =
    androidx.compose.material3.Text(words[text] ?: text, modifier, color, textAlign = textAlign, maxLines = maxLines, overflow = overflow, style = style)

/** Where a button may lead: class:A05, test:full2, page:formulas, tab:tests, subject:abm, play (our page in the Play Store), or a https address. Null when it leads nowhere on this phone: then no button is shown. */
fun Nav.link(l: String, st: Store, open: (String) -> Unit): (() -> Unit)? {
    val x = l.substringAfter(':')
    return when {
        l == "play" -> ({ open("https://play.google.com/store/apps/details?id=${BuildConfig.APPLICATION_ID}") })
        l.startsWith("https://") -> ({ open(l) })
        l.startsWith("class:") && st.c.klass[x]?.out() == true -> ({ go(Screen.Lesson(x)) })
        l.startsWith("test:") && x in st.c.tests -> ({ st.edit { it.copy(paper = x) }; tab(Screen.Tests) })
        l.startsWith("page:") && st.c.setup.pages.any { it.id == x } -> ({ go(Screen.Read(x)) })
        l.startsWith("subject:") && (x == BANK || st.subjects().any { it.id == x }) -> ({ st.course(x) })
        l.startsWith("tab:") -> mapOf("classes" to Screen.Classes, "tests" to Screen.Tests, "revise" to Screen.Revise)[x]?.let { s -> { tab(s) } }
        else -> null
    }
}

@Composable fun NewsCard(n: News, st: Store, nav: Nav) = Hero(Modifier.padding(vertical = 7.dp)) {
    val ctx = LocalContext.current
    Text(n.title, Modifier.semantics { heading() }, style = T.h1)
    if (n.text.isNotEmpty()) Text(n.text, Modifier.padding(top = 8.dp))
    val go = nav.link(n.link, st, ctx::open)
    if (go != null) Main(n.button.ifEmpty { "Open" }, Modifier.padding(top = 18.dp), go)
    if (!n.keep) Quiet("Got it", Modifier.padding(top = 4.dp).align(Alignment.CenterHorizontally)) { st.edit { it.copy(read = (it.read + n.id).takeLast(60)) } }
}

@Composable fun ReadScreen(st: Store, nav: Nav, id: String) {
    val ctx = LocalContext.current; val s = st.c.setup.pages.firstOrNull { it.id == id }
    if (s == null) { LaunchedEffect(Unit) { nav.back() }; return }
    Page(rememberLazyListState(), 32.dp) {
        item { Head(s.title, back = nav::back) }
        s.parts.forEach { p -> item {
            Column(Side.fillMaxWidth()) {
                p.h?.let { Text(it, Modifier.padding(top = 24.dp, bottom = 4.dp).semantics { heading() }, style = T.h1) }
                p.p?.let { Text(it, Modifier.padding(vertical = 6.dp)) }
                p.li?.let { Row(Modifier.padding(vertical = 5.dp), Arrangement.spacedBy(12.dp)) { Box(Modifier.padding(top = 10.dp).size(5.dp).background(Accent, Pill)); Text(it, Modifier.weight(1f)) } }
                p.key?.let { Point(it) }
                p.row?.let { r -> Row(Modifier.padding(vertical = 11.dp), Arrangement.spacedBy(14.dp)) { r.forEachIndexed { i, t -> Text(t, Modifier.weight(1f), style = if (i == 0) T.body else T.bodyM) } }; Rule() }
                p.button?.let { b -> nav.link(p.link, st, ctx::open)?.let { Main(b, Modifier.padding(vertical = 12.dp), it) } }
            }
        } }
    }
}

/** This version no longer works with our side. Progress stays on the phone and in the account. */
@Composable fun UpdateScreen() = Box(Modifier.fillMaxSize().background(Ground).safeDrawingPadding().padding(28.dp), Alignment.Center) {
    val ctx = LocalContext.current
    Column(Modifier.widthIn(max = 420.dp)) {
        Text("Please update OfficerOS", Modifier.semantics { heading() }, style = T.title)
        Text("This version is too old to go on. Your progress is kept.", Modifier.padding(top = 12.dp))
        Main("Open the Play Store", Modifier.padding(top = 24.dp)) { ctx.open("https://play.google.com/store/apps/details?id=${BuildConfig.APPLICATION_ID}") }
    }
}
