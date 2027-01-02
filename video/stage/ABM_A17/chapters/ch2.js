window.ABM_A17_CHAPTERS = window.ABM_A17_CHAPTERS || {};
window.ABM_A17_CHAPTERS[2] = [
  {
    "kind": "question",
    "heading": "Follow-Up: Only 25 Loans & Sample SD",
    "question": "n = 25 gold loans, only sample s = ₹ 15,000",
    "question2": "Can Dheeraj still use Z = 1.96?",
    "question2At": 733.58,
    "hold": {
      "start": 747.545,
      "end": 752.54,
      "dur": 5.0
    },
    "revealAt": 752.91,
    "answer": "No — n < 30 and σ unknown",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 753.51,
        "text": "Use t-distribution with df = 24"
      }
    ],
    "t0": 732.98,
    "t1": 766.77
  },
  {
    "kind": "question",
    "heading": "Your Turn: 95% CI Using t-Distribution",
    "question": "n = 25, x̄ = ₹ 40,000, s = ₹ 10,000",
    "question2": "Given t (df = 24) = 2.064",
    "question2At": 774.43,
    "question3": "What is the 95% Confidence Interval?",
    "question3At": 780.53,
    "hold": {
      "start": 782.835,
      "end": 800.84,
      "dur": 18.0
    },
    "revealAt": 801.24,
    "answer": "SE = 10 / √25 = 10 / 5 = ₹ 2,000",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 803.41,
        "text": "ME = 2 × 2.064 = ₹ 4,128"
      },
      {
        "t": 807.96,
        "text": "95% CI: ₹ 35,872 to ₹ 44,128"
      },
      {
        "t": 814.84,
        "text": "Using 1.96 would be narrower and wrong"
      }
    ],
    "t0": 766.77,
    "t1": 827.53
  },
  {
    "kind": "calcSum",
    "heading": "Proportion CI: Farooq's KYC Audit",
    "given": {
      "t": 827.53,
      "text": "40 of 200 lack KYC -> p = 0.20, q = 0.80"
    },
    "steps": [
      {
        "t": 857.82,
        "text": "p×q / n = 0.20 × 0.80 / 200 = 0.0008",
        "tone": "teal"
      },
      {
        "t": 874.12,
        "text": "SE = √0.0008 = 0.02828 (2.83%)",
        "tone": "teal"
      },
      {
        "t": 882.98,
        "text": "95% ME = 1.96 × 0.02828 = 5.54%",
        "tone": "teal"
      },
      {
        "t": 894.62,
        "text": "95% CI: 14.46% to 25.54%",
        "tone": "gold"
      }
    ],
    "t0": 827.53,
    "t1": 918.53
  },
  {
    "kind": "question",
    "heading": "Your Turn: 400 Debit Cards (95% CI)",
    "question": "n = 400 debit cards; 256 active digitally",
    "question2": "Find p, SE of proportion, and 95% CI",
    "question2At": 919.13,
    "hold": {
      "start": 932.225,
      "end": 957.23,
      "dur": 25.0
    },
    "revealAt": 957.46,
    "answer": "p = 256 / 400 = 0.64; q = 0.36",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 969.25,
        "text": "SE = √(0.64 × 0.36 / 400) = 0.024 (2.4%)"
      },
      {
        "t": 984.67,
        "text": "ME = 1.96 × 0.024 = 4.70%"
      },
      {
        "t": 985.27,
        "text": "95% CI: 59.30% to 68.70%"
      }
    ],
    "t0": 918.53,
    "t1": 1005.39
  },
  {
    "kind": "calcSum",
    "heading": "Past-Exam Twist: SE of Proportion vs Count",
    "given": {
      "t": 1005.39,
      "text": "n = 40 files, 15% defective (p = 0.15)"
    },
    "steps": [
      {
        "t": 1016.53,
        "text": "SE(p) = √(0.15 × 0.85 / 40) = 0.0565",
        "tone": "teal"
      },
      {
        "t": 1017.13,
        "text": "SE(count) = 40 × 0.0565 = 2.26 files",
        "tone": "gold"
      }
    ],
    "t0": 1005.39,
    "t1": 1048.93
  },
  {
    "kind": "calcSum",
    "heading": "Required Sample Size: Mean Formula",
    "given": {
      "t": 1048.93,
      "text": "95% CI, σ = ₹ 16 lakh, target ME ≤ ₹ 2.50 lakh"
    },
    "steps": [
      {
        "t": 1064.17,
        "text": "n = (Z × σ / ME)²",
        "tone": "teal"
      },
      {
        "t": 1073.97,
        "text": "(1.96 × 16 / 2.50)² = 12.544² = 157.35",
        "tone": "teal"
      },
      {
        "t": 1098.95,
        "text": "Always round UP -> 158 loans",
        "tone": "gold"
      }
    ],
    "t0": 1048.93,
    "t1": 1116.15
  },
  {
    "kind": "calcSum",
    "heading": "Required Sample Size: Proportion Formula",
    "given": {
      "t": 1116.15,
      "text": "95% CI, ME ≤ 4% (0.04), no prior p -> 0.50"
    },
    "steps": [
      {
        "t": 1132.6,
        "text": "Worst-case: p × q = 0.5 × 0.5 = 0.25",
        "tone": "teal"
      },
      {
        "t": 1153.06,
        "text": "(1.96 × 0.5 / 0.04)² = 24.5² = 600.25",
        "tone": "teal"
      },
      {
        "t": 1153.66,
        "text": "Round UP -> 601 accounts",
        "tone": "teal"
      },
      {
        "t": 1185.49,
        "text": "With p=0.20, ME=5%: 245.9 -> 246",
        "tone": "gold"
      }
    ],
    "t0": 1116.15,
    "t1": 1208.23
  },
  {
    "kind": "question",
    "heading": "Your Turn: Teller Wait Time Sample Size",
    "question": "Note for proportions: n×p ≥ 5 and n×q ≥ 5",
    "question2": "σ = 6 min, 95% CI, target ME ≤ 1.5 min",
    "question2At": 1226.56,
    "question3": "How many customers must Alka time?",
    "question3At": 1227.16,
    "hold": {
      "start": 1241.405,
      "end": 1256.4,
      "dur": 15.0
    },
    "revealAt": 1256.63,
    "answer": "1.96 × 6 / 1.5 = 7.84",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1257.23,
        "text": "7.84² = 61.47 -> round UP: 62 customers"
      }
    ],
    "t0": 1208.23,
    "t1": 1303.9
  },
  {
    "kind": "calcSum",
    "heading": "Reading a Confidence Interval Backwards",
    "given": {
      "t": 1303.9,
      "text": "95% CI: ₹ 28 lakh to ₹ 36 lakh"
    },
    "steps": [
      {
        "t": 1286.34,
        "text": "Point estimate = (Lower + Upper) / 2",
        "tone": "teal"
      },
      {
        "t": 1296.88,
        "text": "Margin of Error = (Upper − Lower) / 2",
        "tone": "teal"
      },
      {
        "t": 1303.9,
        "text": "Mean = (28 + 36) / 2 = ₹ 32 lakh",
        "tone": "teal"
      },
      {
        "t": 1324.96,
        "text": "ME = (36 − 28) / 2 = ₹ 4 lakh",
        "tone": "gold"
      }
    ],
    "t0": 1303.9,
    "t1": 1330.94
  },
  {
    "kind": "question",
    "heading": "Your Turn: Backwards Check (Digital Share)",
    "question": "95% CI for digital share: 54% to 66%",
    "question2": "Find sample proportion and Margin of Error",
    "question2At": 1331.54,
    "hold": {
      "start": 1345.589,
      "end": 1352.59,
      "dur": 7.0
    },
    "revealAt": 1352.88,
    "answer": "p = (54 + 66) / 2 = 60%",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1353.48,
        "text": "ME = (66 − 54) / 2 = 6%"
      }
    ],
    "t0": 1330.94,
    "t1": 1378.72
  },
  {
    "kind": "question",
    "heading": "Type I vs Type II Error",
    "question": "Type I (α): reject a true null (false alarm)",
    "question2": "Type II (β): fail to reject a false null",
    "question2At": 1391.86,
    "question3": "Branch is clean; audit calls it dirty",
    "question3At": 1406.08,
    "question4": "Type I error or Type II error?",
    "question4At": 1410.14,
    "hold": {
      "start": 1412.969,
      "end": 1417.97,
      "dur": 5.0
    },
    "revealAt": 1418.26,
    "answer": "Type I error (rejecting what is true)",
    "answerTone": "gold",
    "t0": 1378.72,
    "t1": 1426.2
  },
  {
    "kind": "question",
    "heading": "Two Means vs Three or More Means",
    "question": "2 groups -> t-test or Z-test",
    "question2": "3+ groups -> ANOVA (F = between / within)",
    "question2At": 1435.4,
    "question3": "Compare average wait time across 5 branches",
    "question3At": 1444.96,
    "question4": "t-test or ANOVA?",
    "question4At": 1450.62,
    "hold": {
      "start": 1452.259,
      "end": 1456.26,
      "dur": 4.0
    },
    "revealAt": 1456.52,
    "answer": "ANOVA (more than two averages)",
    "answerTone": "gold",
    "t0": 1426.2,
    "t1": 1467.88
  }
];
