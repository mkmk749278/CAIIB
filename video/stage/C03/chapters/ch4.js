window.C03_CHAPTERS = window.C03_CHAPTERS || {};
window.C03_CHAPTERS[4] = [
  {
    "t0": 595.44,
    "kind": "question",
    "heading": "Arithmetic · Bridge",
    "question": "Now the arithmetic:",
    "question2": "Are T-Bills yield-based or price-based?",
    "question2At": 597.0,
    "options": [],
    "revealAt": 605.7,
    "answer": "Price-based · Multiple Price",
    "answer2": "Back to 91-day T-Bill @ ₹98.75",
    "answer2At": 608.14,
    "answerTone": "teal",
    "hold": {
      "start": 601.47,
      "end": 605.47,
      "dur": 4.0
    }
  },
  {
    "t0": 613.26,
    "kind": "cards",
    "heading": "Discount Bill Formula · Two Rules",
    "cards": [
      {
        "t": 615.0,
        "label": "Day Count",
        "big": "Actual / 365",
        "sub": "Always 365 — never 360",
        "tone": "teal"
      },
      {
        "t": 622.7,
        "label": "Rear-Ended",
        "big": "Divide by P",
        "sub": "Cash paid (98.75), not 100",
        "sub2": "Colleague 2 right (÷ 98.75)",
        "sub2At": 631.9,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 640.2,
    "kind": "calcSum",
    "heading": "Sum 1 · 91-Day T-Bill Yield",
    "steps": [
      {
        "t": 642.8,
        "text": "100 − 98.75 = 1.25",
        "tone": "neutral"
      },
      {
        "t": 647.9,
        "text": "1.25 ÷ 98.75 = 0.012658",
        "tone": "neutral"
      },
      {
        "t": 653.02,
        "text": "× 365 ÷ 91 × 100",
        "text2": "× 365 ÷ 91 × 100 = 5.0772%",
        "text2At": 657.445,
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 640.2,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 640.569,
          "k": "1"
        },
        {
          "t": 642.074,
          "k": "0"
        },
        {
          "t": 643.58,
          "k": "0"
        },
        {
          "t": 643.66,
          "k": "-"
        },
        {
          "t": 644.06,
          "k": "9"
        },
        {
          "t": 644.425,
          "k": "8"
        },
        {
          "t": 644.79,
          "k": "."
        },
        {
          "t": 645.155,
          "k": "7"
        },
        {
          "t": 645.52,
          "k": "5"
        },
        {
          "t": 645.6,
          "k": "="
        },
        {
          "t": 647.9,
          "k": "÷"
        },
        {
          "t": 648.4,
          "k": "9"
        },
        {
          "t": 648.742,
          "k": "8"
        },
        {
          "t": 649.083,
          "k": "."
        },
        {
          "t": 649.425,
          "k": "7"
        },
        {
          "t": 649.766,
          "k": "5"
        },
        {
          "t": 650.108,
          "k": "="
        },
        {
          "t": 653.02,
          "k": "×"
        },
        {
          "t": 653.3,
          "k": "3"
        },
        {
          "t": 653.66,
          "k": "6"
        },
        {
          "t": 654.02,
          "k": "5"
        },
        {
          "t": 654.1,
          "k": "÷"
        },
        {
          "t": 655.44,
          "k": "9"
        },
        {
          "t": 655.96,
          "k": "1"
        },
        {
          "t": 656.04,
          "k": "×"
        },
        {
          "t": 656.72,
          "k": "1"
        },
        {
          "t": 656.928,
          "k": "0"
        },
        {
          "t": 657.137,
          "k": "0"
        },
        {
          "t": 657.345,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 660.572,
    "kind": "cards",
    "heading": "Two Traps · Typed-Answer Risk",
    "cards": [
      {
        "t": 662.392,
        "label": "÷ 100 Trap",
        "big": "5.0137%",
        "sub": "Wrong divisor",
        "tone": "rose",
        "strike": true
      },
      {
        "t": 665.063,
        "label": "360-Day Trap",
        "big": "5.0077%",
        "sub": "Wrong year basis",
        "sub2": "Both are wrong",
        "sub2At": 671.972,
        "tone": "rose",
        "strike": true
      },
      {
        "t": 674.012,
        "label": "Since Jun 2023",
        "big": "No Options",
        "sub": "Type exact answer",
        "sub2": "÷ 100 loses the mark",
        "sub2At": 680.752,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 685.332,
    "kind": "calcSum",
    "heading": "Sum 2 · Price from Yield",
    "steps": [
      {
        "t": 685.332,
        "text": "P = 100 ÷ (1 + Y × D ÷ 36,500)",
        "tone": "neutral"
      },
      {
        "t": 696.192,
        "text": "Sum 2: press alongside",
        "text2": "182-day T-Bill @ 6.50% → P = ?",
        "text2At": 699.232,
        "tone": "neutral"
      },
      {
        "t": 709.642,
        "text": "6.5 × 182 ÷ 36,500 = 0.032411",
        "text2": "+ 1 = 1.032411",
        "text2At": 718.552,
        "tone": "neutral"
      },
      {
        "t": 722.592,
        "text": "100 ÷ 1.032411",
        "text2": "100 ÷ 1.032411 = ₹96.8607",
        "text2At": 726.825,
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 709.642,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 709.792,
          "k": "6"
        },
        {
          "t": 710.352,
          "k": "."
        },
        {
          "t": 710.912,
          "k": "5"
        },
        {
          "t": 710.992,
          "k": "×"
        },
        {
          "t": 711.552,
          "k": "1"
        },
        {
          "t": 712.092,
          "k": "8"
        },
        {
          "t": 712.632,
          "k": "2"
        },
        {
          "t": 712.712,
          "k": "÷"
        },
        {
          "t": 713.852,
          "k": "3"
        },
        {
          "t": 713.932,
          "k": "6"
        },
        {
          "t": 714.012,
          "k": "5"
        },
        {
          "t": 714.092,
          "k": "0"
        },
        {
          "t": 714.172,
          "k": "0"
        },
        {
          "t": 714.252,
          "k": "="
        },
        {
          "t": 718.552,
          "k": "+"
        },
        {
          "t": 718.602,
          "k": "1"
        },
        {
          "t": 719.992,
          "k": "="
        },
        {
          "t": 722.592,
          "k": "C"
        },
        {
          "t": 723.152,
          "k": "1"
        },
        {
          "t": 723.452,
          "k": "0"
        },
        {
          "t": 723.752,
          "k": "0"
        },
        {
          "t": 723.832,
          "k": "÷"
        },
        {
          "t": 724.552,
          "k": "1"
        },
        {
          "t": 724.821,
          "k": "."
        },
        {
          "t": 725.09,
          "k": "0"
        },
        {
          "t": 725.359,
          "k": "3"
        },
        {
          "t": 725.629,
          "k": "2"
        },
        {
          "t": 725.898,
          "k": "4"
        },
        {
          "t": 726.167,
          "k": "1"
        },
        {
          "t": 726.436,
          "k": "1"
        },
        {
          "t": 726.705,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 704.382,
      "end": 709.382,
      "dur": 5.0,
      "label": "Price per ₹100?"
    }
  },
  {
    "t0": 730.292,
    "kind": "cards",
    "heading": "Price Trap · Never Subtract Straight",
    "cards": [
      {
        "t": 733.372,
        "label": "Front-Ended Trap",
        "big": "₹96.7589",
        "sub": "Wrong — subtracted from 100",
        "tone": "rose",
        "strike": true
      },
      {
        "t": 737.852,
        "label": "Correct Rear-Ended",
        "big": "₹96.8607",
        "sub": "Divide 100 by (1 + r)",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 738.192,
    "kind": "calcSum",
    "heading": "Sum 3 · 42-Day CMB Yield",
    "steps": [
      {
        "t": 740.912,
        "text": "42-day CMB @ ₹99.30",
        "text2": "42-day CMB @ ₹99.30 → Yield?",
        "text2At": 745.952,
        "tone": "neutral"
      },
      {
        "t": 760.292,
        "text": "0.70 ÷ 99.30 × 365 ÷ 42 × 100",
        "tone": "neutral"
      },
      {
        "t": 770.427,
        "text": "= 6.1262%",
        "text2": "= 6.1262%  (≠ 6.0833% if ÷ 100)",
        "text2At": 771.719,
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 760.292,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 761.672,
          "k": "0"
        },
        {
          "t": 762.132,
          "k": "."
        },
        {
          "t": 762.592,
          "k": "7"
        },
        {
          "t": 762.672,
          "k": "÷"
        },
        {
          "t": 763.672,
          "k": "9"
        },
        {
          "t": 764.139,
          "k": "9"
        },
        {
          "t": 764.605,
          "k": "."
        },
        {
          "t": 765.072,
          "k": "3"
        },
        {
          "t": 765.152,
          "k": "×"
        },
        {
          "t": 765.202,
          "k": "3"
        },
        {
          "t": 765.707,
          "k": "6"
        },
        {
          "t": 766.832,
          "k": "5"
        },
        {
          "t": 766.912,
          "k": "÷"
        },
        {
          "t": 768.152,
          "k": "4"
        },
        {
          "t": 768.692,
          "k": "2"
        },
        {
          "t": 768.772,
          "k": "×"
        },
        {
          "t": 769.412,
          "k": "1"
        },
        {
          "t": 769.717,
          "k": "0"
        },
        {
          "t": 770.022,
          "k": "0"
        },
        {
          "t": 770.327,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 748.022,
      "end": 760.022,
      "dur": 12.0,
      "label": "Annualised yield (%)?"
    }
  },
  {
    "t0": 780.291,
    "kind": "question",
    "heading": "Quick Check · Price vs Yield",
    "question": "T-Bill price rises → yield?",
    "options": [
      {
        "t": 786.172,
        "text": "Yield rises",
        "correct": false
      },
      {
        "t": 786.892,
        "text": "Yield falls",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "revealAt": 791.772,
    "answer": "Yield falls",
    "answerTone": "teal",
    "hold": {
      "start": 787.492,
      "end": 791.492,
      "dur": 4.0
    }
  },
  {
    "t0": 795.992,
    "kind": "question",
    "heading": "Quick Check · Leap Year",
    "question": "Leap year day-count denominator?",
    "options": [],
    "revealAt": 804.577,
    "answer": "365 — Actual / 365",
    "answerTone": "gold",
    "hold": {
      "start": 800.372,
      "end": 804.372,
      "dur": 4.0
    }
  },
  {
    "t0": 810.232,
    "kind": "cards",
    "heading": "Three Pricing Anchors",
    "cards": [
      {
        "t": 811.612,
        "label": "Direction",
        "big": "Price ↑ Yield ↓",
        "sub": "Inverse link",
        "tone": "teal"
      },
      {
        "t": 814.892,
        "label": "Divisor",
        "big": "÷ Price P",
        "sub": "Never ÷ 100",
        "tone": "gold"
      },
      {
        "t": 817.012,
        "label": "Year",
        "big": "365 Days",
        "sub": "Even in leap years",
        "tone": "teal"
      }
    ]
  }
];
