window.D02_CHAPTERS = window.D02_CHAPTERS || {};
window.D02_CHAPTERS[2] = [
  {
    "t0": 440.0,
    "kind": "question",
    "heading": "Recall · Unpaid NPA Interest",
    "question": "Where does an NPA's unpaid interest go?",
    "questionAt": 440.2,
    "options": [],
    "hold": {
      "start": 447.33,
      "end": 450.33,
      "dur": 3.0
    },
    "revealAt": 450.5,
    "answer": "Memorandum account (outside income & advances)",
    "answerTone": "teal",
    "question2": "Where does an NPA's unpaid interest go (First where)?",
    "question2At": 444.27
  },
  {
    "t0": 454.4,
    "kind": "cards",
    "heading": "Early Warning · SMA Buckets (Term Loans)",
    "cards": [
      {
        "t": 454.6,
        "label": "SMA-0",
        "big": "1 – 30 Days",
        "sub": "Starts on missed day",
        "tone": "teal",
        "sub2": "SMA special mention account",
        "sub2At": 457.53,
        "highlightAt": 457.53
      },
      {
        "t": 467.0,
        "label": "SMA-1",
        "big": "31 – 60 Days",
        "sub": "Over 30 up to 60",
        "tone": "gold"
      },
      {
        "t": 470.5,
        "label": "SMA-2",
        "big": "61 – 90 Days",
        "sub": "Know exact first day!",
        "tone": "coral",
        "sub2": "These buckets have been",
        "sub2At": 474.27,
        "highlightAt": 474.27
      }
    ]
  },
  {
    "t0": 478.3,
    "kind": "cards",
    "heading": "Exam Alert · Exact First Day of Each Bucket",
    "cards": [
      {
        "t": 478.5,
        "label": "Fill-in-Blank",
        "big": "1 · 31 · 61",
        "sub": "SMA-0 · SMA-1 · SMA-2",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 485.4,
    "kind": "question",
    "heading": "Cash Credit & Overdraft · SMA-0?",
    "question": "Does a cash credit or overdraft have an SMA-0?",
    "questionAt": 485.6,
    "options": [
      {
        "t": 489.5,
        "text": "Yes",
        "correct": false
      },
      {
        "t": 490.8,
        "text": "No — starts SMA-1",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "hold": {
      "start": 492.55,
      "end": 495.55,
      "dur": 3.0
    },
    "revealAt": 495.7,
    "answer": "No — SMA-1 starts at > 30 days above Limit/DP",
    "answerTone": "gold",
    "answer2": "SMA starts balance",
    "answer2At": 496.67
  },
  {
    "t0": 502.9,
    "kind": "cards",
    "heading": "SMA Coverage & Day-End Run",
    "cards": [
      {
        "t": 503.1,
        "label": "All Sizes",
        "big": "Retail Too",
        "sub": "Only crop-season farm out",
        "tone": "teal",
        "sub2": "crop-season farm loans stay",
        "sub2At": 507.45,
        "highlightAt": 507.45
      },
      {
        "t": 510.0,
        "label": "Auto Run",
        "big": "Day-End",
        "sub": "Dated that calendar day",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 515.2,
    "kind": "calcSum",
    "heading": "RBI Example · Exact 30-Day Counting",
    "given": {
      "t": 515.4,
      "text": "EMI due 31 Mar · Exact 30/60/90 days",
      "text2": "EMI due thirty-first",
      "text2At": 517.85,
      "text3": "Count exact days thirty time",
      "text3At": 521.65
    },
    "steps": [
      {
        "t": 526.0,
        "text": "30 Apr (30d): SMA-1",
        "tone": "teal"
      },
      {
        "t": 534.9,
        "text": "30 May (60d): SMA-2",
        "tone": "gold"
      },
      {
        "t": 543.9,
        "text": "29 Jun (90d): NPA",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 555.0,
    "kind": "trap",
    "heading": "Date Trap · Adding 3 Calendar Months",
    "myth": {
      "t": 555.2,
      "label": "Wrong Option",
      "body": "31 Mar + 3 months = 30 Jun (91 days)",
      "strikeAt": 563.0,
      "tone": "coral",
      "body2": "how RBI itself counts",
      "body2At": 557.05
    },
    "truth": {
      "t": 561.0,
      "label": "RBI Day-End Count",
      "body": "Exact 90 days ends 29 June",
      "tone": "teal",
      "body2": "ninety-one days day late",
      "body2At": 564.01
    }
  },
  {
    "t0": 568.1,
    "kind": "question",
    "heading": "Your Turn · Exact SMA-1 Date",
    "question": "EMI due 30 June unpaid (July has 31d). Which date is SMA-1?",
    "questionAt": 568.3,
    "options": [],
    "hold": {
      "start": 576.7,
      "end": 591.7,
      "dur": 15.0,
      "pauseSign": true
    },
    "revealAt": 591.9,
    "answer": "30 July (30 exact days from 30 June)",
    "answerTone": "gold",
    "question2": "EMI due thirtieth June stays?",
    "question2At": 569.23,
    "question3": "Which date SMA?",
    "question3At": 574.93,
    "answer2": "Thirty exact days",
    "answer2At": 593.15
  },
  {
    "t0": 599.1,
    "kind": "cards",
    "heading": "CRILC · Large Credits Repository",
    "cards": [
      {
        "t": 599.3,
        "label": "Threshold",
        "big": "≥ ₹5 Crore",
        "sub": "RBI shared database",
        "tone": "gold",
        "sub2": "CRILC Central Repository",
        "sub2At": 601.35,
        "highlightAt": 601.35
      },
      {
        "t": 609.9,
        "label": "Monthly",
        "big": "SMA Status",
        "sub": "All ≥ ₹5 cr exposures",
        "tone": "teal"
      },
      {
        "t": 616.7,
        "label": "Weekly",
        "big": "Every Friday",
        "sub": "Default report",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 619.3,
    "kind": "question",
    "heading": "Quick Check · ₹3 Crore SMA-2",
    "question": "₹3 cr loan is SMA-2. Report to CRILC?",
    "questionAt": 619.5,
    "options": [
      {
        "t": 623.0,
        "text": "Yes",
        "correct": false
      },
      {
        "t": 624.5,
        "text": "No (< ₹5 cr)",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "hold": {
      "start": 626.0,
      "end": 629.0,
      "dur": 3.0
    },
    "revealAt": 629.0,
    "answer": "No — CRILC starts at ₹5 cr",
    "answerTone": "teal",
    "answer2": "SMA banks own books CRILC",
    "answer2At": 629.97
  },
  {
    "t0": 636.4,
    "kind": "question",
    "heading": "Quick Check · CC 20 Days Above DP",
    "question": "Cash credit is above drawing power for 20 days. Which flag?",
    "questionAt": 636.6,
    "options": [],
    "hold": {
      "start": 641.36,
      "end": 644.36,
      "dur": 3.0
    },
    "revealAt": 644.7,
    "answer": "None yet — CC skips SMA-0 (SMA-1 > 30d)",
    "answerTone": "gold",
    "answer2": "cash credit has no SMA",
    "answer2At": 645.71
  },
  {
    "t0": 651.2,
    "kind": "cards",
    "heading": "Chapter 2 Recap · SMA & CRILC",
    "cards": [
      {
        "t": 651.4,
        "label": "Exact Days",
        "big": "Day-End",
        "sub": "CC skips SMA-0",
        "tone": "teal"
      },
      {
        "t": 656.5,
        "label": "CRILC",
        "big": "≥ ₹5 Crore",
        "sub": "Monthly + Friday defaults",
        "tone": "gold"
      }
    ]
  }
];
