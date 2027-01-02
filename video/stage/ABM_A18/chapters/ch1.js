window.ABM_A18_CHAPTERS = window.ABM_A18_CHAPTERS || {};
window.ABM_A18_CHAPTERS[1] = [
  {
    "kind": "question",
    "heading": "Homework Check: Backwards CI",
    "question": "Two columns side by side at Alka's desk",
    "question2": "95% CI for branch deposit: ₹ 38 lakh to ₹ 46 lakh",
    "question2At": 16.18,
    "question3": "What were the sample mean and Margin of Error?",
    "question3At": 24.06,
    "hold": {
      "start": 29.71,
      "end": 36.71,
      "dur": 7.0
    },
    "revealAt": 37.1,
    "answer": "Mean = (38 + 46) / 2 = ₹ 42 lakh",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 47.22,
        "text": "Margin of Error = (46 − 38) / 2 = ₹ 4 lakh"
      },
      {
        "t": 56.12,
        "text": "42 ± 4 gives 38 to 46 lakh"
      }
    ],
    "t0": 0,
    "t1": 65.44
  },
  {
    "kind": "cards",
    "heading": "Gomti Bank, Lucknow — Two Columns",
    "cards": [
      {
        "t": 65.44,
        "label": "",
        "big": "Column X",
        "tone": "gold",
        "sub": "Kalpana sends 5 months of data",
        "sub2": "Monthly local marketing spend (₹ lakh)",
        "sub2At": 70.36
      },
      {
        "t": 75.66,
        "label": "",
        "big": "Column Y",
        "tone": "teal",
        "sub": "New retail deposits (₹ crore)",
        "sub2": "Do higher spend & deposits move together?",
        "sub2At": 80.8,
        "sub3": "Measure via dots, r, ranks, and r²",
        "sub3At": 105.06
      }
    ],
    "t0": 65.44,
    "t1": 119.78
  },
  {
    "kind": "cards",
    "heading": "Scatter Diagram: Four Things at a Glance",
    "cards": [
      {
        "t": 119.78,
        "label": "",
        "big": "1. Direction",
        "tone": "teal",
        "sub": "Always plot the dots first (X vs Y)",
        "sub2": "Each month = 1 dot (scatter diagram)",
        "sub2At": 134.28,
        "sub3": "Four clues before any arithmetic",
        "sub3At": 146.12
      },
      {
        "t": 162.0,
        "label": "",
        "big": "2. Strength",
        "tone": "gold",
        "sub": "Top-left to bottom-right = Negative",
        "sub2": "Tight narrow band = Strong linear",
        "sub2At": 169.78,
        "sub3": "Flat horizontal line = No link",
        "sub3At": 181.26
      },
      {
        "t": 202.2,
        "label": "",
        "big": "3–4. Curve/Out",
        "tone": "coral",
        "sub": "Tight U-curve -> r near 0 (trap!)",
        "sub2": "Outlier dot drags r up or down",
        "sub2At": 225.18,
        "sub3": "Plot dots before pressing a key",
        "sub3At": 237.62
      }
    ],
    "t0": 119.78,
    "t1": 248.0
  },
  {
    "kind": "question",
    "heading": "Quick Check: Open Counters vs Wait Time",
    "question": "Y = customer wait time; X = open teller counters",
    "question2": "Dots fall in a tight band, top-left to bottom-right",
    "question2At": 248.6,
    "question3": "What direction and strength does this show?",
    "question3At": 260.56,
    "hold": {
      "start": 264.21,
      "end": 269.21,
      "dur": 5.0
    },
    "revealAt": 269.39,
    "answer": "Strong negative linear link",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 271.92,
        "text": "More counters -> wait time drops steadily"
      }
    ],
    "t0": 248.0,
    "t1": 291.12
  },
  {
    "kind": "list",
    "heading": "Four Rules of Pearson Correlation (r)",
    "items": [
      {
        "t": 291.12,
        "text": "Pearson r: product-moment correlation",
        "tone": "gold"
      },
      {
        "t": 303.96,
        "text": "1. Always −1 ≤ r ≤ +1 (+1.2 is impossible)",
        "tone": "teal"
      },
      {
        "t": 317.22,
        "text": "+1 rising, −1 falling, 0 no linear link",
        "tone": "coral"
      },
      {
        "t": 332.36,
        "text": "2. Unit-free; 3. Symmetric r(X,Y) = r(Y,X)",
        "tone": "gold"
      }
    ],
    "t0": 291.12,
    "t1": 352.84
  },
  {
    "kind": "list",
    "heading": "Rule 4 & Notebook Reminder",
    "items": [
      {
        "t": 352.84,
        "text": "Correlation NEVER proves causation",
        "tone": "gold"
      },
      {
        "t": 357.18,
        "text": "Third factor (festive season) can push both",
        "tone": "teal"
      },
      {
        "t": 369.16,
        "text": "Keep: −1 ≤ r ≤ +1, and correlation ≠ cause",
        "tone": "coral"
      }
    ],
    "t0": 352.84,
    "t1": 386.4
  },
  {
    "kind": "calcSum",
    "heading": "Lucknow 5 Months — Means & Deviations",
    "given": {
      "t": 386.4,
      "text": "X: 2..10 (ΣX=30); Y: 10..28 (ΣY=90), n=5"
    },
    "steps": [
      {
        "t": 392.48,
        "text": "x̄ = 30 / 5 = 6; ȳ = 90 / 5 = 18",
        "tone": "teal"
      },
      {
        "t": 419.1,
        "text": "dx = X − 6 (−4 to +4); dy = Y − 18",
        "tone": "teal"
      },
      {
        "t": 438.78,
        "text": "Σdx² = 40; Σdy² = 198",
        "tone": "teal"
      },
      {
        "t": 452.58,
        "text": "Σ(dx × dy) = 88",
        "tone": "gold"
      }
    ],
    "t0": 386.4,
    "t1": 462.44
  },
  {
    "kind": "calcSum",
    "heading": "Lucknow 5 Months — Computing Pearson r",
    "given": {
      "t": 462.44,
      "text": "Σdx² = 40, Σdy² = 198, Σdx·dy = 88"
    },
    "steps": [
      {
        "t": 466.88,
        "text": "40 × 198 = 7,920",
        "tone": "teal"
      },
      {
        "t": 474.1,
        "text": "√7,920 = 88.9944",
        "tone": "teal"
      },
      {
        "t": 477.2,
        "text": "r = 88 / 88.9944 = +0.9888",
        "tone": "teal"
      },
      {
        "t": 489.84,
        "text": "Very strong positive linear correlation",
        "tone": "gold"
      }
    ],
    "t0": 462.44,
    "t1": 507.58
  },
  {
    "kind": "question",
    "heading": "Your Turn: Training Hours vs Complaints",
    "question": "X (training hrs): 1, 2, 3, 4, 5",
    "question2": "Y (complaints): 10, 9, 6, 4, 1",
    "question2At": 512.66,
    "question3": "Compute Pearson r using the deviation method",
    "question3At": 518.52,
    "hold": {
      "start": 527.63,
      "end": 552.63,
      "dur": 25.0
    },
    "revealAt": 555.22,
    "answer": "x̄ = 15/5 = 3; ȳ = 30/5 = 6",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 563.76,
        "text": "dx: −2..+2; dy: +4..−5 (opposite -> −r)"
      },
      {
        "t": 581.74,
        "text": "Σdx² = 10; Σdy² = 54; Σdx·dy = −23"
      },
      {
        "t": 594.36,
        "text": "√(10 × 54) = √540 = 23.2379"
      },
      {
        "t": 603.34,
        "text": "r = −23 / 23.2379 = −0.9898 (strong −)"
      }
    ],
    "t0": 507.58,
    "t1": 651.4
  },
  {
    "kind": "calcSum",
    "heading": "Shortcut 1: From Covariance & Two SDs",
    "given": {
      "t": 651.4,
      "text": "Cov(X,Y) = 18, σx = 5, σy = 4.5"
    },
    "steps": [
      {
        "t": 622.42,
        "text": "Shortcut 1: r = Cov(X,Y) / (σx × σy)",
        "tone": "teal"
      },
      {
        "t": 663.02,
        "text": "5 × 4.5 = 22.5",
        "tone": "teal"
      },
      {
        "t": 666.82,
        "text": "r = 18 / 22.5 = +0.80",
        "tone": "teal"
      },
      {
        "t": 685.94,
        "text": "Check: |Cov| > σx·σy is impossible",
        "tone": "gold"
      }
    ],
    "t0": 651.4,
    "t1": 693.58
  },
  {
    "kind": "question",
    "heading": "Your Turn: Pearson r from Covariance",
    "question": "Cov(X,Y) = −12.6, σx = 3.5, σy = 6",
    "question2": "Compute Pearson r",
    "question2At": 702.56,
    "hold": {
      "start": 704.031,
      "end": 714.03,
      "dur": 10.0
    },
    "revealAt": 714.3,
    "answer": "3.5 × 6 = 21",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 717.62,
        "text": "r = −12.6 / 21 = −0.60 (mod-strong −)"
      }
    ],
    "t0": 693.58,
    "t1": 730.8
  },
  {
    "kind": "question",
    "heading": "Finding Covariance (Forward & Backwards)",
    "question": "Lucknow: Σdx·dy = 88 -> Cov = 88/5 = 17.6",
    "question2": "Sample Cov divides by (n − 1) = 4 -> 22",
    "question2At": 743.02,
    "question3": "Backwards: r = 0.6, σx = 5, σy = 4",
    "question3At": 756.3,
    "question4": "What is the covariance?",
    "question4At": 768.1,
    "hold": {
      "start": 769.431,
      "end": 776.43,
      "dur": 7.0
    },
    "revealAt": 776.72,
    "answer": "Cov = 0.6 × 5 × 4 = 12",
    "answerTone": "gold",
    "t0": 730.8,
    "t1": 795.52
  }
];
