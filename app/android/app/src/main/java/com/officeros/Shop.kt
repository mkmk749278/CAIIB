package com.officeros

import android.app.Activity
import android.content.Context
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.*
import androidx.compose.material3.Icon
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.*
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.*
import androidx.compose.ui.unit.dp
import com.android.billingclient.api.*
import kotlinx.coroutines.*
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.*
import java.io.File
import java.security.MessageDigest
import java.time.*
import java.time.format.DateTimeFormatter
import java.util.Locale
import kotlin.coroutines.resume

/* Buying subjects. The student ticks the ones still to clear and pays once, through Google Play; each stays open for six months. What is on sale, and what is open,
   is decided by our server alone (app/stream/worker.js); the prices are Google Play's. With nothing on sale the app shows no trace of a shop. */

/** One subject the student has: open [until] this second; [swap]: it may still be changed for another. */
@Immutable @Serializable data class Own(val until: Long, val swap: Boolean = false)
/** What the server last said. [phone]: "here", "other" or "none"; [left]: changes of phone still possible this month. */
@Immutable @Serializable data class Mine(val code: String = "", val sale: List<String> = emptyList(), val has: Map<String, Own> = emptyMap(), val phone: String = "none", val left: Int = 3)

/** Kept on the phone, so that a subject stays open without internet, and closes on its day. */
@Stable class Purse(start: Mine = Mine(), private val keep: (Mine, Set<String>) -> Unit = { _, _ -> }) {
    var mine by mutableStateOf(start); private set
    fun open(id: String) = id == "bfm" || (mine.has[id]?.until ?: 0) > System.currentTimeMillis() / 1000
    /** The paid subjects open at this moment. */
    fun now() = mine.has.keys.filterTo(sortedSetOf(), ::open).toSet()
    fun set(m: Mine) { if (m == mine) return; val was = now(); mine = m; val new = now(); keep(m, (was - new) + (new - was)) }
    companion object { fun open(c: Context): Purse { val f = File(c.noBackupFilesDir, "mine.json")
        return Purse(runCatching { JSON.decodeFromString<Mine>(f.readText()) }.getOrDefault(Mine())) { m, changed -> Packs.old(c, changed); runCatching { Source.write(f, JSON.encodeToString(m)) } } } }
}
/** The first class of every subject is free. */
/** Open to everybody: all of BFM, and the first class of every other subject. */
fun free(id: String) = '.' !in id || sample(id) || id.startsWith("$BANK.")
fun sample(id: String) = id.substringAfter('.') == "A01"
private val DATE = DateTimeFormatter.ofPattern("d MMMM yyyy", Locale.ENGLISH).withZone(ZoneId.of("Asia/Kolkata"))
fun day(seconds: Long): String = DATE.format(Instant.ofEpochSecond(seconds))

@Immutable data class Price(val text: String, val micros: Long, val currency: String = "INR")
/** One payment as Google signed it. */
class Paid(val data: String, val sign: String, val pending: Boolean, val token: String)
/** Google Play in the app, a stand-in in the tests. */
interface Till {
    suspend fun prices(ids: List<String>): Map<String, Price>
    /** Google's own window. Null: the student closed it. [account] and [what] travel inside the signed payment. */
    suspend fun pay(from: Activity, id: String, account: String, what: String): List<Paid>?
    /** Payments not yet handed over: the phone died, or UPI took its time. */
    suspend fun open(): List<Paid>
    suspend fun done(p: Paid)
    /** Called when a payment arrives by itself. */
    var late: () -> Unit
}
/** The same sum as in worker.js: Google is never told who the student is. */
fun account(uid: String) = MessageDigest.getInstance("SHA-256").digest("officeros $uid".toByteArray()).joinToString("") { "%02x".format(it) }

@Stable class Shop(val purse: Purse, private val me: Account, private val till: Till?, private val ask: suspend (String, String, String?, String?) -> Pair<Int, String> = { _, _, _, _ -> 0 to "" }, private val scope: CoroutineScope = CoroutineScope(SupervisorJob() + Dispatchers.Main)) {
    var prices by mutableStateOf(emptyMap<String, Price>()); private set
    var busy by mutableStateOf(false); private set
    private val one = Mutex()
    init { till?.late = { scope.launch { refresh() } } }
    fun sold(id: String) = id in purse.mine.sale
    fun price(n: Int, again: Boolean = false) = prices[(if (again) "again_" else "subjects_") + n]
    fun elsewhere() = purse.set(purse.mine.copy(phone = "other"))

    /** What is on sale and what is open, and every payment still waiting to be handed over. Silent when there is no internet. */
    suspend fun refresh() = one.withLock { try {
        if (me.who == null) { val (n, t) = ask("GET", "/me", null, null); purse.set(Mine(sale = if (n == 200) JSON.decodeFromString<Mine>(t).sale else purse.mine.sale)); return@withLock }
        val p = me.pass() ?: return@withLock; val (n, t) = ask("GET", "/me", p, null); if (n == 200) purse.set(JSON.decodeFromString(t))
        if (till != null && (purse.mine.sale.isNotEmpty() || purse.mine.has.isNotEmpty())) till.open().filter { !it.pending }.forEach { claim(it) }
    } catch (e: CancellationException) { throw e } catch (e: Exception) { } }
    suspend fun look() { if (till == null) return; try { prices = till.prices((1..MOST).flatMap { listOf("subjects_$it", "again_$it") }) } catch (e: CancellationException) { throw e } catch (e: Exception) { } }

    /** True: paid and open. False: paid, but the bank has not confirmed yet. Null: the student closed Google's window. */
    suspend fun buy(from: Activity, ids: List<String>, again: Boolean): Boolean? = work {
        val got = till!!.pay(from, (if (again) "again_" else "subjects_") + ids.size, account(me.uid ?: throw Said("Sign in first.", 401)), ids.sorted().joinToString(".")) ?: return@work null
        if (got.isEmpty() || got.any { it.pending }) return@work false
        // the payment is made: this part goes on even when the screen closes
        scope.async { one.withLock { got.forEach { claim(it) } } }.await(); true
    }
    private suspend fun claim(p: Paid) {
        val (n, t) = try { ask("POST", "/buy", me.pass(), buildJsonObject { put("data", p.data); put("sign", p.sign) }.toString()) } catch (e: java.io.IOException) { 0 to "" }
        when { n == 200 -> { purse.set(JSON.decodeFromString(t)); till!!.done(p) }
            "another account" in t -> throw Said("This payment was made from another OfficerOS account. Sign in with that one and it opens by itself.", 1)
            else -> throw Said("Your payment is safe. We could not open the subjects just now; they open by themselves when the internet is back.", 1) }
    }
    suspend fun swap(from: String, to: String) = tell("/swap", buildJsonObject { put("from", from); put("to", to) }.toString()) { "This subject can no longer be changed." }
    /** Makes this the phone on which the paid subjects are open. */
    suspend fun here() = tell("/here", "{}") { n -> if (n == 429) "You have changed phones three times this month. Write to us with your student number ${purse.mine.code}, and we will help." else "It did not work. Try again in a minute." }
    private suspend fun tell(path: String, body: String, no: (Int) -> String) = work { val (n, t) = try { ask("POST", path, me.pass(), body) } catch (e: java.io.IOException) { throw Said("No internet. Check it and try again.") }; if (n == 200) purse.set(JSON.decodeFromString(t)) else throw Said(no(n), if (path == "/here") 409 else 0) }
    /** The account is deleted: our server forgets the student too. */
    suspend fun forget(pass: String?) { runCatching { ask("DELETE", "/me", pass, null) }; purse.set(Mine(sale = purse.mine.sale)) }
    private suspend fun <R> work(f: suspend () -> R): R { busy = true; try { return f() } finally { busy = false } }
    companion object { const val MOST = 4 }
}
val LocalShop = staticCompositionLocalOf<Shop?> { null }

class PlayTill(ctx: Context) : Till {
    override var late: () -> Unit = {}
    private var wait: CompletableDeferred<Pair<Int, List<Purchase>>>? = null; private val things = HashMap<String, ProductDetails>()
    private val client by lazy { BillingClient.newBuilder(ctx).enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build()).enableAutoServiceReconnection()
        .setListener { r, l -> val w = wait; wait = null; if (w != null) w.complete(r.responseCode to l.orEmpty()) else if (r.responseCode == BillingClient.BillingResponseCode.OK) late() }.build() }
    private suspend fun ready() { if (client.isReady) return
        val n = withTimeoutOrNull(15_000) { suspendCancellableCoroutine<Int> { c -> client.startConnection(object : BillingClientStateListener {
            override fun onBillingSetupFinished(r: BillingResult) { if (c.isActive) c.resume(r.responseCode) }
            override fun onBillingServiceDisconnected() { if (c.isActive) c.resume(-1) } }) } }
        if (n != 0) throw Said("Google Play could not be reached. Check the internet and try again.") }
    override suspend fun prices(ids: List<String>): Map<String, Price> { ready()
        val q = QueryProductDetailsParams.newBuilder().setProductList(ids.map { QueryProductDetailsParams.Product.newBuilder().setProductId(it).setProductType(BillingClient.ProductType.INAPP).build() }).build()
        val L = suspendCancellableCoroutine<List<ProductDetails>> { c -> client.queryProductDetailsAsync(q) { _, x -> if (c.isActive) c.resume(x.productDetailsList) } }
        return L.mapNotNull { d -> offer(d)?.let { o -> things[d.productId] = d; d.productId to Price(o.formattedPrice, o.priceAmountMicros, o.priceCurrencyCode) } }.toMap() }
    private fun offer(d: ProductDetails) = d.oneTimePurchaseOfferDetails ?: d.oneTimePurchaseOfferDetailsList?.firstOrNull()
    override suspend fun pay(from: Activity, id: String, account: String, what: String): List<Paid>? { ready()
        val d = things[id] ?: throw Said("This is not on sale yet."); val w = CompletableDeferred<Pair<Int, List<Purchase>>>(); wait = w
        val item = BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(d).apply { offer(d)?.offerToken?.takeIf { it.isNotEmpty() }?.let(::setOfferToken) }.build()
        val r = withContext(Dispatchers.Main) { client.launchBillingFlow(from, BillingFlowParams.newBuilder().setProductDetailsParamsList(listOf(item)).setObfuscatedAccountId(account).setObfuscatedProfileId(what).build()) }
        val (n, L) = if (r.responseCode != 0) { wait = null; r.responseCode to emptyList() } else w.await()
        return when (n) { BillingClient.BillingResponseCode.OK -> L.map(::paid); BillingClient.BillingResponseCode.USER_CANCELED -> null
            BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED -> { late(); throw Said("An earlier payment is just being finished. Look again in a minute.") }
            else -> { android.util.Log.w("officeros", "pay: $n ${r.debugMessage}"); throw Said("Google Play could not take the payment. Nothing was charged by us. Try again in a minute. (PLAY $n)") } } }
    private fun paid(p: Purchase) = Paid(p.originalJson, p.signature, p.purchaseState != Purchase.PurchaseState.PURCHASED, p.purchaseToken)
    override suspend fun open(): List<Paid> { ready(); return suspendCancellableCoroutine { c -> client.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build()) { _, L -> if (c.isActive) c.resume(L.map(::paid)) } } }
    /** Handed over: Google may now sell the same item again. If this is not reached, the next opening of the app does it. */
    override suspend fun done(p: Paid) { ready(); suspendCancellableCoroutine<Unit> { c -> client.consumeAsync(ConsumeParams.newBuilder().setPurchaseToken(p.token).build()) { _, _ -> if (c.isActive) c.resume(Unit) } } }
}

/** One quiet line where a subject is not open yet, where it ends soon, or where it is open on another phone. Otherwise nothing. */
@Composable fun Offer(st: Store, nav: Nav, modifier: Modifier = Modifier) {
    val shop = LocalShop.current ?: return; val id = st.c.id; if (id == "bfm") return; val o = shop.purse.mine.has[id]; val scope = rememberCoroutineScope(); var said by remember { mutableStateOf("") }
    val days = o?.let { ((it.until - System.currentTimeMillis() / 1000) / 86400).toInt() } ?: 0
    if (shop.purse.open(id)) {
        if (shop.purse.mine.phone == "other") Box(modifier) { Note("Use ${st.c.short} on this phone", said.ifEmpty { "It is open on another phone now. Paid subjects are open on one phone at a time." }) { if (!shop.busy) scope.launch { said = try { shop.here(); "" } catch (e: Said) { e.message!! } } } }
        else if (days <= ENDS && shop.sold(id)) Box(modifier) { Note("${st.c.short} closes on ${day(o!!.until)}", "Keep it open for six more months") { nav.go(Screen.Shop(id, true)) } }
    } else if (shop.sold(id)) Box(modifier) { Note(if (o == null) "Open all of ${st.c.short}" else "Open ${st.c.short} again", "${plural(st.c.classes.size, "class")} and every test, for six months") { nav.go(Screen.Shop(id, o != null)) } }
}
private const val ENDS = 30

/** Tick what you still have to clear, see one price, pay once. [Screen.Shop.again]: the same page for keeping subjects open longer. */
@Composable fun ShopScreen(st: Store, me: Account, shop: Shop, nav: Nav, to: Screen.Shop) {
    val from = LocalContext.current.activity(); val scope = rememberCoroutineScope(); val purse = shop.purse; val mine = purse.mine; val now = System.currentTimeMillis() / 1000
    fun may(id: String) = shop.sold(id) && if (to.again) id in mine.has && (mine.has.getValue(id).until - now) / 86400 <= ENDS else !purse.open(id) && id !in mine.has
    val L = st.subjects().filter { may(it.id) }; var pick by rememberSaveable { mutableStateOf(listOf(to.pick).filter { it.isNotEmpty() }) }; val on = pick.filter(::may)
    var bad by rememberSaveable { mutableStateOf("") }; var won by rememberSaveable { mutableStateOf<List<String>>(emptyList()) }; var late by rememberSaveable { mutableStateOf("") }; var change by rememberSaveable { mutableStateOf("") }; var into by rememberSaveable { mutableStateOf("") }; var loaded by remember { mutableStateOf(shop.prices.isNotEmpty()) }
    LaunchedEffect(Unit) { shop.look(); loaded = true }
    val sum = shop.price(on.size, to.again); fun name(id: String) = st.subjects().firstOrNull { it.id == id }?.short ?: id.uppercase()
    fun pay() { if (shop.busy || from == null) return; bad = ""; scope.launch { try { when (shop.buy(from, on, to.again)) { true -> won = on; false -> late = "The bank has not confirmed it yet; with UPI this can take some minutes. Your subjects open by themselves once it is done."; null -> {} } } catch (e: Said) { if (e.code == 1) late = e.message!! else bad = e.message!! } catch (e: CancellationException) { throw e } catch (e: Exception) { bad = "It did not work. Try again in a minute." } } }
    Column(Modifier.fillMaxSize().background(Ground), horizontalAlignment = Alignment.CenterHorizontally) {
        Head("", back = nav::back)
        if (won.isNotEmpty() || late.isNotEmpty()) { Column(Modifier.widthIn(max = 640.dp).padding(18.dp)) {
            if (late.isNotEmpty()) { Text("Your payment is on its way", Modifier.semantics { heading() }, style = T.title); Text(late, Modifier.padding(top = 10.dp, bottom = 24.dp)); Main("Back to Today") { nav.tab(Screen.Today) } }
            else { Text(won.joinToString(" and ") { name(it) } + if (won.size == 1) " is open" else " are open", Modifier.semantics { heading() }, style = T.title); Text("Until ${day(won.minOf { mine.has[it]?.until ?: now })}. The receipt comes to your email from Google Play.", Modifier.padding(top = 10.dp, bottom = 24.dp)); Main("Start with ${name(won[0])}") { st.course(won[0]); nav.tab(Screen.Today) } }
        }; return@Column }
        Box(Modifier.weight(1f)) { Page(rememberLazyListState(), 24.dp, false) {
            item { Column(Side.fillMaxWidth()) {
                Text(if (to.again) "Keep them open" else "Which subjects do you still have to clear?", Modifier.semantics { heading() }, style = T.title)
                Text(if (to.again) "Six more months, added to what you still have." else "Take only those. Pay once, and each is open for six months. Nothing renews by itself.", Modifier.padding(top = 10.dp, bottom = 12.dp), style = T.body.copy(color = Soft))
                if (L.isEmpty()) Text(if (mine.sale.isEmpty()) "No subject is on sale yet." else if (to.again) "Nothing ends soon." else "You have every subject there is.", Modifier.padding(vertical = 12.dp))
            } }
            L.groupBy { it.paper }.forEach { (paper, G) -> item(paper) { Column(Side.fillMaxWidth()) {
                Text(paper, Modifier.padding(top = 10.dp, bottom = 2.dp).semantics { heading() }, style = T.small)
                G.forEach { k -> val yes = k.id in on
                    Row(Modifier.fillMaxWidth().tap(R12, role = Role.Checkbox, chosen = yes) { bad = ""; if (yes) pick = pick - k.id else if (on.size < Shop.MOST) pick = on + k.id else bad = "Four at once is the most. The others can be added later." }.padding(2.dp, 12.dp), Arrangement.spacedBy(14.dp), Alignment.CenterVertically) {
                        Box(Modifier.size(26.dp).clip(R8).background(if (yes) Strong else Color.Transparent).border(2.dp, if (yes) Strong else Soft, R8), Alignment.Center) { if (yes) Icon(Ic.tick, null, Modifier.size(18.dp), Ground) }
                        Column(Modifier.weight(1f)) { Text(k.name, style = T.bodyM); Text("${k.short} · " + (mine.has[k.id]?.let { (if (it.until > now) "open until " else "ended on ") + day(it.until) } ?: plural(k.classes.size, "class")), style = T.tiny) }
                    }; Rule() }
            } } }
            if (!to.again) item { Column(Side.fillMaxWidth()) {
                if (mine.sale.isNotEmpty()) Text("Bank Financial Management is free for everyone, and so is the first class of every subject. Chose the wrong subject? You can change it once within 7 days, if you have watched no more than two of its classes.", Modifier.padding(top = 16.dp), style = T.tiny)
                if (mine.has.isNotEmpty()) { Text("Yours", Modifier.padding(top = 28.dp, bottom = 4.dp).semantics { heading() }, style = T.h2)
                    mine.has.entries.sortedBy { it.value.until }.forEach { (id, o) -> val live = o.until > now; val end = (o.until - now) / 86400 <= ENDS && shop.sold(id)
                        Column(Modifier.padding(vertical = 10.dp)) { Text(st.subjects().firstOrNull { it.id == id }?.name ?: id, style = T.bodyM); Text((if (live) "Open until " else "Ended on ") + day(o.until), style = T.tiny)
                            Row { if (o.swap && mine.sale.any { !purse.open(it) }) Quiet("Change this subject", Modifier.offset((-12).dp)) { change = id }; if (end) Quiet("Six more months", Modifier.offset((-12).dp)) { nav.go(Screen.Shop(id, true)) } } }; Rule() } }
            } }
        } }
        if (L.isNotEmpty()) Column(Modifier.fillMaxWidth().background(Ground), horizontalAlignment = Alignment.CenterHorizontally) { Rule(); Column(Modifier.widthIn(max = 640.dp).navigationBarsPadding().padding(14.dp, 12.dp)) {
            if (bad.isNotEmpty()) Text(bad, Modifier.padding(4.dp, 0.dp, 4.dp, 10.dp).liveRegion(), style = T.small.copy(color = Bad))
            if (on.isNotEmpty()) { val each = shop.price(1, false)
                Row(Modifier.fillMaxWidth().padding(4.dp, 0.dp, 4.dp, 10.dp), Arrangement.SpaceBetween, Alignment.CenterVertically) { Column(Modifier.weight(1f)) { Text(on.joinToString { name(it) }, style = T.bodyM)
                    val full = if (to.again) shop.price(on.size)?.micros else each?.micros?.times(on.size)
                    val off = if (sum != null && full != null && full > sum.micros) if (to.again) "${Math.round(100 - 100.0 * sum.micros / full)}% less than the first time" else if (sum.currency == "INR") "₹${"%,d".format(Locale.ENGLISH, (full - sum.micros) / 1_000_000)} less than one by one" else "" else ""
                    Text(off.ifEmpty { "For six months" }, style = T.tiny) }; Text(sum?.text ?: "", style = T.h1) } }
            if (on.isNotEmpty() && sum == null && loaded) { Text("The price could not be fetched from Google Play.", Modifier.padding(4.dp, 0.dp, 4.dp, 10.dp), style = T.small); Main("Try again") { loaded = false; scope.launch { shop.look(); loaded = true } } }
            else Main(if (shop.busy) "One moment" else if (on.isEmpty()) "Tick your subjects" else if (me.who == null) "Sign in to go on" else if (sum == null) "One moment" else "Pay ${sum.text}") { if (on.isEmpty()) Unit else if (me.who == null) nav.go(Screen.SignIn()) else if (sum != null) pay() }
        } }
    }
    if (change.isNotEmpty() && into.isEmpty()) Sheet("Change ${name(change)} for", { change = "" }) { Column(Modifier.verticalScroll(rememberScrollState())) { st.subjects().filter { shop.sold(it.id) && !purse.open(it.id) }.forEach { k -> RowLine(k.name, k.short) { into = k.id } } } }
    if (into.isNotEmpty()) Sure("Change ${name(change)} for ${name(into)}?", "${name(change)} closes, and ${name(into)} is open until ${day(mine.has[change]?.until ?: now)}. This can be done once.", "Change it", { into = ""; change = "" }) { shop.swap(change, into); into = ""; change = ""; null }
}
private val R8 = androidx.compose.foundation.shape.RoundedCornerShape(8.dp)
