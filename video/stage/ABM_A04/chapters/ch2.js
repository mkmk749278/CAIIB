window.ABM_A04_CHAPTERS = window.ABM_A04_CHAPTERS || {};
window.ABM_A04_CHAPTERS[2] = [
  {
    "t0": 420.395,
    "kind": "cards",
    "heading": "Any nth Root on a Basic Calculator",
    "cards": [
      {
        "t": 420.395,
        "title": "When n = 3, 5, or 6",
        "body": "No x^y or log key on basic calculator",
        "tone": "coral"
      },
      {
        "t": 437.38,
        "title": "5-Step Method",
        "body": "Uses only √, −, ÷, +, and × =",
        "tone": "teal"
      },
      {
        "t": 454.52,
        "title": "Why It Works",
        "body": "12× √ shrinks near 1; ÷n splits power; 12× ×= rebuilds",
        "tone": "gold"
      }
    ],
    "beats": [
      428.707,
      442.48,
      451.06,
      454.92,
      462.56
    ]
  },
  {
    "t0": 469.28,
    "kind": "calcSum",
    "heading": "Warm-Up: Cube Root of 27 (n = 3)",
    "given": {
      "t": 469.28,
      "text": "Find ∛27 (exact answer = 3)"
    },
    "steps": [
      {
        "t": 479.24,
        "text": "27 → Press √ 12 times → 1.000805",
        "tone": "teal"
      },
      {
        "t": 492.1,
        "text": "− 1 = 0.000805  →  ÷ 3 = 0.000268  →  + 1 = 1.000268",
        "tone": "teal"
      },
      {
        "t": 514.44,
        "text": "Press × = 12 times → 3.0009 ≈ 3.00",
        "tone": "gold"
      },
      {
        "t": 537.629,
        "text": "Test on exam day: 3 × = should show 9",
        "tone": "neutral"
      }
    ],
    "calc": {
      "t": 479.24,
      "presses": [
        {
          "t": 479.24,
          "k": "0"
        },
        {
          "t": 479.79,
          "k": "."
        },
        {
          "t": 480.34,
          "k": "0"
        },
        {
          "t": 480.89,
          "k": "0"
        },
        {
          "t": 481.44,
          "k": "0"
        },
        {
          "t": 481.99,
          "k": "8"
        },
        {
          "t": 482.54,
          "k": "0"
        },
        {
          "t": 483.09,
          "k": "5"
        },
        {
          "t": 483.64,
          "k": "÷"
        },
        {
          "t": 484.19,
          "k": "3"
        },
        {
          "t": 484.74,
          "k": "="
        }
      ]
    },
    "beats": [
      472.23,
      477.25,
      479.71,
      483.78,
      489.13,
      494.92,
      502.58,
      510.86,
      519.72,
      528.67,
      535.215,
      542.524,
      551.95
    ]
  },
  {
    "t0": 556.48,
    "kind": "calcSum",
    "heading": "3-Year Housing Loan CAGR · 12-Press",
    "given": {
      "t": 556.48,
      "text": "+10%, +20%, +15%  →  n = 3"
    },
    "steps": [
      {
        "t": 573.54,
        "text": "1.10 × 1.20 × 1.15 = 1.518",
        "tone": "teal"
      },
      {
        "t": 586.68,
        "text": "12√ → −1 → ÷3 → +1 → 12×(×=) = 1.14928",
        "tone": "teal"
      },
      {
        "t": 600.06,
        "text": "(1.14928 − 1) × 100 = 14.93% CAGR",
        "tone": "gold"
      },
      {
        "t": 605.92,
        "text": "Rhythm: 12√ · −1 · ÷n · +1 · 12 squares",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 573.54,
      "presses": [
        {
          "t": 573.54,
          "k": "1"
        },
        {
          "t": 573.99,
          "k": "."
        },
        {
          "t": 574.44,
          "k": "1"
        },
        {
          "t": 574.89,
          "k": "×"
        },
        {
          "t": 575.34,
          "k": "1"
        },
        {
          "t": 575.79,
          "k": "."
        },
        {
          "t": 576.24,
          "k": "2"
        },
        {
          "t": 576.69,
          "k": "×"
        },
        {
          "t": 577.14,
          "k": "1"
        },
        {
          "t": 577.59,
          "k": "."
        },
        {
          "t": 578.04,
          "k": "1"
        },
        {
          "t": 578.49,
          "k": "5"
        },
        {
          "t": 578.94,
          "k": "="
        }
      ]
    },
    "beats": [
      559.77,
      567.0,
      572.28,
      578.14,
      588.45,
      595.31,
      601.31,
      609.13
    ]
  },
  {
    "t0": 612.94,
    "kind": "question",
    "heading": "Your Turn · 12-Press Cube Root",
    "question": "Find the geometric mean of 3, 9, and 27 using the 12-press method.",
    "subPrompt": {
      "t": 615.94,
      "text": "Multiply first → 12√ · −1 · ÷3 · +1 · 12 squares"
    },
    "hold": {
      "start": 629.71,
      "end": 644.71,
      "dur": 15.0
    },
    "revealAt": 645.02,
    "answer": "3 × 9 × 27 = 729  →  12-press gives 9.01 → 9",
    "answer2": "Check: 9 × 9 = 81 · 81 × 9 = 729",
    "answer2At": 645.34,
    "answerTone": "gold",
    "beats": [
      614.22,
      618.25,
      623.63,
      628.03,
      645.33,
      648.14,
      652.58,
      656.85,
      662.25
    ]
  }
];
