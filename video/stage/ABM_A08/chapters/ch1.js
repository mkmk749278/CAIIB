window.ABM_A08_CHAPTERS = window.ABM_A08_CHAPTERS || {};
window.ABM_A08_CHAPTERS[1] = [
  {
    "t0": 0,
    "kind": "cards",
    "heading": "Homework Check · Same CV = 25%",
    "cards": [
      {
        "t": 7.9,
        "big": "SD = 3%",
        "sub": "Mean 12% · CV 25%",
        "tone": "gold",
        "label": "FUND ONE"
      },
      {
        "t": 13.2,
        "big": "SD = 4%",
        "sub": "Mean 16% · CV 25%",
        "tone": "teal",
        "label": "FUND TWO"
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
        "big": "Balanced",
        "sub": "Mean ₹24L · SD ₹6L",
        "tone": "teal",
        "label": "PORTFOLIO A"
      },
      {
        "t": 35.36,
        "big": "Right Tail",
        "sub": "Mean ₹24L · SD ₹6L",
        "tone": "coral",
        "label": "PORTFOLIO B"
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
        "big": "Skewness",
        "sub": "Lack of symmetry",
        "tone": "gold",
        "label": "S = SIDEWAYS TILT"
      },
      {
        "t": 73.66,
        "big": "Kurtosis",
        "sub": "Peak & tail weight",
        "tone": "teal",
        "label": "PEAK & TAILS"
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
        "big": "Sk = 0",
        "sub": "Mean = Median = Mode",
        "tone": "teal",
        "label": "MIRROR HALVES"
      },
      {
        "t": 125.24,
        "big": "4 min",
        "sub": "Equal tail at 2 & 6 min",
        "tone": "gold",
        "label": "BALANCED EXAMPLE"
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
        "big": "Long Right Tail",
        "sub": "Few jumbos",
        "tone": "teal",
        "label": "BULK LEFT"
      },
      {
        "t": 167.36,
        "big": "Mean > Med > Mode",
        "sub": "Mean pulled up",
        "tone": "gold",
        "label": "ORDER"
      }
    ],
    "subBeats": [
      {
        "t": 147.2,
        "text": "Jumbo values stretch right"
      },
      {
        "t": 155,
        "text": "Mode stays at the peak"
      },
      {
        "t": 172.56,
        "text": "Loss sheets: jumbo tail"
      }
    ]
  },
  {
    "t0": 182.64,
    "kind": "trap",
    "heading": "Exam Warning · Tail vs Hump",
    "myth": {
      "t": 193.22,
      "label": "TRAP",
      "body": "Named After Hump"
    },
    "subBeats": [
      {
        "t": 200.98,
        "text": "Positive skew: right tail, bulk left of mean"
      }
    ],
    "truth": {
      "t": 191.48,
      "label": "RULE",
      "body": "Named After Long Tail"
    }
  },
  {
    "t0": 202.5,
    "kind": "cards",
    "heading": "Picture 3 · Negatively Skewed (Left)",
    "cards": [
      {
        "t": 212.5,
        "big": "Long Left Tail",
        "sub": "Low outliers",
        "tone": "teal",
        "label": "BULK RIGHT"
      },
      {
        "t": 229.28,
        "big": "Mean < Med < Mode",
        "sub": "Tail pulls mean down",
        "tone": "gold",
        "label": "ORDER"
      }
    ],
    "subBeats": [
      {
        "t": 220.8,
        "text": "Mean falls below median"
      },
      {
        "t": 236.94,
        "text": "Credit scores: low left tail"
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
        "t": 258.18,
        "correct": false
      },
      {
        "k": "B",
        "text": "Negative · bulk right",
        "t": 259.6,
        "correct": true
      }
    ],
    "hold": {
      "start": 263.63,
      "end": 270.63,
      "dur": 7
    },
    "correct": "B",
    "subBeats": [
      {
        "t": 271.35,
        "text": "Negatively skewed · bulk sits on right"
      },
      {
        "t": 275.35,
        "text": "Mean ₹42,000 < Median ₹48,000 → left tail"
      }
    ],
    "revealAt": 270.98,
    "answer": "Negative · bulk right",
    "answer2": "Mean ₹42k < Med ₹48k",
    "answer2At": 275.98
  }
];
