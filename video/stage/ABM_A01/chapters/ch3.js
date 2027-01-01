window.ABM_A01_CHAPTERS = window.ABM_A01_CHAPTERS || {};
window.ABM_A01_CHAPTERS[3] = [
  {
    "t0": 193.6,
    "kind": "cards",
    "heading": "How Honest Numbers Still Mislead",
    "cards": [
      {
        "t": 197.82,
        "label": "Before Formulas",
        "big": "3 Traps",
        "sub": "Where statistics stops working",
        "sub2": "Three branch headlines to test",
        "sub2At": 203.32,
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 209.6,
    "kind": "question",
    "heading": "Trap 1 · Savings Average Headline",
    "question": "Headline 1 · Savings Accounts",
    "question2": "5 new accounts · Average balance = ₹2,00,000",
    "question2At": 213.88,
    "question3": "₹2,00,000 per account — wealthy area?",
    "question3At": 221.24,
    "question4": "Average = ₹2,00,000 across 5 accounts. What would you ask?",
    "question4At": 228.36,
    "subPrompt": {
      "t": 223.24,
      "text": "Wealthy area — or something else?"
    },
    "hold": {
      "start": 229.97,
      "end": 235.97,
      "dur": 6.0
    }
  },
  {
    "t0": 236.18,
    "kind": "cards",
    "heading": "Trap 1 · The Five Actual Accounts",
    "cards": [
      {
        "t": 240.42,
        "label": "4 Salaried Depositors",
        "big": "₹20k–₹28k",
        "sub": "₹20,000 · ₹25,000",
        "sub2": "₹22,000 · ₹28,000",
        "sub2At": 245.65,
        "tone": "teal"
      },
      {
        "t": 249.14,
        "label": "5th Account · Trust",
        "big": "₹9,05,000",
        "sub": "One local temple trust",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 254.8,
    "kind": "calcSum",
    "heading": "Trap 1 · Check the Arithmetic",
    "given": {
      "t": 255.12,
      "text": "20k + 25k + 22k + 28k + 9,05,000"
    },
    "steps": [
      {
        "t": 265.7,
        "text": "Total = ₹10,00,000 (10 lakh)",
        "tone": "neutral"
      },
      {
        "t": 270.38,
        "text": "10,00,000 ÷ 5 = ₹2,00,000",
        "tone": "gold"
      },
      {
        "t": 277.36,
        "text": "Math right · Story misleading",
        "tone": "coral"
      }
    ],
    "calc": {
      "t": 256.3,
      "presses": [
        {
          "t": 257.76,
          "k": "2"
        },
        {
          "t": 257.94,
          "k": "0"
        },
        {
          "t": 258.13,
          "k": "0"
        },
        {
          "t": 258.31,
          "k": "0"
        },
        {
          "t": 258.5,
          "k": "0"
        },
        {
          "t": 258.78,
          "k": "+"
        },
        {
          "t": 259.04,
          "k": "2"
        },
        {
          "t": 259.28,
          "k": "5"
        },
        {
          "t": 259.52,
          "k": "0"
        },
        {
          "t": 259.76,
          "k": "0"
        },
        {
          "t": 260.0,
          "k": "0"
        },
        {
          "t": 260.28,
          "k": "+"
        },
        {
          "t": 260.48,
          "k": "2"
        },
        {
          "t": 260.71,
          "k": "2"
        },
        {
          "t": 260.94,
          "k": "0"
        },
        {
          "t": 261.17,
          "k": "0"
        },
        {
          "t": 261.4,
          "k": "0"
        },
        {
          "t": 261.66,
          "k": "+"
        },
        {
          "t": 261.92,
          "k": "2"
        },
        {
          "t": 262.18,
          "k": "8"
        },
        {
          "t": 262.44,
          "k": "0"
        },
        {
          "t": 262.69,
          "k": "0"
        },
        {
          "t": 262.95,
          "k": "0"
        },
        {
          "t": 263.24,
          "k": "+"
        },
        {
          "t": 263.48,
          "k": "9"
        },
        {
          "t": 263.74,
          "k": "0"
        },
        {
          "t": 264.01,
          "k": "5"
        },
        {
          "t": 264.27,
          "k": "0"
        },
        {
          "t": 264.54,
          "k": "0"
        },
        {
          "t": 264.8,
          "k": "0"
        },
        {
          "t": 265.7,
          "k": "="
        },
        {
          "t": 268.96,
          "k": "÷"
        },
        {
          "t": 269.52,
          "k": "5"
        },
        {
          "t": 270.38,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 282.6,
    "kind": "trap",
    "heading": "Trap 1 · The Outlier Effect",
    "myth": {
      "t": 283.86,
      "label": "Extreme Value",
      "text": "Average ₹2,00,000 = typical"
    },
    "strikeAt": 288.06,
    "truth": {
      "t": 288.06,
      "label": "Outlier",
      "text": "One extreme value pulls the mean 10× higher"
    }
  },
  {
    "t0": 294.32,
    "kind": "question",
    "heading": "Trap 2 · Gold-Loan Headline",
    "question": "Headline 2 · Gold Loans",
    "question2": "Gold-loan sanctions jumped 100% this week.",
    "question2At": 297.32,
    "question3": "100% jump in gold loans — what would you assume?",
    "question3At": 300.86,
    "hold": {
      "start": 304.6,
      "end": 310.6,
      "dur": 6.0
    }
  },
  {
    "t0": 310.8,
    "kind": "calcSum",
    "heading": "Trap 2 · 100% of What?",
    "given": {
      "t": 313.3,
      "text": "100% of what?",
      "text2": "Checking the gold-loan register",
      "text2At": 315.84,
      "text3": "Last week: 1 gold loan",
      "text3At": 317.32,
      "text4": "Last week: 1 · This week: 2",
      "text4At": 320.28
    },
    "steps": [
      {
        "t": 324.72,
        "text": "2 − 1 = 1 extra loan",
        "tone": "neutral"
      },
      {
        "t": 326.9,
        "text": "1 ÷ 1 = 1",
        "tone": "neutral"
      },
      {
        "t": 329.46,
        "text": "1 × 100 = 100% jump",
        "tone": "gold"
      },
      {
        "t": 331.34,
        "text": "Missing base creates fake boom",
        "tone": "coral"
      }
    ],
    "calc": {
      "t": 322.28,
      "presses": [
        {
          "t": 323.12,
          "k": "2"
        },
        {
          "t": 323.78,
          "k": "-"
        },
        {
          "t": 324.12,
          "k": "1"
        },
        {
          "t": 324.72,
          "k": "="
        },
        {
          "t": 325.86,
          "k": "÷"
        },
        {
          "t": 326.48,
          "k": "1"
        },
        {
          "t": 326.9,
          "k": "="
        },
        {
          "t": 328.22,
          "k": "×"
        },
        {
          "t": 328.8,
          "k": "1"
        },
        {
          "t": 329.0,
          "k": "0"
        },
        {
          "t": 329.2,
          "k": "0"
        },
        {
          "t": 329.46,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 337.0,
    "kind": "question",
    "heading": "Trap 3 · Cash-Counter Survey",
    "question": "Headline 3 · Mobile Banking Survey",
    "question2": "10–11 AM at cash counter: 24 of 30 said No",
    "question2At": 339.74,
    "question3": "80% against mobile banking (24 of 30)",
    "question3At": 348.5,
    "question4": "80% said No at cash counter. Cancel helpdesk?",
    "question4At": 352.04,
    "hold": {
      "start": 354.31,
      "end": 360.31,
      "dur": 6.0
    }
  },
  {
    "t0": 360.6,
    "kind": "cards",
    "heading": "Trap 3 · Biased Sample",
    "cards": [
      {
        "t": 362.74,
        "label": "10 AM Walk-ins",
        "big": "Convenience",
        "sub": "Pensioners & cash depositors",
        "sub2": "Easiest people to reach",
        "sub2At": 376.94,
        "tone": "coral"
      },
      {
        "t": 371.28,
        "label": "Missing Group",
        "big": "Representative",
        "sub": "Mobile users stayed away",
        "sub2": "Need sample of whole branch",
        "sub2At": 380.72,
        "tone": "teal"
      }
    ]
  }
];
