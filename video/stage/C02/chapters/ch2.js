window.C02_CHAPTERS = window.C02_CHAPTERS || {};
window.C02_CHAPTERS[2] = [
  {
    "t0": 138.56,
    "kind": "trap",
    "heading": "Borrowing Limits · 30 Nov 2026",
    "myth": {
      "t": 146.58,
      "label": "Old Notes (Commercial & SFB)",
      "body": "100% avg · 125% single-day cap",
      "strikeAt": 156.26
    },
    "truth": {
      "t": 156.26,
      "label": "Current Rule (Commercial + SFB)",
      "body": "Board-approved limits (IBL norms)",
      "body2": "Jun 2023 (Comm) · Nov 2026 (SFB)",
      "body2At": 160.78,
      "tone": "gold"
    }
  },
  {
    "t0": 169.16,
    "kind": "cards",
    "heading": "Exam Trap · Superseded Rule",
    "cards": [
      {
        "t": 169.16,
        "label": "Jul 2024 Recall",
        "body": "Many notes still quote 100% / 125%",
        "tone": "coral"
      },
      {
        "t": 180.48,
        "label": "Exam Check",
        "body": "100% cap for commercial bank = OUTDATED",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 190.64,
    "kind": "cards",
    "heading": "Fixed Caps · PB, RRB & Co-ops",
    "cards": [
      {
        "t": 190.64,
        "label": "Payments & RRBs",
        "big": "100% / 125%",
        "sub": "Avg / Peak (all 3 mkts)",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 201.04,
        "label": "Co-op Banks",
        "big": "2% Deposits",
        "sub": "Prev FY aggregate (all 3)",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 208.94,
    "kind": "cards",
    "heading": "PDs, NBFCs & Lending Side",
    "cards": [
      {
        "t": 208.94,
        "label": "PD · Call/Notice",
        "big": "225% NOF",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 219.54,
        "label": "PD · Term + ICD",
        "big": "400% NOF",
        "tone": "teal"
      },
      {
        "t": 228.38,
        "label": "NBFC · Term",
        "big": "200% NOF",
        "tone": "teal"
      },
      {
        "t": 234.14,
        "label": "Lending",
        "big": "Board Cap",
        "sub": "No RBI %",
        "tone": "gold",
        "highlight": true
      }
    ],
    "hold": {
      "start": 243.23,
      "end": 246.23,
      "dur": 3.0
    }
  },
  {
    "t0": 246.56,
    "kind": "calcSum",
    "heading": "Limit Sum · RRB Peak Cap",
    "steps": [
      {
        "t": 251.54,
        "text": "RRB Capital Funds = ₹800 cr",
        "tone": "neutral"
      },
      {
        "t": 253.36,
        "text": "Fortnightly avg (100%) = ₹800 cr",
        "text2": "Single-day peak cap (125%) = ?",
        "text2At": 258.82,
        "tone": "neutral"
      },
      {
        "t": 265.26,
        "text": "Peak: 800 × 1.25 = ₹1,000 cr",
        "tone": "gold"
      },
      {
        "t": 272.56,
        "text": "Trap: 125% = peak, never avg",
        "tone": "coral"
      }
    ],
    "calc": {
      "t": 265.26,
      "maxDecimals": 0,
      "presses": [
        {
          "t": 270.14,
          "k": "8"
        },
        {
          "t": 268.87,
          "k": "0"
        },
        {
          "t": 267.6,
          "k": "0"
        },
        {
          "t": 267.7,
          "k": "×"
        },
        {
          "t": 268.2,
          "k": "1"
        },
        {
          "t": 268.429,
          "k": "."
        },
        {
          "t": 268.658,
          "k": "2"
        },
        {
          "t": 268.887,
          "k": "5"
        },
        {
          "t": 269.2,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 261.0,
      "end": 265.0,
      "dur": 4.0,
      "label": "Single-day peak?"
    }
  },
  {
    "t0": 280.46,
    "kind": "calcSum",
    "heading": "Your Turn · Standalone PD Cap",
    "steps": [
      {
        "t": 284.94,
        "text": "PD Net Owned Fund = ₹400 cr",
        "tone": "neutral"
      },
      {
        "t": 286.0,
        "text": "Call & Notice limit (225%) = ?",
        "tone": "neutral"
      },
      {
        "t": 294.97,
        "text": "400 × 2.25 = ₹900 crore",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 294.97,
      "maxDecimals": 0,
      "presses": [
        {
          "t": 296.44,
          "k": "4"
        },
        {
          "t": 296.81,
          "k": "0"
        },
        {
          "t": 297.18,
          "k": "0"
        },
        {
          "t": 297.28,
          "k": "×"
        },
        {
          "t": 297.78,
          "k": "2"
        },
        {
          "t": 298.018,
          "k": "."
        },
        {
          "t": 298.257,
          "k": "2"
        },
        {
          "t": 298.495,
          "k": "5"
        },
        {
          "t": 299.32,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 288.76,
      "end": 294.76,
      "dur": 6.0,
      "label": "PD Call & Notice cap?"
    }
  },
  {
    "t0": 302.582,
    "kind": "cards",
    "heading": "NDS-Call & Overnight MIBOR",
    "cards": [
      {
        "t": 305.36,
        "label": "Reporting",
        "big": "15 Mins",
        "sub": "OTC deals on NDS-Call",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 313.44,
        "label": "FBIL MIBOR",
        "body": "Published by FBIL",
        "body2": "O/N MIBOR from NDS-Call",
        "body2At": 322.44,
        "tone": "teal"
      },
      {
        "t": 327.38,
        "label": "MIBOR-OIS",
        "body": "Floating leg vs fixed rate",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 334.08,
    "kind": "cards",
    "heading": "Exit, Timings & Interest Formula",
    "cards": [
      {
        "t": 334.08,
        "label": "Early Exit",
        "body": "Deals rarely cancel",
        "body2": "Notice/Term agreed · Term > 14d",
        "body2At": 337.58,
        "tone": "teal"
      },
      {
        "t": 342.0,
        "label": "Market Hours",
        "big": "9 AM – 7 PM",
        "sub": "Business days",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 346.32,
        "label": "Interest",
        "body": "P × R × Days ÷ 365",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 359.2,
    "kind": "question",
    "heading": "Unsecured Check · 1 of 3",
    "questionAt": 362.02,
    "question": "Unsecured interbank loan for 10 days?",
    "revealAt": 371.28,
    "answer": "Notice Money (2 to 14 days)",
    "answerTone": "teal",
    "hold": {
      "start": 367.03,
      "end": 371.03,
      "dur": 4.0
    }
  },
  {
    "t0": 377.545,
    "kind": "question",
    "heading": "Unsecured Check · 2 of 3",
    "question": "Who sets a Small Finance Bank's Call cap?",
    "revealAt": 386.16,
    "answer": "Its own Board (within IBL norms)",
    "answerTone": "gold",
    "hold": {
      "start": 381.97,
      "end": 385.97,
      "dur": 4.0
    }
  },
  {
    "t0": 393.385,
    "kind": "question",
    "heading": "Unsecured Check · 3 of 3",
    "question": "Can a corporate borrow in Term Money?",
    "options": [
      {
        "t": 396.66,
        "text": "Yes",
        "correct": false
      },
      {
        "t": 396.66,
        "text": "No — lend only",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "revealAt": 403.32,
    "answer": "No",
    "answer2": "No — companies may only lend",
    "answer2At": 404.24,
    "answerTone": "coral",
    "hold": {
      "start": 399.12,
      "end": 403.12,
      "dur": 4.0
    }
  },
  {
    "t0": 406.64,
    "kind": "cards",
    "heading": "Unsecured Side · Summary",
    "cards": [
      {
        "t": 406.64,
        "label": "Tenors",
        "body": "Call O/N · Notice 2–14d · Term 15d–1yr",
        "highlightAt": 412.86,
        "tone": "gold"
      },
      {
        "t": 414.4,
        "label": "Caps & Access",
        "body": "Comm/SFB: Board · RRB/PB: 100/125% · Corp: Lend",
        "tone": "teal",
        "highlight": true
      }
    ]
  }
];
