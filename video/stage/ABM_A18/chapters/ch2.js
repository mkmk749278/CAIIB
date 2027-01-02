window.ABM_A18_CHAPTERS = window.ABM_A18_CHAPTERS || {};
window.ABM_A18_CHAPTERS[2] = [
  {
    "kind": "calcSum",
    "heading": "Shortcut 2: From Six Raw Column Totals",
    "given": {
      "t": 795.52,
      "text": "n=5, ΣX=20, ΣY=30, ΣX²=90, ΣY²=200, ΣXY=134"
    },
    "steps": [
      {
        "t": 827.34,
        "text": "Top: 5(134) − 20(30) = 670 − 600 = 70",
        "tone": "teal"
      },
      {
        "t": 834.7,
        "text": "Part 1: 5(90) − 20² = 450 − 400 = 50",
        "tone": "teal"
      },
      {
        "t": 842.7,
        "text": "Part 2: 5(200) − 30² = 1000 − 900 = 100",
        "tone": "teal"
      },
      {
        "t": 860.42,
        "text": "r = 70 / √5000 = 70 / 70.7107 = +0.9899",
        "tone": "gold"
      }
    ],
    "t0": 795.52,
    "t1": 884.3
  },
  {
    "kind": "list",
    "heading": "Spearman Rank Correlation (ρ)",
    "t0": 884.3,
    "t1": 916.6,
    "items": [
      {
        "t": 884.3,
        "text": "For ranks, or a curve that keeps rising",
        "tone": "gold"
      },
      {
        "t": 895,
        "text": "ρ also stays within −1 to +1",
        "tone": "teal"
      },
      {
        "t": 903,
        "text": "n = number of paired items",
        "tone": "gold"
      },
      {
        "t": 906,
        "text": "d = rank of X − rank of Y; Σd = 0",
        "tone": "coral"
      }
    ]
  },
  {
    "kind": "table",
    "heading": "Five Sub-Branches: Their Ranks",
    "t0": 916.6,
    "t1": 943.3,
    "head": [
      "Sub-branch",
      "A",
      "B",
      "C",
      "D",
      "E",
      "Total"
    ],
    "rows": [
      {
        "t": 919.5,
        "tone": "gold",
        "cells": [
          "Service",
          "1",
          "2",
          "3",
          "4",
          "5",
          ""
        ]
      },
      {
        "t": 921.5,
        "tone": "gold",
        "cells": [
          "Deposits",
          "1",
          "3",
          "2",
          "5",
          "4",
          ""
        ]
      },
      {
        "t": 925.5,
        "tone": "teal",
        "cells": [
          "d",
          "0",
          "−1",
          "+1",
          "−1",
          "+1",
          [
            934,
            "0"
          ]
        ]
      },
      {
        "t": 936.5,
        "tone": "coral",
        "cells": [
          "d²",
          "0",
          "1",
          "1",
          "1",
          "1",
          [
            942,
            "4"
          ]
        ]
      }
    ]
  },
  {
    "kind": "calcSum",
    "heading": "Spearman ρ: No Ties",
    "t0": 943.3,
    "t1": 975.72,
    "given": {
      "t": 943.3,
      "text": "n = 5, Σd² = 4"
    },
    "steps": [
      {
        "t": 945,
        "text": "6 × 4 = 24",
        "tone": "teal"
      },
      {
        "t": 955,
        "text": "n(n² − 1) = 5 × 24 = 120",
        "tone": "teal"
      },
      {
        "t": 958.5,
        "text": "24 / 120 = 0.20",
        "tone": "teal"
      },
      {
        "t": 962.5,
        "text": "ρ = 1 − 0.20 = +0.80",
        "tone": "gold"
      }
    ]
  },
  {
    "kind": "cards",
    "heading": "Spearman ρ: Tie-Adjustment Rules",
    "cards": [
      {
        "t": 975.72,
        "label": "",
        "big": "Average Rank",
        "tone": "gold",
        "sub": "Tied 2nd & 3rd → both get 2.5",
        "sub2": "Next item jumps to rank 4",
        "sub2At": 984.8
      },
      {
        "t": 985.58,
        "label": "",
        "big": "(m³ − m) / 12",
        "tone": "teal",
        "sub": "Add (m³ − m) / 12 to Σd² per tie",
        "sub2": "m = 2 → (8 − 2)/12 = +0.5",
        "sub2At": 1000.54,
        "sub3": "m = 3 → (27 − 3)/12 = +2.0",
        "sub3At": 1011.06
      }
    ],
    "t0": 975.72,
    "t1": 1025.3
  },
  {
    "kind": "table",
    "heading": "Second and Third Tie in Service",
    "t0": 1025.3,
    "t1": 1053.3,
    "head": [
      "Sub-branch",
      "A",
      "B",
      "C",
      "D",
      "E",
      "Total"
    ],
    "rows": [
      {
        "t": 1028.5,
        "tone": "gold",
        "cells": [
          "Service",
          "1",
          "2.5",
          "2.5",
          "4",
          "5",
          ""
        ]
      },
      {
        "t": 1032.5,
        "tone": "gold",
        "cells": [
          "Deposits",
          "1",
          "2",
          "3",
          "5",
          "4",
          ""
        ]
      },
      {
        "t": 1038.5,
        "tone": "teal",
        "cells": [
          "d",
          "0",
          "+0.5",
          "−0.5",
          "−1",
          "+1",
          ""
        ]
      },
      {
        "t": 1048.3,
        "tone": "coral",
        "cells": [
          "d²",
          "0",
          "0.25",
          "0.25",
          "1",
          "1",
          [
            1052,
            "2.5"
          ]
        ]
      }
    ]
  },
  {
    "kind": "calcSum",
    "heading": "Spearman ρ: One Tied Pair",
    "t0": 1053.3,
    "t1": 1073.98,
    "given": {
      "t": 1053.3,
      "text": "Σd² = 2.5; tied pair m = 2: add 0.5"
    },
    "steps": [
      {
        "t": 1058.5,
        "text": "2.5 + 0.5 = 3.0",
        "tone": "teal"
      },
      {
        "t": 1062,
        "text": "6 × 3 = 18",
        "tone": "teal"
      },
      {
        "t": 1064.6,
        "text": "18 / 120 = 0.15",
        "tone": "teal"
      },
      {
        "t": 1069,
        "text": "ρ = 1 − 0.15 = +0.85",
        "tone": "gold"
      }
    ]
  },
  {
    "kind": "question",
    "heading": "Your Turn: Spearman ρ with One Tie",
    "question": "5 loan officers; 1 tied pair in X (m = 2)",
    "question2": "X ranks: 1, 2.5, 2.5, 4, 5",
    "question2At": 1082.08,
    "question3": "Y ranks: 1, 4, 2, 5, 3",
    "question3At": 1088.02,
    "question4": "Compute Spearman ρ with the tie adjustment",
    "question4At": 1094.22,
    "hold": {
      "start": 1099.541,
      "end": 1124.54,
      "dur": 25.0
    },
    "revealAt": 1127.14,
    "answer": "d: 0, −1.5, +0.5, −1, +2",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1134.66,
        "text": "Σd² = 7.5"
      },
      {
        "t": 1140.08,
        "text": "Add 0.5 (m=2) → 8.0; 6 × 8 = 48"
      },
      {
        "t": 1154.24,
        "text": "ρ = 1 − (48 / 120) = 1 − 0.40 = +0.60"
      }
    ],
    "t0": 1073.98,
    "t1": 1172.3
  },
  {
    "kind": "cards",
    "heading": "Coefficient of Determination (r²)",
    "cards": [
      {
        "t": 1172.3,
        "label": "",
        "big": "Never Read r %",
        "tone": "coral",
        "sub": "Never read r = 0.80 as 80% explained",
        "sub2": "Square r → r² = share explained",
        "sub2At": 1182.28,
        "sub3": "0.80² = 0.64 → 64% explained, 36% not",
        "sub3At": 1196.24
      },
      {
        "t": 1206.76,
        "label": "",
        "big": "Always 0 to 1",
        "tone": "teal",
        "sub": "(−0.80)² is still +0.64 (never negative)",
        "sub2": "Lucknow: 0.9888² = 97.78% explained",
        "sub2At": 1220.58
      }
    ],
    "t0": 1172.3,
    "t1": 1253.44
  },
  {
    "kind": "cards",
    "heading": "Standard Error of r vs Probable Error",
    "cards": [
      {
        "t": 1253.44,
        "label": "",
        "big": "SE(r)",
        "tone": "teal",
        "sub": "SE(r) = √[(1 − r²) / (n − 2)]",
        "sub2": "df = n − 2 (for t-test: t = r / SE)",
        "sub2At": 1262.32,
        "sub3": "Whole fraction sits inside √",
        "sub3At": 1291.3
      },
      {
        "t": 1284.24,
        "label": "",
        "big": "Probable Error",
        "tone": "gold",
        "sub": "PE = 0.6745 × (1 − r²) / √n",
        "sub2": "Only n sits inside √",
        "sub2At": 1292.2,
        "sub3": "|r| > 6 × PE → significant",
        "sub3At": 1303.44
      }
    ],
    "t0": 1253.44,
    "t1": 1318.1
  },
  {
    "kind": "calcSum",
    "heading": "Side-by-Side: n = 52, r = 0.80 (SE & t)",
    "given": {
      "t": 1318.1,
      "text": "n = 52 branches, r = 0.80 → 1 − r² = 0.36"
    },
    "steps": [
      {
        "t": 1341.3,
        "text": "n − 2 = 50; 0.36 / 50 = 0.0072",
        "tone": "teal"
      },
      {
        "t": 1354.52,
        "text": "SE(r) = √0.0072 = 0.0849",
        "tone": "teal"
      },
      {
        "t": 1369.24,
        "text": "t = 0.80 / 0.0849 = 9.42",
        "tone": "teal"
      },
      {
        "t": 1380.82,
        "text": "9.42 >> 1.96 → correlation is real",
        "tone": "gold"
      }
    ],
    "t0": 1318.1,
    "t1": 1383.16
  },
  {
    "kind": "calcSum",
    "heading": "Side-by-Side: n = 52, r = 0.80 (PE)",
    "given": {
      "t": 1383.16,
      "text": "n = 52 (√52 = 7.2111), 1 − r² = 0.36"
    },
    "steps": [
      {
        "t": 1392.12,
        "text": "0.6745 × 0.36 = 0.2428",
        "tone": "teal"
      },
      {
        "t": 1398.8,
        "text": "PE = 0.2428 / 7.2111 = 0.0337",
        "tone": "teal"
      },
      {
        "t": 1406.8,
        "text": "6 × PE = 0.2020",
        "tone": "teal"
      },
      {
        "t": 1410.48,
        "text": "0.80 >> 0.2020 → highly significant",
        "tone": "gold"
      }
    ],
    "t0": 1383.16,
    "t1": 1431.76
  },
  {
    "kind": "question",
    "heading": "Your Turn: r² and SE(r)",
    "question": "n = 38 branches, Pearson r = −0.60",
    "question2": "Find r² and Standard Error SE(r)",
    "question2At": 1439.6,
    "hold": {
      "start": 1448.538,
      "end": 1468.54,
      "dur": 20.0
    },
    "revealAt": 1468.84,
    "answer": "r² = (−0.60)² = +0.36 (36% explained)",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1482.86,
        "text": "1 − r² = 0.64; n − 2 = 36"
      },
      {
        "t": 1495.08,
        "text": "SE(r) = √(0.64 / 36) = √0.0178 = 0.1333"
      }
    ],
    "t0": 1431.76,
    "t1": 1499.46
  },
  {
    "kind": "question",
    "heading": "Your Turn: Testing Significance (t-Value)",
    "question": "t = r / SE(r) tests if correlation is real",
    "question2": "n = 18 branches, r = 0.60",
    "question2At": 1512.7,
    "question3": "What is t?",
    "question3At": 1516.1,
    "hold": {
      "start": 1516.928,
      "end": 1534.93,
      "dur": 18.0
    },
    "revealAt": 1535.16,
    "answer": "1 − r² = 0.64; n − 2 = 16",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1539.04,
        "text": "SE = √(0.64 / 16) = √0.04 = 0.20"
      },
      {
        "t": 1543.74,
        "text": "t = 0.60 / 0.20 = 3.0"
      },
      {
        "t": 1556.88,
        "text": "3.0 > 2.12 (df=16) → real, not chance"
      },
      {
        "t": 1561.32,
        "text": "Rough 95% CI for r: r ± 1.96 × SE(r)"
      }
    ],
    "t0": 1499.46,
    "t1": 1583.12
  },
  {
    "kind": "question",
    "heading": "Wainganga Bank Case — Q1: U-Shaped Dots",
    "question": "Amravati: Rohini, Uday & Kiran (5 files)",
    "question2": "40 days: footfall vs errors = tight U-curve; r = +0.02",
    "question2At": 1595.48,
    "question3": "Uday says: no relationship at all",
    "question3At": 1615.38,
    "question4": "Is Uday right or wrong, and why?",
    "question4At": 1620.7,
    "hold": {
      "start": 1623.158,
      "end": 1630.16,
      "dur": 7.0
    },
    "revealAt": 1630.46,
    "answer": "Uday is wrong",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1631.7,
        "text": "Strong curved link; r checks straight lines"
      },
      {
        "t": 1649.96,
        "text": "Left & right halves cancel → plot dots first"
      }
    ],
    "t0": 1583.12,
    "t1": 1655.66
  }
];
