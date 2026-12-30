window.D04_CHAPTERS = window.D04_CHAPTERS || {};
window.D04_CHAPTERS[5] = [
  {
    "t0": 1193.1,
    "kind": "cards",
    "heading": "Full Branch Case \u00b7 31 March 2026",
    "cards": [
      {
        "t": 1193.3,
        "label": "Balance Sheet",
        "big": "31 Mar 26",
        "sub": "Standard portfolio",
        "tone": "teal"
      },
      {
        "t": 1200.15,
        "label": "Branch Book",
        "big": "South Bank",
        "sub": "5 standard buckets",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1205.3,
    "kind": "list",
    "heading": "Standard Loans \u00b7 \u20b9 cr & Rates",
    "items": [
      {
        "t": 1205.5,
        "text": "Farm & Ind. Housing: \u20b9200 cr (0.25%)",
        "tone": "teal"
      },
      {
        "t": 1210.0,
        "text": "Small & Micro (SME): \u20b9100 cr (0.25%)",
        "tone": "teal"
      },
      {
        "t": 1213.5,
        "text": "Medium Enterprises: \u20b950 cr (0.40%!)",
        "tone": "coral"
      },
      {
        "t": 1216.2,
        "text": "CRE-RH \u20b940cr (0.75%) \u00b7 CRE \u20b960cr",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1219.9,
    "kind": "calcSum",
    "heading": "Step 1 \u00b7 Total Standard Provision",
    "given": {
      "t": 1220.1,
      "text": "200 + 100 + 50 (Med!) + 40 + 60"
    },
    "prompt": {
      "t": 1227.5,
      "text": "Find total standard provision",
      "until": 1246.0,
      "text2": "Total standard provision?",
      "text2At": 1230.21
    },
    "hold": {
      "start": 1231.849,
      "end": 1245.849,
      "dur": 14.0
    },
    "steps": [
      {
        "t": 1246.2,
        "text": "Farm 0.50 + Micro 0.25 = \u20b90.75 cr",
        "tone": "teal",
        "text2": "Farm & housing: 200 × 0.25% = ₹0.50 cr",
        "text2At": 1248.63
      },
      {
        "t": 1257.5,
        "text": "Medium: 50 \u00d7 0.40% = \u20b90.20 cr",
        "tone": "coral"
      },
      {
        "t": 1263.5,
        "text": "CRE-RH 0.30 + CRE 0.60 = \u20b90.90 cr",
        "tone": "gold"
      },
      {
        "t": 1269.0,
        "text": "Total Standard = \u20b91.85 cr",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1273.4,
    "kind": "cards",
    "heading": "Step 2 \u00b7 Classify 3 NPAs by Date",
    "cards": [
      {
        "t": 1273.6,
        "label": "Loan 1 \u00b7 \u20b920cr",
        "big": "30 Sep '25",
        "sub": "No sec from start",
        "tone": "coral"
      },
      {
        "t": 1283.5,
        "label": "Loan 2 \u00b7 \u20b940cr",
        "big": "31 Mar '23",
        "sub": "Sec \u20b915 cr",
        "tone": "gold"
      },
      {
        "t": 1291.5,
        "label": "Loan 3 \u00b7 \u20b910cr",
        "big": "31 Mar '21",
        "sub": "Sec \u20b96 cr",
        "sub2": "NPA Mar '21",
        "sub2At": 1293.1,
        "sub3": "Which class?",
        "sub3At": 1299.35,
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1304.559,
      "end": 1312.559,
      "dur": 8.0
    }
  },
  {
    "t0": 1312.6,
    "kind": "cards",
    "heading": "Step 2 Answer \u00b7 NPA Classes",
    "cards": [
      {
        "t": 1312.8,
        "label": "Loan 1 \u00b7 6m",
        "big": "SS Unsec",
        "sub": "25% provision",
        "tone": "coral"
      },
      {
        "t": 1318.5,
        "label": "Loan 2 \u00b7 1y+2y",
        "big": "D2",
        "sub": "40% sec / 100%",
        "tone": "gold"
      },
      {
        "t": 1325.0,
        "label": "Loan 3 \u00b7 4y D",
        "big": "D3",
        "sub": "100% provision",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1328.6,
    "kind": "calcSum",
    "heading": "Step 3 \u00b7 NPA Provision Total",
    "given": {
      "t": 1328.8,
      "text": "L1 \u20b920cr \u00b7 L2 \u20b940cr \u00b7 L3 \u20b910cr"
    },
    "prompt": {
      "t": 1331.5,
      "text": "Calculate each provision & total",
      "until": 1349.1,
      "text2": "Provision on each, and the total?",
      "text2At": 1332.87
    },
    "hold": {
      "start": 1334.989,
      "end": 1348.989,
      "dur": 14.0
    },
    "steps": [
      {
        "t": 1349.3,
        "text": "L1 (SS Unsec): 20 \u00d7 25% = \u20b95 cr",
        "tone": "gold",
        "text2": "L1: 20 × 25% = ₹5 cr",
        "text2At": 1351.17
      },
      {
        "t": 1354.5,
        "text": "L2 (D2): 25 + (15 \u00d7 40%) = \u20b931 cr",
        "tone": "coral"
      },
      {
        "t": 1360.5,
        "text": "L3 (D3): 100% = \u20b910 cr \u2192 \u20b946 cr",
        "tone": "teal",
        "text2": "L3 (D3): all of it, ₹10 cr",
        "text2At": 1361.83
      }
    ]
  },
  {
    "t0": 1364.5,
    "kind": "calcSum",
    "heading": "Step 4 \u00b7 Gross NPA, Net NPA & PCR",
    "given": {
      "t": 1364.7,
      "text": "NPAs \u20b970 cr \u00b7 Specific Prov \u20b946 cr"
    },
    "prompt": {
      "t": 1368.5,
      "text": "Find Gross, Net NPA & PCR",
      "until": 1385.5,
      "text2": "Try it on the calculator",
      "text2At": 1370.45
    },
    "hold": {
      "start": 1373.364,
      "end": 1385.364,
      "dur": 12.0
    },
    "calc": {
      "t": 1394.5,
      "presses": [
        {
          "t": 1394.8,
          "k": "4"
        },
        {
          "t": 1395.2,
          "k": "6"
        },
        {
          "t": 1395.7,
          "k": "\u00f7"
        },
        {
          "t": 1396.2,
          "k": "7"
        },
        {
          "t": 1396.6,
          "k": "0"
        },
        {
          "t": 1397.1,
          "k": "\u00d7"
        },
        {
          "t": 1397.5,
          "k": "1"
        },
        {
          "t": 1397.9,
          "k": "0"
        },
        {
          "t": 1398.3,
          "k": "0"
        },
        {
          "t": 1398.9,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 1385.7,
        "text": "Gross \u20b970 cr \u00b7 Net = \u20b924 cr",
        "tone": "gold"
      },
      {
        "t": 1390.5,
        "text": "Std \u20b91.85 cr stays OUT!",
        "tone": "coral"
      },
      {
        "t": 1395.0,
        "text": "PCR: 46 \u00f7 70 \u00d7 100 = 65.71%",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1401.7,
    "kind": "calcSum",
    "heading": "Exam Form 1 \u00b7 Export Loan D1 + ECGC",
    "given": {
      "t": 1401.9,
      "text": "\u20b990L \u00b7 \u20b96L Susp \u00b7 D1 \u00b7 \u20b934L \u00b7 60%"
    },
    "prompt": {
      "t": 1414.5,
      "text": "What is the total provision?",
      "until": 1432.8,
      "text2": "Total provision?",
      "text2At": 1417.55
    },
    "hold": {
      "start": 1418.764,
      "end": 1432.764,
      "dur": 14.0
    },
    "steps": [
      {
        "t": 1433.0,
        "text": "90 \u2212 6 = \u20b984L \u00b7 84 \u2212 34 = \u20b950L",
        "tone": "gold",
        "text2": "Suspense off: 84. Security off: 50 unsecured",
        "text2At": 1434.77
      },
      {
        "t": 1438.5,
        "text": "60% ECGC = \u20b930L \u2192 \u20b920L @ 100%",
        "tone": "coral"
      },
      {
        "t": 1442.5,
        "text": "Sec: 34 \u00d7 25% = 8.5L \u2192 \u20b928.5L",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1446.9,
    "kind": "calcSum",
    "heading": "Exam Form 2 \u00b7 MSME Erosion + CGTMSE",
    "given": {
      "t": 1447.1,
      "text": "\u20b940L \u00b7 \u20b94L Susp \u00b7 75% \u00b7 Sec \u20b93L"
    },
    "prompt": {
      "t": 1456.5,
      "text": "What is the total provision?",
      "until": 1474.2,
      "text2": "What is the provision?",
      "text2At": 1459.13
    },
    "hold": {
      "start": 1460.144,
      "end": 1474.144,
      "dur": 14.0
    },
    "steps": [
      {
        "t": 1474.4,
        "text": "3L < 10% (4L) \u2192 Loss (sec ignored)",
        "tone": "coral"
      },
      {
        "t": 1480.0,
        "text": "40 \u2212 4 = \u20b936L \u00b7 75% cover = \u20b927L",
        "tone": "gold"
      },
      {
        "t": 1483.5,
        "text": "Uncovered \u20b99L @ 100% = \u20b99L",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1487.0,
    "kind": "question",
    "heading": "Exam Form 3 \u00b7 Date to Asset Class",
    "question": "NPA 31 Dec 2022 \u2192 Class on 31 Mar 2026?",
    "questionAt": 1487.2,
    "options": [
      {
        "t": 1491.5,
        "text": "D1",
        "correct": false
      },
      {
        "t": 1493.0,
        "text": "D2",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 1494.2,
        "text": "D3",
        "correct": false
      }
    ],
    "hold": {
      "start": 1495.664,
      "end": 1501.664,
      "dur": 6.0
    },
    "revealAt": 1501.9,
    "answer": "D2 \u2014 1 yr SS (Dec '23) + 2 yrs 3m Doubtful",
    "answerTone": "teal"
  },
  {
    "t0": 1507.5,
    "kind": "calcSum",
    "heading": "Exam Form 4 \u00b7 PCR Formula Trap",
    "given": {
      "t": 1507.7,
      "text": "GNPA \u20b9250cr \u00b7 Spec \u20b9150 \u00b7 Std \u20b920"
    },
    "prompt": {
      "t": 1514.5,
      "text": "What is the PCR?",
      "until": 1523.8
    },
    "hold": {
      "start": 1517.654,
      "end": 1523.654,
      "dur": 6.0
    },
    "steps": [
      {
        "t": 1524.1,
        "text": "PCR = 150 \u00f7 250 = 60%",
        "tone": "teal"
      },
      {
        "t": 1526.8,
        "text": "Standard \u20b920 cr stays OUT!",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1529.7,
    "kind": "question",
    "heading": "Exam Form 5 \u00b7 Restructured Rating",
    "question": "\u20b9150cr \u00b7 14m \u00b7 12% repaid \u00b7 BB+ \u2014 Upgrade?",
    "questionAt": 1529.9,
    "options": [
      {
        "t": 1536.0,
        "text": "Yes, 12% + 14m",
        "correct": false
      },
      {
        "t": 1539.5,
        "text": "No, BB+ < BBB\u2212",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "hold": {
      "start": 1542.884,
      "end": 1547.884,
      "dur": 5.0
    },
    "revealAt": 1548.2,
    "answer": "No \u2014 \u2265 \u20b9100 cr needs BBB\u2212 or better",
    "answerTone": "coral",
    "answer2": "From ₹100 cr: investment grade only",
    "answer2At": 1549.37,
    "answer3": "BB+ is below BBB−: not allowed",
    "answer3At": 1554.27
  }
];
