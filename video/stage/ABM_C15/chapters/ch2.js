window.ABM_C15_CHAPTERS = window.ABM_C15_CHAPTERS || {};
window.ABM_C15_CHAPTERS[2] = [
  {
    "t0": 186.14,
    "kind": "trap",
    "heading": "Moratorium (Repayment Holiday)",
    "myth": {
      "t": 206.04,
      "label": "COMMON EXAM TRAP",
      "body": "Moratorium waives interest too",
      "body2": "Pauses principal, never interest",
      "body2At": 212.0,
      "body3": "Pay interest unless funded",
      "body3At": 216.02
    },
    "truth": {
      "t": 186.14,
      "label": "ACTUAL RULE",
      "body": "6-month setup wait period",
      "body2": "Pauses principal repayment",
      "body2At": 195.78,
      "body3": "Pay interest monthly / quarterly",
      "body3At": 216.02
    }
  },
  {
    "t0": 225.68,
    "kind": "calcSum",
    "heading": "Worked Sum · 6-Month Moratorium Interest",
    "given": {
      "t": 225.68,
      "text": "Loan ₹1 Cr (₹100L) · 12% p.a. · 6 months",
      "stages": [
        {
          "t": 232.78,
          "text": "Monthly interest = ? · 6-month total = ?"
        },
        {
          "t": 247.28,
          "text": "₹100L × 12% p.a. · Simple interest"
        }
      ]
    },
    "hold": {
      "start": 237.01,
      "end": 247.01,
      "dur": 10.0,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 255.42,
        "text": "100 × 12% = ₹12 Lakh / year",
        "tone": "neutral"
      },
      {
        "t": 251.48,
        "text": "÷ 12 months = ₹1 Lakh / month",
        "tone": "teal"
      },
      {
        "t": 262.06,
        "text": "× 6 months = ₹6 Lakh (no principal)",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 247.28,
      "presses": [
        {
          "t": 251.34,
          "k": "1"
        },
        {
          "t": 252.412,
          "k": "0"
        },
        {
          "t": 253.484,
          "k": "0"
        },
        {
          "t": 254.556,
          "k": "×"
        },
        {
          "t": 255.628,
          "k": "1"
        },
        {
          "t": 256.7,
          "k": "2"
        },
        {
          "t": 257.772,
          "k": "÷"
        },
        {
          "t": 258.844,
          "k": "1"
        },
        {
          "t": 259.916,
          "k": "0"
        },
        {
          "t": 260.988,
          "k": "0"
        },
        {
          "t": 262.06,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 265.48,
    "kind": "list",
    "heading": "Term Loan Repayment Schedules",
    "items": [
      {
        "t": 265.48,
        "text": "1. Equal Principal + Reducing Interest",
        "stages": [
          {
            "t": 269.5,
            "text": "Matched to cash flow"
          },
          {
            "t": 272.96,
            "text": "1. Equal Principal + Reducing Interest"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 278.68,
        "text": "2. EMI — same monthly amount",
        "tone": "teal"
      },
      {
        "t": 285.02,
        "text": "3. Step-Up / Ballooning — grows later",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 295.96,
    "kind": "list",
    "heading": "Margin & Promoter Contribution",
    "items": [
      {
        "t": 295.96,
        "text": "Security: Hypothecation / Mortgage",
        "stages": [
          {
            "t": 309.64,
            "text": "When to bring margin?"
          },
          {
            "t": 312.58,
            "text": "3 accepted timings:"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 313.76,
        "text": "1. 100% upfront before loan",
        "tone": "gold"
      },
      {
        "t": 317.02,
        "text": "2. ~50% upfront + stages",
        "tone": "gold"
      },
      {
        "t": 319.94,
        "text": "3. Pro-rata side by side",
        "stages": [
          {
            "t": 323.7,
            "text": "Exam pick: 'Any of these'"
          }
        ],
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 331.2,
    "kind": "cards",
    "heading": "Eligibility & Bank ALM",
    "cards": [
      {
        "t": 331.2,
        "label": "ELIGIBLE BORROWERS",
        "big": "Any Entity",
        "sub": "Not companies alone",
        "subStages": [
          {
            "t": 336.04,
            "text": "Firm, trust, company"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 343.44,
        "label": "BANK RISK · ALM",
        "big": "4 Yr vs 1 Yr",
        "sub": "Long loan, short deposit",
        "subStages": [
          {
            "t": 353.04,
            "text": "Asset-Liability Mismatch"
          },
          {
            "t": 357.86,
            "text": "Manage liquidity risk"
          }
        ],
        "tone": "coral"
      }
    ]
  }
];
