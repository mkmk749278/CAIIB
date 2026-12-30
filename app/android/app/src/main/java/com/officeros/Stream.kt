package com.officeros

import android.content.Context
import android.os.Handler
import android.os.Looper
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.FrameLayout
import androidx.annotation.OptIn
import androidx.media3.common.*
import androidx.media3.common.util.UnstableApi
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
interface Player2 { val view: View; fun seek(at: Int); fun pause(); fun leaveFull(); fun end() }

/** Where a class of ours is kept. "abm/A01" is asked for at the gate (app/stream/worker.js) with the student's pass; a whole https address is open to all. */
object Gate {
    suspend fun link(what: String, pass: suspend () -> String?): String {
        if (what.startsWith("https://")) return what
        val p = pass(); return withContext(Dispatchers.IO) {
            val h = URL("${BuildConfig.GATE}/play/$what").openConnection() as HttpURLConnection
            try {
                h.connectTimeout = 10_000; h.readTimeout = 15_000; if (p != null) h.setRequestProperty("Authorization", "Bearer $p")
                when (h.responseCode) { 200 -> JSON.parseToJsonElement(h.inputStream.bufferedReader().use { it.readText() }).jsonObject.getValue("url").jsonPrimitive.content; 401 -> throw Said("Sign in to watch this class."); 402 -> throw Said("This class is part of the full course."); else -> throw Said("The class could not start. Try again in a minute.") }
            } catch (e: java.io.IOException) { throw Said("No internet. Check it and try again.") } finally { h.disconnect() }
        }
    }
}

/** Our own player: the picture follows the strength of the connection, and a link that runs out in the middle is renewed without a word. */
@OptIn(UnstableApi::class)
class Stream(ctx: Context, private val what: String, at: Int, speed: Float, private val pass: suspend () -> String?, private val onSpeed: (Float) -> Unit, private val onTime: (Int) -> Unit, private val onEnd: () -> Unit, private val failed: (String) -> Unit, private val full: (View?) -> Unit) : Player2 {
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main); private var renewed = 0L; private var big = false; private var ended = false
    private val player = ExoPlayer.Builder(ctx).setSeekBackIncrementMs(10_000).setSeekForwardIncrementMs(10_000).setHandleAudioBecomingNoisy(true)
        .setAudioAttributes(AudioAttributes.Builder().setUsage(C.USAGE_MEDIA).setContentType(C.AUDIO_CONTENT_TYPE_SPEECH).build(), true).build()
    private val home = FrameLayout(ctx).apply { layoutParams = ViewGroup.LayoutParams(-1, -1); setBackgroundColor(android.graphics.Color.BLACK) }
    private val screen = (LayoutInflater.from(ctx).inflate(R.layout.player, home, false) as PlayerView).also { v ->
        v.player = player; v.setShowNextButton(false); v.setShowPreviousButton(false); v.setShowSubtitleButton(false); v.controllerShowTimeoutMs = 2500; v.keepScreenOn = false
        v.setFullscreenButtonClickListener { on -> if (on) grow() else leaveFull() }; home.addView(v)
    }
    override val view: View get() = home
    private val tick = object : Runnable { override fun run() { if (ended) return; if (player.isPlaying) onTime((player.currentPosition / 1000).toInt()); screen.postDelayed(this, 1000) } }
    private suspend fun load(from: Long) { player.setMediaSource(HlsMediaSource.Factory(DefaultHttpDataSource.Factory().setConnectTimeoutMs(10_000).setReadTimeoutMs(15_000)).setAllowChunklessPreparation(true).createMediaSource(MediaItem.fromUri(Gate.link(what, pass))), from); player.prepare() }
    init {
        player.setPlaybackSpeed(speed)
        player.addListener(object : Player.Listener {
            override fun onIsPlayingChanged(on: Boolean) { screen.keepScreenOn = on; android.util.Log.i("officeros", "stream playing $on at ${player.currentPosition}") }
            override fun onPlaybackStateChanged(s: Int) { if (s == Player.STATE_ENDED) onEnd() }
            override fun onPlaybackParametersChanged(p: PlaybackParameters) = onSpeed(p.speed)
            override fun onPlayerError(e: PlaybackException) {
                android.util.Log.w("officeros", "stream: ${e.errorCodeName}"); val was = player.currentPosition; val now = System.currentTimeMillis()
                if ((e.cause as? HttpDataSource.InvalidResponseCodeException)?.responseCode == 403 && now - renewed > 60_000) { renewed = now; begin(was) }
                else failed(if (e.errorCode in 2000..2002) "No internet. Check it and try again." else "The class could not start. Try again in a minute.")
            }
        })
        begin(at * 1000L); player.playWhenReady = true; screen.postDelayed(tick, 1000)
    }
    private fun begin(from: Long) { scope.launch { try { load(from) } catch (e: Said) { failed(e.message!!) } } }
    private fun grow() { big = true; home.removeView(screen); full(screen) }
    override fun leaveFull() { if (!big) return; big = false; full(null); Handler(Looper.getMainLooper()).post { (screen.parent as? ViewGroup)?.removeView(screen); if (!ended) home.addView(screen) }; screen.setFullscreenButtonState(false) }
    override fun seek(at: Int) { player.seekTo(at * 1000L); player.play() }
    override fun pause() = player.pause()
    override fun end() { ended = true; if (big) { big = false; full(null) }; scope.cancel(); screen.player = null; player.release(); (home.parent as? ViewGroup)?.removeView(home) }
}
