/* The calculator IIBF allows: basic, 12 digits, works left to right, + − × ÷ % √ Tax+ Tax−. */
class Calc {
  constructor() { this.tax = 18; this.clear(); }
  clear() { this.shown = '0'; this.acc = null; this.op = null; this.fresh = true; this.err = false; }
  get value() { return parseFloat(this.shown); }
  fit(n) {
    if (!isFinite(n) || Math.abs(n) >= 1e12) { this.err = true; return 'Error'; }
    const whole = String(Math.trunc(Math.abs(n))).length;
    return String(parseFloat(n.toFixed(Math.max(0, 12 - whole))));
  }
  set(n) { this.shown = this.fit(n); this.fresh = true; }
  work(a, op, b) { return op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b; }
  press(k) {
    if (k === 'AC') return this.clear();
    if (this.err) return;
    if (/^\d$/.test(k)) {
      if (this.fresh) { this.shown = k; this.fresh = false; }
      else if (this.shown.replace(/\D/g, '').length < 12) this.shown = this.shown === '0' ? k : this.shown + k;
    } else if (k === '.') {
      if (this.fresh) { this.shown = '0.'; this.fresh = false; } else if (!this.shown.includes('.')) this.shown += '.';
    } else if (k === '⌫') { if (!this.fresh) this.shown = this.shown.length > 1 ? this.shown.slice(0, -1) : '0'; }
    else if (k === '√') this.set(Math.sqrt(this.value));
    else if (k === 'TAX+') this.set(this.value * (1 + this.tax / 100));
    else if (k === 'TAX−') this.set(this.value / (1 + this.tax / 100));
    else if (k === '%') {
      const v = this.value;
      if (this.op === '×') this.set(this.acc * v / 100);
      else if (this.op === '÷') this.set(this.acc / v * 100);
      else if (this.op) this.set(this.work(this.acc, this.op, this.acc * v / 100));
      else this.set(v / 100);
      this.op = null; this.acc = null;
    } else if ('+−×÷'.includes(k)) {
      if (this.op && !this.fresh) this.set(this.work(this.acc, this.op, this.value));
      this.acc = this.value; this.op = k; this.fresh = true;
    } else if (k === '=') {
      if (this.op) this.set(this.work(this.acc, this.op, this.value));
      this.op = null; this.acc = null; this.fresh = true;
    }
  }
}
if (typeof module !== 'undefined') module.exports = { Calc };
