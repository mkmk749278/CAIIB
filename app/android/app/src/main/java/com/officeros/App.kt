package com.officeros

import android.app.Application
import android.content.Intent
import android.graphics.Color as SysColor
import android.net.Uri
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.*
import androidx.compose.animation.core.*
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.material3.Icon
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.*
import androidx.compose.runtime.snapshots.SnapshotStateList
import androidx.compose.ui.*
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.*
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.lifecycle.lifecycleScope
import androidx.navigation3.runtime.*
import androidx.navigation3.ui.NavDisplay
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.async
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Deferred
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import kotlinx.serialization.Serializable

/** Starts reading the classes and the student's progress before the first screen is even made. */
class App : Application() {
    lateinit var store: Deferred<Store>; lateinit var me: Deferred<Account>; lateinit var shop: Deferred<Shop>
    override fun onCreate() { super.onCreate(); Offline.look(this); Told.again(this); val purse = CoroutineScope(SupervisorJob() + Dispatchers.IO).async { Gate.start(this@App); Purse.open(this@App) }
        store = CoroutineScope(SupervisorJob() + Dispatchers.IO).async { val p = purse.await(); Store.open(this@App, Source.load(this@App), p::open) }; me = CoroutineScope(SupervisorJob() + Dispatchers.IO).async { val s = store.await(); Account(s, runCatching { Fire.open(this@App) }.getOrNull()) }
        shop = CoroutineScope(SupervisorJob() + Dispatchers.IO).async { Shop(purse.await(), me.await(), PlayTill(this@App), Gate::ask) } }
}

class MainActivity : ComponentActivity() {
    private var store by mutableStateOf<Store?>(null); private var me by mutableStateOf<Account?>(null); private var shop by mutableStateOf<Shop?>(null)
    private fun bars(dark: Boolean? = null) = (if (dark == null) SystemBarStyle.auto(SysColor.TRANSPARENT, SysColor.TRANSPARENT) else SystemBarStyle.auto(SysColor.TRANSPARENT, SysColor.TRANSPARENT) { dark }).let { enableEdgeToEdge(it, it) }
    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen().setKeepOnScreenCondition { store == null }
        bars()
        super.onCreate(savedInstanceState)
        lifecycleScope.launch { val s = (application as App).store.await(); me = (application as App).me.await(); shop = (application as App).shop.await(); store = s; me?.sync(); Bell.set(this@MainActivity, s.s.prefs.bell) }
        setContent {
            val s = store; val prefs by remember(s) { derivedStateOf { s?.s?.prefs ?: Prefs() } }; val night = isSystemInDarkTheme(); val dark = SHADES[prefs.theme]?.dark ?: night
            LaunchedEffect(dark) { bars(dark) }
            Look(prefs, night) { val a = me; val b = shop; if (s != null && a != null && b != null) OfficerOS(s, a, shop = b, first = remember(s) { listOf(if (s.s.t == 0L) Screen.Welcome else Screen.Today) }, packs = { id -> val p = a.pass(); withContext(Dispatchers.IO) { Packs.fresh(this@MainActivity, id, p) } }) }
        }
    }
    override fun onStart() { super.onStart(); me?.sync(true)
        // every time the app is opened: has anything changed? At most once in half an hour
        lifecycleScope.launch { val s = (application as App).store.await(); val a = (application as App).me.await(); withContext(Dispatchers.IO) { Source.fresh(this@MainActivity) }?.let { s.renew(it) }
            val id = s.s.course; if (Packs.kept(this@MainActivity, id) != null) try { val p = a.pass(); withContext(Dispatchers.IO) { Packs.fresh(this@MainActivity, id, p) }?.let { s.add(id, it) } } catch (e: kotlinx.coroutines.CancellationException) { throw e } catch (e: Exception) { } }
        lifecycleScope.launch { (application as App).shop.await().refresh() }
        beat = lifecycleScope.launch { while (true) { delay(4_000); me?.tick() } } }
    private var beat: Job? = null
    override fun onPause() { super.onPause(); me?.sync() }
    override fun onStop() { super.onStop(); beat?.cancel(); me?.sync() }
}

fun android.content.Context.open(url: String) { runCatching { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) } }

@Serializable sealed interface Screen {
    @Serializable data object Today : Screen
    @Serializable data object Classes : Screen
    @Serializable data object Tests : Screen
    @Serializable data object Revise : Screen
    @Serializable data class Lesson(val id: String, val at: Int = -1) : Screen
    @Serializable data class Test(val p: String) : Screen
    @Serializable data class Result(val p: String) : Screen
    @Serializable data object You : Screen
    @Serializable data object Find : Screen
    @Serializable data class Shop(val pick: String = "", val again: Boolean = false) : Screen
    @Serializable data class Read(val id: String) : Screen
    @Serializable data class Notes(val id: String) : Screen
    @Serializable data class SignIn(val phone: Boolean = false) : Screen  // phone: straight to the mobile number
    @Serializable data object Welcome : Screen
    @Serializable data class Cards(val of: String = "") : Screen
    // the bank exams (Practice.kt)
    @Serializable data class Topic(val id: String) : Screen
    @Serializable data object Sitting : Screen
    @Serializable data object SitResult : Screen
}

/** The way through the app. A tab always sits directly on Today, so the back gesture leads home and then out. */
@Stable class Nav(val stack: SnapshotStateList<Screen>) {
    fun go(s: Screen) { if (stack.last() != s) stack.add(s) }
    fun swap(s: Screen) { stack[stack.lastIndex] = s }
    fun back() { if (stack.size > 1) stack.removeAt(stack.lastIndex) }
    fun tab(s: Screen) { stack.add(s); val keep = if (s == Screen.Today) listOf(s) else listOf(Screen.Today, s); while (stack.size > keep.size) stack.removeAt(0); keep.forEachIndexed { i, k -> if (stack[i] != k) stack[i] = k } }
}
private val TABS = listOf(Triple(Screen.Today, "Today", { Ic.home }), Triple(Screen.Classes, "Classes", { Ic.video }), Triple(Screen.Tests, "Tests", { Ic.test }), Triple(Screen.Revise, "Revise", { Ic.cards }))
/** The bank section has three tabs of its own in the same places. */
private val BANKTABS = listOf(Triple(Screen.Today, "Practise", { Ic.test }), Triple(Screen.Classes, "Learn", { Ic.read }), Triple(Screen.Revise, "Mistakes", { Ic.cards }))

@Composable fun OfficerOS(store: Store, me: Account = remember { Account(store, null) }, first: List<Screen> = listOf(Screen.Today), shop: Shop = remember { Shop(Purse(), me, null) }, packs: (suspend (String) -> Pack?)? = null) = CompositionLocalProvider(LocalShop provides shop) {
    val nav = remember2(first); val setup = store.c.setup; SideEffect { words = setup.words }
    if (BuildConfig.VERSION_CODE < setup.least) { UpdateScreen(); return@CompositionLocalProvider }
    // the questions of the subject on the screen: asked for when it is chosen, and again after signing in
    val course = store.s.course; val has = shop.purse.now(); LaunchedEffect(me.who) { shop.refresh() }; val was = remember { arrayOf(has) }; LaunchedEffect(has) { if (was[0] != has) { was[0] = has; store.again() } }
    if (packs != null) LaunchedEffect(course, me.who, has, shop.purse.mine.phone) { try { packs(course)?.let { store.add(course, it) } } catch (e: Said) { if (e.code == 409) shop.elsewhere(); if (course != "bfm") store.why = e.message!! } catch (e: kotlinx.coroutines.CancellationException) { throw e } catch (e: Exception) { } }
    val top = nav.stack.last(); val tabbed = TABS.any { it.first == top }
    val lists = TABS.map { rememberLazyListState() }
    val move = spring<IntOffset>(dampingRatio = 1f, stiffness = 420f); val fade = tween<Float>(160)
    Box(Modifier.fillMaxSize().background(Ground)) {
        NavDisplay(nav.stack, Modifier.fillMaxSize(), onBack = nav::back,
            transitionSpec = { if (tabbed) fadeIn(fade) togetherWith fadeOut(fade) else (slideInHorizontally(move) { it / 4 } + fadeIn(fade)) togetherWith (slideOutHorizontally(move) { -it / 12 } + fadeOut(fade)) },
            popTransitionSpec = { (slideInHorizontally(move) { -it / 12 } + fadeIn(fade)) togetherWith (slideOutHorizontally(move) { it / 4 } + fadeOut(fade)) },
            predictivePopTransitionSpec = { (scaleIn(tween(300), .96f) + fadeIn(tween(300))) togetherWith (slideOutHorizontally(tween(300)) { it / 3 } + scaleOut(tween(300), .9f) + fadeOut(tween(300))) },
            entryProvider = entryProvider {
                entry<Screen.Today> { if (store.c.id == BANK) BankHome(store, me, nav, lists[0]) else TodayScreen(store, me, nav, lists[0]) }
                entry<Screen.Classes> { if (store.c.id == BANK) BankLearn(store, nav, lists[1]) else ClassesScreen(store, nav, lists[1]) }
                entry<Screen.Tests> { if (store.c.id == BANK) LaunchedEffect(Unit) { nav.tab(Screen.Today) } else TestsScreen(store, nav, lists[2]) }
                entry<Screen.Revise> { if (store.c.id == BANK) BankBook(store, nav, lists[3]) else ReviseScreen(store, nav, lists[3]) }
                entry<Screen.Lesson> { LessonScreen(store, me, nav, it) }
                entry<Screen.Test> { TestScreen(store, nav, it.p) }
                entry<Screen.Result> { ResultScreen(store, nav, it.p) }
                entry<Screen.Read> { ReadScreen(store, nav, it.id) }
                entry<Screen.Notes> { NotesScreen(store, me, nav, it.id) }
                entry<Screen.Shop> { ShopScreen(store, me, shop, nav, it) }
                entry<Screen.Find> { FindScreen(store, nav) }
                entry<Screen.You> { YouScreen(store, me, nav) }
                entry<Screen.SignIn> { SignInScreen(store, me, nav, it.phone) }
                entry<Screen.Welcome> { WelcomeScreen(store, me, nav) }
                entry<Screen.Topic> { TopicScreen(store, nav, it.id) }
                entry<Screen.Sitting> { SittingScreen(store, nav) }
                entry<Screen.SitResult> { SitResult(store, nav) }
                entry<Screen.Cards> { CardsScreen(store, nav, it.of) }
            })
        AnimatedVisibility(tabbed, Modifier.align(Alignment.BottomCenter), slideInVertically(move) { it }, slideOutVertically(move) { it }) { TabBar(top, nav, if (store.c.id == BANK) BANKTABS else TABS) }
    }
}
private val wire = listSaver<Nav, String>(save = { n -> n.stack.map { JSON.encodeToString(Screen.serializer(), it) } }, restore = { l -> Nav(l.map { JSON.decodeFromString(Screen.serializer(), it) }.toMutableStateList()) })
@Composable private fun remember2(first: List<Screen>) = rememberSaveable(saver = wire) { Nav(first.toMutableStateList()) }

@Composable private fun TabBar(top: Screen, nav: Nav, tabs: List<Triple<Screen, String, () -> androidx.compose.ui.graphics.vector.ImageVector>>) = Column(Modifier.fillMaxWidth().background(Ground)) {
    Rule()
    Row(Modifier.fillMaxWidth().navigationBarsPadding().height(64.dp).padding(horizontal = 8.dp).selectableGroup2(), Arrangement.Center, Alignment.CenterVertically) {
        tabs.forEach { (s, name, icon) ->
            val on = s == top; val k = animateFloatAsState(if (on) 1f else 0f, spring(dampingRatio = .8f, stiffness = 500f), label = "tab")
            Column(Modifier.weight(1f).widthIn(max = 150.dp).fillMaxHeight().tap(R14, role = Role.Tab, chosen = on) { if (!on) nav.tab(s) }, Arrangement.Center, Alignment.CenterHorizontally) {
                Icon(icon(), null, Modifier.size(25.dp).graphicsLayer { scaleX = 1f + .06f * k.value; scaleY = scaleX }, if (on) Strong else Soft)
                Text(name, style = T.tiny.copy(color = if (on) Strong else Soft, fontWeight = if (on) FontWeight.Medium else FontWeight.Normal))
            }
        }
    }
}
private fun Modifier.selectableGroup2() = semantics { selectableGroup() }

/** A tab page: one smooth list, never wider than a page on a tablet, with room below for the tab bar. */
@Composable fun Page(state: LazyListState, bottom: Dp = 92.dp, top: Boolean = true, content: LazyListScope.() -> Unit) = Box(Modifier.fillMaxSize().background(Ground), Alignment.TopCenter) {
    val under = WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding()
    LazyColumn(Modifier.fillMaxHeight().widthIn(max = 640.dp), state, PaddingValues(bottom = under + bottom), content = content)
    if (top) Spacer(Modifier.align(Alignment.TopCenter).fillMaxWidth().windowInsetsTopHeight(WindowInsets.statusBars).background(Ground))  // what scrolls never runs under the clock
}
