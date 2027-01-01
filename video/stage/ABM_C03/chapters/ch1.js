window.ABM_C03_CHAPTERS = window.ABM_C03_CHAPTERS || {};
window.ABM_C03_CHAPTERS[1] = [
  {
    "t0": 0.5,
    "kind": "cards",
    "heading": "RBI Credit Rules",
    "cards": [
      {
        "t": 6.38,
        "label": "Kolhapur",
        "big": "Red Alert",
        "sub": "Credit counter",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 10.3,
        "label": "RBI Stops Loans",
        "big": "3 Ways",
        "sub": "Good borrower, right papers",
        "sub2": "Target · Ceiling · Ban",
        "sub2At": 20.02,
        "sub3": "Today: Target alone",
        "sub3At": 23.42,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 27.64,
    "kind": "cards",
    "heading": "Bhima Bank · Kolhapur",
    "cards": [
      {
        "t": 27.64,
        "label": "Vaishali",
        "big": "PSL Alert",
        "sub": "Quarterly return",
        "sub2": "Behind PSL target",
        "sub2At": 33.8,
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 40.38,
        "label": "Omkar",
        "big": "Deposits?",
        "sub": "3 months on desk",
        "sub2": "Deposits grew strongly",
        "sub2At": 44.28,
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 49.66,
      "text": "Vaishali: Deposits are NOT the base",
      "text2": "Five borrowers teach the rulebook",
      "text2At": 57.8,
      "tone": "gold"
    }
  },
  {
    "t0": 62.66,
    "kind": "cards",
    "heading": "Why Priority Targets?",
    "cards": [
      {
        "t": 69.48,
        "label": "Pure Profit",
        "body": "Large corporates & prime mortgages",
        "tone": "coral"
      },
      {
        "t": 76.58,
        "label": "Credit-Starved",
        "body": "Farms, workshops, students, homes",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 87.06,
        "label": "RBI Mandate",
        "big": "8 Sectors",
        "sub": "Fixed credit share",
        "sub2": "Farms to renewable energy",
        "sub2At": 95.18,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 103.52,
    "kind": "trap",
    "heading": "Omkar's First Mistake",
    "myth": {
      "t": 106.48,
      "label": "Wrong Base",
      "body": "Percentage of deposits",
      "strikeAt": 109.92,
      "tone": "coral"
    },
    "truth": {
      "t": 110.96,
      "label": "RBI Credit Base",
      "body": "ANBC or CEOBSE",
      "body2": "Which one does the bank use?",
      "body2At": 123.78,
      "body3": "Whichever is HIGHER",
      "body3At": 128.52,
      "tone": "gold",
      "highlight": true
    },
    "foot": {
      "t": 130.34,
      "text": "Which date do you take?",
      "text2": "Not today's balance sheet",
      "text2At": 132.76,
      "text3": "Preceding year's same date",
      "text3At": 134.54,
      "tone": "teal"
    }
  },
  {
    "t0": 138.86,
    "kind": "cards",
    "heading": "Net Bank Credit (NBC)",
    "cards": [
      {
        "t": 138.86,
        "label": "Start",
        "body": "Total loans in India",
        "body2": "Minus bills rediscounted",
        "body2At": 144.76,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 149.42,
        "label": "Result",
        "big": "NBC",
        "sub": "+3 add · −3 subtract",
        "sub2": "Usually given in exams",
        "sub2At": 157.88,
        "tone": "teal",
        "highlight": true
      }
    ],
    "foot": {
      "t": 151.98,
      "text": "Six adjustments follow NBC",
      "tone": "gold"
    }
  },
  {
    "t0": 161.3,
    "kind": "list",
    "heading": "ANBC · Add 3 Items",
    "items": [
      {
        "t": 172.48,
        "text": "1. Shortfall deposits with NABARD",
        "tone": "gold"
      },
      {
        "t": 178.08,
        "text": "2. Eligible PSL investments",
        "tone": "teal"
      },
      {
        "t": 181.82,
        "text": "3. Non-SLR bonds held to maturity",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 168.02,
      "text": "Work like priority sector money",
      "tone": "teal"
    }
  },
  {
    "t0": 188.2,
    "kind": "list",
    "heading": "ANBC · Subtract 3 Items",
    "items": [
      {
        "t": 191.92,
        "text": "1. Long-term infra / housing bond loans",
        "tone": "teal"
      },
      {
        "t": 197.7,
        "text": "2. CRR-free fresh NRI deposit loans",
        "tone": "gold"
      },
      {
        "t": 202.98,
        "text": "3. PSB Govt recapitalisation bonds",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 188.2,
      "text": "Relief items taken away",
      "tone": "gold"
    }
  },
  {
    "t0": 210.82,
    "kind": "calcSum",
    "heading": "Try One · Compute ANBC",
    "given": {
      "t": 210.82,
      "text": "Credit 900 · Rediscount 50",
      "text2": "900 · −50 · +NABARD 30 · −Infra 60 · +HTM 20",
      "text2At": 216.12
    },
    "prompt": {
      "t": 224.58,
      "text": "What is ANBC (₹ cr)?",
      "until": 251.8
    },
    "steps": [
      {
        "t": 251.8,
        "text": "NBC: 900 − 50 = 850 cr",
        "tone": "neutral"
      },
      {
        "t": 253.92,
        "text": "850 + 30 − 60 + 20 = ₹840 cr",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 251.8,
      "presses": [
        {
          "t": 251.8,
          "k": "9"
        },
        {
          "t": 252.235,
          "k": "0"
        },
        {
          "t": 252.669,
          "k": "0"
        },
        {
          "t": 253.104,
          "k": "−"
        },
        {
          "t": 253.539,
          "k": "5"
        },
        {
          "t": 253.974,
          "k": "0"
        },
        {
          "t": 254.408,
          "k": "+"
        },
        {
          "t": 254.843,
          "k": "3"
        },
        {
          "t": 255.278,
          "k": "0"
        },
        {
          "t": 255.713,
          "k": "−"
        },
        {
          "t": 256.147,
          "k": "6"
        },
        {
          "t": 256.582,
          "k": "0"
        },
        {
          "t": 257.017,
          "k": "+"
        },
        {
          "t": 257.452,
          "k": "2"
        },
        {
          "t": 257.886,
          "k": "0"
        },
        {
          "t": 258.321,
          "k": "="
        }
      ]
    },
    "foot": {
      "t": 259.98,
      "text": "Ignore provisions",
      "text2": "Provisions are NEVER deducted",
      "text2At": 263.06,
      "tone": "coral"
    },
    "hold": {
      "start": 226.25,
      "end": 251.25,
      "dur": 25.0,
      "pauseSign": true
    }
  },
  {
    "t0": 264.72,
    "kind": "cards",
    "heading": "Why Compare CEOBSE?",
    "cards": [
      {
        "t": 269.36,
        "label": "Off-Balance Sheet",
        "body": "Guarantees & derivatives",
        "body2": "Higher of ANBC or CEOBSE",
        "body2At": 278.26,
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 286.38,
        "label": "Domestic & ≥20 Foreign",
        "big": "40%",
        "sub": "Last year's same date",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 295.94,
    "kind": "calcSum",
    "heading": "Bhima Bank · 40% Target",
    "given": {
      "t": 295.94,
      "text": "Bhima Bank's sheet",
      "text2": "ANBC ₹2,000 cr · CEOBSE ₹1,800 cr",
      "text2At": 299.9
    },
    "steps": [
      {
        "t": 308.72,
        "text": "Higher base = ₹2,000 cr",
        "text2": "Base = ₹2,000 cr (ANBC)",
        "text2At": 312.02,
        "tone": "teal"
      },
      {
        "t": 314.56,
        "text": "40% × 2,000 = ₹800 cr",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 317.38,
      "presses": [
        {
          "t": 317.38,
          "k": "2"
        },
        {
          "t": 317.81,
          "k": "0"
        },
        {
          "t": 318.24,
          "k": "0"
        },
        {
          "t": 318.67,
          "k": "0"
        },
        {
          "t": 319.1,
          "k": "×"
        },
        {
          "t": 319.53,
          "k": "0"
        },
        {
          "t": 319.96,
          "k": "."
        },
        {
          "t": 320.39,
          "k": "4"
        },
        {
          "t": 320.82,
          "k": "="
        }
      ]
    },
    "foot": {
      "t": 322.48,
      "text": "Overall PSL Goal = ₹800 cr",
      "tone": "gold"
    }
  },
  {
    "t0": 328.34,
    "kind": "calcSum",
    "heading": "Your Turn · Base & Target",
    "given": {
      "t": 328.34,
      "text": "Another domestic bank",
      "text2": "ANBC ₹1,500 cr · CEOBSE ₹1,600 cr",
      "text2At": 330.22
    },
    "prompt": {
      "t": 339.9,
      "text": "Pick base & 40% target",
      "text2": "Take a moment with calculator",
      "text2At": 345.16,
      "until": 357.48
    },
    "steps": [
      {
        "t": 357.48,
        "text": "Let us check base",
        "text2": "Higher = ₹1,600 cr (CEOBSE)",
        "text2At": 358.62,
        "tone": "teal"
      },
      {
        "t": 365.38,
        "text": "40% × 1,600 = ₹640 cr",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 365.38,
      "presses": [
        {
          "t": 365.38,
          "k": "1"
        },
        {
          "t": 365.38,
          "k": "6"
        },
        {
          "t": 365.38,
          "k": "0"
        },
        {
          "t": 365.38,
          "k": "0"
        },
        {
          "t": 365.38,
          "k": "×"
        },
        {
          "t": 365.38,
          "k": "0"
        },
        {
          "t": 365.38,
          "k": "."
        },
        {
          "t": 365.38,
          "k": "4"
        },
        {
          "t": 365.38,
          "k": "="
        }
      ]
    },
    "foot": {
      "t": 371.26,
      "text": "CEOBSE beat ANBC!",
      "tone": "coral"
    },
    "hold": {
      "start": 347.27,
      "end": 357.27,
      "dur": 10.0,
      "pauseSign": true
    }
  }
];
