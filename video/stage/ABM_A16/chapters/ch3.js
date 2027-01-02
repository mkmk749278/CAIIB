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
    "cues": [
     {
      "t": 902.9,
      "text": "Sum 70 · 70 ÷ 5 = ₹14 lakh"
     }
    ],
    "tone": "gold"
   },
   {
    "t": 916.5,
    "text": "Gaps from 14, squared",
    "cues": [
     {
      "t": 920.5,
      "text": "(±4)² = 16"
     },
     {
      "t": 924,
      "text": "(±4)² = 16 · (±2)² = 4 · 0² = 0"
     },
     {
      "t": 929.3,
      "text": "16 + 4 + 0 + 4 + 16 = 40"
     }
    ],
    "tone": "teal"
   },
   {
    "t": 936.4,
    "text": "Divide by n − 1 = 4",
    "cues": [
     {
      "t": 941.4,
      "text": "40 ÷ 4 = 10 (not 40 ÷ 5 = 8)"
     }
    ],
    "tone": "gold"
   },
   {
    "t": 950,
    "text": "SD: √10 ≈ ₹3.16 lakh",
    "cues": [
     {
      "t": 957.2,
      "text": "Check: 1,020 − 980 = 40 ✓"
     }
    ],
    "tone": "teal"
   }
  ],
  "prompt": {
   "t": 862.2,
   "text": "Find x̄, s² (n − 1) and s",
   "until": 900.5
  }
 },
 {
  "t0": 970,
  "kind": "cards",
  "heading": "Point Estimate of Proportion · p̂",
  "cards": [
   {
    "t": 970,
    "label": "",
    "tone": "gold",
    "big": "Shares & Rates",
    "sub": "Not always rupee averages",
    "sub2": "KYC mismatches & overdue rates",
    "sub2At": 973.7,
    "sub3": "Unbiased estimator: p̂ = x ÷ n",
    "sub3At": 984.1
   },
   {
    "t": 996.8,
    "label": "",
    "tone": "teal",
    "big": "KYC Example",
    "sub": "Compliance check at Gomti",
    "sub2": "18 mismatches in 150 files",
    "sub2At": 999.4,
    "sub3": "p̂ = 18 ÷ 150 = 0.12 (12%)",
    "sub3At": 1008.2
   },
   {
    "t": 1017,
    "label": "",
    "tone": "gold",
    "big": "Check & Meaning",
    "sub": "Reverse: 150 × 0.12 = 18",
    "sub2": "What does 12% mean?",
    "sub2At": 1022.8,
    "sub3": "~12 per 100 accounts need update",
    "sub3At": 1024.8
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
    "label": "",
    "tone": "gold",
    "big": "Past Papers",
    "sub": "Do not freeze on simple data",
    "sub2": "5 plain numbers → find mean",
    "sub2At": 1085.6
   },
   {
    "t": 1095.8,
    "label": "",
    "tone": "teal",
    "big": "Best Mean",
    "sub": "Use the mean x̄",
    "sub2": "Unbiased, consistent, efficient, sufficient",
    "sub2At": 1104.5
   },
   {
    "t": 1112.8,
    "label": "",
    "tone": "coral",
    "big": "Variance",
    "sub": "Always divide by n − 1, never n"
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
    "label": "",
    "tone": "gold",
    "big": "Thanjavur Case",
    "sub": "5-question exam case study",
    "sub2": "Farm-equipment loan review",
    "sub2At": 1132.3,
    "sub3": "5 loans: ₹16 L to ₹30 L",
    "sub3At": 1140.9
   },
   {
    "t": 1146.5,
    "label": "",
    "tone": "coral",
    "big": "Compliance",
    "sub": "36 of 200 lacked insurance"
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
