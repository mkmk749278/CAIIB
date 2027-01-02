window.ABM_C26_CHAPTERS = window.ABM_C26_CHAPTERS || {};
window.ABM_C26_CHAPTERS[2] = [
  {
    "t0": 229.86,
    "kind": "cards",
    "heading": "Two-Committee Safeguard",
    "cards": [
      {
        "t": 229.86,
        "title": "1. Identification",
        "text": "WTD (not MD) + 2 senior officers",
        "tone": "gold",
        "label": "1. Identification"
      },
      {
        "t": 251.92,
        "title": "2. Review",
        "text": "MD + 2 Ind / Non-Exec Directors",
        "tone": "teal",
        "label": "2. Review"
      }
    ]
  },
  {
    "t0": 240.38,
    "kind": "cards",
    "heading": "Committee 1 · Identification",
    "cards": [
      {
        "t": 240.38,
        "title": "Role",
        "text": "Examines proof of wilful default",
        "tone": "gold",
        "label": "Role"
      },
      {
        "t": 245.5,
        "title": "Head & Members",
        "text": "WTD (not MD) + 2 officers",
        "tone": "teal",
        "label": "Head & Members"
      }
    ]
  },
  {
    "t0": 251.92,
    "kind": "cards",
    "heading": "Committee 2 · Review",
    "cards": [
      {
        "t": 251.92,
        "title": "Head & Members",
        "text": "MD + 2 Ind / Non-Exec Dir",
        "tone": "gold",
        "label": "Head & Members"
      },
      {
        "t": 259.5,
        "title": "No Overlap",
        "text": "Nobody sits on both; lower ranks for small loans",
        "tone": "coral",
        "label": "No Overlap"
      }
    ]
  },
  {
    "t0": 267.68,
    "kind": "cards",
    "heading": "6-Month Limit & Notices",
    "cards": [
      {
        "t": 267.68,
        "title": "NPA Check",
        "text": "Review every NPA ≥ ₹25 L",
        "tone": "gold",
        "label": "NPA Check"
      },
      {
        "t": 276.5,
        "title": "6-Month Cap",
        "text": "Finish within 6 months of NPA",
        "tone": "coral",
        "label": "6-Month Cap"
      }
    ]
  },
  {
    "t0": 284.46,
    "kind": "cards",
    "heading": "Borrower Reply Windows",
    "cards": [
      {
        "t": 284.46,
        "title": "Show Cause",
        "text": "21 days to answer notice",
        "tone": "teal",
        "label": "Show Cause"
      },
      {
        "t": 292.38,
        "title": "Review Proposal",
        "text": "15 days to write to Review",
        "tone": "gold",
        "label": "Review Proposal"
      }
    ]
  },
  {
    "t0": 302.26,
    "kind": "cards",
    "heading": "Hearing & Written Order",
    "cards": [
      {
        "t": 302.26,
        "title": "Personal Hearing",
        "text": "In person; no right to lawyer",
        "tone": "coral",
        "label": "Personal Hearing"
      },
      {
        "t": 310.5,
        "title": "Final Order",
        "text": "Written order with reasons",
        "tone": "teal",
        "label": "Final Order"
      }
    ]
  },
  {
    "t0": 315.76,
    "kind": "cards",
    "heading": "CIC Lists & Director Check",
    "cards": [
      {
        "t": 315.76,
        "title": "Monthly to CICs",
        "text": "Suit-filed & non-suit-filed lists",
        "tone": "gold",
        "label": "Monthly to CICs"
      },
      {
        "t": 327,
        "title": "Before New Loan",
        "text": "Match directors by PAN & DIN",
        "tone": "teal",
        "label": "Before New Loan"
      }
    ]
  },
  {
    "t0": 339,
    "kind": "cards",
    "heading": "Removal from CIC List",
    "cards": [
      {
        "t": 339,
        "title": "PAN & DIN",
        "text": "Prevents same-name mix-up",
        "tone": "teal",
        "label": "PAN & DIN"
      },
      {
        "t": 342.92,
        "title": "Dues < ₹25 L",
        "text": "Tell CICs within 30 days",
        "tone": "gold",
        "label": "Dues < ₹25 L"
      }
    ]
  },
  {
    "t0": 351.78,
    "kind": "calcSum",
    "heading": "Worked Dates · NPA 10 Apr",
    "given": {
      "t": 351.78,
      "text": "NPA: 10 Apr · SCN: 15 Jun (30d)"
    },
    "steps": [
      {
        "t": 357.58,
        "text": "6m cap: 10 Apr → 10 Oct",
        "tone": "gold"
      },
      {
        "t": 365,
        "text": "21d reply: 15d Jun + 6d = 6 Jul",
        "tone": "teal"
      },
      {
        "t": 373.48,
        "text": "15d review: 15 Jul + 15d = 30 Jul",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 380.02,
    "kind": "calcSum",
    "heading": "Your Turn · Count Deadlines",
    "given": {
      "t": 380.02,
      "text": "NPA: 15 May · SCN: 18 Jul (31d)"
    },
    "prompt": {
      "t": 389,
      "text": "Find: 6m finish & 21d reply",
      "until": 415.63
    },
    "steps": [
      {
        "t": 415.63,
        "text": "6m finish: 15 May → 15 Nov",
        "tone": "gold"
      },
      {
        "t": 418,
        "text": "21d reply: 13d Jul + 8d = 8 Aug",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 395.39,
      "end": 415.39,
      "dur": 20
    }
  }
];
