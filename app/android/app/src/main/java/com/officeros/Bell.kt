package com.officeros

import android.app.*
import android.content.*
import android.content.pm.PackageManager
import android.os.Build
import kotlinx.coroutines.*
import java.time.*

/** One quiet reminder a day, at the student's own time, and none on a day they have already studied. It says what is waiting, never "come back". */
class Bell : BroadcastReceiver() {
    override fun onReceive(ctx: Context, i: Intent) {
        val app = ctx.applicationContext as? App ?: return; val hold = goAsync()
        CoroutineScope(Dispatchers.Default).launch {
            try { val st = app.store.await(); set(ctx, st.s.prefs.bell); if (i.action == RING) text(st)?.let { show(ctx, it) } } finally { hold.finish() }
        }
    }
    companion object {
        private const val RING = "com.officeros.RING"
        private fun intent(ctx: Context) = PendingIntent.getBroadcast(ctx, 1, Intent(ctx, Bell::class.java).setAction(RING), PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        /** minute = minutes after midnight, or null for none. */
        fun set(ctx: Context, minute: Int?) {
            val m = ctx.getSystemService(AlarmManager::class.java); if (minute == null) { m.cancel(intent(ctx)); return }
            val now = ZonedDateTime.now(); var at = now.toLocalDate().atTime(minute / 60, minute % 60).atZone(now.zone); if (!at.isAfter(now)) at = at.plusDays(1)
            m.setWindow(AlarmManager.RTC_WAKEUP, at.toInstant().toEpochMilli(), 10 * 60_000L, intent(ctx))
        }
        fun allowed(ctx: Context) = ctx.getSystemService(NotificationManager::class.java).areNotificationsEnabled() && (Build.VERSION.SDK_INT < 33 || ctx.checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED)
        fun text(st: Store): Pair<String, String>? {
            if (st.s.days.lastOrNull() == today()) return null
            if (st.c.id == BANK) return "Your ten for today" to "Six minutes, then you know what to look at."
            val due = st.due().size; val k = st.going() ?: st.next()
            return if (due > 0) "${plural(due, "card")} to revise" to "About ${mins(maxOf(60, minOf(due, Store.SESSION) * 20))}." else k?.let { (if (st.going() != null) "${mins(it.len - st.seen(it.id).at)} left in your class" else "Your next class, ${mins(it.len)}") to it.t }
        }
        private fun show(ctx: Context, t: Pair<String, String>) {
            if (!allowed(ctx)) return
            val m = ctx.getSystemService(NotificationManager::class.java); m.createNotificationChannel(NotificationChannel("study", "Study reminder", NotificationManager.IMPORTANCE_DEFAULT))
            m.notify(1, Notification.Builder(ctx, "study").setSmallIcon(R.drawable.ic_mono).setContentTitle(t.first).setContentText(t.second).setAutoCancel(true)
                .setContentIntent(PendingIntent.getActivity(ctx, 2, Intent(ctx, MainActivity::class.java), PendingIntent.FLAG_IMMUTABLE)).build())
        }
    }
}
