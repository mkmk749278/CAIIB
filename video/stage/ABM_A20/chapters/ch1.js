window.ABM_A20_CHAPTERS = window.ABM_A20_CHAPTERS || {};
window.ABM_A20_CHAPTERS[1] = [
  {
    "kind": "calcSum",
    "heading": "Last Class Homework: Correlation r",
    "given": {
      "t": 0.5,
      "text": "Regression slopes: 0.8 and 0.5 (both +)"
    },
    "steps": [
      {
        "t": 12.5,
        "text": "r = +√(0.8 × 0.5)",
        "tone": "teal"
      },
      {
        "t": 19.62,
        "text": "0.8 × 0.5 = 0.40",
        "tone": "teal"
      },
      {
        "t": 26.3,
        "text": "r = +√0.40 = +0.6325",
        "tone": "gold"
      }
    ],
    "t0": 0,
    "t1": 38.94
  },
  {
    "kind": "list",
    "heading": "Four Forces in One Deposit Line",
    "items": [
      {
        "t": 38.94,
        "text": "Five years of deposits: growth or festival?",
        "tone": "gold"
      },
      {
        "t": 45.5,
        "text": "Separate the forces before you budget",
        "tone": "teal"
      }
    ],
    "t0": 38.94,
    "t1": 52.8
  },
  {
    "kind": "list",
    "heading": "One Line, Four Things at Once",
    "items": [
      {
        "t": 55.5,
        "text": "Baseline climbs year after year",
        "tone": "gold"
      },
      {
        "t": 61.2,
        "text": "Festival quarter jumps, then drops back",
        "tone": "teal"
      },
      {
        "t": 64.5,
        "text": "Three-year slowdown drags the line",
        "tone": "coral"
      },
      {
        "t": 70.4,
        "text": "One flood month: a deep dent",
        "tone": "gold"
      },
      {
        "t": 87.8,
        "text": "Goal: separate them, measure the trend",
        "tone": "teal"
      }
    ],
    "t0": 52.8,
    "t1": 102.44
  },
  {
    "kind": "list",
    "heading": "Time Series & TSCI Components",
    "items": [
      {
        "t": 102.44,
        "text": "Time series: data at regular time intervals",
        "tone": "gold"
      },
      {
        "t": 109.46,
        "text": "Observed value Y = T, S, C, I",
        "tone": "teal"
      },
      {
        "t": 121.56,
        "text": "T = Secular Trend: long-term direction",
        "tone": "coral"
      },
      {
        "t": 125.22,
        "text": "Examples: multi-year deposits, CPI rise",
        "tone": "gold"
      }
    ],
    "t0": 102.44,
    "t1": 138.02
  },
  {
    "kind": "cards",
    "heading": "Seasonal (S) vs Cyclical (C)",
    "cards": [
      {
        "t": 138.02,
        "label": "",
        "big": "Seasonal (S)",
        "tone": "teal",
        "sub": "Repeats inside 1 calendar year",
        "sub2": "Festival cash, summer heat-stroke",
        "sub2At": 150.08,
        "sub3": "Annual totals cancel seasonal swings",
        "sub3At": 160.62
      },
      {
        "t": 169.8,
        "label": "",
        "big": "Cyclical (C)",
        "tone": "gold",
        "sub": "Business waves past 1 yr (3 to 7 yrs)",
        "sub2": "Phases: Prosperity → Recession",
        "sub2At": 185.38,
        "sub3": "Depression → Recovery",
        "sub3At": 187.74,
        "sub4": "Isolate by the residual method",
        "sub4At": 197.4
      }
    ],
    "t0": 138.02,
    "t1": 204.82
  },
  {
    "kind": "cards",
    "heading": "Irregular (I) & The 1-Second Rule",
    "cards": [
      {
        "t": 204.82,
        "label": "",
        "big": "Irregular (I)",
        "tone": "coral",
        "sub": "Erratic, one-off shocks",
        "sub2": "Floods, strikes, natural disasters",
        "sub2At": 215.9,
        "sub3": "S and C both go up and down",
        "sub3At": 222.5
      },
      {
        "t": 228.72,
        "label": "",
        "big": "Check Clock",
        "tone": "gold",
        "sub": "How to split S and C in 1 second?",
        "sub2": "Inside 1 year = S; past 1 year = C",
        "sub2At": 229.82
      }
    ],
    "t0": 204.82,
    "t1": 235.86
  },
  {
    "kind": "question",
    "heading": "Quick Check: Seasonal or Cyclical?",
    "question": "Higher cash withdrawals every Diwali",
    "question2": "Industrial loans dip in a 3-year downturn",
    "question2At": 236.76,
    "question3": "Which is seasonal, and which is cyclical?",
    "question3At": 244.06,
    "hold": {
      "start": 246.47,
      "end": 251.47,
      "dur": 5.0
    },
    "revealAt": 251.72,
    "answer": "Diwali repeats inside 1 year → Seasonal",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 252.62,
        "text": "3-year downturn lasts past 1 year → Cyclical"
      }
    ],
    "t0": 235.86,
    "t1": 261.2
  },
  {
    "kind": "list",
    "heading": "How Do the Four Make One Y?",
    "items": [
      {
        "t": 261.2,
        "text": "T, S, C and I → one deposit figure Y",
        "tone": "gold"
      },
      {
        "t": 268.6,
        "text": "Two decomposition models",
        "tone": "teal"
      }
    ],
    "t0": 261.2,
    "t1": 273.66
  },
  {
    "kind": "cards",
    "heading": "Two Decomposition Models",
    "cards": [
      {
        "t": 273.66,
        "label": "",
        "big": "Additive",
        "tone": "teal",
        "sub": "Y = T + S + C + I",
        "sub2": "Fixed rupee jumps (e.g. +₹10 crore)",
        "sub2At": 278.88,
        "sub3": "Seasonal effects sum to 0 across year",
        "sub3At": 291.3
      },
      {
        "t": 293.1,
        "label": "",
        "big": "Multiplicative",
        "tone": "gold",
        "sub": "Y = T × S × C × I (banking default)",
        "sub2": "Proportional swings (e.g. +20% of T)",
        "sub2At": 299.18,
        "sub3": "4 quarterly indices = 400",
        "sub3At": 315.0,
        "sub4": "12 monthly indices = 1,200",
        "sub4At": 319.5
      }
    ],
    "t0": 273.66,
    "t1": 328.88
  },
  {
    "kind": "list",
    "heading": "Four Methods to Measure Trend",
    "items": [
      {
        "t": 328.88,
        "text": "1. Freehand  2. Semi-Averages",
        "tone": "gold"
      },
      {
        "t": 329.78,
        "text": "3. Moving Averages  4. Least Squares",
        "tone": "teal"
      },
      {
        "t": 337.34,
        "text": "Freehand: sketch smooth line by eye",
        "tone": "coral"
      },
      {
        "t": 343.84,
        "text": "Subjective; rarely used for formal forecasts",
        "tone": "gold"
      }
    ],
    "t0": 328.88,
    "t1": 353.52
  },
  {
    "kind": "list",
    "heading": "Method 2: Semi-Average Rules",
    "items": [
      {
        "t": 353.52,
        "text": "Split ordered series into two equal halves",
        "tone": "gold"
      },
      {
        "t": 354.42,
        "text": "Plot each half's mean at its midpoint",
        "tone": "teal"
      },
      {
        "t": 368.52,
        "text": "Odd number of years (e.g. 5 or 7)?",
        "tone": "coral"
      },
      {
        "t": 378.1,
        "text": "Discard the middle year completely",
        "tone": "gold"
      }
    ],
    "t0": 353.52,
    "t1": 386.9
  },
  {
    "kind": "calcSum",
    "heading": "Semi-Averages: 5-Year Deposits",
    "given": {
      "t": 386.9,
      "text": "Y1-Y5: 210, 235, 250, 275, 305 crore"
    },
    "steps": [
      {
        "t": 399.64,
        "text": "Odd (5 yrs): drop Y3 (250)",
        "tone": "teal"
      },
      {
        "t": 404.18,
        "text": "Half 1: (210+235)/2 = 222.50 at Y1.5",
        "tone": "teal"
      },
      {
        "t": 421.5,
        "text": "Half 2: (275+305)/2 = 290.00 at Y4.5",
        "tone": "gold"
      }
    ],
    "t0": 386.9,
    "t1": 434.0
  },
  {
    "kind": "calcSum",
    "heading": "Semi-Averages: The Annual Rise",
    "given": {
      "t": 434.0,
      "text": "222.50 at Year 1.5; 290.00 at Year 4.5"
    },
    "steps": [
      {
        "t": 437.0,
        "text": "Gap in years: 4.5 − 1.5 = 3",
        "tone": "teal"
      },
      {
        "t": 443.4,
        "text": "Gap in crore: 290 − 222.5 = 67.5",
        "tone": "teal"
      },
      {
        "t": 449.6,
        "text": "Rise: 67.5 / 3 = ₹22.50 crore a year",
        "tone": "gold"
      }
    ],
    "t0": 434.0,
    "t1": 462.18
  },
  {
    "kind": "question",
    "heading": "Your Turn: Semi-Average Method",
    "question": "Retail advances over 5 consecutive years:",
    "question2": "40, 48, 55, 62, 70 crore",
    "question2At": 465.34,
    "question3": "Find both semi-averages and annual trend rise",
    "question3At": 475.48,
    "hold": {
      "start": 480.48,
      "end": 500.48,
      "dur": 20.0
    },
    "revealAt": 502.6,
    "answer": "5 is odd → discard middle value 55",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 506.3,
        "text": "Half 1: (40 + 48) / 2 = 44 crore (Y1.5)"
      },
      {
        "t": 514.46,
        "text": "Half 2: (62 + 70) / 2 = 66 crore (Y4.5)"
      },
      {
        "t": 529.5,
        "text": "Gap = 3 yrs: (66 - 44) / 3 = 7.33 crore/yr"
      }
    ],
    "t0": 462.18,
    "t1": 535.0
  },
  {
    "kind": "list",
    "heading": "Method 3: Moving Average (MA)",
    "items": [
      {
        "t": 535.6,
        "text": "Smooths seasonal and random bumps",
        "tone": "gold"
      },
      {
        "t": 543.0,
        "text": "Window slides: drop oldest, add next",
        "tone": "teal"
      },
      {
        "t": 551.0,
        "text": "Odd window (3 or 5 years): clean middle",
        "tone": "coral"
      },
      {
        "t": 558.0,
        "text": "Write the average beside that middle year",
        "tone": "gold"
      }
    ],
    "t0": 535.0,
    "t1": 562.16
  },
  {
    "kind": "table",
    "heading": "Method 3: 3-Year Moving Average",
    "t0": 562.16,
    "t1": 622.14,
    "head": [
      "Year",
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "rows": [
      {
        "t": 563.0,
        "tone": "gold",
        "cells": [
          "Deposits",
          "210",
          "235",
          "250",
          "275",
          "305"
        ]
      },
      {
        "t": 571.38,
        "tone": "teal",
        "cells": [
          "Window sum",
          "",
          [
            580.0,
            "695"
          ],
          [
            598.0,
            "760"
          ],
          [
            614.5,
            "830"
          ],
          ""
        ]
      },
      {
        "t": 583.0,
        "tone": "gold",
        "cells": [
          "÷ 3",
          "",
          [
            584.5,
            "231.67"
          ],
          [
            601.3,
            "253.33"
          ],
          [
            618.5,
            "276.67"
          ],
          ""
        ]
      }
    ]
  },
  {
    "kind": "table",
    "heading": "Method 3: 3-Year Moving Average",
    "t0": 622.14,
    "t1": 626.72,
    "head": [
      "Year",
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "rows": [
      {
        "t": 622.14,
        "tone": "teal",
        "cells": [
          "Deposits",
          "210",
          "235",
          "250",
          "275",
          "305"
        ]
      },
      {
        "t": 622.14,
        "tone": "gold",
        "cells": [
          "3-year MA",
          "lost",
          "231.67",
          "253.33",
          "276.67",
          "lost"
        ]
      }
    ]
  }
];
