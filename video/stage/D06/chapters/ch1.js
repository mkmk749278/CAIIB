window.D06_CHAPTERS = window.D06_CHAPTERS || {};
window.D06_CHAPTERS[1] = [
  {
    "t0": 0.0,
    "kind": "cards",
    "heading": "South Bank · Treasury Floor",
    "cards": [
      {
        "t": 0.5,
        "label": "Dec 2026",
        "body": "South Bank treasury floor",
        "tone": "teal"
      },
      {
        "t": 8.5,
        "label": "RBI MPC Move",
        "body": "Repo +50 bps → 6.0%",
        "body2": "Two urgent questions on screen",
        "body2At": 13.72,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 15.96,
    "kind": "calcSum",
    "heading": "Warm-Up · Repricing Gap",
    "given": {
      "t": 21.12,
      "text": "RSA ₹3,200 cr · RSL ₹4,000 cr · Δr = −1%"
    },
    "prompt": {
      "t": 29.72,
      "until": 42.4,
      "text": "Repricing Gap = RSA − RSL = ?"
    },
    "steps": [
      {
        "t": 42.4,
        "text": "3,200 − 4,000 = −₹800 cr",
        "tone": "gold"
      },
      {
        "t": 46.96,
        "text": "More liabilities reprice than assets",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 33.98,
      "end": 41.98,
      "dur": 8.0,
      "pauseSign": true
    }
  },
  {
    "t0": 50.0,
    "kind": "calcSum",
    "heading": "Warm-Up · Change in NII",
    "given": {
      "t": 50.82,
      "text": "Gap = −₹800 cr   ·   Δr = −1%"
    },
    "steps": [
      {
        "t": 56.3,
        "text": "(−800) × (−1%) = +₹8 cr",
        "tone": "gold"
      },
      {
        "t": 58.18,
        "text": "Negative gap gains when rates fall",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 61.34,
    "kind": "question",
    "heading": "Bond See-Saw Warm-Up",
    "question": "Yields rise: price direction & which falls more?",
    "questionAt": 66.42,
    "revealAt": 73.76,
    "answer": "Price falls · Longer duration falls more",
    "answer2": "Today a whole bank sits on this see-saw",
    "answer2At": 78.22,
    "hold": {
      "start": 68.96,
      "end": 72.96,
      "dur": 4.0
    }
  },
  {
    "t0": 82.28,
    "kind": "cards",
    "heading": "South Bank · Two Urgent Questions",
    "cards": [
      {
        "t": 88.52,
        "label": "Q1 · Net Worth",
        "body": "+50 bps hit to economic value?",
        "tone": "gold"
      },
      {
        "t": 96.54,
        "label": "Q2 · Borrowers",
        "body": "When do two loan rates go up?",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 100.92,
    "kind": "question",
    "heading": "Two Borrowers · Whose Rate Moves First?",
    "question": "Whose loan rate moves first?",
    "questionAt": 111.64,
    "options": [
      {
        "t": 101.1,
        "text": "Lakshmi (Repo-linked)",
        "correct": false
      },
      {
        "t": 103.28,
        "text": "Nellore (1-yr MCLR)",
        "correct": false
      }
    ],
    "revealAt": 117.58,
    "answer": "Solved in Chapter 4!",
    "hold": {
      "start": 113.22,
      "end": 117.22,
      "dur": 4.0
    }
  }
];
