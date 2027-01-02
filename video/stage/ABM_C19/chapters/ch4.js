window.ABM_C19_CHAPTERS = window.ABM_C19_CHAPTERS || {};
window.ABM_C19_CHAPTERS[4] = [
  {
    "t0": 565.5,
    "kind": "cards",
    "heading": "Office 1: RoC Registration",
    "cards": [
      {
        "t": 567.4,
        "label": "Companies Only",
        "big": "RoC",
        "sub": "Charge must register",
        "subSeq": [
          {
            "t": 575.66,
            "text": "Registrar of Companies"
          }
        ],
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 582.46,
        "label": "Companies Act",
        "big": "30 Days",
        "sub": "From charge creation",
        "subSeq": [
          {
            "t": 586.8,
            "text": "Section 77"
          },
          {
            "t": 589.6,
            "text": "Pair: s.77 ↔ 30 days"
          }
        ],
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 594.88,
    "kind": "list",
    "heading": "RoC Late Windows & Risk",
    "dimPrev": true,
    "items": [
      {
        "t": 594.88,
        "text": "30 → 60 days (extra fee)",
        "textSeq": [
          {
            "t": 601.5,
            "text": "+60 more days (higher fee)"
          },
          {
            "t": 606.8,
            "text": "120 days = final limit"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 611.2,
        "text": "Winding up: liquidator ignores",
        "textSeq": [
          {
            "t": 620.0,
            "text": "Bank becomes unsecured lender"
          }
        ],
        "tone": "coral"
      },
      {
        "t": 623.1,
        "text": "Bank can apply itself",
        "textSeq": [
          {
            "t": 627.3,
            "text": "RoC decides within 14 days"
          },
          {
            "t": 632.0,
            "text": "Recover fees from company"
          },
          {
            "t": 634.5,
            "text": "Same rules on modification"
          }
        ],
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 636.99,
    "kind": "cards",
    "heading": "Office 2: CERSAI",
    "cards": [
      {
        "t": 636.99,
        "label": "Every Borrower",
        "big": "CERSAI",
        "sub": "Central registry",
        "subSeq": [
          {
            "t": 642.0,
            "text": "Under SARFAESI Act"
          },
          {
            "t": 648.6,
            "text": "Section 20 registry"
          },
          {
            "t": 652.8,
            "text": "Section 8 non-profit"
          },
          {
            "t": 660.8,
            "text": "CERSAI has real power"
          }
        ],
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 662.6,
        "label": "Mandatory Gate",
        "big": "No SARFAESI",
        "sub": "If not in CERSAI",
        "subSeq": [
          {
            "t": 668.5,
            "text": "Section 26D rule"
          }
        ],
        "tone": "coral",
        "highlight": true
      }
    ],
    "footSeq": [
      {
        "t": 670.95,
        "text": "Priority over govt taxes",
        "tone": "teal"
      },
      {
        "t": 676.8,
        "text": "Section 26E: priority of dues",
        "tone": "gold"
      },
      {
        "t": 680.2,
        "text": "Exception: IBC insolvency",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 686.65,
    "kind": "cards",
    "heading": "Loan Closure · Deeds",
    "cards": [
      {
        "t": 692.0,
        "label": "Property Loan",
        "big": "30 Days",
        "sub": "On full repayment",
        "subSeq": [
          {
            "t": 693.5,
            "text": "Return deeds & clear charge"
          }
        ],
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 698.3,
        "label": "Delay Penalty",
        "big": "₹5,000 / day",
        "sub": "Past 30-day limit",
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 702.55,
    "kind": "question",
    "heading": "Registration Check",
    "question": "Partnership firm mortgages its godown. Register with?",
    "options": [
      {
        "t": 707.0,
        "text": "RoC only",
        "correct": false
      },
      {
        "t": 708.2,
        "text": "CERSAI only",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 709.4,
        "text": "Both",
        "correct": false
      }
    ],
    "revealAt": 717.19,
    "answer": "CERSAI only — not a company",
    "hold": {
      "start": 710.63,
      "end": 717.19,
      "dur": 6.6
    }
  }
];
