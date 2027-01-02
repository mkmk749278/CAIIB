window.ABM_A13_CHAPTERS = window.ABM_A13_CHAPTERS || {};
window.ABM_A13_CHAPTERS[1] = [
  {
    "t0": 0.5,
    "kind": "cards",
    "heading": "Probability at Three Banking Desks",
    "cards": [
      {
        "t": 0.5,
        "label": "Recap",
        "big": "Bell Curve",
        "sub": "Mean 60 · SD 10 · z = 1.50",
        "tone": "gold",
        "cues": [
          {
            "t": 8.8,
            "text": "Exam scores: mean 60, SD 10"
          },
          {
            "t": 15.33,
            "text": "Score 75: (75 − 60) ÷ 10 = +1.50 SD"
          },
          {
            "t": 24.46,
            "text": "Band 50 to 70 holds 68.26% (±1 SD)"
          },
          {
            "t": 35.52,
            "text": "Bell curve moves to three bank desks"
          }
        ]
      },
      {
        "t": 45.0,
        "label": "Today's 3 Sums",
        "big": "EL · VaR · PCP",
        "sub": "Credit · Treasury · Options",
        "tone": "teal",
        "highlightAt": 45.0,
        "cues": [
          {
            "t": 47.28,
            "text": "Credit desk: corporate term loan"
          },
          {
            "t": 50.02,
            "text": "Treasury desk: government bond risk"
          },
          {
            "t": 53.98,
            "text": "FX desk: client option price quote"
          },
          {
            "t": 58.16,
            "text": "How much loss, or how to price risk?"
          },
          {
            "t": 68.84,
            "text": "Three bank folders, three core sums"
          },
          {
            "t": 71.08,
            "text": "Expected Loss on a corporate loan"
          },
          {
            "t": 73.08,
            "text": "VaR: 1-day, 10-day, month to day"
          },
          {
            "t": 78.5,
            "text": "Option pricing via Put-Call Parity"
          }
        ]
      }
    ],
    "t1": 81.1
  },
  {
    "t0": 81.1,
    "kind": "cards",
    "heading": "Credit Desk · Expected Loss (EL)",
    "cards": [
      {
        "t": 81.1,
        "label": "Average Annual Loss",
        "big": "EL Formula",
        "sub": "₹40 cr corporate term loan",
        "tone": "amber",
        "cues": [
          {
            "t": 85.02,
            "text": "₹40 crore loan: find 1-year Expected Loss"
          },
          {
            "t": 96.48,
            "text": "EL: average rupee loss over 1 year"
          },
          {
            "t": 102.36,
            "text": "Anticipated average loss on a loan"
          },
          {
            "t": 107.56,
            "text": "Combines default chance, exposure, net loss"
          }
        ]
      },
      {
        "t": 118.1,
        "label": "Three Blocks",
        "big": "PD × LGD × EAD",
        "sub": "Default · Loss · Exposure",
        "tone": "teal",
        "highlightAt": 118.1,
        "cues": [
          {
            "t": 120.4,
            "text": "PD: chance of default within 1 year"
          },
          {
            "t": 129.42,
            "text": "EAD: rupees outstanding at default"
          },
          {
            "t": 137.56,
            "text": "LGD: loss share after collateral sale"
          },
          {
            "t": 147.86,
            "text": "EL = PD × LGD × EAD"
          }
        ]
      }
    ],
    "t1": 158.58
  },
  {
    "t0": 158.58,
    "kind": "cards",
    "heading": "Recovery Trap & Expected vs. Unexpected Loss",
    "cards": [
      {
        "t": 158.58,
        "label": "LGD Rule",
        "big": "1 − Recovery",
        "sub": "Recovery = saved · LGD = lost",
        "tone": "coral",
        "cues": [
          {
            "t": 164.68,
            "text": "Trap: exam gives 65% Recovery, not LGD"
          },
          {
            "t": 172.12,
            "text": "Never multiply directly by Recovery Rate"
          },
          {
            "t": 175.4,
            "text": "Recover 65 paise per rupee → lose 35"
          },
          {
            "t": 184.02,
            "text": "Bank loses 35 paise, not 65 paise"
          },
          {
            "t": 186.9,
            "text": "Recovery = saved; LGD = lost"
          },
          {
            "t": 194.06,
            "text": "Always compute LGD = 100% − Recovery"
          }
        ]
      },
      {
        "t": 201.18,
        "label": "Two Pockets",
        "big": "EL vs. UL",
        "sub": "Pricing/Prov vs. Capital",
        "tone": "gold",
        "highlightAt": 201.18,
        "cues": [
          {
            "t": 211.52,
            "text": "EL: covered by interest pricing & provisions"
          },
          {
            "t": 219.22,
            "text": "UL: rare severe spike, covered by capital"
          }
        ]
      }
    ],
    "t1": 226.94
  },
  {
    "t0": 226.94,
    "kind": "cards",
    "heading": "Worked Sum · Corporate Term Loan EL",
    "cards": [
      {
        "t": 226.94,
        "label": "Inputs",
        "big": "₹40 cr",
        "sub": "PD 2.5% · Recovery 65%",
        "tone": "amber",
        "cues": [
          {
            "t": 231.24,
            "text": "EAD = ₹40 crore; PD = 2.5%"
          },
          {
            "t": 236.84,
            "text": "PD = 0.025; Recovery Rate = 65%"
          },
          {
            "t": 243.12,
            "text": "Step 1: convert 65% recovery to LGD"
          },
          {
            "t": 247.4,
            "text": "Calculate: 1 − 0.65 = 0.35"
          },
          {
            "t": 251.64,
            "text": "LGD = 0.35 (35% net loss)"
          }
        ]
      },
      {
        "t": 255.8,
        "label": "Expected Loss",
        "big": "PD × LGD × EAD",
        "sub": "Now multiply",
        "tone": "teal",
        "highlightAt": 255.8,
        "cues": [
          {
            "t": 263.48,
            "text": "Step 2: 40 × 0.025 = 1.00 crore"
          },
          {
            "t": 267.54,
            "text": "Subtotal: 40 × 0.025 = 1"
          },
          {
            "t": 269.7,
            "text": "Multiply: 1 × 0.35 = 0.35 crore"
          },
          {
            "t": 272.8,
            "text": "Expected Loss = ₹0.35 crore (₹35 lakh)"
          },
          {
            "t": 279.12,
            "text": "Verify via Expected Loss rate first"
          },
          {
            "t": 284.48,
            "text": "EL rate: 0.025 × 0.35 = 0.00875"
          },
          {
            "t": 289.16,
            "text": "EL rate = 0.875% of the loan"
          },
          {
            "t": 295.52,
            "text": "Check: 0.875% × ₹40 crore = ₹0.35 crore"
          },
          {
            "t": 301.6,
            "text": "Build 87.5 bps into pricing & provisions"
          },
          {
            "t": 308.48,
            "text": "1% = 100 basis points (0.875% = 87.5 bps)"
          }
        ]
      }
    ],
    "t1": 315.16
  },
  {
    "t0": 315.16,
    "kind": "cards",
    "heading": "Exposure at Default · Undrawn Limit (CCF)",
    "cards": [
      {
        "t": 315.16,
        "label": "Drawn + CCF",
        "big": "Drawn + Part",
        "sub": "Find Exposure at Default",
        "tone": "gold",
        "cues": [
          {
            "t": 320.84,
            "text": "Troubled borrowers draw more before default"
          },
          {
            "t": 325.6,
            "text": "EAD = drawn + share of undrawn limit"
          },
          {
            "t": 329.76,
            "text": "Undrawn share = Credit Conversion Factor"
          },
          {
            "t": 334.5,
            "text": "Drawn ₹20 cr, undrawn ₹10 cr, CCF 50%"
          },
          {
            "t": 340.14,
            "text": "Exposure at Default = ?"
          }
        ]
      },
      {
        "t": 348.94,
        "label": "Answer",
        "big": "₹25 crore",
        "sub": "Drawn plus half of the undrawn",
        "tone": "teal",
        "highlightAt": 348.94,
        "cues": [
          {
            "t": 349.3,
            "text": "20 + (50% × 10) = 20 + 5"
          },
          {
            "t": 351.74,
            "text": "Cancelled undrawn limit → EAD stays ₹20 cr"
          }
        ]
      }
    ],
    "t1": 359.16
  },
  {
    "t0": 359.16,
    "kind": "cards",
    "heading": "Your Turn · Small-Business Expected Loss",
    "cards": [
      {
        "t": 359.16,
        "label": "Given",
        "big": "₹50 lakh",
        "sub": "PD 1% · Recovery 60%",
        "tone": "amber",
        "cues": [
          {
            "t": 360.98,
            "text": "Small-business loan: EAD = ₹50 lakh"
          },
          {
            "t": 367.38,
            "text": "PD = 0.01 (1%); Recovery = 60%"
          },
          {
            "t": 374.54,
            "text": "Find Expected Loss in lakh and rupees"
          }
        ]
      },
      {
        "t": 389.26,
        "label": "Answer",
        "big": "₹20,000",
        "sub": "50L × 0.01 × 0.40 = 0.20L",
        "tone": "teal",
        "highlightAt": 389.26,
        "cues": [
          {
            "t": 389.98,
            "text": "LGD = 1 − 0.60 = 0.40 (40%)"
          },
          {
            "t": 399.28,
            "text": "50 × 0.01 = 0.50 lakh"
          },
          {
            "t": 406.24,
            "text": "0.50 × 0.40 = ₹0.20 lakh (₹20,000)"
          },
          {
            "t": 413.22,
            "text": "Using 60% recovery wrongly gives ₹30,000"
          },
          {
            "t": 421.28,
            "text": "Always use LGD 40%, never Recovery 60%"
          }
        ]
      }
    ],
    "t1": 429.42
  }
];
