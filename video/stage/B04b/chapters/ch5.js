window.B04b_CHAPTERS = window.B04b_CHAPTERS || {};
window.B04b_CHAPTERS[5] = [
  {
    "t0": 957.154,
    "kind": "cards",
    "heading": "Worked Case · Bank Figures",
    "cards": [
      {
        "t": 964.634,
        "label": "RWA",
        "big": "₹1,80,000 cr",
        "sub": "Risk-weighted assets",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 968.754,
        "label": "Total Capital",
        "big": "₹22,500 cr",
        "sub": "Before P2 add-on",
        "tone": "teal",
        "highlight": true
      }
    ],
    "hold": {
      "start": 972.004,
      "end": 973.004,
      "dur": 1
    }
  },
  {
    "t0": 973.184,
    "kind": "calcSum",
    "heading": "Step 1 · Stress-Test Group",
    "given": {
      "t": 977.724,
      "text": "RWA ₹1,80,000 cr · ₹1 bn = ₹100 cr"
    },
    "prompt": {
      "t": 980.674,
      "until": 987.694,
      "text": "Convert to ₹ bn → Group A / B / C?"
    },
    "steps": [
      {
        "t": 989.034,
        "text": "1,80,000 ÷ 100 = ₹1,800 billion",
        "tone": "teal"
      },
      {
        "t": 997.974,
        "text": "500–2,000 bn → Group B",
        "tone": "gold"
      },
      {
        "t": 1001.254,
        "text": "1 cr = 10 mn → 18,00,000 mn (+1 zero)",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 981.354,
      "end": 987.354,
      "dur": 6
    },
    "foots": [
      {
        "t": 1002.32,
        "text": "1 crore = 10 million",
        "tone": "coral"
      },
      {
        "t": 1004.68,
        "text": "1.8L cr = 18 lakh million",
        "tone": "gold"
      },
      {
        "t": 1009.2,
        "text": "Add 1 zero, never drop 1",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1012.394,
    "kind": "calcSum",
    "heading": "Step 2 · Capital Ratio & Headroom",
    "given": {
      "t": 1016.594,
      "text": "Capital ₹22,500 cr · RWA ₹1,80,000 cr · Min 11.5%"
    },
    "prompt": {
      "t": 1024.074,
      "until": 1036.614,
      "text": "CAR = ?  ·  Headroom above 11.5% = ?"
    },
    "steps": [
      {
        "t": 1036.614,
        "text": "22,500 ÷ 1,80,000 = 12.5%",
        "tone": "teal"
      },
      {
        "t": 1046.054,
        "text": "Headroom = 12.5% − 11.5% = 1.0%",
        "tone": "gold"
      },
      {
        "t": 1037.097,
        "text": "1% × ₹1,80,000 cr = ₹1,800 cr",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1026.404,
      "end": 1036.404,
      "dur": 10
    }
  },
  {
    "t0": 1054.214,
    "kind": "calcSum",
    "heading": "Step 3 · RBI Pillar 2 Add-on",
    "given": {
      "t": 1062.234,
      "text": "Headroom = 1.0% · RBI SREP add-on = +1.0%"
    },
    "prompt": {
      "t": 1067.394,
      "until": 1074.634,
      "text": "Headroom left now = ?"
    },
    "steps": [
      {
        "t": 1074.634,
        "text": "1.0% − 1.0% = 0% (None left)",
        "tone": "coral"
      },
      {
        "t": 1084.274,
        "text": "Need fresh capital or lower risk",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1069.294,
      "end": 1074.294,
      "dur": 5
    },
    "foots": [
      {
        "t": 1075.32,
        "text": "Add-on uses full 1% headroom",
        "tone": "coral"
      },
      {
        "t": 1086.84,
        "text": "Bank flags · RBI sets add-on",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1094.514,
    "kind": "trap",
    "heading": "Two Slips in That Case",
    "myth": {
      "t": 1097.512,
      "title": "Slip 1",
      "text": "÷ 1,000 instead of ÷ 100 (cr → bn)",
      "label": "Slip 1"
    },
    "truth": {
      "t": 1101.834,
      "title": "Slip 2",
      "text": "RBI sets add-on (SREP), not the bank",
      "label": "Slip 2"
    }
  },
  {
    "t0": 1106.054,
    "kind": "question",
    "heading": "Practice Q1 of 12",
    "question": "What is the full form of ICAAP?",
    "options": [
      {
        "t": 1113.094,
        "text": "Say all 5 words"
      }
    ],
    "hold": {
      "start": 1114.404,
      "end": 1118.404,
      "dur": 4
    },
    "foots": [
      {
        "t": 1110.8,
        "text": "Q1: say full form of ICAAP",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1118.674,
    "kind": "question",
    "heading": "Practice Q2 of 12",
    "question": "How many supervisory review principles?",
    "options": [
      {
        "t": 1124.034,
        "text": "Q1: Internal Capital Adequacy Assessment Process"
      }
    ],
    "hold": {
      "start": 1127.784,
      "end": 1131.784,
      "dur": 4
    },
    "foots": [
      {
        "t": 1122.58,
        "text": "Q2: how many Basel principles?",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1132.074,
    "kind": "question",
    "heading": "Practice Q3 of 12 · True Statements",
    "question": "Which TWO statements are true?",
    "options": [
      {
        "t": 1135.814,
        "text": "1. P2 = 3 risks only"
      },
      {
        "t": 1141.014,
        "text": "2. P3 allows > minimum"
      },
      {
        "t": 1146.234,
        "text": "3. Controls also answer P2"
      }
    ],
    "hold": {
      "start": 1152.394,
      "end": 1160.394,
      "dur": 8
    },
    "foots": [
      {
        "t": 1133.24,
        "text": "Q3: mark the 2 true lines",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1160.694,
    "kind": "cards",
    "heading": "Q3 Answer · Pillar Two",
    "cards": [
      {
        "t": 1160.9,
        "label": "Correct",
        "big": "2 & 3 Only",
        "sub": "Covers all material risks",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 1165.52,
        "text": "Q4: Pillar 3 website rules",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1168,
    "kind": "question",
    "heading": "Practice Q4 of 12 · Pillar 3",
    "question": "No home link + 1-year file: 2 rules broken?",
    "options": [
      {
        "t": 1168.5,
        "text": "Spot both website rules"
      }
    ],
    "hold": {
      "start": 1174.744,
      "end": 1180.744,
      "dur": 6
    },
    "foots": [
      {
        "t": 1173.02,
        "text": "Spot both broken rules",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1180.954,
    "kind": "question",
    "heading": "Practice Q5 of 12 · ICAAP Risks",
    "question": "Name 4 ICAAP risks missed by Pillar 1.",
    "options": [
      {
        "t": 1188.014,
        "text": "Q4: Home link + 3-year archive"
      }
    ],
    "hold": {
      "start": 1194.554,
      "end": 1200.554,
      "dur": 6
    },
    "foots": [
      {
        "t": 1188.06,
        "text": "Q5: any 4 ICAAP risks",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1200.714,
    "kind": "cards",
    "heading": "Q5 Answer · ICAAP Risks",
    "cards": [
      {
        "t": 1200.9,
        "label": "Any 4",
        "big": "IRRBB · Liq",
        "sub": "Conc, cyber, model, etc.",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1211,
    "kind": "question",
    "heading": "Practice Q6 of 12 · Deadline",
    "question": "By when must ICAAP reach RBI?",
    "options": [
      {
        "t": 1211.5,
        "text": "Annual RBI deadline"
      }
    ],
    "hold": {
      "start": 1218.214,
      "end": 1222.214,
      "dur": 4
    },
    "foots": [
      {
        "t": 1212.78,
        "text": "Q6: annual RBI deadline",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1222.534,
    "kind": "question",
    "heading": "Practice Q7 of 12 · True Statements",
    "question": "Which TWO are true? (Q6: June)",
    "options": [
      {
        "t": 1229.614,
        "text": "1. External audit"
      },
      {
        "t": 1234.174,
        "text": "2. Unlisted too"
      },
      {
        "t": 1239.694,
        "text": "3. Top group"
      }
    ],
    "hold": {
      "start": 1245.124,
      "end": 1253.124,
      "dur": 8
    },
    "foots": [
      {
        "t": 1243.6,
        "text": "Pick 2",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1253.414,
    "kind": "question",
    "heading": "Practice Q8 of 12 · Group A",
    "question": "Special stress test Group A runs regularly?",
    "options": [
      {
        "t": 1262.754,
        "text": "Q7 Answer: 2 & 3 only"
      }
    ],
    "hold": {
      "start": 1266.494,
      "end": 1271.494,
      "dur": 5
    },
    "foots": [
      {
        "t": 1258.44,
        "text": "Q8: Group A stress test",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1271.734,
    "kind": "question",
    "heading": "Practice Q9 of 12 · Not a Principle",
    "question": "NOT a principle? (Q8: Reverse)",
    "options": [
      {
        "t": 1284,
        "text": "A. Self-assess"
      },
      {
        "t": 1288,
        "text": "B. Above min"
      },
      {
        "t": 1292,
        "text": "C. Act early"
      },
      {
        "t": 1296,
        "text": "D. Match P1"
      }
    ],
    "hold": {
      "start": 1301.074,
      "end": 1309.074,
      "dur": 8
    },
    "foots": [
      {
        "t": 1277.94,
        "text": "Odd one out",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1309.274,
    "kind": "question",
    "heading": "Practice Q10 of 12 · ICAAP Features",
    "question": "NOT among Basel's 5 features? (Q9: D)",
    "options": [
      {
        "t": 1321.674,
        "text": "Board oversight"
      },
      {
        "t": 1324.554,
        "text": "Complex math model"
      }
    ],
    "hold": {
      "start": 1328.234,
      "end": 1334.234,
      "dur": 6
    },
    "foots": [
      {
        "t": 1310.1,
        "text": "Never forced to match Pillar 1",
        "tone": "teal"
      },
      {
        "t": 1314.58,
        "text": "Q10: pick the odd one out",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1334.334,
    "kind": "cards",
    "heading": "Q10 Answer · Proportionality",
    "cards": [
      {
        "t": 1334.5,
        "label": "Not Needed",
        "big": "Complex Model",
        "sub": "Small bank = serious ICAAP",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 1336.04,
        "text": "Proportionality — size matters",
        "tone": "teal"
      },
      {
        "t": 1339.98,
        "text": "Q11: Tier 2 bond issued Aug",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1342.5,
    "kind": "question",
    "heading": "Practice Q11 of 12 · Tier 2 Bond",
    "question": "Issued in August: which table & when?",
    "options": [
      {
        "t": 1343,
        "text": "Which DF table + timing?"
      }
    ],
    "hold": {
      "start": 1349.714,
      "end": 1355.714,
      "dur": 6
    },
    "foots": [
      {
        "t": 1346.72,
        "text": "Which DF table + timing?",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1355.954,
    "kind": "calcSum",
    "heading": "Practice Q12 of 12 · Type the Sum",
    "given": {
      "t": 1364.414,
      "text": "RWA ₹60,000 cr · Cap ₹7,800 cr · +2% over 11.5%"
    },
    "prompt": {
      "t": 1376.014,
      "until": 1405.014,
      "text": "Ratio = ?  ·  Extra capital needed = ?"
    },
    "steps": [
      {
        "t": 1408.034,
        "text": "7,800 ÷ 60,000 = 13.0%",
        "tone": "teal"
      },
      {
        "t": 1411.954,
        "text": "Line 13.5% → shortfall 0.5%",
        "tone": "coral"
      },
      {
        "t": 1415.654,
        "text": "0.5% × ₹60,000 cr = ₹300 cr",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1379.754,
      "end": 1404.754,
      "dur": 25
    },
    "foots": [
      {
        "t": 1358.98,
        "text": "Q12: work out on notepad",
        "tone": "gold"
      },
      {
        "t": 1368.74,
        "text": "Target: 11.5% + 2.0% = 13.5%",
        "tone": "teal"
      },
      {
        "t": 1417.22,
        "text": "9+ right = exam ready",
        "tone": "gold"
      }
    ]
  }
];
