window.D04_CHAPTERS = window.D04_CHAPTERS || {};
window.D04_CHAPTERS[2] = [
  {
    "t0": 177.2,
    "kind": "cards",
    "heading": "Three Unpaid Files \u00b7 Year-End List",
    "cards": [
      {
        "t": 177.4,
        "label": "Loan A",
        "big": "\u20b980L",
        "sub": "6m NPA \u00b7 Sec \u20b960L",
        "tone": "teal",
        "sub2": "Aruna Textiles",
        "sub2At": 180.77
      },
      {
        "t": 188.9,
        "label": "Loan B",
        "big": "\u20b9120L",
        "sub": "2.5y NPA \u00b7 \u20b950L",
        "tone": "gold"
      },
      {
        "t": 197.9,
        "label": "Loan C",
        "big": "\u20b940L",
        "sub": "Stock missing",
        "sub2": "Still in the books",
        "sub2At": 204.5,
        "tone": "coral",
        "sub3": "Not written off yet",
        "sub3At": 206.93
      }
    ]
  },
  {
    "t0": 208.7,
    "kind": "question",
    "heading": "Step 1 \u00b7 Classify All Three",
    "question": "Name the asset class for A, B, and C",
    "questionAt": 208.9,
    "options": [],
    "hold": {
      "start": 214.18,
      "end": 218.18,
      "dur": 4.0
    },
    "revealAt": 218.5,
    "answer": "A: Sub-Std (Sec) \u00b7 B: D2 \u00b7 C: Loss",
    "answerTone": "gold",
    "question2": "Which class is A? B? C?",
    "question2At": 212.19
  },
  {
    "t0": 221.0,
    "kind": "cards",
    "heading": "Why Each Class? \u00b7 Loans A & B",
    "cards": [
      {
        "t": 221.2,
        "label": "A \u00b7 Sub-Std",
        "big": "\u2264 12m",
        "sub": "Sec > 10% \u2192 15%",
        "sub2": "Unsec \u2192 25%",
        "sub2At": 226.5,
        "tone": "teal"
      },
      {
        "t": 232.3,
        "label": "B \u00b7 D2",
        "big": "1\u20133y D",
        "sub": "1y SS + 18m D",
        "sub2": "D2: 1 to 3 yrs",
        "sub2At": 237.8,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 241.5,
    "kind": "cards",
    "heading": "Watch the Clock \u00b7 & Loan C",
    "cards": [
      {
        "t": 241.7,
        "label": "Doubtful Clock",
        "big": "From D-Day",
        "sub": "Not from NPA day",
        "sub2": "Count from doubtful date",
        "sub2At": 242.5,
        "tone": "gold"
      },
      {
        "t": 249.2,
        "label": "C \u00b7 Loss",
        "big": "100%",
        "sub": "Loss identified",
        "sub2": "Not written off",
        "sub2At": 252.0,
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 255.0,
    "kind": "calcSum",
    "heading": "Step 2 \u00b7 Loan A (Sub-Standard)",
    "given": {
      "t": 255.2,
      "text": "Sub-Std \u20b980L \u00b7 Sec \u20b960L (ignored)"
    },
    "calc": {
      "t": 263.7,
      "presses": [
        {
          "t": 264.0,
          "k": "8"
        },
        {
          "t": 264.4,
          "k": "0"
        },
        {
          "t": 264.8,
          "k": "\u00d7"
        },
        {
          "t": 265.2,
          "k": "0"
        },
        {
          "t": 265.6,
          "k": "."
        },
        {
          "t": 266.0,
          "k": "1"
        },
        {
          "t": 266.4,
          "k": "5"
        },
        {
          "t": 266.9,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 257.5,
        "text": "15% of whole balance (not net)",
        "tone": "gold"
      },
      {
        "t": 263.8,
        "text": "80 \u00d7 15% = \u20b912L provision",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 268.1,
    "kind": "trap",
    "heading": "Step 3 \u00b7 Loan B (D2) \u00b7 Avoid the Trap",
    "myth": {
      "t": 268.3,
      "label": "Classic Trap",
      "body": "Flat 40% \u00d7 \u20b9120L = \u20b948L",
      "tone": "coral",
      "body2": "40% × ₹120L = ₹48L is wrong",
      "body2At": 270.35,
      "strikeAt": 275.07
    },
    "truth": {
      "t": 277.2,
      "label": "Doubtful Split",
      "body": "Unsec @ 100% + Sec @ D2 (40%)",
      "tone": "teal"
    }
  },
  {
    "t0": 286.0,
    "kind": "calcSum",
    "heading": "Loan B \u00b7 Exact D2 Provision",
    "given": {
      "t": 286.2,
      "text": "D2 \u20b9120L \u00b7 Realisable Sec \u20b950L"
    },
    "calc": {
      "t": 297.0,
      "presses": [
        {
          "t": 297.1,
          "k": "5"
        },
        {
          "t": 297.5,
          "k": "0"
        },
        {
          "t": 297.9,
          "k": "\u00d7"
        },
        {
          "t": 298.3,
          "k": "0"
        },
        {
          "t": 298.7,
          "k": "."
        },
        {
          "t": 299.1,
          "k": "4"
        },
        {
          "t": 299.6,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 286.8,
        "text": "Unsec: 120 \u2212 50 = \u20b970L @ 100%",
        "tone": "coral",
        "text2": "Unsecured ₹70L @ 100% = ₹70L",
        "text2At": 290.79
      },
      {
        "t": 293.5,
        "text": "Sec: \u20b950L \u00d7 40% = \u20b920L",
        "tone": "gold"
      },
      {
        "t": 301.6,
        "text": "Total: 70 + 20 = \u20b990L",
        "tone": "teal",
        "text2": "₹90L, not the ₹48L trap",
        "text2At": 305.73
      }
    ]
  },
  {
    "t0": 308.2,
    "kind": "calcSum",
    "heading": "Quick Check \u00b7 D1 Split",
    "given": {
      "t": 308.4,
      "text": "D1 Loan \u20b990L \u00b7 Security \u20b950L"
    },
    "prompt": {
      "t": 311.5,
      "text": "Work out the D1 provision",
      "until": 322.5
    },
    "hold": {
      "start": 314.41,
      "end": 322.41,
      "dur": 8.0
    },
    "steps": [
      {
        "t": 322.7,
        "text": "Unsec: 90 \u2212 50 = \u20b940L @ 100%",
        "tone": "coral"
      },
      {
        "t": 326.5,
        "text": "Sec: 50 \u00d7 25% = \u20b912.5L",
        "tone": "gold"
      },
      {
        "t": 329.5,
        "text": "Total: \u20b952.5L (not \u20b922.5L)",
        "tone": "teal",
        "text2": "Secured and unsecured split: asked often",
        "text2At": 332.35
      },
      {
        "t": 337.2,
        "text": "Tip: Date given \u2192 find age first",
        "tone": "muted"
      }
    ]
  },
  {
    "t0": 344.2,
    "kind": "question",
    "heading": "Step 4 \u00b7 Loan C (Loss Asset)",
    "question": "\u20b940L Loss asset still in books \u2014 what rate?",
    "questionAt": 344.4,
    "options": [
      {
        "t": 346.2,
        "text": "40%",
        "correct": false
      },
      {
        "t": 347.5,
        "text": "100%",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "hold": {
      "start": 349.34,
      "end": 352.34,
      "dur": 3.0
    },
    "revealAt": 352.6,
    "answer": "100% \u2014 full \u20b940L provided if not written off",
    "answerTone": "coral",
    "answer2": "Loss asset: write off, or provide 100%",
    "answer2At": 354.13
  },
  {
    "t0": 360.1,
    "kind": "cards",
    "heading": "Step 5 \u00b7 Gross NPA, Net NPA & PCR",
    "cards": [
      {
        "t": 360.3,
        "label": "Provisions",
        "big": "\u20b9142L",
        "sub": "12 + 90 + 40",
        "tone": "gold",
        "sub2": "Total ₹142L",
        "sub2At": 362.59
      },
      {
        "t": 366.4,
        "label": "Gross / Net",
        "big": "240 / 98L",
        "sub": "240 \u2212 142 = 98",
        "tone": "teal",
        "sub2": "Net: ₹98L left",
        "sub2At": 372.99
      },
      {
        "t": 377.4,
        "label": "PCR",
        "big": "59.17%",
        "sub": "142 \u00f7 240",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 387.1,
    "kind": "trap",
    "heading": "PCR Boundary \u00b7 Standard Provisions",
    "myth": {
      "t": 387.3,
      "label": "Schedule 5 Trap",
      "body": "Standard provisions sit in Schedule 5",
      "tone": "gold",
      "strikeAt": 401.35
    },
    "truth": {
      "t": 393.5,
      "label": "Never Include",
      "body": "Keep OUT of Net NPA & OUT of PCR",
      "tone": "coral",
      "body2": "Never in the Net NPA or PCR sum",
      "body2At": 395.11
    }
  },
  {
    "t0": 408.0,
    "kind": "calcSum",
    "heading": "Net NPA % \u00b7 Watch the Denominator",
    "given": {
      "t": 408.2,
      "text": "Net NPA % \u00b7 Watch Denominator",
      "text2": "Take care: which advances go below?",
      "text2At": 411.0,
      "text3": "Net Adv = Gross \u2212 NPA Prov",
      "text3At": 413.7,
      "text4": "Loans \u20b98,000L \u00b7 Prov \u20b9142L",
      "text4At": 419.8
    },
    "prompt": {
      "t": 424.0,
      "text": "Find Net NPA % (Net \u20b998L)",
      "until": 441.0,
      "text2": "Net NPA ₹98L: what is the net NPA %?",
      "text2At": 427.11
    },
    "hold": {
      "start": 428.73,
      "end": 440.73,
      "dur": 12.0
    },
    "steps": [
      {
        "t": 441.2,
        "text": "Net Adv = 8,000 \u2212 142 = \u20b97,858L",
        "tone": "teal"
      },
      {
        "t": 444.0,
        "text": "98 \u00f7 7,858 \u00d7 100 = 1.25%",
        "tone": "teal",
        "text2": "98 ÷ 7,858 = 1.25%",
        "text2At": 444.75
      }
    ]
  },
  {
    "t0": 448.1,
    "kind": "question",
    "heading": "Quick Check 1 \u00b7 Four Years Doubtful",
    "question": "Doubtful for 4 years \u2014 rate on \u20b950L secured?",
    "questionAt": 448.3,
    "options": [
      {
        "t": 451.8,
        "text": "40% (D2)",
        "correct": false
      },
      {
        "t": 453.5,
        "text": "100% (D3)",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "hold": {
      "start": 456.57,
      "end": 460.57,
      "dur": 4.0
    },
    "revealAt": 460.8,
    "answer": "100% \u2014 over 3 years in Doubtful is D3",
    "answerTone": "coral",
    "answer2": "Doubtful over 3 years = D3 = 100%",
    "answer2At": 462.67
  },
  {
    "t0": 467.5,
    "kind": "question",
    "heading": "Quick Check 2 \u00b7 70% PCR Minimum?",
    "question": "Does RBI mandate a 70% minimum PCR today?",
    "questionAt": 467.7,
    "options": [
      {
        "t": 469.0,
        "text": "Yes, 70% floor",
        "correct": false
      },
      {
        "t": 470.0,
        "text": "No floor today",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "hold": {
      "start": 471.41,
      "end": 475.41,
      "dur": 4.0
    },
    "revealAt": 475.7,
    "answer": "No \u2014 70% was a one-time Sept 2010 target",
    "answerTone": "teal",
    "answer2": "No minimum now: each bank decides",
    "answer2At": 476.83
  },
  {
    "t0": 484.5,
    "kind": "list",
    "heading": "Three Habits to Carry Forward",
    "items": [
      {
        "t": 484.7,
        "text": "1. Always use realisable security value",
        "tone": "teal"
      },
      {
        "t": 488.5,
        "text": "2. Split every Doubtful loan (Sec + Unsec)",
        "tone": "gold"
      },
      {
        "t": 491.5,
        "text": "3. Keep standard provisions out of PCR",
        "tone": "coral"
      }
    ]
  }
];
