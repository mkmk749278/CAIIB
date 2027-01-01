package com.officeros

import android.content.Context
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.*
import androidx.compose.foundation.text.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.*
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.*
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.platform.*
import androidx.compose.ui.semantics.*
import androidx.compose.ui.text.input.*
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.*
import kotlinx.serialization.Serializable
import java.io.File

/** One class that fits the words, and the place in it: a chapter ([at] seconds), or the line that holds them. */
data class Hit(val course: Course, val k: Clazz, val line: String = "", val at: Int = -1)
private val CUT = Regex("[^a-z0-9]+")
private val SMALL = setOf("of", "the", "a", "an", "and", "in", "on", "for", "to", "is", "what")
private fun words(t: String) = t.lowercase().replace("’", "").replace("'", "").split(CUT).filter { it.isNotEmpty() && it !in SMALL }
/** Every word must begin a word of the text ("lett cred" finds letters of credit). */
private fun fits(ways: List<List<String>>, t: String) = words(t).let { w -> ways.any { want -> want.all { x -> w.any { if (x.length < 3) it == x || it == x + "s" else it.startsWith(x) } } } }
/** The same words with a short form written out, and the other way round ([Setup.same]: "lc" → "letter credit"). */
private fun ways(want: List<String>, same: Map<String, String>) = listOf(want) + same.mapNotNull { (short, long) -> val l = words(long)
    if (short in want) want - short + l else if (l.all { x -> want.any { it.length > 3 && (it.startsWith(x) || x.startsWith(it)) } }) want.filter { w -> l.none { w.length > 3 && (w.startsWith(it) || it.startsWith(w)) } } + short else null }

/** Classes by title, then by chapter, then by what they cover and their cards; the subject [first] before the others, open classes before those still being made. */
fun find(c: Content, cards: List<CardText>, text: String, first: String, most: Int = 40): List<Hit> {
    val typed = words(text); if (typed.isEmpty() || typed.size == 1 && typed[0].length < 2) return emptyList(); val want = ways(typed, c.setup.same)
    val deck = cards.groupBy { it.c }; val bfm = Course("bfm", "CAIIB", "BFM", "Bank Financial Management", c.modules, c.classes); val out = ArrayList<Triple<Int, Int, Hit>>()
    for (s in listOf(bfm) + c.courses) for (k in s.classes) {
        val ch = k.ch.firstOrNull { fits(want, it.t) }
        val (rank, hit) = when {
            fits(want, k.t) -> 0 to Hit(s, k, ch?.t.orEmpty(), ch?.at ?: -1)
            ch != null -> 1 to Hit(s, k, ch.t, ch.at)
            else -> (k.pts.firstOrNull { fits(want, it) } ?: deck[k.id]?.firstOrNull { fits(want, it.q + " " + it.a) }?.q)?.let { 2 to Hit(s, k, it) } ?: continue
        }
        out += Triple((if (s.id == first) 0 else 1) + (if (k.out()) 0 else 2), rank, hit)
    }
    return out.sortedWith(compareBy({ it.first }, { it.second })).take(most).map { it.third }
}

@Composable fun Words(v: String, set: (String) -> Unit, hint: String, modifier: Modifier = Modifier, lines: Int = 1, focus: Boolean = true, go: () -> Unit = {}) {
    val f = remember { FocusRequester() }; if (focus) LaunchedEffect(Unit) { delay(250); runCatching { f.requestFocus() } }
    Row(modifier.fillMaxWidth().clip(R16).background(Panel).padding(16.dp, 14.dp), Arrangement.spacedBy(10.dp)) {
        BasicTextField(v, { set(it.take(600)) }, Modifier.weight(1f).heightIn(min = (24 * lines).dp).focusRequester(f).semantics { contentDescription = hint }, textStyle = T.body.copy(color = Strong), singleLine = lines == 1, cursorBrush = SolidColor(Accent),
            keyboardOptions = KeyboardOptions(KeyboardCapitalization.Sentences, imeAction = if (lines == 1) ImeAction.Search else ImeAction.Default), keyboardActions = KeyboardActions { go() },
            decorationBox = { inside -> Box { if (v.isEmpty()) Text(hint, style = T.body.copy(color = Soft)); inside() } })
    }
}

@Composable fun FindScreen(st: Store, nav: Nav) {
    var t by rememberSaveable { mutableStateOf("") }; var L by remember { mutableStateOf<List<Hit>?>(null) }; val keys = LocalSoftwareKeyboardController.current; val first = st.c.id
    LaunchedEffect(t, st.c) { delay(120); val all = st.all; val cards = all.cards + st.c.cards.filter { first != "bfm" }; L = withContext(Dispatchers.Default) { find(all, cards, t, first) } }
    Page(rememberLazyListState(), 24.dp, top = false) {
        item { Head("Search", back = nav::back) }
        item { Words(t, { t = it }, "A topic, a rule, a short form", Side) { keys?.hide() } }
        val hits = L.orEmpty()
        if (t.isBlank()) item { Column(Side.padding(top = 20.dp)) { Text("Try one of these", Modifier.padding(bottom = 4.dp), style = T.small); listOf("Letter of credit", "CRAR", "Duration", "LRS", "NPA").forEach { x -> Row(Modifier.fillMaxWidth().tap(R12) { t = x }.padding(2.dp, 13.dp)) { Text(x, style = T.bodyM) }; Rule() } } }
        else if (L != null && hits.isEmpty()) item { Text("No class found for these words. Try fewer words, or the short form.", Side.padding(top = 20.dp)) }
        items(hits, { it.course.id + it.k.id }) { h ->
            val out = h.k.out()
            Column(Side) {
                Column(Modifier.fillMaxWidth().then(if (out) Modifier.tap(R12) { keys?.hide(); if (st.c.id != h.course.id) st.course(h.course.id); nav.go(Screen.Lesson(h.k.id, h.at)) } else Modifier).padding(2.dp, 13.dp)) {
                    Text(h.k.t, style = T.bodyM.copy(color = if (out) Strong else Soft)); if (h.line.isNotEmpty() && h.line != h.k.t) Text((if (h.at > 0) mmss(h.at) + "  " else "") + h.line, Modifier.padding(top = 2.dp), style = T.small)
                    Text("${h.course.short} · Module ${h.k.m}, class ${h.k.n}" + if (out) "" else " · being made", Modifier.padding(top = 2.dp), style = T.tiny)
                }
                Rule()
            }
        }
    }
}

/** What a student tells us about a mistake. Kept on the phone until it has reached us (app/stream/worker.js, /word); no name goes with it. */
object Told {
    @Serializable data class Word(val about: String, val what: String, val text: String = "", val app: Int = BuildConfig.VERSION_CODE, val mine: String = "")
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO); private val lock = kotlinx.coroutines.sync.Mutex()
    private fun file(c: Context) = File(c.noBackupFilesDir, "told.json")
    private fun read(c: Context) = runCatching { JSON.decodeFromString<List<Word>>(file(c).readText()) }.getOrDefault(emptyList())
    fun say(c: Context, w: Word) { val x = c.applicationContext; scope.launch { lock.lock(); try { file(x).writeText(JSON.encodeToString((read(x) + w).takeLast(30))) } finally { lock.unlock() }; send(x) } }
    fun again(c: Context) { val x = c.applicationContext; scope.launch { send(x) } }
    private suspend fun send(c: Context) { lock.lock(); try { while (true) { val L = read(c); val w = L.firstOrNull() ?: break; val n = Gate.ask("POST", "/word", null, JSON.encodeToString(w)).first; if (n == 429 || n >= 500) break; file(c).writeText(JSON.encodeToString(L.drop(1))) } } catch (e: java.io.IOException) { } finally { lock.unlock() } }
}
@Composable fun Report(about: String, kinds: List<String>, mine: String = "", close: () -> Unit) = Sheet("Report a mistake", close) {
    val ctx = LocalContext.current; var what by rememberSaveable { mutableStateOf("") }; var t by rememberSaveable { mutableStateOf("") }; var sent by rememberSaveable { mutableStateOf(false) }
    if (sent) { Text("Thank you. We check every report against the rule itself, and mend the class or the question.", Modifier.padding(bottom = 14.dp)); Main("Done", onClick = close); return@Sheet }
    kinds.forEach { k -> Row(Modifier.fillMaxWidth().tap(R12, role = Role.RadioButton, chosen = what == k) { what = k }.padding(2.dp, 13.dp), Arrangement.SpaceBetween, Alignment.CenterVertically) { Text(k, Modifier.weight(1f), style = T.bodyM); if (what == k) Icon(Ic.tick, "Chosen", Modifier.size(22.dp), Accent) }; Rule() }
    Words(t, { t = it }, "What is wrong? (you may leave this empty)", Modifier.padding(top = 14.dp), 3, false)
    Text("It reaches us without your name. Please write no phone number or account number.", Modifier.padding(top = 8.dp, bottom = 14.dp), style = T.tiny)
    if (what.isNotEmpty()) Main("Send") { Told.say(ctx, Told.Word(about, what, t.trim(), mine = mine)); sent = true }
}
