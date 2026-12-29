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
    "kind": "cards",
    "heading": "Worked Sum · Kaveri Bank USD Deals",
    "cards": [
      {
        "t": 601.44,
        "label": "Opening",
        "big": "+4.50M USD",
        "sub": "Overbought",
        "tone": "teal"
      },
      {
        "t": 607.52,
        "label": "Merchant",
        "big": "+3.2 · −5.8M",
        "sub": "Exp · Imp",
        "tone": "gold"
      },
      {
        "t": 617.32,
        "label": "Interbank",
        "big": "+2.6 · −1.5M",
        "sub": "Spot · Forward",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 621.94,
    "kind": "calcSum",
    "heading": "Worked Sum · Net USD Position",
    "given": {
      "t": 621.94,
      "text": "Open +4.5 · +3.2 · −5.8 · +2.6 · −1.5M"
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
      "text": "Opens oversold €2.0 million",
      "text2": "Opens oversold €2.0 million",
      "text2At": 660.772
    },
    "prompt": {
      "t": 660.772,
      "until": 674.892,
      "text": "Overbought or oversold, by how much?"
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
    },
    "facts": [
      {
        "t": 653.9,
        "text": "Buys €4.5 million · Sells €6.25 million"
      },
      {
        "t": 658.3,
        "text": "Buys €1.25 million"
      }
    ]
  },
  {
    "t0": 690.952,
    "kind": "calcSum",
    "heading": "Shorthand Method & the Board’s Limit",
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
      "text": "Net position? Highest limit allowed?"
    },
    "steps": [
      {
        "t": 734.832,
        "text": "Longs: 180 + 70",
        "text2": "Longs: 180 + 70 = ₹250 cr",
        "text2At": 738.0,
        "tone": "teal"
      },
      {
        "t": 740.4,
        "text": "Shorts: 140 + 160",
        "text2": "Shorts: 140 + 160 = ₹300 cr",
        "text2At": 744.0,
        "tone": "teal"
      },
      {
        "t": 746.4,
        "text": "Longs − shorts? Never net",
        "text2": "Higher side = ₹300 crore",
        "text2At": 749.492,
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
          "t": 736.0,
          "k": "1"
        },
        {
          "t": 736.2,
          "k": "8"
        },
        {
          "t": 736.4,
          "k": "0"
        },
        {
          "t": 736.75,
          "k": "+"
        },
        {
          "t": 737.4,
          "k": "7"
        },
        {
          "t": 737.65,
          "k": "0"
        },
        {
          "t": 738.05,
          "k": "="
        },
        {
          "t": 740.5,
          "k": "C"
        },
        {
          "t": 741.6,
          "k": "1"
        },
        {
          "t": 741.8,
          "k": "4"
        },
        {
          "t": 742.0,
          "k": "0"
        },
        {
          "t": 742.35,
          "k": "+"
        },
        {
          "t": 743.0,
          "k": "1"
        },
        {
          "t": 743.3,
          "k": "6"
        },
        {
          "t": 743.6,
          "k": "0"
        },
        {
          "t": 744.05,
          "k": "="
        },
        {
          "t": 758.092,
          "k": "C"
        },
        {
          "t": 758.922,
          "k": "2"
        },
        {
          "t": 759.752,
          "k": "0"
        },
        {
          "t": 760.582,
          "k": "0"
        },
        {
          "t": 761.412,
          "k": "0"
        },
        {
          "t": 762.242,
          "k": "×"
        },
        {
          "t": 763.072,
          "k": "0"
        },
        {
          "t": 763.902,
          "k": "."
        },
        {
          "t": 764.732,
          "k": "2"
        },
        {
          "t": 765.562,
          "k": "5"
        },
        {
          "t": 766.392,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 719.552,
      "end": 734.552,
      "dur": 15.0
    },
    "facts": [
      {
        "t": 694.952,
        "text": "Total capital ₹2,000 crore"
      }
    ]
  },
  {
    "t0": 767.392,
    "kind": "cards",
    "heading": "Limit Authority · Board Fixes, CIMS Reports",
    "cards": [
      {
        "t": 767.392,
        "label": "Authority",
        "big": "Bank's Board",
        "sub": "Not RBI case-by-case",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 773.892,
        "label": "Reporting",
        "big": "Via CIMS",
        "sub": "NOOPL & AGL",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 785.792,
    "kind": "list",
    "heading": "6 Dealer Limits & Stop-Loss",
    "items": [
      {
        "t": 785.792,
        "text": "Deal size · Currency",
        "tone": "teal"
      },
      {
        "t": 788.9,
        "text": "Counterparty · Stop-loss",
        "tone": "teal"
      },
      {
        "t": 790.7,
        "text": "Daylight · Overnight",
        "tone": "teal"
      },
      {
        "t": 792.872,
        "text": "Stop-loss: the most he may lose",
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
    "answerTone": "gold",
    "hold": {
      "start": 809.052,
      "end": 813.052,
      "dur": 4.0
    }
  },
  {
    "t0": 822.792,
    "kind": "cards",
    "heading": "Key Rules · Positions & Limits",
    "cards": [
      {
        "t": 822.792,
        "label": "Split",
        "big": "Cash ≠ FX",
        "sub": "Funds vs Currency",
        "tone": "teal"
      },
      {
        "t": 830.112,
        "label": "Shorthand",
        "big": "No Netting",
        "sub": "Higher side wins",
        "tone": "gold"
      },
      {
        "t": 833.432,
        "label": "Limits",
        "big": "Day > Night",
        "sub": "Always larger",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 836.692,
    "kind": "cards",
    "heading": "2026 RBI Rules · Onshore NOP INR Cap",
    "cards": [
      {
        "t": 836.692,
        "label": "27 Mar 2026",
        "big": "NOP INR",
        "sub": "New 2026 rule",
        "sub2": "RBI direction",
        "sub2At": 839.412,
        "tone": "teal"
      },
      {
        "t": 842.772,
        "label": "EOD Cap",
        "big": "$100M",
        "sub": "Deliverable INR",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 853.072,
        "label": "Jun 2026",
        "big": "Excluded",
        "sub": "RBI special swaps",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 866.112,
    "kind": "cards",
    "heading": "Forex Capital Charge · 9% of NOP",
    "cards": [
      {
        "t": 866.112,
        "label": "Capital Cost",
        "big": "9% of NOP",
        "sub": "Overall open pos",
        "sub2": "9% charge",
        "sub2At": 868.672,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 871.932,
        "label": "1 Apr 2027",
        "big": "Post Cut-Off",
        "sub": "May/Jun uses this",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 883.672,
    "kind": "cards",
    "heading": "Aggregate Gap Limit (AGL) & PV01 / VaR",
    "cards": [
      {
        "t": 883.672,
        "label": "AGL Ceiling",
        "big": "6× Capital",
        "sub": "Maturity mismatches",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 893.372,
        "label": "Alternative",
        "big": "PV01 · VaR",
        "sub": "Board-approved",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 906.792,
    "kind": "cards",
    "heading": "Daily CIMS Reporting & Single-Broker Cap",
    "cards": [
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
        "tone": "gold",
        "highlight": true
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
