window.ABM_A04_CHAPTERS = window.ABM_A04_CHAPTERS || {};
window.ABM_A04_CHAPTERS[4] = [
  {
    "t0": 946.712,
    "kind": "list",
    "heading": "SIP Rupee-Cost Averaging · ₹10,000 / Month",
    "items": [
      {
        "t": 967.432,
        "text": "Wrong AM (25, 40, 50, 100): ₹53.75",
        "tone": "coral"
      },
      {
        "t": 985.552,
        "text": "Units: 400 + 250 + 200 + 100 = 950 units",
        "tone": "teal"
      },
      {
        "t": 1006.532,
        "text": "True cost = ₹40,000 ÷ 950 = ₹42.11 / unit",
        "tone": "gold"
      },
      {
        "t": 1025.512,
        "text": "Fixed ₹ buys more units low → HM",
        "tone": "gold"
      }
    ],
    "beats": [
      948.792,
      959.152,
      974.582,
      983.402,
      987.712,
      991.552,
      994.152,
      996.802,
      1002.282,
      1009.572,
      1014.822,
      1021.092,
      1026.702
    ],
    "subBeats": [
      {
        "t": 956,
        "text": "SIP: ₹10,000/mo · NAVs 25, 40, 50, 100"
      },
      {
        "t": 976.5,
        "text": "Officer AM: 215 ÷ 4 = ₹53.75 (wrong)"
      },
      {
        "t": 995.5,
        "text": "400 + 250 + 200 + 100 = 950 units"
      },
      {
        "t": 1016,
        "text": "₹40,000 ÷ 950 = ₹42.11 (−₹11.64)"
      }
    ]
  },
  {
    "t0": 1033,
    "kind": "cards",
    "heading": "SIP · Rupee-Cost Averaging",
    "cards": [
      {
        "t": 1033,
        "title": "Fixed ₹ Each Month",
        "body": "Buys more units at low NAV",
        "tone": "teal",
        "label": "Fixed ₹ Each Month"
      },
      {
        "t": 1039,
        "title": "Harmonic Mean Wins",
        "body": "True cost ₹42.11 < AM ₹53.75",
        "tone": "gold",
        "label": "Harmonic Mean Wins"
      }
    ],
    "beats": [
      1033.282,
      1041.442
    ]
  },
  {
    "t0": 1044.692,
    "kind": "calcSum",
    "heading": "Harmonic Mean Formula · HM = n ÷ Σ(1/x)",
    "given": {
      "t": 1044.692,
      "text": "NAVs: 25, 40, 50, 100  (n = 4)"
    },
    "steps": [
      {
        "t": 1065.512,
        "text": "Reciprocals: 0.04, 0.025, 0.02, 0.01",
        "tone": "teal"
      },
      {
        "t": 1083.852,
        "text": "Σ(1/x) = 0.095",
        "tone": "teal"
      },
      {
        "t": 1095,
        "text": "0.04 + 0.025 + 0.02 + 0.01 = 0.095",
        "tone": "neutral"
      },
      {
        "t": 1102.992,
        "text": "HM = 4 ÷ 0.095 = ₹42.11 / unit",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1083.852,
      "presses": [
        {
          "t": 1083.852,
          "k": "4"
        },
        {
          "t": 1084.352,
          "k": "÷"
        },
        {
          "t": 1084.852,
          "k": "0"
        },
        {
          "t": 1085.352,
          "k": "."
        },
        {
          "t": 1085.852,
          "k": "0"
        },
        {
          "t": 1086.352,
          "k": "9"
        },
        {
          "t": 1086.852,
          "k": "5"
        },
        {
          "t": 1087.352,
          "k": "="
        }
      ]
    },
    "beats": [
      1054.382,
      1064.492,
      1066.812,
      1070.515,
      1074.255,
      1078.046,
      1081.566,
      1089.752,
      1103.822
    ],
    "subBeats": [
      {
        "t": 1054.5,
        "text": "Flip to 1/x, sum, divide n"
      },
      {
        "t": 1074.5,
        "text": "0.04 + 0.025 + 0.02 + 0.01"
      }
    ]
  },
  {
    "t0": 1112.352,
    "kind": "cards",
    "heading": "Harmonic vs Arithmetic · What Is Fixed?",
    "cards": [
      {
        "t": 1112.352,
        "title": "Fixed Units → AM",
        "body": "200 units/mo → equal weight → ₹53.75",
        "tone": "coral",
        "label": "Fixed Units → AM"
      },
      {
        "t": 1136.732,
        "title": "Equal Distance → HM",
        "body": "More time at slower speed → Harmonic Mean",
        "tone": "teal",
        "label": "Equal Distance → HM"
      },
      {
        "t": 1159.072,
        "title": "2-Value Shortcut",
        "body": "HM = 2ab ÷ (a + b)",
        "tone": "gold",
        "label": "2-Value Shortcut"
      },
      {
        "t": 1171.592,
        "title": "Equal Time → AM",
        "body": "2 hrs each speed → Arithmetic Mean",
        "tone": "coral",
        "label": "Equal Time → AM"
      }
    ],
    "beats": [
      1114.022,
      1120.842,
      1131.072,
      1138.582,
      1146.672,
      1155.732,
      1165.262,
      1178.732
    ],
    "subBeats": [
      {
        "t": 1121,
        "text": "Fixed 200 units/mo → equal unit weight"
      },
      {
        "t": 1129.5,
        "text": "Fixed units flips back to AM ₹53.75"
      },
      {
        "t": 1145,
        "text": "Equal distance out & back → HM"
      },
      {
        "t": 1153,
        "text": "More time spent at slower speed"
      },
      {
        "t": 1179,
        "text": "Equal time each leg → simple AM"
      }
    ]
  },
  {
    "t0": 1186.532,
    "kind": "question",
    "heading": "Your Turn · Cash Van Round Trip",
    "question": "Out at 40 km/h, return same distance at 60 km/h. Find average speed.",
    "subPrompt": {
      "t": 1189.532,
      "text": "Use 2ab ÷ (a + b)"
    },
    "hold": {
      "start": 1204.442,
      "end": 1226.442,
      "dur": 22
    },
    "revealAt": 1226.732,
    "answer": "2 × 40 × 60 ÷ (40 + 60) = 4,800 ÷ 100 = 48 km/h",
    "answer2": "Reciprocals: 2 ÷ (0.025 + 0.01667) = 48 km/h (< AM 50)",
    "answer2At": 1239.332,
    "answerTone": "gold",
    "beats": [
      1187.082,
      1192.752,
      1200.842,
      1227.462,
      1233.662,
      1248.122
    ],
    "subBeats": [
      {
        "t": 1195.5,
        "text": "40 km/h out, 60 km/h back · Equal distance"
      },
      {
        "t": 1235,
        "text": "2 × 40 × 60 ÷ (40 + 60) = 48 km/h"
      },
      {
        "t": 1243.5,
        "text": "Reciprocals also give 48 km/h"
      }
    ]
  },
  {
    "t0": 1250.5,
    "kind": "cards",
    "heading": "Cash Van Check · Reciprocals",
    "cards": [
      {
        "t": 1250.5,
        "title": "Sum of Reciprocals",
        "body": "0.025 + 0.01667 = 0.04167",
        "tone": "teal",
        "label": "Sum of Reciprocals"
      },
      {
        "t": 1253.5,
        "title": "Harmonic Mean",
        "body": "2 ÷ 0.04167 = 48 km/h (< AM 50)",
        "tone": "gold",
        "label": "Harmonic Mean"
      }
    ],
    "beats": []
  },
  {
    "t0": 1258.232,
    "kind": "calcSum",
    "heading": "Trap: Unequal Distances (Weighted HM)",
    "given": {
      "t": 1258.232,
      "text": "120 km @ 40 km/h  +  180 km @ 60 km/h"
    },
    "steps": [
      {
        "t": 1272.152,
        "text": "Leg 1: 3 hrs · Leg 2: 3 hrs",
        "tone": "teal"
      },
      {
        "t": 1280,
        "text": "Total: 300 km ÷ 6 hrs",
        "tone": "teal"
      },
      {
        "t": 1287.652,
        "text": "300 ÷ 6 = 50 km/h (NOT 48!)",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 1287.652,
      "text": "2ab/(a+b) works ONLY for equal distances",
      "tone": "coral"
    },
    "beats": [
      1258.692,
      1261.222,
      1267.382,
      1274.872,
      1281.682,
      1286.312,
      1289.972,
      1295.972
    ],
    "subBeats": [
      {
        "t": 1265.5,
        "text": "Unequal legs need weighted HM"
      }
    ]
  },
  {
    "t0": 1299.512,
    "kind": "calcSum",
    "heading": "Grouped Harmonic Mean · HM = N ÷ Σ(f/x)",
    "given": {
      "t": 1317.644,
      "text": "x: 10 (f=2)  ·  20 (f=4)  ·  40 (f=4)"
    },
    "steps": [
      {
        "t": 1330.044,
        "text": "N = 2 + 4 + 4 = 10",
        "tone": "teal"
      },
      {
        "t": 1340.5,
        "text": "f/x: 0.20 · 0.20 · 0.10",
        "tone": "teal"
      },
      {
        "t": 1350.224,
        "text": "Σ(f/x) = 0.20 + 0.20 + 0.10 = 0.50",
        "tone": "neutral"
      },
      {
        "t": 1359,
        "text": "HM = 10 ÷ 0.50 = 20",
        "tone": "gold"
      }
    ],
    "beats": [
      1302.662,
      1311.852,
      1318.764,
      1323.794,
      1328.454,
      1332.784,
      1338.114,
      1342.179,
      1345.246,
      1348.47,
      1354.914,
      1363.434
    ],
    "subBeats": [
      {
        "t": 1308.5,
        "text": "Add f ÷ x per row; divide N by sum"
      }
    ]
  },
  {
    "t0": 1367.044,
    "kind": "cards",
    "heading": "HM Limits & Memory Line",
    "cards": [
      {
        "t": 1367.044,
        "title": "Zero Wall: 1 ÷ 0",
        "body": "Undefined on 0 or mixed signs; weights small values most",
        "tone": "coral",
        "label": "Zero Wall: 1 ÷ 0"
      },
      {
        "t": 1392.804,
        "title": "Memory Line",
        "body": "Fixed ₹ / distance = HM · Fixed units / time = AM",
        "tone": "gold",
        "label": "Memory Line"
      }
    ],
    "beats": [
      1374.824,
      1387.774,
      1397.084
    ],
    "subBeats": [
      {
        "t": 1375.5,
        "text": "Any zero → 1 ÷ 0 undefined (stops HM)"
      },
      {
        "t": 1384.5,
        "text": "Reciprocals weight smallest values most"
      }
    ]
  },
  {
    "t0": 1402.084,
    "kind": "question",
    "heading": "Your Turn · Grouped Harmonic Mean",
    "question": "x = 2 (f=2),  x = 4 (f=4),  x = 8 (f=4). Compute grouped HM.",
    "subPrompt": {
      "t": 1405.084,
      "text": "N = Σf → sum (f ÷ x) → N ÷ Σ(f/x)"
    },
    "hold": {
      "start": 1414.334,
      "end": 1434.334,
      "dur": 20
    },
    "revealAt": 1434.524,
    "answer": "N = 10  ·  f/x = 1.0 + 1.0 + 0.5 = 2.5",
    "answer2": "HM = 10 ÷ 2.5 = 4 (exact)",
    "answer2At": 1438.484,
    "answerTone": "gold",
    "beats": [
      1403.524,
      1408.874,
      1413.274,
      1435.224,
      1438.424,
      1446.174,
      1454.054,
      1458.964
    ],
    "subBeats": [
      {
        "t": 1442,
        "text": "N = 2 + 4 + 4 = 10 · f/x: 1, 1, 0.5"
      },
      {
        "t": 1451.5,
        "text": "Sum = 2.5 → HM = 10 ÷ 2.5 = 4"
      }
    ]
  },
  {
    "t0": 1461.744,
    "kind": "calcSum",
    "heading": "Repairing Wrong HM & Scale vs Origin",
    "given": {
      "t": 1461.744,
      "text": "n = 4, HM = 20  ·  40 was written instead of 10"
    },
    "steps": [
      {
        "t": 1475.384,
        "text": "Σ(1/x) = 4/20 − 1/40 + 1/10 = 0.275",
        "tone": "teal"
      },
      {
        "t": 1491.904,
        "text": "Corrected HM = 4 ÷ 0.275 = 14.55",
        "tone": "gold"
      },
      {
        "t": 1503.004,
        "text": "Scale (×2): GM & HM ×2  ·  Origin (+10): AM only",
        "tone": "teal"
      }
    ],
    "beats": [
      1465.284,
      1472.034,
      1476.704,
      1479.704,
      1483.424,
      1487.674,
      1490.334,
      1494.414,
      1499.964,
      1509.104
    ],
    "subBeats": [
      {
        "t": 1468.5,
        "text": "Repair wrong HM via reciprocal sum"
      },
      {
        "t": 1483.5,
        "text": "0.2 − 0.025 + 0.1 = 0.275"
      }
    ]
  },
  {
    "t0": 1514,
    "kind": "cards",
    "heading": "Scale vs Origin · GM & HM",
    "cards": [
      {
        "t": 1514,
        "title": "Scale (×2)",
        "body": "GM & HM double too",
        "tone": "teal",
        "label": "Scale (×2)"
      },
      {
        "t": 1520,
        "title": "Origin (+10)",
        "body": "Only AM shifts by +10",
        "tone": "coral",
        "label": "Origin (+10)"
      }
    ],
    "beats": [
      1520.274
    ]
  }
];
