window.ABM_C03d_CHAPTERS = window.ABM_C03d_CHAPTERS || {};
window.ABM_C03d_CHAPTERS[3] = [
  {
    "t0": 400.42,
    "kind": "list",
    "heading": "Turnaround & Composite Loan",
    "items": [
      {
        "t": 400.42,
        "text": "Small unit cannot wait 3 months",
        "text2": "≤ ₹25 L: decide in 14 working days",
        "text2At": 407.34,
        "tone": "gold"
      },
      {
        "t": 409.1,
        "text": "Machine + WC: no two counters",
        "text2": "Both from one window: up to ₹1 Cr",
        "text2At": 415.36,
        "text3": "Called a Composite Loan (≤ ₹1 Cr)",
        "text3At": 418.36,
        "tone": "teal"
      },
      {
        "t": 419.62,
        "text": "Watch out for ₹1 Cr vs ₹25 Cr",
        "text2": "RBI Composite cap = ₹1 Cr only",
        "text2At": 424.78,
        "text3": "₹25 Cr = Stressed MSME Revival",
        "text3At": 432.24,
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 437.0,
    "kind": "cards",
    "heading": "Rating Exemption & SRI Fund",
    "cards": [
      {
        "t": 437.0,
        "label": "No Rating",
        "big": "≤ ₹7.5 Cr",
        "sub": "External rating needed?",
        "sub2": "Exempt up to ₹7.5 Cr",
        "sub2At": 440.72,
        "sub3": "Retail-type borrower",
        "sub3At": 447.86,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 449.74,
        "label": "SRI Fund",
        "big": "₹50,000 Cr",
        "sub": "Needs equity partner",
        "sub2": "Self-Reliant India Fund",
        "sub2At": 456.26,
        "sub3": "₹10k Cr Govt + ₹40k Cr Pvt",
        "sub3At": 459.304,
        "sub4": "Fund of Funds (equity)",
        "sub4At": 466.26,
        "tone": "teal",
        "highlight": true
      }
    ],
    "foot": {
      "t": 453.0,
      "text": "Equity capital for growing MSMEs",
      "tone": "teal"
    }
  },
  {
    "t0": 470.98,
    "kind": "cards",
    "heading": "RBI Yearly Targets & Revival",
    "cards": [
      {
        "t": 470.98,
        "label": "MSE Growth",
        "big": "+20% / yr",
        "sub": "Total MSE credit",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 483.64,
        "label": "Micro Accounts",
        "big": "+10% / yr",
        "sub": "Account count",
        "tone": "teal"
      },
      {
        "t": 485.64,
        "label": "Micro Share",
        "big": "60% of MSE",
        "sub": "₹60 per ₹100 MSE",
        "sub2": "Stressed ≤ ₹25 Cr: Revival",
        "sub2At": 493.24,
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 504.94,
    "kind": "question",
    "heading": "Delayed Payments · MSMED Act",
    "question": "Unpaid bill · Buyer signed 90-day credit",
    "question2": "Is a 90-day payment term allowed?",
    "question2At": 508.98,
    "revealAt": 515.36,
    "answer": "No.",
    "answer2": "Max 45 days even by written agreement",
    "answer2At": 519.64,
    "answerTone": "teal",
    "hold": {
      "start": 511.08,
      "end": 515.08,
      "dur": 4.0
    }
  },
  {
    "t0": 521.0,
    "kind": "cards",
    "heading": "MSMED Act · Timelines & Penalty",
    "cards": [
      {
        "t": 521.0,
        "label": "No Agreement",
        "big": "15 Days",
        "sub": "If nothing written",
        "sub2": "Strictly 15 days only",
        "sub2At": 523.7,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 525.0,
        "label": "Late Penalty",
        "big": "3 × Bank Rate",
        "sub": "Clock turns against buyer",
        "sub2": "Compounded monthly rests",
        "sub2At": 529.26,
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 533.32,
    "kind": "calcSum",
    "heading": "Delayed Payment · Compound Interest",
    "given": {
      "t": 533.32,
      "text": "Bank Rate = 6.25%",
      "text2": "3 × 6.25% = 18.75% p.a.",
      "text2At": 536.68,
      "text3": "Bill ₹10 L · 2 months late",
      "text3At": 541.36,
      "text4": "Disputes: State MSE Facilitation Council",
      "text4At": 579.42
    },
    "steps": [
      {
        "t": 544.74,
        "text": "Monthly = 18.75% ÷ 12 = 1.5625%",
        "tone": "gold"
      },
      {
        "t": 550.9,
        "text": "₹10 L × (1.015625)^2 = ₹10,31,494",
        "tone": "teal"
      },
      {
        "t": 563.12,
        "text": "Interest due = ₹31,494",
        "text2": "No costly lawyer — MSEFC resolves",
        "text2At": 576.14,
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 570.3,
      "text": "₹31,494 penalty on ₹10 L in 2 months",
      "text2": "File claim at State MSE Facilitation Council",
      "text2At": 572.4,
      "tone": "gold"
    },
    "calc": {
      "t": 544.74,
      "presses": [
        {
          "t": 544.74,
          "k": "1"
        },
        {
          "t": 546.788,
          "k": "8"
        },
        {
          "t": 548.835,
          "k": "."
        },
        {
          "t": 550.883,
          "k": "7"
        },
        {
          "t": 552.93,
          "k": "5"
        },
        {
          "t": 554.977,
          "k": "÷"
        },
        {
          "t": 557.025,
          "k": "1"
        },
        {
          "t": 559.072,
          "k": "2"
        },
        {
          "t": 561.12,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 582.06,
    "kind": "question",
    "heading": "Your Turn · Penalty Rate",
    "question": "If Bank Rate = 5.5%, what is the penalty rate?",
    "revealAt": 592.98,
    "answer": "16.5% p.a. with monthly rests",
    "answerTone": "teal",
    "hold": {
      "start": 587.98,
      "end": 592.98,
      "dur": 5.0
    }
  }
];
