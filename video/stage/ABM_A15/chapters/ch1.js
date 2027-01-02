window.ABM_A15_CHAPTERS = window.ABM_A15_CHAPTERS || {};
window.ABM_A15_CHAPTERS[1] = [
  {
    "t0": 0.5,
    "kind": "calcSum",
    "heading": "Homework Check · Standard Error",
    "given": {
      "t": 0.5,
      "text": "n = 25 gives SE = ₹6 L · Cut SE to ₹2 L (÷ 3)",
      "cues": [
        {
          "t": 12,
          "text": "Cut SE ÷ 3 → multiply n by 3² = 9"
        }
      ]
    },
    "steps": [
      {
        "t": 19.91,
        "text": "n = 25 × 9 = 225 accounts",
        "tone": "gold"
      },
      {
        "t": 28.5,
        "text": "Check: σ = 6 × 5 = ₹30 L → 30 ÷ √225 = ₹2 L",
        "tone": "teal"
      },
      {
        "t": 39.42,
        "text": "Keep pen & basic calculator ready",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 43.96,
    "kind": "cards",
    "heading": "Today's Two Questions",
    "cards": [
      {
        "t": 43.96,
        "label": "Question 1 · Skewed Book",
        "big": "n = 36",
        "sub": "Lopsided loans, not a bell",
        "tone": "gold",
        "cues": [
          {
            "t": 54.84,
            "text": "Many ₹2L–₹5L; few ₹40L–₹60L"
          },
          {
            "t": 66.82,
            "text": "Pull 36 loans · use normal table?"
          },
          {
            "t": 78.82,
            "text": "Why bell curve for 36-file mean?"
          }
        ]
      },
      {
        "t": 92.44,
        "label": "Question 2 · Small Pool",
        "big": "25 of 100",
        "sub": "Big slice, no replacement",
        "tone": "teal",
        "highlightAt": 92.44,
        "cues": [
          {
            "t": 100,
            "text": "Pool shrinks on every draw"
          }
        ]
      }
    ]
  },
  {
    "t0": 107.44,
    "kind": "cards",
    "heading": "Two Tools & Core Symbols",
    "cards": [
      {
        "t": 107.44,
        "label": "Today's Two Tools",
        "big": "CLT + FPC",
        "sub": "Sample means & small pools",
        "tone": "gold",
        "cues": [
          {
            "t": 119.08,
            "text": "Six short symbols today"
          },
          {
            "t": 121.76,
            "text": "Do not memorise now"
          }
        ]
      },
      {
        "t": 124,
        "label": "First 3 Symbols",
        "big": "μ · σ · SE",
        "sub": "μ = true population mean",
        "tone": "teal",
        "highlightAt": 124,
        "cues": [
          {
            "t": 126.72,
            "text": "σ = population SD"
          },
          {
            "t": 129.8,
            "text": "SE = Standard Error"
          },
          {
            "t": 132.1,
            "text": "Plain words beside each"
          }
        ]
      }
    ]
  },
  {
    "t0": 138.9,
    "kind": "cards",
    "heading": "Single Loans vs Averages of 36",
    "cards": [
      {
        "t": 138.9,
        "label": "Individual Loans",
        "big": "Skewed",
        "sub": "Lopsided personal-loan book",
        "tone": "coral",
        "cues": [
          {
            "t": 148.32,
            "text": "N = 4,000 · μ = ₹18L · σ = ₹12L"
          },
          {
            "t": 156,
            "text": "Heavily skewed to the right"
          },
          {
            "t": 162.94,
            "text": "Single loan stays lopsided"
          }
        ]
      },
      {
        "t": 176.46,
        "label": "Averages of 36",
        "big": "Bell Curve",
        "sub": "₹19L · ₹17.5L · ₹18.2L",
        "tone": "teal",
        "highlightAt": 176.46,
        "cues": [
          {
            "t": 188,
            "text": "Batches blend small & big"
          },
          {
            "t": 197.98,
            "text": "Rule 1: Only averages grow a bell"
          }
        ]
      }
    ]
  },
  {
    "t0": 205.6,
    "kind": "cards",
    "heading": "Central Limit Theorem (CLT)",
    "cards": [
      {
        "t": 205.6,
        "label": "The Theorem",
        "big": "x̄ ~ Normal",
        "sub": "Central Limit Theorem (CLT)",
        "tone": "gold",
        "cues": [
          {
            "t": 212.4,
            "text": "Any parent shape · large n"
          },
          {
            "t": 222,
            "text": "Sample mean x̄ ≈ normal"
          }
        ]
      },
      {
        "t": 229.82,
        "label": "Centre & Spread",
        "big": "μ  &  σ÷√n",
        "sub": "Mean = μ · Spread = SE",
        "tone": "teal",
        "highlightAt": 229.82,
        "cues": [
          {
            "t": 235,
            "text": "SE = σ ÷ √n"
          }
        ]
      }
    ]
  },
  {
    "t0": 241.98,
    "kind": "cards",
    "heading": "Rule 2 · Sample-Size Cut-off",
    "cards": [
      {
        "t": 241.98,
        "label": "Normal Parent",
        "big": "Any n",
        "sub": "Watch two exam traps",
        "tone": "teal",
        "cues": [
          {
            "t": 252.28,
            "text": "Population already normal?"
          },
          {
            "t": 261.38,
            "text": "Exact normal even for n = 5, 9, 12"
          }
        ]
      },
      {
        "t": 272.1,
        "label": "Skewed Parent",
        "big": "n ≥ 30",
        "sub": "Non-normal or skewed pool",
        "tone": "gold",
        "highlightAt": 272.1,
        "cues": [
          {
            "t": 279.14,
            "text": "CLT bar: n ≥ 30"
          },
          {
            "t": 285,
            "text": "Normal → any; skewed → 30+"
          },
          {
            "t": 291.36,
            "text": "Hold on to 30"
          },
          {
            "t": 293.74,
            "text": "Exam decoy claims n ≥ 50"
          },
          {
            "t": 306.72,
            "text": "Textbook cut-off is 30"
          }
        ]
      }
    ]
  },
  {
    "t0": 309.14,
    "kind": "cards",
    "heading": "Trap · Mean vs Spread of x̄",
    "cards": [
      {
        "t": 309.14,
        "label": "Mean of x̄",
        "big": "= μ",
        "sub": "Equals population mean",
        "tone": "teal",
        "cues": [
          {
            "t": 318,
            "text": "SD of x̄ does NOT equal σ"
          }
        ]
      },
      {
        "t": 325.34,
        "label": "Spread of x̄",
        "big": "σ ÷ √n",
        "sub": "Always smaller than σ (n > 1)",
        "tone": "gold",
        "highlightAt": 325.34,
        "cues": [
          {
            "t": 333,
            "text": "Shrinks as n grows"
          }
        ]
      }
    ]
  },
  {
    "t0": 339,
    "kind": "question",
    "heading": "Quick Check · 5 Seconds",
    "question": "Quick five-second check before sums:",
    "question2": "Skewed portfolio · σ = ₹12L · n = 25",
    "question2At": 342.54,
    "question3": "Does CLT guarantee normal x̄?",
    "question3At": 350.32,
    "revealAt": 361.56,
    "answer": "NO — skewed parent & 25 < 30",
    "answerTone": "coral",
    "hold": {
      "start": 355.98,
      "end": 361.56,
      "dur": 5.6
    },
    "aCues": [
      {
        "t": 367.08,
        "text": "Normal parent → 25 works; skewed → need 30+"
      }
    ]
  }
];
