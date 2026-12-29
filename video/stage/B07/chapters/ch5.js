window.B07_CHAPTERS = window.B07_CHAPTERS || {};
window.B07_CHAPTERS[5] = [
  {
    "t0": 1371.949,
    "kind": "cards",
    "heading": "Case 1 · Complete Trading Desk",
    "cards": [
      {
        "t": 1377.129,
        "label": "Bonds",
        "big": "0.5 + 2.0 cr",
        "sub": "Specific + General",
        "tone": "gold"
      },
      {
        "t": 1383.909,
        "label": "Listed Shares",
        "big": "₹20 cr",
        "sub": "HFT @ 20.25%",
        "tone": "coral"
      },
      {
        "t": 1386.669,
        "label": "Forex",
        "big": "100 vs 60",
        "sub": "Limit vs Actual @ 9%",
        "sub2": "Solve in 3 steps",
        "sub2At": 1393.609,
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1394.609,
      "end": 1395.609,
      "dur": 1.0
    }
  },
  {
    "t0": 1395.929,
    "kind": "cards",
    "heading": "Case 1 · Step 1 (Raw Charges)",
    "cards": [
      {
        "t": 1399.629,
        "label": "Bonds",
        "big": "0.5 + 2.0",
        "sub": "Raw IR charge?",
        "tone": "gold"
      },
      {
        "t": 1402.989,
        "label": "Shares",
        "big": "20 × 20.25%",
        "sub": "Raw equity charge?",
        "tone": "coral"
      },
      {
        "t": 1406.769,
        "label": "Forex",
        "big": "100 × 9%",
        "sub": "Higher of 100 & 60",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1412.239,
      "end": 1427.239,
      "dur": 15.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1427.484,
    "kind": "calcSum",
    "heading": "Case 1 · Step 1 Results",
    "steps": [
      {
        "t": 1427.484,
        "text": "Bonds: 0.5 + 2 = ₹2.50 cr",
        "tone": "teal"
      },
      {
        "t": 1432.249,
        "text": "Shares: 20 × 0.2025 = ₹4.05 cr",
        "tone": "gold"
      },
      {
        "t": 1439.149,
        "text": "Forex: 100 × 0.09 = ₹9.00 cr",
        "tone": "gold",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 1432.249,
      "presses": [
        {
          "t": 1432.249,
          "k": "2"
        },
        {
          "t": 1432.882,
          "k": "0"
        },
        {
          "t": 1433.516,
          "k": "×"
        },
        {
          "t": 1434.149,
          "k": "0"
        },
        {
          "t": 1434.782,
          "k": "."
        },
        {
          "t": 1435.416,
          "k": "2"
        },
        {
          "t": 1436.049,
          "k": "0"
        },
        {
          "t": 1436.682,
          "k": "2"
        },
        {
          "t": 1437.316,
          "k": "5"
        },
        {
          "t": 1437.949,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 1446.909,
    "kind": "cards",
    "heading": "Case 1 · Step 2 (Scale & Add)",
    "cards": [
      {
        "t": 1449.769,
        "label": "Bonds",
        "big": "2.50 × 1.2",
        "sub": "Scaled IR?",
        "tone": "gold"
      },
      {
        "t": 1450.419,
        "label": "Shares",
        "big": "4.05 × 2.0",
        "sub": "Scaled Equity?",
        "tone": "coral"
      },
      {
        "t": 1451.936,
        "label": "Forex",
        "big": "9.00 × 1.1",
        "sub": "Add all three",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1453.619,
      "end": 1465.619,
      "dur": 12.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1465.869,
    "kind": "calcSum",
    "heading": "Case 1 · Step 2 Results",
    "steps": [
      {
        "t": 1465.869,
        "text": "Bonds: 2.5 × 1.2 = ₹3.00 cr",
        "tone": "teal"
      },
      {
        "t": 1470.009,
        "text": "Shares: 4.05 × 2 = ₹8.10 cr",
        "tone": "teal"
      },
      {
        "t": 1473.669,
        "text": "Forex: 9 × 1.1 = ₹9.90 cr",
        "text2": "3 + 8.1 + 9.9 = ₹21.0 cr",
        "text2At": 1478.197,
        "tone": "gold",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 1478.197,
      "presses": [
        {
          "t": 1478.197,
          "k": "3"
        },
        {
          "t": 1478.529,
          "k": "+"
        },
        {
          "t": 1478.862,
          "k": "8"
        },
        {
          "t": 1479.194,
          "k": "."
        },
        {
          "t": 1479.527,
          "k": "1"
        },
        {
          "t": 1479.859,
          "k": "+"
        },
        {
          "t": 1480.192,
          "k": "9"
        },
        {
          "t": 1480.524,
          "k": "."
        },
        {
          "t": 1480.857,
          "k": "9"
        },
        {
          "t": 1481.189,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 1483.109,
    "kind": "cards",
    "heading": "Case 1 · Step 3 (Convert to RWA)",
    "cards": [
      {
        "t": 1484.569,
        "label": "Scaled Charge",
        "big": "₹21.0 cr",
        "sub": "Convert to Market-Risk RWA",
        "tone": "gold",
        "highlight": true
      }
    ],
    "hold": {
      "start": 1488.549,
      "end": 1496.549,
      "dur": 8.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1496.869,
    "kind": "calcSum",
    "heading": "Case 1 · Final Market-Risk RWA",
    "steps": [
      {
        "t": 1496.869,
        "text": "21 × 12.5 = ₹262.5 cr RWA",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1503.569,
        "text": "Add straight to loan RWA",
        "tone": "teal"
      }
    ],
    "calc": {
      "startAt": 1496.869,
      "presses": [
        {
          "t": 1496.869,
          "k": "2"
        },
        {
          "t": 1497.655,
          "k": "1"
        },
        {
          "t": 1498.44,
          "k": "×"
        },
        {
          "t": 1499.226,
          "k": "1"
        },
        {
          "t": 1500.012,
          "k": "2"
        },
        {
          "t": 1500.798,
          "k": "."
        },
        {
          "t": 1501.583,
          "k": "5"
        },
        {
          "t": 1502.369,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 1507.949,
    "kind": "trap",
    "heading": "Two Easy Slips to Avoid",
    "myth": {
      "t": 1511.849,
      "strikeAt": 1513.449,
      "label": "Common Slips",
      "big": "60 cr / Early ×12.5",
      "body": "Using 60 cr actual or ×12.5 before scaling"
    },
    "truth": {
      "t": 1513.449,
      "label": "Correct Order",
      "big": "Limit → Scale → ×12.5",
      "body": "Use ₹100 cr limit · Scale before ×12.5"
    }
  },
  {
    "t0": 1518.809,
    "kind": "cards",
    "heading": "Case 2 · Ladder Zones (Vert = ₹0.27 cr)",
    "cards": [
      {
        "t": 1525.669,
        "label": "Zone 1 (40%)",
        "big": "+3.5 · −1.5",
        "sub": "Vert = ₹0.27 cr done",
        "sub2": "Leftovers in crore",
        "sub2At": 1529.269,
        "sub3": "Z1: +3.5 long · −1.5 short",
        "sub3At": 1531.709,
        "tone": "gold"
      },
      {
        "t": 1535.409,
        "label": "Zone 2 (30%)",
        "big": "+1.0 · −2.2",
        "sub": "Crore",
        "sub2": "Start inside each zone",
        "sub2At": 1541.529,
        "tone": "teal"
      },
      {
        "t": 1538.629,
        "label": "Zone 3 (30%)",
        "big": "+0.5 · −1.0",
        "sub": "Crore",
        "sub2": "Cost & leftover in each?",
        "sub2At": 1543.389,
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 1546.239,
      "end": 1571.239,
      "dur": 25.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1571.529,
    "kind": "calcSum",
    "heading": "Case 2 · Within-Zone Results",
    "steps": [
      {
        "t": 1571.529,
        "text": "Z1: 1.5×40% = 0.60 (+2.0 left)",
        "tone": "teal"
      },
      {
        "t": 1577.349,
        "text": "Z2: 1.0×30% = 0.30 (−1.2 left)",
        "tone": "teal"
      },
      {
        "t": 1583.389,
        "text": "Z3: 0.5×30% = 0.15 (−0.5 left)",
        "text2": "Within-zone total = ₹1.05 cr",
        "text2At": 1589.049,
        "tone": "gold",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 1589.049,
      "presses": [
        {
          "t": 1589.049,
          "k": "0"
        },
        {
          "t": 1589.086,
          "k": "."
        },
        {
          "t": 1589.122,
          "k": "6"
        },
        {
          "t": 1589.159,
          "k": "+"
        },
        {
          "t": 1589.196,
          "k": "0"
        },
        {
          "t": 1589.232,
          "k": "."
        },
        {
          "t": 1589.269,
          "k": "3"
        },
        {
          "t": 1589.306,
          "k": "+"
        },
        {
          "t": 1589.342,
          "k": "0"
        },
        {
          "t": 1589.379,
          "k": "."
        },
        {
          "t": 1589.416,
          "k": "1"
        },
        {
          "t": 1589.452,
          "k": "5"
        },
        {
          "t": 1589.489,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 1591.389,
    "kind": "cards",
    "heading": "Case 2 · Across Zones (Part 2)",
    "cards": [
      {
        "t": 1591.389,
        "label": "Zone 1 Left",
        "big": "+2.0 cr",
        "sub": "Long",
        "tone": "gold"
      },
      {
        "t": 1593.349,
        "label": "Zone 2 Left",
        "big": "−1.2 cr",
        "sub": "Neighbours @ 40%",
        "tone": "teal"
      },
      {
        "t": 1594.349,
        "label": "Zone 3 Left",
        "big": "−0.5 cr",
        "sub": "Far ends @ 100%",
        "sub2": "Cost & final leftover?",
        "sub2At": 1595.769,
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 1598.369,
      "end": 1623.369,
      "dur": 25.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1623.549,
    "kind": "calcSum",
    "heading": "Case 2 · Across-Zone Results",
    "steps": [
      {
        "t": 1623.549,
        "text": "Z1–Z2: 1.2×40% = ₹0.48 cr",
        "text2": "Z2 empty · Z1 +0.8 left",
        "text2At": 1633.949,
        "tone": "teal"
      },
      {
        "t": 1638.029,
        "text": "Z1–Z3: 0.5×100% = ₹0.50 cr",
        "tone": "gold"
      },
      {
        "t": 1642.779,
        "text": "Final Net Long = ₹0.30 cr (in full)",
        "tone": "coral",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 1630.089,
      "presses": [
        {
          "t": 1630.089,
          "k": "1"
        },
        {
          "t": 1630.469,
          "k": "."
        },
        {
          "t": 1630.849,
          "k": "2"
        },
        {
          "t": 1631.229,
          "k": "×"
        },
        {
          "t": 1631.609,
          "k": "0"
        },
        {
          "t": 1631.989,
          "k": "."
        },
        {
          "t": 1632.369,
          "k": "4"
        },
        {
          "t": 1632.749,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 1647.249,
    "kind": "cards",
    "heading": "Case 2 · Total GMR → RWA",
    "cards": [
      {
        "t": 1647.249,
        "label": "Five Pieces",
        "big": "0.27+1.05+0.48+0.50+0.30",
        "sub": "All five pieces ready",
        "sub2": "Add → Scale ×1.2 → ×12.5",
        "sub2At": 1649.049,
        "tone": "gold",
        "highlight": true
      }
    ],
    "hold": {
      "start": 1654.409,
      "end": 1674.409,
      "dur": 20.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1674.609,
    "kind": "calcSum",
    "heading": "Case 2 · Final Ladder RWA",
    "steps": [
      {
        "t": 1674.609,
        "text": "GMR Total = ₹2.60 cr",
        "tone": "teal"
      },
      {
        "t": 1677.689,
        "text": "Scaled: 2.60 × 1.2 = ₹3.12 cr",
        "tone": "gold"
      },
      {
        "t": 1680.829,
        "text": "RWA: 3.12 × 12.5 = ₹39.0 cr",
        "tone": "gold",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 1677.689,
      "presses": [
        {
          "t": 1677.689,
          "k": "2"
        },
        {
          "t": 1678.179,
          "k": "."
        },
        {
          "t": 1678.669,
          "k": "6"
        },
        {
          "t": 1679.159,
          "k": "×"
        },
        {
          "t": 1679.649,
          "k": "1"
        },
        {
          "t": 1680.139,
          "k": "."
        },
        {
          "t": 1680.629,
          "k": "2"
        },
        {
          "t": 1681.119,
          "k": "×"
        },
        {
          "t": 1681.609,
          "k": "1"
        },
        {
          "t": 1682.099,
          "k": "2"
        },
        {
          "t": 1682.589,
          "k": "."
        },
        {
          "t": 1683.079,
          "k": "5"
        },
        {
          "t": 1683.569,
          "k": "="
        }
      ]
    }
  }
];
