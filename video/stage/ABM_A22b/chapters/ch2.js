window.ABM_A22b_CHAPTERS = window.ABM_A22b_CHAPTERS || {};
window.ABM_A22b_CHAPTERS[2] = [
  {
    "kind": "calcSum",
    "heading": "Table 1: Recompute Z - C Row",
    "given": {
      "t": 484.08,
      "text": "Basic profits: X = 50, S2 = 0"
    },
    "steps": [
      {
        "t": 489.02,
        "text": "Y: Z = 50(0.5) + 0(1.5) = 25",
        "tone": "teal"
      },
      {
        "t": 499.2,
        "text": "Y: Z - C = 25 - 40 = -15",
        "tone": "teal"
      },
      {
        "t": 504.9,
        "text": "S1: 50(0.5) - 0 = +25 | X, S2 = 0",
        "tone": "gold"
      }
    ],
    "t0": 484.08,
    "t1": 516.2
  },
  {
    "kind": "table",
    "heading": "Can We Stop? Not Yet",
    "t0": 516.2,
    "t1": 530.58,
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
        "t": 516.2,
        "tone": "teal",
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
        "t": 516.2,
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
        "t": 516.2,
        "tone": "gold",
        "cells": [
          "Z − C",
          "0",
          "−15",
          "+25",
          "0",
          "2,500"
        ]
      },
      {
        "t": 528.3,
        "tone": "coral",
        "cells": [
          "Enters",
          "",
          "↑ Y",
          "",
          "",
          ""
        ]
      }
    ]
  },
  {
    "kind": "calcSum",
    "heading": "Iteration 2: Ratio Test on Column Y",
    "given": {
      "t": 530.58,
      "text": "Divide RHS by Column Y entry"
    },
    "steps": [
      {
        "t": 534.18,
        "text": "Row X: 50 / 0.5 = 100",
        "tone": "teal"
      },
      {
        "t": 538.52,
        "text": "Row S2: 60 / 1.5 = 40",
        "tone": "teal"
      },
      {
        "t": 543.16,
        "text": "40 < 100 → S2 leaves; pivot = 1.5",
        "tone": "gold"
      }
    ],
    "t0": 530.58,
    "t1": 551.04
  },
  {
    "kind": "calcSum",
    "heading": "Iteration 2: New Pivot Row (Row Y)",
    "given": {
      "t": 551.04,
      "text": "Divide S2 [0, 1.5, -0.5, 1 | 60] by 1.5"
    },
    "steps": [
      {
        "t": 556.28,
        "text": "X: 0 | Y: 1.5 / 1.5 = 1",
        "tone": "teal"
      },
      {
        "t": 561.86,
        "text": "S1: -0.5 / 1.5 = -1/3",
        "tone": "teal"
      },
      {
        "t": 566.28,
        "text": "S2: 1 / 1.5 = 2/3",
        "tone": "teal"
      },
      {
        "t": 569.3,
        "text": "RHS: 60 / 1.5 = 40",
        "tone": "gold"
      }
    ],
    "t0": 551.04,
    "t1": 572.8
  },
  {
    "kind": "calcSum",
    "heading": "Iteration 2: Update Row X",
    "given": {
      "t": 572.8,
      "text": "New X = Old X - 0.5 × New Row Y"
    },
    "steps": [
      {
        "t": 579.0,
        "text": "RHS: 50 - 0.5(40) = 30",
        "tone": "teal"
      },
      {
        "t": 583.06,
        "text": "S1: 1/2 - 0.5(-1/3) = 1/2 + 1/6",
        "tone": "teal"
      },
      {
        "t": 593.66,
        "text": "S1: 1/2 + 1/6 = 2/3",
        "tone": "teal"
      },
      {
        "t": 597.1,
        "text": "S2: 0 - 0.5(2/3) = -1/3",
        "tone": "gold"
      }
    ],
    "t0": 572.8,
    "t1": 602.12
  },
  {
    "kind": "calcSum",
    "heading": "Final Table: Z - C Optimality Test",
    "given": {
      "t": 602.12,
      "text": "Basic profits: X = 50, Y = 40"
    },
    "steps": [
      {
        "t": 608.68,
        "text": "X = 0 | Y = 0",
        "tone": "teal"
      },
      {
        "t": 611.58,
        "text": "S1: 50(2/3) + 40(-1/3) = 60/3 = +20",
        "tone": "teal"
      },
      {
        "t": 627.76,
        "text": "S2: 50(-1/3) + 40(2/3) = 30/3 = +10",
        "tone": "gold"
      }
    ],
    "t0": 602.12,
    "t1": 638.5
  },
  {
    "kind": "table",
    "heading": "The Final Table: No Negative Left",
    "t0": 638.5,
    "t1": 650.29,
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
        "t": 638.5,
        "tone": "teal",
        "cells": [
          "X",
          "1",
          "0",
          "2/3",
          "−1/3",
          "30"
        ]
      },
      {
        "t": 638.5,
        "tone": "teal",
        "cells": [
          "Y",
          "0",
          "1",
          "−1/3",
          "2/3",
          "40"
        ]
      },
      {
        "t": 639.0,
        "tone": "gold",
        "cells": [
          "Z − C",
          [
            640.3,
            "0"
          ],
          [
            641.3,
            "0"
          ],
          [
            642.0,
            "+20"
          ],
          [
            642.9,
            "+10"
          ],
          "3,100"
        ]
      }
    ]
  },
  {
    "kind": "calcSum",
    "heading": "Final Answer: Lucknow Loan Mix",
    "given": {
      "t": 650.29,
      "text": "X = 30 housing, Y = 40 MSME, S1 = S2 = 0"
    },
    "steps": [
      {
        "t": 665.01,
        "text": "Housing: 50 × 30 = 1,500",
        "tone": "teal"
      },
      {
        "t": 668.34,
        "text": "MSME: 40 × 40 = 1,600",
        "tone": "teal"
      },
      {
        "t": 671.77,
        "text": "Total Z = 3,100 (thousand)",
        "tone": "teal"
      },
      {
        "t": 674.61,
        "text": "Optimal profit = ₹31 lakh",
        "tone": "gold"
      }
    ],
    "t0": 650.29,
    "t1": 689.23
  },
  {
    "kind": "calcSum",
    "heading": "Shadow Prices & Duality Check",
    "given": {
      "t": 689.23,
      "text": "Z - C slacks: S1 = +20, S2 = +10"
    },
    "steps": [
      {
        "t": 696.29,
        "text": "1 extra credit hour = +₹20,000",
        "tone": "teal"
      },
      {
        "t": 703.73,
        "text": "1 extra audit hour = +₹10,000",
        "tone": "teal"
      },
      {
        "t": 707.29,
        "text": "20(100) + 10(110) = 2,000 + 1,100",
        "tone": "teal"
      },
      {
        "t": 723.61,
        "text": "= 3,100 (₹31 lakh) → Exact dual",
        "tone": "gold"
      }
    ],
    "t0": 689.23,
    "t1": 731.41
  },
  {
    "kind": "list",
    "heading": "Duality: The Partner Problem",
    "items": [
      {
        "t": 731.41,
        "text": "Every LP has a partner called the dual",
        "tone": "gold"
      },
      {
        "t": 734.27,
        "text": "Max profit primal ↔ Min cost dual",
        "tone": "teal"
      },
      {
        "t": 740.09,
        "text": "Limits ↔ shadow prices; profits ↔ limits",
        "tone": "coral"
      },
      {
        "t": 747.25,
        "text": "Both primal and dual give same final figure",
        "tone": "gold"
      }
    ],
    "t0": 731.41,
    "t1": 761.83
  },
  {
    "kind": "question",
    "heading": "Your Turn: Compute New Row S2",
    "question": "Cols: X1, X2, S1, S2 | RHS",
    "question2": "New pivot row (X1): 1, 0.5, 0.25, 0 | 20",
    "question2At": 769.03,
    "question3": "Old row S2: 3, 5, 0, 1 | 90",
    "question3At": 779.07,
    "question4": "Compute the new row S2 (Old S2 - 3 × pivot)",
    "question4At": 786.39,
    "hold": {
      "start": 791.974,
      "end": 823.97,
      "dur": 32.0
    },
    "revealAt": 826.71,
    "answer": "3 × pivot: 3, 1.5, 0.75, 0 | 60",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 835.09,
        "text": "X1: 0 | X2: 3.5 | S1: -0.75 | S2: 1"
      },
      {
        "t": 852.41,
        "text": "RHS: 90 - 60 = 30"
      }
    ],
    "t0": 761.83,
    "t1": 864.91
  },
  {
    "kind": "question",
    "heading": "Your Turn: Read a Finished Table",
    "question": "X1 = 25 (₹40,000 each) | X2 = 15 (₹30,000)",
    "question2": "Z - C: X1 = 0, X2 = 0, S1 = +15, S2 = +8",
    "question2At": 873.57,
    "question3": "Optimal? Total profit? One extra hour of resource 1?",
    "question3At": 883.35,
    "hold": {
      "start": 890.564,
      "end": 920.56,
      "dur": 30.0
    },
    "revealAt": 922.19,
    "answer": "Optimal: all Z - C entries ≥ 0",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 928.79,
        "text": "Z = 40(25) + 30(15) = 1,450 = ₹14.5 lakh"
      },
      {
        "t": 943.29,
        "text": "S1 = +15 → ₹15,000 per extra hour"
      }
    ],
    "t0": 864.91,
    "t1": 952.5
  },
  {
    "kind": "list",
    "heading": "A Finished Table Can Carry a Message",
    "items": [
      {
        "t": 952.5,
        "text": "Past exams test three special messages",
        "tone": "gold"
      }
    ],
    "t0": 952.5,
    "t1": 960.69
  },
  {
    "kind": "cards",
    "heading": "Three Special Table Messages",
    "cards": [
      {
        "t": 960.69,
        "label": "",
        "big": "Infeasible",
        "tone": "coral",
        "sub": "Artificial variable in basis (> 0)",
        "sub2": "Limits conflict; no feasible answer",
        "sub2At": 968.87
      },
      {
        "t": 974.23,
        "label": "",
        "big": "Multiple Opt.",
        "tone": "gold",
        "sub": "Non-basic variable has 0 in Z - C",
        "sub2": "Another plan gives same max profit",
        "sub2At": 980.67
      },
      {
        "t": 986.35,
        "label": "",
        "big": "Degeneracy",
        "tone": "coral",
        "sub": "Basic variable has value = 0",
        "sub2": "Caused by a tie in the ratio test",
        "sub2At": 992.05
      }
    ],
    "t0": 960.69,
    "t1": 1004.71
  },
  {
    "kind": "cards",
    "heading": "Case: Nagavali Bank, Srikakulam",
    "cards": [
      {
        "t": 1004.71,
        "label": "",
        "big": "Loan Batches",
        "tone": "teal",
        "sub": "Srinivas, Kavitha, Ramesh",
        "sub2": "X1 (Crop): ₹60,000 each",
        "sub2At": 1007.49,
        "sub3": "X2 (Farm equip): ₹44,000 each",
        "sub3At": 1018.95
      },
      {
        "t": 1023.95,
        "label": "",
        "big": "Weekly Limits",
        "tone": "gold",
        "sub": "Inspection: 4X1 + 2X2 ≤ 80 h",
        "sub2": "Appraisal: 3X1 + 5X2 ≤ 90 h",
        "sub2At": 1031.75,
        "sub3": "X1 ≥ 0, X2 ≥ 0",
        "sub3At": 1039.03
      }
    ],
    "t0": 1004.71,
    "t1": 1042.43
  }
];
