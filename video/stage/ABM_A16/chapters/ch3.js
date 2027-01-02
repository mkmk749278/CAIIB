window.ABM_A16_CHAPTERS = window.ABM_A16_CHAPTERS || {};
window.ABM_A16_CHAPTERS[3] = [
  {
    "t0": 851.86,
    "kind": "calcSum",
    "heading": "Your Turn · 5 Gold Loans",
    "given": {
      "t": 851.86,
      "text": "Your turn on the calculator",
      "text2At": 854.2,
      "text2": "Loans (₹ L): 10, 12, 14, 16, 18"
    },
    "hold": {
      "start": 875.162,
      "end": 900.162,
      "dur": 25
    },
    "steps": [
      {
        "t": 900.5,
        "text": "Check step by step",
        "text2At": 902.9,
        "text2": "10+12+14+16+18 = 70 → 70÷5 = ₹14 L"
      },
      {
        "t": 916.5,
        "text": "Gaps from 14 squared:",
        "text2At": 920.5,
        "text2": "(±4)² = 16",
        "text3At": 924,
        "text3": "(±2)² = 4 · 0² = 0"
      },
      {
        "t": 929.3,
        "text": "Sum: 16 + 4 + 0 + 4 + 16 = 40"
      },
      {
        "t": 936.4,
        "text": "Divide by n − 1 = 4",
        "text2At": 941.4,
        "text2": "40 ÷ 4 = 10 (not 40÷5 = 8)",
        "text3At": 945.1,
        "text3": "Dividing by 5 understates variance"
      },
      {
        "t": 950,
        "text": "SD: √10 ≈ ₹3.16 lakh",
        "text2At": 957.2,
        "text2": "Check: 1,020 − 980 = 40 → s²=10, s=3.16"
      }
    ],
    "prompt": {
      "t": 862.2,
      "text": "Find x̄, s² (n − 1), and s",
      "until": 900.5,
      "text2": "Pause if you want more time",
      "text2At": 872.8
    }
  },
  {
    "t0": 970,
    "kind": "cards",
    "heading": "Point Estimate of Proportion · p̂",
    "cards": [
      {
        "t": 970,
        "label": "Shares & Rates",
        "body": "Not always rupee averages",
        "body2At": 973.7,
        "body2": "KYC mismatches & overdue rates",
        "body3At": 984.1,
        "body3": "Unbiased estimator: p̂ = x ÷ n",
        "tone": "gold"
      },
      {
        "t": 996.8,
        "label": "KYC Example",
        "body": "Compliance check at Gomti",
        "body2At": 999.4,
        "body2": "18 mismatches in 150 files",
        "body3At": 1008.2,
        "body3": "p̂ = 18 ÷ 150 = 0.12 (12%)",
        "tone": "teal"
      },
      {
        "t": 1017,
        "label": "Check & Meaning",
        "body": "Reverse: 150 × 0.12 = 18",
        "body2At": 1022.8,
        "body2": "What does 12% mean?",
        "tone": "gold",
        "body3At": 1024.8,
        "body3": "~12 per 100 accounts need update"
      }
    ]
  },
  {
    "t0": 1035.96,
    "kind": "question",
    "heading": "Your Turn · Sample Proportion p̂",
    "question": "Your turn on the calculator",
    "question2At": 1037.8,
    "question2": "250 debit-card applications · 35 late",
    "revealAt": 1063.92,
    "answer": "p̂ = 35 ÷ 250 = 0.14 (14%)",
    "answerTone": "teal",
    "hold": {
      "start": 1053.732,
      "end": 1063.732,
      "dur": 10
    },
    "question3At": 1046.4,
    "question3": "Find unbiased p̂ (decimal & %)",
    "aCues": [
      {
        "t": 1072.7,
        "text": "Reverse check: 250 × 0.14 = 35"
      },
      {
        "t": 1077.9,
        "text": "Clean and exact: 0.14 (14%)"
      }
    ]
  },
  {
    "t0": 1080.02,
    "kind": "cards",
    "heading": "Exam Hall Rule",
    "cards": [
      {
        "t": 1080.02,
        "label": "Past Papers",
        "body": "Do not freeze on simple data",
        "body2At": 1085.6,
        "body2": "5 plain numbers → find mean",
        "tone": "gold"
      },
      {
        "t": 1095.8,
        "label": "Best Mean",
        "body": "Compute sample mean x̄",
        "body2At": 1104.5,
        "body2": "Unbiased, consistent, efficient, sufficient",
        "tone": "teal"
      },
      {
        "t": 1112.8,
        "label": "Variance",
        "body": "Always divide by n − 1, never n",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1124.9,
    "kind": "cards",
    "heading": "Case Study · Kaveri Grameen Bank",
    "cards": [
      {
        "t": 1124.9,
        "label": "Thanjavur Case",
        "body": "5-question exam case study",
        "body2At": 1132.3,
        "body2": "Farm-equipment loan review",
        "body3At": 1140.9,
        "body3": "5 loans: ₹16 L to ₹30 L",
        "tone": "gold"
      },
      {
        "t": 1146.5,
        "label": "Compliance",
        "body": "36 of 200 lacked insurance",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1155.02,
    "kind": "question",
    "heading": "Case Q1 · Best Mean Estimate",
    "question": "Case Q1 · Five farm-equipment loans",
    "question2At": 1156.5,
    "question2": "Loans (₹ L): 16, 18, 22, 24, 30",
    "revealAt": 1182.62,
    "answer": "Sum = 16+18+22+24+30 = 110",
    "answerTone": "teal",
    "hold": {
      "start": 1167.382,
      "end": 1182.382,
      "dur": 15
    },
    "question3At": 1162.4,
    "question3": "Best single guess for branch mean?",
    "aCues": [
      {
        "t": 1193.8,
        "text": "110 ÷ 5 = ₹22 lakh"
      }
    ]
  },
  {
    "t0": 1198.32,
    "kind": "question",
    "heading": "Case Q2 · Variance Error",
    "question": "Question 2 · Clerk's variance",
    "question2At": 1199.7,
    "question2": "Σ(x − x̄)² = 120 (n = 5)",
    "question3At": 1205.7,
    "question3": "Clerk divides 120 by 5",
    "revealAt": 1228.42,
    "answer": "Reported: 120 ÷ 5 = 24",
    "answerTone": "coral",
    "hold": {
      "start": 1213.152,
      "end": 1228.152,
      "dur": 15
    },
    "question4At": 1207.5,
    "question4": "Reported vs true variance? Quality lost?",
    "aCues": [
      {
        "t": 1230.5,
        "text": "True: 120 ÷ 4 = 30"
      },
      {
        "t": 1236.2,
        "text": "Quality lost: Unbiasedness"
      },
      {
        "t": 1239.6,
        "text": "Dividing by n understates spread"
      }
    ]
  },
  {
    "t0": 1245,
    "kind": "cards",
    "heading": "Case Q2 · Sample Standard Deviation",
    "cards": [
      {
        "t": 1245,
        "label": "Sample SD",
        "body": "s = √30 ≈ ₹5.48 lakh",
        "tone": "teal"
      }
    ]
  }
];
