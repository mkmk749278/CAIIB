window.D02_CHAPTERS = window.D02_CHAPTERS || {};
window.D02_CHAPTERS[4] = [
  {
    "t0": 1004.9,
    "kind": "question",
    "heading": "Recall · Stock Statement Age",
    "question": "How old can a stock statement be before DP turns irregular?",
    "questionAt": 1005.1,
    "options": [],
    "hold": {
      "start": 1012.791,
      "end": 1015.791,
      "dur": 3.0
    },
    "revealAt": 1016.1,
    "answer": "3 months",
    "answerTone": "gold",
    "question2": "How old can a stock statement be?",
    "question2At": 1007.05
  },
  {
    "t0": 1017.1,
    "kind": "cards",
    "heading": "Three NPA Shelves · Ageing Timeline",
    "cards": [
      {
        "t": 1017.3,
        "label": "Shelf 1",
        "big": "Sub-Standard",
        "sub": "NPA ≤ 12 months",
        "tone": "teal",
        "sub2": "NPA up to 12m",
        "sub2At": 1022.97,
        "highlightAt": 1022.97
      },
      {
        "t": 1027.8,
        "label": "Shelf 2",
        "big": "Doubtful",
        "sub": "D1 / D2 / D3",
        "tone": "gold"
      },
      {
        "t": 1034.0,
        "label": "Shelf 3",
        "big": "Loss",
        "sub": "Not written off",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1038.3,
    "kind": "question",
    "heading": "Exam Date Check · NPA on 31 Mar 2025",
    "question": "Loan turned NPA on 31 Mar 2025. Shelf on 31 Dec 2025?",
    "questionAt": 1038.5,
    "options": [],
    "hold": {
      "start": 1048.441,
      "end": 1053.441,
      "dur": 5.0
    },
    "revealAt": 1053.7,
    "answer": "Sub-Standard (9m <= 12m; D1 after 31 Mar 2026)",
    "answerTone": "teal",
    "question2": "Loan turned NPA on 31 Mar 2025",
    "question2At": 1041.63,
    "question3": "NPA on 31 Mar 2025: which shelf on 31 Dec 2025?",
    "question3At": 1045.87,
    "answer2": "stays sub-standard up",
    "answer2At": 1057.83
  },
  {
    "t0": 1063.2,
    "kind": "cards",
    "heading": "Doubtful D1 & Loss Asset Definition",
    "cards": [
      {
        "t": 1063.4,
        "label": "30 Apr 2026",
        "big": "Doubtful D1",
        "sub": "Past 12m in Sub-Std",
        "tone": "gold"
      },
      {
        "t": 1068.1,
        "label": "Loss Shelf",
        "big": "Found Loss",
        "sub": "Bank / auditor / RBI",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1074.5,
    "kind": "cards",
    "heading": "Security Erosion · Jumping Shelves (NPAs Only)",
    "cards": [
      {
        "t": 1074.7,
        "label": "Rule",
        "big": "NPAs Only",
        "sub": "Skips aging steps",
        "tone": "teal",
        "sub2": "Jumps to D / Loss",
        "sub2At": 1078.23,
        "highlightAt": 1078.23
      },
      {
        "t": 1082.8,
        "label": "< 50% Assessed",
        "big": "-> Doubtful",
        "sub": "÷ last assessed",
        "tone": "gold",
        "sub2": "< 50% assessed",
        "sub2At": 1087.89,
        "highlightAt": 1087.89
      },
      {
        "t": 1092.5,
        "label": "< 10% of Loan",
        "big": "-> Loss",
        "sub": "Security ignored",
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1098.9,
    "kind": "calcSum",
    "heading": "Worked Sum · Security Erosion Check",
    "given": {
      "t": 1099.1,
      "text": "Sub-Std NPA ₹100L · Assessed ₹80L · Fresh Val ₹35L",
      "text2": "Security: ₹80L then, ₹35L now",
      "text2At": 1102.79
    },
    "calc": {
      "t": 1108.6,
      "presses": [
        {
          "t": 1108.6,
          "k": "3"
        },
        {
          "t": 1109.1,
          "k": "5"
        },
        {
          "t": 1109.6,
          "k": "÷"
        },
        {
          "t": 1110.1,
          "k": "8"
        },
        {
          "t": 1110.6,
          "k": "0"
        },
        {
          "t": 1111.1,
          "k": "="
        },
        {
          "t": 1119.1,
          "k": "C"
        },
        {
          "t": 1119.5,
          "k": "3"
        },
        {
          "t": 1119.9,
          "k": "5"
        },
        {
          "t": 1120.3,
          "k": "÷"
        },
        {
          "t": 1120.7,
          "k": "1"
        },
        {
          "t": 1121.0,
          "k": "0"
        },
        {
          "t": 1121.3,
          "k": "0"
        },
        {
          "t": 1121.7,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 1108.6,
        "text": "35/80 = 43.75% (< 50%) -> Doubtful",
        "tone": "gold",
        "text2": "43.75% is below half: Doubtful",
        "text2At": 1114.25
      },
      {
        "t": 1119.1,
        "text": "35 / 100 = 35% (> 10%) -> NOT Loss",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1123.5,
    "kind": "trap",
    "heading": "Denominator Trap · Watch the Bottom Number",
    "myth": {
      "t": 1123.7,
      "label": "50% Test",
      "body": "Divide by LAST ASSESSED value (₹80L)",
      "tone": "gold"
    },
    "truth": {
      "t": 1127.5,
      "label": "10% Test",
      "body": "Divide by LOAN OUTSTANDING (₹100L)",
      "tone": "coral"
    }
  },
  {
    "t0": 1131.1,
    "kind": "calcSum",
    "heading": "Your Turn · Doubtful or Loss?",
    "given": {
      "t": 1131.3,
      "text": "NPA ₹50L · Assd ₹40L · Now ₹4L"
    },
    "prompt": {
      "t": 1136.5,
      "text": "Doubtful or Loss?",
      "until": 1155.1
    },
    "hold": {
      "start": 1140.081,
      "end": 1155.081,
      "dur": 15.0,
      "pauseSign": true
    },
    "calc": {
      "t": 1155.3,
      "presses": [
        {
          "t": 1155.3,
          "k": "4"
        },
        {
          "t": 1155.9,
          "k": "÷"
        },
        {
          "t": 1156.5,
          "k": "5"
        },
        {
          "t": 1157.0,
          "k": "0"
        },
        {
          "t": 1157.5,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 1155.3,
        "text": "4 / 50 = 8% of loan (< 10%) -> Loss ✓",
        "tone": "coral",
        "text2": "8% of the loan, under 10%: Loss",
        "text2At": 1159.68
      }
    ]
  },
  {
    "t0": 1163.2,
    "kind": "cards",
    "heading": "RBI Expected Credit Loss (ECL) Directions",
    "cards": [
      {
        "t": 1163.4,
        "label": "Issued",
        "big": "27 Apr 2026",
        "sub": "Effective 1 Apr 2027",
        "tone": "gold",
        "sub2": "ECL: Expected Credit Loss",
        "sub2At": 1166.81,
        "highlightAt": 1166.81
      },
      {
        "t": 1176.4,
        "label": "3 Stages",
        "big": "S1 · S2 · S3",
        "sub": "Healthy · >30d · NPA",
        "tone": "teal",
        "sub2": "NPA rules stay",
        "sub2At": 1185.39,
        "highlightAt": 1185.39
      }
    ]
  },
  {
    "t0": 1187.1,
    "kind": "question",
    "heading": "Ageing Check 1 · 14 Months Old NPA",
    "question": "An NPA is 14 months old, security intact. Which shelf?",
    "questionAt": 1187.3,
    "options": [],
    "hold": {
      "start": 1193.611,
      "end": 1196.611,
      "dur": 3.0
    },
    "revealAt": 1196.9,
    "answer": "Doubtful D1 (past 12m in Sub-Standard)",
    "answerTone": "gold",
    "question2": "NPA 14 months old, security intact. Which shelf?",
    "question2At": 1189.17
  },
  {
    "t0": 1202.2,
    "kind": "question",
    "heading": "Ageing Check 2 · ECL Effective Date",
    "question": "On what date do RBI's ECL Directions take effect?",
    "questionAt": 1202.4,
    "options": [],
    "hold": {
      "start": 1206.591,
      "end": 1209.591,
      "dur": 3.0
    },
    "revealAt": 1209.8,
    "answer": "1 April 2027 (after 31 Dec 2026 exam cut-off)",
    "answerTone": "teal",
    "answer2": "after cut-off thirty-first",
    "answer2At": 1212.17
  },
  {
    "t0": 1220.9,
    "kind": "cards",
    "heading": "Chapter 4 Recap · Ageing & ECL",
    "cards": [
      {
        "t": 1221.1,
        "label": "Shelves",
        "big": "12m -> D1",
        "sub": "Skips aging steps",
        "tone": "gold"
      },
      {
        "t": 1227.5,
        "label": "ECL",
        "big": "1 Apr 2027",
        "sub": "IRAC rules stay active",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1232.8,
    "kind": "question",
    "heading": "Mixed Check · Classify All Three",
    "question": "Paddy 1 season · Card 95d · NPA security 7% of loan?",
    "questionAt": 1233.0,
    "options": [],
    "hold": {
      "start": 1245.001,
      "end": 1250.001,
      "dur": 5.0
    },
    "revealAt": 1250.0,
    "answer": "Paddy: Standard · Card: NPA · 7% Sec: Loss",
    "answerTone": "gold",
    "answer2": "card NPA.",
    "answer2At": 1253.81,
    "answer3": "security under ten per cent",
    "answer3At": 1255.15
  }
];
