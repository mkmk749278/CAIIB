window.ABM_A08_CHAPTERS = window.ABM_A08_CHAPTERS || {};
window.ABM_A08_CHAPTERS[6] = [
  {
    "t0": 1722.098,
    "kind": "question",
    "heading": "Quick Check 1 · Which Statement Is Right?",
    "question": "Which statement is correct?",
    "options": [
      {
        "k": "1",
        "text": "Tilt = kurtosis",
        "t": 1730.738
      },
      {
        "k": "2",
        "text": "Kurtosis = only flatness",
        "t": 1734.278
      },
      {
        "k": "3",
        "text": "Skew = peakedness",
        "t": 1741.1
      }
    ],
    "hold": {
      "start": 1743.018,
      "end": 1758.018,
      "dur": 15
    },
    "correct": "NONE",
    "revealAt": 1758.398,
    "answer": "None of them",
    "answer2": "1 & 3 swap terms · 2 omits peak",
    "answer2At": 1759.2
  },
  {
    "t0": 1760,
    "kind": "trap",
    "heading": "Check 1 · Definition-Swap Trap",
    "myth": {
      "t": 1760.2,
      "label": "SWAPPED",
      "body": "Tilt = Kurtosis"
    },
    "subBeats": [
      {
        "t": 1773,
        "text": "Always watch for the definition-swap trap"
      }
    ],
    "truth": {
      "t": 1765,
      "label": "TRUE",
      "body": "Skew = Tilt · Kurtosis = Peak"
    }
  },
  {
    "t0": 1775.538,
    "kind": "question",
    "heading": "Quick Check 2 · Positive Skew Order",
    "question": "Positive skew: averages, high to low?",
    "options": [
      {
        "k": "A",
        "text": "Mean > Median > Mode",
        "t": 1776.818,
        "correct": true
      },
      {
        "k": "B",
        "text": "Mode > Median > Mean",
        "t": 1782.678,
        "correct": false
      }
    ],
    "hold": {
      "start": 1783.468,
      "end": 1788.468,
      "dur": 5
    },
    "correct": "A",
    "subBeats": [
      {
        "t": 1789.15,
        "text": "Mean first, mode last"
      }
    ],
    "revealAt": 1788.818,
    "answer": "Tail lifts mean",
    "answer2": "Tail lifts mean",
    "answer2At": 1793.78
  },
  {
    "t0": 1798.738,
    "kind": "question",
    "heading": "Quick Check 3 · Kurtosis Formula",
    "question": "Karl Pearson's β₂ formula in central moments?",
    "options": [
      {
        "k": "1",
        "text": "Fourth and second central moments",
        "t": 1802.858
      },
      {
        "k": "2",
        "text": "β₂ = ?",
        "t": 1804.998
      }
    ],
    "hold": {
      "start": 1805.868,
      "end": 1810.868,
      "dur": 5
    },
    "correct": "1",
    "subBeats": [
      {
        "t": 1811.55,
        "text": "β₂ = μ₄ ÷ μ₂² = μ₄ ÷ σ⁴"
      }
    ],
    "revealAt": 1811.158,
    "answer": "β₂ = μ₄ ÷ μ₂² = μ₄ ÷ σ⁴",
    "answer2": "Never leave μ₂ unsquared in the denominator",
    "answer2At": 1815.78
  },
  {
    "t0": 1820.398,
    "kind": "question",
    "heading": "Quick Check 4 · Normal Curve Benchmarks",
    "question": "Normal mesokurtic curve: β₂ and excess kurtosis γ₂?",
    "options": [
      {
        "k": "1",
        "text": "β₂ = ?",
        "t": 1825.118
      },
      {
        "k": "2",
        "text": "Excess kurtosis γ₂ = ?",
        "t": 1827.218
      }
    ],
    "hold": {
      "start": 1828.518,
      "end": 1833.518,
      "dur": 5
    },
    "correct": "1",
    "subBeats": [
      {
        "t": 1834.05,
        "text": "Normal curve: β₂ = 3, γ₂ = 0"
      },
      {
        "t": 1838.45,
        "text": "Never mix β₂ = 3 with γ₂ = 0"
      }
    ],
    "revealAt": 1833.693,
    "answer": "β₂ = 3 · Excess kurtosis γ₂ = 0",
    "answer2": "Keep β₂ = 3 and γ₂ = 0 strictly separate",
    "answer2At": 1838.69
  },
  {
    "t0": 1844.998,
    "kind": "question",
    "heading": "Quick Check 5 · β₁ Sign Trap",
    "question": "β₁ = 0.64 and μ₃ < 0. Positive or negative skew?",
    "options": [
      {
        "k": "A",
        "text": "Positively skewed",
        "t": 1853.058,
        "correct": false
      },
      {
        "k": "B",
        "text": "Negatively skewed",
        "t": 1854.438,
        "correct": true
      }
    ],
    "hold": {
      "start": 1855.618,
      "end": 1860.618,
      "dur": 5
    },
    "correct": "B",
    "subBeats": [
      {
        "t": 1862.55,
        "text": "β₁ ≥ 0 always · μ₃ gives tilt"
      }
    ],
    "revealAt": 1860.898,
    "answer": "Negatively skewed",
    "answer2": "β₁ is always ≥ 0; μ₃ sets the direction",
    "answer2At": 1865.36
  },
  {
    "t0": 1869.818,
    "kind": "question",
    "heading": "Quick Check 6 · Open-Ended Tables",
    "question": "Why does Bowley fit open tables?",
    "options": [
      {
        "k": "1",
        "text": "Pearson needs end midpoints",
        "t": 1874.798
      },
      {
        "k": "2",
        "text": "Bowley needs only ?",
        "t": 1878.018
      }
    ],
    "hold": {
      "start": 1878.688,
      "end": 1889.688,
      "dur": 11
    },
    "correct": "1",
    "subBeats": [
      {
        "t": 1890.5,
        "text": "Open ends skipped"
      },
      {
        "t": 1897.5,
        "text": "Pearson needs both ends"
      }
    ],
    "revealAt": 1889.818,
    "answer": "Only quartiles needed",
    "answer2": "No midpoints",
    "answer2At": 1894.82
  },
  {
    "t0": 1904.578,
    "kind": "question",
    "heading": "Recall · Four Shape Measures",
    "question": "Name the 4 shape measures: 3 skewness + 1 kurtosis.",
    "options": [
      {
        "k": "1",
        "text": "Three skewness measures = ?",
        "t": 1910.258
      },
      {
        "k": "2",
        "text": "One kurtosis measure = ?",
        "t": 1911.758
      }
    ],
    "hold": {
      "start": 1912.538,
      "end": 1924.538,
      "dur": 12
    },
    "correct": "1",
    "revealAt": 1924.978
  },
  {
    "t0": 1924.978,
    "kind": "mindMap",
    "heading": "Class Mind Map · Skewness & Kurtosis",
    "center": "Data Shape",
    "branches": [
      {
        "t": 1925.878,
        "tone": "gold",
        "label": "Karl Pearson",
        "body": "Mode, median"
      },
      {
        "t": 1933.398,
        "tone": "teal",
        "label": "Bowley",
        "body": "Quartiles, −1 to +1"
      },
      {
        "t": 1939.838,
        "tone": "gold",
        "label": "Moments β₁, γ₁",
        "body": "μ₃ gives direction"
      },
      {
        "t": 1946.698,
        "tone": "coral",
        "label": "Kurtosis β₂, γ₂",
        "body": "Against 3"
      }
    ]
  },
  {
    "t0": 1953.618,
    "kind": "list",
    "heading": "Four Costly Slips & Take-Home",
    "items": [
      {
        "t": 1957.918,
        "label": "Slip 1",
        "body": "Named after the tail",
        "tone": "coral"
      },
      {
        "t": 1962.418,
        "label": "Slip 2",
        "body": "Bulk left, mean highest",
        "tone": "coral"
      },
      {
        "t": 1967.718,
        "label": "Slip 3",
        "body": "Read μ₃, not β₁",
        "tone": "coral"
      },
      {
        "t": 1972.838,
        "label": "Slip 4",
        "body": "β₂ with 3",
        "tone": "coral"
      },
      {
        "t": 1981.618,
        "label": "Homework",
        "body": "SD 5, μ₄ 1,875: β₂, γ₂?",
        "tone": "gold",
        "body2": "Find β₂, excess γ₂, curve",
        "body2At": 1987.5
      }
    ],
    "dimPrev": true
  },
  {
    "t0": 1993.058,
    "kind": "cards",
    "heading": "One Picture to Remember",
    "cards": [
      {
        "t": 1993.5,
        "big": "Avg · Spread · Shape",
        "sub": "Descriptive tools done",
        "tone": "teal",
        "label": "PAST DATA"
      },
      {
        "t": 1997,
        "big": "Probability",
        "sub": "What happens tomorrow",
        "tone": "gold",
        "label": "NEXT BRIDGE"
      }
    ]
  },
  {
    "t0": 2000.5,
    "kind": "safeEnd",
    "isBrand": false,
    "tone": "teal",
    "title": "Descriptive Tools Complete",
    "body": "Average · Spread · Shape",
    "title2At": 2004.5,
    "title2": "Next Bridge · Probability",
    "body2At": 2004.5,
    "body2": "Measuring future uncertainty"
  },
  {
    "t0": 2013.4,
    "kind": "safeEnd",
    "isBrand": true,
    "tone": "gold",
    "sub2At": 2014.2,
    "sub3At": 2016.2
  }
];
