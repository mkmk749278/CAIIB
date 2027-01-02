package com.officeros

import android.os.Build
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.material3.Icon
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.*
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.*
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.launch
import kotlin.math.ceil

/** Classes a week to finish [left] of them before the exam. */
fun pace(left: Int, days: Int) = ceil(left / maxOf(1f, days / 7f)).toInt()

/** The first opening, one page: what this is, and the way in. Google, or straight to the classes; those who came by mobile number have their own line, because Google would give them a second, empty account. The exam date and the ten quick questions wait on Today. */
@Composable fun WelcomeScreen(st: Store, me: Account, nav: Nav) {
    val from = LocalContext.current.activity(); val scope = rememberCoroutineScope(); var bad by rememberSaveable { mutableStateOf("") }
    fun home() { st.edit { it }; nav.tab(Screen.Today) }  // the edit marks this phone as begun, so the welcome is never shown again
    fun google() { if (from != null && !me.busy) { bad = ""; scope.launch { try { me.google(from) } catch (e: Said) { bad = e.message!! } catch (e: CancellationException) { throw e } catch (e: Exception) { bad = "It did not work this time. Try again in a minute." } } } }
    LaunchedEffect(me.who) { if (me.who != null && nav.stack.last() == Screen.Welcome) home() }
    Column(Modifier.fillMaxSize().background(Ground), horizontalAlignment = Alignment.CenterHorizontally) {
        Spacer(Modifier.statusBarsPadding().height(28.dp))
        Column(Modifier.weight(1f).widthIn(max = 640.dp).fillMaxWidth().verticalScroll(rememberScrollState()).padding(18.dp, 12.dp)) {
            Text("OfficerOS", style = T.row)
            val bank = st.s.course == BANK
            Text(if (bank) "The bank exam, ten questions at a time" else "Made for bankers who study after office", Modifier.padding(top = 28.dp).semantics { heading() }, style = T.title.copy(fontSize = T.title.fontSize * 1.2f, lineHeight = T.title.lineHeight * 1.2f))
            Text(if (bank) "Practice for the clerk and officer exams, free." else "CAIIB Bank Financial Management, free. New classes are added every week.", Modifier.padding(top = 12.dp, bottom = 20.dp), style = T.body.copy(color = Soft))
            Row(Modifier.padding(bottom = 16.dp).height(IntrinsicSize.Min), Arrangement.spacedBy(10.dp)) { Choice("I work in a bank", "CAIIB and JAIIB", !bank, Modifier.weight(1f).fillMaxHeight()) { st.course("bfm") }; Choice("I want to join one", "Clerk and officer", bank, Modifier.weight(1f).fillMaxHeight()) { st.course(BANK) } }
            if (bank) { Said(Ic.test, "Against the clock", "Six minutes for ten, as in the exam"); Said(Ic.video, "The fast way", "For every kind of question, with an example"); Said(Ic.cards, "Your own mistakes", "They come back until you win them") }
            else { Said(Ic.video, "Classes in plain words", "One idea at a time, from the start"); Said(Ic.test, "Tests like the real exam", "Same time limit, with the reason behind every answer"); Said(Ic.cards, "Cards that come back", "What you forget returns until you know it") }
        }
        Column(Modifier.widthIn(max = 640.dp).navigationBarsPadding().padding(14.dp, 10.dp), horizontalAlignment = Alignment.CenterHorizontally) {
            if (bad.isNotEmpty()) Text(bad, Modifier.padding(4.dp, 0.dp, 4.dp, 12.dp).liveRegion(), style = T.small.copy(color = Bad), textAlign = TextAlign.Center)
            else if (me.asksGoogle) Text("Your progress comes with you to any phone.", Modifier.padding(4.dp, 0.dp, 4.dp, 12.dp), style = T.tiny, textAlign = TextAlign.Center)
            if (me.asksGoogle) {
                GoogleButton(if (me.busy) "One moment" else "Continue with Google") { google() }
                Box(Modifier.padding(top = 10.dp).fillMaxWidth().tap(edge = Line) { if (!me.busy) home() }.heightIn(min = 54.dp).padding(16.dp, 10.dp), Alignment.Center) { Text("Skip for now", style = T.row) }
            } else Main("Start learning") { home() }
            if (me.ready) Quiet(if (me.asksGoogle) "Sign in with mobile number" else "I already have an account", Modifier.padding(top = 4.dp)) { if (!me.busy) nav.go(Screen.SignIn(phone = true)) }
            else Text("No sign-in needed.", Modifier.padding(top = 10.dp), style = T.tiny, textAlign = TextAlign.Center)
        }
    }
}
@Composable private fun Said(icon: ImageVector, title: String, sub: String) = Row(Modifier.fillMaxWidth().padding(vertical = 11.dp).semantics(true) {}, Arrangement.spacedBy(16.dp), Alignment.CenterVertically) {
    Icon(icon, null, Modifier.size(26.dp), Accent); Column(Modifier.weight(1f)) { Text(title, style = T.bodyM); Text(sub, style = T.small) }
}

/** Is there something worth keeping, and is this a good day to ask? After a finished class or test, or on a second day; "Not now" is respected for two weeks, then four, and the third time for good. */
fun Store.askToKeep(day: Long = today()): Boolean {
    val p = s.prefs; if (p.no >= 3 || day < p.noTill) return false
    return s.bank.past.isNotEmpty() || s.seen.values.any { it.done } || s.runs.values.any { it.done } || s.days.size > 1
}
fun Store.notNow(day: Long = today()) = edit { it.copy(prefs = it.prefs.copy(no = it.prefs.no + 1, noTill = day + 14L * (it.prefs.no + 1))) }

/** The only place the app itself asks for a sign-in: a quiet card on Today, never in the way of a class or a test. */
@Composable fun KeepCard(st: Store, nav: Nav) {
    val classes = st.c.classes.count { st.seen(it.id).done }; val tests = st.papers.count { st.run(it)?.done == true }
    val what = listOfNotNull(if (classes > 0) plural(classes, "class") else null, if (tests > 0) plural(tests, "test") else null).joinToString(" and ")
    Offer("Keep your progress safe", "${if (what.isEmpty()) "Your progress is" else "$what finished,"} only on this phone. Sign in, and nothing is lost if you change your phone.", "Sign in", { nav.go(Screen.SignIn()) }) { st.notNow() }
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
