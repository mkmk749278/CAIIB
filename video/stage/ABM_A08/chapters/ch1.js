window.ABM_A08_CHAPTERS = window.ABM_A08_CHAPTERS || {};
window.ABM_A08_CHAPTERS[1] = [
  {
    "t0": 0.0,
    "kind": "cards",
    "heading": "Homework Check · Same CV = 25%",
    "cards": [
      {
        "t": 7.9,
        "accent": "gold",
        "tag": "FUND ONE",
        "big": "SD = 3%",
        "sub": "Mean 12% · CV 25%"
      },
      {
        "t": 13.2,
        "accent": "teal",
        "tag": "FUND TWO",
        "big": "SD = 4%",
        "sub": "Mean 16% · CV 25%"
      }
    ],
    "subBeats": [
      {
        "t": 0.85,
        "text": "Homework: both funds had CV = 25%"
      }
    ]
  },
  {
    "t0": 18.32,
    "kind": "cards",
    "heading": "Same Mean & SD · Different Risk",
    "cards": [
      {
        "t": 27.78,
        "accent": "teal",
        "tag": "PORTFOLIO A",
        "big": "Balanced",
        "sub": "Mean ₹24L · SD ₹6L"
      },
      {
        "t": 35.36,
        "accent": "coral",
        "tag": "PORTFOLIO B",
        "big": "Right Tail",
        "sub": "Mean ₹24L · SD ₹6L"
      }
    ],
    "subBeats": [
      {
        "t": 38.9,
        "text": "Identical mean and spread, different risk"
      },
      {
        "t": 46.2,
        "text": "Portfolio A stays balanced at ₹24L"
      },
      {
        "t": 53.8,
        "text": "Portfolio B hides a tail of jumbo defaults"
      }
    ]
  },
  {
    "t0": 56.86,
    "kind": "cards",
    "heading": "Two Measures of Distribution Shape",
    "cards": [
      {
        "t": 71.74,
        "accent": "gold",
        "tag": "S = SIDEWAYS TILT",
        "big": "Skewness",
        "sub": "Lack of symmetry"
      },
      {
        "t": 73.66,
        "accent": "teal",
        "tag": "PEAK & TAILS",
        "big": "Kurtosis",
        "sub": "Peak & tail weight"
      }
    ],
    "subBeats": [
      {
        "t": 64.2,
        "text": "Mean & SD miss curve tilt and peak"
      },
      {
        "t": 82.62,
        "text": "Skewness = lean away from mirror image"
      },
      {
        "t": 92.48,
        "text": "Kurtosis = peak height and tail weight"
      }
    ]
  },
  {
    "t0": 96.28,
    "kind": "cards",
    "heading": "Picture 1 · Symmetrical Curve",
    "cards": [
      {
        "t": 108.36,
        "accent": "teal",
        "tag": "MIRROR HALVES",
        "big": "Sk = 0",
        "sub": "Mean = Median = Mode"
      },
      {
        "t": 125.24,
        "accent": "gold",
        "tag": "BALANCED EXAMPLE",
        "big": "4 min",
        "sub": "Equal tail at 2 & 6 min"
      }
    ],
    "subBeats": [
      {
        "t": 113.56,
        "text": "Mean, median, and mode meet at one point"
      },
      {
        "t": 117.05,
        "text": "Balanced curve at the cash counter"
      }
    ]
  },
  {
    "t0": 131.88,
    "kind": "cards",
    "heading": "Picture 2 · Positively Skewed (Right)",
    "cards": [
      {
        "t": 139.98,
        "accent": "teal",
        "tag": "BULK ON LEFT",
        "big": "Long Right Tail",
        "sub": "Few jumbo high values"
      },
      {
        "t": 167.36,
        "accent": "gold",
        "tag": "AVERAGE ORDER",
        "big": "Mean > Med > Mode",
        "sub": "Right tail pulls mean up"
      }
    ],
    "subBeats": [
      {
        "t": 147.2,
        "text": "Bulk sits left; jumbo values stretch right"
      },
      {
        "t": 155.0,
        "text": "Mode stays at left peak; mean moves right"
      },
      {
        "t": 172.56,
        "text": "Default-loss sheets: modest bulk, jumbo tail"
      }
    ]
  },
  {
    "t0": 182.64,
    "kind": "trap",
    "heading": "Exam Warning · Tail vs Hump",
    "myth": {
      "t": 193.22,
      "title": "TRAP",
      "big": "Named After Hump"
    },
    "rule": {
      "t": 191.48,
      "title": "RULE",
      "big": "Named After Long Tail"
    },
    "subBeats": [
      {
        "t": 200.98,
        "text": "Positive skew: right tail, bulk left of mean"
      }
    ]
  },
  {
    "t0": 202.5,
    "kind": "cards",
    "heading": "Picture 3 · Negatively Skewed (Left)",
    "cards": [
      {
        "t": 212.5,
        "accent": "teal",
        "tag": "BULK ON RIGHT",
        "big": "Long Left Tail",
        "sub": "Low outliers pull tail left"
      },
      {
        "t": 229.28,
        "accent": "gold",
        "tag": "AVERAGE ORDER",
        "big": "Mean < Med < Mode",
        "sub": "Left tail pulls mean down"
      }
    ],
    "subBeats": [
      {
        "t": 220.8,
        "text": "Low outliers drag mean below median"
      },
      {
        "t": 236.94,
        "text": "Credit scores: bulk high right, low left tail"
      }
    ]
  },
  {
    "t0": 245.84,
    "kind": "question",
    "heading": "Quick Check · Skew Direction & Bulk",
    "question": "Mean ₹42k, Med ₹48k. Skew & bulk?",
    "options": [
      {
        "k": "A",
        "text": "Positive · bulk left",
        "t": 258.18
      },
      {
        "k": "B",
        "text": "Negative · bulk right",
        "t": 259.6
      }
    ],
    "hold": {
      "start": 263.63,
      "end": 270.63,
      "dur": 7.0
    },
    "answerT": 270.98,
    "correct": "B",
    "answerText": "Negative · bulk right",
    "answerSub": "Mean ₹42k < Med ₹48k",
    "subBeats": [
      {
        "t": 271.35,
        "text": "Negatively skewed · bulk sits on right"
      },
      {
        "t": 275.35,
        "text": "Mean ₹42,000 < Median ₹48,000 → left tail"
      }
    ]
  }
];
