window.ABM_C30_CHAPTERS = window.ABM_C30_CHAPTERS || {};
window.ABM_C30_CHAPTERS[3] = [
  {
    "t0": 440.86,
    "kind": "cards",
    "heading": "CIRP Timelines · 180 / +90 / 330",
    "cards": [
      {
        "t": 440.86,
        "label": "Standard",
        "big": "180 Days",
        "sub": "Normal CIRP period",
        "tone": "gold",
        "cues": [
          {
            "t": 442.6,
            "text": "Finish within 180 days"
          }
        ]
      },
      {
        "t": 445.6,
        "label": "One-Time",
        "big": "+90 Days",
        "sub": "66% CoC + NCLT (once)",
        "tone": "teal"
      },
      {
        "t": 453.5,
        "label": "Hard Cap",
        "big": "330 Days",
        "sub": "Includes court delays",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 460.16,
    "kind": "calcSum",
    "heading": "Worked Dates · Admitted 1 June 2026",
    "given": {
      "t": 460.16,
      "text": "Put real calendar dates",
      "cues": [
        {
          "t": 462.8,
          "text": "ICD = 1 June 2026"
        }
      ]
    },
    "steps": [
      {
        "t": 466.24,
        "text": "Count 180 days from 1 June",
        "text2": "Jun: 29 days left",
        "text2At": 468.7,
        "text3": "Jul 31 + Aug 31 + Sep 30 + Oct 31 = 152",
        "text3At": 470.8,
        "tone": "neutral"
      },
      {
        "t": 478.0,
        "text": "Need 28 more days in Nov",
        "text2": "Day 180 = 28 Nov 2026",
        "text2At": 481.6,
        "tone": "gold"
      },
      {
        "t": 483.86,
        "text": "+90d → 26 Feb 2027",
        "tone": "teal"
      },
      {
        "t": 488.2,
        "text": "Day 330 → 27 Apr 2027",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 492.06,
    "kind": "calcSum",
    "heading": "Section 29A · Who Cannot Bid?",
    "given": {
      "t": 492.06,
      "text": "Look at Resolution Applicants",
      "cues": [
        {
          "t": 494.4,
          "text": "Buyer submits Resolution Plan"
        }
      ]
    },
    "prompt": {
      "t": 499.24,
      "text": "Can promoter bid for own mill?",
      "text2": "Would regain mill with haircut!",
      "text2At": 502.8,
      "until": 509.72
    },
    "steps": [
      {
        "t": 509.72,
        "text": "Section 29A blocks promoter",
        "text2": "Wilful defaulter cannot bid",
        "text2At": 512.5,
        "tone": "coral"
      },
      {
        "t": 515.1,
        "text": "Bars NPA ≥ 1 yr (unless cleared)",
        "tone": "gold"
      },
      {
        "t": 523.48,
        "text": "MSME rule is softer",
        "text2": "Non-wilful MSME owner may bid",
        "text2At": 527.5,
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 506.43,
      "end": 509.43,
      "dur": 3.0
    }
  },
  {
    "t0": 530.78,
    "kind": "calcSum",
    "heading": "Plan Approval & Dissenting Lender",
    "given": {
      "t": 530.78,
      "text": "CoC approves (≥66%) + reasons",
      "cues": [
        {
          "t": 535.9,
          "text": "NCLT decides within 30 days"
        }
      ]
    },
    "steps": [
      {
        "t": 539.9,
        "text": "Buyer starts on clean slate",
        "text2": "Unlisted old claims extinguished",
        "text2At": 543.2,
        "tone": "teal"
      },
      {
        "t": 546.28,
        "text": "Dissenting lender?",
        "text2": "Cannot block approved plan",
        "text2At": 548.4,
        "text3": "Law guarantees a minimum",
        "text3At": 550.0,
        "tone": "neutral"
      },
      {
        "t": 552.54,
        "text": "Compare 2 payout amounts",
        "text2": "1. Liquidation sale value",
        "text2At": 554.5,
        "text3": "2. Plan under Sec 53 order",
        "text3At": 558.1,
        "tone": "gold"
      },
      {
        "t": 563.6,
        "text": "Minimum = LOWER of the two",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 566.16,
    "kind": "calcSum",
    "heading": "Minimum Payout · FC vs OC",
    "given": {
      "t": 566.16,
      "text": "Worked numbers:",
      "cues": [
        {
          "t": 567.4,
          "text": "Sale value = ₹18 Cr"
        },
        {
          "t": 570.9,
          "text": "Buyer's plan = ₹26 Cr"
        },
        {
          "t": 573.3,
          "text": "Costs ₹2 Cr · Share 25%"
        }
      ]
    },
    "steps": [
      {
        "t": 580.54,
        "text": "Sale: (18 − 2) × 25% = ₹4 Cr",
        "tone": "gold"
      },
      {
        "t": 586.52,
        "text": "Plan: (26 − 2) × 25% = ₹6 Cr",
        "tone": "neutral"
      },
      {
        "t": 592.32,
        "text": "Lower = ₹4 Cr",
        "text2": "Dissenting FC ≥ ₹4 Cr",
        "text2At": 594.3,
        "tone": "teal"
      },
      {
        "t": 598.04,
        "text": "Supplier (OC): opposite rule",
        "text2": "Lender (No) → Lower",
        "text2At": 604.2,
        "text3": "Supplier → Higher",
        "text3At": 607.8,
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 609.68,
    "kind": "calcSum",
    "heading": "Recovery Rate · Quick Sum",
    "given": {
      "t": 609.68,
      "text": "Measuring plan recovery",
      "cues": [
        {
          "t": 612.9,
          "text": "Recovery = Realised ÷ Admitted"
        },
        {
          "t": 617.0,
          "text": "Admitted ₹800 Cr · Got ₹280 Cr"
        }
      ]
    },
    "prompt": {
      "t": 622.5,
      "text": "What is the Recovery Rate?",
      "until": 635.04
    },
    "steps": [
      {
        "t": 635.04,
        "text": "280 ÷ 800 = 35%",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 624.85,
      "end": 634.85,
      "dur": 10.0
    }
  },
  {
    "t0": 636.34,
    "kind": "calcSum",
    "heading": "Plan Breach · Penalty Cap",
    "given": {
      "t": 636.34,
      "text": "Buyer defaults on approved plan"
    },
    "steps": [
      {
        "t": 641.34,
        "text": "Max: ₹1 Cr or 20% of plan",
        "tone": "gold"
      },
      {
        "t": 649.9,
        "text": "20% × ₹26 Cr = ₹5.20 Cr",
        "tone": "neutral"
      },
      {
        "t": 654.0,
        "text": "Higher wins → ₹5.20 Cr",
        "tone": "teal"
      }
    ]
  }
];
