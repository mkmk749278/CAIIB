window.ABM_A03_CHAPTERS = window.ABM_A03_CHAPTERS || {};
window.ABM_A03_CHAPTERS[6] = [
  {
    "t0": 1717.49,
    "kind": "cards",
    "heading": "Branch Case Study · Sabarmati Bank, Surat",
    "cards": [
      {
        "t": 1717.49,
        "label": "Branch Team",
        "big": "Hemant · Sarita · Zafar",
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
    "heading": "Case Q1 · Mixed-Unit Payroll Sheet",
    "question": "60 clerks @ ₹45,000 + 20 officers @ ₹1.05 lakh. Find combined monthly mean (in ₹ thousand).",
    "subPrompt": {
      "t": 1747.0,
      "text": "Convert units first — stop video if needed"
    },
    "hold": {
      "start": 1753.221,
      "end": 1768.221,
      "dur": 15.0
    },
    "foots": [
      {
        "t": 1734.58,
        "text": "60 clerks @ ₹45k  ·  20 officers @ ₹105k",
        "tone": "teal"
      },
      {
        "t": 1751.66,
        "text": "Find combined mean monthly salary",
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 1768.53,
    "kind": "calcSum",
    "heading": "Case A1 · ₹60,000 (₹60k)",
    "given": {
      "t": 1768.53,
      "text": "Convert ₹1.05 lakh → ₹105 thousand first"
    },
    "steps": [
      {
        "t": 1775.0,
        "text": "60 × 45 = 2,700   ·   20 × 105 = 2,100",
        "tone": "neutral"
      },
      {
        "t": 1782.0,
        "text": "(2,700 + 2,100) ÷ 80 = 4,800 ÷ 80 = ₹60k",
        "tone": "gold"
      },
      {
        "t": 1789.0,
        "text": "Not ₹75k: 60 clerks outweigh 20 officers 3 to 1",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1797.77,
    "kind": "question",
    "heading": "Case Q2 · Equal Headcounts",
    "question": "40 clerks @ ₹45k and 40 officers @ ₹105k. Does plain unweighted average work now, and what is it?",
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
        "text": "40 clerks at ₹45,000",
        "tone": "teal"
      },
      {
        "t": 1803.5,
        "text": "40 officers at ₹1,05,000",
        "tone": "gold"
      },
      {
        "t": 1807.5,
        "text": "Equal counts → plain average works?",
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 1822.33,
    "kind": "cards",
    "heading": "Case A2 · Yes, ₹75,000",
    "cards": [
      {
        "t": 1822.33,
        "label": "Equal Sizes (40 = 40)",
        "big": "(45 + 105) ÷ 2 = ₹75k",
        "sub": "Unweighted average works ONLY when n₁ = n₂",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1826.34,
        "text": "Equal headcounts → simple mean works",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1836.19,
    "kind": "question",
    "heading": "Case Q3 · Two Keying Errors at Once",
    "question": "10 corporate loans average ₹80L. Two errors spotted.",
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
        "text": "Drop wrong entries, add true entries",
        "tone": "teal"
      }
    ],
    "question2At": 1844.5,
    "question2": "10 loans avg ₹80L. ₹64L→₹44L & ₹90L→₹100L. Corrected mean?"
  },
  {
    "t0": 1871.31,
    "kind": "calcSum",
    "heading": "Case A3 · ₹81 Lakh",
    "given": {
      "t": 1871.31,
      "text": "Wrong total: 10 × 80 = 800"
    },
    "steps": [
      {
        "t": 1878.0,
        "text": "800 − 44 = 756   →   756 + 64 = 820",
        "tone": "neutral"
      },
      {
        "t": 1886.0,
        "text": "820 − 100 = 720   →   720 + 90 = 810",
        "tone": "teal"
      },
      {
        "t": 1893.0,
        "text": "810 ÷ 10 = ₹81 Lakh",
        "tone": "gold"
      },
      {
        "t": 1898.0,
        "text": "Watch out: flipping signs gives wrong ₹79L",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 1873.32,
        "text": "Wrong total: 10 × 80 = ₹800 lakh",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1903.65,
    "kind": "question",
    "heading": "Case Q4 · Target 6-Month Deposit Average",
    "question": "5 months averaged ₹12 Cr. What must Month 6 bring for a ₹14 Cr 6-month mean?",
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
        "text": "First 5 months: average ₹12 crore",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1934.27,
    "kind": "calcSum",
    "heading": "Case A4 · ₹24 Crore",
    "given": {
      "t": 1934.27,
      "text": "Target: 6 × 14   ·   Actual: 5 × 12"
    },
    "steps": [
      {
        "t": 1936.5,
        "text": "6 × 14 = ₹84 Cr target",
        "tone": "neutral"
      },
      {
        "t": 1941.5,
        "text": "5 × 12 = ₹60 Cr actual",
        "tone": "teal"
      },
      {
        "t": 1946.0,
        "text": "84 − 60 = ₹24 Crore",
        "tone": "gold"
      },
      {
        "t": 1951.0,
        "text": "Trap: ₹16 Cr ignores 5 earlier months",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1958.73,
    "kind": "question",
    "heading": "Case Q5 · Balance-Beam Ratio",
    "question": "Think of the see-saw balance around the combined mean.",
    "subPrompt": {
      "t": 1978.0,
      "text": "Compare distances from ₹20L"
    },
    "hold": {
      "start": 1983.061,
      "end": 1998.061,
      "dur": 15.0
    },
    "foots": [
      {
        "t": 1968.3,
        "text": "Home ₹50L · Vehicle ₹10L · Combined ₹20L",
        "tone": "teal"
      }
    ],
    "question2At": 1969.0,
    "question2": "Home ₹50L, vehicle ₹10L, combined ₹20L. Ratio Home : Vehicle?"
  },
  {
    "t0": 1998.21,
    "kind": "calcSum",
    "heading": "Case A5 · Ratio 1 : 3 (Home : Vehicle)",
    "given": {
      "t": 1998.21,
      "text": "Mean ₹20L · Home ₹50L (+30) · Vehicle ₹10L (−10)"
    },
    "steps": [
      {
        "t": 2004.0,
        "text": "Home sits +30 above 20; Vehicle sits −10 below 20",
        "tone": "neutral"
      },
      {
        "t": 2012.0,
        "text": "Inverse ratio: 10 : 30 = 1 : 3 (Not 3 : 1!)",
        "tone": "gold"
      },
      {
        "t": 2020.0,
        "text": "Check: (1×50 + 3×10) ÷ 4 = 80 ÷ 4 = ₹20L",
        "tone": "teal"
      }
    ]
  }
];
