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
        "t": 647.62,
        "text": "Called Centred Moving Average (CMA)",
        "tone": "gold"
      }
    ],
    "t0": 626.72,
    "t1": 658.14
  },
  {
    "kind": "table",
    "heading": "Six Quarters of Cash Deposits",
    "t0": 658.14,
    "t1": 714.0,
    "head": [
      "Quarter",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6"
    ],
    "rows": [
      {
        "t": 664.5,
        "tone": "teal",
        "cells": [
          "Deposits",
          "40",
          "52",
          "60",
          "48",
          "44",
          "56"
        ]
      },
      {
        "t": 670.0,
        "tone": "gold",
        "cells": [
          "4-quarter MA",
          "",
          "",
          "",
          "",
          "",
          ""
        ]
      },
      {
        "t": 676.02,
        "tone": "teal",
        "cells": [
          "Q1 to Q4",
          "",
          [
            686.0,
            "200/4"
          ],
          [
            686.0,
            "= 50.0"
          ],
          "",
          "",
          ""
        ]
      },
      {
        "t": 688.54,
        "tone": "teal",
        "cells": [
          "Q2 to Q5",
          "",
          "",
          [
            698.5,
            "204/4"
          ],
          [
            698.5,
            "= 51.0"
          ],
          "",
          ""
        ]
      },
      {
        "t": 700.84,
        "tone": "teal",
        "cells": [
          "Q3 to Q6",
          "",
          "",
          "",
          [
            708.0,
            "208/4"
          ],
          [
            708.0,
            "= 52.0"
          ],
          ""
        ]
      }
    ]
  },
  {
    "kind": "calcSum",
    "heading": "Step 2: Centre Them in Pairs",
    "given": {
      "t": 714.0,
      "text": "MAs: 50.0 (Q2.5), 51.0 (Q3.5), 52.0 (Q4.5)"
    },
    "steps": [
      {
        "t": 719.0,
        "text": "50 + 51 = 101",
        "tone": "teal"
      },
      {
        "t": 724.0,
        "text": "101 / 2 = 50.50 → Quarter 3",
        "tone": "gold"
      },
      {
        "t": 733.3,
        "text": "51 + 52 = 103",
        "tone": "teal"
      },
      {
        "t": 737.5,
        "text": "103 / 2 = 51.50 → Quarter 4",
        "tone": "gold"
      }
    ],
    "t0": 714.0,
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
        "t": 834.4,
        "text": "Method of Least Squares",
        "tone": "gold"
      },
      {
        "t": 840.5,
        "text": "One straight line: Yc = a + bX",
        "tone": "teal"
      },
      {
        "t": 845.0,
        "text": "Squared gaps, Y to Yc, as small as possible",
        "tone": "coral"
      },
      {
        "t": 853.1,
        "text": "a = trend value where X = 0",
        "tone": "gold"
      },
      {
        "t": 858.0,
        "text": "b = slope per one-unit step in X",
        "tone": "teal"
      }
    ],
    "t0": 831.62,
    "t1": 864.0
  },
  {
    "kind": "list",
    "heading": "The Zero-Sum Shortcut",
    "items": [
      {
        "t": 868.0,
        "text": "Normally: two equations, slow work",
        "tone": "gold"
      },
      {
        "t": 876.5,
        "text": "Code the middle as zero: sum X = 0",
        "tone": "teal"
      },
      {
        "t": 884.5,
        "text": "a = sum Y / n",
        "tone": "coral"
      },
      {
        "t": 889.0,
        "text": "b = sum XY / sum X²",
        "tone": "coral"
      },
      {
        "t": 900.2,
        "text": "X = 1 to 5 adds to 15: shortcut fails",
        "tone": "gold"
      }
    ],
    "t0": 864.0,
    "t1": 912.16
  },
  {
    "kind": "table",
    "heading": "Code the Five Years",
    "t0": 912.16,
    "t1": 947.9,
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
        "t": 917.5,
        "tone": "teal",
        "cells": [
          "Deposits Y",
          [
            918.1,
            "210"
          ],
          [
            919.5,
            "235"
          ],
          [
            920.8,
            "250"
          ],
          [
            922.0,
            "275"
          ],
          [
            924.0,
            "305"
          ]
        ]
      },
      {
        "t": 929.3,
        "tone": "gold",
        "cells": [
          "X",
          [
            933.5,
            "−2"
          ],
          [
            934.5,
            "−1"
          ],
          [
            930.5,
            "0"
          ],
          [
            936.0,
            "+1"
          ],
          [
            937.0,
            "+2"
          ]
        ]
      },
      {
        "t": 940.22,
        "tone": "coral",
        "cells": [
          "X²",
          [
            944.0,
            "4"
          ],
          [
            944.0,
            "1"
          ],
          [
            944.0,
            "0"
          ],
          [
            944.0,
            "1"
          ],
          [
            944.0,
            "4"
          ]
        ]
      },
      {
        "t": 940.3,
        "tone": "teal",
        "cells": [
          "Sums",
          "",
          "",
          "",
          "X: 0",
          [
            945.5,
            "X²: 10"
          ]
        ]
      }
    ]
  },
  {
    "kind": "calcSum",
    "heading": "Intercept a",
    "given": {
      "t": 947.9,
      "text": "n = 5; sum X = 0; sum X² = 10"
    },
    "steps": [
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
    "t0": 947.9,
    "t1": 969.0
  },
  {
    "kind": "table",
    "heading": "X Times Y, Year by Year",
    "t0": 969.0,
    "t1": 996.9,
    "head": [
      "",
      "Y1",
      "Y2",
      "Y3",
      "Y4",
      "Y5"
    ],
    "rows": [
      {
        "t": 969.1,
        "tone": "teal",
        "cells": [
          "Y",
          "210",
          "235",
          "250",
          "275",
          "305"
        ]
      },
      {
        "t": 969.2,
        "tone": "teal",
        "cells": [
          "X",
          "−2",
          "−1",
          "0",
          "+1",
          "+2"
        ]
      },
      {
        "t": 970.0,
        "tone": "gold",
        "cells": [
          "XY",
          [
            973.5,
            "−420"
          ],
          [
            977.5,
            "−235"
          ],
          [
            980.5,
            "0"
          ],
          [
            983.5,
            "+275"
          ],
          [
            987.5,
            "+610"
          ]
        ]
      },
      {
        "t": 988.74,
        "tone": "coral",
        "cells": [
          "Positives",
          "",
          "",
          "",
          "",
          [
            993.5,
            "885"
          ]
        ]
      }
    ]
  },
  {
    "kind": "calcSum",
    "heading": "Slope b and the Year 7 Forecast",
    "given": {
      "t": 996.9,
      "text": "a = 255; sum X² = 10; positives 885"
    },
    "steps": [
      {
        "t": 997.46,
        "text": "sum XY = 885 − 420 − 235 = +230",
        "tone": "teal"
      },
      {
        "t": 1008.9,
        "text": "b = 230 / 10 = 23 crore a year",
        "tone": "teal"
      },
      {
        "t": 1018.0,
        "text": "Year 7 is X = +4",
        "tone": "teal"
      },
      {
        "t": 1028.0,
        "text": "23 × 4 = 92; 92 + 255 = ₹347 crore",
        "tone": "gold"
      }
    ],
    "t0": 996.9,
    "t1": 1035.0
  },
  {
    "kind": "list",
    "heading": "What If the Years Are Even?",
    "items": [
      {
        "t": 1035.2,
        "text": "4 or 6 years: no single middle year",
        "tone": "gold"
      },
      {
        "t": 1040.0,
        "text": "Past papers like this one",
        "tone": "teal"
      }
    ],
    "t0": 1035.0,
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
        "t": 1071.0,
        "text": "Next year = 2 units of X",
        "tone": "teal"
      },
      {
        "t": 1075.5,
        "text": "So Year 5 is X = +5, not +4",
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
        "tone": "gold"
      }
    ],
    "t0": 1086.04,
    "t1": 1117.5
  },
  {
    "kind": "table",
    "heading": "Fee Income: X Times Y",
    "t0": 1117.5,
    "t1": 1138.5,
    "head": [
      "Year",
      "1",
      "2",
      "3",
      "4"
    ],
    "rows": [
      {
        "t": 1117.5,
        "tone": "teal",
        "cells": [
          "Y",
          "10",
          "14",
          "16",
          "20"
        ]
      },
      {
        "t": 1117.5,
        "tone": "teal",
        "cells": [
          "X",
          "−3",
          "−1",
          "+1",
          "+3"
        ]
      },
      {
        "t": 1118.5,
        "tone": "gold",
        "cells": [
          "XY",
          [
            1121.7,
            "−30"
          ],
          [
            1124.8,
            "−14"
          ],
          [
            1127.9,
            "+16"
          ],
          [
            1130.9,
            "+60"
          ]
        ]
      },
      {
        "t": 1132.0,
        "tone": "coral",
        "cells": [
          "Sum XY",
          "",
          [
            1133.5,
            "76"
          ],
          [
            1135.0,
            "− 44"
          ],
          [
            1137.5,
            "= 32"
          ]
        ]
      }
    ]
  },
  {
    "kind": "calcSum",
    "heading": "Slope and the Year 5 Forecast",
    "given": {
      "t": 1138.5,
      "text": "a = 15; sum XY = 32; sum X² = 20"
    },
    "steps": [
      {
        "t": 1140.6,
        "text": "b = 32 / 20 = 1.60 per half-year",
        "tone": "teal"
      },
      {
        "t": 1145.0,
        "text": "That is 3.20 crore a full year",
        "tone": "teal"
      },
      {
        "t": 1155.3,
        "text": "Year 5 is X = +5",
        "tone": "teal"
      },
      {
        "t": 1159.0,
        "text": "1.60 × 5 = 8; 8 + 15 = ₹23 crore",
        "tone": "gold"
      }
    ],
    "t0": 1138.5,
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
    "answer": "sum Y = 108 → a = 108 / 4 = 27.0",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1226.0,
        "text": "XY: −60, −24, +30, +102"
      },
      {
        "t": 1237.18,
        "text": "sum XY = 132 - 84 = 48; sum X² = 20"
      },
      {
        "t": 1244.2,
        "text": "b = 48 / 20 = 2.40"
      },
      {
        "t": 1254.0,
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
        "sub2": "sum X = sum X³ = 0",
        "sub2At": 1285.5,
        "sub3": "Then b = sum XY / sum X²",
        "sub3At": 1290.5
      },
      {
        "t": 1295.52,
        "label": "",
        "big": "% of Trend",
        "tone": "gold",
        "sub": "(Y / Yc) × 100",
        "sub2": "250 / 200 = 125%: 25% above trend",
        "sub2At": 1311.5
      }
    ],
    "t0": 1268.28,
    "t1": 1317.5
  },
  {
    "kind": "cards",
    "heading": "Two Lookalikes",
    "cards": [
      {
        "t": 1317.5,
        "label": "",
        "big": "Base-Year %",
        "tone": "teal",
        "sub": "No trend line in it",
        "sub2": "Sales: base 200, now 250",
        "sub2At": 1327.0,
        "sub3": "50 / 200 × 100 = 25% rise",
        "sub3At": 1333.5
      },
      {
        "t": 1339.5,
        "label": "",
        "big": "Cyclical Residual",
        "tone": "gold",
        "sub": "Close cousin of % of trend",
        "sub2": "(Y − Yc) / Yc × 100",
        "sub2At": 1344.0
      }
    ],
    "t0": 1317.5,
    "t1": 1350.53
  },
  {
    "kind": "question",
    "heading": "Your Turn: % of Trend & Residual",
    "question": "Actual deposits Y = 225 crore",
    "question2": "Trend value Yc = 250 crore",
    "question2At": 1354.13,
    "question3": "Find % of Trend and Relative Cyclical Residual",
    "question3At": 1357.0,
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
