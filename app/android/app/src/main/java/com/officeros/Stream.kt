package com.officeros

import android.content.Context
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.FrameLayout
import androidx.annotation.OptIn
import androidx.compose.runtime.*
import androidx.media3.common.*
import androidx.media3.common.util.UnstableApi
import androidx.media3.datasource.DefaultDataSource
import androidx.media3.datasource.DefaultHttpDataSource
import androidx.media3.datasource.HttpDataSource
import androidx.media3.exoplayer.ExoPlayer
import androidx.media3.exoplayer.hls.HlsMediaSource
import androidx.media3.ui.PlayerView
import kotlinx.coroutines.*
import kotlinx.serialization.json.*
import java.net.HttpURLConnection
import java.net.URL

/** Whatever plays a class: YouTube's player for the free ones, our own for the paid ones. The lesson page knows only this. */
interface Player2 { val view: View; fun seek(at: Int); fun pause(); fun speed(v: Float); fun leaveFull(); fun end() }

/** Where a class of ours is kept. "abm/A01" is asked for at the gate (app/stream/worker.js) with the student's pass; a whole https address is open to all. A path on this phone is a class kept for offline (Offline.kt). */
object Gate {
    /** A number made up on this phone, so that paid subjects are open on one phone at a time. It is not read from the phone and never copied to another one. */
    var phone = ""; private set
    fun start(c: Context) { val f = java.io.File(c.noBackupFilesDir, "phone"); phone = runCatching { f.readText() }.getOrNull()?.takeIf { it.length == 32 } ?: java.util.UUID.randomUUID().toString().replace("-", "").also { runCatching { f.writeText(it) } } }
    /** One question to our own server about what the student has (app/stream/worker.js). */
    suspend fun ask(how: String, path: String, pass: String?, body: String?): Pair<Int, String> = withContext(Dispatchers.IO) {
        val h = URL(BuildConfig.GATE + path).openConnection() as HttpURLConnection
        try {
            h.connectTimeout = 10_000; h.readTimeout = 20_000; h.requestMethod = how; h.setRequestProperty("x-phone", phone); if (pass != null) h.setRequestProperty("Authorization", "Bearer $pass")
            if (body != null) { h.doOutput = true; h.setRequestProperty("Content-Type", "application/json"); h.outputStream.use { it.write(body.toByteArray()) } }
            val n = h.responseCode; n to ((if (n < 400) h.inputStream else h.errorStream)?.bufferedReader()?.use { it.readText() } ?: "")
        } finally { h.disconnect() }
    }
    suspend fun link(what: String, pass: suspend () -> String?): String {
        if (what.startsWith("https://")) return what
        val p = pass(); return withContext(Dispatchers.IO) {
            val h = URL("${BuildConfig.GATE}/play/$what").openConnection() as HttpURLConnection
            try {
                h.connectTimeout = 10_000; h.readTimeout = 15_000; h.setRequestProperty("x-phone", phone); if (p != null) h.setRequestProperty("Authorization", "Bearer $p")
                when (h.responseCode) { 200 -> JSON.parseToJsonElement(h.inputStream.bufferedReader().use { it.readText() }).jsonObject.getValue("url").jsonPrimitive.content; 401 -> throw Said("Sign in to watch this class.", 401); 402 -> throw Said("This class is part of the full course.", 402); 409 -> throw Said("Your subjects are open on another phone.", 409); else -> throw Said("The class could not start. Try again in a minute.") }
            } catch (e: java.io.IOException) { throw Said("No internet. Check it and try again.") } finally { h.disconnect() }
        }
    }
}

/** Our own player: the picture follows the strength of the connection, and a link that runs out in the middle is renewed without a word. */
@OptIn(UnstableApi::class)
class Stream(ctx: Context, private val what: String, at: Int, speed: Float, private val pass: suspend () -> String?, private val onSpeed: (Float) -> Unit, private val onTime: (Float) -> Unit, private val onEnd: () -> Unit, private val failed: (Said) -> Unit, private val who: String?, sharp: Int = 0) : Player2 {
    val local = what.startsWith("/")
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main); private var renewed = 0L; private var ended = false
    /** What the controls draw (Player.kt). Milliseconds. [tall]: the height of the picture now. */
    var playing by mutableStateOf(false); private set; var busy by mutableStateOf(true); private set; var at by mutableLongStateOf(at * 1000L); private set; var ahead by mutableLongStateOf(0); private set; var len by mutableLongStateOf(0); private set; var rate by mutableFloatStateOf(speed); private set; var tall by mutableIntStateOf(0); private set; private var held = false
    private val player = ExoPlayer.Builder(ctx).setSeekBackIncrementMs(10_000).setSeekForwardIncrementMs(10_000).setHandleAudioBecomingNoisy(true)
        .setAudioAttributes(AudioAttributes.Builder().setUsage(C.USAGE_MEDIA).setContentType(C.AUDIO_CONTENT_TYPE_SPEECH).build(), true).build()
    private val home = FrameLayout(ctx).apply { layoutParams = ViewGroup.LayoutParams(-1, -1); setBackgroundColor(android.graphics.Color.BLACK) }
    private val screen = (LayoutInflater.from(ctx).inflate(R.layout.player, home, false) as PlayerView).also { v ->
        v.player = player; v.useController = false; v.subtitleView?.visibility = View.GONE; v.keepScreenOn = false; home.addView(v)
    }
    override val view: View get() = home
    private fun look() { at = player.currentPosition; ahead = player.bufferedPosition; player.duration.let { if (it > 0) len = it }; onTime(at / 1000f) }
    private val tick = object : Runnable { override fun run() { if (ended) return; if (player.isPlaying) look() else ahead = player.bufferedPosition; screen.postDelayed(this, 200) } }
    private suspend fun load(from: Long) { if (what.startsWith("/")) { player.setMediaSource(HlsMediaSource.Factory(DefaultDataSource.Factory(home.context)).createMediaSource(MediaItem.fromUri(android.net.Uri.fromFile(java.io.File(what)))), from); player.prepare(); return }
        player.setMediaSource(HlsMediaSource.Factory(DefaultHttpDataSource.Factory().setDefaultRequestProperties(mapOf("x-phone" to Gate.phone)).setConnectTimeoutMs(10_000).setReadTimeoutMs(15_000)).setAllowChunklessPreparation(true).createMediaSource(MediaItem.fromUri(Gate.link(what, pass))), from); player.prepare() }
    init {
        player.setPlaybackSpeed(speed); sharp(sharp)
        player.addListener(object : Player.Listener {
            override fun onIsPlayingChanged(on: Boolean) { playing = on; screen.keepScreenOn = on; android.util.Log.i("officeros", "stream playing $on at ${player.currentPosition}") }
            override fun onPlaybackStateChanged(s: Int) { busy = s == Player.STATE_BUFFERING; if (s == Player.STATE_READY) look(); if (s == Player.STATE_ENDED) onEnd() }
            override fun onPlaybackParametersChanged(p: PlaybackParameters) { if (!held) { rate = p.speed; onSpeed(p.speed) } }
            override fun onVideoSizeChanged(s: VideoSize) { if (s.height > 0) { tall = s.height; android.util.Log.i("officeros", "stream picture ${s.height}p") } }
            override fun onPlayerError(e: PlaybackException) {
                android.util.Log.w("officeros", "stream: ${e.errorCodeName}"); val was = player.currentPosition; val now = System.currentTimeMillis()
                if ((e.cause as? HttpDataSource.InvalidResponseCodeException)?.responseCode == 403 && now - renewed > 60_000) { renewed = now; begin(was) }
                else failed(Said(if (e.errorCode in 2000..2002) "No internet. Check it and try again." else "The class could not start. Try again in a minute."))
            }
        })
        if (who != null) stamp(who)
        begin(at * 1000L); player.playWhenReady = true; screen.postDelayed(tick, 200)
    }
    private fun begin(from: Long) { scope.launch { try { load(from) } catch (e: Said) { failed(e) } catch (e: java.io.IOException) { failed(Said("No internet. Check it and try again.")) } } }
    /** Whose class this is, faint on the picture and in a new place every 25 seconds: a filmed copy shows where it came from. */
    private fun stamp(who: String) {
        val t = android.widget.TextView(screen.context).apply { text = who; textSize = 12f; setTextColor(0x59FFFFFF); setShadowLayer(2f, 0f, 0f, 0x59000000); importantForAccessibility = View.IMPORTANT_FOR_ACCESSIBILITY_NO; isClickable = false }
        screen.addView(t, FrameLayout.LayoutParams(-2, -2)); var n = 0
        t.post(object : Runnable { override fun run() { if (ended) return; val (x, y) = PLACES[n++ % PLACES.size]; t.translationX = (screen.width - t.width) * x; t.translationY = (screen.height - t.height) * y; t.postDelayed(this, 25_000) } })
    }
    override fun leaveFull() {}
    override fun seek(at: Int) = seek(at, true)
    /** [play]: go on even if it was paused; the line of the class only moves the picture. */
    fun seek(at: Int, play: Boolean) { player.seekTo(at * 1000L); look(); if (play) player.play() }
    fun skip(s: Int) { player.seekTo((player.currentPosition + s * 1000L).coerceIn(0, maxOf(0, player.duration - 500))); look() }
    fun toggle() { if (player.playbackState == Player.STATE_ENDED) player.seekTo(0); if (player.isPlaying || player.playWhenReady && player.playbackState == Player.STATE_BUFFERING) player.pause() else player.play() }
    override fun speed(v: Float) = player.setPlaybackSpeed(v)
    /** Twice as fast while a finger is held on the picture; the chosen speed stays what it was. */
    fun hurry(on: Boolean) { if (on) { held = true; player.setPlaybackSpeed(2f) } else { player.setPlaybackSpeed(rate); screen.post { held = false } } }
    /** One height only, or 0: whatever the connection carries. */
    fun sharp(h: Int) { player.trackSelectionParameters = player.trackSelectionParameters.buildUpon().run { if (h == 0) clearVideoSizeConstraints().setMinVideoSize(0, 0) else setMaxVideoSize(Int.MAX_VALUE, h).setMinVideoSize(0, h) }.build() }
    override fun pause() = player.pause()
    override fun end() { ended = true; scope.cancel(); screen.player = null; player.release(); (home.parent as? ViewGroup)?.removeView(home) }
}
private val PLACES = listOf(.08f to .12f, .88f to .55f, .45f to .8f, .9f to .1f, .1f to .6f, .55f to .3f)
