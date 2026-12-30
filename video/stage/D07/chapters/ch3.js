window.D07_CHAPTERS = window.D07_CHAPTERS || {};
window.D07_CHAPTERS[3] = [
  {
    "t0": 465.0,
    "kind": "calcSum",
    "heading": "Expected Loss \u00b7 EL = PD \u00d7 EAD \u00d7 LGD",
    "given": {
      "t": 465.2,
      "text": "EL = PD \u00d7 EAD \u00d7 LGD",
      "text2": "Average yearly loss = EL",
      "text2At": 469.0,
      "text3": "EAD \u20b9200cr \u00b7 PD 1% \u00b7 LGD 40%",
      "text3At": 485.8
    },
    "calc": {
      "t": 492.5,
      "presses": [
        {
          "t": 492.7,
          "k": "2"
        },
        {
          "t": 493.0,
          "k": "0"
        },
        {
          "t": 493.3,
          "k": "0"
        },
        {
          "t": 493.7,
          "k": "\u00d7"
        },
        {
          "t": 494.1,
          "k": "0"
        },
        {
          "t": 494.4,
          "k": "."
        },
        {
          "t": 494.7,
          "k": "0"
        },
        {
          "t": 495.0,
          "k": "1"
        },
        {
          "t": 495.5,
          "k": "\u00d7"
        },
        {
          "t": 495.9,
          "k": "0"
        },
        {
          "t": 496.2,
          "k": "."
        },
        {
          "t": 496.5,
          "k": "4"
        },
        {
          "t": 497.0,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 475.6,
        "text": "EL = PD \u00d7 EAD \u00d7 LGD",
        "tone": "gold"
      },
      {
        "t": 492.6,
        "text": "200 \u00d7 0.01 = \u20b92 cr",
        "tone": "teal"
      },
      {
        "t": 495.6,
        "text": "2 \u00d7 0.40 = \u20b90.8 cr (\u20b980 lakh)",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 499.8,
    "kind": "question",
    "heading": "Core Distinction \u00b7 Capital vs EL",
    "question": "Capital absorbs Expected Loss?",
    "questionAt": 500.0,
    "options": [
      {
        "t": 501.2,
        "text": "Yes",
        "correct": false
      },
      {
        "t": 502.0,
        "text": "No \u2014 pricing & prov",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "hold": {
      "start": 502.8,
      "end": 505.8,
      "dur": 3.0
    },
    "revealAt": 506.0,
    "answer": "No!",
    "answer2": "EL = cost of business",
    "answer2At": 507.2,
    "answer3": "Pricing & provisions cover EL",
    "answer3At": 510.2,
    "answerTone": "teal"
  },
  {
    "t0": 513.1,
    "kind": "cards",
    "heading": "Expected Loss vs Unexpected Loss",
    "cards": [
      {
        "t": 513.3,
        "label": "Expected Loss (EL)",
        "big": "Average",
        "sub": "Pricing & provisions",
        "sub2": "Cost of business",
        "sub2At": 526.0,
        "sub3": "Spread around EL",
        "sub3At": 537.0,
        "sub4": "Same EL \u2260 same UL",
        "sub4At": 540.0,
        "tone": "gold"
      },
      {
        "t": 517.0,
        "label": "Unexpected Loss (UL)",
        "big": "Tail Spike",
        "sub": "Absorbed by capital",
        "sub2": "Capital covers UL",
        "sub2At": 531.0,
        "sub3": "Corp falls together",
        "sub3At": 544.0,
        "sub4": "Wider corporate tail",
        "sub4At": 550.2,
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 552.5,
    "kind": "cards",
    "heading": "Regulatory vs Economic Capital",
    "cards": [
      {
        "t": 552.7,
        "label": "Regulatory Capital",
        "big": "11.5%",
        "sub": "RBI floor",
        "sub2": "9% CRAR + 2.5% CCB",
        "sub2At": 558.5,
        "tone": "gold"
      },
      {
        "t": 567.5,
        "label": "Economic Capital",
        "big": "Bank's Own",
        "sub": "UL across all risks",
        "sub2": "Not the same number",
        "sub2At": 575.2,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 577.2,
    "kind": "calcSum",
    "heading": "ROA & ROE \u00b7 Leverage at Work",
    "given": {
      "t": 577.4,
      "text": "ROA & ROE ignore risk link",
      "text2": "Both ROA & ROE are quick sums",
      "text2At": 584.8,
      "text3": "NP \u20b915 \u00b7 Assets \u20b91,500 \u00b7 Eq \u20b9150",
      "text3At": 587.0
    },
    "prompt": {
      "t": 592.3,
      "text": "What are ROA and ROE?",
      "until": 602.3
    },
    "hold": {
      "start": 594.26,
      "end": 602.26,
      "dur": 8.0
    },
    "calc": {
      "t": 602.4,
      "presses": [
        {
          "t": 602.6,
          "k": "1"
        },
        {
          "t": 603.0,
          "k": "5"
        },
        {
          "t": 603.4,
          "k": "\u00f7"
        },
        {
          "t": 603.8,
          "k": "1"
        },
        {
          "t": 604.2,
          "k": "5"
        },
        {
          "t": 604.6,
          "k": "0"
        },
        {
          "t": 605.0,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 602.5,
        "text": "ROA = 15 \u00f7 1,500 = 1%",
        "tone": "gold"
      },
      {
        "t": 605.5,
        "text": "ROE = 15 \u00f7 150 = 10%",
        "tone": "teal"
      },
      {
        "t": 608.2,
        "text": "Assets = 10\u00d7 Equity \u2192 10\u00d7 ROE",
        "text2": "That is leverage at work",
        "text2At": 613.7,
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 615.5,
    "kind": "cards",
    "heading": "RAROC vs RORAC \u00b7 RAPM Family",
    "cards": [
      {
        "t": 615.7,
        "label": "RAROC",
        "big": "(R \u2212 EL)/EC",
        "sub": "Risk-adj return",
        "sub2": "\u00f7 Economic Cap",
        "sub2At": 629.0,
        "tone": "teal"
      },
      {
        "t": 624.0,
        "label": "RORAC",
        "big": "R / RAC",
        "sub": "Ordinary return",
        "sub2": "\u00f7 Risk-Adj Cap",
        "sub2At": 635.0,
        "tone": "gold"
      },
      {
        "t": 639.0,
        "label": "RAPM",
        "big": "Family",
        "sub": "Perf. measurement",
        "sub2": "Papers ask forms",
        "sub2At": 644.6,
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 646.9,
    "kind": "cards",
    "heading": "Why RAROC Beats ROA & ROE",
    "cards": [
      {
        "t": 647.1,
        "label": "Corporate Desk",
        "big": "\u20b912 / \u20b9100",
        "sub": "Equal footing",
        "sub2": "12p per \u20b91 cap",
        "sub2At": 667.5,
        "sub3": "Higher rupee profit",
        "sub3At": 675.0,
        "tone": "gold"
      },
      {
        "t": 657.8,
        "label": "Retail Desk",
        "big": "\u20b99 / \u20b950",
        "sub": "Accounts for risk",
        "sub2": "18p per \u20b91 cap",
        "sub2At": 671.5,
        "sub3": "Beats on RAROC",
        "sub3At": 678.5,
        "sub4": "Full sums next class",
        "sub4At": 681.6,
        "tone": "teal"
      }
    ]
  }
];
