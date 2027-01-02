window.ABM_C31_CHAPTERS = window.ABM_C31_CHAPTERS || {};
window.ABM_C31_CHAPTERS[2] = [
  {
    "t0": 140.86,
    "kind": "cards",
    "heading": "Sec 53 Waterfall · Places (a) & (b)",
    "cards": [
      {
        "t": 141.0,
        "label": "Place (a)",
        "big": "Costs First",
        "sub": "How money is shared",
        "cues": [
          {
            "t": 144.4,
            "text": "Sec 53: 8 places (a to h)"
          },
          {
            "t": 150.2,
            "text": "Next paid only after prior"
          },
          {
            "t": 154.8,
            "text": "(a) Insolvency & sale costs"
          },
          {
            "t": 157.1,
            "text": "RP, liquidator, watchmen"
          },
          {
            "t": 159.9,
            "text": "No sale without them"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 162.7,
        "label": "Place (b)",
        "big": "Workers + Banks",
        "sub": "Workers 24m + secured banks",
        "cues": [
          {
            "t": 170.0,
            "text": "Equal rank side by side"
          },
          {
            "t": 172.0,
            "text": "Same % cut if short"
          }
        ],
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 175.42,
    "kind": "cards",
    "heading": "Waterfall · Split Security, (c) & (d)",
    "cards": [
      {
        "t": 175.5,
        "label": "Security Cap",
        "big": "₹35b / ₹15d",
        "sub": "Watch security value",
        "cues": [
          {
            "t": 176.5,
            "text": "Loan ₹50 Cr · Asset ₹35 Cr"
          },
          {
            "t": 182.2,
            "text": "Only ₹35 Cr stands at (b)"
          },
          {
            "t": 185.3,
            "text": "Unsecured ₹15 Cr → (d)"
          },
          {
            "t": 209.4,
            "text": "(d) Unsecured lenders"
          },
          {
            "t": 212.5,
            "text": "Our ₹15 Cr sits at (d)"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 190.1,
        "label": "Place (c)",
        "big": "12 Months",
        "sub": "Other staff (acct, mgr)",
        "cues": [
          {
            "t": 194.9,
            "text": "Only last 12 months"
          },
          {
            "t": 198.0,
            "text": "Workers: 24m at (b)"
          },
          {
            "t": 201.9,
            "text": "Office staff: 12m at (c)"
          },
          {
            "t": 205.0,
            "text": "24 vs 12 — never swap"
          }
        ],
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 214.42,
    "kind": "cards",
    "heading": "Waterfall · Places (e) to (h)",
    "cards": [
      {
        "t": 214.6,
        "label": "Place (e)",
        "big": "2 Equal Claims",
        "sub": "Two stand side by side",
        "cues": [
          {
            "t": 217.9,
            "text": "Govt taxes (last 2 yrs)"
          },
          {
            "t": 220.6,
            "text": "+ Outside-sale shortfall"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 225.5,
        "label": "Places (f)–(h)",
        "big": "Rest → Owners",
        "sub": "(f) All other dues",
        "cues": [
          {
            "t": 228.4,
            "text": "(f) Suppliers & older tax"
          },
          {
            "t": 231.3,
            "text": "(g) Preference shares"
          },
          {
            "t": 233.2,
            "text": "(h) Equity owners last"
          }
        ],
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 238.34,
    "kind": "question",
    "heading": "Quick Check · Tax Priority",
    "question": "Tax officer unhappy with place (e)",
    "question2": "Claims state law gives tax first charge",
    "question2At": 241.9,
    "question3": "Claims secured rank at (b) · Is he right?",
    "question3At": 245.7,
    "subPrompt": {
      "t": 250.0,
      "text": "Is he right?"
    },
    "revealAt": 256.0,
    "answer": "No",
    "answer2": "New law is clear on this",
    "answer2At": 256.9,
    "answer3": "Statutory charge ≠ secured creditor",
    "answer3At": 258.9,
    "answer4": "2 yrs tax at (e); older tax at (f)",
    "answer4At": 263.6,
    "answerTone": "coral",
    "hold": {
      "start": 250.78,
      "end": 255.78,
      "dur": 5.0
    }
  },
  {
    "t0": 267.96,
    "kind": "calcSum",
    "heading": "Worked Waterfall · ₹140 Cr Pool",
    "given": {
      "t": 268.1,
      "text": "Pool: ₹140 Cr · Pay place by place",
      "cues": [
        {
          "t": 272.2,
          "text": "(a) Costs ₹10 Cr"
        },
        {
          "t": 274.0,
          "text": "Left: ₹130 Cr"
        }
      ]
    },
    "steps": [
      {
        "t": 276.2,
        "text": "(b) Workers ₹20 Cr",
        "cues": [
          {
            "t": 279.2,
            "text": "(b) + Bank A ₹35 Cr"
          },
          {
            "t": 282.6,
            "text": "(b) + Bank B ₹35 Cr"
          },
          {
            "t": 287.1,
            "text": "(b) Total = ₹90 Cr"
          },
          {
            "t": 289.1,
            "text": "Left after (b): ₹40 Cr"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 291.4,
        "text": "(c) Staff ₹8 Cr",
        "cues": [
          {
            "t": 293.0,
            "text": "Left after (c): ₹32 Cr"
          },
          {
            "t": 294.9,
            "text": "(d) ₹5 + Bank A ₹15 Cr"
          },
          {
            "t": 300.2,
            "text": "(d) Total = ₹20 Cr"
          },
          {
            "t": 301.2,
            "text": "Left after (d): ₹12 Cr"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 302.7,
        "text": "(e) Tax ₹12 Cr",
        "cues": [
          {
            "t": 306.2,
            "text": "(e) + Bank C shortfall ₹12 Cr"
          },
          {
            "t": 311.1,
            "text": "Claims ₹24 Cr · Pool ₹12 Cr"
          },
          {
            "t": 314.5,
            "text": "Each gets half (50%)"
          },
          {
            "t": 316.3,
            "text": "₹6 Cr tax · ₹6 Cr bank"
          },
          {
            "t": 319.4,
            "text": "Box is now empty"
          },
          {
            "t": 321.6,
            "text": "Suppliers & owners get ₹0"
          }
        ],
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 324.42,
    "kind": "cards",
    "heading": "Your Turn · ₹100 Cr Pool",
    "cards": [
      {
        "t": 324.6,
        "label": "The pool",
        "big": "₹100 Cr",
        "sub": "Take paper",
        "sub2": "Write the list with me",
        "sub2At": 328.1,
        "sub3": "(a) Costs ₹6 Cr",
        "sub3At": 330.9,
        "tone": "neutral"
      },
      {
        "t": 332.7,
        "label": "Place (b)",
        "big": "Workers ₹14 Cr",
        "sub2": "Bank X ₹40 (asset ₹30)",
        "sub2At": 334.4,
        "sub3": "X ₹40 (asset ₹30) · Y ₹20",
        "sub3At": 339.1,
        "tone": "teal"
      },
      {
        "t": 341.9,
        "label": "Places (c), (d)",
        "big": "(c) Staff ₹6 Cr",
        "sub2": "(d) Unsecured ₹10 Cr",
        "sub2At": 343.8,
        "tone": "teal"
      },
      {
        "t": 346.6,
        "label": "Place (e)",
        "big": "Tax ₹8 Cr (2 yrs)",
        "sub2": "Bank shortfall ₹8 Cr",
        "sub2At": 349.1,
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 353.0,
      "text": "How much does tax get?",
      "text2": "How much does tax get? Work it out",
      "text2At": 355.3,
      "tone": "gold"
    },
    "hold": {
      "start": 357.12,
      "end": 387.12,
      "dur": 30.0
    }
  },
  {
    "t0": 387.2,
    "kind": "calcSum",
    "heading": "Your Turn · ₹100 Cr Pool",
    "given": {
      "t": 387.2,
      "text": "Pool ₹100 Cr · Costs ₹6 Cr"
    },
    "steps": [
      {
        "t": 387.5,
        "text": "₹100 − ₹6 = ₹94 Cr",
        "cues": [
          {
            "t": 390.2,
            "text": "(b) 14 + 30 + 20 = ₹64 Cr"
          },
          {
            "t": 395.1,
            "text": "Left after (b): ₹30 Cr"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 396.8,
        "text": "(c) −₹6 → ₹24 Cr left",
        "cues": [
          {
            "t": 399.4,
            "text": "(d) ₹10 + Bank X ₹10 = ₹20"
          },
          {
            "t": 403.8,
            "text": "Left for (e): ₹4 Cr"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 405.3,
        "text": "(e) ₹4 Cr for ₹16 Cr claims",
        "cues": [
          {
            "t": 408.4,
            "text": "Share = 1/4 (25%)"
          },
          {
            "t": 409.8,
            "text": "Tax office gets ₹2 Cr"
          }
        ],
        "tone": "gold"
      }
    ]
  }
];
