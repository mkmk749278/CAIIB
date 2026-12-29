window.BR_CHAPTERS = window.BR_CHAPTERS || {};
window.BR_CHAPTERS[4] = [
  {
    "t0": 557.04,
    "kind": "question",
    "heading": "11:00 AM \u00b7 Large Exposure Framework (LEF)",
    "question": "Max exposure for 1 borrower & 1 group?",
    "question2": "And percentage of which capital base?",
    "question2At": 565.5,
    "options": [],
    "revealAt": 578.4,
    "answer": "20% Single \u00b7 25% Group",
    "answer2": "Always % of Tier 1 capital",
    "answer2At": 581.7,
    "answerTone": "teal",
    "hold": {
      "start": 569.19,
      "end": 578.19,
      "dur": 9
    },
    "subPrompt": {
      "t": 559.65,
      "text": "Director: why so much to 1 borrower?"
    },
    "answer3": "Old 15% / 40% of total capital is over",
    "answer3At": 583.5
  },
  {
    "t0": 588.58,
    "kind": "calcSum",
    "heading": "Worked Sum 3 \u00b7 Expected Loss (EL)",
    "given": {
      "t": 588.58,
      "text": "Expected Loss = PD \u00d7 LGD \u00d7 EAD",
      "text2": "Customer owes \u20b940 crore",
      "text2At": 591.65,
      "text3": "Loan \u20b940 cr \u00b7 PD 3% \u00b7 Recovery 60%",
      "text3At": 594.3
    },
    "prompt": {
      "t": 600.35,
      "text": "Find Expected Loss = PD \u00d7 LGD \u00d7 EAD",
      "until": 627.18
    },
    "steps": [
      {
        "t": 627.18,
        "text": "Trap: 60% is Recovery, not LGD",
        "tone": "coral",
        "text2": "LGD = 100% \u2212 60% = 40%",
        "text2At": 628.85
      },
      {
        "t": 631.82,
        "text": "3% of \u20b940 cr = \u20b91.20 cr",
        "tone": "teal"
      },
      {
        "t": 635.6,
        "text": "40% of \u20b91.20 cr = \u20b90.48 cr",
        "tone": "gold",
        "text2": "Expected Loss = \u20b948 lakh \u2713",
        "text2At": 638.6
      }
    ],
    "hold": {
      "start": 601.94,
      "end": 626.94,
      "dur": 25,
      "pauseSign": true
    }
  },
  {
    "t0": 640.55,
    "kind": "question",
    "heading": "Securitisation \u00b7 Minimum Retention (MRR)",
    "question": "Bank pools and sells loans.",
    "question2": "Must keep a piece (skin in game)",
    "question2At": 647.5,
    "options": [],
    "revealAt": 662.25,
    "answer": "5% for loans up to 24 months",
    "answerTone": "gold",
    "hold": {
      "start": 655.79,
      "end": 661.79,
      "dur": 6
    },
    "subPrompt": {
      "t": 643.5,
      "text": "Pool loans & sell \u2014 keep skin in game"
    },
    "answer2": "10% for longer loans (> 24 months)",
    "answer2At": 663.05,
    "answer3": "Home loans (RMBS): always 5%",
    "answer3At": 665.65,
    "question3": "MRR for loans up to 24 months?",
    "question3At": 652.4
  },
  {
    "t0": 669.89,
    "kind": "cards",
    "heading": "Credit Derivatives \u00b7 CDS vs TRS",
    "cards": [
      {
        "t": 674.1,
        "label": "CDS",
        "big": "Credit Only",
        "sub": "Borrower default risk",
        "tone": "teal"
      },
      {
        "t": 678.9,
        "label": "TRS (2026)",
        "big": "Credit + Price",
        "sub": "Allowed under 2026 rules",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 688.29,
    "kind": "cards",
    "heading": "12:00 PM \u00b7 Operational Risk",
    "cards": [
      {
        "t": 688.29,
        "label": "Server Room",
        "big": "Pipe Burst",
        "sub": "12:00 PM \u00b7 Systems down",
        "tone": "coral",
        "sub2": "No card \u00b7 No transfer \u00b7 No ATM",
        "sub2At": 691.1,
        "sub3": "Pipe burst over server room",
        "sub3At": 694.6
      },
      {
        "t": 697.2,
        "label": "Risk Type",
        "big": "Operational",
        "sub": "System failure event",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 699.7,
    "kind": "question",
    "heading": "1:00 PM \u00b7 Customer Calls with Lawyer",
    "question": "Is legal risk inside operational risk?",
    "options": [
      {
        "t": 704,
        "text": "Inside",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 705.5,
        "text": "Outside",
        "correct": false
      }
    ],
    "revealAt": 714.49,
    "answer": "Inside operational risk",
    "answerTone": "teal",
    "hold": {
      "start": 707.18,
      "end": 714.18,
      "dur": 7
    },
    "answer2": "Legal risk belongs inside",
    "answer2At": 716.15,
    "answer3": "Outside: Strategic & Reputational",
    "answer3At": 718.3
  },
  {
    "t0": 723.01,
    "kind": "question",
    "heading": "Business Continuity \u00b7 RTO vs RPO",
    "question": "Business Continuity Plan targets:",
    "question2": "Back within 4 hours",
    "question2At": 726.4,
    "options": [],
    "revealAt": 743.57,
    "answer": "4 hours = RTO (Recovery Time)",
    "answerTone": "gold",
    "hold": {
      "start": 736.18,
      "end": 743.18,
      "dur": 7
    },
    "question3": "Back in 4 hrs \u00b7 Lose \u2264 15 min data",
    "question3At": 728.15,
    "subPrompt": {
      "t": 732.3,
      "text": "Which is RTO and which is RPO?"
    },
    "answer2": "15 min = RPO (Recovery Point)",
    "answer2At": 747.4
  }
];
