package com.officeros

import android.os.Build
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.*
import androidx.compose.animation.core.tween
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.*
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.*
import kotlin.math.ceil

/** Classes a week to finish [left] of them before the exam. */
fun pace(left: Int, days: Int) = ceil(left / maxOf(1f, days / 7f)).toInt()

/** The first opening: what this is, when the exam is, where to begin. Three taps, no sign-in; someone who already has an account goes straight to it. */
@Composable fun WelcomeScreen(st: Store, me: Account, nav: Nav) {
    var step by rememberSaveable { mutableIntStateOf(0) }; var pick by rememberSaveable { mutableStateOf(false) }
    fun home() { st.edit { it }; nav.tab(Screen.Today) }  // the edit marks this phone as begun, so the welcome is never shown again
    LaunchedEffect(me.phone) { if (me.phone != null && nav.stack.last() == Screen.Welcome) home() }
    BackHandler(step > 0) { step-- }
    Column(Modifier.fillMaxSize().background(Ground), horizontalAlignment = Alignment.CenterHorizontally) {
        if (step > 0) Head("", back = { step-- }) else Spacer(Modifier.statusBarsPadding().height(28.dp))
        AnimatedContent(step, Modifier.weight(1f).widthIn(max = 640.dp), transitionSpec = { fadeIn(tween(220)) togetherWith fadeOut(tween(120)) }, label = "step") { now ->
            Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(18.dp, 12.dp)) {
                when (now) {
                    0 -> {
                        Text("OfficerOS", style = T.row)
                        Text("Made for bankers who study after office", Modifier.padding(top = 28.dp).semantics { heading() }, style = T.title.copy(fontSize = T.title.fontSize * 1.2f, lineHeight = T.title.lineHeight * 1.2f))
                        Text("CAIIB Bank Financial Management, free. New classes are added every week.", Modifier.padding(top = 12.dp, bottom = 26.dp), style = T.body.copy(color = Soft))
                        Said(Ic.video, "Classes in plain words", "One idea at a time, from the start")
                        Said(Ic.test, "Tests like the real exam", "Same time limit, with the reason behind every answer")
                        Said(Ic.cards, "Cards that come back", "What you forget returns until you know it")
                    }
                    1 -> {
                        Ask("When is your exam?", "We work out how many classes a week you need.")
                        Note("Choose the date", "A rough date is fine for now") { pick = true }; Spacer(Modifier.height(10.dp))
                        Note("I do not know yet", "You can set it later") { st.edit(false) { it.copy(exam = null) }; step = 2 }
                    }
                    else -> {
                        val n = st.c.classes.size; val days = st.s.exam?.let { (it - today()).toInt() }
                        Ask("Where do you want to begin?", if (days != null && days > 0) "${plural(days, "day")} to go. $n classes, about ${pace(n, days)} a week." else "$n classes, at your own pace.")
                        Note("From the first class", "I am new to this, or want to start fresh") { home() }; Spacer(Modifier.height(10.dp))
                        Note("With ten quick questions", "I have studied before. Show me where I stand") { home(); st.start("ten"); nav.go(Screen.Test("ten")) }
                    }
                }
            }
        }
        if (step == 0) Column(Modifier.widthIn(max = 640.dp).navigationBarsPadding().padding(14.dp, 10.dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Main("Start learning") { step = 1 }
            if (me.ready) Quiet("I already have an account", Modifier.padding(top = 4.dp)) { nav.go(Screen.SignIn) }
            else Text("No sign-in needed.", Modifier.padding(top = 10.dp), style = T.tiny, textAlign = TextAlign.Center)
        }
    }
    if (pick) ExamDate(st.s.exam, { pick = false }) { d -> st.edit(false) { it.copy(exam = d) }; pick = false; step = 2 }
}
@Composable private fun Ask(q: String, why: String) { Text(q, Modifier.semantics { heading() }, style = T.title); Text(why, Modifier.padding(top = 8.dp, bottom = 24.dp), style = T.body.copy(color = Soft)) }
@Composable private fun Said(icon: ImageVector, title: String, sub: String) = Row(Modifier.fillMaxWidth().padding(vertical = 11.dp).semantics(true) {}, Arrangement.spacedBy(16.dp), Alignment.CenterVertically) {
    Icon(icon, null, Modifier.size(26.dp), Accent); Column(Modifier.weight(1f)) { Text(title, style = T.bodyM); Text(sub, style = T.small) }
}

/** Is there something worth keeping, and is this a good day to ask? After a finished class or test, or on a second day; "Not now" is respected for two weeks, then four, and the third time for good. */
fun Store.askToKeep(day: Long = today()): Boolean {
    val p = s.prefs; if (p.no >= 3 || day < p.noTill) return false
    return s.seen.values.any { it.done } || s.runs.values.any { it.done } || s.days.size > 1
}
fun Store.notNow(day: Long = today()) = edit { it.copy(prefs = it.prefs.copy(no = it.prefs.no + 1, noTill = day + 14L * (it.prefs.no + 1))) }

/** The only place the app itself asks for a sign-in: a quiet card on Today, never in the way of a class or a test. */
@Composable fun KeepCard(st: Store, nav: Nav) {
    val classes = st.c.classes.count { st.seen(it.id).done }; val tests = st.papers.count { st.run(it)?.done == true }
    val what = listOfNotNull(if (classes > 0) plural(classes, "class") else null, if (tests > 0) plural(tests, "test") else null).joinToString(" and ")
    Offer("Keep your progress safe", "${if (what.isEmpty()) "Your progress is" else "$what finished,"} only on this phone. Sign in with your mobile number, and nothing is lost if you change your phone.", "Sign in", { nav.go(Screen.SignIn) }) { st.notNow() }
}
/** Once the first class is done, and no sign-in is being asked for: one offer of a daily reminder. "Not now" is final; the setting stays on the You page. */
@Composable fun BellCard(st: Store) {
    val ctx = LocalContext.current; var pick by rememberSaveable { mutableStateOf(false) }
    val may = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { ok -> if (ok) pick = true else st.edit { it.copy(prefs = it.prefs.copy(noBell = true)) } }
    Offer("Study at the same time every day?", "One quiet reminder, at the time you choose, and none on a day you have already studied.", "Choose the time", { if (Build.VERSION.SDK_INT >= 33 && !Bell.allowed(ctx)) may.launch(android.Manifest.permission.POST_NOTIFICATIONS) else pick = true }) { st.edit { it.copy(prefs = it.prefs.copy(noBell = true)) } }
    if (pick) BellTime(null, { pick = false }) { m -> st.edit { it.copy(prefs = it.prefs.copy(bell = m)) }; Bell.set(ctx, m) }
}
@Composable private fun Offer(title: String, text: String, yes: String, go: () -> Unit, no: () -> Unit) = Column(Modifier.padding(14.dp, 14.dp, 14.dp, 0.dp).fillMaxWidth().border(1.dp, Line, R20).padding(20.dp, 18.dp)) {
    Text(title, Modifier.semantics { heading() }, style = T.row); Text(text, Modifier.padding(top = 6.dp), style = T.small)
    Row(Modifier.padding(top = 8.dp), Arrangement.spacedBy(4.dp)) { Quiet(yes, Modifier.offset(x = (-12).dp), go); Quiet("Not now", onClick = no) }
}
