window.ABM_A15_CHAPTERS = window.ABM_A15_CHAPTERS || {};
window.ABM_A15_CHAPTERS[2] = [
  {
    "t0": 375.28,
    "kind": "cards",
    "heading": "Worked Sum · Setup & Two Checks",
    "cards": [
      {
        "t": 375.28,
        "label": "Loan Book Facts",
        "big": "μ = ₹18L",
        "sub": "Use CLT on basic calculator",
        "tone": "gold",
        "cues": [
          {
            "t": 383.42,
            "text": "σ = ₹12L · N = 4,000"
          },
          {
            "t": 396.36,
            "text": "Random sample n = 36"
          },
          {
            "t": 400.78,
            "text": "36 ≥ 30 → CLT bell applies ✓"
          },
          {
            "t": 410,
            "text": "36/4,000 < 1% → no FPC needed"
          }
        ]
      },
      {
        "t": 418.6,
        "label": "Find Probability",
        "big": "P(x̄ > 21L)",
        "sub": "Sample average above ₹21L",
        "tone": "teal",
        "highlightAt": 418.6,
        "cues": [
          {
            "t": 426.06,
            "text": "Table (0 → 1.5) = 0.4332"
          }
        ]
      }
    ]
  },
  {
    "t0": 434.2,
    "kind": "calcSum",
    "heading": "Worked Sum · Right Tail P(x̄ > ₹21L)",
    "given": {
      "t": 434.2,
      "text": "Step 1: Compute SE before z",
      "cues": [
        {
          "t": 438.86,
          "text": "Never divide by raw σ for x̄"
        }
      ]
    },
    "steps": [
      {
        "t": 444.8,
        "text": "36 [√] = 6",
        "text2": "12 ÷ 6 = ₹2L",
        "text2At": 450.78,
        "tone": "gold"
      },
      {
        "t": 455.78,
        "text": "Standard Error = ₹2L",
        "tone": "gold"
      },
      {
        "t": 457.92,
        "text": "Step 2: z = (x̄ − μ) ÷ SE",
        "text2": "(21 − 18) ÷ 2 = +1.5",
        "text2At": 466.18,
        "tone": "teal"
      },
      {
        "t": 472.18,
        "text": "₹21L sits +1.5 SE above mean",
        "tone": "teal"
      },
      {
        "t": 478.34,
        "text": "Step 3: Right half = 0.5000",
        "text2": "Tail = 0.5 − 0.4332 = 0.0668",
        "text2At": 490.66,
        "tone": "gold"
      },
      {
        "t": 504.38,
        "text": "Answer: 6.68% chance above ₹21L",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 516.1,
    "kind": "calcSum",
    "heading": "Your Turn · Left Tail P(x̄ < ₹15L)",
    "given": {
      "t": 516.1,
      "text": "Your turn now:",
      "cues": [
        {
          "t": 517.22,
          "text": "μ = ₹18L · σ = ₹12L · n = 64"
        },
        {
          "t": 530.9,
          "text": "Find P(x̄ < ₹15L)"
        },
        {
          "t": 536.1,
          "text": "Table (0 → 2.0) = 0.4772"
        }
      ]
    },
    "prompt": {
      "t": 543.58,
      "text": "Work SE → z-score → left tail (pause if needed)",
      "until": 574.64
    },
    "steps": [
      {
        "t": 574.64,
        "text": "Line-by-line check:",
        "text2": "SE = 12 ÷ √64 = 12 ÷ 8 = ₹1.5L",
        "text2At": 576.8,
        "tone": "gold"
      },
      {
        "t": 586.4,
        "text": "n: 36 → 64 shrank SE: ₹2L → ₹1.5L",
        "text2": "z = (15 − 18) ÷ 1.5 = −2.0",
        "text2At": 594.48,
        "tone": "teal"
      },
      {
        "t": 602.96,
        "text": "−2.0 = 2 SE left of mean",
        "text2": "Tail = 0.5 − 0.4772 = 0.0228 (2.28%)",
        "text2At": 609.28,
        "tone": "gold"
      },
      {
        "t": 621.48,
        "text": "Full CLT sum nailed: 2.28%",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 549.28,
      "end": 574.64,
      "dur": 25.4
    }
  },
  {
    "t0": 628.5,
    "kind": "cards",
    "heading": "One More Shape · Between Two Values",
    "cards": [
      {
        "t": 628.5,
        "label": "New Question Shape",
        "big": "Between",
        "sub": "One more shape of this question",
        "tone": "gold",
        "cues": [
          {
            "t": 630.6,
            "text": "Not above, not below — between"
          },
          {
            "t": 633.64,
            "text": "n = 36 · μ = ₹18L · SE = ₹2L"
          }
        ]
      },
      {
        "t": 639.22,
        "label": "Target Range",
        "big": "₹16L – ₹21L",
        "sub": "Find P(₹16L < x̄ < ₹21L)",
        "tone": "teal",
        "highlightAt": 639.22
      }
    ]
  },
  {
    "t0": 644.16,
    "kind": "question",
    "heading": "Between ₹16L and ₹21L · Add or Subtract?",
    "question": "Opposite sides of mean (₹18L)",
    "question2": "Find each side alone:",
    "question2At": 648.12,
    "question3": "₹16L (−1 SE) → 0.3413",
    "question3At": 650.3,
    "question4": "₹21L (+1.5 SE) → 0.4332",
    "question4At": 656.66,
    "question5": "Now: add them or subtract them?",
    "question5At": 664.6,
    "revealAt": 673.7,
    "answer": "ADD — opposite sides of mean",
    "answerTone": "teal",
    "hold": {
      "start": 667.12,
      "end": 673.7,
      "dur": 6.6
    },
    "aCues": [
      {
        "t": 678.76,
        "text": "0.3413 + 0.4332 = 0.7745 (~77%)"
      },
      {
        "t": 682.86,
        "text": "Subtract only if both are on same side"
      }
    ]
  },
  {
    "t0": 687.56,
    "kind": "cards",
    "heading": "Finite Population Multiplier (FPC)",
    "cards": [
      {
        "t": 687.56,
        "label": "Small Finite Desk",
        "big": "25 of 100",
        "sub": "Second big question today",
        "tone": "gold",
        "cues": [
          {
            "t": 694.84,
            "text": "4,000 pool was nearly endless"
          },
          {
            "t": 703.24,
            "text": "100 accounts · draw 25 WOR"
          },
          {
            "t": 712.62,
            "text": "Is sample mean more accurate?"
          }
        ]
      },
      {
        "t": 718.14,
        "label": "Scale-Down Factor",
        "big": "FPC",
        "sub": "Yes — pool of unknowns shrinks",
        "tone": "teal",
        "highlightAt": 718.14,
        "cues": [
          {
            "t": 720.46,
            "text": "Each draw shrinks unknown pool"
          },
          {
            "t": 730.56,
            "text": "Less wobble → infinite SE too big"
          },
          {
            "t": 741.88,
            "text": "Finite Population Correction (FPC)"
          }
        ]
      }
    ]
  },
  {
    "t0": 751.44,
    "kind": "cards",
    "heading": "Rule 3 · Root the Ratio, Shrink Error",
    "cards": [
      {
        "t": 751.44,
        "label": "FPC Formula",
        "big": "√[(N−n)/(N−1)]",
        "sub": "Do NOT miss the square root",
        "tone": "gold",
        "cues": [
          {
            "t": 763.78,
            "text": "Forgetting √ = #1 exam blunder"
          },
          {
            "t": 770.34,
            "text": "Bare ratio adjusts variance"
          },
          {
            "t": 778,
            "text": "Press [√] to adjust SE"
          },
          {
            "t": 785.96,
            "text": "Root the ratio, shrink the error"
          }
        ]
      },
      {
        "t": 790.04,
        "label": "Bounds & Census",
        "big": "0 ≤ FPC ≤ 1",
        "sub": "Always ≤ 1 (n ≥ 1)",
        "tone": "teal",
        "highlightAt": 790.04,
        "cues": [
          {
            "t": 798,
            "text": "Always shrinks Standard Error"
          },
          {
            "t": 804.66,
            "text": "Full census: n = N"
          },
          {
            "t": 816.78,
            "text": "N − n = 0 → FPC = 0 → SE = 0"
          }
        ]
      }
    ]
  },
  {
    "t0": 828.48,
    "kind": "cards",
    "heading": "Rule 4 · Two-Key FPC Gate",
    "cards": [
      {
        "t": 828.48,
        "label": "Key 1 · Method",
        "big": "No Replace",
        "sub": "Both keys must turn together",
        "tone": "gold",
        "cues": [
          {
            "t": 833.34,
            "text": "Apply only when 2 keys turn"
          },
          {
            "t": 840.02,
            "text": "Without replacement from finite N"
          },
          {
            "t": 845.28,
            "text": "With replacement → skip FPC"
          }
        ]
      },
      {
        "t": 856.58,
        "label": "Key 2 · Fraction",
        "big": "n / N > 5%",
        "sub": "Strictly above 0.05",
        "tone": "teal",
        "highlightAt": 856.58,
        "cues": [
          {
            "t": 866.2,
            "text": "If ≤ 5%, FPC ≈ 1 → skip it"
          },
          {
            "t": 877.18,
            "text": "WOR + > 5%: both keys must turn"
          }
        ]
      }
    ]
  }
];
