/* B05 Chapter 2 */
(function (root) {
  root.B05_CHAPTERS = root.B05_CHAPTERS || {};
  root.B05_CHAPTERS[2] = [
  {
    "kind": "pair",
    "tag": "TEXTBOOK TERMS",
    "title": "Undisclosed Reserves & Density",
    "left": {
      "kicker": "UNDISCLOSED",
      "big": "Not Counted",
      "sub": "Dropped in RBI rules",
      "tone": "coral"
    },
    "right": {
      "kicker": "RWA DENSITY",
      "big": "RWA \u00f7 Assets",
      "sub": "Average risk per rupee",
      "tone": "teal"
    },
    "lid": "N024a",
    "ch": 2,
    "t0": 399.52,
    "t_line_end": 419.18,
    "t1": 419.18,
    "hold": null,
    "sents": [
      [
        399.52,
        402.78
      ],
      [
        403.14,
        410.2
      ],
      [
        410.58,
        419.18
      ]
    ],
    "sub_ts": [
      399.52,
      409.16
    ]
  },
  {
    "kind": "capital_stack",
    "tag": "CHAPTER 2",
    "title": "RBI Minimums Against RWA",
    "layers": [
      {
        "label": "CET1 Minimum",
        "val": "?",
        "tone": "gold"
      },
      {
        "label": "AT1 Cap",
        "val": "?",
        "tone": "teal"
      },
      {
        "label": "Tier 2 Cap",
        "val": "?",
        "tone": "neutral"
      }
    ],
    "lid": "N025",
    "ch": 2,
    "t0": 419.18,
    "t_line_end": 426.04,
    "t1": 429.43,
    "hold": [
      426.43,
      429.43
    ],
    "sents": [
      [
        419.18,
        426.04
      ]
    ],
    "sub_ts": [
      419.18,
      421.44,
      422.96
    ]
  },
  {
    "kind": "capital_stack",
    "tag": "INDIA'S FLOOR",
    "title": "5.5% \u00b7 7.0% \u00b7 9.0% of RWA",
    "layers": [
      {
        "label": "CET1 Minimum",
        "val": "5.5%",
        "tone": "gold"
      },
      {
        "label": "Tier 1 Minimum",
        "val": "7.0%",
        "tone": "teal"
      },
      {
        "label": "Total CRAR Floor",
        "val": "9.0%",
        "tone": "gold"
      }
    ],
    "lid": "N027",
    "ch": 2,
    "t0": 429.82,
    "t_line_end": 439.34,
    "t1": 439.34,
    "hold": null,
    "sents": [
      [
        429.82,
        432.58
      ],
      [
        432.58,
        435.4
      ],
      [
        435.4,
        439.34
      ]
    ],
    "sub_ts": [
      429.82,
      432.58,
      435.22
    ]
  },
  {
    "kind": "capital_stack",
    "tag": "THE LAYER CAPS",
    "title": "Subtract Minimums to Get Caps",
    "layers": [
      {
        "label": "CET1 Base",
        "val": "5.5%",
        "tone": "gold"
      },
      {
        "label": "AT1 Max (7 \u2212 5.5)",
        "val": "1.5%",
        "tone": "teal"
      },
      {
        "label": "Tier 2 Max (9 \u2212 7)",
        "val": "2.0%",
        "tone": "neutral"
      }
    ],
    "lid": "N028",
    "ch": 2,
    "t0": 439.34,
    "t_line_end": 453.7,
    "t1": 453.7,
    "hold": null,
    "sents": [
      [
        439.34,
        453.7
      ]
    ],
    "sub_ts": [
      439.34,
      444.48,
      448.6
    ]
  },
  {
    "kind": "steps",
    "tag": "PUT RUPEES ON IT",
    "title": "Caps on \u20b940,000 Cr RWA",
    "given_bar": "RWA = \u20b940,000 Cr",
    "steps": [
      "AT1 max: 1.5% \u00d7 \u20b940,000 Cr = \u20b9600 Cr",
      "Tier 2 max: 2.0% \u00d7 \u20b940,000 Cr = \u20b9800 Cr"
    ],
    "lid": "N028a",
    "ch": 2,
    "t0": 453.7,
    "t_line_end": 467.0,
    "t1": 467.0,
    "hold": null,
    "sents": [
      [
        453.7,
        454.9
      ],
      [
        455.32,
        458.66
      ],
      [
        458.66,
        462.82
      ],
      [
        463.22,
        467.0
      ]
    ],
    "sub_ts": [
      453.7,
      459.96
    ]
  },
  {
    "kind": "steps",
    "tag": "BACKWARD SUM",
    "title": "Find RWA From Tier 1",
    "given_bar": "Tier 1 = \u20b93,600 Cr \u00b7 Ratio = 9%",
    "steps": [
      "RWA = \u20b93,600 \u00f7 9 \u00d7 100",
      "RWA = \u20b940,000 Cr"
    ],
    "lid": "N028b",
    "ch": 2,
    "t0": 467.7,
    "t_line_end": 482.44,
    "t1": 482.44,
    "hold": null,
    "sents": [
      [
        467.7,
        469.08
      ],
      [
        469.74,
        474.66
      ],
      [
        474.66,
        476.5
      ],
      [
        477.22,
        482.44
      ]
    ],
    "sub_ts": [
      467.7,
      474.16
    ]
  },
  {
    "kind": "pair",
    "tag": "ONE-WAY RULE",
    "title": "Higher Capital Fills Lower Gaps",
    "left": {
      "kicker": "ALLOWED",
      "big": "CET1 \u2192 AT1 / T2",
      "sub": "Stronger fills weaker",
      "tone": "gold"
    },
    "right": {
      "kicker": "NEVER",
      "big": "T2 \u219b CET1",
      "sub": "Lower never fills CET1",
      "tone": "coral"
    },
    "lid": "N029",
    "ch": 2,
    "t0": 483.0,
    "t_line_end": 494.8,
    "t1": 494.8,
    "hold": null,
    "sents": [
      [
        483.0,
        494.8
      ]
    ],
    "sub_ts": [
      483.0,
      488.82
    ]
  },
  {
    "kind": "strike",
    "tag": "OLD TEXTBOOK LIMITS",
    "title": "Today's RBI Caps vs Old Rules",
    "old_kicker": "BASEL I & II",
    "old_text": "Tier 2 \u2264 100% T1 \u00b7 PDI \u2264 15% T1",
    "new_kicker": "CURRENT RBI",
    "new_text": "AT1 1.5% \u00b7 Tier 2 2.0% of RWA",
    "note": "Pick old limit only if named",
    "lid": "N030",
    "ch": 2,
    "t0": 495.24,
    "t_line_end": 519.46,
    "t1": 519.46,
    "hold": null,
    "sents": [
      [
        495.24,
        505.66
      ],
      [
        505.92,
        519.46
      ]
    ],
    "sub_ts": [
      495.24,
      502.84,
      510.76
    ]
  },
  {
    "kind": "pause",
    "tag": "CONSERVATION BUFFER",
    "title": "Where Does the 2.5% CCB Sit?",
    "question": "Does 2.5% CCB sit inside 9% minimum, or on top?",
    "options": [
      "Inside 9% floor",
      "On top of 9% floor"
    ],
    "lid": "N031",
    "ch": 2,
    "t0": 520.08,
    "t_line_end": 534.5,
    "t1": 538.68,
    "hold": [
      534.68,
      538.68
    ],
    "sents": [
      [
        520.08,
        530.52
      ],
      [
        530.96,
        534.5
      ]
    ],
    "sub_ts": [
      520.08,
      525.81,
      530.96
    ]
  },
  {
    "kind": "capital_stack",
    "tag": "CCB ON TOP",
    "title": "Add 2.5% CET1 to Every Step",
    "layers": [
      {
        "label": "CET1 + CCB",
        "val": "8.0%",
        "tone": "gold"
      },
      {
        "label": "Tier 1 + CCB",
        "val": "9.5%",
        "tone": "teal"
      },
      {
        "label": "Total + CCB",
        "val": "11.5%",
        "tone": "gold"
      }
    ],
    "lid": "N032",
    "ch": 2,
    "t0": 538.86,
    "t_line_end": 556.78,
    "t1": 556.78,
    "hold": null,
    "sents": [
      [
        538.86,
        539.44
      ],
      [
        539.94,
        543.8
      ],
      [
        544.26,
        556.78
      ]
    ],
    "sub_ts": [
      538.86,
      544.66,
      550.52
    ]
  },
  {
    "kind": "cards1",
    "tag": "TABLE CHECK",
    "title": "Test Every Line Separately",
    "card": {
      "kicker": "EXAM HABIT",
      "big": "Check Each Bar",
      "sub": "9% total can still fail 7% Tier 1",
      "tone": "coral"
    },
    "lid": "N032a",
    "ch": 2,
    "t0": 556.78,
    "t_line_end": 568.6,
    "t1": 568.6,
    "hold": null,
    "sents": [
      [
        556.78,
        561.06
      ],
      [
        561.58,
        568.6
      ]
    ],
    "sub_ts": [
      556.78,
      562.86
    ]
  },
  {
    "kind": "pair",
    "tag": "INDIA VS BASEL",
    "title": "India Keeps Every Bar +1% Higher",
    "left": {
      "kicker": "INDIA (RBI)",
      "big": "5.5 \u00b7 7 \u00b7 9%",
      "sub": "+2.5% CCB = 11.5%",
      "tone": "gold"
    },
    "right": {
      "kicker": "BASEL GLOBAL",
      "big": "4.5 \u00b7 6 \u00b7 8%",
      "sub": "+2.5% CCB = 10.5%",
      "tone": "teal"
    },
    "lid": "N033",
    "ch": 2,
    "t0": 569.38,
    "t_line_end": 583.82,
    "t1": 583.82,
    "hold": null,
    "sents": [
      [
        569.38,
        580.6
      ],
      [
        581.02,
        583.82
      ]
    ],
    "sub_ts": [
      569.38,
      577.24
    ]
  },
  {
    "kind": "cards1",
    "tag": "REPEATED QUESTION",
    "title": "CET1 + Conservation Buffer",
    "card": {
      "kicker": "JUL 2024 \u00b7 JUN 2026",
      "big": "8.0%",
      "sub": "5.5% CET1 + 2.5% CCB",
      "tone": "gold"
    },
    "lid": "N034",
    "ch": 2,
    "t0": 583.82,
    "t_line_end": 590.92,
    "t1": 590.92,
    "hold": null,
    "sents": [
      [
        583.82,
        590.92
      ]
    ],
    "sub_ts": [
      583.82,
      587.6
    ]
  },
  {
    "kind": "cards1",
    "tag": "WHY A BUFFER?",
    "title": "Dip Under Stress, Restrict Payouts",
    "card": {
      "kicker": "STRESS CUSHION",
      "big": "Not a Hard Floor",
      "sub": "Thin buffer caps profit payouts",
      "tone": "teal"
    },
    "lid": "N035",
    "ch": 2,
    "t0": 591.48,
    "t_line_end": 602.68,
    "t1": 602.68,
    "hold": null,
    "sents": [
      [
        591.48,
        597.22
      ],
      [
        597.72,
        602.68
      ]
    ],
    "sub_ts": [
      591.48,
      595.76
    ]
  },
  {
    "kind": "pair",
    "tag": "CONSERVATION TAP",
    "title": "All Distributions Capped Together",
    "left": {
      "kicker": "FOUR PAYOUTS",
      "big": "Dividends \u00b7 Buybacks",
      "sub": "Bonuses \u00b7 AT1 coupons",
      "tone": "gold"
    },
    "right": {
      "kicker": "DEEPER IN BUFFER",
      "big": "Retain More",
      "sub": "Larger share kept as CET1",
      "tone": "coral"
    },
    "lid": "N036",
    "ch": 2,
    "t0": 602.68,
    "t_line_end": 617.94,
    "t1": 617.94,
    "hold": null,
    "sents": [
      [
        602.68,
        611.52
      ],
      [
        612.08,
        617.94
      ]
    ],
    "sub_ts": [
      602.68,
      611.1
    ]
  },
  {
    "kind": "ccb_bands",
    "tag": "FIVE CCB BANDS",
    "title": "Step +0.625% \u00b7 Drop Retention \u221220%",
    "lid": "N037",
    "ch": 2,
    "t0": 618.44,
    "t_line_end": 639.32,
    "t1": 639.32,
    "hold": null,
    "sents": [
      [
        618.44,
        620.28
      ],
      [
        620.78,
        630.68
      ],
      [
        631.26,
        639.32
      ]
    ],
    "sub_ts": [
      618.44,
      622.14,
      625.7,
      628.887,
      633.62
    ]
  },
  {
    "kind": "pause",
    "tag": "OPENING PUZZLE",
    "title": "Bank Two: 7.5% CET1",
    "question": "At 7.5% CET1, which band and what retention?",
    "given": [
      "Band step: 0.625% above 5.5%",
      "Bands: 6.125 \u00b7 6.75 \u00b7 7.375 \u00b7 8.0"
    ],
    "lid": "N039",
    "ch": 2,
    "t0": 639.619,
    "t_line_end": 649.739,
    "t1": 656.149,
    "hold": [
      650.149,
      656.149
    ],
    "sents": [
      [
        639.619,
        641.319
      ],
      [
        642.199,
        645.899
      ],
      [
        645.899,
        649.739
      ]
    ],
    "sub_ts": [
      639.619,
      643.759,
      646.719
    ]
  },
  {
    "kind": "ccb_bands",
    "tag": "PUZZLE SOLVED",
    "title": "7.5% \u2192 Retain 40% (Max Payout 60%)",
    "highlightIdx": 3,
    "lid": "N040",
    "ch": 2,
    "t0": 656.559,
    "t_line_end": 679.859,
    "t1": 679.859,
    "hold": null,
    "sents": [
      [
        656.559,
        666.699
      ],
      [
        667.579,
        671.359
      ],
      [
        671.359,
        679.859
      ]
    ],
    "sub_ts": [
      656.559,
      661.019,
      665.339,
      670.079,
      674.999
    ]
  },
  {
    "kind": "pause",
    "tag": "SUBTLE RBI CASE",
    "title": "9% CET1, Zero AT1, Zero Tier 2",
    "question": "9% CET1 alone: Is the conservation buffer full?",
    "options": [
      "Full buffer",
      "Empty buffer"
    ],
    "lid": "N041",
    "ch": 2,
    "t0": 680.559,
    "t_line_end": 690.739,
    "t1": 696.099,
    "hold": [
      691.099,
      696.099
    ],
    "sents": [
      [
        680.559,
        688.619
      ],
      [
        688.959,
        690.739
      ]
    ],
    "sub_ts": [
      680.559,
      684.199,
      687.059
    ]
  },
  {
    "kind": "capital_stack",
    "tag": "BUFFER IS EMPTY",
    "title": "CET1 Must Fill Lower Slots First",
    "layers": [
      {
        "label": "5.5% CET1 Floor",
        "val": "Filled",
        "tone": "gold"
      },
      {
        "label": "1.5% AT1 + 2% T2",
        "val": "3.5% used",
        "tone": "coral"
      },
      {
        "label": "CCB Remaining",
        "val": "0% \u2192 100% retain",
        "tone": "coral"
      }
    ],
    "lid": "N042",
    "ch": 2,
    "t0": 696.459,
    "t_line_end": 710.199,
    "t1": 710.199,
    "hold": null,
    "sents": [
      [
        696.459,
        696.779
      ],
      [
        697.499,
        710.199
      ]
    ],
    "sub_ts": [
      696.459,
      700.559,
      705.179
    ]
  },
  {
    "kind": "cards3",
    "tag": "BUFFER USAGE RULES",
    "title": "Three Rules on Using CCB",
    "cards": [
      {
        "kicker": "RULE 1",
        "big": "Stress Only",
        "sub": "Not market share",
        "tone": "gold"
      },
      {
        "kicker": "RULE 2",
        "big": "ICAAP Plan",
        "sub": "Rebuild buffer",
        "tone": "teal"
      },
      {
        "kicker": "RULE 3",
        "big": "Lower Ratio",
        "sub": "Bank vs group",
        "tone": "gold"
      }
    ],
    "lid": "N043",
    "ch": 2,
    "t0": 710.759,
    "t_line_end": 732.319,
    "t1": 732.319,
    "hold": null,
    "sents": [
      [
        710.759,
        732.319
      ]
    ],
    "sub_ts": [
      710.759,
      717.639,
      724.739
    ]
  },
  {
    "kind": "pair",
    "tag": "MULTI-YEAR SUM",
    "title": "Loans Grow Faster Than Capital",
    "left": {
      "kicker": "2\u20133 YEARS PASS",
      "big": "Loans + Profit",
      "sub": "RWA grows each year",
      "tone": "teal"
    },
    "right": {
      "kicker": "EXAM CHECK",
      "big": "Still \u2265 8% CET1?",
      "sub": "Work it year by year",
      "tone": "gold"
    },
    "lid": "N044a",
    "ch": 2,
    "t0": 733.099,
    "t_line_end": 748.699,
    "t1": 748.699,
    "hold": null,
    "sents": [
      [
        733.099,
        737.379
      ],
      [
        737.919,
        745.219
      ],
      [
        745.219,
        748.699
      ]
    ],
    "sub_ts": [
      733.099,
      740.599
    ]
  },
  {
    "kind": "steps",
    "tag": "GIVEN DATA",
    "title": "Two-Year Capital Growth Setup",
    "steps": [
      "Start RWA: \u20b980,000 Cr (+25%/yr)",
      "Start CET1: \u20b97,000 Cr",
      "Profit kept: 1% of closing RWA"
    ],
    "lid": "N044b",
    "ch": 2,
    "t0": 749.439,
    "t_line_end": 766.199,
    "t1": 766.199,
    "hold": null,
    "sents": [
      [
        749.439,
        754.539
      ],
      [
        755.199,
        757.059
      ],
      [
        757.619,
        763.439
      ],
      [
        763.979,
        766.199
      ]
    ],
    "sub_ts": [
      749.439,
      755.199,
      760.239
    ]
  },
  {
    "kind": "growth_steps",
    "tag": "YEAR 1",
    "title": "Grow RWA First, Then Add Profit",
    "cols": [
      {
        "kicker": "START",
        "line1": "RWA \u20b980,000",
        "line2": "CET1 \u20b97,000",
        "tone": "teal"
      },
      {
        "kicker": "YEAR 1",
        "line1": "RWA \u20b91,00,000",
        "line2": "CET1 \u20b98,000",
        "line3": "+\u20b91,000 (1%)",
        "tone": "gold"
      }
    ],
    "lid": "N044c",
    "ch": 2,
    "t0": 766.859,
    "t_line_end": 776.239,
    "t1": 776.239,
    "hold": null,
    "sents": [
      [
        766.859,
        767.434
      ],
      [
        767.434,
        771.571
      ],
      [
        771.571,
        776.239
      ]
    ],
    "sub_ts": [
      766.859,
      769.805,
      772.659
    ]
  },
  {
    "kind": "pause",
    "tag": "YOUR TURN \u00b7 YEAR 2",
    "title": "Grow RWA 25%, Add 1% Profit",
    "question": "Find Year 2 CET1. Does it reach 8% of Year 2 RWA?",
    "given": [
      "Year 1 RWA: \u20b91,00,000 Cr (+25%)",
      "Year 1 CET1: \u20b98,000 Cr (+1% closing RWA)"
    ],
    "long_pause": true,
    "lid": "N044d",
    "ch": 2,
    "t0": 776.759,
    "t_line_end": 784.594,
    "t1": 796.869,
    "hold": [
      784.869,
      796.869
    ],
    "sents": [
      [
        776.759,
        777.979
      ],
      [
        778.539,
        780.939
      ],
      [
        781.419,
        784.594
      ]
    ],
    "sub_ts": [
      776.759,
      779.259,
      781.899
    ]
  },
  {
    "kind": "growth_steps",
    "tag": "YEAR 2 RESULT",
    "title": "\u20b99,250 Cr vs \u20b910,000 Cr Needed",
    "cols": [
      {
        "kicker": "YEAR 1",
        "line1": "RWA \u20b91,00,000",
        "line2": "CET1 \u20b98,000",
        "tone": "teal"
      },
      {
        "kicker": "YEAR 2",
        "line1": "RWA \u20b91,25,000",
        "line2": "CET1 \u20b99,250",
        "line3": "+\u20b91,250 (1%)",
        "tone": "gold"
      },
      {
        "kicker": "8% TARGET",
        "line1": "Need \u20b910,000",
        "line2": "Short \u20b9750 Cr",
        "tone": "coral"
      }
    ],
    "lid": "N044e",
    "ch": 2,
    "t0": 797.144,
    "t_line_end": 812.119,
    "t1": 812.119,
    "hold": null,
    "sents": [
      [
        797.144,
        801.747
      ],
      [
        801.747,
        808.599
      ],
      [
        808.599,
        812.119
      ]
    ],
    "sub_ts": [
      797.144,
      802.339,
      807.39
    ]
  },
  {
    "kind": "cards1",
    "tag": "SHORTFALL \u20b9750 CR",
    "title": "Profitable Yet Capital-Short",
    "card": {
      "kicker": "WHY?",
      "big": "Short \u20b9750 Cr",
      "sub": "Loans grew faster than capital",
      "tone": "coral"
    },
    "lid": "N044f",
    "ch": 2,
    "t0": 812.179,
    "t_line_end": 822.199,
    "t1": 822.199,
    "hold": null,
    "sents": [
      [
        812.179,
        815.379
      ],
      [
        815.899,
        822.199
      ]
    ],
    "sub_ts": [
      812.179,
      816.779
    ]
  },
  {
    "kind": "pair",
    "tag": "TWO SLIPS TO AVOID",
    "title": "Compounding & Decimal Rates",
    "left": {
      "kicker": "SLIP 1",
      "big": "Not +50%",
      "sub": "1.25 \u00d7 1.25 = +56.25%",
      "tone": "coral"
    },
    "right": {
      "kicker": "SLIP 2",
      "big": "0.01% = 1/10,000",
      "sub": "Read decimals slowly",
      "tone": "gold"
    },
    "lid": "N044g",
    "ch": 2,
    "t0": 822.739,
    "t_line_end": 842.459,
    "t1": 842.459,
    "hold": null,
    "sents": [
      [
        822.739,
        823.979
      ],
      [
        824.419,
        830.459
      ],
      [
        831.059,
        842.459
      ]
    ],
    "sub_ts": [
      822.739,
      832.059
    ]
  },
  {
    "kind": "capital_stack",
    "tag": "CHAPTER 2 RECAP",
    "title": "Floor + CCB = 8 \u00b7 9.5 \u00b7 11.5%",
    "layers": [
      {
        "label": "CET1: 5.5 + 2.5",
        "val": "8.0%",
        "tone": "gold"
      },
      {
        "label": "Tier 1: 7.0 + 2.5",
        "val": "9.5%",
        "tone": "teal"
      },
      {
        "label": "Total: 9.0 + 2.5",
        "val": "11.5%",
        "tone": "gold"
      }
    ],
    "lid": "N045",
    "ch": 2,
    "t0": 842.919,
    "t_line_end": 856.979,
    "t1": 858.139,
    "hold": [
      857.139,
      858.139
    ],
    "sents": [
      [
        842.919,
        856.979
      ]
    ],
    "sub_ts": [
      842.919,
      848.219,
      853.039
    ]
  }
];
})(window);
