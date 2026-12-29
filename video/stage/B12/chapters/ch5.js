window.B12_CHAPTERS = window.B12_CHAPTERS || {};
window.B12_CHAPTERS[5] = [
  {
    "t0": 995.756,
    "kind": "cards",
    "heading": "Godavari Bank · Two-Step BIA Case",
    "cards": [
      {
        "t": 995.756,
        "label": "Year 1 GI",
        "big": "₹240 cr",
        "sub": "Positive ✓",
        "tone": "teal"
      },
      {
        "t": 1009.736,
        "label": "Year 2 GI",
        "big": "−₹30 cr",
        "sub": "Drop sum & count ✗",
        "tone": "coral"
      },
      {
        "t": 1012.156,
        "label": "Year 3 GI",
        "big": "₹300 cr",
        "sub": "Positive ✓",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1013.976,
    "kind": "question",
    "heading": "Godavari Bank · Step 1 (BIA Charge)",
    "question": "GI: Y1 ₹240 cr · Y2 −₹30 cr · Y3 ₹300 cr",
    "question2": "Find the BIA operational risk capital charge (drop Y2)",
    "question2At": 1019.096,
    "options": [],
    "revealAt": 1035.701,
    "answer": "₹40.5 crore",
    "answerTone": "teal",
    "hold": {
      "start": 1023.536,
      "end": 1035.536,
      "dur": 12,
      "pauseSign": true
    },
    "subPrompt": {
      "t": 1019.096,
      "text": "GI: Y1 ₹240 cr · Y2 −₹30 cr · Y3 ₹300 cr"
    }
  },
  {
    "t0": 1035.701,
    "kind": "calcSum",
    "heading": "Step 1 Solution · BIA Capital Charge",
    "steps": [
      {
        "t": 1035.701,
        "text": "240 + 300 = ₹540 cr (drop −30)",
        "tone": "teal"
      },
      {
        "t": 1040.096,
        "text": "540 ÷ 2 = ₹270 cr avg +GI",
        "tone": "teal"
      },
      {
        "t": 1045.576,
        "text": "270 × 15% = ₹40.5 cr charge",
        "tone": "gold",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 1035.701,
      "presses": [
        {
          "t": 1035.701,
          "k": "2"
        },
        {
          "t": 1036.563,
          "k": "4"
        },
        {
          "t": 1037.426,
          "k": "0"
        },
        {
          "t": 1038.289,
          "k": "+"
        },
        {
          "t": 1039.151,
          "k": "3"
        },
        {
          "t": 1040.014,
          "k": "0"
        },
        {
          "t": 1040.876,
          "k": "0"
        },
        {
          "t": 1041.738,
          "k": "÷"
        },
        {
          "t": 1042.601,
          "k": "2"
        },
        {
          "t": 1043.464,
          "k": "×"
        },
        {
          "t": 1044.326,
          "k": "0"
        },
        {
          "t": 1045.188,
          "k": "."
        },
        {
          "t": 1046.051,
          "k": "1"
        },
        {
          "t": 1046.914,
          "k": "5"
        },
        {
          "t": 1047.776,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 1048.576,
    "kind": "question",
    "heading": "Godavari Bank · Step 2 (Op Risk RWA)",
    "question": "Convert ₹40.5 cr capital charge to Operational Risk RWA (× 12.5)",
    "options": [],
    "revealAt": 1072.032,
    "answer": "₹506.25 crore",
    "answerTone": "gold",
    "hold": {
      "start": 1058.032,
      "end": 1072.032,
      "dur": 14,
      "pauseSign": true
    }
  },
  {
    "t0": 1072.032,
    "kind": "calcSum",
    "heading": "Step 2 Solution · Operational Risk RWA",
    "steps": [
      {
        "t": 1072.032,
        "text": "40.5 × 12.5 = ₹506.25 crore RWA",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1077.816,
        "text": "12.5 = 100 ÷ 8% Basel floor (never 100 ÷ 9)",
        "tone": "coral"
      }
    ],
    "calc": {
      "startAt": 1072.032,
      "presses": [
        {
          "t": 1072.032,
          "k": "4"
        },
        {
          "t": 1072.641,
          "k": "0"
        },
        {
          "t": 1073.251,
          "k": "."
        },
        {
          "t": 1073.86,
          "k": "5"
        },
        {
          "t": 1074.469,
          "k": "×"
        },
        {
          "t": 1075.079,
          "k": "1"
        },
        {
          "t": 1075.688,
          "k": "2"
        },
        {
          "t": 1076.297,
          "k": "."
        },
        {
          "t": 1076.907,
          "k": "5"
        },
        {
          "t": 1077.516,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 1085.086,
    "kind": "question",
    "heading": "Quick Event Check · Core Banking Crash",
    "question": "Core banking crashes for 6 hours.",
    "question2": "Which Basel event type is that?",
    "question2At": 1091.796,
    "options": [],
    "revealAt": 1097.836,
    "answer": "Business Disruption & System Failures",
    "answerTone": "coral",
    "hold": {
      "start": 1093.566,
      "end": 1097.566,
      "dur": 4
    },
    "subPrompt": {
      "t": 1091.796,
      "text": "Core banking crashes for 6 hours."
    }
  },
  {
    "t0": 1097.836,
    "kind": "cards",
    "heading": "Basel Event · System Outage",
    "cards": [
      {
        "t": 1097.836,
        "label": "Event Type 6",
        "big": "Business Disruption",
        "sub": "& System Failures",
        "tone": "coral",
        "highlight": true
      }
    ],
    "hold": {
      "start": 1100.316,
      "end": 1104.316,
      "dur": 4
    }
  },
  {
    "t0": 1104.636,
    "kind": "question",
    "heading": "Exam Round · Q1 of 6 (Forex Slip)",
    "question": "Six exam-style questions.",
    "question2": "Q1: Dealer told to sell €2.5L enters Buy",
    "question2At": 1107.716,
    "question3": "Name error type & Basel event category",
    "question3At": 1115.656,
    "options": [],
    "revealAt": 1124.701,
    "answer": "Execution Error · Exec, Delivery & Process Mgmt",
    "answerTone": "gold",
    "hold": {
      "start": 1118.506,
      "end": 1124.506,
      "dur": 6
    },
    "subPrompt": {
      "t": 1115.656,
      "text": "Q1: Dealer told to sell €2.5L enters Buy"
    }
  },
  {
    "t0": 1133.776,
    "kind": "list",
    "heading": "Exam Round · Q2 of 6 (Which Are Right?)",
    "items": [
      {
        "t": 1133.776,
        "label": "1",
        "body": "Three statements",
        "body2": "Tech & cyber = Op Risk",
        "body2At": 1136.416,
        "tone": "teal"
      },
      {
        "t": 1140.856,
        "label": "2",
        "body": "Strategic = Basel Op Risk",
        "tone": "gold"
      },
      {
        "t": 1145.356,
        "label": "3",
        "body": "Untested BCP = Op Risk",
        "body2": "Untested BCP = Op Risk · Right?",
        "body2At": 1150.336,
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 1151.786,
      "end": 1163.786,
      "dur": 12,
      "pauseSign": true
    }
  },
  {
    "t0": 1164.036,
    "kind": "cards",
    "heading": "Q2 Answer · Statements 1 & 3",
    "cards": [
      {
        "t": 1164.036,
        "label": "Correct",
        "big": "1 & 3 Only",
        "sub": "Strategic & Rep excluded",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1171.656,
    "kind": "question",
    "heading": "Exam Round · Q3 of 6 (3 Lines)",
    "question": "In RBI's 3 lines of defence, which line owns daily controls?",
    "options": [],
    "revealAt": 1182.736,
    "answer": "1st Line — Business Unit Management",
    "answer2": "2nd: ORMD · 3rd: Internal Audit",
    "answer2At": 1184.976,
    "answerTone": "teal",
    "hold": {
      "start": 1178.536,
      "end": 1182.536,
      "dur": 4
    }
  },
  {
    "t0": 1190.456,
    "kind": "question",
    "heading": "Exam Round · Q4 of 6 (Beta Gap)",
    "question": "No options: Beta gap between Corporate Finance & Retail Brokerage?",
    "options": [],
    "revealAt": 1210.156,
    "answer": "6 percentage points (18% − 12%)",
    "answerTone": "gold",
    "hold": {
      "start": 1202.006,
      "end": 1210.006,
      "dur": 8
    }
  },
  {
    "t0": 1218.076,
    "kind": "question",
    "heading": "Exam Round · Q5 of 6 (Sub-Activities)",
    "question": "Bond paying agent + public share underwriting",
    "question2": "Name both business lines and their betas",
    "question2At": 1225.516,
    "options": [],
    "revealAt": 1236.336,
    "answer": "Agency Services (15%) & Corp Finance (18%)",
    "answerTone": "coral",
    "hold": {
      "start": 1228.176,
      "end": 1236.176,
      "dur": 8
    },
    "subPrompt": {
      "t": 1225.516,
      "text": "Paying agent on bonds · Underwriting a public issue"
    }
  },
  {
    "t0": 1242.936,
    "kind": "question",
    "heading": "Exam Round · Q6 of 6 (1 Apr 2027)",
    "question": "Which capital approach applies to Indian banks from 1 Apr 2027?",
    "options": [],
    "revealAt": 1256.076,
    "answer": "Basel III Standardised Approach (BI + ILM)",
    "answerTone": "teal",
    "hold": {
      "start": 1251.866,
      "end": 1255.866,
      "dur": 4
    }
  }
];
