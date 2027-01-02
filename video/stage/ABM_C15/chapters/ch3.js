window.ABM_C15_CHAPTERS = window.ABM_C15_CHAPTERS || {};
window.ABM_C15_CHAPTERS[3] = [
  {
    "t0": 361.44,
    "kind": "cards",
    "heading": "Deferred Payment Guarantee (DPG)",
    "cards": [
      {
        "t": 361.44,
        "label": "MACHINE COST",
        "big": "₹100 Lakh",
        "sub": "German import",
        "subStages": [
          {
            "t": 366.78,
            "text": "Testing machine"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 371.3,
        "label": "UPFRONT",
        "big": "10% Down",
        "sub": "₹10 Lakh today",
        "tone": "teal"
      },
      {
        "t": 379.38,
        "label": "DEFERRED",
        "big": "₹90 Lakh",
        "sub": "3 annual parts",
        "subStages": [
          {
            "t": 386.9,
            "text": "Bank DPG promise"
          }
        ],
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 392.58,
    "kind": "question",
    "heading": "Most Tested · Term Loan vs DPG",
    "question": "Main difference between Term Loan & DPG?",
    "hold": {
      "start": 402.14,
      "end": 407.14,
      "dur": 5.0
    },
    "revealAt": 407.4,
    "answer": "Outlay of Funds",
    "answerStages": [
      {
        "t": 417.48,
        "text": "DPG: zero cash day 1 (non-fund)"
      }
    ]
  },
  {
    "t0": 420.48,
    "kind": "question",
    "heading": "Appraisal · Why Treat DPG Like Term Loan?",
    "question": "Zero cash leaves today — clear quickly?",
    "question2": "Not a routine performance guarantee",
    "question2At": 428.38,
    "question3": "Why appraise DPG as strictly as Term Loan?",
    "question3At": 430.62,
    "hold": {
      "start": 434.47,
      "end": 441.47,
      "dur": 7.0
    },
    "revealAt": 441.68,
    "answer": "Fixed asset · Unconditional",
    "answerStages": [
      {
        "t": 446.24,
        "text": "Bank guarantee is unconditional"
      },
      {
        "t": 449.06,
        "text": "RBI rule: pay supplier at once"
      },
      {
        "t": 453.48,
        "text": "Miss 1 instalment → bank pays"
      },
      {
        "t": 456.66,
        "text": "Turns into funded cash outlay"
      },
      {
        "t": 463.46,
        "text": "No cash today · full cash on default"
      }
    ]
  },
  {
    "t0": 466.7,
    "kind": "cards",
    "heading": "DPG Appraisal & Liability",
    "cards": [
      {
        "t": 466.7,
        "label": "5 CHECKS",
        "big": "Like Term Loan",
        "sub": "Accruals, margin, ALM",
        "subStages": [
          {
            "t": 475.9,
            "text": "Plus security & limit"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 480.52,
        "label": "LIABILITY",
        "big": "Shrinks",
        "sub": "Drops each instalment",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 493.3,
    "kind": "calcSum",
    "heading": "Worked Sum · German Machine DPG",
    "given": {
      "t": 493.3,
      "text": "German machine · calculator open",
      "stages": [
        {
          "t": 499.16,
          "text": "Cost ₹100L · 10% down (₹10L)"
        },
        {
          "t": 503.02,
          "text": "Down ₹10L · Deferred ₹90L"
        },
        {
          "t": 509.64,
          "text": "₹90L ÷ 3 = ₹30L principal / yr"
        },
        {
          "t": 520.24,
          "text": "+ 10% p.a. reducing interest"
        },
        {
          "t": 524.7,
          "text": "Yr 1 opening balance = ₹90L"
        },
        {
          "t": 549.62,
          "text": "Find Yr 2, Yr 3 & Total DPG = ?"
        },
        {
          "t": 633.32,
          "text": "Check: ₹90L principal + ₹18L int = ₹108L"
        }
      ]
    },
    "hold": {
      "start": 558.46,
      "end": 598.46,
      "dur": 40.0,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 529.64,
        "text": "Yr 1: 90 × 10% = ₹9L int + ₹30L = ₹39L",
        "tone": "neutral"
      },
      {
        "t": 537.94,
        "text": "Yr 1 total = ₹39L · Bal = ₹60L",
        "tone": "neutral"
      },
      {
        "t": 598.72,
        "text": "Yr 2: 60 × 10% = ₹6L int + ₹30L = ₹36L",
        "tone": "teal"
      },
      {
        "t": 610.84,
        "text": "Yr 3: 30 × 10% = ₹3L int + ₹30L = ₹33L",
        "tone": "teal"
      },
      {
        "t": 622.38,
        "text": "Total DPG = 39 + 36 + 33 = ₹108 Lakh",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 531.36,
      "presses": [
        {
          "t": 531.36,
          "k": "9"
        },
        {
          "t": 531.169,
          "k": "0"
        },
        {
          "t": 530.978,
          "k": "×"
        },
        {
          "t": 530.787,
          "k": "1"
        },
        {
          "t": 530.596,
          "k": "0"
        },
        {
          "t": 530.404,
          "k": "÷"
        },
        {
          "t": 530.213,
          "k": "1"
        },
        {
          "t": 530.022,
          "k": "0"
        },
        {
          "t": 529.831,
          "k": "0"
        },
        {
          "t": 529.64,
          "k": "="
        }
      ]
    }
  }
];
