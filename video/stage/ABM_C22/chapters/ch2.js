window.ABM_C22_CHAPTERS = window.ABM_C22_CHAPTERS || {};
window.ABM_C22_CHAPTERS[2] = [
  {
    "t0": 259.28,
    "kind": "cards",
    "heading": "Expected Loss · EL = PD × LGD × EAD",
    "cards": [
      {
        "t": 259.28,
        "label": "Pricing Risk",
        "big": "EL (₹)",
        "sub": "Rupee loss number",
        "tone": "gold",
        "cues": [
          {
            "t": 263.44,
            "text": "Needed to fix interest rate"
          },
          {
            "t": 267.26,
            "text": "Called Expected Loss (EL)"
          }
        ]
      },
      {
        "t": 271.36,
        "label": "Three Questions",
        "big": "PD×LGD×EAD",
        "sub": "Multiply all three",
        "tone": "teal",
        "highlightAt": 280.56,
        "cues": [
          {
            "t": 273.22,
            "text": "1. How likely to fail? (PD)"
          },
          {
            "t": 276.78,
            "text": "2. % lost on default? (LGD)"
          },
          {
            "t": 278.84,
            "text": "3. ₹ owed that day? (EAD)"
          }
        ]
      }
    ]
  },
  {
    "t0": 282.52,
    "kind": "cards",
    "heading": "PD & LGD · Two Core Inputs",
    "cards": [
      {
        "t": 282.52,
        "label": "PD · Prob. of Default",
        "big": "1-Year %",
        "sub": "Chance of default",
        "tone": "teal",
        "cues": [
          {
            "t": 284.54,
            "text": "Likelihood borrower fails"
          },
          {
            "t": 287.34,
            "text": "Measured over 1 year"
          }
        ]
      },
      {
        "t": 289.5,
        "label": "LGD · Loss Given Def.",
        "big": "1 − Recov.",
        "sub": "60% back → 40% loss",
        "tone": "coral",
        "highlightAt": 295.48,
        "cues": [
          {
            "t": 291.74,
            "text": "% lost after security sale"
          },
          {
            "t": 295.82,
            "text": "60% recovered → 40% LGD"
          }
        ]
      }
    ]
  },
  {
    "t0": 299.6,
    "kind": "cards",
    "heading": "Recovery Risk & EAD",
    "cards": [
      {
        "t": 299.6,
        "label": "Recovery Risk",
        "big": "Uncertain",
        "sub": "Less or later cash",
        "tone": "coral",
        "cues": [
          {
            "t": 303.1,
            "text": "Recovery less or delayed"
          },
          {
            "t": 307.14,
            "text": "Called recovery risk"
          },
          {
            "t": 311.9,
            "text": "4: default, spread, cut, recov."
          }
        ]
      },
      {
        "t": 317.5,
        "label": "EAD · Exposure",
        "big": "Drawn+More",
        "sub": "Owed at default day",
        "tone": "gold",
        "highlightAt": 317.5,
        "cues": [
          {
            "t": 319.64,
            "text": "Exposure at Default"
          },
          {
            "t": 323.6,
            "text": "Drawn + future drawdowns"
          }
        ]
      }
    ]
  },
  {
    "t0": 327.64,
    "kind": "cards",
    "heading": "Exam Trap · Security Reduces LGD, Not PD",
    "cards": [
      {
        "t": 327.64,
        "label": "Omkar's Guess",
        "big": "Low PD?",
        "sub": "Warehouse held",
        "tone": "coral",
        "cues": [
          {
            "t": 331.7,
            "text": "Cuts PD?"
          },
          {
            "t": 334.92,
            "text": "No — Vaishali"
          },
          {
            "t": 336.84,
            "text": "Warehouse ≠ sales"
          }
        ]
      },
      {
        "t": 339.86,
        "label": "Rule",
        "big": "LGD ↓",
        "sub": "PD unchanged",
        "tone": "teal",
        "highlightAt": 345.94,
        "cues": [
          {
            "t": 342.46,
            "text": "Lose less on default"
          }
        ]
      }
    ],
    "foot": {
      "t": 344.5,
      "text": "Security cuts LGD, not PD",
      "tone": "gold"
    }
  },
  {
    "t0": 348.26,
    "kind": "cards",
    "heading": "Worked Sum · Panhala Castings EL",
    "cards": [
      {
        "t": 348.26,
        "label": "Inputs",
        "big": "₹80 Lakh",
        "sub": "PD 3% · Recov 60%",
        "tone": "teal",
        "cues": [
          {
            "t": 350.54,
            "text": "EAD = ₹80 lakh"
          },
          {
            "t": 354.18,
            "text": "PD = 3% · Recovery = 60%"
          },
          {
            "t": 357.98,
            "text": "LGD = 100% − 60% = 40%"
          }
        ]
      },
      {
        "t": 362.7,
        "label": "Expected Loss",
        "big": "EL = ?",
        "sub": "80 L × 3% × 40%",
        "tone": "gold",
        "highlightAt": 368.5,
        "cues": [
          {
            "t": 366.74,
            "text": "₹80 L × 0.03 = ₹2.40 L"
          },
          {
            "t": 368.5,
            "text": "× 0.40 = ₹0.96 L (₹96k)"
          }
        ],
        "big2": "₹96,000",
        "big2At": 374.2
      }
    ],
    "foot": {
      "t": 375.02,
      "text": "Average expected loss ≈ ₹96,000/year",
      "tone": "gold"
    }
  },
  {
    "t0": 382.28,
    "kind": "question",
    "heading": "Your Turn · Gadhinglaj Cold Storage",
    "question": "EAD ₹50 L · PD 4% · Recovery 75%",
    "hold": {
      "start": 394.29,
      "end": 424.29,
      "dur": 30,
      "pauseSign": true
    },
    "revealAt": 424.56,
    "answer": "LGD = 100% − 75% = 25%",
    "aCues": [
      {
        "t": 428.88,
        "text": "₹50 L × 0.04 = ₹2.00 L"
      },
      {
        "t": 432.4,
        "text": "₹2 L × 0.25 = ₹50,000"
      },
      {
        "t": 436.26,
        "text": "Got ₹1.5 L? You used 75% recovery"
      },
      {
        "t": 440.6,
        "text": "75% comes back, not lost"
      }
    ],
    "tone": "gold",
    "question2": "₹50 L loan · PD 4% · Recovery 75%",
    "question2At": 382.74,
    "question3": "Find the Expected Loss (EL)",
    "question3At": 392.36
  },
  {
    "t0": 442.98,
    "kind": "cards",
    "heading": "Expected Loss vs Unexpected Loss",
    "cards": [
      {
        "t": 442.98,
        "label": "Expected Loss (EL)",
        "big": "Provisions",
        "sub": "Priced in interest",
        "tone": "teal",
        "cues": [
          {
            "t": 445.78,
            "text": "Omkar guesses capital"
          },
          {
            "t": 447.54,
            "text": "Not capital — known cost"
          },
          {
            "t": 449.1,
            "text": "Known in advance"
          },
          {
            "t": 452.52,
            "text": "Cost like rent"
          },
          {
            "t": 455.9,
            "text": "Interest + provisions"
          },
          {
            "t": 465.6,
            "text": "Normal rain → budget"
          }
        ]
      },
      {
        "t": 456.78,
        "label": "Unexpected Loss (UL)",
        "big": "Capital",
        "sub": "Above-average shock",
        "tone": "coral",
        "highlightAt": 462.08,
        "cues": [
          {
            "t": 462.08,
            "text": "Loss beyond average = UL"
          },
          {
            "t": 468.46,
            "text": "Flood year → savings"
          }
        ]
      }
    ]
  },
  {
    "t0": 470.48,
    "kind": "question",
    "heading": "Quick Check · How Much Capital?",
    "question": "Expected loss ₹2 cr this year.",
    "hold": {
      "start": 478.68,
      "end": 488.68,
      "dur": 10
    },
    "revealAt": 488.9,
    "answer": "₹5 crore (Unexpected Loss)",
    "aCues": [
      {
        "t": 490.04,
        "text": "₹2 cr EL met by interest & provisions"
      }
    ],
    "tone": "gold",
    "question2": "Bad year: actual loss hits ₹7 cr",
    "question2At": 474.22,
    "question3": "How much should bank capital carry?",
    "question3At": 476.72
  }
];
