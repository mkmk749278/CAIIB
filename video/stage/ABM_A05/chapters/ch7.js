window.ABM_A05_CHAPTERS = window.ABM_A05_CHAPTERS || {};
window.ABM_A05_CHAPTERS[7] = [
  {
    "t0": 1764.52,
    "kind": "question",
    "heading": "Rapid-Fire Q1 · Quartiles Count",
    "question": "How many quartiles split data into 4 equal parts?",
    "subPrompt": {
      "t": 1767.02,
      "text": "Think of slicing a loaf"
    },
    "hold": {
      "start": 1774.328,
      "dur": 5,
      "end": 1779.328
    },
    "foots": [
      {
        "t": 1768.55,
        "text": "Q1: How many quartiles exist?",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1779.56,
    "kind": "cards",
    "heading": "Q1 Answer",
    "cards": [
      {
        "t": 1779.56,
        "label": "Quartiles",
        "big": "Three (Q1, Q2, Q3)",
        "sub": "3 cuts = 4 equal parts",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1786.22,
    "kind": "question",
    "heading": "Rapid-Fire Q2 · Median Quartile",
    "question": "Which quartile always equals the median?",
    "subPrompt": {
      "t": 1788.72,
      "text": "50th percentile"
    },
    "hold": {
      "start": 1790.018,
      "dur": 5,
      "end": 1795.018
    }
  },
  {
    "t0": 1795.24,
    "kind": "cards",
    "heading": "Q2 Answer",
    "cards": [
      {
        "t": 1795.24,
        "label": "Exact Centre",
        "big": "Second Quartile",
        "sub": "Q2 = 50th percentile",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1800.98,
    "kind": "question",
    "heading": "Rapid-Fire Q3 · Raw Mode",
    "question": "Cheque returns: 9, 11, 12, 11, 15, 12. Mode?",
    "subPrompt": {
      "t": 1803.48,
      "text": "Watch for tied peaks"
    },
    "hold": {
      "start": 1813.668,
      "dur": 10,
      "end": 1823.668
    },
    "foots": [
      {
        "t": 1809.48,
        "text": "9, 11, 12, 11, 15, 12",
        "tone": "gold"
      },
      {
        "t": 1812.01,
        "text": "Find the mode here",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1823.98,
    "kind": "cards",
    "heading": "Q3 Answer · Bimodal",
    "cards": [
      {
        "t": 1823.98,
        "label": "Both Peaks",
        "big": "11 and 12",
        "sub": "Never average to 11.5",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1833.46,
    "kind": "question",
    "heading": "Rapid-Fire Q4 · Qualitative Labels",
    "question": "Housing, gold, vehicle, education. Which average?",
    "subPrompt": {
      "t": 1835.96,
      "text": "Unordered categories"
    },
    "hold": {
      "start": 1848.118,
      "dur": 5,
      "end": 1853.118
    },
    "foots": [
      {
        "t": 1842.95,
        "text": "Pick the qualitative average",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1853.38,
    "kind": "cards",
    "heading": "Q4 Answer",
    "cards": [
      {
        "t": 1853.38,
        "label": "Category Peak",
        "big": "Mode",
        "sub": "Counts most frequent",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1861.7,
    "kind": "question",
    "heading": "Rapid-Fire Q5 · Unsorted Median",
    "question": "Deposits (₹L): 45, 12, 30, 18, 25. Median?",
    "subPrompt": {
      "t": 1864.2,
      "text": "Sort small to large first"
    },
    "hold": {
      "start": 1872.438,
      "dur": 12,
      "end": 1884.438
    },
    "foots": [
      {
        "t": 1871.49,
        "text": "What is the median",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1884.72,
    "kind": "cards",
    "heading": "Q5 Answer",
    "cards": [
      {
        "t": 1884.72,
        "label": "Sorted 3rd",
        "big": "₹25 lakh",
        "sub": "12, 18, 25, 30, 45",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1893.22,
        "text": "Not 30: that was before sorting",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1897.22,
    "kind": "question",
    "heading": "Rapid-Fire Q6 · Empirical Mean",
    "question": "Median = 20, Mode = 14. Estimated Mean?",
    "subPrompt": {
      "t": 1899.72,
      "text": "2 Mean = 3 Median − Mode"
    },
    "hold": {
      "start": 1907.778,
      "dur": 25,
      "end": 1932.778
    },
    "foots": [
      {
        "t": 1904.05,
        "text": "Use Mode = 3 Median − 2 Mean",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1932.97,
    "kind": "calcSum",
    "heading": "Q6 Answer · Empirical Mean",
    "steps": [
      {
        "t": 1932.97,
        "text": "Solve: 2 Mean = 3(20) − 14 = 46",
        "tone": "teal"
      },
      {
        "t": 1938.85,
        "text": "Result: Mean = 46 ÷ 2 = 23",
        "tone": "gold",
        "result": true
      }
    ],
    "foots": [
      {
        "t": 1941.47,
        "text": "Mean = 23",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1944.24,
    "kind": "question",
    "heading": "Recap · Four Tools Today",
    "question": "What did we find today besides the mean?",
    "subPrompt": {
      "t": 1946.74,
      "text": "Name all four tools"
    },
    "hold": {
      "start": 1948.068,
      "dur": 12,
      "end": 1960.068
    }
  },
  {
    "t0": 1960.36,
    "kind": "mindMap",
    "heading": "Class Map · Four Positional Tools",
    "hubTitle": "Averages",
    "doneAt": 1972.46,
    "branches": [
      {
        "t": 1960.36,
        "label": "Median",
        "body": "Raw & grouped",
        "tone": "gold"
      },
      {
        "t": 1963.38,
        "label": "Quartiles",
        "body": "Q1, Q2, Q3",
        "tone": "teal"
      },
      {
        "t": 1966.41,
        "label": "Mode",
        "body": "Peak & smudged",
        "tone": "coral"
      },
      {
        "t": 1969.8,
        "label": "Empirical",
        "body": "3M − 2 Mean",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1968.86,
        "text": "Three averages, one link",
        "tone": "gold"
      }
    ],
    "center": "Median & Mode"
  },
  {
    "t0": 1972.46,
    "kind": "cards",
    "heading": "At-Home Practice · Empirical Mode",
    "cards": [
      {
        "t": 1972.46,
        "label": "Deposit Book",
        "big": "Mean ₹42k",
        "sub": "Median ₹39k",
        "tone": "gold"
      },
      {
        "t": 1979.67,
        "label": "Your Turn",
        "big": "Estimate Mode",
        "sub": "3 Median − 2 Mean",
        "tone": "teal",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1980.96,
        "text": "Mean ₹42k · Median ₹39k",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1983,
    "kind": "safeEnd",
    "title": "Next Class · Dispersion",
    "body": "Two branches, one average — why does one swing wildly?",
    "title2At": 1993.98,
    "title2": "See you in the next class",
    "body2At": 1993.98,
    "body2": "Range, Quartile Deviation & Standard Deviation",
    "tone": "teal"
  },
  {
    "t0": 1998.5,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 2000,
    "tone": "gold"
  }
];
