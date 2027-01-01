window.ABM_C09_CHAPTERS = window.ABM_C09_CHAPTERS || {};
window.ABM_C09_CHAPTERS[5] = [
  {
    "t0": 912.242,
    "kind": "list",
    "heading": "Case Study · Public Co Renewal",
    "items": [
      {
        "t": 925.982,
        "text": "1. Keep 4 facts + 1 side detail",
        "stages": [
          {
            "t": 931.122,
            "text": "1. P&L reported sales: ₹4,000L"
          },
          {
            "t": 936.882,
            "text": "1. P&L ₹4,000L vs GST ₹3,000L"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 939.982,
        "text": "2. ₹180L repairs in fixed assets",
        "tone": "coral"
      },
      {
        "t": 947.262,
        "text": "3. Turnover ₹4,000L · spouse firm",
        "stages": [
          {
            "t": 952.442,
            "text": "3. ₹480L non-arm's-length service"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 962.002,
        "text": "4. ₹500L loop trade (no goods)",
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 912.242,
      "text": "Public company annual renewal",
      "stages": [
        {
          "t": 973.602,
          "text": "Side: 100% power utility, bill overdue"
        }
      ],
      "tone": "teal"
    }
  },
  {
    "t0": 979.782,
    "kind": "calcSum",
    "heading": "Case Q1 · Missing GST Sales %",
    "given": {
      "t": 979.782,
      "text": "P&L ₹4,000L · GST ₹3,000L"
    },
    "prompt": {
      "t": 989.902,
      "until": 1010.762,
      "text": "% of P&L sales missing from GST?"
    },
    "steps": [
      {
        "t": 1010.762,
        "text": "Gap = 4,000 − 3,000 = ₹1,000L",
        "tone": "gold"
      },
      {
        "t": 1016.122,
        "text": "1,000 ÷ 4,000 × 100 = 25%",
        "tone": "teal"
      },
      {
        "t": 1026.582,
        "text": "Trap: 1,000 ÷ 3,000 = 33.33% (wrong base)",
        "tone": "coral"
      }
    ],
    "calc": {
      "t": 1010.762,
      "presses": [
        {
          "t": 1010.762,
          "k": "4"
        },
        {
          "t": 1011.366,
          "k": "0"
        },
        {
          "t": 1011.971,
          "k": "0"
        },
        {
          "t": 1012.575,
          "k": "0"
        },
        {
          "t": 1013.18,
          "k": "−"
        },
        {
          "t": 1013.784,
          "k": "3"
        },
        {
          "t": 1014.389,
          "k": "0"
        },
        {
          "t": 1014.993,
          "k": "0"
        },
        {
          "t": 1015.598,
          "k": "0"
        },
        {
          "t": 1016.202,
          "k": "÷"
        },
        {
          "t": 1016.806,
          "k": "4"
        },
        {
          "t": 1017.411,
          "k": "0"
        },
        {
          "t": 1018.015,
          "k": "0"
        },
        {
          "t": 1018.62,
          "k": "0"
        },
        {
          "t": 1019.224,
          "k": "×"
        },
        {
          "t": 1019.829,
          "k": "1"
        },
        {
          "t": 1020.433,
          "k": "0"
        },
        {
          "t": 1021.038,
          "k": "0"
        },
        {
          "t": 1021.642,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 995.442,
      "end": 1010.442,
      "dur": 15,
      "pauseSign": true
    }
  },
  {
    "t0": 1037.862,
    "kind": "question",
    "heading": "Case Q2 · Repairs in Fixed Assets",
    "question": "₹180L repairs in fixed assets — trick & impact?",
    "revealAt": 1061.557,
    "answer": "Capitalising routine revenue expenses",
    "answerStages": [
      {
        "t": 1067.102,
        "text": "Inflates BOTH net profit AND net worth"
      },
      {
        "t": 1074.022,
        "text": "Not the same as low depreciation"
      }
    ],
    "answerTone": "coral",
    "hold": {
      "start": 1051.302,
      "end": 1061.302,
      "dur": 10,
      "pauseSign": true
    }
  },
  {
    "t0": 1083.222,
    "kind": "calcSum",
    "heading": "Case Q3 · Sec 188 Approval & Voting",
    "given": {
      "t": 1083.222,
      "text": "Service ₹480L · Spouse's firm",
      "stages": [
        {
          "t": 1091.282,
          "text": "Service ₹480L vs Turnover ₹4,000L"
        }
      ]
    },
    "prompt": {
      "t": 1098.062,
      "until": 1117.382,
      "text": "Approval needed & who cannot vote?"
    },
    "steps": [
      {
        "t": 1117.382,
        "text": "480 ÷ 4,000 × 100 = 12% (>10% limit)",
        "tone": "gold"
      },
      {
        "t": 1130.022,
        "text": "Ordinary Resolution · Related party barred",
        "tone": "teal"
      },
      {
        "t": 1135.862,
        "text": "Trap: NOT special resolution",
        "tone": "coral"
      }
    ],
    "calc": {
      "t": 1117.382,
      "presses": [
        {
          "t": 1117.382,
          "k": "4"
        },
        {
          "t": 1118.012,
          "k": "8"
        },
        {
          "t": 1118.642,
          "k": "0"
        },
        {
          "t": 1119.272,
          "k": "÷"
        },
        {
          "t": 1119.902,
          "k": "4"
        },
        {
          "t": 1120.532,
          "k": "0"
        },
        {
          "t": 1121.162,
          "k": "0"
        },
        {
          "t": 1121.792,
          "k": "0"
        },
        {
          "t": 1122.422,
          "k": "×"
        },
        {
          "t": 1123.052,
          "k": "1"
        },
        {
          "t": 1123.682,
          "k": "0"
        },
        {
          "t": 1124.312,
          "k": "0"
        },
        {
          "t": 1124.942,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 1102.142,
      "end": 1117.142,
      "dur": 15,
      "pauseSign": true
    }
  },
  {
    "t0": 1147.782,
    "kind": "question",
    "heading": "Case Q4 · No-Movement Loop",
    "question": "₹500L cable sale to sister concern",
    "revealAt": 1171.862,
    "answer": "Round-trip sales / circular trading",
    "answerStages": [
      {
        "t": 1177.962,
        "text": "Fabricates turnover & debtors for limits"
      },
      {
        "t": 1185.482,
        "text": "Channel stuffing ships real goods in March"
      }
    ],
    "answerTone": "coral",
    "hold": {
      "start": 1164.612,
      "end": 1171.612,
      "dur": 7,
      "pauseSign": true
    },
    "question2": "Buys ₹500L copper back — no goods move",
    "question2At": 1154.022,
    "question3": "Name this pattern & why it's a red flag?",
    "question3At": 1159.562
  },
  {
    "t0": 1194.862,
    "kind": "question",
    "heading": "Case Q5 · Public Utility (100% Power)",
    "question": "Electricity utility supplies 100% power",
    "revealAt": 1213.897,
    "answer": "No — public utilities are excluded",
    "answerStages": [
      {
        "t": 1225.762,
        "text": "Operational dependence ≠ related party"
      }
    ],
    "answerTone": "teal",
    "hold": {
      "start": 1208.692,
      "end": 1213.692,
      "dur": 5,
      "pauseSign": true
    },
    "question2": "Bill overdue — related party under Ind AS 24?",
    "question2At": 1202.682
  }
];
