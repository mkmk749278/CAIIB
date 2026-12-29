window.B13b_CHAPTERS = window.B13b_CHAPTERS || {};
window.B13b_CHAPTERS[4] = [
  {
    "t0": 1065.132,
    "kind": "cards",
    "heading": "Three-Bucket Rupee Case",
    "cards": [
      {
        "t": 1065.132,
        "label": "Full Case",
        "big": "3 Buckets",
        "sub": "Step-by-step math",
        "tone": "gold"
      },
      {
        "t": 1073.232,
        "label": "Sequence",
        "big": "D1 → D7 → D14",
        "sub": "One bucket at a time",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 1081.892,
    "kind": "question",
    "heading": "Step 1 · Day 1 Mismatch",
    "question": "Day 1: In ₹480 cr · Out ₹500 cr",
    "question2": "Compute 480 − 500 on your calculator.",
    "question2At": 1088.432,
    "options": [],
    "revealAt": 1099.032,
    "answer": "−₹20 crore",
    "answerTone": "coral",
    "hold": {
      "start": 1093.882,
      "end": 1098.882,
      "dur": 5
    },
    "subPrompt": {
      "t": 1088.432,
      "text": "Day 1: In ₹480 cr · Out ₹500 cr"
    }
  },
  {
    "t0": 1103.852,
    "kind": "question",
    "heading": "Step 2 · Day 1 Cap (5%)",
    "question": "20 ÷ 500 × 100 = ?",
    "question2": "What % do you get — inside the 5% cap?",
    "question2At": 1111.772,
    "options": [],
    "revealAt": 1125.832,
    "answer": "4% — within 5% cap ✓",
    "answerTone": "teal",
    "hold": {
      "start": 1115.642,
      "end": 1125.642,
      "dur": 10,
      "pauseSign": true
    },
    "subPrompt": {
      "t": 1111.772,
      "text": "20 ÷ 500 × 100 = ?"
    }
  },
  {
    "t0": 1130.252,
    "kind": "question",
    "heading": "Step 3 · Roll Into Days 2–7",
    "question": "D2–7: In ₹840 · Out ₹1,000 (Gap −160)",
    "question2": "Add gaps (20+160) & outflows (500+1,000).",
    "question2At": 1141.912,
    "options": [],
    "revealAt": 1154.592,
    "answer": "Cum gap −₹180 cr · Outflows ₹1,500 cr",
    "answerTone": "gold",
    "hold": {
      "start": 1149.492,
      "end": 1154.492,
      "dur": 5
    },
    "subPrompt": {
      "t": 1141.912,
      "text": "D2–7: In ₹840 · Out ₹1,000 (Gap −160)"
    }
  },
  {
    "t0": 1163.072,
    "kind": "question",
    "heading": "Step 4 · Test 2–7d Cap (10%)",
    "question": "180 ÷ 1,500 × 100 = ?",
    "question2": "Does it breach the 10% limit?",
    "question2At": 1171.752,
    "options": [],
    "revealAt": 1185.952,
    "answer": "Yes: 12% — breaches 10% by 2% pts",
    "answerTone": "coral",
    "hold": {
      "start": 1173.632,
      "end": 1185.632,
      "dur": 12,
      "pauseSign": true
    },
    "subPrompt": {
      "t": 1171.752,
      "text": "180 ÷ 1,500 × 100 = ?"
    }
  },
  {
    "t0": 1193.892,
    "kind": "question",
    "heading": "Step 5 · Roll Into Days 8–14",
    "question": "D8–14: In ₹750 · Out ₹900 (Gap −150)",
    "question2": "Add to cum: gap 180+150 · out 1,500+900",
    "question2At": 1206.592,
    "options": [],
    "revealAt": 1221.192,
    "answer": "Gap −₹330 cr · Outflows ₹2,400 cr",
    "answerTone": "gold",
    "hold": {
      "start": 1214.962,
      "end": 1220.962,
      "dur": 6
    },
    "subPrompt": {
      "t": 1206.592,
      "text": "D8–14: In ₹750 · Out ₹900 (Gap −150)"
    }
  },
  {
    "t0": 1226.732,
    "kind": "question",
    "heading": "Step 6 · Test 8–14d Cap (15%)",
    "question": "330 ÷ 2,400 × 100 = ?",
    "question2": "Is the 14-day mismatch within 15%?",
    "question2At": 1234.852,
    "options": [],
    "revealAt": 1251.712,
    "answer": "Yes: 13.75% — inside 15% cap ✓",
    "answerTone": "teal",
    "hold": {
      "start": 1237.452,
      "end": 1251.452,
      "dur": 14,
      "pauseSign": true
    },
    "subPrompt": {
      "t": 1234.852,
      "text": "330 ÷ 2,400 × 100 = ?"
    }
  },
  {
    "t0": 1257.272,
    "kind": "cards",
    "heading": "The Standalone Bucket Trap",
    "cards": [
      {
        "t": 1257.272,
        "label": "Standalone D8–14",
        "big": "16.67%",
        "sub": "150 ÷ 900 looks high",
        "tone": "coral"
      },
      {
        "t": 1264.332,
        "label": "RBI Rule",
        "big": "13.75% ✓",
        "sub": "Tests cumulative only",
        "tone": "teal",
        "highlight": true
      }
    ]
  }
];
