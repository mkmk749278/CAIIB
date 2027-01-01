window.ABM_A02_CHAPTERS = window.ABM_A02_CHAPTERS || {};
window.ABM_A02_CHAPTERS[3] = [
  {
    "t0": 443.0,
    "kind": "trap",
    "heading": "Spot the Outlier Early",
    "trapLabel": "OUTLIER",
    "bad": "41 loans ₹12L–₹48L · 1 loan ₹90L",
    "good": "Put ₹90L in footnote · Group ₹12L–₹48L",
    "goodAt": 480.08,
    "foot": {
      "t": 461.18,
      "text": "One extreme value bends the table",
      "tone": "coral"
    },
    "beats": [
      445.41,
      454.51,
      463.96,
      468.93,
      473.36,
      478.0,
      487.53
    ],
    "subBeats": [
      {
        "t": 451.0,
        "text": "41 loans sit within ₹12L–₹48L",
        "tone": "gold"
      },
      {
        "t": 459.0,
        "text": "One lone file sits at ₹90L",
        "tone": "teal"
      },
      {
        "t": 467.0,
        "text": "Outlier: ₹90L far beyond ₹48L",
        "tone": "gold"
      },
      {
        "t": 475.0,
        "text": "Spot outliers early before grouping data",
        "tone": "teal"
      },
      {
        "t": 483.0,
        "text": "Move ₹90L exception into the footnote",
        "tone": "gold"
      },
      {
        "t": 491.0,
        "text": "Group ₹12L–₹48L into six equal classes",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 495.44,
    "kind": "calcSum",
    "heading": "Class Width · Worked Sum",
    "given": {
      "t": 495.44,
      "text": "Width = (Highest − Lowest) ÷ Classes"
    },
    "steps": [
      {
        "t": 508.42,
        "text": "Range = 48 − 12 = ₹36 lakh",
        "tone": "neutral"
      },
      {
        "t": 515.8,
        "text": "Width = 36 ÷ 6 = ₹6 lakh",
        "tone": "teal"
      },
      {
        "t": 525.84,
        "text": "Check: 12 + (6 × 6) = 48",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 508.42,
      "presses": [
        {
          "t": 509.42,
          "k": "4"
        },
        {
          "t": 509.7,
          "k": "8"
        },
        {
          "t": 509.98,
          "k": "−"
        },
        {
          "t": 510.26,
          "k": "1"
        },
        {
          "t": 510.54,
          "k": "2"
        },
        {
          "t": 510.82,
          "k": "="
        },
        {
          "t": 517.3,
          "k": "÷"
        },
        {
          "t": 517.58,
          "k": "6"
        },
        {
          "t": 517.86,
          "k": "="
        }
      ]
    },
    "beats": [
      496.31,
      502.51,
      509.784,
      512.514,
      514.8,
      516.68,
      519.38,
      521.8,
      524.11,
      530.51,
      536.8,
      541.03
    ],
    "subBeats": [
      {
        "t": 503.44,
        "text": "Class width = Range ÷ Number of classes",
        "tone": "gold"
      },
      {
        "t": 533.84,
        "text": "Check: 12 + (6 × 6) = 48",
        "tone": "teal"
      },
      {
        "t": 541.84,
        "text": "Six slabs of ₹6L cover core loans",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 544.34,
    "kind": "calcSum",
    "heading": "Your Turn · Class Width",
    "given": {
      "t": 544.34,
      "text": "Lowest ₹22k · Highest ₹46k · 6 classes"
    },
    "prompt": {
      "t": 546.34,
      "text": "Find the class width",
      "until": 569.76
    },
    "hold": {
      "start": 559.51,
      "end": 569.51,
      "dur": 10.0
    },
    "steps": [
      {
        "t": 569.76,
        "text": "Range = 46 − 22 = 24k",
        "tone": "neutral"
      },
      {
        "t": 573.08,
        "text": "Width = 24 ÷ 6 = ₹4,000",
        "tone": "teal"
      },
      {
        "t": 585.1,
        "text": "Flip: Classes = Range ÷ Width",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 569.76,
      "presses": [
        {
          "t": 570.76,
          "k": "4"
        },
        {
          "t": 571.04,
          "k": "6"
        },
        {
          "t": 571.32,
          "k": "−"
        },
        {
          "t": 571.6,
          "k": "2"
        },
        {
          "t": 571.88,
          "k": "2"
        },
        {
          "t": 572.16,
          "k": "="
        },
        {
          "t": 573.76,
          "k": "÷"
        },
        {
          "t": 574.04,
          "k": "6"
        },
        {
          "t": 574.32,
          "k": "="
        }
      ]
    },
    "beats": [
      545.26,
      552.18,
      558.81,
      571.79,
      574.92,
      577.47,
      581.8,
      590.96
    ],
    "subBeats": [
      {
        "t": 552.34,
        "text": "Balances ₹22k to ₹46k, six classes",
        "tone": "gold"
      },
      {
        "t": 582.32,
        "text": "Check: 22 + (6 × 4) = 46",
        "tone": "teal"
      },
      {
        "t": 593.1,
        "text": "Number of classes = Range ÷ Width",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 597.48,
    "kind": "cards",
    "heading": "Class Limits · Where Does Age 50 Go?",
    "cards": [
      {
        "t": 597.48,
        "label": "Class Limits",
        "big": "Lower → Upper",
        "sub": "Start & end of each class",
        "sub2": "Borrower age = exactly 50 years",
        "sub2At": 609.22,
        "tone": "gold"
      }
    ],
    "beats": [
      601.16,
      607.3,
      611.94,
      616.68
    ],
    "subBeats": [
      {
        "t": 605.48,
        "text": "Lower limit starts; upper limit ends",
        "tone": "gold"
      },
      {
        "t": 613.48,
        "text": "Where does age 50 exactly belong?",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 618.487,
    "kind": "cards",
    "heading": "Exclusive vs Inclusive Classes",
    "cards": [
      {
        "t": 618.487,
        "label": "Upper Repeats",
        "big": "Exclusive",
        "sub": "30–40, 40–50, 50–60",
        "sub2": "50 moves into 50–60",
        "sub2At": 656.347,
        "tone": "coral"
      },
      {
        "t": 670.227,
        "label": "Gap of 1",
        "big": "Inclusive",
        "sub": "31–40 · 0–4, 5–9",
        "sub2": "Both ends stay inside",
        "sub2At": 688.887,
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 709.687,
      "text": "Exclusive kicks upper up · Inclusive keeps both",
      "tone": "gold"
    },
    "beats": [
      623.477,
      629.937,
      632.027,
      635.837,
      645.927,
      654.607,
      656.837,
      661.337,
      667.787,
      673.317,
      679.437,
      684.187,
      687.507,
      689.917,
      693.873,
      699.313,
      705.807,
      713.367
    ],
    "subBeats": [
      {
        "t": 626.487,
        "text": "Exclusive: upper limit repeats in next class",
        "tone": "gold"
      },
      {
        "t": 634.487,
        "text": "Upper limit is excluded from lower class",
        "tone": "teal"
      },
      {
        "t": 642.487,
        "text": "Highest value stays in the last class",
        "tone": "gold"
      },
      {
        "t": 650.487,
        "text": "Add a note for the top boundary",
        "tone": "teal"
      },
      {
        "t": 658.487,
        "text": "Exclusive 40–50 and 50–60: place age 50",
        "tone": "gold"
      },
      {
        "t": 666.487,
        "text": "Age 50 moves into the 50–60 class",
        "tone": "teal"
      },
      {
        "t": 678.227,
        "text": "Inclusive: upper limit does not repeat",
        "tone": "gold"
      },
      {
        "t": 686.227,
        "text": "Both ends stay inside the same class",
        "tone": "teal"
      },
      {
        "t": 694.227,
        "text": "Trap: 0–4, 5–9, 10–14 has gaps",
        "tone": "gold"
      },
      {
        "t": 702.227,
        "text": "Gap of 1 means always inclusive",
        "tone": "teal"
      },
      {
        "t": 710.227,
        "text": "Exclusive pushes upper up; Inclusive keeps both",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 717.527,
    "kind": "calcSum",
    "heading": "True Boundaries (Actual Limits)",
    "given": {
      "t": 717.527,
      "text": "Inclusive: 31–40, 41–50 · Gap = 1"
    },
    "steps": [
      {
        "t": 731.827,
        "text": "Adjustment = 1 ÷ 2 = 0.5",
        "tone": "gold"
      },
      {
        "t": 751.287,
        "text": "Boundaries: 30.5–40.5, 40.5–50.5",
        "tone": "teal"
      },
      {
        "t": 766.607,
        "text": "True width = 10 (not 9!)",
        "tone": "coral"
      }
    ],
    "calc": {
      "t": 731.827,
      "presses": [
        {
          "t": 734.827,
          "k": "1"
        },
        {
          "t": 735.107,
          "k": "÷"
        },
        {
          "t": 735.387,
          "k": "2"
        },
        {
          "t": 735.667,
          "k": "="
        },
        {
          "t": 767.607,
          "k": "4"
        },
        {
          "t": 767.887,
          "k": "0"
        },
        {
          "t": 768.167,
          "k": "."
        },
        {
          "t": 768.447,
          "k": "5"
        },
        {
          "t": 768.727,
          "k": "−"
        },
        {
          "t": 769.007,
          "k": "3"
        },
        {
          "t": 769.287,
          "k": "0"
        },
        {
          "t": 769.567,
          "k": "."
        },
        {
          "t": 769.847,
          "k": "5"
        },
        {
          "t": 770.127,
          "k": "="
        }
      ]
    },
    "beats": [
      722.797,
      730.037,
      735.557,
      745.257,
      753.987,
      760.887,
      765.537,
      770.177,
      780.77,
      791.06
    ],
    "subBeats": [
      {
        "t": 725.527,
        "text": "Age 40.4 falls in the 40–41 gap",
        "tone": "gold"
      },
      {
        "t": 743.667,
        "text": "Adjustment = (41 − 40) ÷ 2 = 0.5",
        "tone": "teal"
      },
      {
        "t": 759.287,
        "text": "31–40 becomes 30.5–40.5; gap vanishes",
        "tone": "gold"
      },
      {
        "t": 778.127,
        "text": "True width: 40.5 − 30.5 = 10",
        "tone": "teal"
      },
      {
        "t": 786.127,
        "text": "Check: 31 through 40 counts 10 integers",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 795.287,
    "kind": "calcSum",
    "heading": "Class Mark (Midpoint)",
    "given": {
      "t": 795.287,
      "text": "Midpoint = (Lower + Upper) ÷ 2"
    },
    "steps": [
      {
        "t": 818.487,
        "text": "40–50L: (40 + 50) ÷ 2 = ₹45 lakh",
        "tone": "teal"
      },
      {
        "t": 831.307,
        "text": "Check: 40 + 5 = ₹45 lakh",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 818.487,
      "presses": [
        {
          "t": 820.487,
          "k": "4"
        },
        {
          "t": 820.767,
          "k": "0"
        },
        {
          "t": 821.047,
          "k": "+"
        },
        {
          "t": 821.327,
          "k": "5"
        },
        {
          "t": 821.607,
          "k": "0"
        },
        {
          "t": 821.887,
          "k": "="
        },
        {
          "t": 822.167,
          "k": "÷"
        },
        {
          "t": 822.447,
          "k": "2"
        },
        {
          "t": 822.727,
          "k": "="
        }
      ]
    },
    "beats": [
      799.037,
      810.657,
      821.167,
      825.367,
      827.697,
      830.247,
      834.567
    ],
    "subBeats": [
      {
        "t": 803.287,
        "text": "Grouping causes loss of exact figures",
        "tone": "gold"
      },
      {
        "t": 811.287,
        "text": "Class mark represents the whole row",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 838.467,
    "kind": "calcSum",
    "heading": "Your Turn · Class Mark",
    "given": {
      "t": 838.467,
      "text": "Inclusive age class: 21 to 30"
    },
    "prompt": {
      "t": 839.967,
      "text": "Find its class mark",
      "until": 855.867
    },
    "hold": {
      "start": 845.617,
      "end": 855.617,
      "dur": 10.0
    },
    "steps": [
      {
        "t": 855.867,
        "text": "(21 + 30) ÷ 2 = 25.5 years",
        "tone": "teal"
      },
      {
        "t": 862.787,
        "text": "Boundaries (20.5 + 30.5) ÷ 2 = 25.5",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 855.867,
      "presses": [
        {
          "t": 856.367,
          "k": "2"
        },
        {
          "t": 856.647,
          "k": "1"
        },
        {
          "t": 856.927,
          "k": "+"
        },
        {
          "t": 857.207,
          "k": "3"
        },
        {
          "t": 857.487,
          "k": "0"
        },
        {
          "t": 857.767,
          "k": "="
        },
        {
          "t": 858.047,
          "k": "÷"
        },
        {
          "t": 858.327,
          "k": "2"
        },
        {
          "t": 858.607,
          "k": "="
        }
      ]
    },
    "beats": [
      839.317,
      842.227,
      844.827,
      856.937,
      859.817,
      866.267
    ]
  },
  {
    "t0": 870.507,
    "kind": "question",
    "heading": "Quick Check · Exclusive Counting",
    "question": "Exclusive 20–30, 30–40. Values: 20, 24, 29, 30, 30. How many in 20–30?",
    "hold": {
      "start": 890.407,
      "end": 897.407,
      "dur": 7.0
    },
    "revealAt": 897.687,
    "answer": "3 values (20, 24, 29) · 30s move up",
    "answerTone": "teal",
    "beats": [
      870.977,
      875.687,
      882.207,
      887.917,
      899.387,
      904.247
    ],
    "subBeats": [
      {
        "t": 878.507,
        "text": "Exclusive 20–30, 30–40: five loan values",
        "tone": "gold"
      },
      {
        "t": 886.507,
        "text": "Count how many fit in 20–30",
        "tone": "teal"
      }
    ]
  }
];
