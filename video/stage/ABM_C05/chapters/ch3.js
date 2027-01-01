window.ABM_C05_CHAPTERS = window.ABM_C05_CHAPTERS || {};
window.ABM_C05_CHAPTERS[3] = [
  {
    "t0": 720.92,
    "kind": "cards",
    "heading": "Balance Sheet vs Profit & Loss",
    "cards": [
      {
        "t": 720.92,
        "label": "Balance Sheet",
        "big": "Photograph",
        "sub": "One single day: 31 March",
        "tone": "teal"
      },
      {
        "t": 731,
        "label": "Profit & Loss",
        "big": "12-Month Film",
        "sub": "Full year performance",
        "sub2": "Walk down two steps at a time",
        "sub2At": 736.12,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 740.68,
    "kind": "calcSum",
    "heading": "Sarang Pumps · P&L Top Half",
    "given": {
      "t": 740.68,
      "text": "Net Sales ₹2,000 L · COGS ₹1,400 L"
    },
    "steps": [
      {
        "t": 751.86,
        "text": "Gross Profit = 2,000 − 1,400 = ₹600 L"
      },
      {
        "t": 757.64,
        "text": "Less OpEx ₹250 L → EBITDA = ₹350 L",
        "text2": "Core cash profit before dep",
        "text2At": 766.74,
        "text3": "Before finance, tax & wear",
        "text3At": 774
      },
      {
        "t": 781.78,
        "text": "Less Dep ₹80 L → EBIT = ₹270 L"
      }
    ],
    "foot": {
      "t": 784.5,
      "text": "EBITDA ₹350 L → EBIT ₹270 L",
      "tone": "gold"
    }
  },
  {
    "t0": 788.16,
    "kind": "cards",
    "heading": "Depreciation · SLM vs WDV",
    "cards": [
      {
        "t": 788.16,
        "label": "Straight Line (SLM)",
        "big": "Fixed ₹/Yr",
        "sub": "Where did ₹80 L come from?",
        "sub2": "Two ways to write off",
        "sub2At": 790.5,
        "sub3": "Same amount every year",
        "sub3At": 793.5,
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 797.2,
        "label": "Written Down (WDV)",
        "big": "Fixed % Left",
        "sub": "% of remaining book value",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 802.78,
    "kind": "calcSum",
    "heading": "Practice · 15% WDV Depreciation",
    "given": {
      "t": 802.78,
      "text": "Machine ₹10 L · 10 yrs · ₹0 salvage",
      "text2": "SLM = ₹1 L every year",
      "text2At": 807.9,
      "text3": "Now try 15% WDV (pause if needed)",
      "text3At": 811,
      "text4": "Find Year 1 & Year 2 depreciation",
      "text4At": 816
    },
    "hold": {
      "start": 818.547,
      "end": 848.547,
      "dur": 30
    },
    "steps": [
      {
        "t": 848.78,
        "text": "Year 1: 15% of ₹10 L = ₹1,50,000"
      },
      {
        "t": 852,
        "text": "Remaining Book Value = ₹8,50,000"
      },
      {
        "t": 854.5,
        "text": "Year 2: 15% of ₹8.5 L = ₹1,27,500"
      }
    ],
    "foot": {
      "t": 857.4,
      "text": "WDV charge falls every year",
      "tone": "teal"
    }
  },
  {
    "t0": 859.7,
    "kind": "calcSum",
    "heading": "Sarang Pumps · EBIT to PAT",
    "given": {
      "t": 859.7,
      "text": "EBIT (Operating Profit) = ₹270 L",
      "text2": "Earned before lenders & tax",
      "text2At": 868
    },
    "steps": [
      {
        "t": 875.6,
        "text": "Less Interest ₹70 L → PBT = ₹200 L"
      },
      {
        "t": 884.82,
        "text": "Less Tax ₹50 L → PAT = ₹150 L"
      }
    ],
    "foot": {
      "t": 895.02,
      "text": "Is ₹150 L max cash to repay?",
      "tone": "gold"
    }
  },
  {
    "t0": 903.24,
    "kind": "calcSum",
    "heading": "PAT to Cash Accruals",
    "given": {
      "t": 903.24,
      "text": "Did Tejal write a cheque for Dep?",
      "text2": "No — ₹80 L is non-cash charge",
      "text2At": 911.22
    },
    "steps": [
      {
        "t": 921.48,
        "text": "PAT ₹150 L + Dep ₹80 L = ₹230 L"
      },
      {
        "t": 932.66,
        "text": "Internal cash for loan principal"
      }
    ],
    "foot": {
      "t": 936,
      "text": "Cash Accruals = ₹230 L",
      "tone": "teal"
    }
  },
  {
    "t0": 942.26,
    "kind": "trap",
    "heading": "Core Revenue vs Other Income",
    "myth": {
      "t": 942.26,
      "label": "Other Income",
      "body": "One-time profit from land sale",
      "body2": "Cannot repeat every year",
      "body2At": 951.06
    },
    "truth": {
      "t": 958.82,
      "label": "Banker's Rule",
      "body": "EMIs fall due every month",
      "body2": "Judge Core Operations only",
      "body2At": 965
    },
    "foot": {
      "t": 967.5,
      "text": "Separate Core Ops from Other Income",
      "tone": "gold"
    }
  },
  {
    "t0": 970.84,
    "kind": "question",
    "heading": "Quick Check · Cash Accruals",
    "question": "Why add Depreciation back to PAT",
    "question2": "when calculating Cash Accruals?",
    "question2At": 974,
    "revealAt": 984.76,
    "answer": "Non-Cash Expense — Zero Cash Left",
    "answer2": "Cash stays in bank to service debt",
    "answer2At": 989.5,
    "answerTone": "teal",
    "hold": {
      "start": 977.597,
      "end": 984.597,
      "dur": 7
    }
  },
  {
    "t0": 995.26,
    "kind": "cards",
    "heading": "Practice Sum 2 · 6-Line P&L",
    "cards": [
      {
        "t": 995.26,
        "label": "Operating Lines",
        "big": "Sales ₹1,000 L",
        "sub": "Full 6-line P&L on board",
        "sub2": "Operating Expenses = ₹140 L",
        "sub2At": 1001.68,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1009.8,
        "label": "Missing Line",
        "big": "COGS = ?",
        "sub": "Sits between Sales & OpEx",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1013,
    "kind": "calcSum",
    "heading": "Practice Sum 2A · Build COGS",
    "given": {
      "t": 1013,
      "text": "Paper gives stock figures",
      "text2": "Build COGS from stock & wages",
      "text2At": 1015.6,
      "text3": "Op. Stock + Purchases + Wages − Cl. Stock",
      "text3At": 1018.8,
      "text4": "90 + 500 + 140 − 80 = ?",
      "text4At": 1027.2
    },
    "hold": {
      "start": 1036.167,
      "end": 1050.167,
      "dur": 14
    },
    "steps": [
      {
        "t": 1050.48,
        "text": "COGS = 90 + 500 + 140 − 80 = ₹650 L"
      }
    ],
    "foot": {
      "t": 1052.1,
      "text": "All 3 lines ready: COGS ₹650 L",
      "tone": "teal"
    }
  },
  {
    "t0": 1054.58,
    "kind": "calcSum",
    "heading": "Practice Sum 2B · Core Accruals",
    "given": {
      "t": 1054.58,
      "text": "Sales 1000 · COGS 650 · OpEx 140",
      "text2": "Dep 50 · Int 40 · Tax 30",
      "text2At": 1061.6
    },
    "hold": {
      "start": 1084.897,
      "end": 1109.897,
      "dur": 25
    },
    "steps": [
      {
        "t": 1110.18,
        "text": "EBITDA = 1000 − 650 − 140 = ₹210 L",
        "text2": "EBITDA Margin = 21%",
        "text2At": 1122.68
      },
      {
        "t": 1131.44,
        "text": "Core PAT = 210 − 120 = ₹90 L",
        "text2": "₹60 L land gain excluded",
        "text2At": 1142.68
      },
      {
        "t": 1148.76,
        "text": "Core Cash Accruals = 90 + 50 = ₹140 L"
      },
      {
        "t": 1157.36,
        "text": "Check: 150 − 60 + 50 = ₹140 L"
      }
    ],
    "foot": {
      "t": 1166.14,
      "text": "EBITDA ₹210 · PAT ₹90 · Cash ₹140 L",
      "tone": "teal"
    },
    "prompt": {
      "t": 1068.22,
      "text": "Other Income: ₹60 L land profit",
      "until": 1110.18,
      "text2": "Find Core EBITDA, PAT & Accruals",
      "text2At": 1075.96
    }
  }
];
