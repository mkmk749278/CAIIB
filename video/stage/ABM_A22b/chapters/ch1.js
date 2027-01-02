window.ABM_A22b_CHAPTERS = window.ABM_A22b_CHAPTERS || {};
window.ABM_A22b_CHAPTERS[1] = [
  {
    "kind": "calcSum",
    "heading": "Idle Hours Get a Name: Slack",
    "given": {
      "t": 0.5,
      "text": "Ujjain legal desk: 80 hours available"
    },
    "steps": [
      {
        "t": 6.68,
        "text": "Gold 10 h + Vehicle 60 h = 70 h",
        "tone": "teal"
      },
      {
        "t": 10.91,
        "text": "80 - 70 = 10 hours unused",
        "tone": "teal"
      },
      {
        "t": 16.34,
        "text": "Unused hours = Slack (S)",
        "tone": "teal"
      },
      {
        "t": 20.44,
        "text": "Used + Slack = 80 (exact equation)",
        "tone": "gold"
      }
    ],
    "t0": 0,
    "t1": 26.2
  },
  {
    "kind": "cards",
    "heading": "Simplex: Lucknow Loan Mix",
    "cards": [
      {
        "t": 26.2,
        "label": "",
        "big": "Why Simplex?",
        "tone": "teal",
        "sub": "Built on slack → exact equations",
        "sub2": "Works for 4+ products (unlike graphs)",
        "sub2At": 30.66,
        "sub3": "Exam: 5-mark case on table steps",
        "sub3At": 35.04,
        "sub4": "Slack · who enters · who leaves · profit",
        "sub4At": 40.5
      },
      {
        "t": 50.26,
        "label": "",
        "big": "Lucknow Data",
        "tone": "gold",
        "sub": "Alka, Dheeraj, Farooq (Lucknow)",
        "sub2": "X: ₹50,000 | Y: ₹40,000",
        "sub2At": 63.72,
        "sub3": "Credit ≤ 100 h | Audit ≤ 110 h",
        "sub3At": 72.02
      }
    ],
    "t0": 26.2,
    "t1": 77.94
  },
  {
    "kind": "list",
    "heading": "Step 1: Standard Form Equations",
    "items": [
      {
        "t": 77.94,
        "text": "Add slack to turn ≤ into exact =",
        "tone": "gold"
      },
      {
        "t": 85.78,
        "text": "Credit: 2X + Y + S1 = 100 (S1 = idle credit)",
        "tone": "teal"
      },
      {
        "t": 95.6,
        "text": "Audit: X + 2Y + S2 = 110 (S2 = idle audit)",
        "tone": "coral"
      },
      {
        "t": 105.2,
        "text": "How much profit does slack earn?",
        "tone": "teal"
      },
      {
        "t": 111.5,
        "text": "Slack profit = ₹0 → Z = 50X + 40Y + 0S1 + 0S2",
        "tone": "gold"
      }
    ],
    "t0": 77.94,
    "t1": 122.5
  },
  {
    "kind": "cards",
    "heading": "Constraint Types & Big M Method",
    "cards": [
      {
        "t": 122.5,
        "label": "",
        "big": "≤ Constraint",
        "tone": "teal",
        "sub": "Add slack (+S) for unused hours"
      },
      {
        "t": 128.7,
        "label": "",
        "big": "≥ Constraint",
        "tone": "gold",
        "sub": "Subtract surplus (-S) + add artificial",
        "sub2": "Exact (=): add artificial variable only",
        "sub2At": 136.36
      },
      {
        "t": 140.36,
        "label": "",
        "big": "Big M Method",
        "tone": "coral",
        "sub": "Artificial = helper; must leave answer",
        "sub2": "Profit: -M | Cost: +M",
        "sub2At": 145.32,
        "sub3": "Table pushes it out (Big M method)",
        "sub3At": 155.42
      }
    ],
    "t0": 122.5,
    "t1": 160.76
  },
  {
    "kind": "list",
    "heading": "Step 2: Starting Table at Origin",
    "items": [
      {
        "t": 160.76,
        "text": "Simplex always starts at origin: X = 0, Y = 0",
        "tone": "gold"
      },
      {
        "t": 169.06,
        "text": "S1 = 100, S2 = 110, Total profit Z = 0",
        "tone": "teal"
      },
      {
        "t": 180.8,
        "text": "Starting basis (active): S1 and S2",
        "tone": "coral"
      }
    ],
    "t0": 160.76,
    "t1": 180.3
  },
  {
    "kind": "table",
    "heading": "The First Table: Only Slack in the Basis",
    "t0": 180.3,
    "t1": 200.64,
    "head": [
      "Basis",
      "X",
      "Y",
      "S1",
      "S2",
      "RHS"
    ],
    "rows": [
      {
        "t": 180.5,
        "tone": "gold",
        "cells": [
          "S1",
          "2",
          "1",
          "1",
          "0",
          "100"
        ]
      },
      {
        "t": 183.0,
        "tone": "teal",
        "cells": [
          "S2",
          "1",
          "2",
          "0",
          "1",
          "110"
        ]
      },
      {
        "t": 189.9,
        "tone": "coral",
        "cells": [
          "Z − C",
          [
            190.4,
            "?"
          ],
          [
            190.4,
            "?"
          ],
          [
            190.4,
            "?"
          ],
          [
            190.4,
            "?"
          ],
          [
            190.4,
            "0"
          ]
        ]
      }
    ]
  },
  {
    "kind": "cards",
    "heading": "Two Sign Habits for Bottom Row",
    "cards": [
      {
        "t": 200.64,
        "label": "",
        "big": "Z - C (Used)",
        "tone": "teal",
        "sub": "Enter: most negative column",
        "sub2": "Stop: all entries ≥ 0",
        "sub2At": 210.28,
        "sub3": "We use Z - C for Lucknow",
        "sub3At": 230.52
      },
      {
        "t": 213.9,
        "label": "",
        "big": "C - Z (Flipped)",
        "tone": "gold",
        "sub": "Enter: largest positive column",
        "sub2": "Stop: all entries ≤ 0",
        "sub2At": 221.84,
        "sub3": "Check exam table sign first",
        "sub3At": 225.34
      }
    ],
    "t0": 200.64,
    "t1": 234.08
  },
  {
    "kind": "list",
    "heading": "Step 3: Entering Column (Pivot Column)",
    "items": [
      {
        "t": 234.08,
        "text": "C = unit profit; Z = profit given up",
        "tone": "gold"
      },
      {
        "t": 240.5,
        "text": "Start: Z = 0 everywhere (only idle hours)",
        "tone": "teal"
      }
    ],
    "t0": 234.08,
    "t1": 247.0
  },
  {
    "kind": "table",
    "heading": "Step 3: Who Enters? Most Negative",
    "t0": 247.0,
    "t1": 275.32,
    "head": [
      "Basis",
      "X",
      "Y",
      "S1",
      "S2",
      "RHS"
    ],
    "rows": [
      {
        "t": 247.0,
        "tone": "gold",
        "cells": [
          "S1",
          "2",
          "1",
          "1",
          "0",
          "100"
        ]
      },
      {
        "t": 247.0,
        "tone": "gold",
        "cells": [
          "S2",
          "1",
          "2",
          "0",
          "1",
          "110"
        ]
      },
      {
        "t": 247.3,
        "tone": "teal",
        "cells": [
          "Z − C",
          [
            249.0,
            "−50"
          ],
          [
            251.0,
            "−40"
          ],
          [
            253.5,
            "0"
          ],
          [
            255.4,
            "0"
          ],
          "0"
        ]
      },
      {
        "t": 264.0,
        "tone": "coral",
        "cells": [
          "Enters",
          "↑ X",
          "",
          "",
          "",
          ""
        ]
      }
    ]
  },
  {
    "kind": "calcSum",
    "heading": "Step 4: Departing Row (Ratio Test)",
    "given": {
      "t": 275.32,
      "text": "Min positive ratio = RHS / pivot col entry"
    },
    "steps": [
      {
        "t": 282.56,
        "text": "Row S1: 100 / 2 = 50",
        "tone": "teal"
      },
      {
        "t": 288.02,
        "text": "Row S2: 110 / 1 = 110",
        "tone": "teal"
      },
      {
        "t": 295.7,
        "text": "50 < 110 (credit runs out first)",
        "tone": "teal"
      },
      {
        "t": 302.28,
        "text": "S1 leaves; pivot element = 2",
        "tone": "gold"
      }
    ],
    "t0": 275.32,
    "t1": 309.92
  },
  {
    "kind": "list",
    "heading": "Ratio Test Warning: Zero & Negatives",
    "items": [
      {
        "t": 309.92,
        "text": "Never divide by 0 or a negative number",
        "tone": "gold"
      },
      {
        "t": 316.7,
        "text": "Ignore rows with entry ≤ 0 in pivot col",
        "tone": "teal"
      },
      {
        "t": 320.74,
        "text": "All entries ≤ 0 → Unbounded solution",
        "tone": "coral"
      }
    ],
    "t0": 309.92,
    "t1": 329.54
  },
  {
    "kind": "question",
    "heading": "Your Turn: Quick Ratio Test",
    "question": "S1: entry 4, RHS 80 | S2: entry -2, RHS 60",
    "question2": "S3: entry 3, RHS 90",
    "question2At": 330.76,
    "question3": "Which row leaves, and what is the min ratio?",
    "question3At": 343.84,
    "hold": {
      "start": 347.15,
      "end": 359.15,
      "dur": 12.0
    },
    "revealAt": 360.88,
    "answer": "Skip S2: -2 is negative (do not divide!)",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 374.22,
        "text": "Row S1: 80 / 4 = 20"
      },
      {
        "t": 378.54,
        "text": "Row S3: 90 / 3 = 30"
      },
      {
        "t": 382.8,
        "text": "Min positive ratio = 20 → Row S1 leaves"
      }
    ],
    "t0": 329.54,
    "t1": 398.72
  },
  {
    "kind": "calcSum",
    "heading": "Step 5a: New Pivot Row (Row X)",
    "given": {
      "t": 398.72,
      "text": "Divide old S1 [2, 1, 1, 0 | 100] by 2"
    },
    "steps": [
      {
        "t": 407.56,
        "text": "X: 2 / 2 = 1 | Y: 1 / 2 = 0.5",
        "tone": "teal"
      },
      {
        "t": 414.14,
        "text": "S1: 1 / 2 = 0.5 | S2: 0 / 2 = 0",
        "tone": "teal"
      },
      {
        "t": 419.82,
        "text": "RHS: 100 / 2 = 50",
        "tone": "gold"
      }
    ],
    "t0": 398.72,
    "t1": 429.5
  },
  {
    "kind": "calcSum",
    "heading": "Step 5b: Update Row S2 & Corner 2",
    "given": {
      "t": 429.5,
      "text": "New S2 = Old S2 - 1 × New Row X"
    },
    "steps": [
      {
        "t": 445.88,
        "text": "X: 1 - 1 = 0 | Y: 2 - 0.5 = 1.5",
        "tone": "teal"
      },
      {
        "t": 450.93,
        "text": "S1: 0 - 0.5 = -0.5 | S2: 1 - 0 = 1",
        "tone": "teal"
      },
      {
        "t": 456.6,
        "text": "RHS: 110 - 50 = 60",
        "tone": "gold"
      }
    ],
    "t0": 429.5,
    "t1": 463.0
  },
  {
    "kind": "table",
    "heading": "Table 1: The Second Corner",
    "t0": 463.0,
    "t1": 484.08,
    "head": [
      "Basis",
      "X",
      "Y",
      "S1",
      "S2",
      "RHS"
    ],
    "rows": [
      {
        "t": 463.2,
        "tone": "gold",
        "cells": [
          "X",
          "1",
          "0.5",
          "0.5",
          "0",
          "50"
        ]
      },
      {
        "t": 466.9,
        "tone": "teal",
        "cells": [
          "S2",
          "0",
          "1.5",
          "−0.5",
          "1",
          "60"
        ]
      },
      {
        "t": 469.1,
        "tone": "coral",
        "cells": [
          "Profit",
          "50 × 50",
          "= 2,500",
          "",
          "",
          [
            475.0,
            "₹25 lakh"
          ]
        ]
      }
    ]
  }
];
