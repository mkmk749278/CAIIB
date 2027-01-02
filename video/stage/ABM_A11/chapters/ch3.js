window.ABM_A11_CHAPTERS = window.ABM_A11_CHAPTERS || {};
window.ABM_A11_CHAPTERS[3] = [
  {
    "kind": "question",
    "heading": "Branch Audit 2: Re-valuation Mode",
    "question": "n = 5 loan files, p = 0.50",
    "hold": {
      "start": 1523.076,
      "end": 1533.08,
      "dur": 10
    },
    "revealAt": 1533.36,
    "answer": "(5 + 1) × 0.50 = 3 (exact integer)",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1541.46,
        "text": "Bimodal: modes 2 and 3"
      }
    ],
    "t0": 1509.04,
    "t1": 1544.48,
    "question2": "Mode or modes?",
    "question2At": 1519.6
  },
  {
    "kind": "question",
    "heading": "Branch Audit 3: Fewer Than Two Jams",
    "question": "ATM jams: λ = 2/day, e⁻² = 0.1353",
    "question2": "Find P(strictly fewer than 2 jams)?",
    "question2At": 1556.92,
    "hold": {
      "start": 1559.576,
      "end": 1579.58,
      "dur": 20
    },
    "revealAt": 1579.88,
    "answer": "P(0) = 0.1353; P(1) = 0.1353 × 2 = 0.2706",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1593.66,
        "text": "P(< 2) = 0.1353 + 0.2706 = 0.4059"
      }
    ],
    "t0": 1544.48,
    "t1": 1597.22
  },
  {
    "kind": "question",
    "heading": "Branch Audit 4: Festival ATM Rate",
    "question": "Poisson mean λ = 4/day. Variance and SD?",
    "hold": {
      "start": 1608.386,
      "end": 1615.39,
      "dur": 7
    },
    "revealAt": 1615.62,
    "answer": "Variance = Mean = 4",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1621.92,
        "text": "SD = √4 = 2"
      }
    ],
    "t0": 1597.22,
    "t1": 1624.72
  },
  {
    "kind": "question",
    "heading": "Branch Audit 5: Skewness Shift",
    "question": "Poisson λ rises 4 → 6. Skewness up or down?",
    "hold": {
      "start": 1633.196,
      "end": 1640.2,
      "dur": 7
    },
    "revealAt": 1640.46,
    "answer": "Decreases: 1/√λ 0.50 → 0.4082",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1653.18,
        "text": "Curve grows more symmetrical"
      }
    ],
    "t0": 1624.72,
    "t1": 1658.08
  },
  {
    "kind": "question",
    "heading": "Exam Check 1: Variance vs Mean",
    "question": "Where is Var < Mean, and where is Var = Mean?",
    "hold": {
      "start": 1665.816,
      "end": 1673.82,
      "dur": 8
    },
    "revealAt": 1674.04,
    "answer": "Binomial: Variance < Mean",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1679.7,
        "text": "Poisson: Variance = Mean"
      }
    ],
    "t0": 1658.08,
    "t1": 1681.6
  },
  {
    "kind": "question",
    "heading": "Exam Check 2: The Letter e",
    "question": "What is e in Poisson, and its value?",
    "hold": {
      "start": 1689.516,
      "end": 1697.52,
      "dur": 8
    },
    "revealAt": 1697.72,
    "answer": "Mathematical constant ≈ 2.718 (not error term)",
    "answerTone": "gold",
    "t0": 1681.6,
    "t1": 1704.98
  },
  {
    "kind": "question",
    "heading": "Exam Check 3: Shifted Poisson Mean",
    "question": "Mean rises 100 → 120 calls a day",
    "hold": {
      "start": 1721.736,
      "end": 1731.74,
      "dur": 10
    },
    "revealAt": 1732,
    "answer": "Decreases: peak shifts right toward 120",
    "answerTone": "gold",
    "t0": 1704.98,
    "t1": 1740.14,
    "question2": "What happens to P(100)?",
    "question2At": 1717.0
  },
  {
    "kind": "question",
    "heading": "Exam Check 4: Scaling Time Window",
    "question": "2 errors/hr: multiply hourly P(1) by 3 for 3 hrs?",
    "hold": {
      "start": 1751.606,
      "end": 1756.61,
      "dur": 5
    },
    "revealAt": 1756.8,
    "answer": "No: scale λ to 6 first, then compute",
    "answerTone": "gold",
    "t0": 1740.14,
    "t1": 1764.82
  },
  {
    "kind": "question",
    "heading": "Exam Check 5: Binomial Skewness",
    "question": "Binomial skewness formula, and when is it zero?",
    "hold": {
      "start": 1771.256,
      "end": 1781.26,
      "dur": 10
    },
    "revealAt": 1781.48,
    "answer": "(q − p) ÷ √(npq); equals zero when p = 0.50",
    "answerTone": "gold",
    "t0": 1764.82,
    "t1": 1793.78
  },
  {
    "kind": "mindMap",
    "heading": "Four Things From Memory",
    "center": "Counts",
    "branches": [
      {
        "t": 1811.84,
        "label": "Binomial",
        "body": "Fixed n, independent, Var < Mean",
        "tone": "gold",
        "ask": "Conditions of Binomial?",
        "askAt": 1793.78
      },
      {
        "t": 1818.24,
        "label": "Mode",
        "body": "Drop decimal; bimodal if integer",
        "tone": "teal",
        "ask": "Binomial mode rule?",
        "askAt": 1795.72
      },
      {
        "t": 1823.74,
        "label": "Poisson",
        "body": "Mean = Var = λ; scale first",
        "tone": "coral",
        "ask": "Mean of Poisson?",
        "askAt": 1797.26
      },
      {
        "t": 1836.08,
        "label": "Bridge & Slips",
        "body": "λ = np; watch 4.5 & P(0)",
        "tone": "teal",
        "ask": "Bridge between the two?",
        "askAt": 1798.24
      }
    ],
    "doneAt": 1836.08,
    "hold": {
      "start": 1799.586,
      "end": 1811.59,
      "dur": 12
    },
    "t0": 1793.78,
    "t1": 1847.98,
    "hubTitle": "Counts"
  },
  {
    "kind": "safeEnd",
    "title": "Homework & Next Class",
    "body": "Homework: Poisson Variance = 16 → Mean and SD?",
    "cues": [
      {
        "t": 1859.86,
        "text": "Next class: Normal distribution and Z-table"
      },
      {
        "t": 1873.32,
        "text": "Fixed number of trials → Binomial"
      },
      {
        "t": 1876.16,
        "text": "Count without upper limit → Poisson"
      },
      {
        "t": 1878.98,
        "text": "Next time: a continuous curve"
      }
    ],
    "tone": "gold",
    "t0": 1847.98,
    "t1": 1878.976,
    "hold": {
      "start": 1856.526,
      "end": 1859.53,
      "dur": 3
    }
  },
  {
    "kind": "safeEnd",
    "isBrand": true,
    "t0": 1878.976,
    "sub2At": 1880.48,
    "tone": "gold",
    "t1": 1882.535
  }
];
