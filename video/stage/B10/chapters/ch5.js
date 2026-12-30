window.B10_CHAPTERS = window.B10_CHAPTERS || {};
window.B10_CHAPTERS[5] = [
  {
    "t0": 1634.083,
    "kind": "calcSum",
    "heading": "Exam Q1 · Term-Loan EL (No Options)",
    "given": {
      "t": 1634.33,
      "text": "Exam Q1 · Term-Loan EL (No Options) — Given data",
      "text2": "EAD = ₹80 cr · PD = 4% · Recovery = 75%",
      "text2At": 1638.45
    },
    "prompt": {
      "t": 1649.245,
      "until": 1662.365,
      "text": "Expected Loss (lakh) = ?"
    },
    "steps": [
      {
        "t": 1666.885,
        "text": "LGD = 100% − 75% = 25%",
        "tone": "teal"
      },
      {
        "t": 1662.365,
        "text": "80 × 4% × 25% = ₹0.80 cr = ₹80 lakh",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1650.185,
      "end": 1662.185,
      "dur": 12.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1675.205,
    "kind": "question",
    "heading": "Exam Q2 · Three Statements",
    "question": "Three brief statements:",
    "questionAt": 1675.205,
    "question2": "Which ones are right?",
    "question2At": 1690.505,
    "options": [
      {
        "t": 1677.405,
        "text": "1 · JP Morgan built CreditMetrics",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1681.285,
        "text": "2 · CreditMetrics ignores downgrades",
        "correct": false
      },
      {
        "t": 1685.925,
        "text": "3 · KMV: equity = call option",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 1704.125,
    "answer": "Statements 1 and 3 only",
    "answer2": "CreditMetrics = MTM (up/down/def)",
    "answer2At": 1707.205,
    "hold": {
      "start": 1691.645,
      "end": 1703.645,
      "dur": 12.0
    }
  },
  {
    "t0": 1713.485,
    "kind": "question",
    "heading": "Exam Q3 · Not a Credit-Risk Source",
    "question": "NOT a credit-risk source?",
    "questionAt": 1713.485,
    "options": [
      {
        "t": 1719.365,
        "text": "Direct loans",
        "correct": false
      },
      {
        "t": 1720.885,
        "text": "Crystallised BGs",
        "correct": false
      },
      {
        "t": 1722.225,
        "text": "Treasury default",
        "correct": false
      },
      {
        "t": 1726.685,
        "text": "Rate-hike bond drop",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 1736.685,
    "answer": "Rate-hike drop (Market risk)",
    "hold": {
      "start": 1727.795,
      "end": 1733.795,
      "dur": 6.0
    }
  },
  {
    "t0": 1741.525,
    "kind": "question",
    "heading": "Exam Q4 · Altman Z-Score Scope",
    "question": "How many ratios? Built for retail individuals?",
    "questionAt": 1741.78,
    "revealAt": 1753.265,
    "answer": "5 ratios · No (companies only)",
    "hold": {
      "start": 1748.025,
      "end": 1753.025,
      "dur": 5.0
    }
  },
  {
    "t0": 1760.585,
    "kind": "calcSum",
    "heading": "Exam Q5 · Cash-Credit EL (No Options)",
    "given": {
      "t": 1760.84,
      "text": "₹30 cr drawn + ₹20 cr undrawn (50% CCF) · PD 3% · LGD 50%"
    },
    "prompt": {
      "t": 1774.465,
      "until": 1790.685,
      "text": "Expected Loss (lakh) = ?"
    },
    "steps": [
      {
        "t": 1795.445,
        "text": "EAD = 30 + (20 × 50%) = ₹40 cr",
        "tone": "teal"
      },
      {
        "t": 1790.685,
        "text": "40 × 3% × 50% = ₹0.60 cr = ₹60 lakh",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1775.435,
      "end": 1790.435,
      "dur": 15.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1803.085,
    "kind": "question",
    "heading": "Exam Q6 · Spot the False Line",
    "question": "Spot the FALSE line:",
    "questionAt": 1803.085,
    "options": [
      {
        "t": 1806.185,
        "text": "Higher Z = safer",
        "correct": false
      },
      {
        "t": 1808.825,
        "text": "EBIT/TA = 3.3",
        "correct": false
      },
      {
        "t": 1812.445,
        "text": "Capital covers EL",
        "correct": true,
        "revealTone": "coral"
      },
      {
        "t": 1814.845,
        "text": "Pricing covers EL",
        "correct": false
      }
    ],
    "revealAt": 1831.365,
    "answer": "FALSE: Capital covers UL",
    "hold": {
      "start": 1818.935,
      "end": 1828.935,
      "dur": 10.0
    }
  },
  {
    "t0": 1838.005,
    "kind": "question",
    "heading": "Tie-Breaker · CCF Impact",
    "question": "A Credit Conversion Factor changes which one?",
    "questionAt": 1838.26,
    "options": [
      {
        "t": 1843.745,
        "text": "PD",
        "correct": false
      },
      {
        "t": 1844.685,
        "text": "LGD",
        "correct": false
      },
      {
        "t": 1845.645,
        "text": "EAD",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 1850.605,
    "answer": "EAD (undrawn -> exposure)",
    "hold": [
      {
        "start": 1846.435,
        "end": 1850.435,
        "dur": 4.0
      },
      {
        "start": 1854.265,
        "end": 1857.265,
        "dur": 3.0
      }
    ]
  }
];
