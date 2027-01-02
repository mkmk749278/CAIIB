window.ABM_C08_CHAPTERS = window.ABM_C08_CHAPTERS || {};
window.ABM_C08_CHAPTERS[4] = [
  {
    "t0": 899.07,
    "kind": "calcSum",
    "heading": "Case Q1 · Paying a Supplier in Cash",
    "given": {
      "t": 899.07,
      "text": "Sina Bank: Siddheshwar Gears renewal",
      "text2": "CA ₹200 L, CL ₹100 L → pay ₹20 L",
      "text2At": 909.5,
      "cues": [
        {
          "t": 902.59,
          "text": "Rukmini & Meghana review renewal"
        },
        {
          "t": 906.15,
          "text": "Siddheshwar Gears annual renewal"
        },
        {
          "t": 919.13,
          "text": "Does CR rise or fall?"
        },
        {
          "t": 921.65,
          "text": "Check case with CA ₹80 L"
        }
      ]
    },
    "hold": {
      "start": 923.046,
      "end": 949.046,
      "dur": 26
    },
    "steps": [
      {
        "t": 949.5,
        "text": "CA 200: 180 ÷ 80 = 2.25 (UP from 2.0)",
        "cues": [
          {
            "t": 954.07,
            "text": "CR rises: 2.0 → 2.25"
          }
        ]
      },
      {
        "t": 957,
        "text": "CA 80: 60 ÷ 80 = 0.75 (DOWN from 0.80)"
      }
    ],
    "foot": {
      "t": 962.5,
      "text": "Paying supplier helps only if CR > 1",
      "tone": "teal",
      "cues": [
        {
          "t": 964.09,
          "text": "Supplier payout helps when CR > 1"
        }
      ]
    },
    "prompt": {
      "t": 917.5,
      "text": "CR up or down? What if CA was ₹80 L?",
      "until": 949.5
    }
  },
  {
    "t0": 968.11,
    "kind": "calcSum",
    "heading": "Case Q2 · DSCR Check",
    "given": {
      "t": 968.11,
      "text": "PAT ₹40 L · Dep ₹20 L · Int ₹20 L · Prin ₹30 L",
      "text2": "What is Siddheshwar Gears' DSCR?",
      "text2At": 975,
      "cues": [
        {
          "t": 977.27,
          "text": "Compute Siddheshwar Gears DSCR"
        }
      ]
    },
    "hold": {
      "start": 978.256,
      "end": 998.256,
      "dur": 20
    },
    "steps": [
      {
        "t": 999,
        "text": "Cash = 40 + 20 + 20 = ₹80 L"
      },
      {
        "t": 1001.5,
        "text": "Debt Service = 20 + 30 = ₹50 L"
      },
      {
        "t": 1004.8,
        "text": "DSCR = 80 ÷ 50 = 1.60"
      }
    ],
    "foot": {
      "t": 1007,
      "text": "Got 1.20? You forgot Depreciation!",
      "tone": "coral",
      "cues": [
        {
          "t": 1008.57,
          "text": "1.20 means depreciation was missed"
        }
      ]
    }
  },
  {
    "t0": 1010.97,
    "kind": "calcSum",
    "heading": "Case Q3 · DuPont Risk Comparison",
    "given": {
      "t": 1010.97,
      "text": "Both ROE 20%, same asset turnover",
      "text2": "Unit 1 margin 10% · Unit 2 margin 4%",
      "text2At": 1018,
      "cues": [
        {
          "t": 1023.73,
          "text": "Source of Unit 2's 20% ROE?"
        },
        {
          "t": 1026.47,
          "text": "Which unit carries higher risk?"
        }
      ]
    },
    "hold": {
      "start": 1027.526,
      "end": 1042.526,
      "dur": 15
    },
    "steps": [
      {
        "t": 1043,
        "text": "Borrowed money drives Unit 2's ROE",
        "cues": [
          {
            "t": 1044.82,
            "text": "Unit 2 relies on heavy debt"
          }
        ]
      }
    ],
    "foot": {
      "t": 1046.5,
      "text": "At 4% margin, a small dip wipes profit",
      "tone": "coral"
    },
    "prompt": {
      "t": 1022.5,
      "text": "Where does Unit 2 get 20%? Riskier?",
      "until": 1043
    }
  },
  {
    "t0": 1050.99,
    "kind": "calcSum",
    "heading": "Case Q4 · Debtors Collection Delay",
    "given": {
      "t": 1050.99,
      "text": "Credit Sales ₹480 L · Avg Debtors ₹60 L",
      "text2": "Terms 30d · 360-day yr: actual days?",
      "text2At": 1058,
      "cues": [
        {
          "t": 1060.72,
          "text": "Use 360-day year convention"
        },
        {
          "t": 1062.85,
          "text": "Actual dealer collection days?"
        }
      ]
    },
    "hold": {
      "start": 1064.006,
      "end": 1079.006,
      "dur": 15
    },
    "steps": [
      {
        "t": 1079.6,
        "text": "Debtors Turnover = 480 ÷ 60 = 8×"
      },
      {
        "t": 1082.5,
        "text": "Collection Days = 360 ÷ 8 = 45 days"
      }
    ],
    "foot": {
      "t": 1086,
      "text": "15 days late — ask why!",
      "tone": "coral"
    }
  },
  {
    "t0": 1090.15,
    "kind": "calcSum",
    "heading": "Case Q5 · Spot the Deal-Breaker",
    "given": {
      "t": 1090.15,
      "text": "CR 1.4 · Margin 9% · D/E 1.2 · DSCR 0.85",
      "text2": "Which ratio should stop Rukmini?",
      "text2At": 1101,
      "cues": [
        {
          "t": 1104.72,
          "text": "Spot the single red flag"
        }
      ]
    },
    "hold": {
      "start": 1105.796,
      "end": 1111.796,
      "dur": 6
    },
    "steps": [
      {
        "t": 1112.2,
        "text": "DSCR = 0.85 (only 85p per ₹1 due)"
      }
    ],
    "foot": {
      "t": 1116.5,
      "text": "Other 3 ratios cannot cover cash deficit",
      "tone": "coral"
    }
  },
  {
    "t0": 1119.97,
    "kind": "calcSum",
    "heading": "4-Point Memory Recall",
    "given": {
      "t": 1119.97,
      "text": "1. Stock or Debtors out of Quick Assets?",
      "text2": "2. Is 1.33 a law? · 3. DSCR top?",
      "text2At": 1126.5,
      "cues": [
        {
          "t": 1127.99,
          "text": "Q2: Is 1.33 a strict law?"
        },
        {
          "t": 1134.49,
          "text": "Q4: Name 3 DuPont drivers"
        }
      ]
    },
    "hold": {
      "start": 1136.906,
      "end": 1166.906,
      "dur": 30
    },
    "steps": [
      {
        "t": 1167.4,
        "text": "1. Stock out · 2. Yardstick, not law",
        "cues": [
          {
            "t": 1170.95,
            "text": "1.33 is only a benchmark"
          }
        ]
      },
      {
        "t": 1172,
        "text": "3. PAT + Dep + Int on top of DSCR",
        "cues": [
          {
            "t": 1173.37,
            "text": "DSCR numerator: PAT + Dep + Int"
          }
        ]
      }
    ],
    "foot": {
      "t": 1176.5,
      "text": "4. Margin × Asset Turnover × Multiplier",
      "tone": "teal"
    },
    "prompt": {
      "t": 1132.5,
      "text": "4. Three parts of DuPont analysis?",
      "until": 1167.4
    }
  },
  {
    "t0": 1179.8,
    "kind": "safeEnd",
    "title": "One Doubt to Keep",
    "body": "What if 31 March accounts are dressed up?",
    "body2": "Next: when ratios look too good",
    "body2At": 1192,
    "tone": "gold",
    "cues": [
      {
        "t": 1181.92,
        "text": "One caution on year-end ratios"
      },
      {
        "t": 1184.15,
        "text": "Ratios rely on 31 March books"
      },
      {
        "t": 1187.83,
        "text": "Watch for window-dressed accounts"
      }
    ]
  },
  {
    "t0": 1195,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 1197.5
  }
];
