window.C01b_CHAPTERS = window.C01b_CHAPTERS || {};
window.C01b_CHAPTERS[3] = [
  {
    "t0": 550.16,
    "kind": "question",
    "heading": "Part 3 · Numbers, Limits & Controls",
    "question": "Why is control-staff pay mostly fixed?",
    "question2": "Why weighted toward fixed pay?",
    "question2At": 553.5,
    "options": [
      {
        "t": 550.16,
        "text": "To cut HR costs",
        "correct": false
      },
      {
        "t": 558.32,
        "text": "Protect independence",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "revealAt": 563.86,
    "answer": "Trading Profits Cannot Compromise Them",
    "answer2": "Now: Daily Numbers & Limits",
    "answer2At": 567.38,
    "answerTone": "teal",
    "hold": {
      "start": 559.6,
      "end": 563.6,
      "dur": 4.0
    }
  },
  {
    "t0": 573.08,
    "kind": "cards",
    "heading": "Funds Position vs Currency Position",
    "cards": [
      {
        "t": 573.08,
        "label": "Funds",
        "big": "Nostro Cash",
        "sub": "Two terms",
        "sub2": "Cash liquidity",
        "sub2At": 581.72,
        "tone": "teal"
      },
      {
        "t": 586.22,
        "label": "Currency",
        "big": "FX Risk",
        "sub": "Spot·Fwd·Opt",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 592.18,
        "label": "Status",
        "big": "Long·Short·Sq",
        "sub": "Buy>Sell=Long",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 601.44,
    "kind": "calcSum",
    "heading": "Worked Sum · Net USD Position",
    "given": {
      "t": 601.44,
      "text": "Open: +4.50M USD (Overbought)",
      "text2": "+3.2M · −5.8M · +2.6M · −1.5M Fwd",
      "text2At": 607.52
    },
    "steps": [
      {
        "t": 621.94,
        "text": "4.5 + 3.2 − 5.8 + 2.6 − 1.5 = +3.0M",
        "tone": "gold"
      },
      {
        "t": 633.54,
        "text": "Check: 10.30 − 7.30 = +3.00M USD",
        "text2": "Keep opening & forward leg!",
        "text2At": 642.34,
        "tone": "teal"
      }
    ],
    "calc": {
      "t": 621.94,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 623.78,
          "k": "4"
        },
        {
          "t": 624.256,
          "k": "."
        },
        {
          "t": 624.733,
          "k": "5"
        },
        {
          "t": 625.209,
          "k": "+"
        },
        {
          "t": 625.685,
          "k": "3"
        },
        {
          "t": 626.162,
          "k": "."
        },
        {
          "t": 626.638,
          "k": "2"
        },
        {
          "t": 627.114,
          "k": "-"
        },
        {
          "t": 627.591,
          "k": "5"
        },
        {
          "t": 628.067,
          "k": "."
        },
        {
          "t": 628.543,
          "k": "8"
        },
        {
          "t": 629.019,
          "k": "+"
        },
        {
          "t": 629.496,
          "k": "2"
        },
        {
          "t": 629.972,
          "k": "."
        },
        {
          "t": 630.448,
          "k": "6"
        },
        {
          "t": 630.925,
          "k": "-"
        },
        {
          "t": 631.401,
          "k": "1"
        },
        {
          "t": 631.877,
          "k": "."
        },
        {
          "t": 632.354,
          "k": "5"
        },
        {
          "t": 632.83,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 645.732,
    "kind": "calcSum",
    "heading": "Your Turn · Net Euro Position",
    "given": {
      "t": 645.732,
      "text": "Open −2.0M · +4.5M · −6.25M · +1.25M"
    },
    "prompt": {
      "t": 660.772,
      "until": 674.892,
      "text": "What is the closing EUR position?"
    },
    "steps": [
      {
        "t": 674.892,
        "text": "Buys = 5.75M · Sells = 8.25M",
        "tone": "teal"
      },
      {
        "t": 682.272,
        "text": "5.75 − 8.25 = −2.50M (Oversold)",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 674.892,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 674.892,
          "k": "5"
        },
        {
          "t": 676.244,
          "k": "."
        },
        {
          "t": 677.596,
          "k": "7"
        },
        {
          "t": 678.949,
          "k": "5"
        },
        {
          "t": 680.301,
          "k": "-"
        },
        {
          "t": 681.653,
          "k": "8"
        },
        {
          "t": 683.005,
          "k": "."
        },
        {
          "t": 684.358,
          "k": "2"
        },
        {
          "t": 685.71,
          "k": "5"
        },
        {
          "t": 687.062,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 662.502,
      "end": 674.502,
      "dur": 12.0
    }
  },
  {
    "t0": 690.952,
    "kind": "calcSum",
    "heading": "Shorthand Method & 25% NOOPL Cap",
    "given": {
      "t": 690.952,
      "text": "Shorthand Method & Cap",
      "text2": "Total Capital = ₹2,000 crore",
      "text2At": 694.952,
      "text3": "Long: $180, €70 · Short: £140, ¥160 cr",
      "text3At": 698.992
    },
    "prompt": {
      "t": 710.312,
      "until": 734.832,
      "text": "Find Shorthand NOP & Max Board Limit"
    },
    "steps": [
      {
        "t": 734.832,
        "text": "Longs 250 · Shorts 300 (No netting!)",
        "tone": "teal"
      },
      {
        "t": 749.492,
        "text": "Higher Side = ₹300 crore",
        "tone": "gold"
      },
      {
        "t": 753.192,
        "text": "Max NOOPL = 25% × 2,000 = ₹500 cr",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 734.832,
      "maxDecimals": 4,
      "presses": [
        {
          "t": 734.832,
          "k": "1"
        },
        {
          "t": 736.642,
          "k": "8"
        },
        {
          "t": 738.453,
          "k": "0"
        },
        {
          "t": 740.263,
          "k": "+"
        },
        {
          "t": 742.073,
          "k": "7"
        },
        {
          "t": 743.884,
          "k": "0"
        },
        {
          "t": 745.694,
          "k": "="
        },
        {
          "t": 745.844,
          "k": "C"
        },
        {
          "t": 746.281,
          "k": "1"
        },
        {
          "t": 746.719,
          "k": "4"
        },
        {
          "t": 747.156,
          "k": "0"
        },
        {
          "t": 747.593,
          "k": "+"
        },
        {
          "t": 748.03,
          "k": "1"
        },
        {
          "t": 748.467,
          "k": "6"
        },
        {
          "t": 748.905,
          "k": "0"
        },
        {
          "t": 749.342,
          "k": "="
        },
        {
          "t": 758.092,
          "k": "C"
        },
        {
          "t": 758.959,
          "k": "2"
        },
        {
          "t": 759.826,
          "k": "0"
        },
        {
          "t": 760.693,
          "k": "0"
        },
        {
          "t": 761.56,
          "k": "0"
        },
        {
          "t": 762.427,
          "k": "×"
        },
        {
          "t": 763.294,
          "k": "0"
        },
        {
          "t": 764.161,
          "k": "."
        },
        {
          "t": 765.028,
          "k": "2"
        },
        {
          "t": 765.895,
          "k": "5"
        },
        {
          "t": 766.762,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 719.552,
      "end": 734.552,
      "dur": 15.0
    }
  },
  {
    "t0": 767.392,
    "kind": "cards",
    "heading": "Board Authority, CIMS & Dealer Limits",
    "cards": [
      {
        "t": 767.392,
        "label": "Authority",
        "big": "Board",
        "sub": "Reports CIMS",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 785.792,
        "label": "6 Limits",
        "big": "Deal·Ccy·CP",
        "sub": "SL·Day·Night",
        "tone": "teal"
      },
      {
        "t": 792.872,
        "label": "Stop-Loss",
        "big": "Max Loss",
        "sub": "Close trade",
        "tone": "rose"
      }
    ]
  },
  {
    "t0": 798.212,
    "kind": "question",
    "heading": "Daylight vs Overnight Limit",
    "question": "Daylight vs Overnight: Which limit is larger?",
    "question2": "Which limit is larger?",
    "question2At": 807.292,
    "options": [
      {
        "t": 798.212,
        "text": "Daylight Limit",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 803.532,
        "text": "Overnight Limit",
        "correct": false
      }
    ],
    "revealAt": 813.552,
    "answer": "Daylight Is Larger (Active Watch)",
    "answer2": "Daylight > Overnight · No Netting",
    "answer2At": 822.792,
    "answerTone": "gold",
    "hold": {
      "start": 809.052,
      "end": 813.052,
      "dur": 4.0
    }
  },
  {
    "t0": 836.692,
    "kind": "cards",
    "heading": "2026 RBI Rules · NOP INR & 9% Capital",
    "cards": [
      {
        "t": 836.692,
        "label": "27 Mar 2026",
        "big": "$100M Cap",
        "sub": "Onshore NOP INR",
        "sub2": "End-of-day cap",
        "sub2At": 839.412,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 853.072,
        "label": "Jun 2026",
        "big": "Excluded",
        "sub": "RBI special swaps",
        "tone": "teal"
      },
      {
        "t": 866.112,
        "label": "Capital",
        "big": "9% of NOP",
        "sub": "Capital cost?",
        "sub2": "9% of overall NOP",
        "sub2At": 868.672,
        "sub3": "May/Jun uses this",
        "sub3At": 871.932,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 883.672,
    "kind": "cards",
    "heading": "AGL (6× Capital), CIMS Forms & Broker Cap",
    "cards": [
      {
        "t": 883.672,
        "label": "AGL Ceiling",
        "big": "6× Capital",
        "sub": "Maturity gaps",
        "sub2": "Or PV01 / VaR",
        "sub2At": 893.372,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 906.792,
        "label": "Daily CIMS",
        "big": "FTD · GPB",
        "sub": "Next working day",
        "tone": "teal"
      },
      {
        "t": 918.272,
        "label": "Broker Cap",
        "big": "5% Annual",
        "sub": "PDs exempt",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 928.292,
    "kind": "list",
    "heading": "Daily Hygiene, Audits & Nostro Timelines",
    "items": [
      {
        "t": 928.292,
        "text": "Hygiene: EDP · Auto-time · 2-mo voice",
        "text2": "Mandatory 2-week continuous leave + rotation",
        "text2At": 940.312,
        "tone": "teal"
      },
      {
        "t": 948.472,
        "text": "Checks: Rate-scan · Monthly FEDAI & audit",
        "tone": "teal"
      },
      {
        "t": 960.112,
        "text": "Nostro: Debits >2 yr = 100% · Credits >3 yr = Blocked",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 973.072,
    "kind": "question",
    "heading": "Limit Check · Q1",
    "question": "2026 EOD cap on onshore NOP INR?",
    "question2": "Onshore deliverable NOP INR cap?",
    "question2At": 975.932,
    "options": [
      {
        "t": 973.072,
        "text": "$50 million",
        "correct": false
      },
      {
        "t": 975.932,
        "text": "$100 million",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 985.312,
    "answer": "$100 Million at Day End",
    "answerTone": "gold",
    "hold": {
      "start": 981.122,
      "end": 985.122,
      "dur": 4.0
    }
  },
  {
    "t0": 991.352,
    "kind": "question",
    "heading": "Limit Check · Q2",
    "question": "Who fixes NOOPL & what is its ceiling?",
    "options": [
      {
        "t": 991.352,
        "text": "RBI · 15% of capital",
        "correct": false
      },
      {
        "t": 996.232,
        "text": "Board · 25% of capital",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 1001.112,
    "answer": "Board · Max 25% of Capital",
    "answerTone": "gold",
    "hold": {
      "start": 996.902,
      "end": 1000.902,
      "dur": 4.0
    }
  },
  {
    "t0": 1008.892,
    "kind": "question",
    "heading": "Limit Check · Q3",
    "question": "Unreconciled Nostro debits: 100% provision after?",
    "options": [
      {
        "t": 1008.892,
        "text": "Over 2 years",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 1013.012,
        "text": "Over 3 years",
        "correct": false
      }
    ],
    "revealAt": 1018.292,
    "answer": "Debits > 2 Yrs · Credits > 3 Yrs",
    "answerTone": "teal",
    "hold": {
      "start": 1014.062,
      "end": 1018.062,
      "dur": 4.0
    }
  },
  {
    "t0": 1022.592,
    "kind": "cards",
    "heading": "Limits Recap · 4 Numbers to Lock",
    "cards": [
      {
        "t": 1022.592,
        "label": "Board Caps",
        "big": "25% · 6×",
        "sub": "NOOPL · AGL",
        "tone": "gold"
      },
      {
        "t": 1029.912,
        "label": "NOP INR",
        "big": "$100M",
        "sub": "Day-end cap",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 1034.392,
        "label": "Nostro",
        "big": "2yr · 3yr",
        "sub": "Prov · Blocked",
        "tone": "teal"
      }
    ]
  }
];
