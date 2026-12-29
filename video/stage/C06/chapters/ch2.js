window.C06_CHAPTERS = window.C06_CHAPTERS || {};
window.C06_CHAPTERS[2] = [
  {
    "t0": 88.4,
    "kind": "cards",
    "heading": "Macaulay Duration · The Balance Point",
    "cards": [
      {
        "t": 88.4,
        "label": "Mental Model",
        "big": "Plank & Pivot",
        "sub": "Cash-flow blocks on timeline",
        "sub2": "Pivot = Macaulay duration",
        "sub2At": 94.7,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 97.86,
        "label": "Definition",
        "big": "PV-Weighted",
        "sub": "Average years to recover price",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 105.22,
    "kind": "cards",
    "heading": "Duration vs Maturity · Zero-Coupon Rule",
    "cards": [
      {
        "t": 105.22,
        "label": "Trap",
        "big": "D ≠ Mat.",
        "sub": "Not maturity",
        "sub2": "Two 3-yr bonds",
        "sub2At": 108.54,
        "tone": "rose"
      },
      {
        "t": 112.6,
        "label": "Bond B",
        "big": "3.00 yrs",
        "sub": "Pays at Yr 3",
        "sub2": "100% PV at Yr 3",
        "sub2At": 115.62,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 121.42,
        "label": "Law",
        "big": "D ≤ Mat.",
        "sub": "Equal if C = 0",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 128.74,
    "kind": "question",
    "heading": "Coupon Lever · Direction Check",
    "question": "Same maturity: does a higher coupon make duration longer or shorter?",
    "options": [
      {
        "t": 128.74,
        "text": "Longer duration",
        "correct": false
      },
      {
        "t": 133.5,
        "text": "Shorter duration",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "revealAt": 138.6,
    "answer": "Shorter",
    "answer2": "Shorter · More Cash Arrives Earlier",
    "answer2At": 139.58,
    "answerTone": "teal",
    "hold": {
      "start": 134.24,
      "end": 138.24,
      "dur": 4.0
    }
  },
  {
    "t0": 145.14,
    "kind": "cards",
    "heading": "Three Levers of Duration",
    "cards": [
      {
        "t": 145.14,
        "label": "Maturity ↑",
        "big": "Dur. ↑",
        "sub": "Cash later",
        "tone": "gold"
      },
      {
        "t": 149.46,
        "label": "Yield ↑",
        "big": "Dur. ↓",
        "sub": "Far PV drops",
        "tone": "teal"
      },
      {
        "t": 153.02,
        "label": "Dur. ↑",
        "big": "Swing ↑",
        "sub": "More risk",
        "tone": "rose",
        "highlight": true
      }
    ]
  },
  {
    "t0": 154.82,
    "kind": "list",
    "heading": "Bond A Table · FV ₹100 · 8% Coupon · 8% YTM",
    "items": [
      {
        "t": 163.82,
        "text": "Yr 1 · CF ₹8",
        "text2": "Yr 1 · PV = 8 ÷ 1.08 = 7.41",
        "text2At": 166.22,
        "text3": "Yr 1 · PV 7.41 × 1 = 7.41",
        "text3At": 170.2,
        "tone": "teal"
      },
      {
        "t": 173.8,
        "text": "Yr 2 · CF ₹8",
        "text2": "Yr 2 · PV = 8 ÷ 1.08² = 6.86",
        "text2At": 175.76,
        "text3": "Yr 2 · PV 6.86 × 2 = 13.72",
        "text3At": 180.06,
        "tone": "teal"
      },
      {
        "t": 183.34,
        "text": "Yr 3 · CF ₹108",
        "text2": "Yr 3 · PV = 108 ÷ 1.08³ = 85.73",
        "text2At": 187.3,
        "text3": "Yr 3 · PV 85.73 × 3 = 257.20",
        "text3At": 192.28,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 196.56,
    "kind": "calcSum",
    "heading": "Bond A · Macaulay Duration Result",
    "given": {
      "t": 196.56,
      "text": "Sum of PVs = ₹100.00 (Bond Price)"
    },
    "steps": [
      {
        "t": 200.32,
        "text": "7.41 + 13.72 + 257.20 = 278.33",
        "tone": "teal"
      },
      {
        "t": 210.84,
        "text": "278.33 ÷ 100 = 2.7833",
        "tone": "teal"
      },
      {
        "t": 212.38,
        "text": "Macaulay Duration = 2.78 years",
        "text2": "2.78 yrs — coupons pulled pivot in from 3",
        "text2At": 215.6,
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 200.32,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 201.92,
          "k": "7"
        },
        {
          "t": 202.24,
          "k": "."
        },
        {
          "t": 202.56,
          "k": "4"
        },
        {
          "t": 202.88,
          "k": "1"
        },
        {
          "t": 202.94,
          "k": "+"
        },
        {
          "t": 203.42,
          "k": "1"
        },
        {
          "t": 203.745,
          "k": "3"
        },
        {
          "t": 204.07,
          "k": "."
        },
        {
          "t": 204.395,
          "k": "7"
        },
        {
          "t": 204.72,
          "k": "2"
        },
        {
          "t": 204.78,
          "k": "+"
        },
        {
          "t": 204.586,
          "k": "2"
        },
        {
          "t": 205.137,
          "k": "5"
        },
        {
          "t": 205.688,
          "k": "7"
        },
        {
          "t": 206.238,
          "k": "."
        },
        {
          "t": 206.789,
          "k": "2"
        },
        {
          "t": 207.34,
          "k": "0"
        },
        {
          "t": 210.84,
          "k": "÷"
        },
        {
          "t": 202.76,
          "k": "1"
        },
        {
          "t": 205.787,
          "k": "0"
        },
        {
          "t": 208.813,
          "k": "0"
        },
        {
          "t": 211.84,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 219.4,
    "kind": "cards",
    "heading": "Half-Yearly G-Secs · 3-Step Table Rule",
    "cards": [
      {
        "t": 219.4,
        "label": "Step 1 · Inputs",
        "big": "Halve C & Y",
        "sub": "Periods 1, 2, 3, 4…",
        "tone": "gold"
      },
      {
        "t": 230.5,
        "label": "Step 2 · Convert",
        "big": "Divide by 2",
        "sub": "Half-years → years",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 238.82,
        "label": "Exam History",
        "big": "5-Mark Sum",
        "sub": "Jun '23 & Dec '25",
        "sub2": "Full table ahead",
        "sub2At": 246.46,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 248.58,
    "kind": "question",
    "heading": "Quick Check 1 · 5-Year G-Sec STRIP",
    "question": "Macaulay duration of a 5-yr zero-coupon STRIP?",
    "options": [
      {
        "t": 248.58,
        "text": "Less than 5 years",
        "correct": false
      },
      {
        "t": 253.94,
        "text": "Exactly 5.00 years",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 262.44,
    "answer": "5 Years · Single Cash Flow at Maturity",
    "answerTone": "gold",
    "hold": {
      "start": 258.24,
      "end": 262.24,
      "dur": 4.0
    }
  },
  {
    "t0": 267.68,
    "kind": "question",
    "heading": "Quick Check 2 · 6% vs 9% Coupon (5-Yr)",
    "question": "Which 5-year bond has the longer duration?",
    "options": [
      {
        "t": 267.68,
        "text": "6% coupon bond",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 271.16,
        "text": "9% coupon bond",
        "correct": false
      }
    ],
    "revealAt": 278.54,
    "answer": "6% Bond · Lower Coupon = Longer Duration",
    "answer2": "Macaulay Duration ≤ Maturity Always",
    "answer2At": 284.94,
    "answerTone": "teal",
    "hold": {
      "start": 274.38,
      "end": 278.38,
      "dur": 4.0
    }
  }
];
