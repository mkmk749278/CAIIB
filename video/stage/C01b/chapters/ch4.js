window.C01b_CHAPTERS = window.C01b_CHAPTERS || {};
window.C01b_CHAPTERS[4] = [
  {
    "t0": 1042.072,
    "kind": "cards",
    "heading": "Kaveri Bank Case · Setup & Offices",
    "cards": [
      {
        "t": 1042.072,
        "label": "Capital",
        "big": "₹1,600 Cr",
        "sub": "Mumbai branch",
        "sub2": "Specialised branch",
        "sub2At": 1046.412,
        "tone": "gold"
      },
      {
        "t": 1054.552,
        "label": "3 Offices",
        "big": "Front·Mid·Back",
        "sub": "Mohan → Front",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1063.352,
    "kind": "cards",
    "heading": "Kaveri Bank Case · Positions & Breach",
    "cards": [
      {
        "t": 1063.352,
        "label": "USD @ ₹85",
        "big": "+6 +14 −11 −5",
        "sub": "Incl. −5M fwd",
        "tone": "gold"
      },
      {
        "t": 1077.332,
        "label": "EUR & GBP",
        "big": "−3M € · −2M £",
        "sub": "₹90 · ₹110",
        "tone": "teal"
      },
      {
        "t": 1087.192,
        "label": "Breach",
        "big": "₹12L Stop-Loss",
        "sub": "Asks Mohan sign",
        "tone": "rose",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1098.792,
    "kind": "calcSum",
    "heading": "Case Step 1 · Closing USD in ₹ Crore",
    "given": {
      "t": 1098.792,
      "text": "Open +6 · +14 · −11 · −5 Fwd @ ₹85"
    },
    "prompt": {
      "t": 1098.792,
      "until": 1117.192,
      "text": "Find closing USD (M & ₹ cr)"
    },
    "steps": [
      {
        "t": 1117.192,
        "text": "6 + 14 − 11 − 5 = +4M USD",
        "tone": "teal"
      },
      {
        "t": 1123.472,
        "text": "(4 × 85) ÷ 10 = ₹34 crore",
        "text2": "Forward sale always counts!",
        "text2At": 1131.292,
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1117.192,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 1117.192,
          "k": "6"
        },
        {
          "t": 1117.873,
          "k": "+"
        },
        {
          "t": 1118.554,
          "k": "1"
        },
        {
          "t": 1119.235,
          "k": "4"
        },
        {
          "t": 1119.916,
          "k": "-"
        },
        {
          "t": 1120.598,
          "k": "1"
        },
        {
          "t": 1121.279,
          "k": "1"
        },
        {
          "t": 1121.96,
          "k": "-"
        },
        {
          "t": 1122.641,
          "k": "5"
        },
        {
          "t": 1123.322,
          "k": "="
        },
        {
          "t": 1123.472,
          "k": "×"
        },
        {
          "t": 1124.75,
          "k": "8"
        },
        {
          "t": 1126.029,
          "k": "5"
        },
        {
          "t": 1127.307,
          "k": "÷"
        },
        {
          "t": 1128.585,
          "k": "1"
        },
        {
          "t": 1129.864,
          "k": "0"
        },
        {
          "t": 1131.142,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1104.822,
      "end": 1116.822,
      "dur": 12.0
    }
  },
  {
    "t0": 1134.312,
    "kind": "calcSum",
    "heading": "Case Step 2 · Shorthand, NOOPL & 9% Charge",
    "given": {
      "t": 1134.312,
      "text": "Cap ₹1,600 cr · $ +34 · € −3M@90 · £ −2M@110"
    },
    "prompt": {
      "t": 1134.312,
      "until": 1159.452,
      "text": "Find Shorthand NOP, Max Cap & 9% Charge"
    },
    "steps": [
      {
        "t": 1159.452,
        "text": "Long ₹34 · Short 27 + 22 = ₹49 cr",
        "tone": "teal"
      },
      {
        "t": 1173.112,
        "text": "NOP = ₹49 cr · Cap = 25% = ₹400 cr",
        "tone": "gold"
      },
      {
        "t": 1184.092,
        "text": "Capital = 49 × 9% = ₹4.41 crore",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1159.452,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 1162.192,
          "k": "2"
        },
        {
          "t": 1164.25,
          "k": "7"
        },
        {
          "t": 1166.308,
          "k": "+"
        },
        {
          "t": 1168.366,
          "k": "2"
        },
        {
          "t": 1170.424,
          "k": "2"
        },
        {
          "t": 1172.482,
          "k": "="
        },
        {
          "t": 1177.072,
          "k": "C"
        },
        {
          "t": 1177.759,
          "k": "1"
        },
        {
          "t": 1178.446,
          "k": "6"
        },
        {
          "t": 1179.133,
          "k": "0"
        },
        {
          "t": 1179.82,
          "k": "0"
        },
        {
          "t": 1180.507,
          "k": "×"
        },
        {
          "t": 1181.194,
          "k": "0"
        },
        {
          "t": 1181.881,
          "k": "."
        },
        {
          "t": 1182.568,
          "k": "2"
        },
        {
          "t": 1183.255,
          "k": "5"
        },
        {
          "t": 1183.942,
          "k": "="
        },
        {
          "t": 1184.092,
          "k": "C"
        },
        {
          "t": 1185.131,
          "k": "4"
        },
        {
          "t": 1186.169,
          "k": "9"
        },
        {
          "t": 1187.208,
          "k": "×"
        },
        {
          "t": 1188.247,
          "k": "0"
        },
        {
          "t": 1189.286,
          "k": "."
        },
        {
          "t": 1190.324,
          "k": "0"
        },
        {
          "t": 1191.363,
          "k": "9"
        },
        {
          "t": 1192.402,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1144.162,
      "end": 1159.162,
      "dur": 15.0
    }
  },
  {
    "t0": 1193.152,
    "kind": "question",
    "heading": "Case Step 3 · ₹12 Lakh Stop-Loss Breach",
    "question": "Stop-loss breach: Can Mohan waive?",
    "options": [
      {
        "t": 1193.152,
        "text": "Yes — Mohan waives",
        "correct": false
      },
      {
        "t": 1198.092,
        "text": "No — Mid Office",
        "correct": true,
        "revealTone": "rose"
      }
    ],
    "revealAt": 1204.062,
    "answer": "Mid Office Escalates",
    "answer2": "Front Cannot Bury",
    "answer2At": 1208.932,
    "answerTone": "rose",
    "hold": {
      "start": 1198.852,
      "end": 1203.852,
      "dur": 5.0
    }
  },
  {
    "t0": 1213.792,
    "kind": "question",
    "heading": "Case Step 4 · Counterparty Confirmation",
    "question": "Can Mohan sign confirmation?",
    "options": [
      {
        "t": 1213.792,
        "text": "Yes — beat cut-off",
        "correct": false
      },
      {
        "t": 1215.332,
        "text": "NO — Back Office",
        "correct": true,
        "revealTone": "rose"
      }
    ],
    "revealAt": 1223.732,
    "answer": "NO!",
    "answer2": "Back Office Only (Except CCIL)",
    "answer2At": 1224.352,
    "answer3": "No Dealer Signs Confirmation",
    "answer3At": 1230.152,
    "answerTone": "rose",
    "hold": {
      "start": 1219.402,
      "end": 1223.402,
      "dur": 4.0
    }
  }
];
