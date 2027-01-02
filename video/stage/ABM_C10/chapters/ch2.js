window.ABM_C10_CHAPTERS = window.ABM_C10_CHAPTERS || {};
window.ABM_C10_CHAPTERS[2] = [
  {
    "t0": 163.82,
    "kind": "calcSum",
    "heading": "Worked Sum · Working Capital Needed",
    "given": {
      "t": 163.82,
      "text": "Net Cycle = 60 days · Banking year = 360 days",
      "stages": [
        {
          "t": 175.2,
          "text": "COGS ₹1,400 Lakh / year"
        },
        {
          "t": 184.44,
          "text": "+ OpEx ₹250L = ₹1,650L / year"
        },
        {
          "t": 191.8,
          "text": "How many 60-day loops in 360 days?"
        },
        {
          "t": 208.88,
          "text": "Same rupee rotates 6× → need 1/6th"
        },
        {
          "t": 226.06,
          "text": "₹275L bridges 60 days of cash away"
        }
      ]
    },
    "steps": [
      {
        "t": 203.08,
        "text": "Cycles / yr = 360 ÷ 60 = 6 cycles",
        "tone": "teal"
      },
      {
        "t": 219.58,
        "text": "WC Needed = 1,650 ÷ 6 = ₹275 Lakh",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 200.12,
      "presses": [
        {
          "t": 200.12,
          "k": "3"
        },
        {
          "t": 203.363,
          "k": "6"
        },
        {
          "t": 206.607,
          "k": "0"
        },
        {
          "t": 209.85,
          "k": "÷"
        },
        {
          "t": 213.093,
          "k": "6"
        },
        {
          "t": 216.337,
          "k": "0"
        },
        {
          "t": 219.58,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 233.46,
    "kind": "calcSum",
    "heading": "Cut Debtors by 15 Days",
    "given": {
      "t": 233.46,
      "text": "Cut dealer days by 15 (60 → 45d)",
      "stages": [
        {
          "t": 272.88,
          "text": "Saves ~₹69L · zero extra interest"
        },
        {
          "t": 283.24,
          "text": "Fewer days = fewer ₹ borrowed"
        }
      ]
    },
    "steps": [
      {
        "t": 241.14,
        "text": "Net Cycle = 60 − 15 = 45d",
        "tone": "neutral"
      },
      {
        "t": 251.76,
        "text": "360 ÷ 45 = 8 cycles / yr",
        "tone": "teal"
      },
      {
        "t": 258.34,
        "text": "1,650 ÷ 8 = ₹206.25L",
        "tone": "teal"
      },
      {
        "t": 264.82,
        "text": "Freed = ₹68.75 Lakh",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 241.14,
      "presses": [
        {
          "t": 241.14,
          "k": "3"
        },
        {
          "t": 244.007,
          "k": "6"
        },
        {
          "t": 246.873,
          "k": "0"
        },
        {
          "t": 249.74,
          "k": "÷"
        },
        {
          "t": 252.607,
          "k": "4"
        },
        {
          "t": 255.473,
          "k": "5"
        },
        {
          "t": 258.34,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 286.32,
    "kind": "calcSum",
    "heading": "Your Turn · Sangli Spinning Mill (365d)",
    "given": {
      "t": 286.32,
      "text": "365-day year · days to rupees",
      "stages": [
        {
          "t": 292.84,
          "text": "RM 40d · WIP 15d · FG 20d"
        },
        {
          "t": 300.9,
          "text": "Debtors 35d · Cr 37d · Cost ₹500L"
        },
        {
          "t": 310.16,
          "text": "Find Gross, Net, Cycles & WC = ?"
        },
        {
          "t": 358.72,
          "text": "Step-by-step Sangli solution:"
        }
      ]
    },
    "hold": {
      "start": 320.25,
      "end": 358.25,
      "dur": 38.0,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 360.48,
        "text": "Gross = 40 + 15 + 20 + 35 = 110d",
        "tone": "neutral"
      },
      {
        "t": 367.46,
        "text": "Net = 110 − 37 = 73 days",
        "tone": "teal"
      },
      {
        "t": 374.62,
        "text": "Cycles = 365 ÷ 73 = 5 / yr",
        "tone": "teal"
      },
      {
        "t": 380.34,
        "text": "WC = 500 ÷ 5 = ₹100 Lakh",
        "tone": "gold"
      }
    ]
  }
];
