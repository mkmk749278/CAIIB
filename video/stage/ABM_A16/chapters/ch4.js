window.ABM_A16_CHAPTERS = window.ABM_A16_CHAPTERS || {};
window.ABM_A16_CHAPTERS[4] = [
  {
    "t0": 1251.38,
    "kind": "question",
    "heading": "Case Q3 · Non-Compliance Rate",
    "question": "36 of 200 files lacked updated insurance",
    "question2At": 1259.5,
    "question2": "Find unbiased p̂ (decimal & %)",
    "revealAt": 1276.82,
    "answer": "p̂ = 36 ÷ 200 = 0.18 (18%)",
    "answerTone": "teal",
    "hold": {
      "start": 1266.592,
      "end": 1276.592,
      "dur": 10
    },
    "aCues": [
      {
        "t": 1284.1,
        "text": "Reverse check: 200 × 0.18 = 36"
      }
    ]
  },
  {
    "t0": 1289.34,
    "kind": "question",
    "heading": "Case Q4 · Two Formulas (μ = ₹50k)",
    "question": "Case Q4 · Deposit average (μ = ₹50k)",
    "question2At": 1290.5,
    "question2": "Two formulas tested for deposit mean",
    "question3At": 1296.7,
    "question3": "Rule 1: ₹50k avg even at small n",
    "question4At": 1300.9,
    "question4": "Rule 2: ₹52k small n, closes in on ₹50k",
    "revealAt": 1320.98,
    "answer": "Rule 1: Unbiased (exact at any n)",
    "answerTone": "gold",
    "hold": {
      "start": 1310.762,
      "end": 1320.762,
      "dur": 10
    },
    "question5At": 1307.6,
    "question5": "Which is unbiased? What is Rule 2?",
    "aCues": [
      {
        "t": 1326,
        "text": "Rule 2: Biased yet Consistent"
      },
      {
        "t": 1333.1,
        "text": "One quality can exist without the other"
      }
    ]
  },
  {
    "t0": 1336.64,
    "kind": "question",
    "heading": "Case Q5 · Point vs Auditor's Ask",
    "question": "Case Q5 · Branch note vs auditor",
    "question2At": 1338.4,
    "question2": "Note: 'Average loan is ₹22 lakh'",
    "question3At": 1344.2,
    "question3": "Auditor: 'How sure? How far off?'",
    "revealAt": 1360.16,
    "answer": "Given: Point estimate (no error signal)",
    "answerTone": "teal",
    "hold": {
      "start": 1352.942,
      "end": 1359.942,
      "dur": 7
    },
    "question4At": 1348.5,
    "question4": "What was given vs what is wanted?",
    "aCues": [
      {
        "t": 1365,
        "text": "Wanted: Interval estimate (range + confidence)"
      }
    ]
  },
  {
    "t0": 1369.44,
    "kind": "question",
    "heading": "Recall 1 · Estimator vs Estimate",
    "question": "Four short recall questions",
    "question2At": 1373.3,
    "question2": "Answer each in your head during the pause",
    "question3At": 1376.6,
    "question3": "Formula x̄ vs value ₹29 lakh — which is which?",
    "revealAt": 1394.08,
    "answer": "x̄ = Estimator (recipe) · ₹29 L = Estimate (dish)",
    "answerTone": "gold",
    "hold": {
      "start": 1385.676,
      "end": 1393.676,
      "dur": 8
    }
  },
  {
    "t0": 1402.86,
    "kind": "question",
    "heading": "Recall 2 · Large-Sample Property",
    "question": "Slightly biased at small n; bias & variance → 0 as n → ∞",
    "question2At": 1415.1,
    "question2": "Which property does it satisfy?",
    "revealAt": 1425.24,
    "answer": "Consistency (closes in as n grows large)",
    "answerTone": "teal",
    "hold": {
      "start": 1416.866,
      "end": 1424.866,
      "dur": 8
    }
  },
  {
    "t0": 1431.1,
    "kind": "question",
    "heading": "Recall 3 · Dividing by n vs n − 1",
    "question": "Dividing Σ(x − x̄)² by n instead of n − 1",
    "question2At": 1439.5,
    "question2": "Too large or too small?",
    "revealAt": 1452.36,
    "answer": "Too small (understates variance; divide by n − 1)",
    "answerTone": "coral",
    "hold": {
      "start": 1444.136,
      "end": 1452.136,
      "dur": 8
    }
  },
  {
    "t0": 1463.6,
    "kind": "question",
    "heading": "Recall 4 · Weakness of Point Estimate",
    "question": "One glaring weakness of a lone point estimate?",
    "revealAt": 1478.68,
    "answer": "Single number with no margin of error or precision",
    "answerTone": "gold",
    "hold": {
      "start": 1470.426,
      "end": 1478.426,
      "dur": 8
    }
  },
  {
    "t0": 1491,
    "kind": "mindMap",
    "heading": "Mind Map · Point Estimation",
    "hubTitle": "Point Estimation",
    "center": "Point Estimation",
    "doneAt": 1496.5,
    "branches": [
      {
        "t": 1491.2,
        "label": "Estimator vs Estimate",
        "body": "Recipe (x̄) vs Dish (₹29 L)",
        "tone": "gold"
      },
      {
        "t": 1492.4,
        "label": "4 Qualities",
        "body": "Unbiased · Efficient · Consistent · Sufficient",
        "tone": "teal"
      },
      {
        "t": 1493.8,
        "label": "Variance",
        "body": "s² = Σ(x−x̄)² ÷ (n − 1)",
        "tone": "coral"
      },
      {
        "t": 1495.2,
        "label": "Proportion",
        "body": "p̂ = x ÷ n (unbiased)",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1498.06,
    "kind": "safeEnd",
    "title": "Homework · Next Class",
    "body": "SME loan mean ₹45 L (n = 64, σ = ₹16 L)",
    "tone": "gold"
  },
  {
    "t0": 1505.5,
    "kind": "safeEnd",
    "title": "Homework · Next Class",
    "body": "Sample n = 64 loans · Population σ = ₹16 L",
    "tone": "gold"
  },
  {
    "t0": 1512.7,
    "kind": "safeEnd",
    "title": "Homework · Next Class",
    "body": "Why is ₹45 L alone risky without ± margin of error?",
    "tone": "gold"
  },
  {
    "t0": 1521.2,
    "kind": "safeEnd",
    "title": "Homework · Next Class",
    "body": "Think through Standard Error before next class",
    "tone": "gold"
  },
  {
    "t0": 1526.44,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 1530.7,
    "tone": "gold"
  }
];
