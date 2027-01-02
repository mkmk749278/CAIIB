window.ABM_C28_CHAPTERS = window.ABM_C28_CHAPTERS || {};
window.ABM_C28_CHAPTERS[2] = [
  {
    "t0": 222.78,
    "kind": "calcSum",
    "heading": "Net Book Value (NBV)",
    "given": {
      "t": 225.7,
      "text": "Loan owed: ₹120 Cr",
      "cues": [
        {
          "t": 229.6,
          "text": "Loan ₹120 Cr · Prov ₹70 Cr"
        }
      ]
    },
    "prompt": {
      "t": 233.02,
      "until": 233.5,
      "text": "NBV = Loan − Provision"
    },
    "steps": [
      {
        "t": 233.5,
        "text": "₹120 Cr − ₹70 Cr = ₹50 Cr",
        "cues": [
          {
            "t": 236.2,
            "text": "Net Book Value (NBV) = ₹50 Cr"
          },
          {
            "t": 239.7,
            "text": "Worth ₹50 Cr in our books"
          }
        ],
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 243.16,
    "kind": "calcSum",
    "heading": "Sale Below NBV · Loss",
    "given": {
      "t": 243.4,
      "text": "NBV: ₹50 Cr · Offer: ₹42 Cr"
    },
    "prompt": {
      "t": 246.16,
      "until": 248.1,
      "text": "Loss = ₹50 Cr − ₹42 Cr = ₹8 Cr"
    },
    "steps": [
      {
        "t": 248.1,
        "text": "Full ₹8 Cr hits this year's P&L",
        "tone": "coral"
      },
      {
        "t": 254.2,
        "text": "Can offset via floating / countercyclical prov",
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
        "t": 260.5,
        "label": "Trap 1 · ₹10 Cr",
        "big": "Wrong",
        "sub": "NBV ₹50 · Offer ₹60",
        "cues": [
          {
            "t": 264.54,
            "text": "Counts paper SRs"
          },
          {
            "t": 266.2,
            "text": "Fine print stops ₹10 Cr"
          }
        ],
        "tone": "coral"
      },
      {
        "t": 270.68,
        "label": "Trap 2 · ₹9 Cr",
        "big": "Wrong",
        "sub": "Takes all cash as profit",
        "cues": [
          {
            "t": 274.5,
            "text": "Favourite exam trap"
          },
          {
            "t": 280.0,
            "text": "₹9 Cr < ₹50 Cr cost"
          },
          {
            "t": 283.0,
            "text": "Have you earned anything?"
          },
          {
            "t": 285.0,
            "text": "Not even cost recovered"
          }
        ],
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 287.36,
    "kind": "calcSum",
    "heading": "RBI Rule · Sale to ARC",
    "given": {
      "t": 287.6,
      "text": "NBV: ₹50 Cr · Cash Received: ₹9 Cr"
    },
    "prompt": {
      "t": 292.5,
      "until": 293.5,
      "text": "Count Only Cash Above NBV"
    },
    "steps": [
      {
        "t": 293.5,
        "text": "Cash > NBV → extra is profit",
        "cues": [
          {
            "t": 297.4,
            "text": "Cash < NBV → no profit yet"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 300.5,
        "text": "₹9 Cr < ₹50 Cr → Profit Today = ₹0",
        "cues": [
          {
            "t": 303.42,
            "text": "Profit Today = ₹0"
          }
        ],
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 304.38,
    "kind": "calcSum",
    "heading": "Second ARC · Higher Cash",
    "given": {
      "t": 304.6,
      "text": "NBV ₹50 · Cash ₹56 · SR ₹14"
    },
    "steps": [
      {
        "t": 310.2,
        "text": "Cash − NBV = ₹56 − ₹50 = ₹6 Cr",
        "cues": [
          {
            "t": 314.3,
            "text": "₹6 Cr goes to profit today"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 316.82,
        "text": "₹14 Cr SR paper waits for cash",
        "cues": [
          {
            "t": 318.8,
            "text": "Profit when cash arrives"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 322.7,
        "text": "Bank / NBFC buyer: 100% cash",
        "cues": [
          {
            "t": 325.0,
            "text": "100% cash same day"
          }
        ],
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 329.82,
    "kind": "question",
    "heading": "Your Turn · Paper Mill Sale",
    "question": "Paper mill sale",
    "question2": "Paper mill owes ₹90 Cr",
    "question2At": 331.3,
    "question3": "Provision held: ₹45 Cr",
    "question3At": 334.4,
    "question4": "ARC buys loan for ₹65 Cr",
    "question4At": 336.6,
    "question5": "₹52 Cr cash + ₹13 Cr SR",
    "question5At": 340.2,
    "subPrompt": {
      "t": 345.0,
      "text": "How much goes to profit today?"
    },
    "revealAt": 373.98,
    "answer": "NBV = ₹90 − ₹45 = ₹45 Cr",
    "answer2": "Cash ₹52 Cr − ₹45 Cr = ₹7 Cr",
    "answer2At": 376.2,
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
    "given": {
      "t": 382.5,
      "text": "What if GoI guarantees SRs?",
      "cues": [
        {
          "t": 385.9,
          "text": "NBV ₹50 · Cash ₹9 + GoI SRs ₹51"
        }
      ]
    },
    "prompt": {
      "t": 389.94,
      "until": 397.76,
      "text": "Cash + GoI SRs both count"
    },
    "steps": [
      {
        "t": 397.76,
        "text": "Profit = ₹60 − ₹50 = ₹10 Cr",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 399.44,
    "kind": "calcSum",
    "heading": "CET1 Deduction & Dividend Bar",
    "given": {
      "t": 399.8,
      "text": "Excess: ₹10 Cr · Cash: ₹9 Cr"
    },
    "steps": [
      {
        "t": 407.92,
        "text": "Deduct non-cash profit from CET1",
        "cues": [
          {
            "t": 409.7,
            "text": "No dividend from non-cash part"
          }
        ],
        "tone": "coral"
      },
      {
        "t": 415.78,
        "text": "CET1 Deduction = Excess − Cash",
        "cues": [
          {
            "t": 418.6,
            "text": "₹10 Cr − ₹9 Cr = ₹1 Cr"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 422.04,
        "text": "₹1 Cr deducted · no dividend",
        "tone": "gold"
      }
    ]
  }
];
