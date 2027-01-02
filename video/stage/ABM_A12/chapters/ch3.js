window.ABM_A12_CHAPTERS = window.ABM_A12_CHAPTERS || {};
window.ABM_A12_CHAPTERS[3] = [
  {
    "kind": "question",
    "heading": "Case Q1: ATM Stockout Above ₹ 15 Lakh",
    "question": "Mean = ₹ 12 lakh, SD = ₹ 2.5 lakh; cash loaded = ₹ 15 lakh",
    "question2": "Table z = 1.20 -> 0.3849. Chance withdrawals > ₹ 15 lakh?",
    "question2At": 1300.52,
    "hold": {
      "start": 1315.068,
      "end": 1330.07,
      "dur": 15
    },
    "revealAt": 1330.3,
    "answer": "z = (15 − 12) ÷ 2.5 = +1.20",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1337.5,
        "text": "0.5000 − 0.3849 = 0.1151 (11.51%)"
      },
      {
        "t": 1348.82,
        "text": "Trap: 38.49% is ₹ 12–15 lakh, not stockout"
      }
    ],
    "t0": 1295.2,
    "t1": 1362.74
  },
  {
    "kind": "question",
    "heading": "Case Q2: Days Between ₹ 10 and ₹ 12 Lakh",
    "question": "200 days: withdrawals between ₹ 10 lakh and ₹ 12 lakh mean?",
    "question2": "Mean = ₹ 12 lakh, SD = ₹ 2.5 lakh; table z = 0.80 -> 0.2881",
    "question2At": 1371.68,
    "hold": {
      "start": 1379.938,
      "end": 1394.94,
      "dur": 15
    },
    "revealAt": 1395.12,
    "answer": "z = (10 − 12) ÷ 2.5 = −0.80",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1402.4,
        "text": "Window IS centre-to-z slice = 0.2881"
      },
      {
        "t": 1416.12,
        "text": "200 × 0.2881 = 57.62 (~58 days)"
      },
      {
        "t": 1425,
        "text": "Trap: 42 days is < ₹ 10 lakh (tail)"
      }
    ],
    "t0": 1362.74,
    "t1": 1438.72
  },
  {
    "kind": "question",
    "heading": "Case Q3: Share Between ₹ 14 and ₹ 15 Lakh",
    "question": "Share of days with withdrawals between ₹ 14 and ₹ 15 lakh?",
    "question2": "Mean ₹ 12 lakh, SD ₹ 2.5 lakh; 0.80->0.2881, 1.20->0.3849",
    "question2At": 1445,
    "hold": {
      "start": 1458.678,
      "end": 1473.68,
      "dur": 15
    },
    "revealAt": 1473.94,
    "answer": "₹ 14 lakh -> z = +0.80 (0.2881)",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1484.84,
        "text": "₹ 15 lakh -> z = +1.20 (0.3849)"
      },
      {
        "t": 1492.04,
        "text": "Same side -> 0.3849 − 0.2881 = 9.68%"
      },
      {
        "t": 1505.64,
        "text": "Trap: never add when on same side"
      }
    ],
    "t0": 1438.72,
    "t1": 1516.58
  },
  {
    "kind": "question",
    "heading": "Case Q4: Cash Load for ≤ 5% Stockout",
    "question": "Keep ATM stockout risk at or below 5% (upper tail)",
    "question2": "Mean = ₹ 12 lakh, SD = ₹ 2.5 lakh, z = 1.645. Load how much?",
    "question2At": 1524.44,
    "hold": {
      "start": 1534.658,
      "end": 1549.66,
      "dur": 15
    },
    "revealAt": 1549.83,
    "answer": "1.645 × 2.5 = 4.1125",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1556.32,
        "text": "4.1125 + 12 = ₹ 16.1125 lakh (₹ 16,11,250)"
      },
      {
        "t": 1565.18,
        "text": "Trap: z = 1.96 leaves 2.5% upper tail"
      }
    ],
    "t0": 1516.58,
    "t1": 1579.82
  },
  {
    "kind": "question",
    "heading": "Case Q5: Exact ₹ 14.00 Lakh Probability",
    "question": "Exact probability withdrawals = ₹ 14.00 lakh to last paisa?",
    "question2": "What is the exact probability?",
    "question2At": 1591.34,
    "hold": {
      "start": 1592.788,
      "end": 1597.79,
      "dur": 5
    },
    "revealAt": 1598.12,
    "answer": "Zero (0)",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1598.68,
        "text": "Continuous curve: single point has 0 width"
      },
      {
        "t": 1609.82,
        "text": "0.2881 is interval ₹ 12–14 lakh, not a dot"
      }
    ],
    "t0": 1579.82,
    "t1": 1624.06
  },
  {
    "kind": "question",
    "heading": "Quick Q1: Standard Normal Parameters",
    "question": "Six quick past-paper questions",
    "question2": "Standard normal distribution: exact mean and exact SD?",
    "question2At": 1628.46,
    "hold": {
      "start": 1635.378,
      "end": 1640.38,
      "dur": 5
    },
    "revealAt": 1640.72,
    "answer": "Mean = 0 and Standard Deviation = 1",
    "answerTone": "gold",
    "t0": 1624.06,
    "t1": 1643.62
  },
  {
    "kind": "question",
    "heading": "Quick Q2: Exact 95% and 99% z-Pairs",
    "question": "Which z-pairs capture exact middle 95% and exact middle 99%?",
    "hold": {
      "start": 1652.078,
      "end": 1659.08,
      "dur": 7
    },
    "revealAt": 1659.08,
    "answer": "95%: ±1.96 | 99%: ±2.58",
    "answerTone": "gold",
    "t0": 1643.62,
    "t1": 1666.86
  },
  {
    "kind": "question",
    "heading": "Quick Q3: Sample Mean z-Value",
    "question": "Population mean = 50, sample mean = 53, standard error = 2",
    "question2": "What is the z-value?",
    "question2At": 1676.72,
    "hold": {
      "start": 1680.838,
      "end": 1687.84,
      "dur": 7
    },
    "revealAt": 1688.12,
    "answer": "(53 − 50) ÷ 2 = 3 ÷ 2 = +1.50",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1693.82,
        "text": "Bridges straight to confidence intervals"
      }
    ],
    "t0": 1666.86,
    "t1": 1699.18
  },
  {
    "kind": "question",
    "heading": "Quick Q4: Binomial to Normal",
    "question": "Clearing cell: n = 400 cheques, local-cheque p = 0.5",
    "question2": "Normal approximation: find mean and standard deviation",
    "question2At": 1710,
    "hold": {
      "start": 1719.298,
      "end": 1741.3,
      "dur": 22
    },
    "revealAt": 1741.62,
    "answer": "Mean = n × p = 400 × 0.5 = 200",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1746.68,
        "text": "Variance = n × p × (1 − p) = 100; SD = 10"
      }
    ],
    "t0": 1699.18,
    "t1": 1759.18
  },
  {
    "kind": "question",
    "heading": "Quick Q5: Negative z Probability",
    "question": "If z = −2, can the probability below that mark be negative?",
    "hold": {
      "start": 1767.668,
      "end": 1772.67,
      "dur": 5
    },
    "revealAt": 1773,
    "answer": "Never — probability always stays 0 to 1",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1777.08,
        "text": "z = −2 means 2 SD left of the mean"
      }
    ],
    "t0": 1759.18,
    "t1": 1782.2
  },
  {
    "kind": "question",
    "heading": "Quick Q6: Mean = Median = Mode",
    "question": "Why do mean, median, and mode coincide on a normal curve?",
    "hold": {
      "start": 1788.558,
      "end": 1793.56,
      "dur": 5
    },
    "revealAt": 1793.71,
    "answer": "Perfectly symmetric around one central peak",
    "answerTone": "gold",
    "t0": 1782.2,
    "t1": 1803.5
  },
  {
    "kind": "mindMap",
    "heading": "Four Ideas That Carried Today",
    "center": "Normal Curve",
    "branches": [
      {
        "t": 1819.1,
        "label": "Bell & 3 Bands",
        "body": "68%, 95%, 99.7%; exact 95% = ±1.96",
        "tone": "gold",
        "ask": "What are the 3 bands & exact 95%?",
        "askAt": 1803.5
      },
      {
        "t": 1823.82,
        "label": "Forward z-Score",
        "body": "z = (x − μ) ÷ σ (hit = first)",
        "tone": "teal",
        "ask": "How do you standardise any x?",
        "askAt": 1805.5
      },
      {
        "t": 1826.34,
        "label": "Sketch & Table",
        "body": "Tail: 0.5 − area | add across | sub same",
        "tone": "coral",
        "ask": "How do you read centre-to-z?",
        "askAt": 1805.5
      },
      {
        "t": 1829.5,
        "label": "Reverse Cut-Off",
        "body": "Multiply z × σ first, then add μ",
        "tone": "teal",
        "ask": "How do you walk back from % to x?",
        "askAt": 1805.5
      }
    ],
    "doneAt": 1829.5,
    "hold": {
      "start": 1806.848,
      "end": 1818.85,
      "dur": 12
    },
    "t0": 1803.5,
    "t1": 1833.9,
    "hubTitle": "Normal Curve"
  }
];
