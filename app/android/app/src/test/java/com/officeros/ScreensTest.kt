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
    private fun open(s: Saved = Saved(), vararg at: Screen) = Store(CONTENT, s).also { st -> ui.setContent { Look { OfficerOS(st, listOf(Screen.Today) + at) } } }
    private fun tap(t: String) { ui.onNode(hasText(t) and hasAnyAncestor(hasClickAction()) or (hasText(t) and hasClickAction()), useUnmergedTree = false).performClick(); ui.waitForIdle() }

    @Test fun firstDay() { open(); shot("01_today"); tap("Classes"); shot("02_classes"); ui.onNodeWithContentDescription("Module D, Balance sheet").performClick(); shot("03_module_d"); tap("Tests"); shot("04_tests"); tap("Dearer"); shot("05_warm"); tap("Revise"); shot("06_revise") }
    @Test fun aClass() { open(Saved(seen = mapOf("A05" to Seen(700, false, 1))), Screen.Lesson("A05")); shot("10_class"); tap("Mark finished"); shot("11_class_done"); ui.onNode(hasText(plural(CONTENT.deck["A05"]!!.size, "card"))).performClick(); shot("12_card"); tap("Show the answer"); shot("13_card_open")
        ui.onNode(hasText("I knew it") and hasClickAction()).performClick(); shot("14_card_next") }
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
        ui.setContent { Look { OfficerOS(st, listOf(Screen.Today, Screen.Tests, Screen.Result("full"))) } }; shot("30_result"); ui.onNode(hasScrollToNodeAction()).performScrollToIndex(5); shot("31_result_list")
        ui.onNodeWithContentDescription("Back").performClick(); shot("32_tests_after"); tap("Today"); shot("33_today_after"); tap("Revise"); shot("34_revise_after"); ui.onNodeWithText("Start with 20").performClick(); shot("35_missed_card")
    }
    @Test @Config(qualifiers = "w320dp-h640dp-xhdpi", fontScale = 1.3f) fun smallPhoneLargeLetters() { open(Saved(seen = mapOf("A05" to Seen(700, false, 1)))); shot("40_small_today"); tap("Tests"); shot("41_small_tests"); tap("Classes"); shot("42_small_classes") }
}
