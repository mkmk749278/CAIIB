window.ABM_C19_CHAPTERS = window.ABM_C19_CHAPTERS || {};
window.ABM_C19_CHAPTERS[6] = [
  {
    "t0": 1030.77,
    "kind": "cards",
    "heading": "Case · Recovery Rules",
    "cards": [
      {
        "t": 1033.7,
        "label": "The bank",
        "big": "Udgir Bank",
        "sub": "Branch at Udgir",
        "tone": "gold"
      },
      {
        "t": 1036.4,
        "label": "In the meeting",
        "big": "Suryakant",
        "sub": "Branch Manager",
        "tone": "teal",
        "subStages": [
          {
            "t": 1038.5,
            "text": "Sulabha · Recovery"
          },
          {
            "t": 1040.5,
            "text": "Pandurang · Credit"
          }
        ]
      }
    ]
  },
  {
    "t0": 1041.9,
    "kind": "cards",
    "heading": "Case Study · 3 NPA Loans",
    "cards": [
      {
        "t": 1042.7,
        "label": "1. Godown (CERSAI)",
        "big": "₹80 Lakh",
        "sub": "Marathwada Dal Mills",
        "tone": "gold",
        "highlight": true,
        "subStages": [
          {
            "t": 1047.3,
            "text": "Godown · CERSAI done"
          },
          {
            "t": 1055.4,
            "text": "Udgir Bank: ₹50L"
          },
          {
            "t": 1057.5,
            "text": "Others: ₹20L & ₹10L"
          }
        ]
      },
      {
        "t": 1060.95,
        "label": "2. Tractor Loan",
        "big": "₹15 Lakh",
        "sub": "Farm land security",
        "tone": "coral"
      },
      {
        "t": 1065.7,
        "label": "3. Machinery",
        "big": "₹50 Lakh",
        "sub": "Machinery NPA",
        "tone": "teal",
        "subStages": [
          {
            "t": 1069.1,
            "text": "Only ₹8 lakh due"
          }
        ]
      }
    ]
  },
  {
    "t0": 1072.79,
    "kind": "question",
    "heading": "Case Q1 · Farm Land",
    "question": "SARFAESI notice on ₹15L farm land?",
    "options": [
      {
        "t": 1075,
        "text": "Yes",
        "correct": false
      },
      {
        "t": 1076,
        "text": "No",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 1082.52,
    "answer": "No — farm land excluded",
    "answer2": "Outside SARFAESI at any size",
    "answer2At": 1083.1,
    "hold": {
      "start": 1077.02,
      "end": 1082.52,
      "dur": 5.5
    }
  },
  {
    "t0": 1087.69,
    "kind": "calcSum",
    "heading": "Case Q2 · Consortium",
    "given": {
      "t": 1087.69,
      "text": "Godown ₹80L · Lead share ₹50L"
    },
    "prompt": {
      "t": 1091.5,
      "until": 1115.69,
      "text": "Can lead bank proceed alone?"
    },
    "steps": [
      {
        "t": 1115.69,
        "text": "50 ÷ 80 × 100 = 62.5%",
        "tone": "gold"
      },
      {
        "t": 1121.7,
        "text": "62.5% ≥ 60% → Yes",
        "tone": "teal"
      }
    ],
    "footSeq": [
      {
        "t": 1124.6,
        "text": "Old 75% rule is gone",
        "tone": "coral"
      }
    ],
    "calc": {
      "t": 1115.69,
      "presses": [
        {
          "t": 1115.8,
          "k": "5"
        },
        {
          "t": 1116.1,
          "k": "0"
        },
        {
          "t": 1116.5,
          "k": "/"
        },
        {
          "t": 1117.1,
          "k": "8"
        },
        {
          "t": 1117.4,
          "k": "0"
        },
        {
          "t": 1117.9,
          "k": "*"
        },
        {
          "t": 1118.4,
          "k": "1"
        },
        {
          "t": 1118.65,
          "k": "0"
        },
        {
          "t": 1118.9,
          "k": "0"
        },
        {
          "t": 1119.3,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1095.01,
      "end": 1115.69,
      "dur": 20.7
    }
  },
  {
    "t0": 1128.09,
    "kind": "calcSum",
    "heading": "Case Q3 · 20% Rule",
    "given": {
      "t": 1128.09,
      "text": "Machinery ₹50L · ₹8L unpaid"
    },
    "prompt": {
      "t": 1132.5,
      "until": 1156.67,
      "text": "Can bank use SARFAESI?"
    },
    "steps": [
      {
        "t": 1156.67,
        "text": "8 ÷ 50 × 100 = 16%",
        "tone": "coral"
      },
      {
        "t": 1161,
        "text": "16% < 20% → No SARFAESI",
        "tone": "gold"
      }
    ],
    "footSeq": [
      {
        "t": 1164.1,
        "text": "Recover via another route",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1136.21,
      "end": 1156.67,
      "dur": 20.5
    }
  },
  {
    "t0": 1166.79,
    "kind": "calcSum",
    "heading": "Case Q4 · DRAT Deposit",
    "given": {
      "t": 1166.79,
      "text": "DRT appeal on ₹80 lakh debt"
    },
    "prompt": {
      "t": 1171.5,
      "until": 1192.05,
      "text": "Normal deposit & floor?"
    },
    "steps": [
      {
        "t": 1192.05,
        "text": "50% of ₹80L = ₹40 lakh",
        "tone": "gold"
      },
      {
        "t": 1195,
        "text": "25% floor = ₹20 lakh",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1176.69,
      "end": 1192.05,
      "dur": 15.4
    }
  },
  {
    "t0": 1198.93,
    "kind": "question",
    "heading": "Case Q5 · No CERSAI",
    "question": "RoC done, no CERSAI. Use SARFAESI?",
    "options": [
      {
        "t": 1205,
        "text": "Yes",
        "correct": false
      },
      {
        "t": 1207,
        "text": "No",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 1215.72,
    "answer": "No — CERSAI is mandatory",
    "answer2": "RoC alone is not enough",
    "answer2At": 1216.9,
    "hold": {
      "start": 1210.34,
      "end": 1215.72,
      "dur": 5.4
    }
  },
  {
    "t0": 1222.39,
    "kind": "mindMap",
    "heading": "Class Mind Map",
    "hubTitle": "From memory",
    "hubDoneText": "Complete",
    "doneAt": 1278,
    "branches": [
      {
        "t": 1265.16,
        "label": "Movables",
        "body": "Pledge, hypothecation",
        "tone": "gold",
        "ask": "Gold? Stock?",
        "askAt": 1224.2
      },
      {
        "t": 1268.2,
        "label": "Equitable Mortgage",
        "body": "Title deeds only",
        "tone": "teal",
        "ask": "Bank holds?",
        "askAt": 1228.1
      },
      {
        "t": 1272.65,
        "label": "RoC Registration",
        "body": "30 days",
        "tone": "gold",
        "ask": "Days?",
        "askAt": 1230.9
      },
      {
        "t": 1274.8,
        "label": "SARFAESI Limits",
        "body": "60 · 15 · 45 · 30",
        "tone": "teal",
        "ask": "Four limits?",
        "askAt": 1232.8
      }
    ],
    "center": "From memory",
    "hold": {
      "start": 1234.74,
      "end": 1265.16,
      "dur": 30.4
    }
  },
  {
    "t0": 1281,
    "kind": "safeEnd",
    "title": "To Remember",
    "body": "Right charge → CERSAI → 60 · 15 · 45 · 30",
    "seq": [
      {
        "t": 1284,
        "title": "Charges Ready",
        "body": "Papers signed & registered"
      },
      {
        "t": 1287.1,
        "title": "Next Step",
        "body": "Now the loan money goes out"
      },
      {
        "t": 1288.4,
        "title": "Next Question",
        "body": "How does the bank track loan money?"
      }
    ],
    "tone": "teal"
  },
  {
    "t0": 1292.17,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 1296,
    "tone": "gold"
  }
];
