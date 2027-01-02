package com.officeros

import kotlinx.coroutines.launch
import android.annotation.SuppressLint
import android.app.Activity
import android.content.Context
import android.content.pm.ActivityInfo
import android.graphics.Color as SysColor
import android.view.View
import android.view.ViewGroup
import android.webkit.*
import android.widget.FrameLayout
import androidx.activity.compose.BackHandler
import androidx.compose.animation.animateColorAsState
import androidx.compose.foundation.*
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.*
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.*
import androidx.compose.ui.viewinterop.AndroidView
import androidx.core.view.*
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.compose.LifecycleEventEffect

/** YouTube's own player, so every watch counts there. Nothing is asked of YouTube before Play is pressed. It tells the app where it is; that is how the app keeps the student's place. */
@SuppressLint("SetJavaScriptEnabled")
class Tube(ctx: Context, video: String, at: Int, speed: Float, private val onSpeed: (Float) -> Unit, private val onTime: (Float) -> Unit, private val onState: (Int) -> Unit, private val failed: () -> Unit, private val full: (View?) -> Unit) : Player2 {
    override val view: View get() = web
    private val site = "https://${ctx.packageName}"
    val web = WebView(ctx).apply {
        layoutParams = ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
        setBackgroundColor(SysColor.BLACK); isVerticalScrollBarEnabled = false; isHorizontalScrollBarEnabled = false; overScrollMode = View.OVER_SCROLL_NEVER
        settings.apply { javaScriptEnabled = true; domStorageEnabled = true; mediaPlaybackRequiresUserGesture = false; allowFileAccess = false; allowContentAccess = false }
        addJavascriptInterface(object {
            @JavascriptInterface fun time(s: Double) { post { onTime(s.toFloat()) } }
            @JavascriptInterface fun speed(s: Double) { post { onSpeed(s.toFloat()) } }
            @JavascriptInterface fun state(s: Int) { android.util.Log.i("officeros", "player state $s"); post { keepScreenOn = s == 1 || s == 3; onState(s) } }
            @JavascriptInterface fun error(s: Int) { android.util.Log.w("officeros", "YouTube refused the player: $s"); post { failed() } }
        }, "App")
        webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(v: WebView, r: WebResourceRequest): Boolean { if (r.isForMainFrame && r.hasGesture() && r.url.scheme == "https") ctx.open(r.url.toString()); return r.isForMainFrame }
            override fun onReceivedError(v: WebView, r: WebResourceRequest, e: WebResourceError) { android.util.Log.w("officeros", "not loaded: ${r.url} ${e.description}"); if (r.url.toString().endsWith("iframe_api")) failed() }
            override fun onRenderProcessGone(v: WebView, d: RenderProcessGoneDetail): Boolean { failed(); return true }
        }
        webChromeClient = object : WebChromeClient() {
            override fun onShowCustomView(v: View, cb: CustomViewCallback) { leave = cb; full(v) }
            override fun onHideCustomView() { leave = null; full(null) }
        }
        loadDataWithBaseURL(site, page(video, at, speed), "text/html", "utf-8", null)
    }
    private var leave: WebChromeClient.CustomViewCallback? = null
    override fun leaveFull() { leave?.onCustomViewHidden() }
    override fun seek(at: Int) = web.evaluateJavascript("y&&y.seekTo&&(y.seekTo($at,true),y.playVideo())", null)
    override fun speed(v: Float) = web.evaluateJavascript("y&&y.setPlaybackRate&&y.setPlaybackRate($v)", null)
    override fun pause() = web.evaluateJavascript("y&&y.pauseVideo&&y.pauseVideo()", null)
    override fun end() { leaveFull(); (web.parent as? ViewGroup)?.removeView(web); web.destroy() }
    private fun page(v: String, at: Int, speed: Float) = """<!DOCTYPE html><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="strict-origin-when-cross-origin">
<style>html,body{margin:0;height:100%;background:#000;overflow:hidden}iframe,#p{width:100%;height:100%;border:0;display:block}</style><div id="p"></div><script>var y;
function onYouTubeIframeAPIReady(){y=new YT.Player('p',{width:'100%',height:'100%',videoId:'$v',playerVars:{autoplay:1,playsinline:1,rel:0,start:$at,origin:'$site',widget_referrer:'$site'},
events:{onReady:function(e){e.target.setPlaybackRate($speed);e.target.playVideo()},onPlaybackRateChange:function(e){App.speed(e.data)},onStateChange:function(e){App.state(e.data)},onError:function(e){App.error(e.data)}}});
setInterval(function(){if(y&&y.getPlayerState&&y.getPlayerState()==1)App.time(y.getCurrentTime())},250)}</script><script src="https://www.youtube.com/iframe_api"></script>"""
}


@Composable fun LessonScreen(st: Store, me: Account, nav: Nav, to: Screen.Lesson) {
    val k = st.c.klass[to.id]
    if (k == null || !k.out()) { LaunchedEffect(Unit) { nav.back() }; return }
    val ctx = LocalContext.current; val seen = st.seen(k.id); val from = rememberSaveable { if (to.at >= 0) to.at else if (seen.done) 0 else seen.at }
    var tube by remember { mutableStateOf<Player2?>(null) }; val shop = LocalShop.current!!; var bad by remember { mutableStateOf<Said?>(null) }; var big by remember { mutableStateOf<View?>(null) }
    var now by rememberSaveable { mutableIntStateOf(from) }; var more by rememberSaveable { mutableStateOf(false) }
    val saved = remember { intArrayOf(from) }
    val clock = remember { mutableFloatStateOf(from.toFloat()) }; var full by rememberSaveable { mutableStateOf(false) }; var reading by rememberSaveable { mutableStateOf(false) }; var ask by rememberSaveable { mutableStateOf("") }
    val p = st.s.prefs; var words by remember { mutableStateOf<Words?>(null) }; LaunchedEffect(k.cc, me.who, shop.purse.now()) { if (words == null) words = Words.of(ctx, k, me::pass) }
    fun keep() { if (now > 0 && now != saved[0]) { saved[0] = now; st.at(k.id, now) } }
    fun play(at: Int) {
        now = at; clock.floatValue = at.toFloat(); st.did(); tube?.let { it.seek(at); return }; bad = null
        val speed = st.s.prefs.speed; val onSpeed = { v: Float -> if (v in .5f..2f && v != st.s.prefs.speed) st.edit { it.copy(prefs = it.prefs.copy(speed = v)) } }
        val onTime = { s: Float -> clock.floatValue = s; val t = s.toInt(); if (t > 0 && t != now) { now = t; if (kotlin.math.abs(t - saved[0]) >= 5) keep(); if (t > k.len * .95 && !st.seen(k.id).done) st.done(k.id, true) } }
        val onEnd = { keep(); if (!st.seen(k.id).done) st.done(k.id, true) }; val fail = { w: Said -> if (w.code == 409) shop.elsewhere(); bad = w; tube?.end(); tube = null }
        (Offline.play(ctx, k) ?: k.s)?.let { tube = Stream(ctx, it, at, speed, me::pass, onSpeed, onTime, onEnd, fail, if (free(k.id)) null else listOfNotNull(me.who, shop.purse.mine.code.ifEmpty { null }).joinToString("  ").ifEmpty { null }, st.s.prefs.sharp); return }
        tube = Tube(ctx, k.v!!, at, speed, onSpeed, onTime, { s -> if (s == 2) keep(); if (s == 0) onEnd() }, { fail(Said("The video could not start here")) }, { v -> big = v })
    }
    LifecycleEventEffect(Lifecycle.Event.ON_PAUSE) { tube?.pause(); keep() }
    DisposableEffect(Unit) { onDispose { keep(); tube?.end() } }
    Full(big) { tube?.leaveFull() }; val own = tube as? Stream; val wide = full && own != null; Wide(wide) { full = false }
    val w = ctx.activity()?.window; if (k.s != null && !free(k.id) && BuildConfig.GATE.startsWith("https")) DisposableEffect(w) { w?.addFlags(android.view.WindowManager.LayoutParams.FLAG_SECURE); onDispose { w?.clearFlags(android.view.WindowManager.LayoutParams.FLAG_SECURE) } }

    val scope = rememberCoroutineScope(); val lock = bad ?: if (k.s?.startsWith("https") == false && !free(k.id) && !shop.purse.open(st.c.id)) Said("This class is part of the full course.", 402) else null
    val here = remember(now, k) { if (now > 0) k.ch.indexOfLast { it.at <= now } else -1 }
    Column(Modifier.fillMaxSize().background(if (wide) Color.Black else Ground), horizontalAlignment = Alignment.CenterHorizontally) {
        if (!wide) Head(if (st.c.id == BANK) st.c.modules[k.m].orEmpty() else "Module ${k.m}, class ${k.n}", mins(k.len), back = nav::back)
        // the player stays in view while the chapters scroll under it
        BoxWithConstraints(if (wide) Modifier.fillMaxSize() else Modifier.fillMaxWidth(), Alignment.Center) {
            Box((if (wide) Modifier.fillMaxSize() else Modifier.heightIn(max = 420.dp).aspectRatio(16f / 9f, matchHeightConstraintsFirst = maxWidth > 740.dp)).background(Color.Black)) {
                val t = tube
                if (t != null) { AndroidView({ t.view }, Modifier.fillMaxSize()); if (own != null) Controls(own, k, words, p.caps, wide, { on -> st.edit { it.copy(prefs = it.prefs.copy(caps = on)) } }, { full = it }, { ask = "speed" }, { ask = "sharp" }) }
                else Column(Modifier.fillMaxSize().background(Panel).padding(horizontal = 24.dp), Arrangement.spacedBy(18.dp, Alignment.CenterVertically), Alignment.CenterHorizontally) {
                    Text(lock?.message ?: k.h.capital(), style = T.h1, textAlign = TextAlign.Center)
                    if (lock != null && (lock.code == 402 || lock.code == 409)) { if (lock.code == 409 || shop.sold(st.c.id)) Row(Modifier.tap(Pill, Strong) { if (lock.code == 402) nav.go(Screen.Shop(st.c.id)) else scope.launch { bad = try { shop.here(); null } catch (e: Said) { e } } }.heightIn(min = 52.dp).padding(horizontal = 24.dp), verticalAlignment = Alignment.CenterVertically) { Text(if (lock.code == 402) "Open ${st.c.short}" else "Use this phone instead", style = T.row.copy(color = Ground)) } }
                    else Row(Modifier.tap(Pill, Strong) { if (bad != null && k.s == null) ctx.open("https://youtu.be/${k.v}?t=$now") else if (bad != null && me.who == null && me.ready) nav.go(Screen.SignIn()) else play(if (bad != null && now > 0) now else from) }.heightIn(min = 52.dp).padding(start = 18.dp, end = 24.dp), Arrangement.spacedBy(10.dp), Alignment.CenterVertically) {
                        Icon(Ic.play, null, Modifier.size(26.dp), Ground); Text(if (bad != null && k.s == null) "Open it on YouTube" else if (bad != null) (if (me.who == null && me.ready) "Sign in" else "Try again") else if (from > 20) "Play from ${mmss(from)}" else "Play the class", style = T.row.copy(color = Ground))
                    }
                }
            }
        }
        if (!wide && lock == null) {
            val w = words; if (w != null && p.caps && tube != null) Strip(w, clock)
            Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(12.dp, 10.dp), Arrangement.spacedBy(7.dp, Alignment.CenterHorizontally)) {
                if (w != null) { Chip("", Ic.cc, p.caps, "Captions") { st.edit { it.copy(prefs = it.prefs.copy(caps = !p.caps)) } }; Chip("Read", Ic.read, reading, "Read along") { reading = !reading } }
                Chip(rate(p.speed), label = "Speed ${rate(p.speed)}") { ask = "speed" }
                if (Offline.what(k) != null) { val at = Offline.going[k.id]; val has = k.id in Offline.kept; val newer = has && k.r != null && Offline.marks[k.id].let { it != null && it != k.r }
                    Chip(if (at == null && newer) "New version" else if (has) "Saved" else if (at != null) "${(at * 100).toInt()}%" else "Save", if (has && !newer) Ic.tick else Ic.keep, label = if (newer) "A newer version of this class is ready. Touch to save it" else if (has) "Saved on this phone" else if (at != null) "Saving, ${(at * 100).toInt()} percent. Touch to stop" else "Save to watch offline") { if (newer) { tube?.end(); tube = null; Offline.again(ctx, k, if (p.sharp > 0) p.sharp else 720, me::pass) } else if (has) ask = "kept" else if (at != null) Offline.stop(ctx, k.id) else Offline.start(ctx, k, if (p.sharp > 0) p.sharp else 720, me::pass) } }
                if (k.s != null && (k.id !in Offline.kept || own != null && !own.local)) Chip(if (p.sharp > 0) "${p.sharp}p" else "Auto", label = "Video quality") { ask = "sharp" }
            }
        }
        if (!wide) Offline.why[k.id]?.let { Text(it, Modifier.padding(18.dp, 0.dp, 18.dp, 8.dp), style = T.small.copy(color = Bad), textAlign = TextAlign.Center) }
        when (ask) {
            "wrong" -> Report("class ${st.c.id}/${k.id.substringAfter('.')} at ${mmss(now)}", listOf("A fact or figure is wrong", "Old rule or figure", "Hard to understand", "Picture, sound or captions", "Something else")) { ask = "" }
            "kept" -> Sheet("Saved on this phone", { ask = "" }) { Text("This class plays without internet. It takes ${mb(Offline.kept[k.id] ?: 0)}."); Quiet("Remove it from this phone", Modifier.align(Alignment.CenterHorizontally).padding(top = 12.dp)) { ask = ""; if (own?.local == true) { tube?.end(); tube = null }; Offline.drop(ctx, k.id) } }
            "speed" -> SpeedSheet(p.speed, k.len, k.s != null || own != null, { ask = "" }) { v -> if (tube != null) tube!!.speed(v) else st.edit { it.copy(prefs = it.prefs.copy(speed = v)) } }
            "sharp" -> SharpSheet(p.sharp, own?.tall ?: 0, { ask = "" }) { h -> st.edit { it.copy(prefs = it.prefs.copy(sharp = h)) }; own?.sharp(h) }
        }
        if (!wide && reading && words != null) ReadAlong(words!!, k, clock, Modifier.weight(1f).widthIn(max = 640.dp), ::play)
        else if (!wide) LazyColumn(Modifier.weight(1f).widthIn(max = 640.dp), contentPadding = PaddingValues(18.dp, 8.dp, 18.dp, 28.dp + WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding())) {
            item {
                Text(k.t, Modifier.semantics { heading() }, style = T.h1)
                val cards = st.c.deck[k.id].orEmpty().size
                Row(Modifier.padding(top = 16.dp), Arrangement.spacedBy(10.dp)) {
                    val tint by animateColorAsState(if (seen.done) Good else Strong, label = "done")
                    Row(Modifier.weight(1f).tap(fill = Panel, role = Role.Checkbox, chosen = seen.done) { st.done(k.id, !seen.done) }.heightIn(min = 52.dp).padding(8.dp), Arrangement.spacedBy(8.dp, Alignment.CenterHorizontally), Alignment.CenterVertically) { Icon(Ic.tick, null, Modifier.size(22.dp), tint); Text(if (seen.done) "Finished" else "Mark finished", style = T.bodyM.copy(color = tint)) }
                    if (cards > 0) Row(Modifier.weight(1f).tap(fill = Panel) { tube?.pause(); nav.go(Screen.Cards(k.id)) }.heightIn(min = 52.dp).padding(8.dp), Arrangement.spacedBy(8.dp, Alignment.CenterHorizontally), Alignment.CenterVertically) { Icon(Ic.cards, null, Modifier.size(22.dp), Strong); Text(plural(cards, "card"), style = T.bodyM) }
                }
                if (seen.done && cards > 0) Text("The cards of this class are now in Revise.", Modifier.padding(top = 10.dp), style = T.small.copy(color = Good))
                st.ids("quiz.${k.id}").size.let { n -> if (n > 0) { val p = "quiz.${k.id}"; val l = st.last(p); val open = st.run(p)?.waiting == true
                    Box(Modifier.padding(top = 10.dp)) { Note(if (open) "Your class quiz is waiting" else "Test yourself: $n quick questions", if (open) "${st.run(p)!!.answered} of $n answered" else if (l != null) "Last time: $l of $n" else "Explained one by one, about ${mins(n * 60)}") { tube?.pause(); if (!open) st.start(p); nav.go(Screen.Test(p)) } } } }
                st.c.setup.pages.filter { it.c == k.id }.forEach { p -> Box(Modifier.padding(top = 10.dp)) { Note(p.title, p.sub.ifEmpty { "Notes of this class" }) { tube?.pause(); nav.go(Screen.Read(p.id)) } } }
                if (k.pdf != null) Box(Modifier.padding(top = 10.dp)) { Note("Notes of this class", "${plural(k.pp, "page")} to read, save or print") { tube?.pause(); nav.go(Screen.Notes(k.id)) } }
                if (k.ch.isNotEmpty()) Text("Chapters", Modifier.padding(top = 28.dp, bottom = 4.dp), style = T.h2)
            }
            itemsIndexed(k.ch, { i, _ -> i }) { i, c ->
                Column {
                    Row(Modifier.fillMaxWidth().tap(R12) { play(c.at) }.padding(2.dp, 13.dp), Arrangement.spacedBy(14.dp)) {
                        Text(mmss(c.at), Modifier.width(52.dp), style = T.body.copy(color = if (i == here) Accent else Soft, fontFeatureSettings = "tnum")); Text(c.t, style = if (i == here) T.bodyM.copy(color = Accent) else T.body)
                    }
                    Rule()
                }
            }
            item {
                Row(Modifier.fillMaxWidth().padding(top = 10.dp).tap(R12) { more = !more }.padding(2.dp, 14.dp), Arrangement.SpaceBetween, Alignment.CenterVertically) { Text("What this class covers", style = T.row); Icon(if (more) Ic.tick else Ic.go, null, Modifier.size(20.dp), Soft) }
                if (more) Column(Modifier.padding(bottom = 12.dp), Arrangement.spacedBy(8.dp)) { k.pts.forEach { Row { Text("•", Modifier.width(20.dp), style = T.body.copy(color = Accent)); Text(it) } } }
                val open = st.c.classes.filter { it.out() }; val nx = open.getOrNull(open.indexOf(k) + 1)
                if (nx != null) Column(Modifier.fillMaxWidth().padding(top = 12.dp).tap(fill = Panel) { nav.swap(Screen.Lesson(nx.id)) }.padding(18.dp, 16.dp)) { Text("Next class", style = T.small); Text(nx.t, style = T.bodyM) }
                Quiet("Report a mistake", Modifier.padding(top = 10.dp)) { tube?.pause(); ask = "wrong" }
                if (k.v != null) Quiet("Watch or comment on YouTube", Modifier.padding(top = 10.dp)) { tube?.pause(); ctx.open("https://youtu.be/${k.v}?t=$now") }
            }
        }
    }
}

/** The whole screen for the video, lying down; back or YouTube's own button returns. */
@Composable private fun Full(v: View?, leave: () -> Unit) {
    val act = LocalContext.current.activity()
    BackHandler(v != null, leave)
    DisposableEffect(v) {
        if (v == null || act == null) return@DisposableEffect onDispose { }
        val root = act.window.decorView as FrameLayout; val bars = WindowCompat.getInsetsController(act.window, root); val was = act.requestedOrientation
        root.addView(v, FrameLayout.LayoutParams(-1, -1)); v.setBackgroundColor(SysColor.BLACK)
        bars.systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE; bars.hide(WindowInsetsCompat.Type.systemBars()); act.requestedOrientation = ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
        onDispose { root.removeView(v); bars.show(WindowInsetsCompat.Type.systemBars()); act.requestedOrientation = was }
    }
}

/** The same for our own player: the picture stays where it is and the page around it goes, so nothing stops or blinks. */
@Composable private fun Wide(on: Boolean, leave: () -> Unit) {
    val act = LocalContext.current.activity()
    BackHandler(on, leave)
    DisposableEffect(on) {
        if (!on || act == null) return@DisposableEffect onDispose { }
        val bars = WindowCompat.getInsetsController(act.window, act.window.decorView); val was = act.requestedOrientation
        bars.systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE; bars.hide(WindowInsetsCompat.Type.systemBars()); act.requestedOrientation = ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
        onDispose { bars.show(WindowInsetsCompat.Type.systemBars()); act.requestedOrientation = was }
    }
}

/** From a question to the second of the class that teaches it. */
@Composable fun Watch(st: Store, nav: Nav, q: Question) {
    val k = st.c.klass[q.c] ?: return; if (!k.out() || q.at == null) return
    Row(Modifier.padding(top = 14.dp).fillMaxWidth().tap(fill = Panel) { nav.go(Screen.Lesson(k.id, q.at)) }.padding(14.dp, 12.dp), Arrangement.spacedBy(12.dp), Alignment.CenterVertically) {
        Icon(Ic.play, null, Modifier.size(24.dp), Accent); Column { Text("Watch this moment", style = T.bodyB); Text("${k.t}, from ${mmss(q.at)}", style = T.tiny) }
    }
}
