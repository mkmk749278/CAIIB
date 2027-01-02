window.ABM_A12_CHAPTERS = window.ABM_A12_CHAPTERS || {};
window.ABM_A12_CHAPTERS[2] = [
  {
    "kind": "cards",
    "heading": "Two Types of Normal Tables",
    "cards": [
      {
        "t": 510.32,
        "label": "",
        "big": "Centre Table",
        "tone": "teal",
        "sub": "Exam prints the exact z-value needed",
        "sub2": "Area from z = 0 up to +z (row 0 = 0.00)",
        "sub2At": 518.84,
        "sub3": "z = 1.50 → 0.4332 (tail: 0.5 − area)",
        "sub3At": 533.38
      },
      {
        "t": 542.4,
        "label": "",
        "big": "Far-Left Table",
        "tone": "gold",
        "sub": "Cumulative area from −∞ up to z",
        "sub2": "Row z = 0 shows 0.5 → far-left table",
        "sub2At": 555.06,
        "sub3": "z = 1.50 → 0.9332 (left half included)",
        "sub3At": 558.9
      }
    ],
    "t0": 510.32,
    "t1": 579.26
  },
  {
    "kind": "bell",
    "t0": 579.26,
    "t1": 639.79,
    "heading": "Trap: Centre Slice or Upper Tail?",
    "steps": [
      {
        "t": 579.26,
        "text": "The commonest slip with this table",
        "tone": "gold"
      },
      {
        "t": 584.74,
        "text": "\"43.32% pass 24 days\" is wrong",
        "tone": "coral"
      },
      {
        "t": 609.58,
        "text": "0.4332 = only 18 to 24 days",
        "tone": "teal"
      },
      {
        "t": 625.15,
        "text": "Asked: the tail beyond 24 days",
        "tone": "gold"
      },
      {
        "t": 628.79,
        "text": "Right half = 0.5000",
        "tone": "teal"
      }
    ],
    "bell": {
      "t": 598.7,
      "marks": [
        {
          "t": 602.62,
          "z": 0,
          "text": "18",
          "sub": "z = 0"
        },
        {
          "t": 605.62,
          "z": 1.5,
          "text": "24",
          "sub": "z = +1.5"
        }
      ],
      "shade": [
        {
          "t": 609.58,
          "a": 0,
          "b": 1.5,
          "text": "0.4332",
          "tone": "teal",
          "tx": 0.68,
          "ty": 0.25
        },
        {
          "t": 625.15,
          "a": 1.5,
          "b": 3.3,
          "text": "?",
          "tone": "coral",
          "tx": 1.85,
          "ty": 0.045
        }
      ]
    }
  },
  {
    "kind": "bell",
    "heading": "Upper Tail: Share Passing 24 Days",
    "given": {
      "t": 639.79,
      "text": "Centre slice at z = 1.50: 0.4332"
    },
    "steps": [
      {
        "t": 639.79,
        "text": "0.5000 − 0.4332 = 0.0668",
        "tone": "teal"
      },
      {
        "t": 649.58,
        "text": "0.0668 × 100 = 6.68% pass 24 days",
        "tone": "teal"
      },
      {
        "t": 657.39,
        "text": "1,000 × 0.0668 = 66.8 (~67 files)",
        "tone": "teal"
      },
      {
        "t": 670.22,
        "text": "Check: 1 − 0.9332 = 0.0668",
        "tone": "gold"
      }
    ],
    "t0": 639.79,
    "t1": 695.24,
    "bell": {
      "t": 639.79,
      "marks": [
        {
          "t": 639.79,
          "z": 0,
          "text": "18"
        },
        {
          "t": 639.79,
          "z": 1.5,
          "text": "24",
          "sub": "z = +1.5"
        }
      ],
      "shade": [
        {
          "t": 639.79,
          "a": 0,
          "b": 1.5,
          "text": "0.4332",
          "tone": "teal",
          "tx": 0.68,
          "ty": 0.25
        },
        {
          "t": 646.6,
          "a": 1.5,
          "b": 3.3,
          "text": "6.68%",
          "tone": "coral",
          "tx": 2.35,
          "ty": 0.28
        }
      ]
    }
  },
  {
    "kind": "bell",
    "heading": "Lower Tail: Faster Than 12 Days",
    "given": {
      "t": 695.24,
      "text": "12 days: z = −1.50"
    },
    "steps": [
      {
        "t": 704.41,
        "text": "Slice 12 to 18 = 0.4332",
        "tone": "teal"
      },
      {
        "t": 718.03,
        "text": "0.5000 − 0.4332 = 0.0668 (6.68%)",
        "tone": "teal"
      },
      {
        "t": 734.41,
        "text": "A chance is never negative",
        "tone": "teal"
      },
      {
        "t": 739.75,
        "text": "Look up 1.50, then 0.5 − area",
        "tone": "gold"
      }
    ],
    "t0": 695.24,
    "t1": 747.32,
    "bell": {
      "t": 695.24,
      "marks": [
        {
          "t": 695.24,
          "z": 0,
          "text": "18"
        },
        {
          "t": 695.24,
          "z": -1.5,
          "text": "12",
          "sub": "z = −1.5"
        }
      ],
      "shade": [
        {
          "t": 707.65,
          "a": -1.5,
          "b": 0,
          "text": "0.4332",
          "tone": "teal",
          "tx": -0.68,
          "ty": 0.25
        },
        {
          "t": 730.2,
          "a": -3.3,
          "b": -1.5,
          "text": "6.68%",
          "tone": "coral",
          "tx": -2.35,
          "ty": 0.28
        }
      ]
    }
  },
  {
    "kind": "question",
    "heading": "Your Turn: Lower Tail (< 13 Days)",
    "question": "Mean = 18 days, SD = 4 days; share clearing < 13 days?",
    "question2": "Centre-to-z table for z = 1.25 is 0.3944",
    "question2At": 759.96,
    "hold": {
      "start": 767.175,
      "end": 782.17,
      "dur": 15.0
    },
    "revealAt": 782.65,
    "answer": "z = (13 − 18) ÷ 4 = −1.25",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 791.24,
        "text": "0.5000 − 0.3944 = 0.1056 (10.56%)"
      },
      {
        "t": 804.74,
        "text": "Roughly 1 in 10 files clears under 13 days"
      }
    ],
    "t0": 747.32,
    "t1": 817.32
  },
  {
    "kind": "bell",
    "heading": "Across Zero: Between 14 and 24 Days",
    "given": {
      "t": 817.32,
      "text": "Share from 14 to 24 days?"
    },
    "steps": [
      {
        "t": 827.89,
        "text": "14 days: z = −1.00 area 0.3413",
        "tone": "teal"
      },
      {
        "t": 840.2,
        "text": "24 days: z = +1.50 area 0.4332",
        "tone": "teal"
      },
      {
        "t": 854.65,
        "text": "Opposite sides of 18: add",
        "tone": "teal"
      },
      {
        "t": 861.93,
        "text": "0.3413 + 0.4332 = 0.7745 = 77.45%",
        "tone": "gold"
      }
    ],
    "t0": 817.32,
    "t1": 879.79,
    "bell": {
      "t": 817.32,
      "marks": [
        {
          "t": 817.32,
          "z": 0,
          "text": "18"
        },
        {
          "t": 827.89,
          "z": -1,
          "text": "14",
          "sub": "z = −1"
        },
        {
          "t": 840.2,
          "z": 1.5,
          "text": "24",
          "sub": "z = +1.5"
        }
      ],
      "shade": [
        {
          "t": 837.88,
          "a": -1,
          "b": 0,
          "text": "0.3413",
          "tone": "teal",
          "tx": -0.5,
          "ty": 0.25
        },
        {
          "t": 845.91,
          "a": 0,
          "b": 1.5,
          "text": "0.4332",
          "tone": "gold",
          "tx": 0.62,
          "ty": 0.25
        }
      ]
    }
  },
  {
    "kind": "bell",
    "heading": "Same Side: Watch-List 20 to 24 Days",
    "given": {
      "t": 879.79,
      "text": "Share from 20 to 24 days?"
    },
    "steps": [
      {
        "t": 887.53,
        "text": "20 days: z = +0.50 area 0.1915",
        "tone": "teal"
      },
      {
        "t": 898.53,
        "text": "24 days: z = +1.50 area 0.4332",
        "tone": "teal"
      },
      {
        "t": 923.15,
        "text": "Same side: subtract 0.4332 − 0.1915 = 0.2417",
        "tone": "teal"
      },
      {
        "t": 949.22,
        "text": "Tail: 0.5 − area. Across: add. Same side: subtract",
        "tone": "gold"
      }
    ],
    "t0": 879.79,
    "t1": 967.88,
    "bell": {
      "t": 879.79,
      "marks": [
        {
          "t": 879.79,
          "z": 0,
          "text": "18"
        },
        {
          "t": 887.53,
          "z": 0.5,
          "text": "20"
        },
        {
          "t": 898.53,
          "z": 1.5,
          "text": "24"
        }
      ],
      "shade": [
        {
          "t": 906.08,
          "a": 0,
          "b": 1.5,
          "text": "0.4332",
          "tone": "teal",
          "tx": 0.75,
          "ty": 0.3,
          "to": 911.01
        },
        {
          "t": 911.01,
          "a": 0,
          "b": 0.5,
          "text": "0.1915",
          "tone": "coral",
          "tx": 0.62,
          "ty": 0.3,
          "to": 917.05
        },
        {
          "t": 917.05,
          "a": 0.5,
          "b": 1.5,
          "text": "24.17%",
          "tone": "gold",
          "tx": 1.02,
          "ty": 0.2
        }
      ]
    }
  },
  {
    "kind": "question",
    "heading": "Your Turn: Between 13 and 22 Days",
    "question": "Mean = 18 days, SD = 4 days; share from 13 to 22 days?",
    "question2": "Table: 1.25 is 0.3944, 1.00 is 0.3413",
    "question2At": 976.98,
    "hold": {
      "start": 985.205,
      "end": 1000.21,
      "dur": 15.0
    },
    "revealAt": 1000.6,
    "answer": "13 days → z = −1.25 (area 0.3944)",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1011.74,
        "text": "22 days → z = +1.00 (area 0.3413)"
      },
      {
        "t": 1022.93,
        "text": "Across 18 → 0.3944 + 0.3413 = 73.57%"
      },
      {
        "t": 1041.56,
        "text": "Nearly 3 in 4 loans clear in 13–22 days"
      }
    ],
    "t0": 967.88,
    "t1": 1060.52
  },
  {
    "kind": "bell",
    "t0": 1060.52,
    "t1": 1124.1,
    "heading": "Working Backwards: the Slowest 5%",
    "steps": [
      {
        "t": 1060.52,
        "text": "Now the share is given, the day is asked",
        "tone": "gold"
      },
      {
        "t": 1075.39,
        "text": "Upper tail = 0.0500",
        "tone": "coral"
      },
      {
        "t": 1083.65,
        "text": "Centre slice 0.50 − 0.05 = 0.45",
        "tone": "teal"
      },
      {
        "t": 1093.99,
        "text": "Area 0.4500 gives z = +1.645",
        "tone": "gold"
      },
      {
        "t": 1111.12,
        "text": "x = μ + (z × σ)",
        "tone": "teal"
      }
    ],
    "bell": {
      "t": 1060.52,
      "marks": [
        {
          "t": 1060.52,
          "z": 0,
          "text": "18"
        },
        {
          "t": 1075.39,
          "z": 1.645,
          "text": "x = ?"
        }
      ],
      "shade": [
        {
          "t": 1075.39,
          "a": 1.645,
          "b": 3.3,
          "text": "5%",
          "tone": "coral",
          "tx": 2.25,
          "ty": 0.24
        },
        {
          "t": 1083.65,
          "a": 0,
          "b": 1.645,
          "text": "0.45",
          "tone": "teal",
          "tx": 0.72,
          "ty": 0.25
        }
      ]
    }
  },
  {
    "kind": "bell",
    "heading": "Reverse Sum: Exact Day for Slowest 5%",
    "given": {
      "t": 1124.1,
      "text": "First z × σ, then add μ"
    },
    "steps": [
      {
        "t": 1135.08,
        "text": "1.645 × 4 = 6.58 press = first",
        "tone": "teal"
      },
      {
        "t": 1146.73,
        "text": "6.58 + 18 = 24.58 days",
        "tone": "teal"
      },
      {
        "t": 1151.67,
        "text": "Check: (24.58 − 18) ÷ 4 = 1.645",
        "tone": "teal"
      },
      {
        "t": 1172.13,
        "text": "Past day 25: to the regional office",
        "tone": "gold"
      }
    ],
    "t0": 1124.1,
    "t1": 1189.19,
    "bell": {
      "t": 1124.1,
      "marks": [
        {
          "t": 1124.1,
          "z": 0,
          "text": "18"
        },
        {
          "t": 1124.1,
          "z": 1.645,
          "text": "x = ?",
          "sub": "z = 1.645",
          "to": 1146.73
        },
        {
          "t": 1146.73,
          "z": 1.645,
          "text": "24.58",
          "sub": "z = 1.645"
        }
      ],
      "shade": [
        {
          "t": 1124.1,
          "a": 1.645,
          "b": 3.3,
          "text": "5%",
          "tone": "coral",
          "tx": 2.25,
          "ty": 0.24
        }
      ]
    }
  },
  {
    "kind": "question",
    "heading": "Your Turn: Fastest 5% Cut-Off",
    "question": "Bottom 5% in lower tail: z = −1.645",
    "question2": "Mean = 18 days, SD = 4 days; below which day-mark?",
    "question2At": 1201.34,
    "hold": {
      "start": 1208.355,
      "end": 1218.36,
      "dur": 10.0
    },
    "revealAt": 1218.73,
    "answer": "1.645 × 4 = 6.58 days",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1224.3,
        "text": "18 − 6.58 = 11.42 days"
      },
      {
        "t": 1233.3,
        "text": "Under 11.42 days = Lucknow's fastest 5%"
      }
    ],
    "t0": 1189.19,
    "t1": 1254.48
  },
  {
    "kind": "cards",
    "heading": "5-Mark Case: Visakhapatnam Main ATM",
    "cards": [
      {
        "t": 1254.48,
        "label": "",
        "big": "ATM Profile",
        "tone": "teal",
        "sub": "Mean = ₹12 lakh, SD = ₹2.5 lakh",
        "sub2": "200 operating days (Murali, Aruna)",
        "sub2At": 1265.9
      },
      {
        "t": 1277.34,
        "label": "",
        "big": "Printed Table",
        "tone": "gold",
        "sub": "z = 0.80 → 0.2881",
        "sub2": "z = 1.20 → 0.3849",
        "sub2At": 1282.25,
        "sub3": "z = 1.645 → 0.4500",
        "sub3At": 1286.29
      }
    ],
    "t0": 1254.48,
    "t1": 1295.2
  }
];
