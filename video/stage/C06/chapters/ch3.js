window.C06_CHAPTERS = window.C06_CHAPTERS || {};
window.C06_CHAPTERS[3] = [
  {
    "t0": 291.86,
    "kind": "question",
    "heading": "Bridge · From Years to Percentage Risk",
    "question": "What was Bond A's Macaulay duration?",
    "options": [
      {
        "t": 291.86,
        "text": "2.78 years",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 297.86,
        "text": "3.00 years",
        "correct": false
      }
    ],
    "revealAt": 303.0,
    "answer": "2.78 Years",
    "answer2": "Do NOT Multiply 2.78 Directly by Δy",
    "answer2At": 304.7,
    "answerTone": "gold",
    "hold": {
      "start": 298.82,
      "end": 302.82,
      "dur": 4.0
    }
  },
  {
    "t0": 309.6,
    "kind": "cards",
    "heading": "Modified Duration · Percentage Price Risk",
    "cards": [
      {
        "t": 309.6,
        "label": "Formula",
        "big": "MacD ÷ (1+y)",
        "sub": "Wait first",
        "sub2": "Divide by 1+y",
        "sub2At": 310.82,
        "tone": "gold",
        "highlight": true,
        "bigSize": 40
      },
      {
        "t": 317.58,
        "label": "Meaning",
        "big": "% Δ per 1%",
        "sub": "100 bps yield shift",
        "tone": "teal"
      },
      {
        "t": 324.62,
        "label": "See-Saw Law",
        "big": "−MD × Δy",
        "sub": "Yield ↑ Price ↓",
        "tone": "rose"
      }
    ]
  },
  {
    "t0": 333.04,
    "kind": "cards",
    "heading": "Bond A (8% Coupon) · +1% Yield Hit",
    "cards": [
      {
        "t": 333.04,
        "label": "Bond A",
        "big": "MD = 2.58",
        "sub": "2.7833 ÷ 1.08",
        "tone": "teal"
      },
      {
        "t": 341.42,
        "label": "Yield +1%",
        "big": "₹97.42",
        "sub": "−2.58% fall",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 348.58,
    "kind": "cards",
    "heading": "Hook Settled · Bond B (Zero) Drops Harder",
    "cards": [
      {
        "t": 348.58,
        "label": "Bond B (Zero)",
        "big": "MD = 2.78",
        "sub": "3.00 ÷ 1.08 → −2.78%",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 355.64,
        "label": "Verdict",
        "big": "Zero Falls More",
        "sub": "2.78% vs 2.58%",
        "tone": "rose"
      }
    ]
  },
  {
    "t0": 366.7,
    "kind": "cards",
    "heading": "Two Classic Modified Duration Traps",
    "cards": [
      {
        "t": 366.7,
        "label": "Trap 1 · Distractor",
        "big": "YTM Only",
        "sub": "Coupon rate is pure bait",
        "tone": "rose"
      },
      {
        "t": 376.82,
        "label": "Trap 2 · Semi-Annual",
        "big": "1 + (y ÷ 2)",
        "sub": "Halve YTM in denominator",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 384.74,
    "kind": "calcSum",
    "heading": "Guided Sum · Semi-Annual Modified Duration",
    "given": {
      "t": 384.74,
      "text": "Semi-annual G-Sec · MacD = 4.2 yrs · YTM = 7%",
      "text2": "Key 4.2 ÷ 1.035 on your calculator",
      "text2At": 398.6
    },
    "steps": [
      {
        "t": 391.94,
        "text": "Half-year YTM = 3.5% → Divisor = 1.035",
        "tone": "teal"
      },
      {
        "t": 410.96,
        "text": "MD = 4.2 ÷ 1.035 = 4.06  (Trap: 3.93)",
        "tone": "gold"
      },
      {
        "t": 419.22,
        "text": "+40 bps → 4.06 × 0.40 = −1.62% price fall",
        "tone": "rose"
      }
    ],
    "calc": {
      "t": 410.96,
      "maxDecimals": 5,
      "presses": [
        {
          "t": 410.96,
          "k": "4"
        },
        {
          "t": 411.137,
          "k": "."
        },
        {
          "t": 411.313,
          "k": "2"
        },
        {
          "t": 411.49,
          "k": "÷"
        },
        {
          "t": 411.667,
          "k": "1"
        },
        {
          "t": 411.843,
          "k": "."
        },
        {
          "t": 412.02,
          "k": "0"
        },
        {
          "t": 412.197,
          "k": "3"
        },
        {
          "t": 412.373,
          "k": "5"
        },
        {
          "t": 412.55,
          "k": "="
        },
        {
          "t": 421.64,
          "k": "C"
        },
        {
          "t": 421.988,
          "k": "4"
        },
        {
          "t": 422.336,
          "k": "."
        },
        {
          "t": 422.684,
          "k": "0"
        },
        {
          "t": 423.032,
          "k": "6"
        },
        {
          "t": 423.38,
          "k": "×"
        },
        {
          "t": 423.728,
          "k": "0"
        },
        {
          "t": 424.076,
          "k": "."
        },
        {
          "t": 424.424,
          "k": "4"
        },
        {
          "t": 424.772,
          "k": "0"
        },
        {
          "t": 425.12,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 402.77,
      "end": 410.77,
      "dur": 8.0
    }
  },
  {
    "t0": 427.78,
    "kind": "cards",
    "heading": "Convexity · Why the Curve Helps You",
    "cards": [
      {
        "t": 427.78,
        "label": "Curve",
        "big": "Convexity",
        "sub": "Price line curves",
        "tone": "gold"
      },
      {
        "t": 434.72,
        "label": "Hike",
        "big": "Less Fall",
        "sub": "Drop < MD",
        "tone": "teal"
      },
      {
        "t": 443.02,
        "label": "Cut",
        "big": "More Gain",
        "sub": "Gain > MD",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 448.74,
    "kind": "cards",
    "heading": "Duration Assumption · Parallel Yield Shift",
    "cards": [
      {
        "t": 448.74,
        "label": "Yield Curve",
        "big": "Parallel Shift",
        "sub": "Entire curve moves",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 453.68,
        "label": "Short & Long",
        "big": "Same Move",
        "sub": "Equal bps change",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 457.78,
    "kind": "calcSum",
    "heading": "Convexity Adjustment · Worked Formula",
    "given": {
      "t": 457.78,
      "text": "MD 4.5 · Convexity 30 · Yield +1%"
    },
    "steps": [
      {
        "t": 462.2,
        "text": "Duration alone = −4.50%",
        "tone": "rose"
      },
      {
        "t": 469.99,
        "text": "½ × 30 × 0.01 × 0.01 = +0.15%",
        "tone": "teal"
      },
      {
        "t": 479.72,
        "text": "Net Fall = −4.50% + 0.15% = −4.35%",
        "tone": "gold"
      },
      {
        "t": 482.6,
        "text": "Convexity is always ADDED (up or down)",
        "text2": "Always a friend to an ordinary bondholder",
        "text2At": 487.02,
        "tone": "teal"
      }
    ],
    "calc": {
      "t": 469.99,
      "maxDecimals": 5,
      "presses": [
        {
          "t": 469.99,
          "k": "0"
        },
        {
          "t": 470.439,
          "k": "."
        },
        {
          "t": 470.889,
          "k": "5"
        },
        {
          "t": 471.338,
          "k": "×"
        },
        {
          "t": 471.788,
          "k": "3"
        },
        {
          "t": 472.237,
          "k": "0"
        },
        {
          "t": 472.686,
          "k": "×"
        },
        {
          "t": 473.136,
          "k": "0"
        },
        {
          "t": 473.585,
          "k": "."
        },
        {
          "t": 474.034,
          "k": "0"
        },
        {
          "t": 474.484,
          "k": "1"
        },
        {
          "t": 474.933,
          "k": "×"
        },
        {
          "t": 475.382,
          "k": "0"
        },
        {
          "t": 475.832,
          "k": "."
        },
        {
          "t": 476.281,
          "k": "0"
        },
        {
          "t": 476.731,
          "k": "1"
        },
        {
          "t": 477.18,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 490.04,
    "kind": "calcSum",
    "heading": "Effective Duration · Callable Bonds",
    "given": {
      "t": 490.04,
      "text": "Callable bonds: cash flows change with rates",
      "text2": "Formula: (P₋ − P₊) ÷ (2 × P₀ × Δy)",
      "text2At": 495.38
    },
    "steps": [
      {
        "t": 492.74,
        "text": "Company may pay early → test prices",
        "tone": "teal"
      },
      {
        "t": 505.64,
        "text": "P₀ = 100",
        "text2": "P₀ = 100 · Yield −0.5%: 102.1",
        "text2At": 507.84,
        "text3": "P₀ 100 · −0.5%: 102.1 · +0.5%: 98.1",
        "text3At": 511.68,
        "tone": "teal"
      },
      {
        "t": 514.7,
        "text": "(102.1 − 98.1) ÷ (2 × 100 × 0.005) = ?",
        "tone": "teal",
        "text2": "Gap 4 ÷ Base 1",
        "text2At": 530.7
      },
      {
        "t": 530.96,
        "text": "Effective Duration = 4 ÷ 1 = 4.00",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 530.96,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 530.96,
          "k": "4"
        },
        {
          "t": 531.637,
          "k": "÷"
        },
        {
          "t": 532.313,
          "k": "1"
        },
        {
          "t": 532.99,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 520.53,
      "end": 530.53,
      "dur": 10.0
    }
  },
  {
    "t0": 534.59,
    "kind": "question",
    "heading": "Quick Check 1 · Direction & Size",
    "question": "MD = 5, yield falls 50 bps. Price change?",
    "options": [
      {
        "t": 536.1,
        "text": "Rises +2.50%",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 544.103,
        "text": "Falls −2.50%",
        "correct": false
      }
    ],
    "revealAt": 549.493,
    "answer": "Rises +2.5%  (−5 × −0.50 = +2.5%)",
    "answerTone": "teal",
    "hold": {
      "start": 544.298,
      "end": 549.298,
      "dur": 5.0
    }
  },
  {
    "t0": 556.62,
    "kind": "question",
    "heading": "Quick Check 2 · Match Coupon Frequency",
    "question": "Semi-annual bond yielding 8%: MD denominator?",
    "options": [
      {
        "t": 556.62,
        "text": "1.08",
        "correct": false
      },
      {
        "t": 561.5,
        "text": "1.04",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 567.94,
    "answer": "1.04  (Half of 8% = 4%)",
    "answerTone": "gold",
    "hold": {
      "start": 563.7,
      "end": 567.7,
      "dur": 4.0
    }
  },
  {
    "t0": 572.3,
    "kind": "cards",
    "heading": "Golden Rule · Match Coupon Frequency",
    "cards": [
      {
        "t": 572.3,
        "label": "Step 0 · Always",
        "big": "Match m",
        "sub": "Denominator matches frequency",
        "sub2": "Check that first, every time",
        "sub2At": 578.1,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 580.3,
    "kind": "cards",
    "heading": "Par-Bond Shortcut · Jun 2025 Time-Saver",
    "cards": [
      {
        "t": 580.3,
        "label": "Jun 2025 Paper",
        "big": "10–12 Rows",
        "sub": "5–6 yr semi-annual",
        "sub2": "Skip the full table",
        "sub2At": 589.0,
        "tone": "rose"
      },
      {
        "t": 591.86,
        "label": "At Par Only",
        "big": "C = YTM",
        "sub": "Direct MD shortcut",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foot": {
      "t": 582.42,
      "text": "Skip long tables",
      "tone": "teal"
    }
  },
  {
    "t0": 594.8,
    "kind": "calcSum",
    "heading": "Par-Bond Shortcut · 5-Yr 8% Semi-Annual",
    "given": {
      "t": 594.8,
      "text": "5-Yr Par · 8% semi-annual",
      "text2": "Half-year = 4% · 10 periods",
      "text2At": 598.92
    },
    "steps": [
      {
        "t": 600.9,
        "text": "Key 1 ÷ 1.04 ten times",
        "text2": "1 ÷ 1.04¹⁰ = 0.6756",
        "text2At": 605.2,
        "tone": "teal"
      },
      {
        "t": 608.22,
        "text": "(1 − 0.6756) ÷ 0.04 = 8.11 half-yrs",
        "text2": "8.11 half-yrs → years",
        "text2At": 613.66,
        "tone": "teal"
      },
      {
        "t": 622.88,
        "text": "8.11 ÷ 2 = 4.06 (Already MD!)",
        "text2": "MD = 4.06 · No 2nd division",
        "text2At": 626.02,
        "tone": "gold"
      },
      {
        "t": 631.16,
        "text": "Only if Coupon = Yield",
        "tone": "rose"
      }
    ],
    "calc": {
      "t": 608.22,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 608.22,
          "k": "1"
        },
        {
          "t": 608.488,
          "k": "-"
        },
        {
          "t": 608.757,
          "k": "0"
        },
        {
          "t": 609.025,
          "k": "."
        },
        {
          "t": 609.294,
          "k": "6"
        },
        {
          "t": 609.562,
          "k": "7"
        },
        {
          "t": 609.831,
          "k": "5"
        },
        {
          "t": 610.099,
          "k": "6"
        },
        {
          "t": 610.368,
          "k": "÷"
        },
        {
          "t": 610.636,
          "k": "0"
        },
        {
          "t": 610.905,
          "k": "."
        },
        {
          "t": 611.173,
          "k": "0"
        },
        {
          "t": 611.442,
          "k": "4"
        },
        {
          "t": 611.71,
          "k": "="
        },
        {
          "t": 622.88,
          "k": "÷"
        },
        {
          "t": 623.63,
          "k": "2"
        },
        {
          "t": 624.38,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 616.5,
      "end": 622.5,
      "dur": 6.0
    }
  }
];
