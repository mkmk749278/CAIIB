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
        "t": 0.5,
        "text": "r = +sqrt(0.8 × 0.5)",
        "tone": "teal"
      },
      {
        "t": 19.62,
        "text": "0.8 × 0.5 = 0.40",
        "tone": "teal"
      },
      {
        "t": 20.22,
        "text": "r = +sqrt(0.40) = +0.6325",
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
        "text": "5-year quarterly deposits: growth or festival?",
        "tone": "gold"
      },
      {
        "t": 52.8,
        "text": "Climb, festival jump, 3-yr dip, 1 flood dent",
        "tone": "teal"
      },
      {
        "t": 74.3,
        "text": "Four distinct forces stacked in one line",
        "tone": "coral"
      },
      {
        "t": 87.8,
        "text": "Goal: separate forces and measure true trend",
        "tone": "gold"
      }
    ],
    "t0": 38.94,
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
        "sub2": "Phases: Prosperity -> Recession",
        "sub2At": 185.38,
        "sub3": "Depression -> Recovery (residual method)",
        "sub3At": 187.74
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
        "sub": "Random, erratic, one-off shocks",
        "sub2": "Floods, strikes, natural disasters",
        "sub2At": 205.42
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
    "question2At": 236.46,
    "question3": "Which is seasonal, and which is cyclical?",
    "question3At": 244.06,
    "hold": {
      "start": 246.47,
      "end": 251.47,
      "dur": 5.0
    },
    "revealAt": 251.72,
    "answer": "Diwali repeats inside 1 year -> Seasonal",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 252.32,
        "text": "3-year downturn lasts past 1 year -> Cyclical"
      }
    ],
    "t0": 235.86,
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
        "sub2": "Fixed rupee jumps (e.g. +₹ 10 crore)",
        "sub2At": 278.88,
        "sub3": "Seasonal effects sum to 0 across year",
        "sub3At": 279.48
      },
      {
        "t": 293.1,
        "label": "",
        "big": "Multiplicative",
        "tone": "gold",
        "sub": "Y = T × S × C × I (banking default)",
        "sub2": "Proportional swings (e.g. +20% of T)",
        "sub2At": 299.18,
        "sub3": "4 qtr indices = 400; 12 mth = 1,200",
        "sub3At": 309.72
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
        "t": 329.48,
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
        "t": 354.12,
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
        "t": 419.08,
        "text": "Half 2: (275+305)/2 = 290.00 at Y4.5",
        "tone": "teal"
      },
      {
        "t": 442.86,
        "text": "Rise: (290-222.5)/3 = 22.50 crore/yr",
        "tone": "gold"
      }
    ],
    "t0": 386.9,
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
    "answer": "5 is odd -> discard middle value 55",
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
        "t": 524.72,
        "text": "Gap = 3 yrs: (66 - 44) / 3 = 7.33 crore/yr"
      }
    ],
    "t0": 462.18,
    "t1": 562.16
  },
  {
    "kind": "calcSum",
    "heading": "Method 3: 3-Year Moving Average",
    "given": {
      "t": 562.16,
      "text": "Y1-Y5: 210, 235, 250, 275, 305 crore"
    },
    "steps": [
      {
        "t": 571.38,
        "text": "Y2: (210+235+250)/3 = 231.67",
        "tone": "teal"
      },
      {
        "t": 588.6,
        "text": "Y3: (235+250+275)/3 = 253.33",
        "tone": "teal"
      },
      {
        "t": 605.56,
        "text": "Y4: (250+275+305)/3 = 276.67",
        "tone": "teal"
      },
      {
        "t": 622.14,
        "text": "Ends lost: 1 at start, 1 at end",
        "tone": "gold"
      }
    ],
    "t0": 562.16,
    "t1": 626.72
  }
];
