window.ABM_A17_CHAPTERS = window.ABM_A17_CHAPTERS || {};
window.ABM_A17_CHAPTERS[3] = [
  {
    "kind": "question",
    "heading": "Godavari Bank Case — Q1: Standard Error",
    "question": "Rajahmundry: Bhaskar, Anuradha & Madhukar",
    "question2": "n = 64 accounts, x̄ = ₹ 50 lakh, σ = ₹ 12 lakh",
    "question2At": 1476.2,
    "question3": "Q1: Compute Standard Error of the mean",
    "question3At": 1497.04,
    "hold": {
      "start": 1502.859,
      "end": 1512.86,
      "dur": 10
    },
    "revealAt": 1513.04,
    "answer": "SE = 12 / √64 = 12 / 8 = ₹ 1.50 lakh",
    "answerTone": "gold",
    "t0": 1467.88,
    "t1": 1521.86
  },
  {
    "kind": "question",
    "heading": "Godavari Bank Case — Q2: 95% CI",
    "question": "x̄ = ₹ 50 lakh, SE = ₹ 1.50 lakh (Z not given)",
    "question2": "Q2: Calculate the 95% Confidence Interval",
    "question2At": 1522.46,
    "hold": {
      "start": 1533.159,
      "end": 1548.16,
      "dur": 15
    },
    "revealAt": 1548.64,
    "answer": "Z = 1.96; ME = 1.96 × 1.50 = ₹ 2.94 lakh",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1549.24,
        "text": "95% CI: ₹ 47.06 lakh to ₹ 52.94 lakh"
      }
    ],
    "t0": 1521.86,
    "t1": 1564.7
  },
  {
    "kind": "question",
    "heading": "Godavari Bank Case — Q3: Raise to 99%",
    "question": "Raise confidence from 95% to 99% (n = 64)",
    "question2": "Q3: Effect on SE & width? New ME and 99% CI?",
    "question2At": 1565.3,
    "hold": {
      "start": 1579.409,
      "end": 1594.41,
      "dur": 15
    },
    "revealAt": 1594.62,
    "answer": "SE stays ₹ 1.50 lakh; interval gets WIDER",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1595.22,
        "text": "ME = 2.58 × 1.50 = ₹ 3.87 lakh"
      },
      {
        "t": 1595.82,
        "text": "99% CI: ₹ 46.13 lakh to ₹ 53.87 lakh"
      }
    ],
    "t0": 1564.7,
    "t1": 1614.82
  },
  {
    "kind": "question",
    "heading": "Godavari Bank Case — Q4: Mobile Banking CI",
    "question": "Madhukar: 260 of 400 customers active",
    "question2": "Q4: Compute SE(p) and 95% CI",
    "question2At": 1615.42,
    "hold": {
      "start": 1627.529,
      "end": 1652.53,
      "dur": 25
    },
    "revealAt": 1652.82,
    "answer": "p = 260 / 400 = 0.65; q = 0.35",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1671.82,
        "text": "SE = √(0.65 × 0.35 / 400) = 0.02385"
      },
      {
        "t": 1677.82,
        "text": "ME = 1.96 × 0.02385 = 4.67%"
      },
      {
        "t": 1678.42,
        "text": "95% CI: 60.33% to 69.67%"
      }
    ],
    "t0": 1614.82,
    "t1": 1698.16
  },
  {
    "kind": "question",
    "heading": "Godavari Bank Case — Q5: Sample Size",
    "question": "95% CI, ME ≤ 2% (0.02), worst-case p = 0.50",
    "question2": "Q5: How many customers must Madhukar survey?",
    "question2At": 1698.76,
    "hold": {
      "start": 1716.219,
      "end": 1731.22,
      "dur": 15
    },
    "revealAt": 1731.44,
    "answer": "1.96 × 0.5 / 0.02 = 49",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1732.04,
        "text": "49 × 49 = 2,401 customers (exact)"
      }
    ],
    "t0": 1698.16,
    "t1": 1757.18
  },
  {
    "kind": "mindMap",
    "heading": "ABM A17 — Three-Point Closing Recall",
    "center": "Conf. Int.",
    "branches": [
      {
        "t": 1782.14,
        "label": "Z & Width",
        "body": "1.645, 1.96, 2.58; wider, SE same",
        "tone": "gold",
        "ask": "3 Z values & effect of higher conf.?",
        "askAt": 1757.18
      },
      {
        "t": 1818.28,
        "label": "t & Round Up",
        "body": "t (df=n−1); always round UP -> 601",
        "tone": "teal",
        "ask": "n<30 σ unknown? Round 600.25?",
        "askAt": 1796.26
      },
      {
        "t": 1846.44,
        "label": "Backwards & Err",
        "body": "Half sum & gap; Type I error",
        "tone": "coral",
        "ask": "Recover x̄, ME? Reject true H₀?",
        "askAt": 1829.4
      }
    ],
    "doneAt": 1846.44,
    "hold": {
      "start": 1769.849,
      "end": 1781.85,
      "dur": 12
    },
    "t0": 1757.18,
    "t1": 1858.44,
    "hubTitle": "Conf. Int."
  },
  {
    "kind": "safeEnd",
    "title": "Two Slips & Tonight's Homework",
    "body": "Trap 1: never use 1.645 for 95% two-sided CI",
    "cues": [
      {
        "t": 1863.8,
        "text": "Trap 2: always round sample size UP"
      },
      {
        "t": 1868.44,
        "text": "Homework: 95% CI ₹ 38L to ₹ 46L -> x̄ & ME?"
      },
      {
        "t": 1886.06,
        "text": "Next time: two columns side by side"
      }
    ],
    "tone": "gold",
    "t0": 1858.44,
    "t1": 1888.859
  },
  {
    "kind": "safeEnd",
    "isBrand": true,
    "t0": 1888.859,
    "sub2At": 1890.36,
    "tone": "gold",
    "t1": 1892.017
  }
];
