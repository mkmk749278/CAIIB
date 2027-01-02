window.ABM_C18_CHAPTERS = window.ABM_C18_CHAPTERS || {};
window.ABM_C18_CHAPTERS[6] = [
  {
    "t0": 993.609,
    "kind": "cards",
    "heading": "Case Drill · Girna Commercial Bank",
    "cards": [
      {
        "t": 993.609,
        "label": "OLD DPN",
        "big": "3y 4m",
        "sub": "Full file at Jalgaon",
        "subStages": [
          {
            "t": 996.589,
            "text": "Sukhdev Agro + Nivrutti"
          },
          {
            "t": 1008.069,
            "text": "₹15L DPN · 3y 4m old"
          },
          {
            "t": 1015.049,
            "text": "Godown mortgaged"
          },
          {
            "t": 1020.969,
            "text": "No payment · No AOD"
          },
          {
            "t": 1021.849,
            "text": "Fresh written promise"
          }
        ],
        "tone": "coral"
      },
      {
        "t": 1029.509,
        "label": "2 MORE FACTS",
        "big": "35 Days",
        "sub": "Two more facts",
        "subStages": [
          {
            "t": 1031.249,
            "text": "+2y signed without surety"
          },
          {
            "t": 1039.109,
            "text": "Sale deed 35 days late"
          }
        ],
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1046.749,
    "kind": "question",
    "heading": "Case Q1 · Mortgaged Godown",
    "question": "Too late to sue on the DPN",
    "question2": "Can bank still sue on mortgaged godown?",
    "question2At": 1050.229,
    "hold": {
      "start": 1053.329,
      "end": 1058.329,
      "dur": 5
    },
    "revealAt": 1058.539,
    "answer": "Yes.",
    "answer2": "Mortgage has 12 years",
    "answer2At": 1060.109,
    "answer3": "3 years is only for the note",
    "answer3At": 1061.469
  },
  {
    "t0": 1063.869,
    "kind": "question",
    "heading": "Case Q2 · Fresh Written Promise",
    "question": "Written promise after 3y 4m",
    "question2": "Which law lets the bank sue again?",
    "question2At": 1068.549,
    "hold": {
      "start": 1071.189,
      "end": 1076.189,
      "dur": 5
    },
    "revealAt": 1076.549,
    "answer": "Sec 25(3) of the Contract Act",
    "answer2": "Sec 18 Limitation Act cannot help after expiry",
    "answer2At": 1080.429
  },
  {
    "t0": 1085.829,
    "kind": "question",
    "heading": "Case Q3 · Extra Time Agreement",
    "question": "Is Nivrutti still bound for the machine loan?",
    "hold": {
      "start": 1089.399,
      "end": 1094.399,
      "dur": 5
    },
    "revealAt": 1094.609,
    "answer": "No.",
    "answer2": "Signed +2y agreement without his consent",
    "answer2At": 1095.729,
    "answer3": "If bank only waited, he would stay bound",
    "answer3At": 1100.149
  },
  {
    "t0": 1102.549,
    "kind": "calcSum",
    "heading": "Case Q4 · Late Sale Deed Penalty",
    "given": {
      "t": 1102.549,
      "text": "Repaid 35 days ago · Penalty = ?"
    },
    "hold": {
      "start": 1107.369,
      "end": 1122.369,
      "dur": 15,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 1122.569,
        "text": "35 − 30 free days = 5 delay days",
        "tone": "neutral"
      },
      {
        "t": 1125.3,
        "text": "5 × ₹5,000 = ₹25,000",
        "tone": "teal"
      },
      {
        "t": 1129.3,
        "text": "Not 35 days: first 30 are free",
        "tone": "coral"
      }
    ],
    "calc": {
      "t0": 1122.569,
      "presses": [
        {
          "t": 1122.6,
          "k": "3"
        },
        {
          "t": 1122.7,
          "k": "5"
        },
        {
          "t": 1122.8,
          "k": "−"
        },
        {
          "t": 1123.4,
          "k": "3"
        },
        {
          "t": 1123.5,
          "k": "0"
        },
        {
          "t": 1123.9,
          "k": "="
        },
        {
          "t": 1125.7,
          "k": "×"
        },
        {
          "t": 1126.0,
          "k": "5"
        },
        {
          "t": 1126.1,
          "k": "0"
        },
        {
          "t": 1126.2,
          "k": "0"
        },
        {
          "t": 1126.3,
          "k": "0"
        },
        {
          "t": 1126.6,
          "k": "="
        }
      ],
      "t": 1122.569
    }
  },
  {
    "t0": 1134.089,
    "kind": "question",
    "heading": "Case Q5 · Sell Godown First?",
    "question": "New loan in time · Sukhdev defaults",
    "question2": "Surety says sell godown first. Right?",
    "question2At": 1138.249,
    "hold": {
      "start": 1144.499,
      "end": 1149.499,
      "dur": 5
    },
    "revealAt": 1149.729,
    "answer": "No · Liability is co-extensive"
  },
  {
    "t0": 1154.489,
    "kind": "cards",
    "heading": "One Last Practical Trap",
    "cards": [
      {
        "t": 1154.489,
        "label": "COUNTER TRAP",
        "big": "3-Yr Clock",
        "sub": "Catches many at desk",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1160.449,
    "kind": "question",
    "heading": "Counter Trap · Cashier's Signature",
    "question": "2 yrs after DPN, borrower pays some cash",
    "question2": "Cashier writes & signs the slip",
    "question2At": 1164.389,
    "question3": "Borrower signs nothing",
    "question3At": 1167.649,
    "question4": "Does the 3-year clock restart?",
    "question4At": 1168.509,
    "hold": {
      "start": 1170.499,
      "end": 1175.499,
      "dur": 5
    },
    "revealAt": 1175.829,
    "answer": "No.",
    "answer2": "Borrower or agent must sign",
    "answer2At": 1177.809,
    "answer3": "Cashier's signature does not count",
    "answer3At": 1181.129
  }
];
