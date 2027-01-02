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
        "sub3": "z = 1.50 -> 0.4332 (tail: 0.5 − area)",
        "sub3At": 533.38
      },
      {
        "t": 542.4,
        "label": "",
        "big": "Far-Left Table",
        "tone": "gold",
        "sub": "Cumulative area from −∞ up to z",
        "sub2": "Row z = 0 shows 0.5 -> far-left table",
        "sub2At": 555.06,
        "sub3": "z = 1.50 -> 0.9332 (left half included)",
        "sub3At": 558.9
      }
    ],
    "t0": 510.32,
    "t1": 579.26
  },
  {
    "kind": "cards",
    "heading": "Trap: Centre Slice vs Upper Tail",
    "cards": [
      {
        "t": 579.26,
        "label": "",
        "big": "43.32% Wrong",
        "tone": "coral",
        "sub": "Commonest exam slip on centre-to-z tables",
        "sub2": "0.4332 is NOT the share breaching 24 days",
        "sub2At": 584.74,
        "sub3": "0.4332 is only the slice from 18 to 24",
        "sub3At": 609.58
      },
      {
        "t": 598.7,
        "label": "",
        "big": "Sketch First",
        "tone": "teal",
        "sub": "Draw bell: 18 at z = 0, 24 at z = +1.5",
        "sub2": "Breaching 24 days = tiny upper right tail",
        "sub2At": 617.22,
        "sub3": "Right half = 0.5000 -> subtract slice",
        "sub3At": 628.32
      }
    ],
    "t0": 579.26,
    "t1": 639.79
  },
  {
    "kind": "calcSum",
    "heading": "Upper Tail: Share Passing 24 Days",
    "given": {
      "t": 639.79,
      "text": "z = +1.50, centre slice = 0.4332"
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
    "t1": 695.24
  },
  {
    "kind": "calcSum",
    "heading": "Lower Tail: Faster Than 12 Days",
    "given": {
      "t": 695.24,
      "text": "x = 12 days -> z = −1.50 (mirror of +1.50)"
    },
    "steps": [
      {
        "t": 704.41,
        "text": "Centre slice (12 to 18) = 0.4332",
        "tone": "teal"
      },
      {
        "t": 718.03,
        "text": "0.5000 − 0.4332 = 0.0668 (6.68%)",
        "tone": "teal"
      },
      {
        "t": 734.41,
        "text": "Negative z never gives negative chance",
        "tone": "teal"
      },
      {
        "t": 739.75,
        "text": "Look up |z|, sketch left, 0.5 − area",
        "tone": "gold"
      }
    ],
    "t0": 695.24,
    "t1": 747.32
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
    "kind": "calcSum",
    "heading": "Across Zero: Between 14 and 24 Days",
    "given": {
      "t": 817.32,
      "text": "μ = 18, σ = 4; find share from 14 to 24 days"
    },
    "steps": [
      {
        "t": 827.89,
        "text": "14 days -> z = −1.00 -> area 0.3413",
        "tone": "teal"
      },
      {
        "t": 840.2,
        "text": "24 days -> z = +1.50 -> area 0.4332",
        "tone": "teal"
      },
      {
        "t": 854.65,
        "text": "Opposite sides of 18 -> ADD slices",
        "tone": "teal"
      },
      {
        "t": 861.93,
        "text": "0.3413 + 0.4332 = 0.7745 (77.45%)",
        "tone": "gold"
      }
    ],
    "t0": 817.32,
    "t1": 879.79
  },
  {
    "kind": "calcSum",
    "heading": "Same Side: Watch-List 20 to 24 Days",
    "given": {
      "t": 879.79,
      "text": "μ = 18, σ = 4; both 20 and 24 above mean"
    },
    "steps": [
      {
        "t": 887.53,
        "text": "20 days -> z = +0.50 -> area 0.1915",
        "tone": "teal"
      },
      {
        "t": 898.53,
        "text": "24 days -> z = +1.50 -> area 0.4332",
        "tone": "teal"
      },
      {
        "t": 923.15,
        "text": "Same side -> 0.4332 − 0.1915 = 0.2417",
        "tone": "teal"
      },
      {
        "t": 949.22,
        "text": "Rule: 0.5 − tail | add across | sub same",
        "tone": "gold"
      }
    ],
    "t0": 879.79,
    "t1": 967.88
  },
  {
    "kind": "question",
    "heading": "Your Turn: Between 13 and 22 Days",
    "question": "Mean = 18 days, SD = 4 days; share from 13 to 22 days?",
    "question2": "Table: z = 1.25 -> 0.3944; z = 1.00 -> 0.3413",
    "question2At": 976.98,
    "hold": {
      "start": 985.205,
      "end": 1000.21,
      "dur": 15.0
    },
    "revealAt": 1000.6,
    "answer": "13 days -> z = −1.25 (area 0.3944)",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1011.74,
        "text": "22 days -> z = +1.00 (area 0.3413)"
      },
      {
        "t": 1022.93,
        "text": "Across 18 -> 0.3944 + 0.3413 = 73.57%"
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
    "kind": "list",
    "heading": "Working Backwards: Slowest 5% Cut-Off",
    "items": [
      {
        "t": 1060.52,
        "text": "Flipped: percentage (5% upper tail) -> day x",
        "tone": "gold"
      },
      {
        "t": 1073.04,
        "text": "Upper tail = 0.0500; centre = 0.50 − 0.05 = 0.45",
        "tone": "teal"
      },
      {
        "t": 1093.99,
        "text": "Table area 0.4500 -> z = +1.645 (one-tailed 5%)",
        "tone": "coral"
      },
      {
        "t": 1111.12,
        "text": "Reverse formula: x = μ + (z × σ)",
        "tone": "gold"
      }
    ],
    "t0": 1060.52,
    "t1": 1124.1
  },
  {
    "kind": "calcSum",
    "heading": "Reverse Sum: Exact Day for Slowest 5%",
    "given": {
      "t": 1124.1,
      "text": "Multiply z × σ FIRST, then add μ"
    },
    "steps": [
      {
        "t": 1135.08,
        "text": "1.645 × 4 = 6.58 (hit = first)",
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
        "text": "Past day 25 -> regional escalation",
        "tone": "gold"
      }
    ],
    "t0": 1124.1,
    "t1": 1189.19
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
        "sub": "Mean = ₹ 12 lakh, SD = ₹ 2.5 lakh",
        "sub2": "200 operating days (Murali, Aruna)",
        "sub2At": 1265.9
      },
      {
        "t": 1277.34,
        "label": "",
        "big": "Printed Table",
        "tone": "gold",
        "sub": "z = 0.80 -> 0.2881",
        "sub2": "z = 1.20 -> 0.3849",
        "sub2At": 1282.25,
        "sub3": "z = 1.645 -> 0.4500",
        "sub3At": 1286.29
      }
    ],
    "t0": 1254.48,
    "t1": 1295.2
  }
];
