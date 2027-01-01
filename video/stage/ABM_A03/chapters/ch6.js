window.ABM_A03_CHAPTERS = window.ABM_A03_CHAPTERS || {};
window.ABM_A03_CHAPTERS[6] = [
  {
    "t0": 1717.49,
    "kind": "cards",
    "heading": "Branch Case Study \u00b7 Sabarmati Bank, Surat",
    "cards": [
      {
        "t": 1717.49,
        "label": "Branch Team",
        "big": "Hemant \u00b7 Sarita \u00b7 Zafar",
        "sub": "Quarterly review desk",
        "tone": "gold"
      },
      {
        "t": 1726.0,
        "label": "Your Task",
        "big": "5 Figures",
        "sub": "Payroll, loans, deposits",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1733.37,
    "kind": "question",
    "heading": "Case Q1 \u00b7 Mixed-Unit Payroll Sheet",
    "question": "60 clerks @ \u20b945,000 + 20 officers @ \u20b91.05 lakh. Find combined monthly mean (in \u20b9 thousand).",
    "subPrompt": {
      "t": 1747.0,
      "text": "Convert units first \u2014 stop video if needed"
    },
    "hold": {
      "start": 1753.221,
      "end": 1768.221,
      "dur": 15.0
    },
    "foots": [
      {
        "t": 1734.58,
        "text": "Follow the board",
        "tone": "teal"
      },
      {
        "t": 1751.66,
        "text": "Pause if needed",
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 1768.53,
    "kind": "calcSum",
    "heading": "Case A1 \u00b7 \u20b960,000 (\u20b960k)",
    "given": {
      "t": 1768.53,
      "text": "Convert \u20b91.05 lakh \u2192 \u20b9105 thousand first"
    },
    "steps": [
      {
        "t": 1775.0,
        "text": "60 \u00d7 45 = 2,700   \u00b7   20 \u00d7 105 = 2,100",
        "tone": "neutral"
      },
      {
        "t": 1782.0,
        "text": "(2,700 + 2,100) \u00f7 80 = 4,800 \u00f7 80 = \u20b960k",
        "tone": "gold"
      },
      {
        "t": 1789.0,
        "text": "Not \u20b975k: 60 clerks outweigh 20 officers 3 to 1",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1797.77,
    "kind": "question",
    "heading": "Case Q2 \u00b7 Equal Headcounts",
    "question": "40 clerks @ \u20b945k and 40 officers @ \u20b9105k. Does plain unweighted average work now, and what is it?",
    "subPrompt": {
      "t": 1810.0,
      "text": "Check headcount symmetry"
    },
    "hold": {
      "start": 1815.101,
      "end": 1822.101,
      "dur": 7.0
    },
    "foots": [
      {
        "t": 1799.08,
        "text": "Follow the board",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1822.33,
    "kind": "cards",
    "heading": "Case A2 \u00b7 Yes, \u20b975,000",
    "cards": [
      {
        "t": 1822.33,
        "label": "Equal Sizes (40 = 40)",
        "big": "(45 + 105) \u00f7 2 = \u20b975k",
        "sub": "Unweighted average works ONLY when n\u2081 = n\u2082",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1826.34,
        "text": "Follow the board",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1836.19,
    "kind": "question",
    "heading": "Case Q3 \u00b7 Two Keying Errors at Once",
    "question": "10 corporate loans average \u20b980L. Two errors spotted.",
    "subPrompt": {
      "t": 1851.0,
      "text": "Drop wrong, add right"
    },
    "hold": {
      "start": 1856.311,
      "end": 1871.311,
      "dur": 15.0
    },
    "foots": [
      {
        "t": 1851.72,
        "text": "Solve step by step",
        "tone": "teal"
      }
    ],
    "question2At": 1844.5,
    "question2": "10 loans avg \u20b980L. \u20b964L\u2192\u20b944L & \u20b990L\u2192\u20b9100L. Corrected mean?"
  },
  {
    "t0": 1871.31,
    "kind": "calcSum",
    "heading": "Case A3 \u00b7 \u20b981 Lakh",
    "given": {
      "t": 1871.31,
      "text": "Wrong total: 10 \u00d7 80 = 800"
    },
    "steps": [
      {
        "t": 1878.0,
        "text": "800 \u2212 44 = 756   \u2192   756 + 64 = 820",
        "tone": "neutral"
      },
      {
        "t": 1886.0,
        "text": "820 \u2212 100 = 720   \u2192   720 + 90 = 810",
        "tone": "teal"
      },
      {
        "t": 1893.0,
        "text": "810 \u00f7 10 = \u20b981 Lakh",
        "tone": "gold"
      },
      {
        "t": 1898.0,
        "text": "Watch out: flipping signs gives wrong \u20b979L",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 1873.32,
        "text": "Compute the total",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1903.65,
    "kind": "question",
    "heading": "Case Q4 \u00b7 Target 6-Month Deposit Average",
    "question": "5 months averaged \u20b912 Cr. What must Month 6 bring for a \u20b914 Cr 6-month mean?",
    "subPrompt": {
      "t": 1915.0,
      "text": "Compare 6-month and 5-month totals"
    },
    "hold": {
      "start": 1919.268,
      "end": 1934.268,
      "dur": 15.0
    },
    "foots": [
      {
        "t": 1905.12,
        "text": "Follow the board",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1934.27,
    "kind": "calcSum",
    "heading": "Case A4 \u00b7 \u20b924 Crore",
    "given": {
      "t": 1934.27,
      "text": "Target: 6 \u00d7 14   \u00b7   Actual: 5 \u00d7 12"
    },
    "steps": [
      {
        "t": 1936.5,
        "text": "6 \u00d7 14 = \u20b984 Cr target",
        "tone": "neutral"
      },
      {
        "t": 1941.5,
        "text": "5 \u00d7 12 = \u20b960 Cr actual",
        "tone": "teal"
      },
      {
        "t": 1946.0,
        "text": "84 \u2212 60 = \u20b924 Crore",
        "tone": "gold"
      },
      {
        "t": 1951.0,
        "text": "Trap: \u20b916 Cr ignores 5 earlier months",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1958.73,
    "kind": "question",
    "heading": "Case Q5 \u00b7 Balance-Beam Ratio",
    "question": "Think of the see-saw balance around the combined mean.",
    "subPrompt": {
      "t": 1978.0,
      "text": "Compare distances from \u20b920L"
    },
    "hold": {
      "start": 1983.061,
      "end": 1998.061,
      "dur": 15.0
    },
    "foots": [
      {
        "t": 1968.3,
        "text": "Follow the board",
        "tone": "teal"
      }
    ],
    "question2At": 1969.0,
    "question2": "Home \u20b950L, vehicle \u20b910L, combined \u20b920L. Ratio Home : Vehicle?"
  },
  {
    "t0": 1998.21,
    "kind": "calcSum",
    "heading": "Case A5 \u00b7 Ratio 1 : 3 (Home : Vehicle)",
    "given": {
      "t": 1998.21,
      "text": "Combined mean = \u20b920L  |  Home = \u20b950L (+30)  |  Vehicle = \u20b910L (\u221210)"
    },
    "steps": [
      {
        "t": 2004.0,
        "text": "Home sits +30 above 20; Vehicle sits \u221210 below 20",
        "tone": "neutral"
      },
      {
        "t": 2012.0,
        "text": "Inverse ratio: 10 : 30 = 1 : 3 (Not 3 : 1!)",
        "tone": "gold"
      },
      {
        "t": 2020.0,
        "text": "Check: (1\u00d750 + 3\u00d710) \u00f7 4 = 80 \u00f7 4 = \u20b920L",
        "tone": "teal"
      }
    ]
  }
];
