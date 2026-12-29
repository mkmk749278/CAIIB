window.BR_CHAPTERS = window.BR_CHAPTERS || {};
window.BR_CHAPTERS[3] = [
  {
    "t0": 321.17,
    "kind": "cards",
    "heading": "9:00 AM \u00b7 Full Bank CRAR Inputs",
    "cards": [
      {
        "t": 322.6,
        "label": "9:00 AM \u00b7 MD Asks",
        "big": "CRAR?",
        "sub": "Do we have enough?",
        "sub2": "Enough capital?",
        "sub2At": 324.95,
        "sub3": "Capital vs all risks",
        "sub3At": 326.75,
        "tone": "gold",
        "sub4": "Start with loans",
        "sub4At": 333.05
      },
      {
        "t": 335.0,
        "label": "Credit RWA",
        "big": "\u20b98,000 cr",
        "sub": "Already weighted",
        "tone": "teal"
      },
      {
        "t": 338.7,
        "label": "Mkt + Op Charge",
        "big": "\u20b964 + \u20b996",
        "sub": "Capital charges only",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 345.12,
    "kind": "question",
    "heading": "Charge to Risk-Weighted Assets",
    "question": "Which factor turns capital charge into RWA?",
    "options": [],
    "revealAt": 356.28,
    "answer": "Multiply by 12.5",
    "answerTone": "gold",
    "hold": {
      "start": 350.11,
      "end": 356.11,
      "dur": 6
    },
    "questionAt": 347.55,
    "answer2": "Old notes divide by 9% instead",
    "answer2At": 357.75,
    "answer3": "RBI text says 12.5",
    "answer3At": 360.8
  },
  {
    "t0": 363.12,
    "kind": "calcSum",
    "heading": "Worked Sum 1 \u00b7 Bank CRAR",
    "given": {
      "t": 363.12,
      "text": "Credit RWA \u20b98,000 \u00b7 Mkt \u20b964 \u00b7 Op \u20b996 \u00b7 Cap \u20b91,200 cr"
    },
    "prompt": {
      "t": 366,
      "text": "Find CRAR % (Pause & calculate)",
      "until": 398.12
    },
    "steps": [
      {
        "t": 398.12,
        "text": "Mkt + Op Charge = 64 + 96 = \u20b9160 cr",
        "tone": "teal"
      },
      {
        "t": 401.3,
        "text": "Mkt + Op RWA = 160 \u00d7 12.5 = \u20b92,000 cr",
        "tone": "gold"
      },
      {
        "t": 404.2,
        "text": "Total RWA = 8,000 + 2,000 = \u20b910,000 cr",
        "tone": "teal"
      },
      {
        "t": 406.5,
        "text": "CRAR = 1,200 / 10,000 = 12% \u2713",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 368.12,
      "end": 398.12,
      "dur": 30,
      "pauseSign": true
    },
    "foot": {
      "t": 410.65,
      "text": "12% \u2265 11.5% \u2014 she breathes out \u2713",
      "tone": "teal"
    }
  },
  {
    "t0": 414.12,
    "kind": "question",
    "heading": "Operational Risk \u00b7 Basic Indicator Approach",
    "question": "BIA = 15% of 3-year average gross income.",
    "question2": "What if one year has negative gross income?",
    "question2At": 421.4,
    "options": [],
    "revealAt": 429.88,
    "answer": "Drop that year from total AND divisor",
    "answer2": "New method (SMA): issued, effective Apr 2027",
    "answer2At": 435.5,
    "answerTone": "teal",
    "hold": {
      "start": 423.67,
      "end": 429.67,
      "dur": 6
    },
    "answer3": "Exam rule: issued & coming (Apr 2027)",
    "answer3At": 439.2,
    "subPrompt": {
      "t": 416.4,
      "text": "Take 3-year average gross income \u00d7 15%"
    }
  },
  {
    "t0": 442.24,
    "kind": "cards",
    "heading": "10:00 AM \u00b7 Dealing Room Market Shock",
    "cards": [
      {
        "t": 442.24,
        "label": "Screens Red",
        "big": "\u20b950 cr",
        "sub": "Steel news hits market",
        "tone": "coral",
        "sub2": "All screens are red",
        "sub2At": 445.7
      },
      {
        "t": 451,
        "label": "Middle Office",
        "big": "Check VaR",
        "sub": "Trader: can\u2019t get worse",
        "tone": "teal",
        "sub2": "Trader: \u201cCan\u2019t get worse\u201d",
        "sub2At": 453.25,
        "sub3": "Lata: \u201cLet us see\u201d",
        "sub3At": 455.25
      }
    ]
  },
  {
    "t0": 458.66,
    "kind": "calcSum",
    "heading": "Worked Sum 2 \u00b7 1-Day VaR (99%)",
    "given": {
      "t": 458.66,
      "text": "Bonds \u20b950 cr \u00b7 Daily vol 1%",
      "text2": "Bonds \u20b950 cr \u00b7 Vol 1% \u00b7 Z (99%) = 2.33",
      "text2At": 462.1
    },
    "prompt": {
      "t": 466.6,
      "text": "Find 1-day VaR at 99% confidence",
      "until": 490.86
    },
    "steps": [
      {
        "t": 490.86,
        "text": "1% of \u20b950 cr = \u20b90.50 cr (1-day SD)",
        "tone": "teal"
      },
      {
        "t": 493.8,
        "text": "1-day VaR = 0.50 \u00d7 2.33 = \u20b91.165 cr",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 470.61,
      "end": 490.61,
      "dur": 20,
      "pauseSign": true
    }
  },
  {
    "t0": 497.74,
    "kind": "calcSum",
    "heading": "Worked Sum 2b \u00b7 9-Day VaR Scaling",
    "given": {
      "t": 497.74,
      "text": "1-day VaR = \u20b91.165 cr \u00b7 Holding period = 9 days"
    },
    "prompt": {
      "t": 498.5,
      "text": "Find 9-day VaR (square-root rule)",
      "until": 512
    },
    "steps": [
      {
        "t": 512,
        "text": "Square-root of time rule",
        "tone": "teal",
        "text2": "Scale by \u221a9 = 3 (three times)",
        "text2At": 513.7
      },
      {
        "t": 516.9,
        "text": "9-day VaR = 1.165 \u00d7 3 = \u20b93.495 cr",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 499.81,
      "end": 511.81,
      "dur": 12,
      "pauseSign": true
    }
  },
  {
    "t0": 519.18,
    "kind": "cards",
    "heading": "VaR Backtesting \u00b7 250-Day Traffic Lights",
    "cards": [
      {
        "t": 527.5,
        "label": "Green Zone",
        "big": "0 \u2013 4",
        "sub": "Model accepted",
        "tone": "teal"
      },
      {
        "t": 529.6,
        "label": "Yellow Zone",
        "big": "5 \u2013 9",
        "sub": "Watch closely",
        "tone": "gold"
      },
      {
        "t": 531.5,
        "label": "Red Zone",
        "big": "10 +",
        "sub": "Model rejected",
        "tone": "coral",
        "highlight": true
      }
    ],
    "foot": {
      "t": 522.6,
      "text": "Backtest: count exceptions over 250 days",
      "tone": "teal"
    }
  },
  {
    "t0": 535.82,
    "kind": "question",
    "heading": "Counterparty Credit Risk \u00b7 Swap MTM",
    "question": "Swap value is +\u20b92 cr to us. Counterparty fails.",
    "question2": "Who loses the \u20b92 crore?",
    "question2At": 542,
    "options": [
      {
        "t": 542.2,
        "text": "We lose",
        "correct": true,
        "revealTone": "coral"
      },
      {
        "t": 543,
        "text": "Counterparty loses",
        "correct": false
      }
    ],
    "revealAt": 550,
    "answer": "We lose",
    "answerTone": "coral",
    "hold": {
      "start": 543.84,
      "end": 549.84,
      "dur": 6
    },
    "subPrompt": {
      "t": 538.6,
      "text": "Today\u2019s swap MTM = +\u20b92 crore to us"
    },
    "answer2": "They owed us the +\u20b92 crore",
    "answer2At": 551.0,
    "answer3": "Beware: old textbook reverses this",
    "answer3At": 552.75
  }
];
