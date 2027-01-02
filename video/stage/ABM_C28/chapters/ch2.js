window.ABM_C28_CHAPTERS = window.ABM_C28_CHAPTERS || {};
window.ABM_C28_CHAPTERS[2] = [
  {
    "t0": 222.78,
    "kind": "calcSum",
    "heading": "Net Book Value (NBV)",
    "given": [
      "Loan Owed: ₹120 Cr",
      "Provision Held: ₹70 Cr"
    ],
    "prompt": "NBV = Loan − Provision",
    "steps": [
      {
        "t": 233.02,
        "label": "Subtract",
        "value": "₹120 Cr − ₹70 Cr"
      },
      {
        "t": 235.18,
        "label": "Net Book Value",
        "value": "₹50 Cr",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 243.16,
    "kind": "calcSum",
    "heading": "Sale Below NBV · Loss",
    "given": [
      "NBV: ₹50 Cr",
      "Offer: ₹42 Cr"
    ],
    "prompt": "Loss = NBV − Sale Price",
    "steps": [
      {
        "t": 246.16,
        "label": "Immediate Loss",
        "value": "₹8 Cr to P&L",
        "tone": "coral"
      },
      {
        "t": 254.2,
        "label": "Offset Allowed",
        "value": "Floating / countercyclical prov",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 258.9,
    "kind": "cards",
    "heading": "Exam Traps · ₹60 Cr Offer",
    "cards": [
      {
        "t": 264.54,
        "title": "Trap 1 · ₹10 Cr",
        "text": "Counts paper SRs",
        "tone": "coral",
        "label": "Trap 1 · ₹10 Cr"
      },
      {
        "t": 270.68,
        "title": "Trap 2 · ₹9 Cr",
        "text": "Takes all cash as profit",
        "tone": "coral",
        "label": "Trap 2 · ₹9 Cr"
      },
      {
        "t": 280,
        "title": "Why Wrong?",
        "text": "₹9 Cr < ₹50 Cr cost",
        "tone": "gold",
        "label": "Why Wrong?"
      }
    ]
  },
  {
    "t0": 287.36,
    "kind": "calcSum",
    "heading": "RBI Rule · Sale to ARC",
    "given": [
      "NBV: ₹50 Cr",
      "Cash Received: ₹9 Cr"
    ],
    "prompt": "Profit Today = max(0, Cash − NBV)",
    "steps": [
      {
        "t": 292.5,
        "label": "Count Only Cash",
        "value": "Cash must exceed NBV"
      },
      {
        "t": 303.42,
        "label": "Profit Today",
        "value": "₹0 (₹9 Cr < ₹50 Cr)",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 304.38,
    "kind": "calcSum",
    "heading": "Second ARC · Higher Cash",
    "given": [
      "NBV: ₹50 Cr",
      "Offer: ₹70 Cr (₹56 Cr cash)"
    ],
    "prompt": "Profit Today = Cash − NBV",
    "steps": [
      {
        "t": 310.2,
        "label": "Profit Today",
        "value": "₹56 − ₹50 = ₹6 Cr",
        "tone": "gold"
      },
      {
        "t": 316.82,
        "label": "SR Paper",
        "value": "₹14 Cr waits for cash",
        "tone": "teal"
      },
      {
        "t": 322.7,
        "label": "Bank/NBFC Buyer",
        "value": "100% cash same day",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 329.82,
    "kind": "question",
    "heading": "Your Turn · Paper Mill Sale",
    "question": "Loan ₹90 Cr · Prov ₹45 Cr · ARC ₹65 Cr",
    "question2": "₹52 Cr cash + ₹13 Cr SR · Profit today?",
    "question2At": 339.5,
    "revealAt": 373.98,
    "answer": "NBV = ₹90 − ₹45 = ₹45 Cr",
    "answer2": "Profit Today = ₹52 − ₹45 = ₹7 Cr",
    "answer2At": 378.2,
    "answerTone": "gold",
    "hold": {
      "start": 346.52,
      "end": 371.52,
      "dur": 25
    }
  },
  {
    "t0": 379.66,
    "kind": "calcSum",
    "heading": "GoI-Guaranteed Security Receipts",
    "given": [
      "NBV: ₹50 Cr",
      "Cash ₹9 Cr + GoI SRs ₹51 Cr"
    ],
    "prompt": "Full Excess Allowed Same Year",
    "steps": [
      {
        "t": 389.94,
        "label": "Rule",
        "value": "Cash + GoI SRs count"
      },
      {
        "t": 397.76,
        "label": "Profit Recognized",
        "value": "₹60 − ₹50 = ₹10 Cr",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 399.44,
    "kind": "calcSum",
    "heading": "CET1 Deduction & Dividend Bar",
    "given": [
      "Excess: ₹10 Cr",
      "Cash: ₹9 Cr"
    ],
    "prompt": "CET1 Deduction = Excess − Cash",
    "steps": [
      {
        "t": 407.92,
        "label": "Capital Rule",
        "value": "Deduct non-cash from CET1",
        "tone": "coral"
      },
      {
        "t": 415.78,
        "label": "Formula",
        "value": "₹10 Cr − ₹9 Cr",
        "tone": "teal"
      },
      {
        "t": 422.04,
        "label": "CET1 Deduction",
        "value": "₹1 Cr (no dividend)",
        "tone": "gold"
      }
    ]
  }
];
