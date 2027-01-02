window.ABM_C12_CHAPTERS = window.ABM_C12_CHAPTERS || {};
window.ABM_C12_CHAPTERS[1] = [
  {
    "t0": 0.5,
    "kind": "cards",
    "heading": "Working Capital Without Stock",
    "cards": [
      {
        "t": 0.5,
        "label": "SOFTWARE",
        "big": "Zero Stock",
        "sub": "Blank sheet",
        "subStages": [
          {
            "t": 11.1,
            "text": "No warehouse"
          },
          {
            "t": 20.78,
            "text": "30 engineers"
          },
          {
            "t": 25.54,
            "text": "Nothing to count"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 36.2,
        "label": "METHOD",
        "big": "Cash Gap",
        "sub": "Salaries vs invoices",
        "subStages": [
          {
            "t": 45.92,
            "text": "Cash budget"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 53.92,
        "label": "TODAY",
        "big": "3 Pillars",
        "sub": "Three things today",
        "subStages": [
          {
            "t": 56.62,
            "text": "1. IT appraisal"
          },
          {
            "t": 60.78,
            "text": "2. 60/40 loan split"
          },
          {
            "t": 65.66,
            "text": "3. CCF & CP rules"
          }
        ],
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 68.7,
    "kind": "cards",
    "heading": "Software Working Capital Rules",
    "cards": [
      {
        "t": 68.7,
        "label": "INPUT",
        "big": "Salaries",
        "sub": "No steel or stock",
        "subStages": [
          {
            "t": 72.14,
            "text": "Blank stock sheet"
          },
          {
            "t": 82.42,
            "text": "Paid on 1st"
          }
        ],
        "tone": "coral"
      },
      {
        "t": 88.12,
        "label": "CASH GAP",
        "big": "60–90 Days",
        "sub": "Foreign invoices",
        "subStages": [
          {
            "t": 98.22,
            "text": "2-month wait"
          },
          {
            "t": 108.82,
            "text": "No stock norms"
          },
          {
            "t": 117.76,
            "text": "RBI yardstick"
          },
          {
            "t": 125.46,
            "text": "Bank Board policy"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 130.56,
        "label": "LIMIT ≤ ₹2 CR",
        "big": "20% Sales",
        "sub": "Small IT units",
        "subStages": [
          {
            "t": 137.36,
            "text": "Share of turnover"
          },
          {
            "t": 145.38,
            "text": "Projected turnover"
          }
        ],
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 148.48,
    "kind": "calcSum",
    "heading": "Turnover Yardstick · Limit ≤ ₹2 Cr",
    "given": {
      "t": 148.48,
      "text": "Turnover ₹8 Cr · Limit < ₹2 Cr",
      "stages": [
        {
          "t": 151.92,
          "text": "Projected sales = ₹8 Cr"
        }
      ]
    },
    "steps": [
      {
        "t": 160.82,
        "text": "₹8 Cr × 20% = ₹1.60 Cr",
        "tone": "gold"
      },
      {
        "t": 172.04,
        "text": "Check: ₹800L ÷ 5 = ₹160L",
        "tone": "teal"
      },
      {
        "t": 182.44,
        "text": "Margin + receivables charge",
        "tone": "neutral"
      }
    ],
    "calc": {
      "showAt": 159.42,
      "presses": [
        {
          "t": 160.82,
          "k": "8"
        },
        {
          "t": 162.1,
          "k": "×"
        },
        {
          "t": 163.38,
          "k": "2"
        },
        {
          "t": 164.66,
          "k": "0"
        },
        {
          "t": 165.94,
          "k": "%"
        }
      ],
      "result": "1.6",
      "resultAt": 166.18
    },
    "foot": {
      "t": 169.518,
      "text": "Assessed Limit = ₹160 Lakh"
    }
  },
  {
    "t0": 189.84,
    "kind": "cards",
    "heading": "Above ₹2 Cr · Monthly Cash Budget",
    "cards": [
      {
        "t": 189.84,
        "label": "LIMIT > ₹2 CR",
        "big": "Cash Budget",
        "sub": "Larger IT units",
        "subStages": [
          {
            "t": 196.48,
            "text": "20% hides swings"
          },
          {
            "t": 208.22,
            "text": "Monthly budget"
          },
          {
            "t": 209.44,
            "text": "Inflows vs outflows"
          },
          {
            "t": 221.86,
            "text": "Peak deficit · Qtrly"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 226.92,
        "label": "3 RISKS",
        "big": "No Stock",
        "sub": "Field concern",
        "subStages": [
          {
            "t": 238.3,
            "text": "3 IT lending risks"
          },
          {
            "t": 241.76,
            "text": "Staff attrition"
          },
          {
            "t": 244.82,
            "text": "Client concentration"
          },
          {
            "t": 248.62,
            "text": "IP / milestone disputes"
          }
        ],
        "tone": "coral"
      },
      {
        "t": 252.98,
        "label": "COVER",
        "big": "ECGC",
        "sub": "Export receivables",
        "subStages": [
          {
            "t": 264.3,
            "text": "Export credit rates"
          }
        ],
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 267.34,
    "kind": "question",
    "heading": "Desk Check · Software Limit",
    "question": "Quick check at Omkar's desk",
    "hold": {
      "start": 287.78,
      "end": 292.78,
      "dur": 5,
      "pauseSign": true
    },
    "revealAt": 293.02,
    "answer": "Monthly Cash Budget",
    "answerStages": [
      {
        "t": 295.14,
        "text": "≤ ₹2 Cr: 20% · > ₹2 Cr: Cash Budget"
      }
    ],
    "question2": "Zero stock · Needs ₹3 Cr",
    "question2At": 273.52,
    "question3": "20% turnover or cash budget?",
    "question3At": 279.62,
    "question4": "Which method fits above ₹2 Cr?",
    "question4At": 284.16
  }
];
