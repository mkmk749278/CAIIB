window.B09_CHAPTERS = window.B09_CHAPTERS || {};
window.B09_CHAPTERS[1] = [
  {
    "t0": 0.5,
    "kind": "cards",
    "heading": "Godavari Bank · Tonight",
    "cards": [
      {
        "t": 3.56,
        "label": "Last Class",
        "big": "Capital Sheet",
        "sub": "Year-end done",
        "tone": "teal"
      },
      {
        "t": 6.58,
        "label": "Tonight",
        "big": "Dealing Floor",
        "sub": "Prices move every minute",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 11.16,
    "kind": "calcSum",
    "heading": "Carry-Home Check · Value at Risk",
    "given": {
      "t": 14.64,
      "text": "Bonds ₹500 cr · Vol 1% · 2.33 SD"
    },
    "prompt": {
      "t": 23.88,
      "text": "Bad-day loss = ? cr",
      "until": 36.94
    },
    "steps": [
      {
        "t": 36.94,
        "text": "1 SD = 1% × ₹500 cr = ₹5 cr",
        "tone": "teal"
      },
      {
        "t": 43.82,
        "text": "2.33 × ₹5 cr = ₹11.65 cr",
        "tone": "gold"
      },
      {
        "t": 52.58,
        "text": "Worst 1% days (1 in 100)",
        "text2": "VaR = ₹11.65 cr · 3 ways next",
        "text2At": 62.64,
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 26.94,
      "end": 36.94,
      "dur": 10.0,
      "pauseSign": true
    }
  },
  {
    "t0": 69.06,
    "kind": "cards",
    "heading": "Guardrails · Kiran's ₹500 cr Book",
    "cards": [
      {
        "t": 78.52,
        "label": "Limits",
        "big": "Who Decides?",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 80.54,
        "label": "Oversight",
        "big": "Who Watches?",
        "tone": "teal"
      },
      {
        "t": 81.88,
        "label": "Control",
        "big": "Who Stops?",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 83.42,
    "kind": "question",
    "heading": "Defining Market Risk",
    "question": "What makes Kiran's bonds lose value today?",
    "questionAt": 86.4,
    "revealAt": 96.32,
    "answer": "Interest rates — first",
    "answer2": "RBI: Rates · Securities · FX · Equity",
    "answer2At": 99.16,
    "answer3": "Basel: Rates · FX · Equity · Commodities",
    "answer3At": 111.04,
    "answerTone": "gold",
    "hold": {
      "start": 91.86,
      "end": 95.86,
      "dur": 4.0
    }
  },
  {
    "t0": 118.86,
    "kind": "cards",
    "heading": "Scope & Price Volatility",
    "cards": [
      {
        "t": 119.82,
        "label": "Basel Scope",
        "big": "On & Off B/S",
        "sub": "Bonds, forwards, IRS",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 131.76,
        "label": "RBI Emphasis",
        "big": "Volatility",
        "sub": "Calm vs jumpy market",
        "sub2": "Same rate, different risk",
        "sub2At": 135.82,
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 143.98,
    "kind": "question",
    "heading": "Exam Alternate Name",
    "question": "Shorter RBI name for market risk?",
    "revealAt": 158.0,
    "answer": "Price Risk",
    "answer2": "RBI Note uses \"Price Risk\"",
    "answer2At": 159.36,
    "answer3": "Asked Jun 2023 & Dec 2024",
    "answer3At": 165.32,
    "answer4": "Price Risk — not basis or credit",
    "answer4At": 178.12,
    "answerTone": "gold",
    "hold": {
      "start": 153.65,
      "end": 157.65,
      "dur": 4.0
    }
  },
  {
    "t0": 181.88,
    "kind": "cards",
    "heading": "Where Market Risk Lives",
    "cards": [
      {
        "t": 184.06,
        "label": "Trading Book (HFT)",
        "big": "Daily MTM",
        "sub": "Price risk first",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 200.26,
        "label": "Banking Book",
        "big": "Steady Income",
        "sub": "Customers & SLR",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 209.28,
    "kind": "question",
    "heading": "Downgrade in Trading Book",
    "question": "AA → A downgrade, flat rates. Loss?",
    "options": [
      {
        "t": 214.58,
        "text": "Yes — price falls",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 218.9,
        "text": "No — rates flat",
        "correct": false
      }
    ],
    "subPrompt": {
      "t": 221.3,
      "text": "Does Kiran lose money?"
    },
    "revealAt": 227.18,
    "answer": "Yes — bond loses value",
    "answer2": "Higher yield → lower price",
    "answer2At": 228.34,
    "answer3": "Specific risk in trading book",
    "answer3At": 242.3,
    "answer4": "Set minimum rating standards",
    "answer4At": 247.72,
    "answerTone": "gold",
    "hold": {
      "start": 222.91,
      "end": 226.91,
      "dur": 4.0
    }
  },
  {
    "t0": 251.58,
    "kind": "question",
    "heading": "Derivative Credit Risk",
    "question": "IRS MTM is +₹2 cr to Godavari. Who has credit risk?",
    "questionAt": 254.28,
    "options": [
      {
        "t": 264.92,
        "text": "Godavari Bank",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 265.96,
        "text": "Other bank",
        "correct": false
      }
    ],
    "revealAt": 272.08,
    "answer": "Godavari",
    "answer2": "Godavari loses ₹2 cr owed",
    "answer2At": 274.02,
    "answer3": "Exposure = sum of POSITIVE MTM",
    "answer3At": 283.34,
    "answerTone": "gold",
    "hold": {
      "start": 266.76,
      "end": 271.76,
      "dur": 5.0
    }
  },
  {
    "t0": 291.26,
    "kind": "trap",
    "heading": "Old Textbook Slip · Derivatives",
    "myth": {
      "t": 292.1,
      "label": "OLD SLIP",
      "body": "Credit risk when MTM is negative",
      "strikeAt": 299.3
    },
    "truth": {
      "t": 299.3,
      "label": "RBI RULE",
      "body": "Positive MTM = owed to you",
      "body2": "Add ONLY positive MTM swaps",
      "body2At": 308.28
    }
  },
  {
    "t0": 311.34,
    "kind": "question",
    "heading": "Quick Check · 4 Basel Factors",
    "question": "Four market-risk factors under Basel?",
    "revealAt": 320.32,
    "answer": "Rates · FX · Equity · Commodities",
    "answer2": "Downgrades hit price · +MTM = credit risk",
    "answer2At": 325.58,
    "answerTone": "gold",
    "hold": {
      "start": 316.0,
      "end": 320.0,
      "dur": 4.0
    }
  }
];
