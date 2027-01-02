package com.officeros

import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.test.*
import androidx.compose.ui.test.junit4.v2.createComposeRule
import androidx.compose.ui.test.junit4.*
import com.github.takahirom.roborazzi.captureScreenRoboImage
import org.junit.*
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.*

/** Walks through the app as a student would, with a picture of every stop (build/shots). */
@RunWith(RobolectricTestRunner::class) @GraphicsMode(GraphicsMode.Mode.NATIVE) @Config(sdk = [36], qualifiers = "w393dp-h851dp-xhdpi", application = android.app.Application::class)
class ScreensTest {
    @get:Rule val ui = createComposeRule()
    private fun shot(n: String) { ui.waitForIdle(); captureScreenRoboImage("build/shots/$n.png") }
    private fun open(s: Saved = Saved(), vararg at: Screen) = Store(CONTENT, s).also { st -> ui.setContent { Look(st.s.prefs) { OfficerOS(st, first = listOf(Screen.Today) + at) } } }
    private fun tap(t: String) { ui.onNode(hasText(t) and hasAnyAncestor(hasClickAction()) or (hasText(t) and hasClickAction()), useUnmergedTree = false).performClick(); ui.waitForIdle() }

    @Test fun theBankSection() {
        val st = Store(CONTENT, Saved(course = BANK), { bankPack(true) }); ui.setContent { Look(st.s.prefs) { OfficerOS(st, first = listOf(Screen.Today)) } }; shot("70_bank_home"); tap("Learn"); shot("71_bank_learn"); tap("Multiplying fast"); shot("72_bank_topic"); tap("Try a few, explained one by one"); shot("73_bank_try")
        ui.onAllNodes(hasText("A") and hasClickAction())[0].performClick(); shot("74_bank_try_shown"); repeat(3) { tap("Next"); tap("Show me") }; tap("Finish"); shot("75_bank_try_result"); ui.onNodeWithContentDescription("Back").performClick()
        tap("Start the clock"); shot("76_bank_ten"); repeat(9) { k -> if (k % 3 == 2) tap("Leave it") else { ui.onAllNodes(hasText("ABCDE"[k % 5].toString()) and hasClickAction())[0].performClick(); if (k == 3) tap("This is a guess"); if (k == 4) shot("77_bank_ten_chosen"); tap("Next") } }; shot("78_bank_last"); tap("Next".takeIf { false } ?: "Finish"); shot("79_bank_sheet"); tap("Finish now"); shot("80_bank_result")
        ui.onNode(hasScrollToIndexAction()).performScrollToIndex(5); shot("81_bank_lost"); ui.onNodeWithContentDescription("Back").performClick(); shot("82_bank_home_after"); tap("Mistakes"); shot("83_bank_book"); ui.onNodeWithContentDescription("Bank exams. Change the subject").performClick(); shot("84_bank_way"); tap("CAIIB and JAIIB"); shot("85_back_to_bfm") }
    @Test fun englishOfTheBank() { val st = Store(CONTENT, Saved(course = BANK), { bankPack(true) }); if (st.bank.q.none { it.c == "E20" }) return
        val k = androidx.compose.runtime.mutableStateOf("E20"); ui.setContent { Look(st.s.prefs) { androidx.compose.runtime.key(k.value) { OfficerOS(st, first = listOf(Screen.Today, Screen.Sitting)) } } }
        for (c in listOf("E20", "E12", "E03", "E17")) { ui.runOnIdle { st.tenOf(c); k.value = c }; shot("94_bank_$c") } }
    @Test fun theBankSectionInTheDark() { val st = Store(CONTENT, Saved(course = BANK, prefs = Prefs(theme = "night", size = 1.14f)), { bankPack(true) }); st.tenOf("R09"); ui.setContent { Look(st.s.prefs) { OfficerOS(st, first = listOf(Screen.Today, Screen.Sitting)) } }; shot("86_bank_set_dark") }
    @Test fun welcomeToTheBank() { val st = Store(CONTENT, Saved(), { if (it == BANK) bankPack(true) else null }); ui.setContent { Look(st.s.prefs) { OfficerOS(st, first = listOf(Screen.Welcome)) } }; shot("87_welcome"); tap("I want to join one"); shot("88_welcome_bank") }
    @Test fun firstDay() { open(); shot("01_today"); tap("Classes"); shot("02_classes"); ui.onNodeWithContentDescription("Module D, Balance sheet").performClick(); shot("03_module_d"); tap("Tests"); shot("04_tests"); tap("Dearer"); shot("05_warm"); tap("Revise"); shot("06_revise") }
    @Test fun aClass() { open(Saved(seen = mapOf("A05" to Seen(700, false, 1))), Screen.Lesson("A05")); shot("10_class"); tap("Mark finished"); shot("11_class_done"); ui.onNode(hasText(plural(CONTENT.deck["A05"]!!.size, "card"))).performClick(); shot("12_card"); tap("Show the answer"); shot("13_card_open")
        ui.onNode(hasText("I knew it") and hasClickAction()).performClick(); shot("14_card_next") }
    @Test fun readAlong() { val k = CONTENT.klass.getValue("A05"); val c = androidx.test.core.app.ApplicationProvider.getApplicationContext<android.content.Context>(); java.io.File(c.filesDir, "read-A05-${k.cc}.json").writeText(java.io.File("../../../.cache/read/bfm/A05.json").takeIf { it.exists() }?.readText() ?: "{\"v\":1,\"c\":[[0.5,900,\"Words\",0]]}")
        open(Saved(seen = mapOf("A05" to Seen(700, false, 1))), Screen.Lesson("A05")); ui.waitUntil(5000) { ui.onAllNodesWithContentDescription("Read along").fetchSemanticsNodes().isNotEmpty() }; shot("15_class_words"); ui.onNodeWithContentDescription("Read along").performClick(); shot("16_read_along"); ui.onNodeWithContentDescription("Speed 1×").performClick(); shot("17_speed") }
    @Test fun searching() { val st = open(Saved(course = "abm")); tap("Classes"); ui.onNodeWithContentDescription("Search").performClick(); ui.waitForIdle(); shot("95_search"); ui.onNodeWithContentDescription("A topic, a rule, a short form").performTextInput("letters of credit")
        ui.waitUntil(5000) { ui.onAllNodesWithText("BFM · Module A, class", substring = true).fetchSemanticsNodes().isNotEmpty() }; shot("96_found"); ui.onAllNodesWithText("BFM · Module A, class", substring = true).onFirst().performClick(); ui.waitForIdle(); ui.runOnIdle { check(st.c.id == "bfm") } }
    @Test fun aMistake() { open(Saved(), Screen.Lesson("A05")); ui.onNode(hasScrollToNodeAction()).performScrollToNode(hasText("Report a mistake")); tap("Report a mistake"); ui.onNodeWithText("Send").assertDoesNotExist(); tap("Old rule or figure"); shot("97_report"); tap("Send"); ui.onNodeWithText("Thank you", substring = true).assertExists() }
    @Test fun quality() { ui.setContent { Look { SharpSheet(0, 720, {}) {} } }; shot("18_quality") }
    @Test @Config(qualifiers = "w393dp-h851dp-night-xhdpi") fun atNight() { open(Saved(seen = mapOf("A05" to Seen(700, false, 1)), days = listOf(today() - 2, today()))); shot("50_night_today"); tap("Classes"); shot("51_night_classes"); tap("Tests"); shot("52_night_tests"); tap("Dearer"); shot("53_night_warm") }
    @Test fun coach() {
        val st = open(Saved(coach = true)); tap("Tests"); ui.onNode(hasText("Quick ten") and hasClickAction()).performClick(); ui.onRoot().performTouchInput { swipeUp() }; tap("Start the test"); shot("20_question")
        val q = st.questions(st.run("ten")!!); val i = q.indexOfFirst { !it.typed }; if (i > 0) repeat(i) { tap("Skip") }
        ui.onAllNodes(hasText(q[i].opts[(q[i].a + 1) % 4].t) and isEnabled()).onFirst().performClick(); shot("21_picked"); tap("Sure"); tap("Check"); shot("22_told"); tap("Next")
        val k = q.indexOfFirst { it.typed }; ui.onNodeWithContentDescription("All questions").performClick(); shot("23_grid"); ui.onNodeWithContentDescription("Question ${k + 1}, blank").performClick(); ui.onNodeWithContentDescription("Calculator").performClick(); shot("24_calculator")
        q[k].keys!!.split(" ").forEach { x -> ui.onNode(hasText(x) and hasClickAction() and hasAnyAncestor(isDialog().or(hasText("Exam calculator"))).or(hasContentDescription(mapOf("÷" to "Divide", "×" to "Times", "−" to "Minus", "+" to "Plus", "=" to "Equals", "%" to "Per cent", "√" to "Square root", "AC" to "Clear")[x] ?: "none"))).performClick() }
        shot("25_calculated"); ui.onNodeWithText("Use this as my answer").performClick(); shot("26_typed"); tap("Check"); shot("27_typed_told"); Assert.assertTrue(q[k].right(st.run("ten")!!.a[k]))
    }
    @Test fun result() {
        val st = Store(CONTENT, Saved()); st.start("full"); val q = st.questions(st.run("full")!!)
        q.forEachIndexed { i, x -> st.answer("full", i) { it.copy(v = if (x.typed) (if (i % 3 > 0) x.show else "1") else if (i % 3 > 0) "${x.a}" else "${(x.a + 1) % 4}", sure = if (i % 5 == 0) false else true) } }; st.finish("full"); st.did()
        ui.setContent { Look { OfficerOS(st, first = listOf(Screen.Today, Screen.Tests, Screen.Result("full"))) } }; shot("30_result"); ui.onNode(hasScrollToNodeAction()).performScrollToIndex(5); shot("31_result_list")
        ui.onNodeWithContentDescription("Back").performClick(); shot("32_tests_after"); tap("Today"); shot("33_today_after"); tap("Revise"); shot("34_revise_after"); ui.onNodeWithText("Start with 20").performClick(); shot("35_missed_card")
    }
    @Test fun anotherSubject() {
        val st = open(); ui.onNodeWithContentDescription("CAIIB BFM. Change the subject").performClick(); shot("80_subjects"); ui.onNodeWithText("Advanced Business and Financial Management", substring = true).performClick(); ui.waitForIdle(); shot("81_abm_today"); tap("See the classes"); shot("82_abm_classes"); tap("Tests"); shot("83_abm_no_tests")
        ui.runOnIdle { st.add("abfm", fakePack("abfm")) }; shot("84_abm_tests"); tap("One module"); shot("85_abm_module"); tap("Long cases"); shot("86_abm_cases"); tap("Full papers"); tap("2"); tap("Start the test"); shot("87_abm_paper"); Assert.assertNotNull(st.run("full2"))
    }
    @Test fun fromOutside() {
        val page = Leaf("f", "Forex formulas", "One page, 3 minutes", c = "A05", parts = listOf(Bit(h = "Forward points"), Bit(p = "Look at the two figures."), Bit(li = "Small then big: add."), Bit(key = "small then big: add the premium"), Bit(row = listOf("Spot", "84.50")), Bit(button = "See the class", link = "class:A05"), Bit(button = "Nowhere", link = "class:Z99")))
        val set = Setup(listOf(News("n", "RBI changed the CRR rule", "It is asked in May. Read what is new.", "Read it", "page:f")), listOf(Kind("rules", "New rules", "Changed in 2026", "Only what RBI changed this year.")), listOf(page), words = mapOf("This week" to "Your last seven days"))
        val st = Store(CONTENT.copy(setup = set), Saved(t = 1)); ui.setContent { Look { OfficerOS(st) } }; shot("70_news"); ui.onNodeWithText("Your last seven days").assertExists(); tap("Read it"); shot("71_page"); ui.onNodeWithText("Nowhere").assertDoesNotExist(); tap("See the class"); ui.onNodeWithText("Forex formulas").assertExists()
        ui.onNodeWithContentDescription("Back").performClick(); ui.onNodeWithContentDescription("Back").performClick(); tap("Got it"); ui.onNodeWithText("RBI changed the CRR rule").assertDoesNotExist(); tap("Revise"); shot("72_pages"); tap("Tests"); ui.runOnIdle { st.add("bfm", Pack(1, emptyList(), mapOf("rules" to CONTENT.questions.take(12).map { it.id }))) }
        tap("New rules"); shot("73_new_kind"); ui.runOnIdle { st.renew(CONTENT.copy(setup = Setup(least = 9999))) }; shot("74_update"); ui.onNodeWithText("Please update OfficerOS").assertExists()
    }
    @Test fun classQuiz() {
        val q = CONTENT.questions.filter { it.c == "A05" }; val st = open(Saved(), Screen.Lesson("A05")); ui.runOnIdle { st.add("bfm", Pack(1, q, mapOf("quiz.A05" to q.map { it.id }))) }; shot("88_quiz_on_class")
        ui.onNodeWithText("Test yourself: 2 quick questions").performClick(); shot("89_quiz"); Assert.assertTrue(st.run("quiz.A05")!!.coach); Assert.assertEquals(100, st.ids("full").size)
    }
    @Test @Config(qualifiers = "w320dp-h640dp-xhdpi", fontScale = 1.3f) fun smallPhoneOtherSubject() { val st = open(Saved(course = "ieifs")); shot("90_small_ieifs"); tap("Tests"); ui.runOnIdle { st.add("ieifs", fakePack("ieifs")) }; shot("91_small_tests") }
    @Test @Config(qualifiers = "w320dp-h640dp-xhdpi", fontScale = 1.3f) fun smallPhoneLargeLetters() { open(Saved(seen = mapOf("A05" to Seen(700, false, 1)))); shot("40_small_today"); tap("Tests"); shot("41_small_tests"); tap("Classes"); shot("42_small_classes") }
    /** A stand-in for Firebase: one account, kept in memory. */
    private class Fake(var cloud: String? = null, override val asksGoogle: Boolean = false) : Door {
        override var google = false; var says = ""; var asked = 0
        override suspend fun google(from: android.app.Activity): String? { asked++; if (says.isNotEmpty()) throw Said(says); google = true; who = "asha@example.com"; return "Asha" }
        override val uid get() = who?.let { "u1" }
        override var who: String? = null; var stamp = 0; private var n = ""
        override suspend fun send(phone: String, from: android.app.Activity?, again: Boolean): Boolean { n = phone; return false }
        override suspend fun check(code: String) { if (code != "123456") throw Said("That code is not right. Look at the message again."); who = n }
        override suspend fun pass() = who
        override suspend fun out() { who = null; google = false }
        override suspend fun delete() { cloud = null; who = null; google = false }
        /** Holds the account's answer back, as a real network does. */
        var wait: kotlinx.coroutines.CompletableDeferred<Unit>? = null
        override suspend fun load(): Pair<String, String?>? { wait?.await(); return cloud?.let { it to "$stamp" } }
        var saves = 0; var down = false
        override suspend fun save(state: String, stamp: String?): String? { if (down) error("no network"); if (cloud != null && stamp != "${this.stamp}") throw Moved(); cloud = state; saves++; return "${++this.stamp}" }
    }
    /** Google Play and our server, in memory. */
    private class Play : Till { override var late: () -> Unit = {}; var next: (() -> List<Paid>?) = { null }; val waiting = mutableListOf<Paid>(); val done = mutableListOf<String>(); var bought = ""
        override suspend fun prices(ids: List<String>) = ids.associateWith { val n = it.last().digitToInt(); val rs = listOf(999L, 1799, 2499, 2999)[n - 1] / (if (it.startsWith("again")) 2 else 1); Price("₹" + "%,d".format(rs), rs * 1_000_000) }
        override suspend fun pay(from: android.app.Activity, id: String, account: String, what: String): List<Paid>? { bought = "$id $what ${account.length}"; return next()?.also { waiting += it } }
        override suspend fun open() = waiting.toList()
        override suspend fun done(p: Paid) { waiting -= p; done += p.token } }
    private val soon = System.currentTimeMillis() / 1000 + 181 * 86400L
    private class Gatekeeper(var mine: Mine, val buy: (String) -> Map<String, Own>) { var down = false; val asked = mutableListOf<String>()
        suspend fun ask(how: String, path: String, pass: String?, body: String?): Pair<Int, String> { if (down) throw java.io.IOException("no net"); asked += "$how $path"
            if (pass == null) return 200 to JSON.encodeToString(Mine(sale = mine.sale)); when (path) { "/buy" -> mine = mine.copy(has = mine.has + buy(body!!)); "/here" -> if (mine.left == 0) return 429 to "{}" else mine = mine.copy(phone = "here", left = mine.left - 1)
                "/swap" -> { val o = JSON.parseToJsonElement(body!!).let { it as kotlinx.serialization.json.JsonObject }; val a = o["from"].toString().trim('"'); val b = o["to"].toString().trim('"'); mine = mine.copy(has = mine.has - a + (b to mine.has.getValue(a).copy(swap = false))) } }
            return 200 to JSON.encodeToString(mine) } }
    @Test fun buyingTwoSubjects() {
        val door = Fake().apply { who = "asha@example.com" }; val play = Play(); val g = Gatekeeper(Mine("K7F3QDX", listOf("abm", "brbl", "ppb"))) { mapOf("abm" to Own(soon, true), "brbl" to Own(soon, true)) }
        val st = Store(CONTENT, Saved(course = "abm", t = 1)); val me = Account(st, door); val purse = Purse(); val shop = Shop(purse, me, play, g::ask); ui.setContent { Look { OfficerOS(st, me, shop = shop) } }; ui.waitForIdle()
        shot("a0_offer"); tap("Open all of ABM"); shot("a1_shop"); ui.onNodeWithText("Banking Regulations and Business Laws", substring = true).performClick(); shot("a2_two"); ui.onNodeWithText("₹199 less than one by one").assertExists()
        tap("Pay ₹1,799"); ui.waitForIdle(); Assert.assertEquals("subjects_2 abm.brbl 64", play.bought); ui.onNodeWithText("Pay ₹1,799").assertExists(); Assert.assertTrue("closing Google's window buys nothing", purse.now().isEmpty())
        // UPI: not confirmed yet, then it arrives by itself
        play.next = { listOf(Paid("d", "s", true, "t1")) }; tap("Pay ₹1,799"); shot("a3_pending"); Assert.assertTrue(purse.now().isEmpty()); Assert.assertTrue("POST /buy" !in g.asked); play.waiting[0] = Paid("d", "s", false, "t1"); ui.runOnIdle { play.late() }; ui.waitForIdle()
        Assert.assertEquals(setOf("abm", "brbl"), purse.now()); Assert.assertEquals(listOf("t1"), play.done); tap("Back to Today"); shot("a4_today"); ui.onNodeWithText("Open all of ABM").assertDoesNotExist()
        ui.onNodeWithContentDescription("You and settings").performClick(); ui.onNode(hasScrollToNodeAction()).performScrollToIndex(3); shot("a5_you"); ui.onNode(hasScrollToNodeAction()).performScrollToNode(hasText("Add a subject")); tap("Add a subject"); shot("a6_yours")
        ui.onNode(hasScrollToNodeAction()).performScrollToNode(hasText("Yours")); ui.onNode(hasScrollToNodeAction()).performTouchInput { swipeUp() }; ui.onAllNodesWithText("Change this subject")[0].performClick(); ui.waitForIdle(); shot("a7_change"); ui.onAllNodesWithText("Principles and Practices of Banking").onLast().performClick(); ui.waitForIdle(); shot("a8_sure"); tap("Change it"); ui.waitForIdle(); Assert.assertTrue("ppb" in purse.now() && purse.now().size == 2)
    }
    @Test fun paidButOurServerIsAway() {
        val door = Fake().apply { who = "a" }; val play = Play(); val g = Gatekeeper(Mine("K", listOf("abm"))) { mapOf("abm" to Own(soon)) }; val st = Store(CONTENT, Saved(course = "abm", t = 1)); val me = Account(st, door); val shop = Shop(Purse(), me, play, g::ask)
        ui.setContent { Look { OfficerOS(st, me, shop = shop, first = listOf(Screen.Today, Screen.Shop("abm"))) } }; ui.waitForIdle(); play.next = { g.down = true; listOf(Paid("d", "s", false, "t9")) }; tap("Pay ₹999"); ui.waitForIdle(); shot("a9_safe"); ui.onNodeWithText("Your payment is safe.", substring = true).assertExists(); Assert.assertTrue("not handed over yet", play.done.isEmpty()); ui.onNodeWithText("Pay ₹999").assertDoesNotExist()
        g.down = false; kotlinx.coroutines.runBlocking { shop.refresh() }; Assert.assertEquals(listOf("t9"), play.done); Assert.assertTrue(shop.purse.open("abm"))
    }
    @Test fun anotherPhoneAndTheEnd() {
        val door = Fake().apply { who = "a" }; val g = Gatekeeper(Mine("K7F3QDX", listOf("abm", "ppb"), mapOf("abm" to Own(soon)), "other", 1)) { mapOf("abm" to Own(soon)) }; val st = Store(CONTENT, Saved(course = "abm", t = 1)); val me = Account(st, door); val purse = Purse(); val shop = Shop(purse, me, Play(), g::ask)
        ui.setContent { Look { OfficerOS(st, me, shop = shop) } }; ui.waitForIdle(); shot("b0_other_phone"); tap("Use ABM on this phone"); ui.onNodeWithText("Use ABM on this phone").assertDoesNotExist(); Assert.assertEquals("here", purse.mine.phone)
        ui.runOnIdle { shop.elsewhere() }; g.mine = g.mine.copy(left = 0, phone = "other"); tap("Use ABM on this phone"); ui.waitForIdle(); ui.onNodeWithText("three times", substring = true).assertExists(); shot("b1_too_many")
        val end = System.currentTimeMillis() / 1000 + 9 * 86400; ui.runOnIdle { purse.set(Mine("K", listOf("abm", "ppb"), mapOf("abm" to Own(end)), "here")) }; shot("b2_ends"); tap("ABM closes on ${day(end)}"); shot("b3_again"); ui.onNodeWithText("50% less than the first time").assertExists(); ui.onNodeWithText("Principles and Practices of Banking").assertDoesNotExist()
    }
    @Test fun aLockedClass() {
        val c = CONTENT.copy(courses = CONTENT.courses.map { k -> if (k.id == "abm") k.copy(classes = k.classes.mapIndexed { i, z -> if (i < 3) z.copy(s = "abm/" + z.id.substringAfter('.'), on = "2027-01-01T00:00:00Z", len = 1500) else z }) else k }); val two = c.courses.first { it.id == "abm" }.classes[1].id
        val st = Store(c, Saved(course = "abm", t = 1)); val g = Gatekeeper(Mine(sale = listOf("abm"))) { emptyMap() }; val me = Account(st, Fake()); val shop = Shop(Purse(), me, Play(), g::ask)
        ui.setContent { Look { OfficerOS(st, me, shop = shop, first = listOf(Screen.Today, Screen.Classes, Screen.Lesson(two))) } }; ui.waitForIdle(); shot("b4_locked"); tap("Open ABM"); ui.onNodeWithText("Sign in to go on").assertExists(); shot("b5_sign_in_first"); ui.onNodeWithContentDescription("Back").performClick(); ui.onNodeWithContentDescription("Back").performClick(); shot("b6_classes"); ui.onNodeWithText("free sample", substring = true).assertExists()
    }
    @Test fun nothingOnSaleNoShop() { val st = open(Saved(course = "abm", t = 1)); ui.onNodeWithText("Open all of ABM").assertDoesNotExist(); ui.onNodeWithContentDescription("You and settings").performClick(); ui.onNodeWithText("Your subjects").assertDoesNotExist() }
    @Test @Config(qualifiers = "w320dp-h568dp-night-xhdpi", fontScale = 1.3f) fun shopOnASmallPhone() { val st = Store(CONTENT, Saved(t = 1)); val me = Account(st, Fake().apply { who = "a" }); val g = Gatekeeper(Mine("K", CONTENT.courses.map { it.id })) { emptyMap() }
        ui.setContent { Look { OfficerOS(st, me, shop = Shop(Purse(), me, Play(), g::ask), first = listOf(Screen.Today, Screen.Shop("abm"))) } }; shot("b7_small_shop"); ui.onNode(hasScrollToNodeAction()).performTouchInput { swipeUp() }; shot("b8_small_shop_end") }
    @Test fun accountAndSettings() {
        val far = Saved(seen = mapOf("A00" to Seen(0, true, 5)), t = 5); val door = Fake(JSON.encodeToString(Saved.serializer(), far)); val st = Store(CONTENT, Saved(seen = mapOf("A05" to Seen(700, false, 9)), t = 9)); val me = Account(st, door)
        ui.setContent { Look(st.s.prefs) { OfficerOS(st, me) } }
        ui.onNodeWithContentDescription("You and settings").performClick(); shot("60_you"); tap("Sign in"); ui.onNodeWithContentDescription("98765 43210").performTextInput("+91 98765 43210"); shot("61_number"); tap("Send the code"); shot("62_code")
        ui.onNodeWithContentDescription("Six digits").performTextInput("111111"); ui.waitForIdle(); shot("63_wrong"); ui.onNodeWithContentDescription("Six digits").performTextReplacement("123456"); ui.waitForIdle(); shot("64_signed_in")
        Assert.assertEquals("+919876543210", me.who); Assert.assertTrue(st.seen("A00").done); Assert.assertEquals(700, st.seen("A05").at); Assert.assertTrue("A05" in door.cloud!!)
        tap("Skip"); for (t in listOf("Sand", "Mist", "Ocean", "Night", "Paper")) { ui.onNodeWithContentDescription(t).performClick(); shot("65_$t") }; Assert.assertEquals("paper", st.s.prefs.theme)
        ui.onNode(hasScrollToNodeAction()).performScrollToIndex(2); shot("66_study"); ui.onNode(hasScrollToNodeAction()).performScrollToIndex(4); shot("67_end"); tap("Sign out"); shot("68_sure"); ui.onAllNodes(hasText("Sign out") and hasClickAction()).onLast().performClick(); ui.waitForIdle(); Assert.assertNull(me.who); Assert.assertTrue(st.s.seen.isEmpty()); Assert.assertTrue("A05" in door.cloud!!)
    }
    /** 30 Dec 2026, on the owner's phone: the sign-in screen closed at once and stopped its own download, so a cleared phone came back empty. */
    @Test fun progressComesBackOnACleanPhone() {
        val far = Saved(seen = mapOf("A01" to Seen(235, false, 5)), prefs = Prefs(name = "Asha"), t = 5); val door = Fake(JSON.encodeToString(Saved.serializer(), far)); door.wait = kotlinx.coroutines.CompletableDeferred()
        val st = Store(CONTENT, Saved()); st.edit { it.copy(prefs = it.prefs.copy(theme = "ocean")) }; val me = Account(st, door)
        ui.setContent { Look(st.s.prefs) { OfficerOS(st, me) } }
        ui.onNodeWithContentDescription("You and settings").performClick(); tap("Sign in"); ui.onNodeWithContentDescription("98765 43210").performTextInput("9876543210"); tap("Send the code"); ui.onNodeWithContentDescription("Six digits").performTextInput("123456"); ui.waitForIdle()
        Assert.assertTrue("Nothing may say the progress is safe before it is here", ui.onAllNodesWithText("Your progress is safe in your account.").fetchSemanticsNodes().isEmpty())
        door.wait!!.complete(Unit); ui.waitForIdle(); shot("69_back")
        Assert.assertEquals("+919876543210", me.who); Assert.assertEquals(235, st.seen("A01").at); Assert.assertEquals("Asha", st.s.prefs.name); Assert.assertTrue("A01" in door.cloud!!)
    }
    /** 30 Dec 2026, the owner again: signed in, studied for a minute, cleared the app at once. Only what was there at sign-in had been saved, and the app said "safe". */
    @Test fun studyIsSavedWithinSeconds() {
        val door = Fake(); val st = Store(CONTENT, Saved()); val me = Account(st, door); ui.setContent { Look { OfficerOS(st, me, listOf(Screen.Today, Screen.You)) } }
        tap("Sign in"); ui.onNodeWithContentDescription("98765 43210").performTextInput("9876543210"); tap("Send the code"); ui.onNodeWithContentDescription("Six digits").performTextInput("123456"); ui.waitForIdle(); ui.onNodeWithContentDescription("Your name").performTextInput("Asha"); tap("Done")
        fun safe() = ui.onAllNodesWithText("Your progress is safe in your account.").fetchSemanticsNodes().isNotEmpty()
        Assert.assertTrue(safe()); st.at("A00", 1393); ui.waitForIdle(); Assert.assertFalse("Not safe before it is saved", safe())
        me.tick(100_000); ui.waitForIdle(); me.tick(104_000); ui.waitForIdle(); Assert.assertTrue(safe()); Assert.assertTrue("1393" in door.cloud!!)
        val n = door.saves; for (k in 1..15) { st.at("A00", 1393 + 4 * k); me.tick(104_000 + 4_000L * k); ui.waitForIdle() }; Assert.assertEquals("A playing class: once a minute", n + 1, door.saves)
        door.down = true; st.at("A00", 2000); me.tick(230_000); ui.waitForIdle(); Assert.assertFalse(safe()); ui.onNodeWithText("Not saved to your account yet. It will try again by itself.").assertExists()
        door.down = false; me.tick(292_000); ui.waitForIdle(); Assert.assertTrue(safe())
        door.cloud = JSON.encodeToString(Saved.serializer(), Saved(seen = mapOf("B01" to Seen(9, true, 1)), t = 1)); door.stamp++; st.done("A02", true); me.tick(296_000); me.tick(300_000); ui.waitForIdle(); Assert.assertTrue("Another phone's work is joined, not written over", "B01" in door.cloud!! && "A02" in door.cloud!! && st.seen("B01").done)
        val back = Store(CONTENT, Saved()); val two = Account(back, door); ui.runOnIdle { two.sync(true) }; Assert.assertTrue("2000" in door.cloud!!)
    }
    /** A new student who skips: one tap to Today, and no more about signing in until there is something to keep. */
    @Test fun newStudent() {
        val st = Store(CONTENT, Saved()); val me = Account(st, Fake(asksGoogle = true)); ui.setContent { Look(st.s.prefs) { OfficerOS(st, me, listOf(Screen.Welcome)) } }
        shot("80_welcome"); Assert.assertEquals("Not begun until a tap", 0L, st.s.t); tap("Skip for now"); shot("83_today"); ui.onNodeWithText("Start with this class").assertExists(); Assert.assertTrue(st.s.t > 0); ui.onNodeWithText("Keep your progress safe").assertDoesNotExist()
        st.done("A00", true); shot("84_keep"); tap("Not now"); ui.onNodeWithText("Keep your progress safe").assertDoesNotExist()
        Assert.assertFalse(st.askToKeep(today() + 13)); Assert.assertTrue(st.askToKeep(today() + 14)); st.notNow(); st.notNow(); Assert.assertFalse(st.askToKeep(today() + 999))
    }
    @Test fun offersAfterAClass() { open(Saved(seen = mapOf("A00" to Seen(0, true, 1)), t = 1)); shot("92_bell"); tap("Not now"); ui.onNodeWithText("Study at the same time every day?").assertDoesNotExist() }
    @Test fun tenLeadsToAClass() {
        val st = Store(CONTENT, Saved()); st.start("ten"); val q = st.questions(st.run("ten")!!); q.forEachIndexed { i, x -> st.answer("ten", i) { it.copy(v = if (i < 6) (if (x.typed) x.show else "${x.a}") else if (x.typed) "1" else "${(x.a + 1) % 4}", sure = true) } }; st.finish("ten")
        ui.setContent { Look { OfficerOS(st, first = listOf(Screen.Today, Screen.Tests, Screen.Result("ten"))) } }; shot("93_watch_next"); ui.onNode(hasText("Watch next:", substring = true) and hasClickAction()).performClick(); shot("94_that_class")
    }
    @Test fun newStudentWithTen() { val st = Store(CONTENT, Saved(exam = today() + 150)); ui.setContent { Look { OfficerOS(st, first = listOf(Screen.Welcome)) } }; tap("Start learning"); shot("86_pace"); tap("Studied this before?"); shot("87_ten"); Assert.assertNotNull(st.run("ten")) }
    @Test fun oldStudentNewPhone() {
        val far = Saved(seen = mapOf("A01" to Seen(235, false, 5)), prefs = Prefs(theme = "ocean"), t = 5); val st = Store(CONTENT, Saved()); val me = Account(st, Fake(JSON.encodeToString(Saved.serializer(), far))); ui.setContent { Look(st.s.prefs) { OfficerOS(st, me, listOf(Screen.Welcome)) } }
        tap("I already have an account"); ui.onNodeWithContentDescription("98765 43210").performTextInput("9876543210"); tap("Send the code"); ui.onNodeWithContentDescription("Six digits").performTextInput("123456"); shot("88_name"); ui.onNodeWithContentDescription("Your name").performTextInput("Asha"); tap("Done"); shot("89_carry_on")
        Assert.assertEquals(235, st.seen("A01").at); Assert.assertEquals("ocean", st.s.prefs.theme); Assert.assertEquals("Asha", st.s.prefs.name); ui.onNodeWithText("Carry on from here").assertExists()
    }
    /** Google on the first page: a closed window says nothing, a failure says why, and a sign-in lands on Today with the old progress. */
    @Test fun googleOnTheWelcome() {
        val far = Saved(seen = mapOf("A01" to Seen(235, false, 5)), t = 5); val door = Fake(JSON.encodeToString(Saved.serializer(), far), true); val st = Store(CONTENT, Saved()); val me = Account(st, door); ui.setContent { Look { OfficerOS(st, me, listOf(Screen.Welcome)) } }
        door.says = "No Google account was found on this phone."; tap("Continue with Google"); shot("81_welcome_failed"); ui.onNodeWithText(door.says).assertExists(); Assert.assertEquals(0L, st.s.t); door.says = ""
        tap("Sign in with mobile number"); ui.onNodeWithText("Your mobile number").assertExists(); ui.onNodeWithContentDescription("Back").performClick()
        tap("Continue with Google"); shot("82_welcome_in"); Assert.assertEquals("Asha", st.s.prefs.name); Assert.assertEquals(235, st.seen("A01").at); ui.onNodeWithText("Carry on from here").assertExists()
    }
    @Test @Config(qualifiers = "w393dp-h873dp-night-xxhdpi") fun welcomeAtNight() { val st = Store(CONTENT, Saved()); ui.setContent { Look { OfficerOS(st, Account(st, Fake(asksGoogle = true)), listOf(Screen.Welcome)) } }; shot("79_welcome_night"); tap("Skip for now"); shot("79b_today_night") }
    /** Google is the main way in, the phone code the second. */
    @Test fun googleFirst() {
        val far = Saved(seen = mapOf("A01" to Seen(235, false, 5)), t = 5); val door = Fake(JSON.encodeToString(Saved.serializer(), far), true); val st = Store(CONTENT, Saved(seen = mapOf("A05" to Seen(700, false, 9)), t = 9)); val me = Account(st, door)
        ui.setContent { Look(st.s.prefs) { OfficerOS(st, me, listOf(Screen.Today, Screen.You)) } }
        tap("Sign in"); shot("95_google"); door.says = "No Google account was found on this phone."; tap("Continue with Google"); ui.onNodeWithText(door.says).assertExists(); Assert.assertNull(me.who); door.says = ""
        tap("Use my mobile number"); ui.onNodeWithText("Your mobile number").assertExists(); ui.onNodeWithText("No Google account was found on this phone.").assertDoesNotExist(); ui.onNodeWithContentDescription("Back").performClick()
        tap("Continue with Google"); shot("96_google_in"); Assert.assertEquals("asha@example.com", me.who); Assert.assertEquals("Asha", st.s.prefs.name); Assert.assertEquals(235, st.seen("A01").at); Assert.assertEquals(700, st.seen("A05").at); ui.onNodeWithText("asha@example.com").assertExists()
        ui.onNode(hasScrollToNodeAction()).performScrollToIndex(3); ui.onNodeWithText("Add Google sign-in").assertDoesNotExist()
    }
    /** Someone who came by phone code adds Google and stays in the same account. */
    @Test fun phoneThenGoogle() {
        val door = Fake(asksGoogle = true); val st = Store(CONTENT, Saved(prefs = Prefs(name = "Ravi"))); val me = Account(st, door); ui.setContent { Look { OfficerOS(st, me, listOf(Screen.Today, Screen.You)) } }
        tap("Sign in"); tap("Use my mobile number"); ui.onNodeWithContentDescription("98765 43210").performTextInput("9876543210"); tap("Send the code"); ui.onNodeWithContentDescription("Six digits").performTextInput("123456"); ui.waitForIdle(); st.at("A00", 500)
        ui.onNode(hasScrollToNodeAction()).performScrollToIndex(3); shot("97_add_google"); door.says = "That Google account already has its own OfficerOS account."; tap("Add Google sign-in"); ui.onNodeWithText(door.says).assertExists(); Assert.assertEquals("+919876543210", me.who)
        door.says = ""; tap("Add Google sign-in"); ui.onNodeWithText("Add Google sign-in").assertDoesNotExist(); Assert.assertEquals("asha@example.com", me.who); Assert.assertEquals("Ravi", st.s.prefs.name); Assert.assertEquals(500, st.seen("A00").at)
    }
    @Test @Config(qualifiers = "w320dp-h568dp-night-xhdpi", fontScale = 1.3f) fun googleOnASmallPhoneAtNight() { val st = Store(CONTENT, Saved()); ui.setContent { Look { OfficerOS(st, Account(st, Fake(asksGoogle = true)), listOf(Screen.Today, Screen.SignIn())) } }; shot("98_small_google") }
    @Test @Config(qualifiers = "w320dp-h568dp-xhdpi", fontScale = 1.3f) fun welcomeOnASmallPhone() { val st = Store(CONTENT, Saved()); ui.setContent { Look { OfficerOS(st, Account(st, Fake(asksGoogle = true)), listOf(Screen.Welcome)) } }; shot("90_small_welcome") }
    @Test fun themes() { val st = open(Saved(seen = mapOf("A05" to Seen(700, false, 1)), prefs = Prefs(theme = "sand", name = "Asha"))); for (t in SHADES.keys) { st.edit { it.copy(prefs = it.prefs.copy(theme = t)) }; shot("70_$t") } }
}
