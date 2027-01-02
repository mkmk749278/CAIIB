window.ABM_D06_CHAPTERS = window.ABM_D06_CHAPTERS || {};
window.ABM_D06_CHAPTERS[2] = [
  {
    "kind": "list",
    "heading": "RBI Mandatory Leave Rule",
    "items": [
      {
        "t": 257.44,
        "text": "At least 10 working days at a stretch / year",
        "tone": "gold"
      },
      {
        "t": 264.54,
        "text": "Surprise - no advance notice given",
        "tone": "teal"
      },
      {
        "t": 270.4,
        "text": "Board policy (not manager) sets & reviews list",
        "tone": "coral"
      },
      {
        "t": 275.96,
        "text": "Away: general mail only; no files or system",
        "tone": "gold"
      }
    ],
    "t0": 257.44,
    "t1": 282.44
  },
  {
    "kind": "question",
    "heading": "Your Turn: Treasury Officer's Leave",
    "question": "Asks for 5 days in May + 5 days in October",
    "question2": "Wants advance notice to book a train",
    "question2At": 289.64,
    "question3": "Is that all right?",
    "question3At": 290.22,
    "hold": {
      "start": 291.13,
      "end": 297.13,
      "dur": 6
    },
    "revealAt": 297.29,
    "answer": "No - twice no",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 299.04,
        "text": "Must be 10 working days at a stretch"
      },
      {
        "t": 302.16,
        "text": "And it must be a surprise"
      }
    ],
    "t0": 282.44,
    "t1": 304.62
  },
  {
    "kind": "question",
    "heading": "Your Turn: Count Working Days",
    "question": "Leaves Monday, returns next Friday; 1 holiday",
    "question2": "How many working days was he away?",
    "question2At": 310.88,
    "question3": "Working week: 5 days",
    "question3At": 312.86,
    "hold": {
      "start": 314.89,
      "end": 324.89,
      "dur": 10
    },
    "revealAt": 325.04,
    "answer": "Week 1: 5 days + Week 2 (Mon-Thu): 4 days",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 329.76,
        "text": "5 + 4 = 9 days"
      },
      {
        "t": 330.72,
        "text": "9 - 1 bank holiday = 8 working days"
      },
      {
        "t": 332.74,
        "text": "Too short - needs at least 10 days"
      }
    ],
    "t0": 304.62,
    "t1": 334.94
  },
  {
    "kind": "question",
    "heading": "Can Nothing Go Wrong Now?",
    "question": "Tenzin's branch: two people for everything",
    "question2": "Surprise 10-day holidays in place",
    "question2At": 337.32,
    "question3": "Tenzin: 'Nothing can happen to us any more'",
    "question3At": 340.38,
    "hold": {
      "start": 343.34,
      "end": 346.34,
      "dur": 3
    },
    "revealAt": 346.6,
    "answer": "Not quite - Sunanda smiles",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 347.94,
        "text": "Reasonable assurance, never a guarantee"
      },
      {
        "t": 352.72,
        "text": "Four things can still beat controls"
      }
    ],
    "t0": 334.94,
    "t1": 354.64
  },
  {
    "kind": "list",
    "heading": "Four Limits of Internal Control",
    "items": [
      {
        "t": 354.64,
        "text": "1. Human error - tired eye reads 7 for 1",
        "tone": "gold"
      },
      {
        "t": 358.56,
        "text": "2. Collusion - maker & checker steal together",
        "tone": "teal"
      },
      {
        "t": 367.6,
        "text": "3. Management override - boss skips the check",
        "tone": "coral"
      },
      {
        "t": 374.58,
        "text": "4. Cost - won't spend ₹ 10 lakh for ₹ 1 lakh",
        "tone": "gold"
      }
    ],
    "t0": 354.64,
    "t1": 383.1
  },
  {
    "kind": "cards",
    "heading": "Case Study: Kangra Branch, Beas Bank",
    "cards": [
      {
        "t": 383.1,
        "label": "",
        "big": "Chandan",
        "tone": "coral",
        "sub": "Kangra branch, Beas Bank (4 years)",
        "sub2": "Locker keys, rent book, fee waivers",
        "sub2At": 388.48,
        "sub3": "Did all three alone",
        "sub3At": 395.62
      },
      {
        "t": 396.94,
        "label": "",
        "big": "Poonam (BM)",
        "tone": "coral",
        "sub": "Cancelled his long leave every year",
        "sub2": "Wrote: 'We have too few people'",
        "sub2At": 402.92
      }
    ],
    "t0": 383.1,
    "t1": 405.32
  },
  {
    "kind": "question",
    "heading": "Case Q1: Wrong From Day One?",
    "question": "Chandan held keys, book & waivers; Saurabh audits",
    "question2": "Rent book vs ledger: 2 payments missing",
    "question2At": 408.9,
    "question3": "What was wrong here from the first day?",
    "question3At": 410.66,
    "hold": {
      "start": 412.65,
      "end": 419.65,
      "dur": 7
    },
    "revealAt": 419.86,
    "answer": "One man did the whole job",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 422.1,
        "text": "Keys, books & approval in one hand"
      },
      {
        "t": 425.98,
        "text": "Segregation of duties was missing"
      }
    ],
    "t0": 405.32,
    "t1": 428.56
  },
  {
    "kind": "question",
    "heading": "Case Q2: Two Kinds of Checks",
    "question": "1. Saurabh compared two books, found hole",
    "question2": "2. Branch collects dues & moves keys",
    "question2At": 431.22,
    "question3": "Which kind of check is which?",
    "question3At": 436.76,
    "hold": {
      "start": 437.5,
      "end": 444.5,
      "dur": 7
    },
    "revealAt": 444.7,
    "answer": "Comparison of books = Detective",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 446.98,
        "text": "Collecting dues & moving keys = Corrective"
      }
    ],
    "t0": 428.56,
    "t1": 448.94
  },
  {
    "kind": "question",
    "heading": "Case Q3: Cancelling the Leave",
    "question": "Poonam used power to cancel Chandan's leave",
    "question2": "What do we call that?",
    "question2At": 452.4,
    "question3": "Is it collusion?",
    "question3At": 453.7,
    "hold": {
      "start": 454.2,
      "end": 460.2,
      "dur": 6
    },
    "revealAt": 460.44,
    "answer": "No - not collusion",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 461.26,
        "text": "Collusion needs a secret plan by two people"
      },
      {
        "t": 464.56,
        "text": "Boss pushed the rule aside alone"
      },
      {
        "t": 467.86,
        "text": "Management override"
      }
    ],
    "t0": 448.94,
    "t1": 469.96
  },
  {
    "kind": "question",
    "heading": "Case Q4: What Must the Auditor Do?",
    "question": "Auditor visits the Kangra branch",
    "question2": "Poonam shows letter: 'too few people'",
    "question2At": 471.98,
    "question3": "May he accept it and close the file?",
    "question3At": 475.1,
    "hold": {
      "start": 477.05,
      "end": 483.05,
      "dur": 6
    },
    "revealAt": 483.27,
    "answer": "No",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 483.96,
        "text": "RBI requires reporting, whatever the reason"
      },
      {
        "t": 487.24,
        "text": "Must audit everything Chandan handled"
      }
    ],
    "t0": 469.96,
    "t1": 491.64
  },
  {
    "kind": "question",
    "heading": "Quick Recall: Checks and Limits",
    "question": "3 kinds of checks & 4 things that beat them",
    "question2": "Say them once before I answer",
    "question2At": 495,
    "hold": {
      "start": 495.89,
      "end": 509.89,
      "dur": 14
    },
    "revealAt": 510.06,
    "answer": "Checks: Preventive, detective, corrective",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 513.02,
        "text": "1. Human error (the tired eye)"
      },
      {
        "t": 515.26,
        "text": "2. Collusion (two who agree)"
      },
      {
        "t": 517.42,
        "text": "3. Management override (boss pushes aside)"
      },
      {
        "t": 520.42,
        "text": "4. Cost"
      }
    ],
    "t0": 491.64,
    "t1": 523.7
  },
  {
    "kind": "mindMap",
    "heading": "One Key Ring: Class Summary",
    "center": "Key Ring",
    "branches": [
      {
        "t": 523.7,
        "label": "3 Check Keys",
        "body": "Preventive, detective, corrective",
        "tone": "gold"
      },
      {
        "t": 526.44,
        "label": "5 System Keys",
        "body": "Top, risk, daily, info, audit",
        "tone": "teal"
      },
      {
        "t": 528.14,
        "label": "4 Rusty Keys",
        "body": "Error, collusion, override, cost",
        "tone": "coral"
      }
    ],
    "doneAt": 528.14,
    "t0": 523.7,
    "t1": 531.92,
    "hubTitle": "Key Ring"
  }
];
