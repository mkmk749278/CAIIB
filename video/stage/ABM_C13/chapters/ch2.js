window.ABM_C13_CHAPTERS = window.ABM_C13_CHAPTERS || {};
window.ABM_C13_CHAPTERS[2] = [
  {
    "t0": 256.74,
    "kind": "calcSum",
    "heading": "Worked Sum · Bill Discounting",
    "given": {
      "t": 256.74,
      "text": "₹10 Lakh · 73 days · 12% p.a.",
      "stages": [
        {
          "t": 265.34,
          "text": "12% p.a. · Cash Monday"
        },
        {
          "t": 270.94,
          "text": "Face × Rate × Days ÷ 365"
        },
        {
          "t": 316.72,
          "text": "2.4% × ₹10L = ₹24,000 ✓"
        }
      ]
    },
    "steps": [
      {
        "t": 281.0,
        "text": "10L × 12% = ₹1,20,000 / yr",
        "tone": "neutral"
      },
      {
        "t": 289.66,
        "text": "× 73 ÷ 365 = ₹24,000 discount",
        "tone": "gold"
      },
      {
        "t": 298.2,
        "text": "Net = ₹9,76,000 credited",
        "tone": "teal"
      },
      {
        "t": 307.88,
        "text": "Check: 73/365 = 1/5 → 2.4% = ₹24k",
        "tone": "neutral"
      }
    ],
    "calc": {
      "showAt": 281.0,
      "presses": [
        {
          "t": 281.0,
          "k": "1"
        },
        {
          "t": 282.202,
          "k": "0"
        },
        {
          "t": 283.404,
          "k": "×"
        },
        {
          "t": 284.605,
          "k": "1"
        },
        {
          "t": 285.807,
          "k": "2"
        },
        {
          "t": 287.009,
          "k": "%"
        },
        {
          "t": 289.66,
          "k": "×"
        },
        {
          "t": 290.431,
          "k": "7"
        },
        {
          "t": 291.203,
          "k": "3"
        },
        {
          "t": 291.974,
          "k": "÷"
        },
        {
          "t": 292.746,
          "k": "3"
        },
        {
          "t": 293.517,
          "k": "6"
        },
        {
          "t": 294.289,
          "k": "5"
        },
        {
          "t": 295.06,
          "k": "="
        }
      ],
      "result": "24000",
      "resultAt": 295.06
    },
    "foot": {
      "t": 303.2,
      "text": "Net Proceeds = ₹9,76,000"
    }
  },
  {
    "t0": 323.3,
    "kind": "calcSum",
    "heading": "Your Turn · Bill Discount Sum",
    "given": {
      "t": 323.3,
      "text": "365-day year · Use basic calculator",
      "stages": [
        {
          "t": 327.8,
          "text": "₹15 Lakh · 146 days · 10% p.a."
        },
        {
          "t": 337.32,
          "text": "₹15L · 146 days · 10% · Discount? Net?"
        }
      ]
    },
    "hold": {
      "start": 341.34,
      "end": 361.34,
      "dur": 20.0,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 361.48,
        "text": "15L × 10% = ₹1,50,000 / yr",
        "tone": "neutral"
      },
      {
        "t": 371.198,
        "text": "× 146 ÷ 365 = ₹60,000 discount",
        "tone": "gold"
      },
      {
        "t": 375.04,
        "text": "Net = ₹14,40,000 credited",
        "tone": "teal"
      },
      {
        "t": 382.52,
        "text": "Check: 146/365 = 0.4 → 4% = ₹60k",
        "tone": "neutral"
      }
    ],
    "calc": {
      "showAt": 361.48,
      "presses": [
        {
          "t": 361.48,
          "k": "1"
        },
        {
          "t": 362.18,
          "k": "5"
        },
        {
          "t": 362.88,
          "k": "×"
        },
        {
          "t": 363.579,
          "k": "1"
        },
        {
          "t": 364.279,
          "k": "0"
        },
        {
          "t": 364.979,
          "k": "%"
        },
        {
          "t": 367.66,
          "k": "×"
        },
        {
          "t": 368.102,
          "k": "1"
        },
        {
          "t": 368.545,
          "k": "4"
        },
        {
          "t": 368.987,
          "k": "6"
        },
        {
          "t": 369.429,
          "k": "÷"
        },
        {
          "t": 369.871,
          "k": "3"
        },
        {
          "t": 370.313,
          "k": "6"
        },
        {
          "t": 370.756,
          "k": "5"
        },
        {
          "t": 371.198,
          "k": "="
        }
      ],
      "result": "60000",
      "resultAt": 371.198
    },
    "foot": {
      "t": 380.12,
      "text": "Net Proceeds = ₹14,40,000"
    }
  }
];
