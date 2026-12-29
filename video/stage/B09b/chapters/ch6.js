window.B09B_CHAPTERS = window.B09B_CHAPTERS || {};
window.B09B_CHAPTERS[6] = [
  {
    "t0": 1644.61,
    "kind": "equation",
    "heading": "Practice Q1 · Given",
    "eq": "2,000 × ₹400 · σ = 1.5% · z = 2.33",
    "sub": "Find 16-day VaR (₹)",
    "tone": "gold"
  },
  {
    "t0": 1653.5,
    "kind": "calcSum",
    "heading": "Practice Q1 · 16-Day VaR",
    "given": {
      "t": 1653.5,
      "text": "2,000 shares × ₹400 · σ 1.5% · z = 2.33"
    },
    "prompt": {
      "t": 1659.0,
      "until": 1682.71,
      "text": "16-day VaR (₹) = ?"
    },
    "steps": [
      {
        "t": 1682.71,
        "text": "Value = ₹8 lakh · 1.5% = ₹12,000",
        "tone": "teal"
      },
      {
        "t": 1689.5,
        "text": "1d = ₹12,000 × 2.33 = ₹27,960",
        "tone": "teal"
      },
      {
        "t": 1694.5,
        "text": "16d = ₹27,960 × 4 = ₹1,11,840",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1664.528,
      "end": 1682.528,
      "dur": 18.0,
      "pauseSign": true
    },
    "foots": [
      {
        "t": 1660.8,
        "text": "Find 16-day VaR (₹)",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1701.25,
    "kind": "calcSum",
    "heading": "Practice Q2 · Printed z = 2",
    "given": {
      "t": 1701.25,
      "text": "₹20 cr · σ 1% · printed z = 2"
    },
    "prompt": {
      "t": 1711.0,
      "until": 1731.32,
      "text": "9-day VaR (₹ lakh) = ?"
    },
    "steps": [
      {
        "t": 1731.32,
        "text": "20 × 1% × 2 = ₹0.40 cr",
        "tone": "teal"
      },
      {
        "t": 1740.0,
        "text": "× √9 (3) = ₹1.20 cr = ₹120 lakh",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1716.148,
      "end": 1731.148,
      "dur": 15.0,
      "pauseSign": true
    },
    "foots": [
      {
        "t": 1712.7,
        "text": "State in ₹ lakh",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1749.11,
    "kind": "calcSum",
    "heading": "Practice Q3 · Paise Move",
    "given": {
      "t": 1749.11,
      "text": "Bond ₹102.50 · 1σ = 40p · z = 1.65"
    },
    "prompt": {
      "t": 1759.0,
      "until": 1774.42,
      "text": "1-day VaR (₹) = ?"
    },
    "steps": [
      {
        "t": 1774.42,
        "text": "40p = ₹0.40 (₹102.50 cancels!)",
        "tone": "teal"
      },
      {
        "t": 1781.0,
        "text": "₹0.40 × 1.65 = ₹0.66 (66p)",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1764.19,
      "end": 1774.19,
      "dur": 10.0
    }
  },
  {
    "t0": 1787.69,
    "kind": "question",
    "heading": "Practice Q4 · 3 Exceptions",
    "question": "3 exceptions in 250 days. Zone & multiplier?",
    "revealAt": 1803.95,
    "answer": "Green · +0 · Multiplier = 3",
    "hold": {
      "start": 1797.748,
      "end": 1803.748,
      "dur": 6.0
    },
    "foots": [
      {
        "t": 1794.6,
        "text": "Zone & multiplier?",
        "tone": "gold"
      },
      {
        "t": 1805.1,
        "text": "3 ∈ 0–4 → Green",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1811.51,
    "kind": "question",
    "heading": "Practice Q5 · True or False",
    "question": "Which statements are TRUE?",
    "options": [
      {
        "t": 1816.0,
        "text": "1. Basel: 99%, 10d, 1 yr",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1824.5,
        "text": "2. Back-test = 10-day VaR",
        "wrongMark": true
      },
      {
        "t": 1828.0,
        "text": "3. India: internal VaR cap.",
        "wrongMark": true
      }
    ],
    "revealAt": 1846.31,
    "answer": "Only 1 is TRUE",
    "hold": {
      "start": 1834.058,
      "end": 1846.058,
      "dur": 12.0,
      "pauseSign": true
    },
    "answer2": "Back-test = 1-day · No internal VaR",
    "answer2At": 1847.5,
    "foots": [
      {
        "t": 1825.0,
        "text": "Check statement 2",
        "tone": "coral"
      },
      {
        "t": 1832.6,
        "text": "Which are TRUE?",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1855.79,
    "kind": "question",
    "heading": "Practice Q6 · Random Paths",
    "question": "Method generating 1,000s of random paths?",
    "options": [
      {
        "t": 1861.0,
        "text": "Historical Sim",
        "correct": false
      },
      {
        "t": 1863.0,
        "text": "Correlation",
        "correct": false
      },
      {
        "t": 1865.0,
        "text": "Monte Carlo",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 1867.0,
        "text": "Sensitivity",
        "correct": false
      }
    ],
    "revealAt": 1876.31,
    "answer": "Monte Carlo Simulation",
    "hold": {
      "start": 1869.998,
      "end": 1875.998,
      "dur": 6.0
    },
    "answer2": "Correlation = Var-Covar",
    "answer2At": 1877.8
  },
  {
    "t0": 1883.39,
    "kind": "calcSum",
    "heading": "Practice Q7 · ρ = −1",
    "given": {
      "t": 1883.39,
      "text": "Desk A ₹6 cr · Desk B ₹8 cr · ρ = −1"
    },
    "prompt": {
      "t": 1891.0,
      "until": 1902.81,
      "text": "Combined VaR = ?"
    },
    "steps": [
      {
        "t": 1902.81,
        "text": "Opposite move: |8 − 6| = ₹2 crore",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1894.638,
      "end": 1902.638,
      "dur": 8.0
    },
    "foots": [
      {
        "t": 1891.7,
        "text": "Combined VaR (₹ cr)?",
        "tone": "gold"
      },
      {
        "t": 1903.2,
        "text": "8 − 6 = ₹2 crore",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1912.07,
    "kind": "question",
    "heading": "Before We Fill the Map",
    "question": "Which 4 ideas belong on tonight's map?",
    "hold": {
      "start": 1920.678,
      "end": 1926.678,
      "dur": 6.0
    },
    "foots": [
      {
        "t": 1916.5,
        "text": "Name 4 ideas first",
        "tone": "gold"
      },
      {
        "t": 1918.4,
        "text": "Before I fill the map",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1926.87,
    "kind": "mindMap",
    "heading": "Class Mind Map",
    "hubTitle": "VaR & Tests",
    "doneAt": 1958.05,
    "branches": [
      {
        "t": 1926.87,
        "label": "Concept",
        "body": "Cut-off · 3 methods",
        "tone": "gold"
      },
      {
        "t": 1936.0,
        "label": "1 Position",
        "body": "P × σ × z × √t",
        "tone": "teal"
      },
      {
        "t": 1943.5,
        "label": "2 Books",
        "body": "ρ < +1 saves risk",
        "tone": "gold"
      },
      {
        "t": 1950.5,
        "label": "Tests",
        "body": "G/Y/R + Stress",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 1944.2,
        "text": "ρ < +1 saves risk",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1958.05,
    "kind": "cards",
    "heading": "Picture to Remember",
    "cards": [
      {
        "t": 1958.05,
        "label": "4 VaR Sums",
        "big": "P × σ × z × √t",
        "sub": "Always basic calculator",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1963.5,
        "label": "Safety Pair",
        "big": "Back + Stress",
        "sub": "Past 1d + Extreme tails",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1968.83,
    "kind": "cards",
    "heading": "Practice Sum · Next Class",
    "cards": [
      {
        "t": 1968.83,
        "label": "₹50 cr Bonds",
        "big": "σ = 1% · 99%",
        "sub": "1-day & 4-day VaR?",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1976.4,
        "text": "1-day & 4-day VaR",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1980.45,
    "kind": "safeEnd",
    "title": "Next Class",
    "body": "Credit Desk · 3 Numbers of Default Risk",
    "tone": "teal"
  },
  {
    "t0": 1989.23,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 1995.0,
    "tone": "gold"
  }
];
