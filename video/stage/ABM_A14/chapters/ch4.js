window.ABM_A14_CHAPTERS = window.ABM_A14_CHAPTERS || {};
window.ABM_A14_CHAPTERS[4] = [
  {
    "t0": 1587.22,
    "kind": "cards",
    "heading": "Case Study · Vaigai Commercial Bank",
    "cards": [
      {
        "t": 1587.22,
        "label": "Tiruchirappalli",
        "big": "3,000 Loans",
        "sub": "5-question exam case study",
        "tone": "gold",
        "cues": [
          {
            "t": 1596.2,
            "text": "30 branches · σ = ₹30 L"
          }
        ]
      },
      {
        "t": 1609,
        "label": "Borrower Strata",
        "big": "3 Groups",
        "sub": "Sal 1,800 · SE 900 · Corp 300",
        "tone": "teal",
        "highlightAt": 1609,
        "cues": [
          {
            "t": 1618.5,
            "text": "Total 3,000 · σ = ₹30 L"
          },
          {
            "t": 1626.1,
            "text": "Planned sample: n = 100"
          }
        ]
      }
    ]
  },
  {
    "t0": 1629.16,
    "kind": "calcSum",
    "heading": "Case Study · Q1 Systematic Sampling",
    "given": {
      "t": 1629.16,
      "text": "Question 1:",
      "cues": [
        {
          "t": 1630,
          "text": "N = 3,000 · n = 100 · Random start = 9"
        }
      ]
    },
    "prompt": {
      "t": 1638,
      "text": "Find k and the 2nd file picked",
      "until": 1656.2
    },
    "steps": [
      {
        "t": 1656.2,
        "text": "k = 3,000 ÷ 100 = 30",
        "tone": "gold"
      },
      {
        "t": 1662.5,
        "text": "2nd file: 9 + 30 = File #39",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1645.901,
      "end": 1655.901,
      "dur": 10
    }
  },
  {
    "t0": 1668.88,
    "kind": "calcSum",
    "heading": "Case Study · Q2 Stratified Sample",
    "given": {
      "t": 1668.88,
      "text": "Question 2:",
      "cues": [
        {
          "t": 1669.8,
          "text": "Self-Employed = 900 of 3,000 · n = 100"
        }
      ]
    },
    "prompt": {
      "t": 1679,
      "text": "How many files from Self-Employed?",
      "until": 1695.88
    },
    "steps": [
      {
        "t": 1695.88,
        "text": "100 × 900 ÷ 3,000 = 30 files",
        "tone": "teal"
      },
      {
        "t": 1704.5,
        "text": "Salaried 60 + Self-Emp 30 + Corp 10 = 100",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1681.631,
      "end": 1695.631,
      "dur": 14
    }
  },
  {
    "t0": 1712.18,
    "kind": "question",
    "heading": "Case Study · Q3 Branch Selection",
    "question": "Question 3:",
    "revealAt": 1735,
    "answer": "Cluster Sampling",
    "answerTone": "teal",
    "hold": {
      "start": 1729.751,
      "end": 1734.751,
      "dur": 5
    },
    "question2": "Travel cost across 30 branches",
    "question2At": 1713.8,
    "question3": "Pick 5 branches → inspect EVERY loan inside",
    "question3At": 1721,
    "question4": "Which probability sampling design?",
    "question4At": 1727,
    "aCues": [
      {
        "t": 1739.5,
        "text": "Branches = heterogeneous whole clusters"
      }
    ]
  },
  {
    "t0": 1745.82,
    "kind": "calcSum",
    "heading": "Case Study · Q4 Standard Error",
    "given": {
      "t": 1745.82,
      "text": "Question 4:",
      "cues": [
        {
          "t": 1747.4,
          "text": "Infinite pop · σ = ₹30 L · n = 100"
        }
      ]
    },
    "prompt": {
      "t": 1753,
      "text": "What is the Standard Error of x̄?",
      "until": 1768.64
    },
    "steps": [
      {
        "t": 1768.64,
        "text": "100 [√] = 10",
        "text2": "30 ÷ 10 = ₹3 L",
        "text2At": 1772.1,
        "tone": "teal"
      },
      {
        "t": 1776.5,
        "text": "Check: 30² ÷ 100 = 9 → √9 = ₹3 L",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1758.401,
      "end": 1768.401,
      "dur": 10
    }
  },
  {
    "t0": 1786.02,
    "kind": "calcSum",
    "heading": "Case Study · Q5 Halving SE",
    "given": {
      "t": 1786.02,
      "text": "Question 5:",
      "cues": [
        {
          "t": 1787,
          "text": "Cut SE from ₹3 L down to ₹1.50 L"
        }
      ]
    },
    "prompt": {
      "t": 1795,
      "text": "How many loan files must they audit?",
      "until": 1807.28
    },
    "steps": [
      {
        "t": 1807.28,
        "text": "4× rule: 100 × 4 = 400 files",
        "tone": "teal"
      },
      {
        "t": 1814.5,
        "text": "Check: 30 ÷ √400 = 30 ÷ 20 = ₹1.50 L",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1796.981,
      "end": 1806.981,
      "dur": 10
    }
  },
  {
    "t0": 1822.36,
    "kind": "question",
    "heading": "Closing Check · Q1",
    "question": "Three short questions to close.",
    "question2": "Homogeneous groups + sample EVERY group?",
    "question2At": 1826.3,
    "revealAt": 1843.34,
    "answer": "Stratified Random Sampling",
    "answerTone": "teal",
    "hold": {
      "start": 1835.011,
      "end": 1843.011,
      "dur": 8
    },
    "aCues": [
      {
        "t": 1848.9,
        "text": "Cluster = mixed inside, pick whole boxes"
      }
    ]
  },
  {
    "t0": 1852.42,
    "kind": "question",
    "heading": "Closing Check · Q2",
    "question": "Mean & SD from a sample of 100 accounts:",
    "question2": "Parameters or Statistics?",
    "question2At": 1858.5,
    "revealAt": 1870.92,
    "answer": "Statistics (S with S · P with P)",
    "answerTone": "gold",
    "hold": {
      "start": 1862.771,
      "end": 1870.771,
      "dur": 8
    }
  },
  {
    "t0": 1876.5,
    "kind": "question",
    "heading": "Closing Check · Q3",
    "question": "Quadruple sample size (4n):",
    "question2": "Effect on SE and population SD?",
    "question2At": 1880,
    "revealAt": 1892.1,
    "answer": "SE halves (÷ √4 = ÷ 2)",
    "answerTone": "teal",
    "hold": {
      "start": 1883.751,
      "end": 1891.751,
      "dur": 8
    },
    "aCues": [
      {
        "t": 1898.8,
        "text": "Population SD stays unchanged"
      }
    ]
  },
  {
    "t0": 1905.4,
    "kind": "mindMap",
    "heading": "Class Mind Map · Sampling & SE",
    "center": "Sampling & SE",
    "branches": [
      {
        "t": 1905.4,
        "label": "Probability",
        "tone": "gold",
        "body": "SRS / Sys / Strat / Clus"
      },
      {
        "t": 1907.8,
        "label": "Non-Prob",
        "tone": "coral",
        "body": "Conv / Judg / Quota / Snow"
      },
      {
        "t": 1910.2,
        "label": "SE Formulas",
        "tone": "teal",
        "body": "σ÷√n · √(pq÷n)"
      },
      {
        "t": 1912.6,
        "label": "4× Rule",
        "tone": "gold",
        "body": "Cut SE ÷ m → n × m²"
      }
    ],
    "doneAt": 1914.5,
    "hubTitle": "Sampling & SE"
  },
  {
    "t0": 1915.92,
    "kind": "safeEnd",
    "title": "Homework for Next Class",
    "body": "n = 25 gives SE = ₹6 L",
    "tone": "gold",
    "cues": [
      {
        "t": 1920.5,
        "text": "What n cuts SE down to ₹2 L?"
      },
      {
        "t": 1926.4,
        "text": "Work on basic calculator · Check next class"
      }
    ]
  },
  {
    "t0": 1930.84,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 1934.8,
    "tone": "gold"
  }
];
