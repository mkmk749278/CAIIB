window.B12_CHAPTERS = window.B12_CHAPTERS || {};
window.B12_CHAPTERS[3] = [
  {
    "t0": 560.4,
    "kind": "cards",
    "heading": "Five Practical Operational Risk Tools",
    "cards": [
      {
        "t": 560.4,
        "label": "Early Detection",
        "big": "5 Tools",
        "sub": "Spot risk before P&L hit",
        "tone": "teal",
        "highlight": true
      }
    ],
    "hold": {
      "start": 569.03,
      "end": 572.03,
      "dur": 3
    }
  },
  {
    "t0": 572.32,
    "kind": "list",
    "heading": "Tools 1 & 2 · Mapping & RCSA",
    "items": [
      {
        "t": 572.32,
        "label": "1 · Process Mapping",
        "body": "Chart workflow end-to-end for control gaps",
        "tone": "teal"
      },
      {
        "t": 581.09,
        "label": "2 · RCSA & Scorecards",
        "body": "Inherent risk · Control strength · Residual risk",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 591.99,
    "kind": "cards",
    "heading": "RCSA Residual Risk Formula",
    "cards": [
      {
        "t": 591.99,
        "label": "Formula",
        "big": "√(P × I × (1 − C))",
        "sub": "One combined score",
        "sub2": "P × I (Prob × Impact)",
        "sub2At": 595.05,
        "sub3": "× (1 − C) uncovered share",
        "sub3At": 597.41,
        "sub4": "√ rescales back to 1 score",
        "sub4At": 601.47,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 606.33,
    "kind": "question",
    "heading": "RCSA Numerical · Teller Fraud",
    "question": "Probability = 5 · Impact = 8 · Control stops 25%",
    "question2": "What is the residual risk level?",
    "question2At": 613.19,
    "options": [],
    "revealAt": 626.57,
    "answer": "√(5 × 8 × 0.75) = √30 ≈ 5.48",
    "answerTone": "teal",
    "hold": {
      "start": 614.32,
      "end": 626.32,
      "dur": 12,
      "pauseSign": true
    },
    "subPrompt": {
      "t": 613.19,
      "text": "Probability = 5 · Impact = 8 · Control stops 25%"
    }
  },
  {
    "t0": 626.57,
    "kind": "calcSum",
    "heading": "RCSA Risk Level · Solution",
    "steps": [
      {
        "t": 626.57,
        "text": "5 × 8 = 40",
        "text2": "5 × 8 = 40 · 75% left → 30",
        "text2At": 628.257,
        "tone": "teal"
      },
      {
        "t": 631.39,
        "text": "√30 ≈ 5.48 (residual risk)",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 634.55,
        "text": "Slip: multiplying by control %",
        "text2": "Stronger control cuts risk, never up",
        "text2At": 638.09,
        "tone": "coral"
      }
    ],
    "calc": {
      "startAt": 626.57,
      "presses": [
        {
          "t": 626.57,
          "k": "5"
        },
        {
          "t": 627.4,
          "k": "×"
        },
        {
          "t": 628.23,
          "k": "8"
        },
        {
          "t": 629.06,
          "k": "×"
        },
        {
          "t": 629.89,
          "k": "0"
        },
        {
          "t": 630.72,
          "k": "."
        },
        {
          "t": 631.55,
          "k": "7"
        },
        {
          "t": 632.38,
          "k": "5"
        },
        {
          "t": 633.21,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 642.27,
    "kind": "cards",
    "heading": "Tool 3 · Loss Data & Matrix",
    "cards": [
      {
        "t": 642.27,
        "label": "Event Log",
        "big": "Internal + Near Miss",
        "sub": "Plus outsourced losses",
        "tone": "teal"
      },
      {
        "t": 650.436,
        "label": "2D Matrix",
        "big": "Freq × Severity",
        "sub": "Routine vs tail shocks",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 659.916,
    "kind": "cards",
    "heading": "Tool 4 · KRIs vs RCSA",
    "cards": [
      {
        "t": 659.916,
        "label": "KRIs (Live)",
        "big": "Early Warning",
        "sub": "Failed txns · Turnover · Recon",
        "sub2": "Smartwatch heart-rate alert",
        "sub2At": 688.816,
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 672.216,
        "label": "RCSA (Periodic)",
        "big": "Self-Check",
        "sub": "Periodic control review",
        "sub2": "Annual health checkup",
        "sub2At": 685.556,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 692.276,
    "kind": "cards",
    "heading": "Tool 5 · Scenario Analysis",
    "cards": [
      {
        "t": 692.276,
        "label": "Expert Stress Test",
        "big": "Rare Tail Shocks",
        "sub": "Benchmarked to loss data",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 702.456,
    "kind": "question",
    "heading": "Tools Check 1 · Live Dials",
    "question": "Which tool tracks live early-warning trends against limits?",
    "options": [
      {
        "t": 708.976,
        "text": "RCSA",
        "correct": false
      },
      {
        "t": 710.136,
        "text": "KRIs",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "revealAt": 715.816,
    "answer": "KRIs — live early-warning dials",
    "answerTone": "coral",
    "hold": {
      "start": 711.306,
      "end": 715.306,
      "dur": 4
    }
  },
  {
    "t0": 716.856,
    "kind": "question",
    "heading": "Tools Check 2 · Scenario Analysis",
    "question": "Why run scenario analysis alongside historical loss data?",
    "options": [],
    "revealAt": 726.161,
    "answer": "Capture rare, severe tail events not yet in history",
    "answerTone": "gold",
    "hold": {
      "start": 721.866,
      "end": 725.866,
      "dur": 4
    }
  },
  {
    "t0": 731.416,
    "kind": "list",
    "heading": "Chapter 3 Recap · Five Tools in Order",
    "items": [
      {
        "t": 731.416,
        "label": "1–2 · Map & Check",
        "body": "Process mapping · Periodic RCSA",
        "tone": "teal"
      },
      {
        "t": 737.216,
        "label": "3–4 · Data & Dials",
        "body": "Freq × Sev loss DB · Live KRIs",
        "tone": "gold"
      },
      {
        "t": 742.956,
        "label": "5 · Tail Shocks",
        "body": "Scenario analysis",
        "tone": "coral"
      }
    ]
  }
];
