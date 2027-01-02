package com.officeros

import android.app.Activity
import android.content.Context
import android.content.MutableContextWrapper
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.credentials.ClearCredentialStateRequest
import androidx.credentials.CredentialManager
import androidx.credentials.CustomCredential
import androidx.credentials.GetCredentialRequest
import androidx.credentials.exceptions.GetCredentialCancellationException
import androidx.credentials.exceptions.GetCredentialException
import androidx.credentials.exceptions.GetCredentialProviderConfigurationException
import androidx.credentials.exceptions.NoCredentialException
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential
import com.google.firebase.FirebaseApp
import com.google.firebase.FirebaseException
import com.google.firebase.FirebaseNetworkException
import com.google.firebase.FirebaseOptions
import com.google.firebase.FirebaseTooManyRequestsException
import com.google.firebase.auth.*
import kotlinx.coroutines.*
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.serialization.json.*
import java.net.HttpURLConnection
import java.net.URL
import java.net.URLEncoder
import java.util.concurrent.TimeUnit
import kotlin.coroutines.resume
import kotlin.coroutines.resumeWithException

/** Who opens the door: Firebase in the app, a stand-in in the tests. Every failure comes back as a [Said] with words for the student. */
interface Door {
    /** The Google address or the mobile number of the student who is in; null when nobody is. */
    val who: String?
    /** Firebase's own name for the account; never shown. */
    val uid: String?
    /** Can this build ask Google at all? */
    val asksGoogle: Boolean
    /** Is Google one of this account's ways in? */
    val google: Boolean
    /** Signs in with Google, or, for someone already in by phone code, adds Google to that same account. Gives back the first name Google knows. */
    suspend fun google(from: Activity): String?
    /** Sends the code. True: Android read the message itself and the student is already in. */
    suspend fun send(phone: String, from: Activity?, again: Boolean): Boolean
    suspend fun check(code: String)
    /** Proof of who the student is, for the gate to the paid classes. */
    suspend fun pass(): String?
    suspend fun out()
    suspend fun delete()
    suspend fun load(): Pair<String, String?>?
    /** Gives back the stamp of what was written. */
    suspend fun save(state: String, stamp: String?): String?
}
/** [code]: the gate's answer, where a button depends on it: 401 sign in, 402 not bought, 409 open on another phone. */
class Said(message: String, val code: Int = 0) : Exception(message)
/** Another phone wrote in between: read again. */
class Moved : Exception()

/** The student's account. Signing in is never needed to learn; it only carries the progress to another phone. */
class Account(private val st: Store, private val door: Door?, private val scope: CoroutineScope = CoroutineScope(SupervisorJob() + Dispatchers.Main)) {
    val ready get() = door != null
    var who by mutableStateOf(door?.who); private set
    val uid get() = door?.uid
    val asksGoogle get() = door?.asksGoogle == true
    var google by mutableStateOf(door?.google == true); private set
    var busy by mutableStateOf(false); private set
    private var last by mutableStateOf<Boolean?>(null)   // the last sync: done, failed, or none yet
    private val one = Mutex(); private var sent by mutableStateOf<Saved?>(null); private var stamp: String? = null
    /** True only when everything on this phone, up to this moment, is in the account; null while it is on its way. */
    val kept get() = if (last == true && sent != st.s) null else last

    suspend fun send(n: String, from: Activity?, again: Boolean) = work { val inside = door!!.send(n, from, again); if (inside) entered(); inside }
    suspend fun check(code: String) = work { door!!.check(code); entered() }
    /** Google, the main way in. Someone who came by phone code and adds Google stays in the same account, with everything in it. */
    suspend fun google(from: Activity) = work { val new = who == null; val name = door!!.google(from); if (new) entered(name) else { who = door.who; google = door.google } }
    /** The account's progress comes first, then the screen may close. It runs in [scope]: a closing screen stops its own work, and once stopped this download with it. A slow network holds the student for 12 seconds at most; the rest goes on behind. */
    private suspend fun entered(name: String? = null) { scope.launch {
        val m = async { runCatching { meet() }.isSuccess }; val met = withTimeoutOrNull(12_000) { m.await() } == true
        if (met && !name.isNullOrBlank() && st.s.prefs.name.isEmpty()) st.edit { it.copy(prefs = it.prefs.copy(name = name.trim().take(24))) }  // the name in the account goes before Google's
        google = door!!.google; who = door.who
    }.join() }

    /** Reads what the account holds, joins it with this phone, and writes the result back. [read] false: when nobody else has written, one short call is enough. */
    private suspend fun meet(read: Boolean = true) = one.withLock {
        val d = door ?: return@withLock
        try {
            if (!read && stamp != null) { val now = st.s; if (now == sent) return@withLock; try { stamp = d.save(JSON.encodeToString(now), stamp); sent = now; last = true; return@withLock } catch (e: Moved) { } }
            for (k in 0..3) {
                val old = d.load(); val far = old?.first?.let { JSON.decodeFromString<Saved>(it) }
                if (far != null) st.edit(false) { join(it, far) }
                val now = st.s
                if (far == now) { sent = now; stamp = old?.second; break }
                try { stamp = d.save(JSON.encodeToString(now), old?.second); sent = now; break } catch (e: Moved) { if (k == 3) throw e }
            }
            last = true
        } catch (e: Throwable) { if (e !is CancellationException) last = false; throw e }
    }
    suspend fun pass() = runCatching { door?.pass() }.getOrNull()
    /** [read]: also look whether another phone has written (on opening the app). */
    fun sync(read: Boolean = false) { if (who != null && (read || sent != st.s)) scope.launch { runCatching { meet(read) } } }

    private var seen: Saved? = null; private var at = 0L
    /** What a student would be sad to lose goes out as soon as it has settled: a class or a test finished, a setting, a fresh start. */
    private fun big(s: Saved?) = s?.let { listOf(it.born, it.prefs, it.lasts, it.seen.count { v -> v.value.done }, it.runs.filterValues { r -> r.done }.keys) }
    /** Called every four seconds while the app is open. Everything is on the phone at once; the small steps (a playing class, one answer, a running clock) go to the account once a minute, and always on leaving the app (App.onPause). */
    fun tick(now: Long = System.currentTimeMillis()) { val s = st.s; if (who != null && sent != s && (now - at >= 60_000 || seen == s && big(sent) != big(s))) { at = now; sync() }; seen = s }

    /** Leaves only when the progress is safely in the account; then this phone starts clean. */
    suspend fun out() = work { try { meet() } catch (e: CancellationException) { throw e } catch (e: Exception) { throw Said("Your progress could not be saved to your account. Check the internet and try again.") }; door!!.out(); who = null; google = false; last = null; sent = null; stamp = null; st.edit { Saved(prefs = it.prefs.copy(name = "")) } }
    /** The account and all it holds are gone; what is on this phone stays. */
    suspend fun delete() = work { one.withLock { door!!.delete() }; who = null; google = false; last = null; sent = null; stamp = null }
    private suspend fun <R> work(f: suspend () -> R): R { busy = true; try { return f() } finally { busy = false } }
}

/** Two phones, one student: nothing learned on either is lost. */
fun join(a: Saved, b: Saved): Saved {
    if (a.born != b.born) { val (young, old) = if (a.born > b.born) a to b else b to a; if (old.t <= young.born) return young }  // progress cleared on one phone stays cleared
    val (new, old) = if (a.t >= b.t) a to b else b to a
    fun Run.far() = (if (done) 1000 else 0) + answered
    return new.copy(born = maxOf(a.born, b.born), t = new.t,
        runs = old.runs + new.runs.mapValues { (p, r) -> old.runs[p]?.takeIf { it.ids == r.ids && it.far() > r.far() } ?: r }, lasts = old.lasts + new.lasts, read = (old.read + new.read).distinct().takeLast(60),
        seen = old.seen + new.seen.mapValues { (k, v) -> old.seen[k]?.takeIf { it.t > v.t } ?: v }, cards = old.cards + new.cards, deck = (old.deck + new.deck).distinct(),
        days = (old.days + new.days).distinct().sorted().takeLast(60), exam = new.exam ?: old.exam, bank = join(new.bank, old.bank), warm = new.warm ?: old.warm, prefs = new.prefs.copy(name = new.prefs.name.ifEmpty { old.prefs.name }))
}

/** The words for a failure on our side, with Firebase's own short reason in brackets, so that a picture of the screen is enough to find it. Never the full text: it may hold keys or a number. */
fun failed(code: String?, text: String?): String {
    val t = text ?: ""
    val why = when {
        "region enabled" in t -> "REGION NOT ALLOWED"  // Firebase, Authentication, Settings, SMS region policy
        "BILLING_NOT_ENABLED" in t -> "BILLING NOT ENABLED"
        !code.isNullOrEmpty() && code != "ERROR_INTERNAL_ERROR" -> code.removePrefix("ERROR_").replace('_', ' ')
        else -> Regex("""Error code: ?(-?\d{1,6})""").find(t)?.let { "CODE " + it.groupValues[1] } ?: Regex("""\b[A-Z]{3,}(?:_[A-Z]{2,})+\b""").find(t)?.value?.replace('_', ' ')
    }
    return "It did not work this time. Try again in a minute." + if (why != null) " ($why)" else ""
}

/** Google's own window failed. Closing it says nothing; but Google also calls it "closed" when our own set-up is wrong, and then puts a number in brackets. */
fun googleFailed(closed: Boolean, none: Boolean, old: Boolean, text: String?): String {
    val n = Regex("""\[(\d{1,6})]""").find(text ?: "")?.groupValues?.get(1)
    return when {
        n != null -> "Google sign-in did not work this time. Try again, or use your mobile number. (GOOGLE $n)"
        closed -> ""
        none -> "No Google account was found on this phone. Add one in your phone’s settings, or use your mobile number."
        old -> "Google sign-in does not work on this phone. Use your mobile number."
        else -> "Google sign-in did not work this time. Try again, or use your mobile number."
    }
}

/** Firebase, started only when it is needed, with the keys given at build time (tools/app/android_build.sh). Without keys the app has no sign-in at all. */
class Fire private constructor(private val ctx: Context, private val auth: FirebaseAuth, private val project: String) : Door {
    private var ticket: String? = null; private var number = ""; private var more: PhoneAuthProvider.ForceResendingToken? = null
    private val byGoogle get() = auth.currentUser?.providerData?.firstOrNull { it.providerId == GoogleAuthProvider.PROVIDER_ID }
    override val who get() = auth.currentUser?.let { u -> byGoogle?.email ?: u.phoneNumber?.ifEmpty { null } ?: u.email ?: "Signed in" }
    override val uid get() = auth.currentUser?.uid
    override val asksGoogle get() = BuildConfig.FB_WEB.isNotEmpty()
    override val google get() = byGoogle != null

    override suspend fun google(from: Activity): String? {
        val got = try { CredentialManager.create(ctx).getCredential(MutableContextWrapper(from), GetCredentialRequest.Builder().addCredentialOption(GetSignInWithGoogleOption.Builder(BuildConfig.FB_WEB).build()).build()).credential }
            catch (e: GetCredentialException) { android.util.Log.w("officeros", "google: ${e.type} ${e.message}"); throw Said(googleFailed(e is GetCredentialCancellationException, e is NoCredentialException, e is GetCredentialProviderConfigurationException, e.message)) }
        if (got !is CustomCredential || got.type != GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL) throw Said(failed(null, null))
        val g = GoogleIdTokenCredential.createFrom(got.data); val key = GoogleAuthProvider.getCredential(g.idToken, null); val u = auth.currentUser
        if (u == null) auth.signInWithCredential(key).ok() else u.linkWithCredential(key).ok()
        return g.givenName ?: g.displayName?.substringBefore(' ')
    }

    override suspend fun send(phone: String, from: Activity?, again: Boolean): Boolean {
        val key = suspendCancellableCoroutine<PhoneAuthCredential?> { c ->
            val o = PhoneAuthOptions.newBuilder(auth).setPhoneNumber(phone).setTimeout(60, TimeUnit.SECONDS).setActivity(from!!).setCallbacks(object : PhoneAuthProvider.OnVerificationStateChangedCallbacks() {
                override fun onCodeSent(id: String, t: PhoneAuthProvider.ForceResendingToken) { ticket = id; more = t; number = phone; if (c.isActive) c.resume(null) }
                override fun onVerificationCompleted(k: PhoneAuthCredential) { if (c.isActive) c.resume(k) }
                override fun onVerificationFailed(e: FirebaseException) { if (c.isActive) c.resumeWithException(words(e)) }
            })
            if (again && number == phone) more?.let(o::setForceResendingToken)
            PhoneAuthProvider.verifyPhoneNumber(o.build())
        } ?: return false
        enter(key); return true
    }
    override suspend fun check(code: String) = enter(PhoneAuthProvider.getCredential(ticket ?: throw Said("Ask for a new code."), code))
    private suspend fun enter(k: PhoneAuthCredential) { auth.signInWithCredential(k).ok() }
    override suspend fun pass() = auth.currentUser?.getIdToken(false)?.ok()?.token
    override suspend fun out() { auth.signOut(); forget() }
    /** So that the next sign-in asks again which Google account to use. */
    private suspend fun forget() { withTimeoutOrNull(3_000) { runCatching { CredentialManager.create(ctx).clearCredentialState(ClearCredentialStateRequest()) } } }
    override suspend fun delete() {
        val u = auth.currentUser ?: return
        if (System.currentTimeMillis() - (u.metadata?.lastSignInTimestamp ?: 0) > 4 * 60_000L) throw Said("For your safety, sign out, sign in again, and then delete the account.")
        call("DELETE", null, ""); u.delete().ok(); forget()
    }

    override suspend fun load(): Pair<String, String?>? = call("GET", null, "")?.let { val o = JSON.parseToJsonElement(it).jsonObject; (o["fields"]?.jsonObject?.get("state")?.jsonObject?.get("stringValue")?.jsonPrimitive?.content ?: return null) to o["updateTime"]?.jsonPrimitive?.content }
    override suspend fun save(state: String, stamp: String?): String? = call("PATCH", buildJsonObject { putJsonObject("fields") { putJsonObject("state") { put("stringValue", state) } } }.toString(), if (stamp != null) "?currentDocument.updateTime=" + URLEncoder.encode(stamp, "UTF-8") else "?currentDocument.exists=false")?.let { JSON.parseToJsonElement(it).jsonObject["updateTime"]?.jsonPrimitive?.content }

    /** One small file per student, read and written over plain HTTPS: the whole Firestore library would double the app. */
    private suspend fun call(how: String, body: String?, tail: String): String? {
        val u = auth.currentUser ?: throw Said("Sign in again."); val pass = u.getIdToken(false).ok().token
        return withContext(Dispatchers.IO) {
            val h = URL("https://firestore.googleapis.com/v1/projects/$project/databases/(default)/documents/users/${u.uid}$tail").openConnection() as HttpURLConnection
            try {
                h.connectTimeout = 10_000; h.readTimeout = 20_000; h.setRequestProperty("Authorization", "Bearer $pass"); h.requestMethod = how
                if (body != null) { h.doOutput = true; h.setRequestProperty("Content-Type", "application/json"); h.outputStream.use { it.write(body.toByteArray()) } }
                when (val n = h.responseCode) { in 200..299 -> h.inputStream.bufferedReader().use { it.readText() }; 404 -> if (how == "PATCH") throw Moved() else null; 400, 409, 412 -> if (how == "PATCH") throw Moved() else error("answer $n"); else -> error("answer $n") }
            } finally { h.disconnect() }
        }
    }
    private suspend fun <R> com.google.android.gms.tasks.Task<R>.ok(): R = suspendCancellableCoroutine { c -> addOnCompleteListener { t -> if (c.isActive) { if (t.isSuccessful) c.resume(t.result) else c.resumeWithException(words(t.exception)) } } }
    private fun words(e: Exception?): Said { android.util.Log.w("officeros", "sign-in: ${e?.javaClass?.simpleName} ${e?.message}"); return Said(when (e) {
        is FirebaseNetworkException -> "No internet. Check it and try again."
        is FirebaseTooManyRequestsException -> "Too many codes were asked for. Try again after a few hours."
        is FirebaseAuthInvalidCredentialsException -> when (e.errorCode) { "ERROR_INVALID_PHONE_NUMBER" -> "That is not a full mobile number."; "ERROR_INVALID_APP_CREDENTIAL" -> failed(e.errorCode, e.message); else -> "That code is not right. Look at the message again." }
        is FirebaseAuthUserCollisionException -> "That Google account already has its own OfficerOS account. Choose another one, or sign out here and sign in with it."
        is FirebaseAuthRecentLoginRequiredException -> "For your safety, sign out, sign in again, and then delete the account."
        else -> failed((e as? FirebaseAuthException)?.errorCode, e?.message)
    }) }

    companion object {
        fun open(ctx: Context): Fire? {
            if (BuildConfig.FB_KEY.isEmpty() || BuildConfig.FB_APP.isEmpty()) return null
            val app = FirebaseApp.getApps(ctx).firstOrNull() ?: FirebaseApp.initializeApp(ctx, FirebaseOptions.Builder().setApiKey(BuildConfig.FB_KEY).setApplicationId(BuildConfig.FB_APP).setProjectId(BuildConfig.FB_PROJECT).build())
            return Fire(ctx.applicationContext, FirebaseAuth.getInstance(app).apply { setLanguageCode("en") }, BuildConfig.FB_PROJECT)
        }
    }
}
