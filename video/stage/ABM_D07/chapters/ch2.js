window.ABM_D07_CHAPTERS = window.ABM_D07_CHAPTERS || {};
window.ABM_D07_CHAPTERS[2] = [
  {
    "kind": "list",
    "heading": "Cyber Security Framework (RBI)",
    "items": [
      {
        "t": 295.74,
        "text": "Separate cyber policy (not inside IT policy)",
        "tone": "gold"
      },
      {
        "t": 302.86,
        "text": "Approved by the Board",
        "tone": "teal"
      },
      {
        "t": 304.56,
        "text": "24×7 Security Operations Centre (SOC)",
        "tone": "coral"
      },
      {
        "t": 311.42,
        "text": "4 steps: Detect, Respond, Recover, Contain",
        "tone": "gold"
      }
    ],
    "t0": 295.74,
    "t1": 322.0
  },
  {
    "kind": "cards",
    "heading": "The Road and the Brakes",
    "cards": [
      {
        "t": 322.0,
        "label": "",
        "big": "Inherent Risk",
        "tone": "gold",
        "sub": "Two separate questions: road vs brakes",
        "sub2": "Big forex = mountain; 10 deals = lane",
        "sub2At": 331.62,
        "sub3": "Danger BEFORE any checks",
        "sub3At": 337.66
      },
      {
        "t": 327.18,
        "label": "",
        "big": "Control Risk",
        "tone": "coral",
        "sub": "How good are the brakes (checks)?",
        "sub2": "9 months unmatched = no brakes",
        "sub2At": 344.74,
        "sub3": "Failure of checks = Control risk",
        "sub3At": 349.32
      },
      {
        "t": 352.96,
        "label": "",
        "big": "Residual Risk",
        "tone": "teal",
        "sub": "Danger left AFTER all checks",
        "sub2": "Called Residual risk",
        "sub2At": 359.3,
        "sub3": "Never becomes zero",
        "sub3At": 361.5
      }
    ],
    "t0": 322.0,
    "t1": 363.42
  },
  {
    "kind": "question",
    "heading": "Quick Check: Notebook Note",
    "question": "Note: Inherent risk is left after checks",
    "question2": "Is this statement right?",
    "question2At": 368.7,
    "hold": {
      "start": 369.89,
      "end": 375.89,
      "dur": 6.0
    },
    "revealAt": 376.14,
    "answer": "No, the two ends are mixed up",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 379.1,
        "text": "Inherent = before; Residual = after"
      }
    ],
    "t0": 363.42,
    "t1": 385.52
  },
  {
    "kind": "question",
    "heading": "Now Judge the Forex Desk",
    "question": "Inherent risk: Low (village lane)",
    "question2": "Controls: Weak (no brakes) — What risk?",
    "question2At": 387.1,
    "hold": {
      "start": 388.96,
      "end": 395.96,
      "dur": 7.0
    },
    "revealAt": 396.34,
    "answer": "High risk (not low, not medium)",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 401.08,
        "text": "No brakes means danger on any road"
      }
    ],
    "t0": 385.52,
    "t1": 404.58
  },
  {
    "kind": "list",
    "heading": "RBI 9-Box Risk Matrix (A to I)",
    "items": [
      {
        "t": 404.58,
        "text": "3 × 3 grid labelled Box A to Box I",
        "tone": "gold"
      },
      {
        "t": 409.8,
        "text": "Rows = Inherent risk (High to Low)",
        "tone": "teal"
      },
      {
        "t": 415.02,
        "text": "Columns = Controls (Good, Medium, Weak)",
        "tone": "coral"
      },
      {
        "t": 419.34,
        "text": "Low road + Weak brakes = Box I (High)",
        "tone": "gold"
      }
    ],
    "t0": 404.58,
    "t1": 424.14
  },
  {
    "kind": "question",
    "heading": "Box A: Mountain Road, Great Brakes",
    "question": "Box A: Top-left corner",
    "question2": "Digital desk: 1,000 loans/day, top checks",
    "question2At": 426.6,
    "question3": "High inherent + Good brakes = Medium?",
    "question3At": 435.0,
    "hold": {
      "start": 436.37,
      "end": 442.37,
      "dur": 6.0
    },
    "revealAt": 442.64,
    "answer": "No, Box A is High risk",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 444.84,
        "text": "Good brakes do not flatten a mountain"
      }
    ],
    "t0": 424.14,
    "t1": 451.76
  },
  {
    "kind": "cards",
    "heading": "All Nine Boxes & Trend Word",
    "cards": [
      {
        "t": 451.76,
        "label": "",
        "big": "Top Row A–C",
        "tone": "coral",
        "sub": "A: High · B: Very High · C: Extremely High",
        "sub2": "Box C: audit checks every transaction",
        "sub2At": 457.46,
        "sub3": "Box G (low road, good brakes) = Low",
        "sub3At": 460.36
      },
      {
        "t": 464.4,
        "label": "",
        "big": "Trend Word",
        "tone": "teal",
        "sub": "Beside each box: Better, Worse, or Same",
        "sub2": "Very High + Worse -> visit at once",
        "sub2At": 470.36
      },
      {
        "t": 479.72,
        "label": "",
        "big": "Middle & H",
        "tone": "gold",
        "sub": "Box E (center) = High · Box D = Medium",
        "sub2": "Box F = Very High",
        "sub2At": 486.96,
        "sub3": "Box H (low road, medium brakes) = Medium",
        "sub3At": 489.16
      }
    ],
    "t0": 451.76,
    "t1": 495.62
  },
  {
    "kind": "list",
    "heading": "Two Multiplications for Risk Score",
    "items": [
      {
        "t": 495.62,
        "text": "Common bank model (not an RBI formula)",
        "tone": "gold"
      },
      {
        "t": 505.24,
        "text": "Threat × Vulnerability = Inherent Risk",
        "tone": "teal"
      },
      {
        "t": 513.22,
        "text": "Inherent × Control Risk = Residual Risk",
        "tone": "coral"
      },
      {
        "t": 522.46,
        "text": "Control risk: 0 to 1 (smaller is better)",
        "tone": "gold"
      }
    ],
    "t0": 495.62,
    "t1": 519.02
  },
  {
    "kind": "calcSum",
    "heading": "Worked Example: Locker Room",
    "given": {
      "t": 519.02,
      "text": "Threat = 4, Vulnerability = 3, Control = 0.4"
    },
    "steps": [
      {
        "t": 529.21,
        "text": "Inherent = 4 × 3 = 12",
        "tone": "teal"
      },
      {
        "t": 531.14,
        "text": "Residual = 12 × 0.4 = 4.8",
        "tone": "teal"
      },
      {
        "t": 534.44,
        "text": "4.8 is the risk that remains",
        "tone": "gold"
      }
    ],
    "t0": 519.02,
    "t1": 537.7
  },
  {
    "kind": "question",
    "heading": "Your Turn: Residual Risk Score",
    "question": "Threat = 3, Vulnerability = 5, Control = 0.4",
    "question2": "What is the residual risk?",
    "question2At": 542.66,
    "hold": {
      "start": 544.24,
      "end": 558.24,
      "dur": 14.0
    },
    "revealAt": 558.4,
    "answer": "Inherent = 3 × 5 = 15",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 560.54,
        "text": "Residual = 15 × 0.4 = 6"
      }
    ],
    "t0": 537.7,
    "t1": 570.76
  },
  {
    "kind": "list",
    "heading": "1-to-10 Thermometer (High = Bad)",
    "items": [
      {
        "t": 570.76,
        "text": "Read like a fever thermometer, not marks",
        "tone": "gold"
      },
      {
        "t": 579.1,
        "text": "Up to 3: Well controlled",
        "tone": "teal"
      },
      {
        "t": 582.08,
        "text": "Up to 5: Meets requirement (4.8 fits here)",
        "tone": "coral"
      },
      {
        "t": 584.9,
        "text": "Up to 7: Needs improvement · >7: Significant",
        "tone": "gold"
      }
    ],
    "t0": 570.76,
    "t1": 591.52
  },
  {
    "kind": "question",
    "heading": "Quick Check: Score of 6",
    "question": "Locker room 4.8 = Meets requirement",
    "question2": "Where does your score of 6 fall?",
    "question2At": 596.48,
    "hold": {
      "start": 598.31,
      "end": 604.31,
      "dur": 6.0
    },
    "revealAt": 604.72,
    "answer": "Needs improvement (between 5 and 7)",
    "answerTone": "gold",
    "t0": 591.52,
    "t1": 606.38
  }
];
