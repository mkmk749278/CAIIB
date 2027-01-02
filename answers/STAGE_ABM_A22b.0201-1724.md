Boards for ABM_A22b (Simplex Method in Linear Programming), sentences 1 to 211.

```json
[
  {
    "kind": "sum",
    "heading": "Idle Hours Get a Name: Slack",
    "given": [1, "Ujjain legal desk: 80 hours available"],
    "steps": [
      [3, "Gold 10 h + Vehicle 60 h = 70 h"],
      [4, "80 - 70 = 10 hours unused"],
      [5, "Unused hours = Slack (S)"],
      [6, "Used + Slack = 80 (exact equation)"]
    ]
  },
  {
    "kind": "cards",
    "heading": "Simplex: Lucknow Loan Mix",
    "cards": [
      {
        "big": "Why Simplex?",
        "tone": "teal",
        "facts": [
          [7, "Built on slack -> exact equations"],
          [8, "Works for 4+ products (unlike graphs)"],
          [9, "Exam: 5-mark case on table steps"]
        ]
      },
      {
        "big": "Lucknow Data",
        "tone": "gold",
        "facts": [
          [12, "Alka, Dheeraj, Farooq (Lucknow)"],
          [13, "X: ₹ 50,000 | Y: ₹ 40,000"],
          ["13:credit", "Credit <= 100 h | Audit <= 110 h"]
        ]
      }
    ]
  },
  {
    "kind": "list",
    "heading": "Step 1: Standard Form Equations",
    "rows": [
      [14, "Add slack to turn <= into exact ="],
      [15, "Credit: 2X + Y + S1 = 100 (S1 = idle credit)"],
      [17, "Audit: X + 2Y + S2 = 110 (S2 = idle audit)"],
      [20, "Slack profit = ₹ 0 -> Z = 50X + 40Y + 0S1 + 0S2"]
    ]
  },
  {
    "kind": "cards",
    "heading": "Constraint Types & Big M Method",
    "cards": [
      {
        "big": "<= Constraint",
        "tone": "teal",
        "facts": [
          [23, "Add slack (+S) for unused hours"]
        ]
      },
      {
        "big": ">= Constraint",
        "tone": "gold",
        "facts": [
          [25, "Subtract surplus (-S) + add artificial"],
          [26, "Exact (=): add artificial variable only"]
        ]
      },
      {
        "big": "Big M Method",
        "tone": "coral",
        "facts": [
          [27, "Artificial = helper; must leave answer"],
          [29, "Profit: -M | Cost: +M"],
          [31, "Table pushes it out (Big M method)"]
        ]
      }
    ]
  },
  {
    "kind": "list",
    "heading": "Step 2: Starting Table at Origin",
    "rows": [
      [33, "Simplex always starts at origin: X = 0, Y = 0"],
      [35, "S1 = 100, S2 = 110, Total profit Z = 0"],
      [36, "Starting basis (active): S1 and S2"]
    ]
  },
  {
    "kind": "cards",
    "heading": "Two Sign Habits for Bottom Row",
    "cards": [
      {
        "big": "Z - C (Used)",
        "tone": "teal",
        "facts": [
          [39, "Enter: most negative column"],
          ["39:stop", "Stop: all entries >= 0"],
          [42, "We use Z - C for Lucknow"]
        ]
      },
      {
        "big": "C - Z (Flipped)",
        "tone": "gold",
        "facts": [
          [40, "Enter: largest positive column"],
          ["40:stop", "Stop: all entries <= 0"],
          [41, "Check exam table sign first"]
        ]
      }
    ]
  },
  {
    "kind": "list",
    "heading": "Step 3: Entering Column (Pivot Column)",
    "rows": [
      [43, "C = unit profit; Z = profit given up"],
      [45, "Start: Z = 0 everywhere (only idle hours)"],
      [46, "Z - C: X = -50, Y = -40, S1 = 0, S2 = 0"],
      [49, "Most negative = -50 -> X enters (pivot col)"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Step 4: Departing Row (Ratio Test)",
    "given": [52, "Min positive ratio = RHS / pivot col entry"],
    "steps": [
      [53, "Row S1: 100 / 2 = 50"],
      [54, "Row S2: 110 / 1 = 110"],
      [56, "50 < 110 (credit runs out first)"],
      [57, "S1 leaves; pivot element = 2"]
    ]
  },
  {
    "kind": "list",
    "heading": "Ratio Test Warning: Zero & Negatives",
    "rows": [
      [58, "Never divide by 0 or a negative number"],
      [59, "Ignore rows with entry <= 0 in pivot col"],
      [60, "All entries <= 0 -> Unbounded solution"]
    ]
  },
  {
    "kind": "question",
    "heading": "Your Turn: Quick Ratio Test",
    "lines": [
      [62, "S1: entry 4, RHS 80 | S2: entry -2, RHS 60"],
      ["62:three", "S3: entry 3, RHS 90"],
      [63, "Which row leaves, and what is the min ratio?"]
    ],
    "answer": [
      [65, "Skip S2: -2 is negative (do not divide!)"],
      [68, "Row S1: 80 / 4 = 20"],
      [69, "Row S3: 90 / 3 = 30"],
      [70, "Min positive ratio = 20 -> Row S1 leaves"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Step 5a: New Pivot Row (Row X)",
    "given": [73, "Divide old S1 [2, 1, 1, 0 | 100] by 2"],
    "steps": [
      [74, "X: 2 / 2 = 1 | Y: 1 / 2 = 0.5"],
      [76, "S1: 1 / 2 = 0.5 | S2: 0 / 2 = 0"],
      [78, "RHS: 100 / 2 = 50"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Step 5b: Update Row S2 & Corner 2",
    "given": [80, "New S2 = Old S2 - 1 x New Row X"],
    "steps": [
      [82, "X: 1 - 1 = 0 | Y: 2 - 0.5 = 1.5"],
      [84, "S1: 0 - 0.5 = -0.5 | S2: 1 - 0 = 1"],
      [86, "RHS: 110 - 50 = 60"],
      [88, "X = 50, Y = 0 -> Z = ₹ 25 lakh"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Table 1: Recompute Z - C Row",
    "given": [90, "Basic profits: X = 50, S2 = 0"],
    "steps": [
      [91, "Y: Z = 50(0.5) + 0(1.5) = 25"],
      [92, "Y: Z - C = 25 - 40 = -15"],
      [93, "S1: 50(0.5) - 0 = +25 | X, S2 = 0"],
      [96, "Not optimal (-15 < 0) -> Y enters"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Iteration 2: Ratio Test on Column Y",
    "given": [99, "Divide RHS by Column Y entry"],
    "steps": [
      [100, "Row X: 50 / 0.5 = 100"],
      [101, "Row S2: 60 / 1.5 = 40"],
      [102, "40 < 100 -> S2 leaves; pivot = 1.5"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Iteration 2: New Pivot Row (Row Y)",
    "given": [103, "Divide S2 [0, 1.5, -0.5, 1 | 60] by 1.5"],
    "steps": [
      [104, "X: 0 | Y: 1.5 / 1.5 = 1"],
      [106, "S1: -0.5 / 1.5 = -1/3"],
      [107, "S2: 1 / 1.5 = 2/3"],
      [108, "RHS: 60 / 1.5 = 40"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Iteration 2: Update Row X",
    "given": [109, "New X = Old X - 0.5 x New Row Y"],
    "steps": [
      [110, "RHS: 50 - 0.5(40) = 30"],
      [111, "S1: 1/2 - 0.5(-1/3) = 1/2 + 1/6"],
      [114, "S1: 1/2 + 1/6 = 2/3"],
      [115, "S2: 0 - 0.5(2/3) = -1/3"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Final Table: Z - C Optimality Test",
    "given": [116, "Basic profits: X = 50, Y = 40"],
    "steps": [
      [117, "X = 0 | Y = 0"],
      [118, "S1: 50(2/3) + 40(-1/3) = 60/3 = +20"],
      [119, "S2: 50(-1/3) + 40(2/3) = 30/3 = +10"],
      [121, "All >= 0 -> Optimal table reached"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Final Answer: Lucknow Loan Mix",
    "given": [123, "X = 30 housing, Y = 40 MSME, S1 = S2 = 0"],
    "steps": [
      [125, "Housing: 50 x 30 = 1,500"],
      [126, "MSME: 40 x 40 = 1,600"],
      [127, "Total Z = 3,100 (thousand)"],
      [128, "Optimal profit = ₹ 31 lakh"]
    ]
  },
  {
    "kind": "sum",
    "heading": "Shadow Prices & Duality Check",
    "given": [131, "Z - C slacks: S1 = +20, S2 = +10"],
    "steps": [
      [133, "1 extra credit hour = +₹ 20,000"],
      [134, "1 extra audit hour = +₹ 10,000"],
      [135, "20(100) + 10(110) = 2,000 + 1,100"],
      [136, "= 3,100 (₹ 31 lakh) -> Exact dual"]
    ]
  },
  {
    "kind": "list",
    "heading": "Duality: The Partner Problem",
    "rows": [
      [138, "Every LP has a partner called the dual"],
      [139, "Max profit primal <-> Min cost dual"],
      [140, "Limits <-> shadow prices; profits <-> limits"],
      [141, "Both primal and dual give same final figure"]
    ]
  },
  {
    "kind": "question",
    "heading": "Your Turn: Compute New Row S2",
    "lines": [
      [144, "Cols: X1, X2, S1, S2 | RHS"],
      [145, "New pivot row (X1): 1, 0.5, 0.25, 0 | 20"],
      [148, "Old row S2: 3, 5, 0, 1 | 90"],
      [151, "Compute the new row S2 (Old S2 - 3 x pivot)"]
    ],
    "answer": [
      [153, "3 x pivot: 3, 1.5, 0.75, 0 | 60"],
      [154, "X1: 0 | X2: 3.5 | S1: -0.75 | S2: 1"],
      [155, "RHS: 90 - 60 = 30"]
    ]
  },
  {
    "kind": "question",
    "heading": "Your Turn: Read a Finished Table",
    "lines": [
      [158, "X1 = 25 (₹ 40,000 each) | X2 = 15 (₹ 30,000)"],
      [159, "Z - C: X1 = 0, X2 = 0, S1 = +15, S2 = +8"],
      [160, "Optimal? Total profit Z? 1 extra hr of Res 1?"]
    ],
    "answer": [
      [162, "Optimal: all Z - C entries >= 0"],
      [163, "Z = 40(25) + 30(15) = 1,450 = ₹ 14.5 lakh"],
      [164, "S1 = +15 -> ₹ 15,000 per extra hour"]
    ]
  },
  {
    "kind": "cards",
    "heading": "Three Special Table Messages",
    "cards": [
      {
        "big": "Infeasible",
        "tone": "coral",
        "facts": [
          [167, "Artificial variable in basis (> 0)"],
          [170, "Limits conflict; no feasible answer"]
        ]
      },
      {
        "big": "Multiple Opt.",
        "tone": "gold",
        "facts": [
          [172, "Non-basic variable has 0 in Z - C"],
          [174, "Another plan gives same max profit"]
        ]
      },
      {
        "big": "Degeneracy",
        "tone": "coral",
        "facts": [
          [176, "Basic variable has value = 0"],
          [178, "Caused by a tie in the ratio test"]
        ]
      }
    ]
  },
  {
    "kind": "cards",
    "heading": "Case: Nagavali Bank, Srikakulam",
    "cards": [
      {
        "big": "Loan Batches",
        "tone": "teal",
        "facts": [
          [180, "Srinivas, Kavitha, Ramesh"],
          [181, "X1 (Crop): ₹ 60,000 each"],
          ["181:farm", "X2 (Farm equip): ₹ 44,000 each"]
        ]
      },
      {
        "big": "Weekly Limits",
        "tone": "gold",
        "facts": [
          [182, "Inspection: 4X1 + 2X2 <= 80 h"],
          [183, "Appraisal: 3X1 + 5X2 <= 90 h"],
          [184, "X1 >= 0, X2 >= 0"]
        ]
      }
    ]
  },
  {
    "kind": "question",
    "heading": "Nagavali Q1: Standard Form & Z",
    "lines": [
      [185, "4X1 + 2X2 <= 80 and 3X1 + 5X2 <= 90"],
      ["185:coefficients", "Write standard form (S1, S2) & Z coeffs"]
    ],
    "answer": [
      [187, "4X1 + 2X2 + S1 = 80"],
      ["187:ninety", "3X1 + 5X2 + S2 = 90"],
      [188, "S1, S2 coeff = 0 in Z (idle earns ₹ 0)"]
    ]
  },
  {
    "kind": "question",
    "heading": "Nagavali Q2: Entering Variable",
    "lines": [
      [189, "Z - C: X1 = -60, X2 = -44, S1 = 0, S2 = 0"],
      [190, "Which variable enters the basis?"]
    ],
    "answer": [
      [191, "X1 (crop loans): -60 is most negative"]
    ]
  },
  {
    "kind": "question",
    "heading": "Nagavali Q3: Ratios & Pivot",
    "lines": [
      [192, "Col X1: S1 entry 4 (RHS 80); S2 entry 3 (90)"],
      [193, "Find ratios, departing row & pivot element"]
    ],
    "answer": [
      [194, "Row S1: 80 / 4 = 20"],
      [195, "Row S2: 90 / 3 = 30"],
      [196, "20 < 30 -> S1 departs; pivot = 4"]
    ]
  },
  {
    "kind": "question",
    "heading": "Nagavali Q4: After Iteration 1",
    "lines": [
      [197, "Pivot 4 | RHS: 80, 90 | S2 col: 3 | ₹ 60,000"],
      ["197:find", "Find new X1 RHS, new S2 RHS & profit Z"]
    ],
    "answer": [
      [198, "New X1 RHS: 80 / 4 = 20"],
      [199, "New S2 RHS: 90 - 3(20) = 30"],
      [200, "Z = 60 x 20 = 1,200 = ₹ 12 lakh"],
      [201, "Can still improve further"]
    ]
  },
  {
    "kind": "question",
    "heading": "Nagavali Q5: Shadow Prices",
    "lines": [
      [202, "Z - C: X1 = 0, X2 = 0, S1 = +12, S2 = +4"],
      [203, "Optimal? Where should Srinivas add hours?"]
    ],
    "answer": [
      [204, "Optimal: all Z - C >= 0"],
      [205, "S1: +₹ 12,000/h | S2: +₹ 4,000/h"],
      [206, "Add hours at field inspection (higher value)"]
    ]
  },
  {
    "kind": "end",
    "heading": "Quick Check for Next Class",
    "title": "Quick Check for Next Class",
    "lines": [
      [208, "Linear programming complete! Take home:"],
      [209, "Entering col: -2 (RHS 40), +5 (RHS 100)"],
      ["209:which", "Which row leaves & what is the min ratio?"],
      [211, "Next class: Simulation (chance at counter)"]
    ]
  }
]
```
