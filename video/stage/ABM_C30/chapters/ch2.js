window.ABM_C30_CHAPTERS = window.ABM_C30_CHAPTERS || {};
window.ABM_C30_CHAPTERS[2] = [
  {
    "t0": 212.56,
    "kind": "calcSum",
    "heading": "Claims & Committee of Creditors",
    "given": {
      "t": 212.56,
      "text": "IRP calls claims → forms CoC",
      "cues": [
        {
          "t": 218.3,
          "text": "Checks claims → forms CoC"
        },
        {
          "t": 222.4,
          "text": "CoC is the real boss"
        }
      ]
    },
    "steps": [
      {
        "t": 224.82,
        "text": "Strict IRP deadlines:",
        "text2": "Notice: within 3 days",
        "text2At": 227.3,
        "text3": "Last date for claims: Day 14",
        "text3At": 230.5,
        "tone": "gold"
      },
      {
        "t": 236.24,
        "text": "How to submit claims?",
        "text2": "Financial Creditor: Electronic only",
        "text2At": 238.0,
        "tone": "teal"
      },
      {
        "t": 242.5,
        "text": "Operational Creditor options",
        "text2": "In person, post, or online",
        "text2At": 245.5,
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 249.1,
    "kind": "question",
    "heading": "Quick Check · Bank Claim Mode",
    "question": "IRP appointed 1 June.",
    "question2": "Claim sent by courier on 10 June. Error?",
    "question2At": 252.3,
    "revealAt": 262.66,
    "answer": "Not date — wrong mode",
    "answer2": "Bank claim must be electronic",
    "answer2At": 265.0,
    "answerTone": "coral",
    "hold": {
      "start": 256.49,
      "end": 262.49,
      "dur": 6.0
    }
  },
  {
    "t0": 267.76,
    "kind": "calcSum",
    "heading": "CoC Composition · Votes & Quorum",
    "given": {
      "t": 267.76,
      "text": "Who votes in CoC?",
      "cues": [
        {
          "t": 269.0,
          "text": "Financial Creditors (Lenders)"
        },
        {
          "t": 271.7,
          "text": "Bigger loan = bigger vote"
        }
      ]
    },
    "steps": [
      {
        "t": 273.9,
        "text": "Related party: No vote/seat",
        "tone": "coral"
      },
      {
        "t": 281.66,
        "text": "Suppliers: No vote",
        "text2": "≥10% dues → 1 observer",
        "text2At": 284.5,
        "text3": "Promoter may attend & listen",
        "text3At": 291.5,
        "tone": "gold"
      },
      {
        "t": 293.7,
        "text": "Quorum: ≥ 33% voting share",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 299.54,
    "kind": "calcSum",
    "heading": "CoC Voting · Three Exam Numbers",
    "given": {
      "t": 299.54,
      "text": "Votes needed for CoC decisions?",
      "cues": [
        {
          "t": 302.0,
          "text": "Only 3 numbers — high exam frequency"
        }
      ]
    },
    "steps": [
      {
        "t": 306.72,
        "text": "51% → Ordinary matters",
        "tone": "neutral"
      },
      {
        "t": 309.28,
        "text": "66% → RP / Extend / Plan / Close",
        "tone": "gold"
      },
      {
        "t": 318.64,
        "text": "90% → Withdraw CIRP case",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 321.4,
    "kind": "calcSum",
    "heading": "Worked Sum · CoC Plan Vote",
    "given": {
      "t": 321.4,
      "text": "Count votes for mill's plan",
      "cues": [
        {
          "t": 323.2,
          "text": "Bhima ₹10 · Venna ₹6 · Krishna ₹4 Cr"
        },
        {
          "t": 328.8,
          "text": "Brother's firm (related): ₹5 Cr"
        }
      ]
    },
    "steps": [
      {
        "t": 331.7,
        "text": "Remove related ₹5 Cr",
        "text2": "Voting base = ₹20 Cr",
        "text2At": 334.2,
        "tone": "coral"
      },
      {
        "t": 336.64,
        "text": "Buyer brings resolution plan",
        "text2": "Yes: ₹10 + ₹4 Cr · No: ₹6 Cr",
        "text2At": 338.5,
        "text3": "Venna Bank (₹6 Cr) says No",
        "text3At": 340.9,
        "tone": "neutral"
      },
      {
        "t": 343.32,
        "text": "14 ÷ 20 = 70%",
        "tone": "gold"
      },
      {
        "t": 347.86,
        "text": "70% ≥ 66% → Passes!",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 351.54,
    "kind": "calcSum",
    "heading": "Practice · 90-Day Extension Vote",
    "given": {
      "t": 351.54,
      "text": "Try one yourself:",
      "cues": [
        {
          "t": 352.8,
          "text": "3 banks in another company"
        },
        {
          "t": 355.5,
          "text": "A ₹50 Cr · B ₹25 Cr · C ₹45 Cr"
        },
        {
          "t": 361.58,
          "text": "A & B Yes · C No (90-day ext.)"
        }
      ]
    },
    "prompt": {
      "t": 365.5,
      "text": "Do they get 90 more days?",
      "until": 389.02
    },
    "steps": [
      {
        "t": 389.02,
        "text": "Total ₹120 Cr · Yes ₹75 Cr",
        "tone": "gold"
      },
      {
        "t": 393.3,
        "text": "75 ÷ 120 = 62.5%",
        "tone": "neutral"
      },
      {
        "t": 395.58,
        "text": "Answer: No!",
        "text2": "62.5% < 66% required",
        "text2At": 397.5,
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 368.76,
      "end": 388.76,
      "dur": 20.0
    }
  },
  {
    "t0": 401.38,
    "kind": "calcSum",
    "heading": "Section 12A · Withdrawal Window",
    "given": {
      "t": 401.38,
      "text": "Promoter offers to pay & settle",
      "cues": [
        {
          "t": 404.5,
          "text": "Wants case withdrawn"
        },
        {
          "t": 408.0,
          "text": "92% of CoC agrees"
        },
        {
          "t": 410.48,
          "text": "90% threshold met — enough?"
        },
        {
          "t": 413.6,
          "text": "May 2026: Strict time window"
        },
        {
          "t": 417.8,
          "text": "Opens: CoC · Closes: 1st RFRP"
        }
      ]
    },
    "prompt": {
      "t": 425.02,
      "text": "1st invitation out last week — withdraw?",
      "until": 436.46
    },
    "steps": [
      {
        "t": 436.46,
        "text": "No — Window already closed",
        "tone": "coral"
      },
      {
        "t": 437.4,
        "text": "Even 100% cannot reopen it",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 430.27,
      "end": 436.27,
      "dur": 6.0
    }
  }
];
