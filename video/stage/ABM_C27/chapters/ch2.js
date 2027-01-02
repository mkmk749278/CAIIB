window.ABM_C27_CHAPTERS = window.ABM_C27_CHAPTERS || {};
window.ABM_C27_CHAPTERS[2] = [
  {
    "t0": 199.2,
    "kind": "cards",
    "heading": "Compromise / OTS · Hirabai",
    "cards": [
      {
        "t": 199.2,
        "title": "Her Offer",
        "text": "₹45 L due → ₹36 L in 2 months",
        "tone": "gold",
        "label": "Her Offer"
      },
      {
        "t": 211,
        "title": "One-Time Settlement",
        "text": "Mutual compromise deal",
        "tone": "teal",
        "label": "One-Time Settlement"
      },
      {
        "t": 220.08,
        "title": "Not a Right",
        "text": "Bank decides if acceptable",
        "tone": "coral",
        "label": "Not a Right"
      }
    ]
  },
  {
    "t0": 225.58,
    "kind": "cards",
    "heading": "RBI Compromise Rules",
    "cards": [
      {
        "t": 225.58,
        "title": "3-Month Cap",
        "text": "> 3 months = restructuring",
        "tone": "coral",
        "label": "3-Month Cap"
      },
      {
        "t": 236.14,
        "title": "Approval",
        "text": "At least 1 level above sanctioner",
        "tone": "gold",
        "label": "Approval"
      },
      {
        "t": 243.5,
        "title": "Cooling-Off",
        "text": "12 months min (farm: Board)",
        "tone": "teal",
        "label": "Cooling-Off"
      }
    ]
  },
  {
    "t0": 251.68,
    "kind": "question",
    "heading": "Check 3 · Technical Write-Off",
    "question": "Bhimrao's ₹12 L removed from books",
    "question2": "Need he pay any more?",
    "question2At": 262,
    "revealAt": 272.7,
    "answer": "Yes — book entry only; recovery continues",
    "answerTone": "teal",
    "hold": {
      "start": 267.49,
      "end": 272.49,
      "dur": 5
    }
  },
  {
    "t0": 279.92,
    "kind": "calcSum",
    "heading": "Write-Off · Net NPA Effect",
    "given": {
      "t": 279.92,
      "text": "GNPA ₹200 Cr · Prov ₹120 Cr"
    },
    "prompt": {
      "t": 288,
      "until": 316.02,
      "text": "Write off ₹40 Cr → New NNPA?"
    },
    "steps": [
      {
        "t": 316.02,
        "text": "GNPA: 200 − 40 = ₹160 Cr",
        "tone": "gold"
      },
      {
        "t": 320,
        "text": "Prov: 120 − 40 = ₹80 Cr",
        "tone": "gold"
      },
      {
        "t": 323.5,
        "text": "NNPA: 160 − 80 = ₹80 Cr (Same)",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 295.82,
      "end": 315.82,
      "dur": 20
    }
  },
  {
    "t0": 327.96,
    "kind": "question",
    "heading": "Check 4 · Partial Provision",
    "question": "Loan ₹10 Cr · Provision ₹6 Cr",
    "question2": "Write-off hit to this year's profit?",
    "question2At": 332.5,
    "revealAt": 344.32,
    "answer": "₹4 Crore (only the shortfall)",
    "answerTone": "coral",
    "hold": {
      "start": 336.11,
      "end": 344.11,
      "dur": 8
    }
  }
];
