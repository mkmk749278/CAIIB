window.ABM_C27_CHAPTERS = window.ABM_C27_CHAPTERS || {};
window.ABM_C27_CHAPTERS[2] = [
  {
    "t0": 199.2,
    "kind": "cards",
    "heading": "Compromise / OTS · Hirabai",
    "cards": [
      {
        "t": 199.2,
        "tone": "gold",
        "label": "Her Offer",
        "body": "Settling without court",
        "cues": [
          {
            "t": 202.52,
            "text": "Hirabai's housing loan file"
          },
          {
            "t": 206.14,
            "text": "₹45 L due · offers ₹36 L"
          }
        ]
      },
      {
        "t": 211.0,
        "tone": "teal",
        "label": "One-Time Settlement",
        "body": "Paid within 2 months",
        "cues": [
          {
            "t": 214.16,
            "text": "Compromise settlement"
          },
          {
            "t": 217.42,
            "text": "Also called One-Time Settlement"
          }
        ]
      },
      {
        "t": 220.18,
        "tone": "coral",
        "label": "Not a Right",
        "body": "She cannot demand OTS",
        "cues": [
          {
            "t": 221.56,
            "text": "Compromise is not a borrower right"
          },
          {
            "t": 222.92,
            "text": "Bank decides if deal is viable"
          }
        ]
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
        "tone": "coral",
        "label": "3-Month Cap",
        "body": "RBI compromise framework",
        "cues": [
          {
            "t": 227.6,
            "text": "Payment must finish in 3 months"
          },
          {
            "t": 230.08,
            "text": "More than 3 months ≠ compromise"
          },
          {
            "t": 233.8,
            "text": "Treated as restructuring by RBI"
          }
        ]
      },
      {
        "t": 236.14,
        "tone": "gold",
        "label": "Approval",
        "body": "At least 1 level above sanctioner"
      },
      {
        "t": 243.5,
        "tone": "teal",
        "label": "Cooling-Off",
        "body": "Minimum 12 months cooling-off",
        "cues": [
          {
            "t": 248.22,
            "text": "Farm loans: Board sets period"
          }
        ]
      }
    ]
  },
  {
    "t0": 251.68,
    "kind": "question",
    "heading": "Check 3 · Technical Write-Off",
    "question": "Bhimrao's ₹12 L loan removed",
    "revealAt": 272.7,
    "answer": "Yes — he still owes the loan",
    "answerTone": "teal",
    "hold": {
      "start": 267.49,
      "end": 272.49,
      "dur": 5.0
    },
    "qCues": [
      {
        "t": 256.42,
        "text": "Full ₹12 L provision already held"
      },
      {
        "t": 260.3,
        "text": "Bank removes loan from its books"
      },
      {
        "t": 262.7,
        "text": "Technical write-off in bank books"
      },
      {
        "t": 264.86,
        "text": "Must Bhimrao still repay?"
      }
    ],
    "aCues": [
      {
        "t": 275.26,
        "text": "Write-off is only in bank books"
      },
      {
        "t": 278.24,
        "text": "Legal recovery continues"
      }
    ]
  },
  {
    "t0": 279.92,
    "kind": "calcSum",
    "heading": "Write-Off · Net NPA Effect",
    "given": {
      "t": 279.92,
      "text": "Write-off & Net NPA example",
      "cues": [
        {
          "t": 282.12,
          "text": "GNPA ₹200 Cr · Provision ₹120 Cr"
        },
        {
          "t": 288.32,
          "text": "Starting Net NPA = ₹80 Cr"
        }
      ]
    },
    "prompt": {
      "t": 290.94,
      "until": 316.02,
      "text": "Writes off ₹40 Cr (fully provided)",
      "text2": "What is the new Net NPA?",
      "text2At": 294.84
    },
    "steps": [
      {
        "t": 316.02,
        "text": "GNPA: 200 − 40 = ₹160 Cr",
        "tone": "gold"
      },
      {
        "t": 320.0,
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
      "dur": 20.0
    },
    "foot": {
      "t": 326.06,
      "text": "Net NPA stays ₹80 Cr (unchanged)",
      "tone": "teal"
    }
  },
  {
    "t0": 327.96,
    "kind": "question",
    "heading": "Check 4 · Partial Provision",
    "question": "Partial provision write-off",
    "revealAt": 344.32,
    "answer": "₹4 Crore (only the shortfall)",
    "answerTone": "coral",
    "hold": {
      "start": 336.11,
      "end": 344.11,
      "dur": 8.0
    },
    "qCues": [
      {
        "t": 330.08,
        "text": "Loan ₹10 Cr · Provision ₹6 Cr"
      },
      {
        "t": 332.8,
        "text": "Loan ₹10 Cr · Prov ₹6 Cr · written off"
      },
      {
        "t": 334.32,
        "text": "Hit to this year's profit?"
      }
    ]
  }
];
