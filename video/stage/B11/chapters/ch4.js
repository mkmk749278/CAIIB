window.B11_CHAPTERS = window.B11_CHAPTERS || {};
window.B11_CHAPTERS[4] = [
  {
    "t0": 1094.019,
    "kind": "list",
    "heading": "LEF Case · Bank Capital & Borrowers",
    "items": [
      {
        "t": 1094.019,
        "label": "Capital Sheet",
        "body": "Equity ₹4,200 · Reserves ₹2,800 · T2 ₹2,500 cr",
        "body2": "Equity 4,200 · Res 2,800 · T2 2,500 cr",
        "body2At": 1100.339,
        "tone": "teal"
      },
      {
        "t": 1112.639,
        "label": "Borrowers",
        "body": "Alpha Steel + Beta Power (Alpha holds 60%)",
        "body2": "60% stake → Connected group",
        "body2At": 1115.839,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1124.959,
    "kind": "question",
    "heading": "LEF Case · Step 1 (Tier 1 Base)",
    "question": "Step 1: Derive the bank's Tier 1 capital base.",
    "question2": "Equity ₹4,200 · Reserves ₹2,800 · T2 ₹2,500 cr → Tier 1?",
    "question2At": 1130.379,
    "options": [],
    "revealAt": 1147.198,
    "answer": "₹7,000 crore (ignore ₹2,500 cr Tier 2)",
    "answerTone": "teal",
    "hold": {
      "start": 1138.873,
      "end": 1146.873,
      "dur": 8.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1157.439,
    "kind": "question",
    "heading": "LEF Case · Step 2 (Alpha Steel)",
    "question": "Alpha: ₹1,100 cr loan + ₹450 cr guarantee (CCF)",
    "question2": "Compare total vs 20% normal limit on ₹7,000 cr T1",
    "question2At": 1167.999,
    "options": [],
    "revealAt": 1190.459,
    "answer": "₹1,550 cr vs ₹1,400 cr (+₹150 cr over normal)",
    "answerTone": "gold",
    "hold": {
      "start": 1175.219,
      "end": 1190.219,
      "dur": 15.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1190.459,
    "kind": "calcSum",
    "heading": "Step 2 Solution · Alpha Steel",
    "steps": [
      {
        "t": 1190.459,
        "text": "1,100 + 450 = ₹1,550 cr exposure",
        "tone": "teal"
      },
      {
        "t": 1197.873,
        "text": "20% × 7,000 = ₹1,400 cr (+₹150 cr over)",
        "tone": "coral"
      },
      {
        "t": 1209.779,
        "text": "Needs Board OK · Inside 25% (₹1,750 cr)",
        "tone": "gold",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 1190.459,
      "presses": [
        {
          "t": 1190.459,
          "k": "7"
        },
        {
          "t": 1192.55,
          "k": "0"
        },
        {
          "t": 1194.641,
          "k": "0"
        },
        {
          "t": 1196.732,
          "k": "0"
        },
        {
          "t": 1198.823,
          "k": "×"
        },
        {
          "t": 1200.915,
          "k": "0"
        },
        {
          "t": 1203.006,
          "k": "."
        },
        {
          "t": 1205.097,
          "k": "2"
        },
        {
          "t": 1207.188,
          "k": "0"
        },
        {
          "t": 1209.279,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 1215.639,
    "kind": "question",
    "heading": "LEF Case · Step 3 (Connected Group)",
    "question": "Alpha (60% of Beta) = Connected Group · Beta loan ₹300 cr",
    "question2": "Add ₹300 cr to ₹1,550 cr — breach over ₹1,750 cr?",
    "question2At": 1225.119,
    "subPrompt": {
      "t": 1222.219,
      "text": "Beta Power loan = ₹300 cr"
    },
    "options": [],
    "revealAt": 1244.634,
    "answer": "₹1,850 cr → ₹100 cr breach (26.43% of T1)",
    "answerTone": "coral",
    "hold": {
      "start": 1234.449,
      "end": 1244.449,
      "dur": 10.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1244.634,
    "kind": "calcSum",
    "heading": "Step 3 Solution · Group Breach",
    "steps": [
      {
        "t": 1244.634,
        "text": "1,550 + 300 = ₹1,850 cr (> ₹1,750 cr by ₹100 cr)",
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 1256.359,
        "text": "1,850 ÷ 7,000 = 26.43% of Tier 1",
        "tone": "gold"
      }
    ],
    "calc": {
      "startAt": 1256.359,
      "presses": [
        {
          "t": 1256.359,
          "k": "1"
        },
        {
          "t": 1257.206,
          "k": "8"
        },
        {
          "t": 1258.052,
          "k": "5"
        },
        {
          "t": 1258.899,
          "k": "0"
        },
        {
          "t": 1259.746,
          "k": "÷"
        },
        {
          "t": 1260.592,
          "k": "7"
        },
        {
          "t": 1261.439,
          "k": "0"
        },
        {
          "t": 1262.286,
          "k": "0"
        },
        {
          "t": 1263.132,
          "k": "0"
        },
        {
          "t": 1263.979,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 1264.779,
    "kind": "question",
    "heading": "LEF Case · Step 4 (10% Threshold)",
    "question": "10% LEF threshold on ₹7,000 cr T1 — is Beta (₹300 cr) a standalone LE?",
    "options": [],
    "revealAt": 1286.179,
    "answer": "Threshold = ₹700 cr → Beta is NOT standalone LE",
    "answer2": "Yet group breaches cap by ₹100 cr",
    "answer2At": 1289.599,
    "answerTone": "teal",
    "hold": {
      "start": 1275.939,
      "end": 1285.939,
      "dur": 10.0,
      "pauseSign": true
    }
  },
  {
    "t0": 1302.159,
    "kind": "question",
    "heading": "Layer 4 · Independent Credit Audit",
    "question": "Who audits if rules happened on the ground?",
    "question2": "Above what % of Tier 1 is a Large Exposure?",
    "question2At": 1310.039,
    "options": [],
    "revealAt": 1321.079,
    "answer": "10% of Tier 1 Capital",
    "answer2": "Meet Loan Review Mechanism (LRM)",
    "answer2At": 1323.339,
    "answerTone": "gold",
    "hold": {
      "start": 1316.819,
      "end": 1320.819,
      "dur": 4.0
    }
  },
  {
    "t0": 1326.759,
    "kind": "list",
    "heading": "Loan Review Mechanism (LRM / Credit Audit)",
    "items": [
      {
        "t": 1326.759,
        "label": "LRM",
        "body": "Independent loan-book audit",
        "tone": "teal"
      },
      {
        "t": 1336.059,
        "label": "5 Goals",
        "body": "Weakness · Rating · Prov",
        "body2": "Compliance & Board brief",
        "body2At": 1347.019,
        "body3": "Primary: early weakness",
        "body3At": 1352.159,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1357.239,
        "label": "Exam",
        "body": "Early weakness (not factory)",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1368.099,
    "kind": "trap",
    "heading": "LRM Independence & Board Reporting",
    "myth": {
      "t": 1368.099,
      "strikeAt": 1378.419,
      "label": "Two Myths",
      "body": "Only checks sanction; officer reviews own file"
    },
    "truth": {
      "t": 1378.419,
      "label": "RBI Rule",
      "big": "Independent → Board",
      "sub": "Reports directly to Board / Committee",
      "sub2": "Annual Board policy · Post-sanction scope",
      "sub2At": 1391.727,
      "sub3": "Docs · Covenants · Rating accuracy",
      "sub3At": 1397.687
    }
  },
  {
    "t0": 1407.887,
    "kind": "cards",
    "heading": "LRM Annual Coverage",
    "cards": [
      {
        "t": 1407.887,
        "label": "Annual Cover",
        "big": "30–40%",
        "sub": "Of total loan book / yr",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1415.887,
        "label": "Accounts Covered",
        "big": "Cut-off + 5–10%",
        "sub": "Groups + retail sample",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1427.487,
    "kind": "cards",
    "heading": "LRM Review Cycle & Location",
    "cards": [
      {
        "t": 1427.487,
        "label": "Fresh / Renewed",
        "big": "3–6 Months",
        "sub": "3m for large loans",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1438.467,
        "label": "Ongoing Cycle",
        "big": "3 / 6 / 12m",
        "sub": "H 3m · A 6m · L 12m",
        "tone": "teal"
      },
      {
        "t": 1448.187,
        "label": "Location",
        "big": "Branch Only",
        "sub": "On-site · No visits",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1459.727,
    "kind": "question",
    "heading": "LRM Check 1 · Reporting Line",
    "question": "Check LRM before exam round.",
    "question2": "To whom do Loan Review Officers report directly?",
    "question2At": 1462.847,
    "options": [],
    "revealAt": 1471.027,
    "answer": "Directly to Board / Board Committee",
    "answerTone": "gold",
    "hold": {
      "start": 1466.777,
      "end": 1470.777,
      "dur": 4.0
    }
  },
  {
    "t0": 1474.047,
    "kind": "question",
    "heading": "LRM Check 2 · Portfolio Share",
    "question": "Minimum % of loan portfolio LRM covers yearly?",
    "options": [],
    "revealAt": 1483.047,
    "answer": "At least 30–40%",
    "answerTone": "teal",
    "hold": {
      "start": 1478.777,
      "end": 1482.777,
      "dur": 4.0
    }
  },
  {
    "t0": 1485.527,
    "kind": "question",
    "heading": "LRM Check 3 · High-Risk Cycle",
    "question": "How often is a high-risk account reviewed?",
    "options": [],
    "revealAt": 1494.767,
    "answer": "Every 3 months",
    "answerTone": "coral",
    "hold": {
      "start": 1490.487,
      "end": 1494.487,
      "dur": 4.0
    }
  },
  {
    "t0": 1496.427,
    "kind": "cards",
    "heading": "Layer 4 Recap · LRM",
    "cards": [
      {
        "t": 1496.427,
        "label": "Independence",
        "big": "Board Direct",
        "sub": "Separate from sanction",
        "tone": "teal"
      },
      {
        "t": 1505.987,
        "label": "Coverage",
        "big": "30–40% / yr",
        "sub": "+ 5–10% small · Branch only",
        "tone": "gold"
      }
    ]
  }
];
