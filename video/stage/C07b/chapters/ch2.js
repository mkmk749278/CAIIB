window.C07b_CHAPTERS = window.C07b_CHAPTERS || {};
window.C07b_CHAPTERS[2] = [
  {
    "t0": 160.22,
    "kind": "question",
    "heading": "SPPI Test · Gate to HTM & AFS",
    "question": "Solely Principal & Interest?",
    "question2": "Must pass cash-flow test",
    "question2At": 163.74,
    "question3": "Only interest + principal?",
    "question3At": 176.92,
    "options": [
      {
        "t": 168.36,
        "text": "Ordinary bond",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 172.66,
        "text": "Share",
        "correct": false
      }
    ],
    "revealAt": 186.62,
    "answer": "Bond passes · Share fails",
    "answerTone": "teal",
    "hold": {
      "start": 183.38,
      "end": 186.38,
      "dur": 3.0
    }
  },
  {
    "t0": 194.58,
    "kind": "cards",
    "heading": "SPPI Verdict · Equity Shares",
    "cards": [
      {
        "t": 194.58,
        "label": "HTM Rule",
        "big": "No Shares",
        "sub": "Never sit in HTM",
        "tone": "rose",
        "highlight": true
      },
      {
        "t": 198.52,
        "label": "Default",
        "big": "→ FVTPL",
        "sub": "Most shares go here",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 202.08,
    "kind": "question",
    "heading": "Your Turn · Convertible Bond",
    "question": "Convertible bond in HTM?",
    "question2": "Can it go into HTM?",
    "question2At": 206.64,
    "options": [
      {
        "t": 202.08,
        "text": "Yes",
        "correct": false
      },
      {
        "t": 203.98,
        "text": "No",
        "correct": true,
        "revealTone": "rose"
      }
    ],
    "revealAt": 212.74,
    "answer": "No — Fails SPPI",
    "answer2": "Converts to shares → FVTPL",
    "answer2At": 213.62,
    "answerTone": "rose",
    "hold": {
      "start": 208.45,
      "end": 212.45,
      "dur": 4.0
    }
  },
  {
    "t0": 219.64,
    "kind": "cards",
    "heading": "Boundary & HTM · Valued at Cost",
    "cards": [
      {
        "t": 219.64,
        "label": "Outside",
        "big": "Subs · JVs",
        "sub": "Excluded",
        "sub2": "How valued?",
        "sub2At": 228.68,
        "tone": "rose"
      },
      {
        "t": 233.42,
        "label": "HTM",
        "big": "At Cost",
        "sub": "Slowest bucket",
        "sub2": "Price paid stays",
        "sub2At": 236.44,
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 240.28,
        "label": "MTM",
        "big": "Not Booked",
        "sub": "Not selling",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 245.84,
    "kind": "cards",
    "heading": "HTM Sales Rule · 5% Annual Cap",
    "cards": [
      {
        "t": 245.84,
        "label": "Selling HTM",
        "big": "RBI Limit",
        "sub": "Strictly capped",
        "tone": "teal"
      },
      {
        "t": 252.14,
        "label": "Annual Cap",
        "big": "Max 5%",
        "sub": "Without RBI nod",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 258.3,
    "kind": "calcSum",
    "heading": "HTM 5% Limit · Opening Value",
    "given": {
      "t": 258.3,
      "text": "5% of Opening Carrying Value",
      "text2": "Opening HTM = ₹12,000 crore",
      "text2At": 271.5,
      "text3": "How much may it sell without RBI?",
      "text3At": 276.84
    },
    "steps": [
      {
        "t": 267.08,
        "text": "At cost ≈ price originally paid",
        "tone": "teal"
      },
      {
        "t": 285.165,
        "text": "12,000 × 5% = ₹600 crore",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 285.165,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 285.165,
          "k": "1"
        },
        {
          "t": 285.47,
          "k": "2"
        },
        {
          "t": 285.774,
          "k": "0"
        },
        {
          "t": 286.079,
          "k": "0"
        },
        {
          "t": 286.384,
          "k": "0"
        },
        {
          "t": 286.689,
          "k": "×"
        },
        {
          "t": 286.993,
          "k": "0"
        },
        {
          "t": 287.298,
          "k": "."
        },
        {
          "t": 287.603,
          "k": "0"
        },
        {
          "t": 287.907,
          "k": "5"
        },
        {
          "t": 288.212,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 279.97,
      "end": 284.97,
      "dur": 5.0
    },
    "facts": [
      {
        "t": 271.5,
        "text": "Opening HTM value: ₹12,000 crore"
      }
    ]
  },
  {
    "t0": 289.212,
    "kind": "cards",
    "heading": "No HTM Holding Cap (Since Apr 2024)",
    "cards": [
      {
        "t": 289.212,
        "label": "Holding Cap",
        "big": "None Today",
        "sub": "Limit is on sales",
        "tone": "teal",
        "highlight": true
      },
      {
        "t": 296.403,
        "label": "Old 25% Cap",
        "big": "Ended Apr '24",
        "sub": "Outdated rule",
        "tone": "rose"
      }
    ]
  },
  {
    "t0": 304.72,
    "kind": "cards",
    "heading": "Excluded HTM Sales vs Cash Sale",
    "cards": [
      {
        "t": 304.72,
        "label": "Excluded",
        "big": "Outside 5%",
        "sub": "Special sales",
        "sub2": "RBI · Govt · Stress",
        "sub2At": 308.84,
        "tone": "teal"
      },
      {
        "t": 316.2,
        "label": "Examples",
        "big": "RBI buys",
        "sub": "Buyback, downgrade",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 324.08,
        "label": "Cash Sale",
        "big": "Counts!",
        "sub": "Uses 5% cap",
        "tone": "rose"
      }
    ]
  },
  {
    "t0": 327.76,
    "kind": "list",
    "heading": "7 Excluded HTM Sales & Repo",
    "items": [
      {
        "t": 327.76,
        "text": "4 official: RBI buys, Centre, State",
        "text2": "4 official: RBI · Centre · State · permitted",
        "text2At": 330.92,
        "tone": "teal"
      },
      {
        "t": 342.3,
        "text": "3 others: issuer call · downgrade · resolution",
        "tone": "gold"
      },
      {
        "t": 354.96,
        "text": "HTM Repo = NOT a sale",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 360.84,
    "kind": "list",
    "heading": "HTM Profit · Locked in Capital Reserve",
    "items": [
      {
        "t": 360.84,
        "text": "1. HTM gain: not free to spend",
        "text2": "1. HTM bond sold at ₹10 cr gain",
        "text2At": 366.26,
        "tone": "teal",
        "text3": "1. ₹10 cr gain → P&L → tax paid",
        "text3At": 369.7
      },
      {
        "t": 374.12,
        "text": "2. Statutory Reserve share",
        "text2": "2. Mandatory Statutory Reserve",
        "text2At": 381.52,
        "tone": "teal"
      },
      {
        "t": 383.9,
        "text": "3. Rest → Capital Reserve",
        "text2": "3. Rest → Capital Reserve: locked",
        "text2At": 386.82,
        "text3": "3. Capital Reserve: never a dividend",
        "text3At": 391.28,
        "tone": "gold"
      }
    ]
  }
];
