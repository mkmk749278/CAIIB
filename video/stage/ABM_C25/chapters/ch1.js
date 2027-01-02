window.ABM_C25_CHAPTERS = window.ABM_C25_CHAPTERS || {};
window.ABM_C25_CHAPTERS[1] = [
  {
    "t0": 0,
    "kind": "cards",
    "heading": "31 March: Missed Instalment",
    "cards": [
      {
        "t": 0.5,
        "label": "",
        "tone": "coral",
        "big": "Red Circle",
        "sub": "31 March on desk calendar",
        "sub2": "Sahyadri's EMI did not come",
        "sub2At": 9.8
      },
      {
        "t": 13.5,
        "label": "",
        "tone": "gold",
        "big": "Last Class",
        "sub": "Sahyadri misses an EMI",
        "sub2": "30 days · 60 days · bad loan?",
        "sub2At": 18.0,
        "sub3": "When does it turn NPA?",
        "sub3At": 21.8
      },
      {
        "t": 24.8,
        "label": "",
        "tone": "teal",
        "big": "Two Tools",
        "sub": "Calendar and calculator",
        "sub2": "Needed for today's class",
        "sub2At": 28.1,
        "sub3": "IRAC: Income & Classification",
        "sub3At": 31.0
      }
    ]
  },
  {
    "t0": 38.5,
    "kind": "cards",
    "heading": "Daily Day-End Overdue Count",
    "cards": [
      {
        "t": 38.5,
        "label": "",
        "tone": "teal",
        "big": "Day-End Run",
        "sub": "Computer counts every night",
        "sub2": "Checks every loan at day-end",
        "sub2At": 41.2
      },
      {
        "t": 44.8,
        "label": "",
        "tone": "coral",
        "big": "Overdue Rule",
        "sub": "Unpaid on due date = overdue",
        "sub2": "Sahyadri overdue from 31 Mar",
        "sub2At": 50.4
      },
      {
        "t": 54.8,
        "label": "",
        "tone": "gold",
        "big": "SMA Stages",
        "sub": "Special Mention Account",
        "sub2": "3 steps before bad loan",
        "sub2At": 60.2
      }
    ]
  },
  {
    "t0": 61.5,
    "kind": "cards",
    "heading": "Three SMA Steps (Term Loan)",
    "cards": [
      {
        "t": 61.62,
        "label": "SMA-0",
        "body": "Overdue 1 to 30 days",
        "tone": "teal"
      },
      {
        "t": 65.9,
        "label": "SMA-1",
        "body": "Overdue 31 to 60 days",
        "tone": "gold"
      },
      {
        "t": 70.0,
        "label": "SMA-2",
        "body": "Overdue 61 to 90 days",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 73.6,
    "kind": "calcSum",
    "heading": "Counting with Faizan: 31 March Due",
    "given": {
      "t": 73.6,
      "text": "Due date: 31 March (Day 1)",
      "cues": [
        {
          "t": 75.5,
          "text": "31 March counts as Day 1"
        }
      ]
    },
    "steps": [
      {
        "t": 78.0,
        "text": "30 April = Day 31",
        "tone": "gold",
        "cues": [
          {
            "t": 81.5,
            "text": "30 April night → SMA-1"
          }
        ]
      },
      {
        "t": 85.0,
        "text": "+30 days → 30 May",
        "tone": "gold",
        "cues": [
          {
            "t": 87.2,
            "text": "30 May night → SMA-2"
          }
        ]
      },
      {
        "t": 89.7,
        "text": "+30 days → 29 June",
        "tone": "coral",
        "cues": [
          {
            "t": 92.8,
            "text": "29 June night → NPA (Non-Performing Asset)"
          }
        ]
      }
    ],
    "foot": {
      "t": 97.1,
      "text": "NPA = Bad Loan (over 90 days)",
      "tone": "coral"
    }
  },
  {
    "t0": 99.2,
    "kind": "question",
    "heading": "Your Turn: 31 December Due",
    "question": "Now you — count the dates",
    "question2": "Instalment due 31 December — unpaid",
    "question2At": 101.0,
    "question3": "February has 28 days this year",
    "question3At": 105.5,
    "question4": "Find the dates for SMA-1, SMA-2, and NPA",
    "question4At": 108.0,
    "hold": {
      "start": 112.68,
      "end": 152.68,
      "dur": 40.0
    },
    "revealAt": 153.12,
    "answer": "SMA-1: 30 January",
    "aCues": [
      {
        "t": 155.8,
        "text": "1 + 28 + 1 = 30 days → SMA-2: 1 March"
      },
      {
        "t": 161.3,
        "text": "30 days more → NPA: 31 March"
      }
    ],
    "answerTone": "teal"
  },
  {
    "t0": 164.0,
    "kind": "cards",
    "heading": "Cash Credit Has No SMA-0",
    "cards": [
      {
        "t": 164.06,
        "label": "",
        "tone": "teal",
        "big": "Term Loan",
        "sub": "Fixed instalment dates",
        "sub2": "Cash credit works differently",
        "sub2At": 167.2,
        "sub3": "No SMA-0 for Cash Credit",
        "sub3At": 169.0
      },
      {
        "t": 171.4,
        "label": "",
        "tone": "gold",
        "big": "Daily Swings",
        "sub": "Balance moves every day",
        "sub2": "Over limit Mon, cheque Wed",
        "sub2At": 175.0,
        "sub3": "Normal trade, not default",
        "sub3At": 179.4
      },
      {
        "t": 182.5,
        "label": "",
        "tone": "coral",
        "big": "CC SMA Rules",
        "sub": "Continuously over limit > 30d",
        "sub2": "> 30 days → SMA-1",
        "sub2At": 188.3,
        "sub3": "> 60 days → SMA-2",
        "sub3At": 190.8
      }
    ]
  },
  {
    "t0": 193.28,
    "kind": "list",
    "heading": "Cash Credit: Out of Order (3 Ways)",
    "items": [
      {
        "t": 193.5,
        "text": "Cash credit file: Karveer Textiles",
        "text2": "Karveer: balance well below the limit",
        "text2At": 197.0,
        "text3": "Omkar: it looks healthy",
        "text3At": 198.7,
        "tone": "gold"
      },
      {
        "t": 202.0,
        "text": "But no sale money for 3 months",
        "text2": "A cash credit turns NPA in 3 ways",
        "text2At": 207.8,
        "text3": "Any one of these = Out of Order (NPA)",
        "text3At": 221.4,
        "tone": "coral"
      },
      {
        "t": 211.0,
        "text": "1. Above the limit for 90 days",
        "tone": "teal"
      },
      {
        "t": 213.8,
        "text": "2. No money comes in for 90 days",
        "tone": "teal"
      },
      {
        "t": 216.5,
        "text": "3. Money in is less than 90 days' interest",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 223.88,
    "kind": "cards",
    "heading": "Other NPA Triggers & Review",
    "cards": [
      {
        "t": 224.0,
        "label": "",
        "tone": "teal",
        "big": "Farm Loans",
        "sub": "Follow crop, not 90 days",
        "sub2": "Short crop: 2 crop seasons",
        "sub2At": 227.2,
        "sub3": "Long crop: 1 crop season",
        "sub3At": 231.2
      },
      {
        "t": 234.0,
        "label": "",
        "tone": "gold",
        "big": "Bills & Renewal",
        "sub": "Bill unpaid > 90 days",
        "sub2": "Limit unrenewed > 180 days",
        "sub2At": 240.0
      },
      {
        "t": 246.5,
        "label": "",
        "tone": "coral",
        "big": "Who Checks?",
        "sub": "Computer checks every day",
        "sub2": "Management reviews quarterly",
        "sub2At": 249.5,
        "sub3": "Daily system · Quarterly board",
        "sub3At": 253.2
      }
    ]
  },
  {
    "t0": 256.5,
    "kind": "question",
    "heading": "Quick Check: Out of Order?",
    "question": "Account is below its limit",
    "question2": "90-day interest charged: ₹1 lakh · Customer paid in: ₹40,000",
    "question2At": 259.2,
    "question3": "Is this account an NPA?",
    "question3At": 265.0,
    "hold": {
      "start": 266.1,
      "end": 273.1,
      "dur": 7.0
    },
    "revealAt": 273.42,
    "answer": "Yes — NPA (Out of Order)",
    "aCues": [
      {
        "t": 274.6,
        "text": "Yes — ₹40,000 credits did not cover ₹1 lakh interest"
      }
    ],
    "answerTone": "coral"
  },
  {
    "t0": 277.2,
    "kind": "cards",
    "heading": "Borrower-Wise Classification",
    "cards": [
      {
        "t": 277.4,
        "label": "",
        "tone": "gold",
        "big": "Radhanagari",
        "sub": "Two loans with our bank",
        "sub2": "Two facilities: TL and CC",
        "sub2At": 280.1
      },
      {
        "t": 282.0,
        "label": "",
        "tone": "teal",
        "big": "Loan Status",
        "sub": "Term loan > 90 days late",
        "sub2": "Cash credit is perfectly regular",
        "sub2At": 284.8
      },
      {
        "t": 287.3,
        "label": "",
        "tone": "coral",
        "big": "Same Borrower",
        "sub": "Is CC still standard? No.",
        "sub2": "Classify the borrower, not loan",
        "sub2At": 290.4,
        "sub3": "One bad → all loans NPA",
        "sub3At": 293.3
      }
    ]
  },
  {
    "t0": 296.2,
    "kind": "question",
    "heading": "Upgrade Rule: Partial Payment",
    "question": "Owner pays 1 old instalment the next morning",
    "question2": "Delay drops to 70 days — does it turn Standard?",
    "question2At": 300.5,
    "question3": "Can the bank upgrade it back to good?",
    "question3At": 302.9,
    "hold": {
      "start": 304.24,
      "end": 312.24,
      "dur": 8.0
    },
    "revealAt": 312.48,
    "answer": "No — still NPA",
    "aCues": [
      {
        "t": 315.8,
        "text": "Pay ALL overdue interest and principal"
      },
      {
        "t": 319.5,
        "text": "In ALL his loans with us"
      }
    ],
    "answerTone": "coral"
  },
  {
    "t0": 321.7,
    "kind": "cards",
    "heading": "Income Recognition & Memo Account",
    "cards": [
      {
        "t": 321.9,
        "label": "",
        "tone": "teal",
        "big": "Good Loan",
        "sub": "Interest accrued as income",
        "sub2": "Booked before cash arrives",
        "sub2At": 324.2
      },
      {
        "t": 328.2,
        "label": "",
        "tone": "coral",
        "big": "Bad Loan",
        "sub": "Recognise cash actually received",
        "sub2": "Reverse unrealised booked profit",
        "sub2At": 332.5
      },
      {
        "t": 338.0,
        "label": "",
        "tone": "gold",
        "big": "Memo Account",
        "sub": "Unpaid NPA interest tracked here",
        "sub2": "Recorded only in a side book",
        "sub2At": 340.6,
        "sub3": "Not income · not added to loan",
        "sub3At": 344.5
      }
    ]
  }
];
