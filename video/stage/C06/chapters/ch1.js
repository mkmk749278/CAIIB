window.C06_CHAPTERS = window.C06_CHAPTERS || {};
window.C06_CHAPTERS[1] = [
  {
    "t0": 0.0,
    "kind": "cards",
    "heading": "Two 3-Year Bonds · Both Yielding 8%",
    "cards": [
      {
        "t": 0.5,
        "label": "Bond A · 3 Yr",
        "big": "8% Coupon",
        "sub": "8% annual · 8% YTM",
        "sub2": "Annual coupon cash flows",
        "sub2At": 7.38,
        "tone": "teal"
      },
      {
        "t": 11.16,
        "label": "Bond B · 3 Yr",
        "big": "Zero-Coupon",
        "sub": "0% coupon · 8% YTM",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 14.02,
    "kind": "question",
    "heading": "Market Yields Jump +1% (100 bps)",
    "question": "Same maturity, same yield — which falls more?",
    "options": [
      {
        "t": 14.02,
        "text": "Both fall the same %",
        "correct": false
      },
      {
        "t": 18.36,
        "text": "Zero-coupon Bond B falls more",
        "correct": false
      }
    ],
    "hold": {
      "start": 25.92,
      "end": 29.92,
      "dur": 4.0
    }
  },
  {
    "t0": 30.2,
    "kind": "calcSum",
    "heading": "Recap Sum · Dirty Price of a G-Sec",
    "given": {
      "t": 30.2,
      "text": "Recap: 7.2% G-Sec · Clean ₹101.20",
      "text2": "7.2% G-Sec · Clean ₹101.20 · 90 days accrued",
      "text2At": 31.26
    },
    "prompt": {
      "t": 41.8,
      "until": 48.89,
      "text": "Find dirty price (360-day basis)"
    },
    "steps": [
      {
        "t": 48.89,
        "text": "Accrued = 7.2 × 90 ÷ 360 = ₹1.80",
        "tone": "teal"
      },
      {
        "t": 55.6,
        "text": "Dirty Price = 101.20 + 1.80 = ₹103.00",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 48.89,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 49.98,
          "k": "7"
        },
        {
          "t": 50.321,
          "k": "."
        },
        {
          "t": 50.663,
          "k": "2"
        },
        {
          "t": 51.004,
          "k": "×"
        },
        {
          "t": 51.346,
          "k": "9"
        },
        {
          "t": 51.687,
          "k": "0"
        },
        {
          "t": 52.028,
          "k": "÷"
        },
        {
          "t": 52.37,
          "k": "3"
        },
        {
          "t": 52.711,
          "k": "6"
        },
        {
          "t": 53.053,
          "k": "0"
        },
        {
          "t": 53.394,
          "k": "="
        },
        {
          "t": 55.6,
          "k": "+"
        },
        {
          "t": 55.74,
          "k": "1"
        },
        {
          "t": 55.88,
          "k": "0"
        },
        {
          "t": 56.02,
          "k": "1"
        },
        {
          "t": 56.16,
          "k": "."
        },
        {
          "t": 56.3,
          "k": "2"
        },
        {
          "t": 56.44,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 43.61,
      "end": 48.61,
      "dur": 5.0
    }
  },
  {
    "t0": 58.5,
    "kind": "question",
    "heading": "Recap · Outright G-Sec Settlement",
    "question": "On which day does an outright G-Sec settle?",
    "options": [
      {
        "t": 58.5,
        "text": "T + 0 (same day)",
        "correct": false
      },
      {
        "t": 65.22,
        "text": "T + 1 through CCIL",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "revealAt": 70.18,
    "answer": "T + 1 · Next Working Day via CCIL",
    "answerTone": "teal",
    "hold": {
      "start": 65.84,
      "end": 69.84,
      "dur": 4.0
    }
  },
  {
    "t0": 74.2,
    "kind": "cards",
    "heading": "Bond Risk · Three Exam Lenses",
    "cards": [
      {
        "t": 74.2,
        "label": "Exam Weight",
        "big": "Every Paper",
        "sub": "Linked cases",
        "tone": "gold"
      },
      {
        "t": 81.08,
        "label": "In Years",
        "big": "Macaulay",
        "sub": "PV recovery time",
        "tone": "teal"
      },
      {
        "t": 83.8,
        "label": "% & Rupees",
        "big": "MD · BPV",
        "sub": "Basic calc only",
        "tone": "gold",
        "highlight": true
      }
    ]
  }
];
