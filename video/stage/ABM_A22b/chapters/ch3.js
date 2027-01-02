window.ABM_A22b_CHAPTERS = window.ABM_A22b_CHAPTERS || {};
window.ABM_A22b_CHAPTERS[3] = [
  {
    "kind": "question",
    "heading": "Nagavali Q1: Standard Form & Z",
    "question": "4X1 + 2X2 <= 80 and 3X1 + 5X2 <= 90",
    "question2": "Write standard form (S1, S2) & Z coeffs",
    "question2At": 1049.93,
    "hold": {
      "start": 1052.464,
      "end": 1064.46,
      "dur": 12.0
    },
    "revealAt": 1065.92,
    "answer": "4X1 + 2X2 + S1 = 80",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1074.29,
        "text": "3X1 + 5X2 + S2 = 90"
      },
      {
        "t": 1075.59,
        "text": "S1, S2 coeff = 0 in Z (idle earns ₹ 0)"
      }
    ],
    "t0": 1042.43,
    "t1": 1081.89
  },
  {
    "kind": "question",
    "heading": "Nagavali Q2: Entering Variable",
    "question": "Z - C: X1 = -60, X2 = -44, S1 = 0, S2 = 0",
    "question2": "Which variable enters the basis?",
    "question2At": 1094.97,
    "hold": {
      "start": 1097.114,
      "end": 1105.11,
      "dur": 8.0
    },
    "revealAt": 1105.51,
    "answer": "X1 (crop loans): -60 is most negative",
    "answerTone": "gold",
    "t0": 1081.89,
    "t1": 1112.59
  },
  {
    "kind": "question",
    "heading": "Nagavali Q3: Ratios & Pivot",
    "question": "Col X1: S1 entry 4 (RHS 80); S2 entry 3 (90)",
    "question2": "Find ratios, departing row & pivot element",
    "question2At": 1124.79,
    "hold": {
      "start": 1130.164,
      "end": 1142.16,
      "dur": 12.0
    },
    "revealAt": 1142.45,
    "answer": "Row S1: 80 / 4 = 20",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1146.05,
        "text": "Row S2: 90 / 3 = 30"
      },
      {
        "t": 1149.79,
        "text": "20 < 30 -> S1 departs; pivot = 4"
      }
    ],
    "t0": 1112.59,
    "t1": 1156.59
  },
  {
    "kind": "question",
    "heading": "Nagavali Q4: After Iteration 1",
    "question": "Pivot 4 | RHS: 80, 90 | S2 col: 3 | ₹ 60,000",
    "question2": "Find new X1 RHS, new S2 RHS & profit Z",
    "question2At": 1166.59,
    "hold": {
      "start": 1175.084,
      "end": 1210.08,
      "dur": 35.0
    },
    "revealAt": 1210.25,
    "answer": "New X1 RHS: 80 / 4 = 20",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1216.37,
        "text": "New S2 RHS: 90 - 3(20) = 30"
      },
      {
        "t": 1224.89,
        "text": "Z = 60 x 20 = 1,200 = ₹ 12 lakh"
      },
      {
        "t": 1233.61,
        "text": "Can still improve further"
      }
    ],
    "t0": 1156.59,
    "t1": 1237.77
  },
  {
    "kind": "question",
    "heading": "Nagavali Q5: Shadow Prices",
    "question": "Z - C: X1 = 0, X2 = 0, S1 = +12, S2 = +4",
    "question2": "Optimal? Where should Srinivas add hours?",
    "question2At": 1250.11,
    "hold": {
      "start": 1256.964,
      "end": 1272.96,
      "dur": 16.0
    },
    "revealAt": 1273.25,
    "answer": "Optimal: all Z - C >= 0",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1278.31,
        "text": "S1: +₹ 12,000/h | S2: +₹ 4,000/h"
      },
      {
        "t": 1288.73,
        "text": "Add hours at field inspection (higher value)"
      }
    ],
    "t0": 1237.77,
    "t1": 1296.57
  },
  {
    "kind": "safeEnd",
    "title": "Quick Check for Next Class",
    "body": "Linear programming complete! Take home:",
    "cues": [
      {
        "t": 1302.37,
        "text": "Entering col: -2 (RHS 40), +5 (RHS 100)"
      },
      {
        "t": 1311.09,
        "text": "Which row leaves & what is the min ratio?"
      },
      {
        "t": 1316.87,
        "text": "Next class: Simulation (chance at counter)"
      }
    ],
    "tone": "gold",
    "t0": 1296.57,
    "t1": 1316.874
  },
  {
    "kind": "safeEnd",
    "isBrand": true,
    "t0": 1316.874,
    "sub2At": 1318.37,
    "tone": "gold",
    "t1": 1323.727
  }
];
