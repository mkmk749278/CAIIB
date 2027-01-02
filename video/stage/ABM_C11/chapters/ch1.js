window.ABM_C11_CHAPTERS = window.ABM_C11_CHAPTERS || {};
window.ABM_C11_CHAPTERS[1] = [
  {
    "t0": 0.0,
    "kind": "cards",
    "heading": "Sizing Working Capital · MPBF",
    "cards": [
      {
        "t": 0.5,
        "label": "QUESTION",
        "big": "60-Day Cycle",
        "sub": "How much limit?",
        "subStages": [
          {
            "t": 10.24,
            "text": "60-day cash gap"
          },
          {
            "t": 14.62,
            "text": "60 days needed"
          },
          {
            "t": 19.34,
            "text": "Find MPBF"
          },
          {
            "t": 32.94,
            "text": "3 MPBF methods"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 36.36,
        "label": "CORE PRINCIPLE",
        "big": "Shared Risk",
        "sub": "Never 100% bank",
        "subStages": [
          {
            "t": 42.98,
            "text": "Owner + Bank"
          },
          {
            "t": 50.12,
            "text": "Monthly stock check"
          },
          {
            "t": 55.12,
            "text": "Calculator ready"
          },
          {
            "t": 58.98,
            "text": "Exact rupee limit"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 68.24,
        "label": "TODAY",
        "big": "4 Tools",
        "sub": "1. Nayak",
        "subStages": [
          {
            "t": 73.12,
            "text": "2. Tandon I & II"
          },
          {
            "t": 78.1,
            "text": "3. Drawing Power"
          },
          {
            "t": 79.92,
            "text": "4. Cash Budget"
          }
        ],
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 83.68,
    "kind": "cards",
    "heading": "Matching Method to Borrower",
    "cards": [
      {
        "t": 83.68,
        "label": "SMALL MSE",
        "big": "Nayak Method",
        "sub": "Fits MSEs",
        "subStages": [
          {
            "t": 98.92,
            "text": "Small unit"
          },
          {
            "t": 109.18,
            "text": "No stock sheet"
          },
          {
            "t": 115.58,
            "text": "Fast MSE credit"
          },
          {
            "t": 125.36,
            "text": "Limits ≤ ₹5 Cr"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 93.28,
        "label": "MID / LARGE",
        "big": "Tandon I & II",
        "sub": "Balance sheet",
        "tone": "teal"
      },
      {
        "t": 95.22,
        "label": "SEASONAL",
        "big": "Cash Budget",
        "sub": "Sugar & tea",
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 138.42,
    "kind": "cards",
    "heading": "Nayak Turnover Split (≤ ₹5 Cr)",
    "cards": [
      {
        "t": 138.42,
        "label": "TOTAL NEED",
        "big": "25% Sales",
        "sub": "4 turns / yr",
        "subStages": [
          {
            "t": 148.64,
            "text": "~90 days tied up"
          },
          {
            "t": 153.22,
            "text": "One-fourth of sales"
          },
          {
            "t": 157.7,
            "text": "25% of turnover"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 164.86,
        "label": "BORROWER NWC",
        "big": "Min 5%",
        "sub": "Owner margin",
        "subStages": [
          {
            "t": 170.1,
            "text": "Min 5% NWC"
          }
        ],
        "tone": "coral"
      },
      {
        "t": 180.36,
        "label": "BANK FINANCE",
        "big": "Min 20%",
        "sub": "Min 20% bank",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 183.14,
    "kind": "calcSum",
    "heading": "Worked Sum · Nayak Turnover",
    "given": {
      "t": 183.14,
      "text": "Projected Sales = ₹400 Lakh",
      "stages": [
        {
          "t": 192.62,
          "text": "Sales ₹400L (₹4 Cr) · MSE"
        },
        {
          "t": 204.291,
          "text": "400 × 25% = ₹100L Need"
        },
        {
          "t": 216.5,
          "text": "400 × 20% = ₹80L Bank"
        }
      ]
    },
    "steps": [
      {
        "t": 198.14,
        "text": "Total Need: 400 × 25% = ₹100L",
        "tone": "gold"
      },
      {
        "t": 208.54,
        "text": "Min Bank: 400 × 20% = ₹80L",
        "tone": "teal"
      },
      {
        "t": 218.38,
        "text": "Owner Margin: 400 × 5% = ₹20L",
        "tone": "neutral"
      }
    ],
    "calc": {
      "showAt": 198.14,
      "presses": [
        {
          "t": 198.14,
          "k": "4"
        },
        {
          "t": 199.165,
          "k": "0"
        },
        {
          "t": 200.19,
          "k": "0"
        },
        {
          "t": 201.215,
          "k": "×"
        },
        {
          "t": 202.241,
          "k": "2"
        },
        {
          "t": 203.266,
          "k": "5"
        },
        {
          "t": 204.291,
          "k": "%"
        },
        {
          "t": 208.54,
          "k": "4"
        },
        {
          "t": 209.867,
          "k": "0"
        },
        {
          "t": 211.193,
          "k": "0"
        },
        {
          "t": 212.52,
          "k": "×"
        },
        {
          "t": 213.847,
          "k": "2"
        },
        {
          "t": 215.173,
          "k": "0"
        },
        {
          "t": 216.5,
          "k": "%"
        }
      ],
      "result": "80",
      "resultAt": 216.5
    },
    "foot": {
      "t": 227.0,
      "text": "Check: ₹80L + ₹20L = ₹100L"
    }
  },
  {
    "t0": 230.68,
    "kind": "trap",
    "heading": "Nayak Trap & Higher Actual NWC",
    "myth": {
      "t": 230.68,
      "label": "COMMON TRAP",
      "body": "Watch out for 25%",
      "body2": "Never sanction 25% as bank loan",
      "body2At": 235.52,
      "body3": "Less than 5%? Owner brings rest",
      "body3At": 262.9
    },
    "truth": {
      "t": 244.28,
      "label": "CORRECT RULE",
      "body": "20% Bank + 5% Owner",
      "body2": "Actual NWC ₹26L → Need ₹100L",
      "body2At": 253.6,
      "body3": "Bank fills gap: ₹74L (not ₹80L)",
      "body3At": 259.9
    }
  },
  {
    "t0": 266.16,
    "kind": "cards",
    "heading": "Digital Turnover Enhancement",
    "cards": [
      {
        "t": 266.16,
        "label": "RBI FLOOR",
        "big": "20% Sales",
        "sub": "Nayak Committee baseline",
        "subStages": [
          {
            "t": 276.22,
            "text": "Mandatory floor across banks"
          }
        ],
        "tone": "neutral"
      },
      {
        "t": 283.36,
        "label": "DIGITAL PORTION",
        "big": "Up to 30%",
        "sub": "IBA & bank-policy reward",
        "subStages": [
          {
            "t": 291.6,
            "text": "UPI & bank transfers trail"
          },
          {
            "t": 305.4,
            "text": "Clean verifiable cash flow"
          }
        ],
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 308.78,
    "kind": "calcSum",
    "heading": "Digital vs Non-Digital Limit",
    "given": {
      "t": 308.78,
      "text": "Total ₹400L · ₹250L Cash + ₹150L Digital",
      "stages": [
        {
          "t": 315.12,
          "text": "Non-digital ₹250L · Digital ₹150L"
        },
        {
          "t": 352.3,
          "text": "Exam: 20%/5% RBI · 30% digital policy"
        }
      ]
    },
    "steps": [
      {
        "t": 322.12,
        "text": "Non-digital: 250 × 20% = ₹50L",
        "tone": "neutral"
      },
      {
        "t": 331.58,
        "text": "Digital: 150 × 30% = ₹45L",
        "tone": "teal"
      },
      {
        "t": 341.22,
        "text": "Total Limit: 50 + 45 = ₹95L (+₹15L)",
        "tone": "gold"
      }
    ],
    "calc": {
      "showAt": 322.12,
      "presses": [
        {
          "t": 322.12,
          "k": "2"
        },
        {
          "t": 323.036,
          "k": "5"
        },
        {
          "t": 323.951,
          "k": "0"
        },
        {
          "t": 324.866,
          "k": "×"
        },
        {
          "t": 325.782,
          "k": "2"
        },
        {
          "t": 326.697,
          "k": "0"
        },
        {
          "t": 327.613,
          "k": "%"
        },
        {
          "t": 331.58,
          "k": "1"
        },
        {
          "t": 332.84,
          "k": "5"
        },
        {
          "t": 334.1,
          "k": "0"
        },
        {
          "t": 335.36,
          "k": "×"
        },
        {
          "t": 336.62,
          "k": "3"
        },
        {
          "t": 337.88,
          "k": "0"
        },
        {
          "t": 339.14,
          "k": "%"
        }
      ],
      "result": "95",
      "resultAt": 345.16
    },
    "foot": {
      "t": 363.42,
      "text": "30% applies ONLY to digital portion"
    }
  },
  {
    "t0": 369.96,
    "kind": "calcSum",
    "heading": "Your Turn · Nayak Turnover",
    "given": {
      "t": 369.96,
      "text": "Sales ₹300 Lakh · All non-digital",
      "stages": [
        {
          "t": 376.74,
          "text": "₹300L non-digital · Nayak method"
        },
        {
          "t": 383.48,
          "text": "Find Need, Bank Finance & Margin"
        }
      ]
    },
    "hold": {
      "start": 389.15,
      "end": 404.15,
      "dur": 15.0,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 404.5,
        "text": "Total Need: 300 × 25% = ₹75L",
        "tone": "gold"
      },
      {
        "t": 411.68,
        "text": "Min Bank: 300 × 20% = ₹60L",
        "tone": "teal"
      },
      {
        "t": 418.72,
        "text": "Owner Margin: 300 × 5% = ₹15L",
        "tone": "neutral"
      }
    ],
    "calc": {
      "showAt": 404.5,
      "presses": [
        {
          "t": 404.5,
          "k": "3"
        },
        {
          "t": 405.157,
          "k": "0"
        },
        {
          "t": 405.813,
          "k": "0"
        },
        {
          "t": 406.47,
          "k": "×"
        },
        {
          "t": 407.127,
          "k": "2"
        },
        {
          "t": 407.783,
          "k": "5"
        },
        {
          "t": 408.44,
          "k": "%"
        }
      ],
      "result": "75",
      "resultAt": 408.44
    },
    "foot": {
      "t": 423.16,
      "text": "Check: ₹60L + ₹15L = ₹75L"
    }
  },
  {
    "t0": 427.9,
    "kind": "cards",
    "heading": "Hidden Current Ratio · Turnover Method",
    "cards": [
      {
        "t": 427.9,
        "label": "RATIO FORMULA",
        "big": "25 ÷ 20",
        "sub": "Current Assets ÷ Bank Loan",
        "subStages": [
          {
            "t": 432.92,
            "text": "Hidden Current Ratio?"
          },
          {
            "t": 435.34,
            "text": "25 parts CA ÷ 20 parts CL"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 442.5,
        "label": "NAYAK RATIO",
        "big": "1.25 : 1",
        "sub": "vs 1.33 standard benchmark",
        "subStages": [
          {
            "t": 452.311,
            "text": "Standard Tandon II benchmark: 1.33"
          }
        ],
        "tone": "teal"
      }
    ]
  }
];
