window.ABM_A03_CHAPTERS = window.ABM_A03_CHAPTERS || {};
window.ABM_A03_CHAPTERS[5] = [
  {
    "t0": 1321.63,
    "kind": "cards",
    "heading": "Repair 3 · Combined Arithmetic Mean",
    "cards": [
      {
        "t": 1321.63,
        "label": "Officers",
        "big": "25 @ ₹40k",
        "sub": "Lucknow cluster",
        "tone": "neutral"
      },
      {
        "t": 1328.0,
        "label": "Clerks",
        "big": "35 @ ₹60k",
        "sub": "Largest group",
        "tone": "gold"
      },
      {
        "t": 1332.5,
        "label": "Managers",
        "big": "20 @ ₹90k",
        "sub": "Smallest group",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1338.15,
    "kind": "trap",
    "heading": "Never Average Averages of Unequal Groups",
    "myth": {
      "t": 1338.15,
      "label": "Slip",
      "body": "(40 + 60 + 90) ÷ 3 = ₹63.33k",
      "strikeAt": 1347.0
    },
    "truth": {
      "t": 1350.63,
      "label": "Rule",
      "body": "Average averages ONLY for equal sizes",
      "body2At": 1358.5,
      "body2": "35 clerks outweigh 20 managers on the beam"
    },
    "foots": [
      {
        "t": 1348.32,
        "text": "Group sizes differ: 25, 35, and 20",
        "tone": "teal"
      },
      {
        "t": 1355.66,
        "text": "Balance around mean",
        "tone": "neutral"
      },
      {
        "t": 1364.76,
        "text": "Never average averages of unequal groups",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1369.49,
    "kind": "calcSum",
    "heading": "Combined Mean · Find Each Group's Total First",
    "given": {
      "t": 1369.49,
      "text": "x̄ = (n₁x̄₁ + n₂x̄₂ + n₃x̄₃) ÷ (n₁ + n₂ + n₃)"
    },
    "steps": [
      {
        "t": 1378.0,
        "text": "Step 1: Headcount × group mean for each grade",
        "tone": "neutral"
      },
      {
        "t": 1387.0,
        "text": "Officers: 25 × 40 = 1,000",
        "tone": "neutral"
      },
      {
        "t": 1392.0,
        "text": "Clerks: 35 × 60 = 2,100",
        "tone": "teal"
      },
      {
        "t": 1396.5,
        "text": "Managers: 20 × 90 = 1,800",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1378.1,
        "text": "Combined mean = grand total ÷ total N",
        "tone": "teal"
      },
      {
        "t": 1398.68,
        "text": "25×40 = 1,000 · 35×60 = 2,100 · 20×90 = 1,800",
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 1401.55,
    "kind": "calcSum",
    "heading": "Combined Mean · ₹61.25 Thousand (₹61,250)",
    "given": {
      "t": 1401.55,
      "text": "Totals: 1,000 + 2,100 + 1,800  ·  Headcount: 25 + 35 + 20"
    },
    "steps": [
      {
        "t": 1403.5,
        "text": "Grand total: 1,000 + 2,100 + 1,800 = 4,900",
        "tone": "neutral"
      },
      {
        "t": 1412.0,
        "text": "Total staff: 25 + 35 + 20 = 80",
        "tone": "teal"
      },
      {
        "t": 1418.0,
        "text": "4,900 ÷ 80 = ₹61.25k (₹61,250)",
        "tone": "gold"
      },
      {
        "t": 1425.0,
        "text": "Rule: total first, count next",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1407.12,
        "text": "1,000 + 2,100 = 3,100  →  + 1,800 = 4,900",
        "tone": "teal"
      },
      {
        "t": 1425.0,
        "text": "Total first, count next — never average unequal averages",
        "tone": "gold"
      },
      {
        "t": 1425.64,
        "text": "4,900 ÷ 80 = ₹61,250 combined mean",
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 1432.73,
    "kind": "calcSum",
    "heading": "Second Check · Deviations from ₹60k",
    "given": {
      "t": 1432.73,
      "text": "Base = 60  ·  Total staff = 80"
    },
    "steps": [
      {
        "t": 1436.0,
        "text": "Officers: 25 × (−20) = −500   ·   Clerks: 0",
        "tone": "coral"
      },
      {
        "t": 1444.0,
        "text": "Managers: 20 × (+30) = +600   →   Net = +100",
        "tone": "teal"
      },
      {
        "t": 1450.5,
        "text": "100 ÷ 80 = +1.25   →   60 + 1.25 = ₹61.25k",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1458.83,
    "kind": "cards",
    "heading": "Weighted Arithmetic Mean",
    "cards": [
      {
        "t": 1458.83,
        "label": "Formula",
        "big": "Σ(w × x) ÷ Σw",
        "sub": "Score × its weight",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1464.5,
        "label": "Weights Can Be",
        "big": "Count / Marks",
        "sub": "Count, marks, or importance",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 1465.22,
        "text": "x̄w = Σ(w × x) ÷ Σw (weighted mean)",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1471.69,
    "kind": "question",
    "heading": "Your Turn · Branch Weighted Score",
    "question": "Recovery 60 (wt 3) | Deposits 75 (wt 2) | Service 90 (wt 1). Find the weighted mean.",
    "subPrompt": {
      "t": 1480.0,
      "text": "Weights: 3, 2 and 1"
    },
    "hold": {
      "start": 1484.391,
      "end": 1504.391,
      "dur": 20.0
    },
    "foots": [
      {
        "t": 1481.52,
        "text": "Weights: 3, 2, 1 · x̄w = Σ(w × x) ÷ Σw",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1504.65,
    "kind": "calcSum",
    "heading": "Solution · Weighted Mean = 70",
    "given": {
      "t": 1504.65,
      "text": "Weights: 3 + 2 + 1 = 6"
    },
    "steps": [
      {
        "t": 1504.65,
        "text": "60×3 = 180,   75×2 = 150,   90×1 = 90",
        "tone": "neutral"
      },
      {
        "t": 1510.0,
        "text": "Total: 180 + 150 + 90 = 420",
        "tone": "teal"
      },
      {
        "t": 1515.0,
        "text": "420 ÷ 6 = 70  (Divide by sum of weights = 6)",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1520.95,
    "kind": "trap",
    "heading": "Salary-Sheet Trap · Mixed Units",
    "myth": {
      "t": 1520.95,
      "label": "Unit Mismatch",
      "body": "Plugging 7 (lakh) and 50 (thousand) together",
      "strikeAt": 1531.0
    },
    "truth": {
      "t": 1531.0,
      "label": "Convert First",
      "body": "Convert all groups to one unit first",
      "body2At": 1540.0,
      "body2": "Convert all groups to ₹ thousands or ₹ first"
    }
  },
  {
    "t0": 1548.59,
    "kind": "cards",
    "heading": "Reverse Combined Mean · Find the Other Group",
    "cards": [
      {
        "t": 1548.59,
        "label": "Zone (50)",
        "big": "Mean = ₹30L",
        "sub": "Combined mean",
        "tone": "gold"
      },
      {
        "t": 1562.37,
        "label": "Lucknow (30)",
        "big": "Mean = ₹26L",
        "sub": "Find remaining 20",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 1570.08,
        "text": "50 loans @ ₹30L · 30 loans @ ₹26L",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1575.65,
    "kind": "calcSum",
    "heading": "Reverse Mean · Three Clean Lines",
    "given": {
      "t": 1575.65,
      "text": "Zone: 50 @ ₹30L   ·   Lucknow: 30 @ ₹26L"
    },
    "steps": [
      {
        "t": 1577.5,
        "text": "1. Grand total: 50 × 30 = 1,500 lakh",
        "tone": "neutral"
      },
      {
        "t": 1586.29,
        "text": "2. Known total: 30 × 26 = 780 lakh",
        "tone": "teal"
      },
      {
        "t": 1593.17,
        "text": "3. Leftover: 1,500 − 780 = 720  |  Count: 50 − 30 = 20",
        "tone": "neutral"
      },
      {
        "t": 1605.0,
        "text": "720 ÷ 20 = ₹36 Lakh",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1580.22,
        "text": "Grand total: 50 × 30 = ₹1,500 lakh",
        "tone": "teal"
      },
      {
        "t": 1597.24,
        "text": "Leftover total: 1,500 − 780 = ₹720L",
        "tone": "neutral"
      },
      {
        "t": 1607.3,
        "text": "720 ÷ 20 = ₹36 lakh remaining mean",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1612.45,
    "kind": "calcSum",
    "heading": "Verify & Watch the Reverse-Mean Slip",
    "given": {
      "t": 1612.45,
      "text": "Check: 30×26 = 780  +  20×36 = 720  →  1,500 ÷ 50 = ₹30L"
    },
    "steps": [
      {
        "t": 1622.0,
        "text": "Verified: 780 + 720 = 1,500  →  1,500 ÷ 50 = ₹30L",
        "tone": "teal"
      },
      {
        "t": 1630.81,
        "text": "Classic slip: dividing leftover 720 by 50 or by 30",
        "tone": "coral"
      },
      {
        "t": 1640.0,
        "text": "Rule: ALWAYS subtract BOTH totals AND counts first",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1642.88,
        "text": "Subtract both totals and counts first",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1647.45,
    "kind": "question",
    "heading": "Your Turn · Farooq's Recovery Calls",
    "question": "40 calls average ₹15k. First 25 calls averaged ₹12k. Find average of remaining 15 calls.",
    "subPrompt": {
      "t": 1660.0,
      "text": "Answer in ₹ thousand"
    },
    "hold": {
      "start": 1664.591,
      "end": 1679.591,
      "dur": 15.0
    },
    "foots": [
      {
        "t": 1649.6,
        "text": "40 calls @ ₹15k · First 25 @ ₹12k",
        "tone": "teal"
      },
      {
        "t": 1661.26,
        "text": "Find mean of remaining 15 calls",
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 1679.93,
    "kind": "calcSum",
    "heading": "Solution · ₹20,000 per Call",
    "given": {
      "t": 1679.93,
      "text": "40 calls @ ₹15k  ·  First 25 @ ₹12k"
    },
    "steps": [
      {
        "t": 1679.93,
        "text": "Grand total: 40 × 15 = 600   ·   First 25: 25 × 12 = 300",
        "tone": "neutral"
      },
      {
        "t": 1689.5,
        "text": "Leftover total: 600 − 300 = 300  |  Count: 40 − 25 = 15",
        "tone": "teal"
      },
      {
        "t": 1696.0,
        "text": "300 ÷ 15 = ₹20,000",
        "tone": "gold"
      },
      {
        "t": 1706.5,
        "text": "Check: (300 + 300) ÷ 40 = ₹15,000",
        "tone": "teal",
        "text2At": 1713.0,
        "text2": "Last 15 calls (₹20k) beat early batch (₹12k)"
      }
    ],
    "foots": [
      {
        "t": 1683.76,
        "text": "Grand = 600  ·  First 25 = 300",
        "tone": "teal"
      },
      {
        "t": 1697.05,
        "text": "Remaining: 300 ÷ 15 = ₹20,000",
        "tone": "neutral"
      },
      {
        "t": 1701.45,
        "text": "Check: 25 × 12 = 300  ·  15 × 20 = 300",
        "tone": "teal"
      },
      {
        "t": 1712.04,
        "text": "Last 15 calls averaged ₹20,000 each",
        "tone": "gold"
      }
    ]
  }
];
