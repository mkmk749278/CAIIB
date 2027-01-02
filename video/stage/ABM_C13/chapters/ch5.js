window.ABM_C13_CHAPTERS = window.ABM_C13_CHAPTERS || {};
window.ABM_C13_CHAPTERS[5] = [
  {
    "t0": 966.035,
    "kind": "cards",
    "heading": "Case File · MSME Receivables",
    "cards": [
      {
        "t": 966.035,
        "label": "INVOICE",
        "big": "₹20 Lakh",
        "sub": "MSME unit file",
        "subStages": [
          {
            "t": 969.435,
            "text": "Trade-receivables desk review"
          },
          {
            "t": 981.175,
            "text": "73 days credit · Precision gearboxes"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 985.535,
        "label": "BUYER",
        "big": "₹340 Cr",
        "sub": "Annual turnover",
        "subStages": [
          {
            "t": 995.015,
            "text": "5 questions · Pause & answer"
          }
        ],
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1001.455,
    "kind": "question",
    "heading": "Case Q1 · Onboarding Threshold",
    "question": "Buyer claims ₹340 Cr < ₹500 Cr, so no TReDS",
    "hold": {
      "start": 1020.935,
      "end": 1027.935,
      "dur": 7,
      "pauseSign": true
    },
    "revealAt": 1028.26,
    "answer": "No — Must Onboard (> ₹250 Cr)",
    "answerStages": [
      {
        "t": 1037.155,
        "text": "Cut to > ₹250 Cr (Nov 2024)"
      },
      {
        "t": 1043.635,
        "text": "Old ₹500 Cr limit is outdated"
      }
    ],
    "question2": "Is the buyer right about the threshold?",
    "question2At": 1013.855
  },
  {
    "t0": 1052.255,
    "kind": "calcSum",
    "heading": "Case Q2 · TReDS Discount & Net",
    "given": {
      "t": 1052.255,
      "text": "₹20 Lakh · 73 days · 9% p.a.",
      "stages": [
        {
          "t": 1062.495,
          "text": "Bid accepted: 9% p.a. (365d)"
        },
        {
          "t": 1066.715,
          "text": "Find Discount & Net credited"
        }
      ]
    },
    "hold": {
      "start": 1073.195,
      "end": 1093.195,
      "dur": 20,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 1093.465,
        "text": "20L × 9% = ₹1,80,000 / yr",
        "tone": "neutral"
      },
      {
        "t": 1103.135,
        "text": "× 73 ÷ 365 = ₹36,000 discount",
        "tone": "gold"
      },
      {
        "t": 1105.915,
        "text": "Net = ₹19,64,000 credited",
        "tone": "teal"
      },
      {
        "t": 1109.215,
        "text": "Check: 1/5 × 9% = 1.8% = ₹36,000",
        "tone": "neutral"
      }
    ],
    "calc": {
      "showAt": 1093.465,
      "presses": [
        {
          "t": 1093.465,
          "k": "2"
        },
        {
          "t": 1094.286,
          "k": "0"
        },
        {
          "t": 1095.107,
          "k": "×"
        },
        {
          "t": 1095.928,
          "k": "9"
        },
        {
          "t": 1096.749,
          "k": "%"
        },
        {
          "t": 1098.915,
          "k": "×"
        },
        {
          "t": 1099.518,
          "k": "7"
        },
        {
          "t": 1100.121,
          "k": "3"
        },
        {
          "t": 1100.724,
          "k": "÷"
        },
        {
          "t": 1101.326,
          "k": "3"
        },
        {
          "t": 1101.929,
          "k": "6"
        },
        {
          "t": 1102.532,
          "k": "5"
        },
        {
          "t": 1103.135,
          "k": "="
        }
      ],
      "result": "36000",
      "resultAt": 1103.135
    },
    "foot": {
      "t": 1105.915,
      "text": "Net Proceeds = ₹19,64,000"
    }
  },
  {
    "t0": 1121.755,
    "kind": "question",
    "heading": "Case Q3 · Default & Quality Set-Off",
    "question": "Buyer withholds ₹5L claiming defect on Day 73",
    "hold": {
      "start": 1142.925,
      "end": 1150.925,
      "dur": 8,
      "pauseSign": true
    },
    "revealAt": 1151.235,
    "answer": "No to Both",
    "answerStages": [
      {
        "t": 1163.175,
        "text": "Without recourse · Unconditional acceptance"
      },
      {
        "t": 1167.195,
        "text": "Zero set-offs for quality disputes"
      }
    ],
    "question2": "Debit seller? Allow quality set-off?",
    "question2At": 1132.915
  },
  {
    "t0": 1175.595,
    "kind": "question",
    "heading": "Case Q4 · Credit Insurance",
    "question": "Financier wants seller to pay insurance premium",
    "hold": {
      "start": 1198.515,
      "end": 1205.515,
      "dur": 7,
      "pauseSign": true
    },
    "revealAt": 1205.835,
    "answer": "No to Both",
    "answerStages": [
      {
        "t": 1207.175,
        "text": "Never billed to seller · Not CRM"
      },
      {
        "t": 1213.995,
        "text": "No capital relief (unlike Guarantee Trust)"
      }
    ],
    "question2": "Bill seller? Count insurance as CRM?",
    "question2At": 1185.875
  },
  {
    "t0": 1221.815,
    "kind": "question",
    "heading": "Case Q5 · Friendly Bill",
    "question": "₹10L friendly bill, no goods shipped",
    "hold": {
      "start": 1242.565,
      "end": 1249.565,
      "dur": 7,
      "pauseSign": true
    },
    "revealAt": 1249.915,
    "answer": "Accommodation / Kite Bill — Refuse",
    "answerStages": [
      {
        "t": 1259.755,
        "text": "RBI strictly bans accommodation bills"
      },
      {
        "t": 1265.335,
        "text": "Always verify actual movement of goods"
      }
    ],
    "question2": "No goods shipped · festival cash",
    "question2At": 1229.915,
    "question3": "What bill is this? What must bank do?",
    "question3At": 1236.535
  }
];
