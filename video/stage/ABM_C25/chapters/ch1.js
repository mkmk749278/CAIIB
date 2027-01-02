window.ABM_C25_CHAPTERS = window.ABM_C25_CHAPTERS || {};
window.ABM_C25_CHAPTERS[1] = [
  {
    "t0": 0,
    "kind": "cards",
    "heading": "31 March: Missed Instalment",
    "cards": [
      {
        "t": 0.5,
        "label": "Red Circle",
        "body": "31 March on desk calendar",
        "body2": "Sahyadri's EMI did not come",
        "body2At": 9.8,
        "tone": "coral"
      },
      {
        "t": 13.5,
        "label": "Last Class",
        "body": "Sahyadri misses an EMI",
        "body2": "30 days · 60 days · bad loan?",
        "body2At": 18.0,
        "body3": "When does it turn NPA?",
        "body3At": 21.8,
        "tone": "gold"
      },
      {
        "t": 24.8,
        "label": "Two Tools",
        "body": "Calendar and calculator",
        "body2": "Needed for today's class",
        "body2At": 28.1,
        "body3": "IRAC: Income & Classification",
        "body3At": 31.0,
        "tone": "teal"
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
        "label": "Day-End Run",
        "body": "Computer counts every night",
        "body2": "Checks every loan at day-end",
        "body2At": 41.2,
        "tone": "teal"
      },
      {
        "t": 44.8,
        "label": "Overdue Rule",
        "body": "Unpaid on due date = overdue",
        "body2": "Sahyadri overdue from 31 Mar",
        "body2At": 50.4,
        "tone": "coral"
      },
      {
        "t": 54.8,
        "label": "SMA Stages",
        "body": "Special Mention Account",
        "body2": "3 steps before bad loan",
        "body2At": 60.2,
        "tone": "gold"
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
        { "t": 75.5, "text": "31 March counts as Day 1" }
      ]
    },
    "steps": [
      {
        "t": 78.0,
        "text": "30 April = Day 31",
        "tone": "gold",
        "cues": [
          { "t": 81.5, "text": "30 April night → SMA-1" }
        ]
      },
      {
        "t": 85.0,
        "text": "+30 days → 30 May",
        "tone": "gold",
        "cues": [
          { "t": 87.2, "text": "30 May night → SMA-2" }
        ]
      },
      {
        "t": 89.7,
        "text": "+30 days → 29 June",
        "tone": "coral",
        "cues": [
          { "t": 92.8, "text": "29 June night → NPA (Non-Performing Asset)" }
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
    "hold": { "start": 112.68, "end": 152.68, "dur": 40.0 },
    "revealAt": 153.12,
    "answer": "SMA-1: 30 Jan · SMA-2: 1 Mar · NPA: 31 Mar",
    "aCues": [
      { "t": 155.8, "text": "SMA-1: 30 Jan · +30d (1 Jan + 28 Feb + 1 Mar) → SMA-2: 1 Mar" },
      { "t": 161.3, "text": "SMA-1: 30 Jan · SMA-2: 1 Mar · +30d → NPA: 31 Mar" }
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
        "label": "Term Loan",
        "body": "Fixed instalment dates",
        "body2": "Cash credit works differently",
        "body2At": 167.2,
        "body3": "No SMA-0 for Cash Credit",
        "body3At": 169.0,
        "tone": "teal"
      },
      {
        "t": 171.4,
        "label": "Daily Swings",
        "body": "Balance moves every day",
        "body2": "Over limit Mon, cheque Wed",
        "body2At": 175.0,
        "body3": "Normal trade, not default",
        "body3At": 179.4,
        "tone": "gold"
      },
      {
        "t": 182.5,
        "label": "CC SMA Rules",
        "body": "Continuously over limit > 30d",
        "body2": "> 30 days → SMA-1",
        "body2At": 188.3,
        "body3": "> 60 days → SMA-2",
        "body3At": 190.8,
        "tone": "coral"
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
        "text2": "Balance is well below the limit",
        "text2At": 197.0,
        "text3": "Omkar calls it healthy — but no sale money for 3 months",
        "text3At": 199.2,
        "tone": "gold"
      },
      {
        "t": 202.0,
        "text": "Faizan checks: zero sale credits for 90 days",
        "tone": "coral"
      },
      {
        "t": 207.8,
        "text": "1. Balance stays above limit / DP for 90 days",
        "text2": "Way 1 of 3: continuously over limit for 90 days",
        "text2At": 211.0,
        "tone": "coral"
      },
      {
        "t": 213.8,
        "text": "2. No credits at all for 90 days",
        "tone": "coral"
      },
      {
        "t": 216.5,
        "text": "3. Credits < interest debited in those 90 days",
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 221.4,
      "text": "Any of these 3 = Account is Out of Order (NPA)",
      "tone": "coral"
    }
  },
  {
    "t0": 223.88,
    "kind": "cards",
    "heading": "Other NPA Triggers & Review",
    "cards": [
      {
        "t": 224.0,
        "label": "Farm Loans",
        "body": "Follow crop, not 90 days",
        "body2": "Short crop: 2 crop seasons",
        "body2At": 227.2,
        "body3": "Long crop: 1 crop season",
        "body3At": 231.2,
        "tone": "teal"
      },
      {
        "t": 234.0,
        "label": "Bills & Renewal",
        "body": "Bill unpaid > 90 days",
        "body2": "Limit unrenewed > 180 days",
        "body2At": 240.0,
        "tone": "gold"
      },
      {
        "t": 246.5,
        "label": "Who Checks?",
        "body": "Computer checks every day",
        "body2": "Management reviews quarterly",
        "body2At": 249.5,
        "body3": "Daily system · Quarterly board",
        "body3At": 253.2,
        "tone": "coral"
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
    "hold": { "start": 266.1, "end": 273.1, "dur": 7.0 },
    "revealAt": 273.42,
    "answer": "Yes — NPA (Out of Order)",
    "aCues": [
      { "t": 274.6, "text": "Yes — ₹40,000 credits did not cover ₹1 lakh interest" }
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
        "label": "Radhanagari",
        "body": "Two loans with our bank",
        "body2": "Two facilities: TL and CC",
        "body2At": 280.1,
        "tone": "gold"
      },
      {
        "t": 282.0,
        "label": "Loan Status",
        "body": "Term loan > 90 days late",
        "body2": "Cash credit is perfectly regular",
        "body2At": 284.8,
        "tone": "teal"
      },
      {
        "t": 287.3,
        "label": "Same Borrower",
        "body": "Is CC still standard? No.",
        "body2": "Classify the borrower, not loan",
        "body2At": 290.4,
        "body3": "One bad → all loans NPA",
        "body3At": 293.3,
        "tone": "coral"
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
    "hold": { "start": 304.24, "end": 312.24, "dur": 8.0 },
    "revealAt": 312.48,
    "answer": "No — still NPA",
    "aCues": [
      { "t": 315.8, "text": "No — must clear ALL overdue interest & principal across ALL loans" }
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
        "label": "Good Loan",
        "body": "Interest accrued as income",
        "body2": "Booked before cash arrives",
        "body2At": 324.2,
        "tone": "teal"
      },
      {
        "t": 328.2,
        "label": "Bad Loan",
        "body": "Recognise cash actually received",
        "body2": "Reverse unrealised booked profit",
        "body2At": 332.5,
        "tone": "coral"
      },
      {
        "t": 338.0,
        "label": "Memo Account",
        "body": "Unpaid NPA interest tracked here",
        "body2": "Recorded only in a side book",
        "body2At": 340.6,
        "body3": "Not income · not added to loan",
        "body3At": 344.5,
        "tone": "gold"
      }
    ]
  }
];
