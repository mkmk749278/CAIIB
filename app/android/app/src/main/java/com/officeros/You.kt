package com.officeros

import android.app.Activity
import android.content.ContextWrapper
import android.content.Intent
import android.os.Build
import android.provider.Settings
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.*
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.text.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.*
import androidx.compose.ui.autofill.ContentType
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.*
import androidx.compose.ui.graphics.*
import androidx.compose.ui.platform.*
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.input.*
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.*
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

private val PRIVACY = listOf(
    "Without signing in" to "Your answers, progress and name stay on this phone. If your phone’s own Google backup is on, Android may keep a copy in your Google account.",
    "When you sign in" to "With Google, we get your name, email address and profile picture link from Google. With a phone code, we get your mobile number. We keep these and your progress, so that it reaches your next phone. Google Firebase stores them for us and sends the code. We never see your Google password or your messages.",
    "If you buy a subject" to "Google Play takes the payment; we never see your card, bank or UPI details. We keep the order number, its time and your subjects with your account, and a random number made on this phone, because paid subjects are open on one phone at a time.",
    "Class videos" to "Classes come from our own store: for a bought class our server checks that the subject is yours. A class or its notes that you save stay inside the app on this phone. To find new classes the app asks our own server, and tells it nothing about you.",
    "When you report a mistake" to "We get your words and the class or question they are about, without your name.",
    "What we never do" to "No advertising, no selling of your details, no reading of your contacts, photos or messages.",
    "Leaving" to "Delete your account on this page at any time. Your details and all we keep are removed at once. If you bought a subject, only the order number, its time and the subjects stay, without your name.")
fun clock(m: Int) = "${(m / 60 + 11) % 12 + 1}:${(m % 60).toString().padStart(2, '0')} ${if (m < 720) "AM" else "PM"}"

/** The student's account and every setting, on one page. */
@Composable fun YouScreen(st: Store, me: Account, nav: Nav) {
    val p = st.s.prefs; val shop = LocalShop.current!!; val ctx = LocalContext.current; val scope = rememberCoroutineScope()
    var ask by rememberSaveable { mutableStateOf("") }; var off by remember { mutableStateOf(false) }; var said by remember { mutableStateOf("") }
    fun set(f: (Prefs) -> Prefs) = st.edit { it.copy(prefs = f(it.prefs)) }
    fun ring(m: Int?) { set { it.copy(bell = m) }; Bell.set(ctx, m) }
    val may = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { ok -> if (ok) ask = "bell" else off = true }
    Column(Modifier.fillMaxSize().background(Ground)) {
        Head("You", back = nav::back)
        Page(rememberLazyListState(), 28.dp, false) {
            item { Who(st, me, nav) { ask = "name" } }
            item {
                Part("Look") {
                    Switch("Match my phone", "Paper by day, Night when your phone is dark", p.theme == "auto") { on -> set { it.copy(theme = if (on) "auto" else shadeName()) } }
                    Row(Modifier.fillMaxWidth().padding(top = 6.dp).semantics { selectableGroup() }, Arrangement.spacedBy(8.dp)) { SHADES.forEach { (k, s) -> Swatch(s, p.theme == k, Modifier.weight(1f)) { set { it.copy(theme = k) } } } }
                    Label("Text size"); Pick(listOf(.92f to "Small", 1f to "Normal", 1.14f to "Large"), p.size) { v -> set { it.copy(size = v) } }
                }
            }
            item {
                Part("Study") {
                    RowLine(p.bell?.let { "Reminder at ${clock(it)}" } ?: "Daily reminder", if (off) "Notifications are off for OfficerOS. Tap to open your phone’s setting." else if (p.bell != null) "Quiet on days you have already studied" else "Off") {
                        if (Bell.allowed(ctx)) ask = "bell" else if (Build.VERSION.SDK_INT >= 33 && !off) may.launch(android.Manifest.permission.POST_NOTIFICATIONS)
                        else { off = false; ctx.startActivity(Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, ctx.packageName)) }
                    }
                    val left = st.s.exam?.let { it - today() }
                    RowLine(if (left == null || left < 0) "Set your exam date" else "Exam on ${DAY.format(java.time.LocalDate.ofEpochDay(st.s.exam!!))}", if (left == null || left < 0) "See how many classes a week you need" else plural(left.toInt(), "day") + " to go") { ask = "exam" }
                    RowLine("Speed of the classes", rate(p.speed)) { ask = "speed" }
                    Switch("Captions", "The words under the picture as they are spoken", p.caps) { on -> set { it.copy(caps = on) } }
                    if (st.subjects().any { s -> s.classes.any { it.s != null } }) RowLine("Video quality", SHARP.first { it.first == p.sharp }.let { (h, t, s) -> if (h == 0) s else t }) { ask = "sharp" }
                    if (Offline.kept.isNotEmpty()) RowLine("Saved classes", "${plural(Offline.kept.size, "class")}, ${mb(Offline.kept.values.sum())} on this phone") { ask = "kept" }
                    Switch("Vibrate on touch", "A light tick when you press", p.feel) { on -> set { it.copy(feel = on) } }
                }
            }
            val has = shop.purse.mine.has
            if (has.isNotEmpty() || shop.purse.mine.sale.isNotEmpty()) item {
                Part("Your subjects") {
                    has.entries.sortedBy { it.value.until }.forEach { (id, o) -> st.subjects().firstOrNull { it.id == id }?.let { k -> RowLine(k.short, if (shop.purse.open(id)) "Open until ${day(o.until)}" else "Ended on ${day(o.until)}") { nav.go(Screen.Shop()) } } }
                    if (shop.purse.mine.sale.any { !shop.purse.open(it) }) RowLine(if (has.isEmpty()) "Choose your subjects" else "Add a subject", "Only the ones you still have to clear") { nav.go(Screen.Shop()) }
                }
            }
            item {
                Part("Your progress") {
                    val done = st.c.classes.count { st.seen(it.id).done }; val tests = st.papers.count { st.run(it)?.done == true }
                    Text(if (st.c.id == BANK) "${plural(st.s.bank.past.size, "round")} done, ${plural(st.s.bank.ticks.size, "question")} met, ${st.s.bank.book.size} to win back." else "${plural(done, "class")} finished, ${plural(tests, "test")} taken, ${plural(st.pool().size, "card")} in revision.", Modifier.padding(bottom = 4.dp), style = T.small)
                    RowLine("Start again", "Clears classes, tests, cards and practice") { ask = "clear" }
                    if (me.who != null && me.asksGoogle && !me.google) RowLine("Add Google sign-in", said.ifEmpty { "Next time you need no code. Your progress stays." }) { val a = ctx.activity(); if (a != null && !me.busy) { said = ""; scope.launch { try { me.google(a) } catch (e: Said) { said = e.message!! } catch (e: kotlinx.coroutines.CancellationException) { throw e } catch (e: Exception) { said = "It did not work. Check the internet and try again." } } } }
                    if (me.who != null) { RowLine("Sign out", "Your progress stays in your account") { ask = "out" }; RowLine("Delete my account", "Removes your details and all we keep") { ask = "delete" } }
                }
            }
            item {
                Part("About") {
                    RowLine("Privacy", "What we keep, and what we never ask") { ask = "privacy" }
                    Text("OfficerOS ${BuildConfig.VERSION_NAME}. ${st.c.rules} Independent; not affiliated with IIBF, IBPS or any bank.", Modifier.padding(top = 12.dp), style = T.tiny)
                    if (shop.purse.mine.code.isNotEmpty()) Text("Your student number: ${shop.purse.mine.code}. Give it when you write to us.", Modifier.padding(top = 8.dp), style = T.tiny)
                }
            }
        }
    }
    when (ask) {
        "exam" -> ExamDate(st.s.exam, { ask = "" }) { d -> st.edit { it.copy(exam = d) }; ask = "" }
        "speed" -> SpeedSheet(p.speed, 0, false, { ask = "" }) { v -> set { it.copy(speed = v) } }
        "sharp" -> SharpSheet(p.sharp, 0, { ask = "" }) { h -> set { it.copy(sharp = h) } }
        "kept" -> KeptSheet(st, ctx) { ask = "" }
        "bell" -> BellTime(p.bell, { ask = "" }) { ring(it); ask = "" }
        "name" -> { var n by rememberSaveable { mutableStateOf(p.name) }; Sheet("What should we call you?", { ask = "" }) { Field(n, { n = it.take(24) }, "Your name", KeyboardOptions(capitalization = KeyboardCapitalization.Words, imeAction = ImeAction.Done), ContentType.PersonFirstName); Main("Save", Modifier.padding(top = 18.dp).imePadding()) { set { it.copy(name = n.trim()) }; ask = "" } } }
        "privacy" -> Sheet("Privacy", { ask = "" }) { Column(Modifier.verticalScroll(rememberScrollState())) { PRIVACY.forEach { (h, t) -> Text(h, Modifier.padding(top = 12.dp), style = T.bodyB); Text(t, style = T.body.copy(color = Soft)) }; Spacer(Modifier.height(16.dp)) } }
        "clear" -> Sure("Start again from the beginning?", "Every class, test and card goes back to the start${if (me.who != null) ", in your account too" else ""}. This cannot be undone.", "Clear my progress", { ask = "" }) { st.clear(); me.sync(); ask = ""; null }
        "out" -> Sure("Sign out?", "Your progress is saved in your account first, then removed from this phone.", "Sign out", { ask = "" }) { me.out(); ask = ""; null }
        "delete" -> Sure("Delete your account?", "Your details and the progress we keep are removed for good. ${shop.purse.mine.has.keys.filter(shop.purse::open).let { L -> if (L.isEmpty()) "" else "The subjects you bought (${L.joinToString { it.uppercase() }}) close too, and are not paid back. " }}What is on this phone stays here.", "Delete my account", { ask = "" }) { val pass = me.pass(); me.delete(); shop.forget(pass); ask = ""; null }
    }
}
private val DAY = java.time.format.DateTimeFormatter.ofPattern("d MMMM yyyy", java.util.Locale.ENGLISH)

@Composable private fun Who(st: Store, me: Account, nav: Nav, name: () -> Unit) = Hero {
    val n = st.s.prefs.name
    Row(Modifier.fillMaxWidth().tap(R12, label = if (n.isEmpty()) "Add your name" else "$n, change your name", onClick = name), Arrangement.spacedBy(14.dp), Alignment.CenterVertically) {
        Face(n, 52.dp); Column(Modifier.weight(1f)) { Text(n.ifEmpty { "Add your name" }, style = T.h1); Text(me.who?.let(::spaced) ?: "Your progress is on this phone only", style = T.small) }
    }
    if (me.who != null) Text(when (me.kept) { true -> "Your progress is safe in your account."; false -> "Not saved to your account yet. It will try again by itself."; null -> "Saving to your account…" }, Modifier.padding(top = 14.dp), style = T.small)
    else if (me.ready) { Text("Sign in and your progress comes with you to any phone.", Modifier.padding(top = 14.dp)); Main("Sign in", Modifier.padding(top = 16.dp)) { nav.go(Screen.SignIn()) } }
}
@Composable fun Face(name: String, size: Dp) = Box(Modifier.size(size).clip(Pill).background(Lift), Alignment.Center) {
    if (name.isEmpty()) Icon(Ic.person, null, Modifier.size(size * .54f), Strong) else Text(name.first().uppercase(), style = T.bodyB.copy(fontSize = T.bodyB.fontSize * (size / 38.dp)))
}
private fun spaced(p: String) = if (p.startsWith("+91") && p.length == 13) "+91 ${p.substring(3, 8)} ${p.substring(8)}" else p

@Composable private fun Part(title: String, content: @Composable ColumnScope.() -> Unit) = Column(Side.padding(top = 30.dp)) { Text(title, Modifier.padding(bottom = 6.dp).semantics { heading() }, style = T.h2); content() }
@Composable private fun Label(t: String) = Text(t, Modifier.padding(top = 18.dp, bottom = 8.dp), style = T.bodyM)
@Composable fun Switch(title: String, sub: String, on: Boolean, set: (Boolean) -> Unit) = Row(Modifier.fillMaxWidth().tap(R12, role = Role.Switch, onClick = { set(!on) }).semantics { toggleableState = androidx.compose.ui.state.ToggleableState(on) }.padding(2.dp, 12.dp), Arrangement.spacedBy(12.dp), Alignment.CenterVertically) {
    Column(Modifier.weight(1f)) { Text(title, style = T.row); Text(sub, style = T.small) }
    val k by androidx.compose.animation.core.animateFloatAsState(if (on) 1f else 0f, androidx.compose.animation.core.spring(stiffness = 700f), label = "switch"); val a = Strong; val b = Lift; val c = if (on) Ground else Soft
    Canvas(Modifier.size(48.dp, 28.dp)) { val r = size.height / 2; drawRoundRect(lerp(b, a, k), cornerRadius = androidx.compose.ui.geometry.CornerRadius(r)); drawCircle(c, r - 4.dp.toPx(), androidx.compose.ui.geometry.Offset(r + (size.width - 2 * r) * k, r)) }
}
@Composable private fun <V> Pick(of: List<Pair<V, String>>, now: V, set: (V) -> Unit) = Row(Modifier.fillMaxWidth().clip(R14).background(Panel).padding(4.dp).semantics { selectableGroup() }, Arrangement.spacedBy(4.dp)) {
    of.forEach { (v, t) -> val on = v == now; Box(Modifier.weight(1f).tap(R12, if (on) Strong else Color.Transparent, role = Role.RadioButton, chosen = on) { set(v) }.heightIn(min = 48.dp), Alignment.Center) { Text(t, style = T.small.copy(color = if (on) Ground else Strong)) } }
}
/** A small picture of the app in that theme. */
@Composable private fun Swatch(s: Shade, on: Boolean, modifier: Modifier, pick: () -> Unit) = Column(modifier.tap(R14, role = Role.RadioButton, chosen = on, label = s.name, onClick = pick).padding(vertical = 4.dp), horizontalAlignment = Alignment.CenterHorizontally) {
    Canvas(Modifier.fillMaxWidth().height(84.dp).clip(R14).border(if (on) 2.5.dp else 1.dp, if (on) Strong else Line, R14)) {
        val x = size.width * .2f; val w = size.width * .6f; val r = androidx.compose.ui.geometry.CornerRadius(5.dp.toPx()); fun bar(y: Float, k: Float, h: Float, c: Color) = drawRoundRect(c, androidx.compose.ui.geometry.Offset(x, y.dp.toPx()), androidx.compose.ui.geometry.Size(w * k, h.dp.toPx()), r)
        drawRect(s.ground); bar(16f, .7f, 6f, s.strong); bar(28f, 1f, 5f, s.line); bar(38f, .55f, 5f, s.accent); bar(54f, 1f, 14f, s.strong)
    }
    Text(s.name, Modifier.padding(top = 6.dp), style = T.tiny.copy(color = if (on) Strong else Soft), maxLines = 1)
}
@Composable fun Sure(title: String, text: String, yes: String, close: () -> Unit, act: suspend () -> Unit?) = Sheet(title, close) {
    val scope = rememberCoroutineScope(); var bad by remember { mutableStateOf("") }; var on by remember { mutableStateOf(false) }
    Text(text, style = T.body.copy(color = Soft)); if (bad.isNotEmpty()) Text(bad, Modifier.padding(top = 10.dp).liveRegion(), style = T.small.copy(color = Bad))
    Main(if (on) "One moment" else yes, Modifier.padding(top = 20.dp)) { if (!on) { on = true; scope.launch { try { act() } catch (e: Said) { bad = e.message!! } catch (e: kotlinx.coroutines.CancellationException) { throw e } catch (e: Exception) { bad = "It did not work. Check the internet and try again." }; on = false } } }
    Quiet("Keep it as it is", Modifier.align(Alignment.CenterHorizontally).padding(top = 4.dp), close)
}
@OptIn(ExperimentalMaterial3Api::class)
@Composable fun BellTime(old: Int?, close: () -> Unit, save: (Int?) -> Unit) = Sheet("When do you study?", close) {
    val t = rememberTimePickerState((old ?: 1260) / 60, (old ?: 1260) % 60, false)
    TimeInput(t, Modifier.align(Alignment.CenterHorizontally).padding(top = 8.dp)); Main("Remind me at ${clock(t.hour * 60 + t.minute)}") { save(t.hour * 60 + t.minute) }
    if (old != null) Quiet("Turn the reminder off", Modifier.align(Alignment.CenterHorizontally).padding(top = 4.dp)) { save(null) }
}

@Composable private fun Field(v: String, set: (String) -> Unit, hint: String, keys: KeyboardOptions, kind: ContentType, modifier: Modifier = Modifier, before: String = "", wide: Boolean = false, go: () -> Unit = {}) {
    val f = remember { FocusRequester() }; val style = T.title.copy(fontSize = 26.sp, lineHeight = 34.sp, letterSpacing = if (wide) 6.sp else 0.sp, fontWeight = androidx.compose.ui.text.font.FontWeight.Medium, fontFeatureSettings = "tnum")
    LaunchedEffect(Unit) { delay(250); runCatching { f.requestFocus() } }
    Row(modifier.fillMaxWidth().clip(R16).background(Lift).padding(16.dp, 14.dp), Arrangement.spacedBy(10.dp), Alignment.CenterVertically) {
        if (before.isNotEmpty()) Text(before, style = style.copy(color = Soft, letterSpacing = 0.sp))
        BasicTextField(v, set, Modifier.weight(1f).focusRequester(f).semantics { contentDescription = hint; contentType = kind }, textStyle = style, singleLine = true, cursorBrush = SolidColor(Accent), keyboardOptions = keys, keyboardActions = KeyboardActions { go() },
            decorationBox = { inside -> Box { if (v.isEmpty()) Text(hint, style = style.copy(color = Soft, fontSize = 20.sp, letterSpacing = 0.sp)); inside() } })
    }
}

/** Google first; the phone code is the second way. One page: the number, the six digits, and a name if the account has none yet. */
@Composable fun SignInScreen(st: Store, me: Account, nav: Nav, phone: Boolean = false) {
    val from = LocalContext.current.activity(); val scope = rememberCoroutineScope()
    var n by rememberSaveable { mutableStateOf("") }; var code by rememberSaveable { mutableStateOf("") }; val first = if (me.asksGoogle && !phone) 0 else 1; var step by rememberSaveable { mutableIntStateOf(first) }; var bad by rememberSaveable { mutableStateOf("") }; var wait by rememberSaveable { mutableIntStateOf(0) }
    LaunchedEffect(step, wait > 0) { while (wait > 0) { delay(1000); wait-- } }
    var name by rememberSaveable { mutableStateOf("") }
    LaunchedEffect(me.who) { if (me.who != null) { if (st.s.prefs.name.isEmpty()) { bad = ""; step = 3 } else nav.back() } }
    fun named() { val t = name.trim(); if (t.isNotEmpty()) { st.edit { it.copy(prefs = it.prefs.copy(name = t)) }; me.sync() }; nav.back() }
    fun act(f: suspend () -> Unit) { if (!me.busy) { bad = ""; scope.launch { try { f() } catch (e: Said) { bad = e.message!! } catch (e: kotlinx.coroutines.CancellationException) { throw e } catch (e: Exception) { bad = "It did not work this time. Try again in a minute." } } } }
    fun send(again: Boolean = false) = if (!mobile(n)) bad = "Type all ten digits of your mobile number." else act { if (!me.send("+91$n", from, again)) { step = 2; code = ""; wait = 45 } }
    fun check() = if (code.length < 6) bad = "The code has six digits." else act { me.check(code) }
    Column(Modifier.fillMaxSize().background(Ground).imePadding(), horizontalAlignment = Alignment.CenterHorizontally) {
        Head("", back = { if (step == 2) { step = 1; bad = "" } else if (step == 1 && first == 0) { step = 0; bad = "" } else nav.back() })
        Column(Modifier.weight(1f).widthIn(max = 640.dp).verticalScroll(rememberScrollState()).padding(18.dp, 12.dp)) {
            Text(when (step) { 0 -> "Keep your progress safe"; 1 -> "Your mobile number"; 2 -> "Enter the code"; else -> "What should we call you?" }, Modifier.semantics { heading() }, style = T.title)
            Text(when (step) { 0 -> "Sign in once, and your classes, tests and cards come with you to any phone."; 1 -> "We send one message with a code. No password, no calls, no advertising."; 2 -> "We sent six digits to +91 ${n.take(5)} ${n.drop(5)}."; else -> "You are signed in. Your first name is enough." }, Modifier.padding(top = 8.dp, bottom = 24.dp), style = T.body.copy(color = Soft))
            if (step == 0) Text("Used your mobile number here before? Use it again this time. Then add Google on the You page, and nothing is lost.", style = T.small)
            else if (step == 1) Field(n, { t -> n = tenDigits(t); bad = "" }, "98765 43210", KeyboardOptions(keyboardType = KeyboardType.Phone, imeAction = ImeAction.Done), ContentType.PhoneNumber, before = "+91") { send() }
            else if (step == 3) key(3) { Field(name, { name = it.take(24) }, "Your name", KeyboardOptions(capitalization = KeyboardCapitalization.Words, imeAction = ImeAction.Done), ContentType.PersonFirstName) { named() } }
            else key(2) { Field(code, { t -> code = t.filter(Char::isDigit).take(6); bad = ""; if (code.length == 6) check() }, "Six digits", KeyboardOptions(keyboardType = KeyboardType.NumberPassword, imeAction = ImeAction.Done), ContentType.SmsOtpCode, wide = true) { check() } }
            if (bad.isNotEmpty()) Text(bad, Modifier.padding(top = 12.dp).liveRegion(), style = T.small.copy(color = Bad))
            if (step == 2) Row(Modifier.padding(top = 10.dp)) { if (wait > 0) Text("You can ask for a new code in $wait seconds.", Modifier.padding(vertical = 13.dp), style = T.small) else Quiet("Send a new code") { send(true) } }
        }
        Column(Modifier.widthIn(max = 640.dp).navigationBarsPadding().padding(14.dp, 10.dp)) {
            if (step == 0) { GoogleButton(if (me.busy) "One moment" else "Continue with Google") { if (from != null) act { me.google(from) } }; Quiet("Use my mobile number", Modifier.align(Alignment.CenterHorizontally).padding(top = 4.dp)) { if (!me.busy) { bad = ""; step = 1 } } }
            else Main(if (me.busy) "One moment" else if (step == 1) "Send the code" else if (step == 2) "Sign in" else "Done") { when (step) { 1 -> send(); 2 -> check(); else -> named() } }
            if (step == 3) Quiet("Skip", Modifier.align(Alignment.CenterHorizontally).padding(top = 4.dp)) { nav.back() } else Text("You can use every class and test without signing in.", Modifier.fillMaxWidth().padding(top = 10.dp), style = T.tiny, textAlign = TextAlign.Center)
        }
    }
}
fun android.content.Context.activity() = generateSequence(this) { (it as? ContextWrapper)?.baseContext }.filterIsInstance<Activity>().firstOrNull()
/** Google's own button, in the two colours its rules allow: dark on our light themes, light on our dark ones. */
@Composable fun GoogleButton(text: String, onClick: () -> Unit) { val night = SHADES.getValue(shadeName()).dark
    Row(Modifier.fillMaxWidth().tap(fill = Color(if (night) 0xFFFFFFFF else 0xFF131314), onClick = onClick).heightIn(min = 54.dp).padding(16.dp, 10.dp), Arrangement.spacedBy(12.dp, Alignment.CenterHorizontally), Alignment.CenterVertically) {
        Image(androidx.compose.ui.res.painterResource(R.drawable.google), null, Modifier.size(20.dp)); Text(text, style = T.bodyB.copy(color = Color(if (night) 0xFF1F1F1F else 0xFFE3E3E3)))
    }
}
/** What was typed or pasted, as the ten digits of an Indian mobile: +91, 0091 or a leading 0 is dropped. */
fun tenDigits(t: String): String { val d = t.filter(Char::isDigit); return (if (d.length > 10) d.removePrefix("00").let { if (it.length > 10) it.removePrefix("91") else it }.let { if (it.length > 10) it.removePrefix("0") else it } else d).take(10) }
fun mobile(n: String) = n.length == 10 && n[0] in '6'..'9'
