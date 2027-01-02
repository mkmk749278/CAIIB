window.ABM_C11_CHAPTERS = window.ABM_C11_CHAPTERS || {};
window.ABM_C11_CHAPTERS[3] = [
  {
    "t0": 899.194,
    "kind": "cards",
    "heading": "Why Monthly Drawing Power?",
    "cards": [
      {
        "t": 899.194,
        "label": "SANCTIONED LIMIT",
        "big": "Annual Ceiling",
        "sub": "₹150L CC limit",
        "subStages": [
          {
            "t": 903.474,
            "text": "₹150L CC approved"
          },
          {
            "t": 914.274,
            "text": "Can draw full ₹150L?"
          },
          {
            "t": 916.014,
            "text": "Check monthly stock sheet"
          },
          {
            "t": 926.334,
            "text": "Annual revolving ceiling"
          },
          {
            "t": 938.174,
            "text": "Godown stock & receivables"
          },
          {
            "t": 940.674,
            "text": "Security changes every month"
          }
        ],
        "tone": "neutral"
      },
      {
        "t": 943.814,
        "label": "DRAWING POWER",
        "big": "2 Pools",
        "sub": "Paid Stock + Eligible Debtors",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 952.714,
    "kind": "cards",
    "heading": "Paid Stock & Eligible Debtors",
    "cards": [
      {
        "t": 952.714,
        "label": "PAID STOCK",
        "big": "No Creditors",
        "sub": "Why paid stock?",
        "subStages": [
          {
            "t": 958.107,
            "text": "Stock ₹140L · Cred ₹40L"
          },
          {
            "t": 967.114,
            "text": "Unpaid stock belongs to supplier"
          },
          {
            "t": 976.174,
            "text": "Avoid double financing"
          }
        ],
        "tone": "coral"
      },
      {
        "t": 980.694,
        "label": "ELIGIBLE DEBTORS",
        "big": "≤ 90 Days",
        "sub": "Same rule for debtors",
        "subStages": [
          {
            "t": 990.994,
            "text": "Debtors ₹110L · >90d ₹30L"
          },
          {
            "t": 1000.514,
            "text": "Strip out > 90-day bills"
          },
          {
            "t": 1003.614,
            "text": "Paid stock + safe debtors"
          }
        ],
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1013.394,
    "kind": "calcSum",
    "heading": "Worked Sum · Drawing Power",
    "given": {
      "t": 1013.394,
      "text": "Stock ₹140L · Creditors ₹40L · Margin 25%",
      "stages": [
        {
          "t": 1042.167,
          "text": "100 × 0.75 = ₹75L Stock Value"
        },
        {
          "t": 1045.894,
          "text": "Step 3: Turn to debtors"
        },
        {
          "t": 1052.994,
          "text": "Debtors ₹110L − ₹30L = ₹80L"
        }
      ]
    },
    "steps": [
      {
        "t": 1025.774,
        "text": "Paid Stock: 140 − 40 = ₹100L",
        "tone": "neutral"
      },
      {
        "t": 1033.754,
        "text": "Stock Value: 100 × 75% = ₹75L",
        "tone": "gold"
      },
      {
        "t": 1061.754,
        "text": "Debtors: (110 − 30) × 60% = ₹48L",
        "tone": "teal"
      },
      {
        "t": 1072.214,
        "text": "Drawing Power: 75 + 48 = ₹123L",
        "tone": "gold"
      }
    ],
    "calc": {
      "showAt": 1033.754,
      "presses": [
        {
          "t": 1033.754,
          "k": "1"
        },
        {
          "t": 1035.165,
          "k": "0"
        },
        {
          "t": 1036.577,
          "k": "0"
        },
        {
          "t": 1037.988,
          "k": "×"
        },
        {
          "t": 1039.4,
          "k": "."
        },
        {
          "t": 1040.811,
          "k": "7"
        },
        {
          "t": 1042.223,
          "k": "5"
        },
        {
          "t": 1043.634,
          "k": "="
        },
        {
          "t": 1072.214,
          "k": "7"
        },
        {
          "t": 1073.83,
          "k": "5"
        },
        {
          "t": 1075.446,
          "k": "+"
        },
        {
          "t": 1077.062,
          "k": "4"
        },
        {
          "t": 1078.678,
          "k": "8"
        },
        {
          "t": 1080.294,
          "k": "="
        }
      ],
      "result": "123",
      "resultAt": 1080.294
    },
    "foot": {
      "t": 1080.294,
      "text": "Total Drawing Power = ₹123 Lakh"
    }
  },
  {
    "t0": 1082.194,
    "kind": "question",
    "heading": "The Final Gate · Operative Limit",
    "question": "Sanctioned Limit ₹150L · Drawing Power ₹123L",
    "hold": {
      "start": 1097.804,
      "end": 1102.804,
      "dur": 5,
      "pauseSign": true
    },
    "revealAt": 1103.009,
    "answer": "₹123 Lakh (Lower of the Two)",
    "answerStages": [
      {
        "t": 1113.095,
        "text": "Even if DP hits ₹165L → capped at ₹150L"
      },
      {
        "t": 1121.554,
        "text": "Account always stops at the lower figure"
      }
    ],
    "question2": "Limit ₹150L vs DP ₹123L",
    "question2At": 1089.72,
    "question3": "How much can borrower actually draw?",
    "question3At": 1096.614
  },
  {
    "t0": 1130.094,
    "kind": "calcSum",
    "heading": "Your Turn · DP & Operative Limit",
    "given": {
      "t": 1130.094,
      "text": "Limit ₹90L · Stock ₹100L (Cred ₹20L, 25%)",
      "stages": [
        {
          "t": 1136.794,
          "text": "Limit ₹90L · Stock ₹100L (Cred ₹20L)"
        },
        {
          "t": 1147.074,
          "text": "Debtors ₹70L (>90d ₹10L, 40%)"
        },
        {
          "t": 1154.494,
          "text": "Find Drawing Power & Operative Limit"
        },
        {
          "t": 1202.774,
          "text": "Paid Stock: 100 − 20 = ₹80L"
        },
        {
          "t": 1218.394,
          "text": "Debtors: 60 × 0.60 = ₹36L"
        },
        {
          "t": 1235.414,
          "text": "Operative Limit = Lower = ₹90L"
        }
      ]
    },
    "hold": {
      "start": 1157.144,
      "end": 1197.144,
      "dur": 40,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 1197.374,
        "text": "Paid Stock: 100 − 20 = ₹80L",
        "tone": "neutral"
      },
      {
        "t": 1204.154,
        "text": "Stock Value: 80 × 75% = ₹60L",
        "tone": "gold"
      },
      {
        "t": 1210.474,
        "text": "Debtors: (70 − 10) × 60% = ₹36L",
        "tone": "teal"
      },
      {
        "t": 1222.034,
        "text": "DP = 60 + 36 = ₹96L → Cap at ₹90L",
        "tone": "coral"
      }
    ],
    "calc": {
      "showAt": 1204.154,
      "presses": [
        {
          "t": 1204.154,
          "k": "8"
        },
        {
          "t": 1204.671,
          "k": "0"
        },
        {
          "t": 1205.187,
          "k": "×"
        },
        {
          "t": 1205.704,
          "k": "."
        },
        {
          "t": 1206.221,
          "k": "7"
        },
        {
          "t": 1206.737,
          "k": "5"
        },
        {
          "t": 1207.254,
          "k": "="
        },
        {
          "t": 1222.034,
          "k": "6"
        },
        {
          "t": 1222.786,
          "k": "0"
        },
        {
          "t": 1223.538,
          "k": "+"
        },
        {
          "t": 1224.29,
          "k": "3"
        },
        {
          "t": 1225.042,
          "k": "6"
        },
        {
          "t": 1225.794,
          "k": "="
        }
      ],
      "result": "96",
      "resultAt": 1225.794
    },
    "foot": {
      "t": 1227.634,
      "text": "Operative Limit = ₹90L (lower of ₹96L & ₹90L)"
    }
  }
];
