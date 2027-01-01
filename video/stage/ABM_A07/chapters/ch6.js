window.ABM_A07_CHAPTERS = window.ABM_A07_CHAPTERS || {};
window.ABM_A07_CHAPTERS[6] = [
  {
    "t0": 1650.94,
    "kind": "cards",
    "heading": "Case Study · Vedavati Bank, Kadapa",
    "cards": [
      {
        "t": 1650.94,
        "label": "Kadapa Branch",
        "big": "5 Questions",
        "sub": "Quarterly risk review",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1658.5,
        "label": "Review Team",
        "big": "4 Officers",
        "sub": "Meenakshi, Arvind & Jyoti",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1666.22,
    "kind": "question",
    "heading": "Kadapa Q1 · North vs South Wing CV",
    "question": "North: x̄=₹50L, σ=₹9L  |  South: x̄=₹75L, σ=₹12L",
    "subPrompt": {
      "t": 1677.5,
      "text": "Compute both CVs & pick the steadier wing"
    },
    "hold": {
      "start": 1689.453,
      "dur": 30.0,
      "end": 1719.453,
      "pauseSign": true
    },
    "foots": [
      {
        "t": 1682.25,
        "text": "Find both CVs; pick steadier",
        "tone": "gold"
      },
      {
        "t": 1687.55,
        "text": "Pause and solve on calculator",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1719.64,
    "kind": "cards",
    "heading": "Kadapa Q1 Answer · CV Comparison",
    "cards": [
      {
        "t": 1719.64,
        "label": "North Wing",
        "big": "CV = 18%",
        "sub": "9 ÷ 50 × 100",
        "tone": "coral"
      },
      {
        "t": 1728.5,
        "label": "South Wing",
        "big": "CV = 16%",
        "sub": "Steadier (16% < 18%)",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1738.5,
        "label": "Exam Trap",
        "big": "Ignore Raw SD",
        "sub": "₹9L < ₹12L misleads",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 1740.7,
        "text": "Avoid raw SD trap: use CV",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1748.24,
    "kind": "question",
    "heading": "Kadapa Q2 · Variance to SD",
    "question": "Full census bond yields: Pop. Variance σ² = 54.76",
    "subPrompt": {
      "t": 1756.0,
      "text": "Find Population Standard Deviation (σ)"
    },
    "hold": {
      "start": 1762.333,
      "dur": 10.0,
      "end": 1772.333,
      "pauseSign": true
    },
    "foots": [
      {
        "t": 1758.6,
        "text": "Find pop SD on calculator",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1772.62,
    "kind": "calcSum",
    "heading": "Kadapa Q2 Answer · Pop SD",
    "given": {
      "t": 1772.62,
      "text": "Pop. Variance σ² = 54.76"
    },
    "steps": [
      {
        "t": 1776.5,
        "text": "Tap √ once: σ = √54.76 = 7.40",
        "tone": "gold"
      },
      {
        "t": 1784.0,
        "text": "Check: 7.4 × 7.4 = 54.76",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 1784.5,
        "text": "Check: 7.4 × 7.4 = 54.76",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1790.4,
    "kind": "question",
    "heading": "Kadapa Q3 · Teller Queue SD",
    "question": "4-day queue counts: 10, 14, 18, 22 customers",
    "subPrompt": {
      "t": 1799.0,
      "text": "Find Pop SD (σ) & Sample SD (s)"
    },
    "hold": {
      "start": 1807.533,
      "dur": 35.0,
      "end": 1842.533,
      "pauseSign": true
    },
    "foots": [
      {
        "t": 1800.45,
        "text": "Find both pop SD and sample SD",
        "tone": "gold"
      },
      {
        "t": 1805.35,
        "text": "Pause and solve on calculator",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1842.74,
    "kind": "calcSum",
    "heading": "Kadapa Q3 Answer · Teller Queue SD",
    "given": {
      "t": 1842.74,
      "text": "Data: 10, 14, 18, 22 (n = 4)"
    },
    "steps": [
      {
        "t": 1845.5,
        "text": "Sum = 64 → Mean x̄ = 16",
        "tone": "teal"
      },
      {
        "t": 1852.0,
        "text": "Gaps: ±6, ±2 → Σd² = 36+4+4+36 = 80",
        "tone": "teal"
      },
      {
        "t": 1860.5,
        "text": "Pop σ = √(80 ÷ 4) = √20 = 4.47",
        "tone": "gold"
      },
      {
        "t": 1867.5,
        "text": "Sample s = √(80 ÷ 3) = √26.67 = 5.16",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1853.15,
        "text": "Squares: 36, 4, 0, 4, 36",
        "tone": "teal"
      },
      {
        "t": 1857.2,
        "text": "Sum of squares = 80",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1874.7,
    "kind": "cards",
    "heading": "Kadapa Q4 · Budget Revision",
    "cards": [
      {
        "t": 1874.7,
        "label": "Current South Wing",
        "big": "SD=₹12L, Var=144",
        "sub": "Monthly recoveries",
        "tone": "teal"
      },
      {
        "t": 1881.5,
        "label": "Next Year Plan",
        "big": "(X + 5) × 2",
        "sub": "Add ₹5L, then double",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1887.0,
    "kind": "question",
    "heading": "Kadapa Q4 · Budget Scaling",
    "question": "Formula: Y = 2X + 10 (Old SD = ₹12L, Var = 144)",
    "subPrompt": {
      "t": 1894.5,
      "text": "Find New Standard Deviation & New Variance"
    },
    "hold": {
      "start": 1901.423,
      "dur": 15.0,
      "end": 1916.423,
      "pauseSign": true
    },
    "foots": [
      {
        "t": 1898.3,
        "text": "Find new SD and new variance",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1916.72,
    "kind": "calcSum",
    "heading": "Kadapa Q4 Answer · Y = 2X + 10",
    "given": {
      "t": 1916.72,
      "text": "Old SD = ₹12L, Old Var = 144 · Y = 2X + 10"
    },
    "steps": [
      {
        "t": 1918.5,
        "text": "Drop +10 (constant shift ignored)",
        "tone": "coral"
      },
      {
        "t": 1924.0,
        "text": "New SD = 2 × 12 = ₹24 lakh",
        "tone": "gold"
      },
      {
        "t": 1931.5,
        "text": "New Var = 2² × 144 = 4 × 144 = 576",
        "tone": "gold"
      },
      {
        "t": 1939.0,
        "text": "Check: 24 × 24 = 576",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 1939.9,
        "text": "Check: 24 × 24 = 576",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1944.4,
    "kind": "question",
    "heading": "Kadapa Q5 · Find SD from Mean & CV",
    "question": "Fee income: Mean = ₹60 lakh, CV = 12.5%",
    "subPrompt": {
      "t": 1954.0,
      "text": "Find Standard Deviation in ₹ lakh"
    },
    "hold": {
      "start": 1961.863,
      "dur": 22.0,
      "end": 1983.863,
      "pauseSign": true
    },
    "foots": [
      {
        "t": 1955.8,
        "text": "Mean given; solve for SD",
        "tone": "teal"
      },
      {
        "t": 1959.25,
        "text": "Find SD in ₹ lakh",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1984.08,
    "kind": "calcSum",
    "heading": "Kadapa Q5 Answer · SD from CV",
    "given": {
      "t": 1984.08,
      "text": "SD = (CV × Mean) ÷ 100"
    },
    "steps": [
      {
        "t": 1990.5,
        "text": "12.5 × 60 = 750 → ÷ 100 = ₹7.50 lakh",
        "tone": "gold"
      },
      {
        "t": 2000.5,
        "text": "Check: (7.5 ÷ 60) × 100 = 12.5%",
        "tone": "teal"
      }
    ]
  }
];
