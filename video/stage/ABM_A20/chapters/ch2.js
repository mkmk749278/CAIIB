window.ABM_A20_CHAPTERS = window.ABM_A20_CHAPTERS || {};
window.ABM_A20_CHAPTERS[2] = [
  {
    "kind": "list",
    "heading": "Even Window: Centred Moving Average",
    "items": [
      {
        "t": 626.72,
        "text": "4-quarter MA has no single middle quarter",
        "tone": "gold"
      },
      {
        "t": 638.88,
        "text": "Q1-Q4 average sits at 2.5 (between Q2 & Q3)",
        "tone": "teal"
      },
      {
        "t": 646.72,
        "text": "Fix: 2-period average of consecutive MAs",
        "tone": "coral"
      },
      {
        "t": 647.32,
        "text": "Called Centred Moving Average (CMA)",
        "tone": "gold"
      }
    ],
    "t0": 626.72,
    "t1": 658.14
  },
  {
    "kind": "calcSum",
    "heading": "4-Quarter CMA: 6-Quarter Deposits",
    "given": {
      "t": 658.14,
      "text": "Q1-Q6: 40, 52, 60, 48, 44, 56 crore"
    },
    "steps": [
      {
        "t": 676.02,
        "text": "MA1 (Q2.5): 200/4 = 50.0",
        "tone": "teal"
      },
      {
        "t": 688.54,
        "text": "MA2 (Q3.5): 204/4 = 51.0",
        "tone": "teal"
      },
      {
        "t": 700.84,
        "text": "MA3 (Q4.5): 208/4 = 52.0",
        "tone": "teal"
      },
      {
        "t": 730.26,
        "text": "CMA: Q3 = 50.50; Q4 = 51.50 crore",
        "tone": "gold"
      }
    ],
    "t0": 658.14,
    "t1": 743.48
  },
  {
    "kind": "question",
    "heading": "Your Turn: 4-Quarter CMA",
    "question": "5 consecutive quarters of card spend:",
    "question2": "20, 28, 36, 24, 28 crore",
    "question2At": 747.32,
    "question3": "Find first two 4-qtr MAs and CMA for Q3",
    "question3At": 756.3,
    "hold": {
      "start": 762.076,
      "end": 782.08,
      "dur": 20.0
    },
    "revealAt": 784.68,
    "answer": "MA1: (20+28+36+24)/4 = 108/4 = 27.0",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 794.94,
        "text": "MA2: (28+36+24+28)/4 = 116/4 = 29.0"
      },
      {
        "t": 805.42,
        "text": "Q3 CMA: (27 + 29) / 2 = 28.0 crore"
      },
      {
        "t": 815.66,
        "text": "Hook: odd SA drop mid; even MA centre in 2"
      }
    ],
    "t0": 743.48,
    "t1": 831.62
  },
  {
    "kind": "list",
    "heading": "Method 4: Least Squares Shortcut",
    "items": [
      {
        "t": 831.62,
        "text": "Fits unique straight line: Yc = a + bX",
        "tone": "gold"
      },
      {
        "t": 852.3,
        "text": "a = origin value (X=0); b = slope per X",
        "tone": "teal"
      },
      {
        "t": 873.96,
        "text": "When sum X = 0: a = sum Y/n, b = sum XY/sum X²",
        "tone": "coral"
      },
      {
        "t": 907.7,
        "text": "Shortcuts work ONLY when X sums to zero",
        "tone": "gold"
      }
    ],
    "t0": 831.62,
    "t1": 912.16
  },
  {
    "kind": "calcSum",
    "heading": "Odd-Year Least Squares: 5 Years (Part 1)",
    "given": {
      "t": 912.16,
      "text": "Y1-Y5: 210, 235, 250, 275, 305 crore"
    },
    "steps": [
      {
        "t": 932.7,
        "text": "Origin Y3 -> X: -2, -1, 0, +1, +2",
        "tone": "teal"
      },
      {
        "t": 940.22,
        "text": "sum X = 0; sum X² = 4+1+0+1+4 = 10",
        "tone": "teal"
      },
      {
        "t": 948.32,
        "text": "sum Y = 1,275 crore",
        "tone": "teal"
      },
      {
        "t": 965.24,
        "text": "a = 1,275 / 5 = 255 crore",
        "tone": "gold"
      }
    ],
    "t0": 912.16,
    "t1": 969.0
  },
  {
    "kind": "calcSum",
    "heading": "Odd-Year Least Squares: Slope & Year 7",
    "given": {
      "t": 969.0,
      "text": "XY: -420, -235, 0, +275, +610"
    },
    "steps": [
      {
        "t": 988.74,
        "text": "Positives: 275 + 610 = 885",
        "tone": "teal"
      },
      {
        "t": 997.46,
        "text": "sum XY = 885 - 420 - 235 = +230",
        "tone": "teal"
      },
      {
        "t": 1008.9,
        "text": "b = 230 / 10 = 23 crore/yr",
        "tone": "teal"
      },
      {
        "t": 1023.2,
        "text": "Y7 (X=+4): 23×4 + 255 = 347 crore",
        "tone": "gold"
      }
    ],
    "t0": 969.0,
    "t1": 1044.76
  },
  {
    "kind": "list",
    "heading": "Even Years: Step by Twos",
    "items": [
      {
        "t": 1044.76,
        "text": "4 years: centre falls between Y2 and Y3",
        "tone": "gold"
      },
      {
        "t": 1052.8,
        "text": "Measure X in half-year steps (no decimals)",
        "tone": "teal"
      },
      {
        "t": 1060.5,
        "text": "Codes: -3, -1, +1, +3 (sum X = 0)",
        "tone": "coral"
      },
      {
        "t": 1078.72,
        "text": "Each full year jumps by 2 -> Y5 is X = +5",
        "tone": "gold"
      }
    ],
    "t0": 1044.76,
    "t1": 1086.04
  },
  {
    "kind": "calcSum",
    "heading": "Even-Year Least Squares: Fee Income",
    "given": {
      "t": 1086.04,
      "text": "Y1-Y4: 10, 14, 16, 20 crore | X: -3,-1,+1,+3"
    },
    "steps": [
      {
        "t": 1098.68,
        "text": "sum X² = 9+1+1+9 = 20",
        "tone": "teal"
      },
      {
        "t": 1111.66,
        "text": "a = 60 / 4 = 15.0 crore",
        "tone": "teal"
      },
      {
        "t": 1138.68,
        "text": "sum XY = 76 - 44 = 32; b = 32/20 = 1.60",
        "tone": "teal"
      },
      {
        "t": 1156.72,
        "text": "Y5 (X=+5): 1.60×5 + 15 = 23 crore",
        "tone": "gold"
      }
    ],
    "t0": 1086.04,
    "t1": 1163.86
  },
  {
    "kind": "question",
    "heading": "Your Turn: Even-Year Least Squares",
    "question": "4-year digital transactions (lakh):",
    "question2": "Y: 20, 24, 30, 34 | X: -3, -1, +1, +3",
    "question2At": 1167.94,
    "question3": "Find a and b, then forecast Year 5 (X=+5)",
    "question3At": 1178.28,
    "hold": {
      "start": 1184.076,
      "end": 1209.08,
      "dur": 25.0
    },
    "revealAt": 1219.5,
    "answer": "sum Y = 108 -> a = 108 / 4 = 27.0",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1237.18,
        "text": "sum XY = 132 - 84 = 48; sum X² = 20"
      },
      {
        "t": 1242.16,
        "text": "b = 48 / 20 = 2.40"
      },
      {
        "t": 1246.56,
        "text": "Y5 (X=+5): 2.40×5 + 27 = 39 lakh"
      }
    ],
    "t0": 1163.86,
    "t1": 1268.28
  },
  {
    "kind": "cards",
    "heading": "Parabola & Percentage of Trend",
    "cards": [
      {
        "t": 1268.28,
        "label": "",
        "big": "Parabola",
        "tone": "teal",
        "sub": "Yc = a + bX + cX² (curved growth)",
        "sub2": "If sum X = sum X³ = 0: b = sum XY/sum X²",
        "sub2At": 1281.96
      },
      {
        "t": 1295.52,
        "label": "",
        "big": "% of Trend",
        "tone": "gold",
        "sub": "(Y / Yc) × 100 (250/200 = 125%)",
        "sub2": "Lookalike: base-year % has no trend line",
        "sub2At": 1323.15,
        "sub3": "Base 200 -> 250: +25%; RCR = (Y-Yc)/Yc×100",
        "sub3At": 1332.31
      }
    ],
    "t0": 1268.28,
    "t1": 1350.53
  },
  {
    "kind": "question",
    "heading": "Your Turn: % of Trend & Residual",
    "question": "Actual deposits Y = 225 crore",
    "question2": "Trend value Yc = 250 crore",
    "question2At": 1351.13,
    "question3": "Find % of Trend and Relative Cyclical Residual",
    "question3At": 1355.47,
    "hold": {
      "start": 1360.22,
      "end": 1372.22,
      "dur": 12.0
    },
    "revealAt": 1372.53,
    "answer": "% of Trend = (225 / 250) × 100 = 90%",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1373.87,
        "text": "Relative Cyclical Residual = -10%"
      },
      {
        "t": 1380.29,
        "text": "Both always differ by 100"
      },
      {
        "t": 1389.27,
        "text": "Outlier: far from trend (e.g. +40%)"
      }
    ],
    "t0": 1350.53,
    "t1": 1399.53
  },
  {
    "kind": "list",
    "heading": "Second-Degree Parabola: Normal Eqs",
    "items": [
      {
        "t": 1399.53,
        "text": "b = sum XY / sum X² (when sum X = sum X³ = 0)",
        "tone": "gold"
      },
      {
        "t": 1405.19,
        "text": "Eq 1: sum Y = n·a + c·sum X²",
        "tone": "teal"
      },
      {
        "t": 1410.15,
        "text": "Eq 2: sum X²Y = a·sum X² + c·sum X⁴",
        "tone": "coral"
      },
      {
        "t": 1421.41,
        "text": "5 years: Y = 10, 13, 18, 25, 34",
        "tone": "gold"
      }
    ],
    "t0": 1399.53,
    "t1": 1428.53
  }
];
