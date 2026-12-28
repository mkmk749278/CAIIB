window.C02B_CHAPTERS = window.C02B_CHAPTERS || {};
window.C02B_CHAPTERS[2] = [
  {
    "t0": 108.34,
    "kind": "corridor",
    "heading": "LAF Policy Corridor",
    "items": {
      "wacr": {
        "t": 113.96,
        "label": "WACR (Call Rate)",
        "label2": "WACR · Operating Target",
        "label2At": 120.0,
        "climbAt": 156.48
      },
      "repo": {
        "t": 125.44,
        "label": "Repo · 6.00%",
        "sub": "4 Dec 2026"
      },
      "band": {
        "t": 131.843,
        "text": "±25 bps (50 bps)"
      },
      "sdf": {
        "t": 138.92,
        "label": "Floor · SDF 5.75%",
        "sub": "Park cash",
        "subAt": 144.98
      },
      "msf": {
        "t": 148.12,
        "label": "Ceiling · MSF 6.25%",
        "sub": "= Bank Rate"
      }
    },
    "foot": {
      "t": 156.48,
      "text": "Call rate capped at 6.25%",
      "tone": "gold"
    }
  },
  {
    "t0": 166.12,
    "kind": "question",
    "heading": "SDF Trap Check",
    "questionAt": 167.78,
    "question": "Does RBI give G-Sec collateral for SDF?",
    "options": [
      {
        "t": 170.32,
        "text": "Yes — G-Sec collateral",
        "correct": false
      },
      {
        "t": 170.32,
        "text": "No — zero collateral",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "revealAt": 178.58,
    "answer": "No — zero collateral",
    "answer2": "Reverse repo needed collateral · SDF needs zero",
    "answer2At": 179.8,
    "answerTone": "teal",
    "hold": {
      "start": 174.31,
      "end": 178.31,
      "dur": 4.0
    }
  },
  {
    "t0": 185.2,
    "kind": "cards",
    "heading": "Standing Deposit Facility (SDF)",
    "cards": [
      {
        "t": 185.2,
        "label": "Floor Since",
        "big": "Apr 2022",
        "sub": "Replaced Reverse Repo",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 193.063,
        "label": "Legal Basis",
        "big": "Sec 17",
        "sub": "RBI Act (2018)",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 196.94,
    "kind": "cards",
    "heading": "SDF Key Rules",
    "cards": [
      {
        "t": 199.04,
        "label": "Minimum",
        "big": "₹1 Crore",
        "sub": "No upper cap",
        "tone": "teal"
      },
      {
        "t": 203.62,
        "label": "Reserves",
        "big": "SLR Only",
        "sub": "Never CRR",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 210.1,
        "label": "Eligible",
        "big": "All LAF",
        "sub": "Includes SPDs",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 220.7,
    "kind": "cards",
    "heading": "MSF · Borrowing at the Ceiling",
    "cards": [
      {
        "t": 220.7,
        "label": "SLR Dip",
        "big": "2% NDTL",
        "sub": "Overnight into SLR",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 232.28,
        "label": "NDTL Base",
        "big": "2 Fortnights",
        "sub": "2nd preceding fortnight",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 245.88,
      "text": "Up to 2% dip needs no SLR waiver",
      "tone": "gold"
    }
  },
  {
    "t0": 246.72,
    "kind": "trap",
    "heading": "Watch the Covid Trap",
    "myth": {
      "t": 246.72,
      "label": "Old Covid Rule (Dec 2021)",
      "body": "3% NDTL dip",
      "strikeAt": 249.92
    },
    "truth": {
      "t": 252.408,
      "label": "Current MSF Rule",
      "body": "2% NDTL current limit",
      "tone": "gold"
    }
  },
  {
    "t0": 254.48,
    "kind": "cards",
    "heading": "MSF Rules & Daily Window",
    "cards": [
      {
        "t": 254.48,
        "label": "MSF Bids",
        "big": "₹1 cr min",
        "sub": "No SPDs",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 262.28,
        "label": "SDF & MSF",
        "big": "7:00–11:59 PM",
        "sub": "Daily · Weekend reversals",
        "tone": "teal",
        "highlight": true
      }
    ],
    "hold": {
      "start": 271.01,
      "end": 274.01,
      "dur": 3.0
    }
  },
  {
    "t0": 274.26,
    "kind": "calcSum",
    "heading": "Worked Sum · MSF Dip Limit",
    "given": {
      "t": 276.42,
      "text": "NDTL = ₹15,000 crore"
    },
    "prompt": {
      "t": 280.32,
      "until": 288.38,
      "text": "Maximum 2% SLR dip = ?"
    },
    "steps": [
      {
        "t": 288.38,
        "text": "15,000 × 0.02",
        "tone": "neutral"
      },
      {
        "t": 292.44,
        "text": "= ₹300 crore",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 288.38,
      "maxDecimals": 2,
      "presses": [
        {
          "t": 288.92,
          "k": "1"
        },
        {
          "t": 289.17,
          "k": "5"
        },
        {
          "t": 289.42,
          "k": "0"
        },
        {
          "t": 289.67,
          "k": "0"
        },
        {
          "t": 289.92,
          "k": "0"
        },
        {
          "t": 290.02,
          "k": "×"
        },
        {
          "t": 291.96,
          "k": "0"
        },
        {
          "t": 292.082,
          "k": "."
        },
        {
          "t": 292.205,
          "k": "0"
        },
        {
          "t": 292.327,
          "k": "2"
        },
        {
          "t": 292.44,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 283.18,
      "end": 288.18,
      "dur": 5.0
    }
  },
  {
    "t0": 293.62,
    "kind": "calcSum",
    "heading": "Worked Sum · Overnight MSF Interest",
    "given": {
      "t": 293.62,
      "text": "₹200 cr · 6.25% · 1 night (365-day year)"
    },
    "steps": [
      {
        "t": 302.14,
        "text": "₹200 crore = 20,000 lakh",
        "tone": "neutral"
      },
      {
        "t": 305.06,
        "text": "20,000 × 0.0625 ÷ 365",
        "tone": "neutral"
      },
      {
        "t": 311.005,
        "text": "= ₹3.42 lakh (1 night)",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 305.06,
      "maxDecimals": 2,
      "presses": [
        {
          "t": 305.54,
          "k": "2"
        },
        {
          "t": 305.745,
          "k": "0"
        },
        {
          "t": 305.95,
          "k": "0"
        },
        {
          "t": 306.155,
          "k": "0"
        },
        {
          "t": 306.36,
          "k": "0"
        },
        {
          "t": 306.46,
          "k": "×"
        },
        {
          "t": 306.74,
          "k": "0"
        },
        {
          "t": 307.035,
          "k": "."
        },
        {
          "t": 307.329,
          "k": "0"
        },
        {
          "t": 307.624,
          "k": "6"
        },
        {
          "t": 307.918,
          "k": "2"
        },
        {
          "t": 308.213,
          "k": "5"
        },
        {
          "t": 308.6,
          "k": "÷"
        },
        {
          "t": 309.52,
          "k": "3"
        },
        {
          "t": 309.908,
          "k": "6"
        },
        {
          "t": 310.295,
          "k": "5"
        },
        {
          "t": 311.005,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 314.46,
    "kind": "calcSum",
    "heading": "Your Turn · Max MSF Dip",
    "given": {
      "t": 316.16,
      "text": "NDTL = ₹22,500 crore"
    },
    "prompt": {
      "t": 321.14,
      "until": 334.62,
      "text": "Max MSF dip into SLR = ?"
    },
    "steps": [
      {
        "t": 334.62,
        "text": "22,500 × 0.02",
        "tone": "neutral"
      },
      {
        "t": 337.533,
        "text": "= ₹450 crore",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 334.62,
      "maxDecimals": 2,
      "presses": [
        {
          "t": 335.1,
          "k": "2"
        },
        {
          "t": 335.44,
          "k": "2"
        },
        {
          "t": 335.78,
          "k": "5"
        },
        {
          "t": 336.12,
          "k": "0"
        },
        {
          "t": 336.46,
          "k": "0"
        },
        {
          "t": 336.56,
          "k": "×"
        },
        {
          "t": 336.96,
          "k": "0"
        },
        {
          "t": 337.106,
          "k": "."
        },
        {
          "t": 337.252,
          "k": "0"
        },
        {
          "t": 337.398,
          "k": "2"
        },
        {
          "t": 337.533,
          "k": "="
        }
      ]
    },
    "foot": {
      "t": 341.82,
      "text": "Trap: ₹675 cr uses old 3% rule",
      "tone": "coral"
    },
    "hold": {
      "start": 324.42,
      "end": 334.42,
      "dur": 10.0,
      "pauseSign": true
    }
  },
  {
    "t0": 346.1,
    "kind": "question",
    "heading": "Corridor Check 1",
    "questionAt": 348.5,
    "question": "RBI's single operating target of monetary policy?",
    "revealAt": 356.325,
    "answer": "Overnight Weighted Average Call Rate (WACR)",
    "answerTone": "gold",
    "hold": {
      "start": 352.15,
      "end": 356.15,
      "dur": 4.0
    }
  },
  {
    "t0": 360.78,
    "kind": "question",
    "heading": "Corridor Check 2",
    "question": "Does an SDF balance count toward CRR or SLR?",
    "options": [
      {
        "t": 363.3,
        "text": "CRR",
        "correct": false
      },
      {
        "t": 364.28,
        "text": "SLR",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "revealAt": 369.52,
    "answer": "SLR only — never CRR",
    "answerTone": "teal",
    "hold": {
      "start": 365.36,
      "end": 369.36,
      "dur": 4.0
    }
  },
  {
    "t0": 372.2,
    "kind": "question",
    "heading": "Corridor Check 3",
    "question": "Can a Standalone Primary Dealer borrow under MSF?",
    "options": [
      {
        "t": 373.4,
        "text": "Yes",
        "correct": false
      },
      {
        "t": 373.4,
        "text": "No",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 380.56,
    "answer": "No — SPDs access SDF & repo, not MSF",
    "hold": {
      "start": 376.35,
      "end": 380.35,
      "dur": 4.0
    }
  },
  {
    "t0": 386.48,
    "kind": "cards",
    "heading": "Corridor Summary",
    "cards": [
      {
        "t": 386.48,
        "label": "Floor · SDF",
        "big": "5.75%",
        "sub": "No collateral",
        "tone": "teal"
      },
      {
        "t": 391.44,
        "label": "Ceiling · MSF",
        "big": "6.25%",
        "sub": "2% SLR dip",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foot": {
      "t": 396.44,
      "text": "Call rate stays between them",
      "tone": "gold"
    }
  }
];
