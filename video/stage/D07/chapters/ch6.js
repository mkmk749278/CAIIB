window.D07_CHAPTERS = window.D07_CHAPTERS || {};
window.D07_CHAPTERS[6] = [
  {
    "t0": 1011.3,
    "kind": "cards",
    "heading": "Quick Check \u00b7 7 Questions Ahead",
    "cards": [
      {
        "t": 1011.5,
        "label": "Rapid Fire",
        "big": "7 Qs",
        "sub": "Before the mind map",
        "tone": "gold"
      },
      {
        "t": 1013.2,
        "label": "Ready?",
        "big": "Calculator",
        "sub": "For the 2 sums",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1015.287,
      "end": 1018.287,
      "dur": 3.0
    }
  },
  {
    "t0": 1018.5,
    "kind": "question",
    "heading": "Q1 \u00b7 Full-Form Check",
    "question": "Which full form is WRONG?",
    "questionAt": 1018.7,
    "options": [
      {
        "t": 1021.8,
        "text": "RAROC: Risk-Adj Return",
        "correct": false
      },
      {
        "t": 1025.0,
        "text": "RORAC: Risk-Adj Capital",
        "correct": false
      },
      {
        "t": 1028.4,
        "text": "RAPM: Pricing Model",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "hold": {
      "start": 1031.857,
      "end": 1036.857,
      "dur": 5.0
    },
    "revealAt": 1037.0,
    "answer": "RAPM is wrong",
    "answer2": "Perf Measurement (not Pricing)",
    "answer2At": 1038.6,
    "answerTone": "teal"
  },
  {
    "t0": 1043.8,
    "kind": "question",
    "heading": "Q2 \u00b7 Three RAROC Statements",
    "question": "Which RAROC statements hold?",
    "questionAt": 1044.0,
    "options": [
      {
        "t": 1046.5,
        "text": "1. Equal footing",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 1050.5,
        "text": "2. Matches rev/cost/risk",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 1054.5,
        "text": "3. Higher RAROC wins",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "hold": {
      "start": 1059.777,
      "end": 1065.777,
      "dur": 6.0
    },
    "revealAt": 1066.0,
    "answer": "All three \u2014 judged by risk",
    "answerTone": "teal"
  },
  {
    "t0": 1071.0,
    "kind": "question",
    "heading": "Q3 \u00b7 Payments Bank Restriction",
    "question": "Which is NOT permitted?",
    "questionAt": 1071.2,
    "options": [
      {
        "t": 1074.5,
        "text": "Demand deposits \u2264 \u20b92 lakh",
        "correct": false
      },
      {
        "t": 1077.0,
        "text": "75% in short G-Secs",
        "correct": false
      },
      {
        "t": 1079.5,
        "text": "Credit cards (salaried)",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "hold": {
      "start": 1081.727,
      "end": 1086.727,
      "dur": 5.0
    },
    "revealAt": 1086.9,
    "answer": "Credit cards \u2014 a payments bank cannot lend",
    "answerTone": "teal"
  },
  {
    "t0": 1089.8,
    "kind": "calcSum",
    "heading": "Q4 \u00b7 Expected Loss (No Options)",
    "given": {
      "t": 1090.0,
      "text": "EAD \u20b950 cr \u00b7 PD 2% \u00b7 LGD 60%"
    },
    "prompt": {
      "t": 1096.8,
      "text": "Expected loss in lakh?",
      "until": 1110.2
    },
    "hold": {
      "start": 1100.177,
      "end": 1110.177,
      "dur": 10.0
    },
    "calc": {
      "t": 1110.3,
      "presses": [
        {
          "t": 1110.6,
          "k": "5"
        },
        {
          "t": 1111.0,
          "k": "0"
        },
        {
          "t": 1111.5,
          "k": "\u00d7"
        },
        {
          "t": 1112.0,
          "k": "0"
        },
        {
          "t": 1112.4,
          "k": "."
        },
        {
          "t": 1112.8,
          "k": "0"
        },
        {
          "t": 1113.2,
          "k": "2"
        },
        {
          "t": 1113.8,
          "k": "\u00d7"
        },
        {
          "t": 1114.3,
          "k": "0"
        },
        {
          "t": 1114.7,
          "k": "."
        },
        {
          "t": 1115.1,
          "k": "6"
        },
        {
          "t": 1115.8,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 1110.3,
        "text": "50 \u00d7 0.02 = \u20b91 cr",
        "tone": "gold"
      },
      {
        "t": 1114.2,
        "text": "1 \u00d7 0.60 = \u20b90.6 cr = \u20b960 lakh",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1119.4,
    "kind": "calcSum",
    "heading": "Q5 \u00b7 Total Capital (No Options)",
    "given": {
      "t": 1119.6,
      "text": "Desk X \u20b950 cr \u00b7 Desk Y \u20b9120 cr",
      "text2": "Correlation \u03c1 = 0",
      "text2At": 1126.0
    },
    "prompt": {
      "t": 1127.5,
      "text": "What is total capital?",
      "until": 1142.2
    },
    "hold": {
      "start": 1130.047,
      "end": 1142.047,
      "dur": 12.0
    },
    "calc": {
      "t": 1143.2,
      "presses": [
        {
          "t": 1143.5,
          "k": "2"
        },
        {
          "t": 1143.9,
          "k": "5"
        },
        {
          "t": 1144.3,
          "k": "0"
        },
        {
          "t": 1144.7,
          "k": "0"
        },
        {
          "t": 1145.3,
          "k": "+"
        },
        {
          "t": 1145.9,
          "k": "1"
        },
        {
          "t": 1146.3,
          "k": "4"
        },
        {
          "t": 1146.7,
          "k": "4"
        },
        {
          "t": 1147.1,
          "k": "0"
        },
        {
          "t": 1147.5,
          "k": "0"
        },
        {
          "t": 1148.2,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 1143.2,
        "text": "2,500 + 14,400 = 16,900",
        "tone": "gold"
      },
      {
        "t": 1148.0,
        "text": "\u221a16,900 = \u20b9130 cr (\u20b940 saved)",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1152.8,
    "kind": "question",
    "heading": "Q6 \u00b7 SFB Priority Sector Target",
    "question": "What is an SFB's PSL target today?",
    "questionAt": 1153.0,
    "options": [
      {
        "t": 1154.8,
        "text": "60% of ANBC / CEOBE",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 1156.0,
        "text": "75% of ANBC / CEOBE",
        "correct": false
      }
    ],
    "hold": {
      "start": 1157.497,
      "end": 1161.497,
      "dur": 4.0
    },
    "revealAt": 1161.7,
    "answer": "60% of ANBC / CEOBE",
    "answer2": "75% was the old figure",
    "answer2At": 1167.4,
    "answerTone": "teal"
  },
  {
    "t0": 1169.6,
    "kind": "question",
    "heading": "Q7 \u00b7 NPA & Bond Loss Treatment",
    "question": "NPA interest & bond loss?",
    "questionAt": 1169.8,
    "options": [
      {
        "t": 1173.0,
        "text": "Stops \u00b7 Sch 14 deduction",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 1175.5,
        "text": "Continues \u00b7 Sch 16 opex",
        "correct": false
      }
    ],
    "hold": {
      "start": 1177.967,
      "end": 1183.967,
      "dur": 6.0
    },
    "revealAt": 1184.2,
    "answer": "NPA booking stops",
    "answer2": "Bond loss: Sch 14 deduction",
    "answer2At": 1186.5,
    "answerTone": "teal"
  },
  {
    "t0": 1190.5,
    "kind": "mindMap",
    "heading": "Class Mind Map \u00b7 Four Big Ideas",
    "hold": {
      "start": 1196.057,
      "end": 1201.057,
      "dur": 5.0
    },
    "readyAt": 1193.5,
    "doneAt": 1209.0,
    "branches": [
      {
        "t": 1201.3,
        "label": "1. Profit",
        "body": "6 levers \u00b7 Core",
        "tone": "teal"
      },
      {
        "t": 1203.8,
        "label": "2. Models",
        "body": "SFB \u00b7 Pay \u00b7 NaBFID",
        "tone": "gold"
      },
      {
        "t": 1206.2,
        "label": "3. Risk",
        "body": "EL vs UL \u00b7 RAROC",
        "tone": "coral"
      },
      {
        "t": 1208.5,
        "label": "4. Capital",
        "body": "\u221a(C\u2081\u00b2+C\u2082\u00b2+2\u03c1C\u2081C\u2082)",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1211.4,
    "kind": "cards",
    "heading": "Before Next Class \u00b7 Practice Sum",
    "cards": [
      {
        "t": 1211.6,
        "label": "Desk Capitals",
        "big": "\u20b930 & \u20b940 cr",
        "sub": "Correlation \u03c1 = 0.5",
        "tone": "gold"
      },
      {
        "t": 1216.5,
        "label": "Your Task",
        "big": "Total Cap?",
        "sub": "Use \u221a formula",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1220.9,
    "kind": "safeEnd",
    "title": "Next Class Question",
    "body": "Once capital is allocated, does profit beat the hurdle?",
    "tone": "gold"
  },
  {
    "t0": 1232.4,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 1239.2,
    "tone": "teal"
  }
];
