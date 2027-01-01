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
      "dur": 15.0
    },
    "answerT": 1758.398,
    "correct": "NONE",
    "answerText": "None of them",
    "answerSub": "1 & 3 swap terms · 2 omits peak"
  },
  {
    "t0": 1760.0,
    "kind": "trap",
    "heading": "Check 1 · Definition-Swap Trap",
    "myth": {
      "t": 1760.2,
      "title": "SWAPPED",
      "big": "Tilt = Kurtosis"
    },
    "rule": {
      "t": 1765.0,
      "title": "TRUE",
      "big": "Skew = Tilt · Kurtosis = Peak"
    },
    "subBeats": [
      {
        "t": 1773.0,
        "text": "Always watch for the definition-swap trap"
      }
    ]
  },
  {
    "t0": 1775.538,
    "kind": "question",
    "heading": "Quick Check 2 · Positive Skew Order",
    "question": "Positively skewed: order of averages (high → low)?",
    "options": [
      {
        "k": "A",
        "text": "Mean > Median > Mode",
        "t": 1776.818
      },
      {
        "k": "B",
        "text": "Mode > Median > Mean",
        "t": 1782.678
      }
    ],
    "hold": {
      "start": 1783.468,
      "end": 1788.468,
      "dur": 5.0
    },
    "answerT": 1788.818,
    "correct": "A",
    "answerText": "Mean > Median > Mode",
    "answerSub": "Right tail pulls mean up; mode stays at left peak",
    "subBeats": [
      {
        "t": 1789.15,
        "text": "Mean > Median > Mode"
      }
    ]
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
      "dur": 5.0
    },
    "answerT": 1811.158,
    "correct": "1",
    "answerText": "β₂ = μ₄ ÷ μ₂² = μ₄ ÷ σ⁴",
    "answerSub": "Never leave μ₂ unsquared in the denominator",
    "subBeats": [
      {
        "t": 1811.55,
        "text": "β₂ = μ₄ ÷ μ₂² = μ₄ ÷ σ⁴"
      }
    ]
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
      "dur": 5.0
    },
    "answerT": 1833.693,
    "correct": "1",
    "answerText": "β₂ = 3 · Excess kurtosis γ₂ = 0",
    "answerSub": "Keep β₂ = 3 and γ₂ = 0 strictly separate",
    "subBeats": [
      {
        "t": 1834.05,
        "text": "Normal curve: β₂ = 3, γ₂ = 0"
      },
      {
        "t": 1838.45,
        "text": "Never mix β₂ = 3 with γ₂ = 0"
      }
    ]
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
        "t": 1853.058
      },
      {
        "k": "B",
        "text": "Negatively skewed",
        "t": 1854.438
      }
    ],
    "hold": {
      "start": 1855.618,
      "end": 1860.618,
      "dur": 5.0
    },
    "answerT": 1860.898,
    "correct": "B",
    "answerText": "Negatively skewed",
    "answerSub": "β₁ is always ≥ 0; μ₃ sets the direction",
    "subBeats": [
      {
        "t": 1862.55,
        "text": "β₁ ≥ 0 always · μ₃ gives tilt"
      }
    ]
  },
  {
    "t0": 1869.818,
    "kind": "question",
    "heading": "Quick Check 6 · Open-Ended Tables",
    "question": "Why does Bowley fit open-ended tables?",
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
      "dur": 11.0
    },
    "answerT": 1889.818,
    "correct": "1",
    "answerText": "Uses Q₁, Median, Q₃ only",
    "answerSub": "No end midpoints needed",
    "subBeats": [
      {
        "t": 1890.5,
        "text": "Quartiles skip open ends"
      },
      {
        "t": 1897.5,
        "text": "Pearson requires mean and SD midpoints"
      }
    ]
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
      "dur": 12.0
    },
    "answerT": 1924.978,
    "correct": "1",
    "answerText": "Pearson · Bowley · Moments · Kurtosis",
    "answerSub": "Now mapped on the class mind map"
  },
  {
    "t0": 1924.978,
    "kind": "mindMap",
    "heading": "Class Mind Map · Skewness & Kurtosis",
    "center": "Skewness & Kurtosis",
    "branches": [
      {
        "t": 1925.878,
        "accent": "gold",
        "title": "Karl Pearson",
        "note": "Mode & Median · Back-solve"
      },
      {
        "t": 1933.398,
        "accent": "teal",
        "title": "Bowley",
        "note": "Quartiles · −1 to +1 · Open ends"
      },
      {
        "t": 1939.838,
        "accent": "gold",
        "title": "Moments β₁, γ₁",
        "note": "β₁ ≥ 0 · μ₃ gives direction"
      },
      {
        "t": 1946.698,
        "accent": "coral",
        "title": "Kurtosis β₂, γ₂",
        "note": "Meso 3 · Lepto >3 · Platy <3"
      }
    ]
  },
  {
    "t0": 1953.618,
    "kind": "list",
    "heading": "Four Costly Slips & Take-Home",
    "rows": [
      {
        "t": 1957.918,
        "k": "Slip 1",
        "v": "Skewness = named after tail, not hump",
        "accent": "coral"
      },
      {
        "t": 1962.418,
        "k": "Slip 2",
        "v": "Positive skew: bulk left, mean highest",
        "accent": "coral"
      },
      {
        "t": 1967.718,
        "k": "Slip 3",
        "v": "β₁ ≥ 0 always → μ₃ gives tilt",
        "accent": "coral"
      },
      {
        "t": 1972.838,
        "k": "Slip 4",
        "v": "Compare β₂ with 3, excess γ₂ with 0",
        "accent": "coral"
      },
      {
        "t": 1981.618,
        "k": "Home",
        "v": "SD=5, μ₂=25, μ₄=1,875 → β₂, γ₂, curve?",
        "accent": "gold"
      }
    ],
    "subBeats": [
      {
        "t": 1956.45,
        "text": "Skewness = named after long tail"
      },
      {
        "t": 1959.75,
        "text": "Positive skew: bulk left, mean high"
      },
      {
        "t": 1965.55,
        "text": "β₁ is squared → check μ₃ sign"
      },
      {
        "t": 1969.15,
        "text": "Compare β₂ with 3 · γ₂ with 0"
      },
      {
        "t": 1975.45,
        "text": "Home: SD = 5, μ₂ = 25, μ₄ = 1,875"
      },
      {
        "t": 1987.75,
        "text": "Find β₂, excess γ₂, and curve"
      }
    ]
  },
  {
    "t0": 1993.058,
    "kind": "cards",
    "heading": "One Picture to Remember",
    "cards": [
      {
        "t": 1993.5,
        "accent": "teal",
        "tag": "PAST DATA",
        "big": "Avg · Spread · Shape",
        "sub": "Descriptive tools done"
      },
      {
        "t": 1997.0,
        "accent": "gold",
        "tag": "NEXT BRIDGE",
        "big": "Probability",
        "sub": "What happens tomorrow"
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
