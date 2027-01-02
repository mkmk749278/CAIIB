window.ABM_C15_CHAPTERS = window.ABM_C15_CHAPTERS || {};
window.ABM_C15_CHAPTERS[5] = [
  {
    "t0": 902.034,
    "kind": "cards",
    "heading": "Case Study · Two Credit Files",
    "cards": [
      {
        "t": 902.034,
        "label": "FILE 1 · 10-YR FIRM",
        "big": "₹200L DPG",
        "sub": "Reviewing two files",
        "subStages": [
          {
            "t": 910.494,
            "text": "PAT ₹55L · Dep ₹25L"
          },
          {
            "t": 922.554,
            "text": "Existing Int ₹12L"
          },
          {
            "t": 924.681,
            "text": "₹200L welder · 15% down"
          },
          {
            "t": 934.814,
            "text": "4 half-yr · 4%/half-yr"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 943.774,
        "label": "FILE 2 · GREENFIELD",
        "big": "₹40 Crore",
        "sub": "Paper plant · D:E 3:1",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 955.674,
    "kind": "question",
    "heading": "Case Q1 · Annual Cash Accruals",
    "question": "PAT ₹55L · Dep. ₹25L · Interest ₹12L · Accruals = ?",
    "hold": {
      "start": 959.684,
      "end": 966.684,
      "dur": 7
    },
    "revealAt": 966.914,
    "answer": "₹80 Lakh",
    "answerStages": [
      {
        "t": 975.554,
        "text": "55 + 25 = ₹80L (do NOT add ₹12L interest)"
      }
    ]
  },
  {
    "t0": 983.574,
    "kind": "calcSum",
    "heading": "Case Q2 · Deferred Principal & Instalment",
    "given": {
      "t": 983.574,
      "text": "Welder ₹200L · 15% down · 4 half-yearly parts",
      "stages": []
    },
    "hold": {
      "start": 997.604,
      "end": 1013.604,
      "dur": 16,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 1019.014,
        "text": "Down payment = 200 × 15% = ₹30 Lakh",
        "tone": "neutral"
      },
      {
        "t": 1024.014,
        "text": "Deferred principal = 200 − 30 = ₹170 Lakh",
        "tone": "teal"
      },
      {
        "t": 1031.134,
        "text": "Each principal = 170 ÷ 4 = ₹42.50 Lakh",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1013.834,
      "presses": [
        {
          "t": 1013.834,
          "k": "2"
        },
        {
          "t": 1015.564,
          "k": "0"
        },
        {
          "t": 1017.294,
          "k": "0"
        },
        {
          "t": 1019.024,
          "k": "×"
        },
        {
          "t": 1020.754,
          "k": "1"
        },
        {
          "t": 1022.484,
          "k": "5"
        },
        {
          "t": 1024.214,
          "k": "÷"
        },
        {
          "t": 1025.944,
          "k": "1"
        },
        {
          "t": 1027.674,
          "k": "0"
        },
        {
          "t": 1029.404,
          "k": "0"
        },
        {
          "t": 1031.134,
          "k": "="
        }
      ]
    },
    "prompt": {
      "t": 990.114,
      "text": "Deferred principal = ? · Each principal = ?",
      "until": 1019.014
    }
  },
  {
    "t0": 1034.114,
    "kind": "calcSum",
    "heading": "Case Q3 · First Half-Yearly DPG Instalment",
    "given": {
      "t": 1034.114,
      "text": "Principal ₹42.50L + 4% half-yr interest on ₹170L",
      "stages": []
    },
    "hold": {
      "start": 1044.274,
      "end": 1060.274,
      "dur": 16,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 1066.454,
        "text": "1st interest = 170 × 4% = ₹6.80 Lakh",
        "tone": "teal"
      },
      {
        "t": 1074.274,
        "text": "1st total = 42.50 + 6.80 = ₹49.30 Lakh",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 1060.274,
      "presses": [
        {
          "t": 1060.274,
          "k": "1"
        },
        {
          "t": 1061.274,
          "k": "7"
        },
        {
          "t": 1062.274,
          "k": "0"
        },
        {
          "t": 1063.274,
          "k": "×"
        },
        {
          "t": 1064.274,
          "k": "4"
        },
        {
          "t": 1065.274,
          "k": "÷"
        },
        {
          "t": 1066.274,
          "k": "1"
        },
        {
          "t": 1067.274,
          "k": "0"
        },
        {
          "t": 1068.274,
          "k": "0"
        },
        {
          "t": 1069.274,
          "k": "+"
        },
        {
          "t": 1070.274,
          "k": "4"
        },
        {
          "t": 1071.274,
          "k": "2"
        },
        {
          "t": 1072.274,
          "k": "."
        },
        {
          "t": 1073.274,
          "k": "5"
        },
        {
          "t": 1074.274,
          "k": "="
        }
      ]
    },
    "prompt": {
      "t": 1035.314,
      "text": "First total guaranteed instalment = ?",
      "until": 1066.454
    }
  },
  {
    "t0": 1077.194,
    "kind": "question",
    "heading": "Case Q4 · DPG Difference & Appraisal",
    "question": "Main difference vs Term Loan & why appraise strictly?",
    "hold": {
      "start": 1085.584,
      "end": 1092.584,
      "dur": 7
    },
    "revealAt": 1092.834,
    "answer": "Outlay of funds · Pays on default",
    "answerStages": [
      {
        "t": 1099.174,
        "text": "Fixed asset · bank pays if buyer defaults"
      },
      {
        "t": 1105.874,
        "text": "Appraise strictly like a Term Loan"
      }
    ]
  },
  {
    "t0": 1108.094,
    "kind": "question",
    "heading": "Case Q5 · Appraisal & 3:1 Debt-Equity Split",
    "question": "Which borrower needs Project Appraisal?",
    "question2": "₹40 Cr project at 3:1 D:E — Debt & Equity?",
    "question2At": 1116.994,
    "hold": {
      "start": 1123.414,
      "end": 1133.414,
      "dur": 10
    },
    "revealAt": 1133.654,
    "answer": "Greenfield Plant → 4-Pillar Project Appraisal",
    "answerStages": [
      {
        "t": 1144.434,
        "text": "3:1 = 4 parts → 40 ÷ 4 = ₹10 Cr Equity"
      },
      {
        "t": 1154.754,
        "text": "₹30 Cr Debt + ₹10 Cr Equity"
      }
    ]
  }
];
