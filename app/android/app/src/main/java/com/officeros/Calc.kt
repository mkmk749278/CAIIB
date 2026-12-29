package com.officeros

import java.math.BigDecimal
import java.math.RoundingMode
import kotlin.math.abs
import kotlin.math.sqrt
import kotlin.math.truncate

/** The calculator IIBF allows: basic, 12 digits, works left to right, + − × ÷ % √ Tax+ Tax−. Same behaviour as app/mock/calc.js. */
class Calc {
    val tax = 18
    var shown = "0"; private set
    private var acc = 0.0
    private var op: String? = null
    private var fresh = true
    private var err = false
    val value get() = shown.toDoubleOrNull() ?: 0.0

    private fun clear() { shown = "0"; op = null; fresh = true; err = false }

    private fun set(n: Double) {
        if (n.isNaN() || n.isInfinite() || abs(n) >= 1e12) { err = true; shown = "Error" } else {
            val whole = BigDecimal(truncate(abs(n))).toPlainString().length
            val d = BigDecimal(n).setScale(maxOf(0, 12 - whole), RoundingMode.HALF_UP)
            shown = if (d.signum() == 0) "0" else d.stripTrailingZeros().toPlainString()
        }
        fresh = true
    }

    private fun work(a: Double, op: String, b: Double) = when (op) { "+" -> a + b; "−" -> a - b; "×" -> a * b; else -> a / b }

    fun press(k: String) {
        if (k == "AC") return clear()
        if (err) return
        val o = op
        when (k) {
            "." -> if (fresh) { shown = "0."; fresh = false } else if ('.' !in shown) shown += "."
            "⌫" -> if (!fresh) shown = if (shown.length > 1) shown.dropLast(1) else "0"
            "√" -> set(sqrt(value))
            "TAX+" -> set(value * (1 + tax / 100.0))
            "TAX−" -> set(value / (1 + tax / 100.0))
            "%" -> {
                val v = value
                set(when (o) { null -> v / 100; "×" -> acc * v / 100; "÷" -> acc / v * 100; else -> work(acc, o, acc * v / 100) })
                op = null
            }
            "+", "−", "×", "÷" -> { if (o != null && !fresh) set(work(acc, o, value)); if (err) return; acc = value; op = k; fresh = true }
            "=" -> { if (o != null) set(work(acc, o, value)); op = null; fresh = true }
            else -> if (fresh) { shown = k; fresh = false } else if (shown.count(Char::isDigit) < 12) shown = if (shown == "0") k else shown + k
        }
    }

    companion object {
        val KEYS = listOf("AC", "⌫", "√", "%", "TAX−", "TAX+", "÷", "×", "7", "8", "9", "−", "4", "5", "6", "+", "1", "2", "3", "=", "0", ".")
        /** The display with thousands separated. */
        fun lcd(s: String): String {
            val m = Regex("^(-?)(\\d+)(.*)$").find(s) ?: return s
            return m.groupValues[1] + m.groupValues[2].reversed().chunked(3).joinToString(",").reversed() + m.groupValues[3]
        }
    }
}
