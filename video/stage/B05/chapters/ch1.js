/* B05 Chapter 1 */
(function (root) {
  root.B05_CHAPTERS = root.B05_CHAPTERS || {};
  root.B05_CHAPTERS[1] = [
  {
    "kind": "pair",
    "tag": "THE PUZZLE",
    "title": "Same 12% Ratio, Different Payouts",
    "left": {
      "kicker": "BANK ONE",
      "big": "12% CRAR",
      "sub": "Free payouts",
      "tone": "gold"
    },
    "right": {
      "kicker": "BANK TWO",
      "big": "12% CRAR",
      "sub": "RBI restricts payouts",
      "tone": "coral"
    },
    "lid": "N001",
    "ch": 1,
    "t0": 0.5,
    "t_line_end": 13.92,
    "t1": 13.92,
    "hold": null,
    "sents": [
      [
        0.5,
        10.6
      ],
      [
        11.4,
        13.92
      ]
    ],
    "sub_ts": [
      0.5,
      7.76
    ]
  },
  {
    "kind": "pause",
    "tag": "QUICK CHECK",
    "title": "Basel III's Core Layer",
    "question": "Which Tier 1 piece does Basel III value most?",
    "options": [
      "Common equity",
      "Preference shares",
      "Subordinated bonds"
    ],
    "lid": "N002",
    "ch": 1,
    "t0": 14.78,
    "t_line_end": 25.24,
    "t1": 29.57,
    "hold": [
      25.57,
      29.57
    ],
    "sents": [
      [
        14.78,
        21.48
      ],
      [
        22.24,
        25.24
      ]
    ],
    "sub_ts": [
      14.78,
      17.32,
      19.78,
      22.48
    ]
  },
  {
    "kind": "cards1",
    "tag": "CORE CAPITAL",
    "title": "Common Equity Comes First",
    "card": {
      "kicker": "NO REPAYMENT",
      "big": "Common Equity",
      "sub": "Absorbs losses on any ordinary day",
      "tone": "gold"
    },
    "lid": "N003",
    "ch": 1,
    "t0": 29.9,
    "t_line_end": 42.06,
    "t1": 42.06,
    "hold": null,
    "sents": [
      [
        29.9,
        34.46
      ],
      [
        35.04,
        42.06
      ]
    ],
    "sub_ts": [
      29.9,
      36.24
    ]
  },
  {
    "kind": "two_banks",
    "tag": "TWO 12% BANKS",
    "title": "Look Inside Each 12%",
    "banks": [
      {
        "name": "Bank 1",
        "cet1": 10.0,
        "other": 2.0,
        "note": "10% CET1",
        "tone": "gold"
      },
      {
        "name": "Bank 2",
        "cet1": 7.5,
        "other": 4.5,
        "note": "7.5% CET1",
        "tone": "coral"
      }
    ],
    "lid": "N004",
    "ch": 1,
    "t0": 42.76,
    "t_line_end": 59.28,
    "t1": 60.54,
    "hold": [
      59.54,
      60.54
    ],
    "sents": [
      [
        42.76,
        44.84
      ],
      [
        45.62,
        48.18
      ],
      [
        48.86,
        59.28
      ]
    ],
    "sub_ts": [
      42.76,
      51.36
    ]
  },
  {
    "kind": "pause",
    "tag": "HOLD YOUR GUESS",
    "title": "Which Bank Pays Out Less?",
    "question": "Bank 1 (10% CET1) vs Bank 2 (7.5% CET1): Who pays less?",
    "given": [
      "Both hold 12% total capital",
      "We solve exact cap in Ch 2"
    ],
    "lid": "N005",
    "ch": 1,
    "t0": 60.8,
    "t_line_end": 70.54,
    "t1": 74.91,
    "hold": [
      70.91,
      74.91
    ],
    "sents": [
      [
        60.8,
        62.32
      ],
      [
        63.04,
        66.7
      ],
      [
        67.36,
        70.54
      ]
    ],
    "sub_ts": [
      60.8,
      64.52,
      67.6
    ]
  },
  {
    "kind": "capital_stack",
    "tag": "THE CAPITAL STACK",
    "title": "Three Layers of Regulatory Capital",
    "layers": [
      {
        "label": "CET1 \u00b7 Base",
        "val": "Strongest",
        "tone": "gold"
      },
      {
        "label": "AT1 \u00b7 Middle",
        "val": "Perpetual",
        "tone": "teal",
        "dim": true
      },
      {
        "label": "Tier 2 \u00b7 Top",
        "val": "Liquidation",
        "tone": "neutral",
        "dim": true
      }
    ],
    "lid": "N006",
    "ch": 1,
    "t0": 75.28,
    "t_line_end": 84.98,
    "t1": 84.98,
    "hold": null,
    "sents": [
      [
        75.28,
        78.74
      ],
      [
        79.3,
        84.98
      ]
    ],
    "sub_ts": [
      75.28,
      78.22,
      81.0
    ]
  },
  {
    "kind": "pair",
    "tag": "CET1 \u00b7 TWO BUCKETS",
    "title": "What Sits Inside CET1",
    "left": {
      "kicker": "BUCKET 1",
      "big": "Equity + Premium",
      "sub": "Paid-up shares",
      "tone": "gold"
    },
    "right": {
      "kicker": "BUCKET 2",
      "big": "Disclosed Reserves",
      "sub": "Statutory \u00b7 Free \u00b7 AFS",
      "tone": "teal"
    },
    "lid": "N007",
    "ch": 1,
    "t0": 85.72,
    "t_line_end": 106.62,
    "t1": 106.62,
    "hold": null,
    "sents": [
      [
        85.72,
        106.62
      ]
    ],
    "sub_ts": [
      85.72,
      97.22
    ]
  },
  {
    "kind": "cards1",
    "tag": "CET1 \u00b7 QUARTERLY PROFIT",
    "title": "Current-Year Profit Rule",
    "card": {
      "kicker": "AUDITED / REVIEWED",
      "big": "Counts Quarterly",
      "sub": "Less pro-rata expected dividend",
      "tone": "gold"
    },
    "lid": "N008",
    "ch": 1,
    "t0": 107.38,
    "t_line_end": 117.08,
    "t1": 117.08,
    "hold": null,
    "sents": [
      [
        107.38,
        117.08
      ]
    ],
    "sub_ts": [
      107.38,
      111.64
    ]
  },
  {
    "kind": "capital_stack",
    "tag": "ADDITIONAL TIER 1",
    "title": "Perpetual Instruments (AT1)",
    "layers": [
      {
        "label": "CET1",
        "val": "Base",
        "tone": "gold",
        "dim": true
      },
      {
        "label": "AT1 \u00b7 PNCPS & PDI",
        "val": "No maturity",
        "tone": "teal"
      },
      {
        "label": "Tier 2",
        "val": "Top",
        "tone": "neutral",
        "dim": true
      }
    ],
    "lid": "N009",
    "ch": 1,
    "t0": 118.06,
    "t_line_end": 131.66,
    "t1": 131.66,
    "hold": null,
    "sents": [
      [
        118.06,
        131.66
      ]
    ],
    "sub_ts": [
      118.06,
      121.643,
      125.46
    ]
  },
  {
    "kind": "pair",
    "tag": "AT1 \u00b7 TWO KEY RULES",
    "title": "Non-Cumulative & Call Option",
    "left": {
      "kicker": "NON-CUMULATIVE",
      "big": "Skipped = Gone",
      "sub": "Never piles up",
      "tone": "teal"
    },
    "right": {
      "kicker": "CALL OPTION",
      "big": "After 5 Years",
      "sub": "Needs RBI approval",
      "tone": "gold"
    },
    "lid": "N010",
    "ch": 1,
    "t0": 132.32,
    "t_line_end": 147.16,
    "t1": 147.16,
    "hold": null,
    "sents": [
      [
        132.32,
        139.74
      ],
      [
        140.16,
        147.16
      ]
    ],
    "sub_ts": [
      132.32,
      139.22
    ]
  },
  {
    "kind": "pair",
    "tag": "AT1 TRIPWIRE",
    "title": "Pre-Specified Loss Trigger",
    "left": {
      "kicker": "TRIGGER LEVEL",
      "big": "6.125% CET1",
      "sub": "Pre-specified tripwire",
      "tone": "coral"
    },
    "right": {
      "kicker": "LOSS ABSORPTION",
      "big": "Write-Down / Equity",
      "sub": "While bank stays open",
      "tone": "gold"
    },
    "lid": "N010w",
    "ch": 1,
    "t0": 147.16,
    "t_line_end": 163.52,
    "t1": 163.52,
    "hold": null,
    "sents": [
      [
        147.16,
        151.8
      ],
      [
        152.28,
        163.52
      ]
    ],
    "sub_ts": [
      147.16,
      155.5
    ]
  },
  {
    "kind": "capital_stack",
    "tag": "TIER 2 \u00b7 TOP LAYER",
    "title": "General Provisions & Subordinated Debt",
    "layers": [
      {
        "label": "CET1 + AT1 = Tier 1",
        "val": "Core",
        "tone": "gold",
        "dim": true
      },
      {
        "label": "Tier 2 \u00b7 Gen Prov",
        "val": "Cap 1.25%",
        "tone": "teal"
      },
      {
        "label": "Tier 2 \u00b7 Sub Debt",
        "val": "\u2265 5 yr tenor",
        "tone": "gold"
      }
    ],
    "lid": "N011",
    "ch": 1,
    "t0": 164.46,
    "t_line_end": 184.82,
    "t1": 184.82,
    "hold": null,
    "sents": [
      [
        164.46,
        167.84
      ],
      [
        168.12,
        184.82
      ]
    ],
    "sub_ts": [
      164.46,
      170.62,
      177.488
    ]
  },
  {
    "kind": "strike",
    "tag": "CLASSIC SLIP",
    "title": "Specific vs General Provisions",
    "old_kicker": "NOT CAPITAL",
    "old_text": "Specific NPA Provisions",
    "new_kicker": "COUNTS IN TIER 2",
    "new_text": "General Standard-Asset Cushion",
    "note": "Already spoken for vs unallocated",
    "lid": "N012",
    "ch": 1,
    "t0": 185.24,
    "t_line_end": 198.66,
    "t1": 198.66,
    "hold": null,
    "sents": [
      [
        185.24,
        194.66
      ],
      [
        195.04,
        198.66
      ]
    ],
    "sub_ts": [
      185.24,
      189.3,
      193.86
    ]
  },
  {
    "kind": "steps",
    "tag": "RBI INSPECTION",
    "title": "Short Provisioning Eats Capital",
    "steps": [
      "Missing NPA provision booked",
      "Profit drops immediately",
      "Capital & CRAR fall"
    ],
    "lid": "N012a",
    "ch": 1,
    "t0": 199.22,
    "t_line_end": 213.7,
    "t1": 213.7,
    "hold": null,
    "sents": [
      [
        199.22,
        201.1
      ],
      [
        201.48,
        208.32
      ],
      [
        208.68,
        213.7
      ]
    ],
    "sub_ts": [
      199.22,
      203.76,
      208.68
    ]
  },
  {
    "kind": "pause",
    "tag": "CORE PRINCIPLE",
    "title": "Going-Concern vs Gone-Concern",
    "question": "Which layer do depositors want more of?",
    "options": [
      "Tier 1 (Going-concern)",
      "Tier 2 (Gone-concern)"
    ],
    "lid": "N013",
    "ch": 1,
    "t0": 214.38,
    "t_line_end": 231.16,
    "t1": 235.38,
    "hold": [
      231.38,
      235.38
    ],
    "sents": [
      [
        214.38,
        228.72
      ],
      [
        229.02,
        231.16
      ]
    ],
    "sub_ts": [
      214.38,
      219.54,
      224.46
    ]
  },
  {
    "kind": "pair",
    "tag": "ANSWER",
    "title": "Going-Concern Capital Wins",
    "left": {
      "kicker": "TIER 1",
      "big": "Going-Concern",
      "sub": "Absorbs losses while open",
      "tone": "gold"
    },
    "right": {
      "kicker": "TIER 2",
      "big": "Gone-Concern",
      "sub": "Only in liquidation",
      "tone": "neutral"
    },
    "lid": "N014",
    "ch": 1,
    "t0": 235.6,
    "t_line_end": 242.12,
    "t1": 242.12,
    "hold": null,
    "sents": [
      [
        235.6,
        237.06
      ],
      [
        237.46,
        242.12
      ]
    ],
    "sub_ts": [
      235.6,
      238.52
    ]
  },
  {
    "kind": "bond_countdown",
    "tag": "TIER 2 BONDS",
    "title": "Five-Year Capital Countdown",
    "lid": "N015",
    "ch": 1,
    "t0": 242.66,
    "t_line_end": 263.56,
    "t1": 263.56,
    "hold": null,
    "sents": [
      [
        242.66,
        252.6
      ],
      [
        252.8,
        263.56
      ]
    ],
    "sub_ts": [
      242.66,
      247.28,
      250.86,
      254.96,
      261.14
    ]
  },
  {
    "kind": "pause",
    "tag": "QUICK SUM",
    "title": "Tier 2 Bond Remaining Value",
    "question": "\u20b9500 Cr Tier 2 bond \u00b7 2.5 yrs left. How much counts?",
    "given": [
      "Face value: \u20b9500 Cr",
      "Left: 2.5 years",
      "20% off per year"
    ],
    "long_pause": true,
    "lid": "N016",
    "ch": 1,
    "t0": 264.1,
    "t_line_end": 271.34,
    "t1": 281.61,
    "hold": [
      271.61,
      281.61
    ],
    "sents": [
      [
        264.1,
        269.86
      ],
      [
        270.26,
        271.34
      ]
    ],
    "sub_ts": [
      264.1,
      265.92,
      267.76,
      269.24
    ]
  },
  {
    "kind": "bond_countdown",
    "tag": "ANSWER \u00b7 \u20b9200 CR",
    "title": "2.5 Years = 60% Off \u2192 40% Counts",
    "highlightIdx": 2,
    "lid": "N017",
    "ch": 1,
    "t0": 281.88,
    "t_line_end": 290.92,
    "t1": 290.92,
    "hold": null,
    "sents": [
      [
        281.88,
        283.312
      ],
      [
        283.312,
        290.92
      ]
    ],
    "sub_ts": [
      281.88,
      283.58,
      284.66,
      287.2,
      288.78
    ]
  },
  {
    "kind": "cards3",
    "tag": "CET1 DEDUCTIONS",
    "title": "Deducted Straight From Common Equity",
    "cards": [
      {
        "kicker": "INTANGIBLES",
        "big": "Goodwill",
        "sub": "Not real loss buffer",
        "tone": "coral"
      },
      {
        "kicker": "LOSSES",
        "big": "Past Losses",
        "sub": "Plus loss DTA",
        "tone": "coral"
      },
      {
        "kicker": "OWN SHARES",
        "big": "Own Equity",
        "sub": "Deducted from CET1",
        "tone": "coral"
      }
    ],
    "lid": "N018",
    "ch": 1,
    "t0": 291.42,
    "t_line_end": 310.4,
    "t1": 310.4,
    "hold": null,
    "sents": [
      [
        291.42,
        307.1
      ],
      [
        307.52,
        310.4
      ]
    ],
    "sub_ts": [
      291.42,
      297.68,
      304.72
    ]
  },
  {
    "kind": "pair",
    "tag": "TWO SMALLER RULES",
    "title": "Cross-Holdings & Timing DTA",
    "left": {
      "kicker": "CROSS-HOLDING",
      "big": "Deducted",
      "sub": "No new money enters",
      "tone": "coral"
    },
    "right": {
      "kicker": "TIMING DTA",
      "big": "Up to 10%",
      "sub": "Cap on CET1",
      "tone": "teal"
    },
    "lid": "N018a",
    "ch": 1,
    "t0": 310.82,
    "t_line_end": 325.06,
    "t1": 325.06,
    "hold": null,
    "sents": [
      [
        310.82,
        312.08
      ],
      [
        312.34,
        318.18
      ],
      [
        318.64,
        325.06
      ]
    ],
    "sub_ts": [
      310.82,
      317.44
    ]
  },
  {
    "kind": "pair",
    "tag": "PREMISES REVALUATION",
    "title": "Property Revaluation Reserve",
    "left": {
      "kicker": "55% HAIRCUT",
      "big": "45% Counts",
      "sub": "Upward gains on bank premises",
      "tone": "gold"
    },
    "right": {
      "kicker": "CONDITIONS",
      "big": "2 Valuers \u00b7 3 Yrs",
      "sub": "Place in CET1 or Tier 2",
      "tone": "teal"
    },
    "lid": "N019",
    "ch": 1,
    "t0": 325.62,
    "t_line_end": 346.634,
    "t1": 346.634,
    "hold": null,
    "sents": [
      [
        325.62,
        341.74
      ],
      [
        341.74,
        346.634
      ]
    ],
    "sub_ts": [
      325.62,
      335.86
    ]
  },
  {
    "kind": "pair",
    "tag": "FOREIGN BRANCHES",
    "title": "Foreign Currency Translation Reserve",
    "left": {
      "kicker": "FCTR",
      "big": "Foreign Branches",
      "sub": "FX translation differences",
      "tone": "teal"
    },
    "right": {
      "kicker": "25% HAIRCUT",
      "big": "75% in CET1",
      "sub": "Qualifying CET1 portion",
      "tone": "gold"
    },
    "lid": "N019a",
    "ch": 1,
    "t0": 346.634,
    "t_line_end": 362.64,
    "t1": 362.64,
    "hold": null,
    "sents": [
      [
        346.634,
        356.42
      ],
      [
        356.92,
        362.64
      ]
    ],
    "sub_ts": [
      346.634,
      355.54
    ]
  },
  {
    "kind": "strike",
    "tag": "EXAM ALERT",
    "title": "Discount vs Qualifying Share",
    "old_kicker": "TRAP",
    "old_text": "55% counts as capital",
    "new_kicker": "DEC 2026 EXAM",
    "new_text": "55% Discount \u2192 45% Counts",
    "note": "Read the wording carefully",
    "lid": "N020",
    "ch": 1,
    "t0": 363.22,
    "t_line_end": 374.02,
    "t1": 374.02,
    "hold": null,
    "sents": [
      [
        363.22,
        367.38
      ],
      [
        368.04,
        374.02
      ]
    ],
    "sub_ts": [
      363.22,
      365.84,
      369.96
    ]
  },
  {
    "kind": "strike",
    "tag": "BASEL III CLEANUP",
    "title": "No More Tier 3 Capital",
    "old_kicker": "1996 RULE",
    "old_text": "Tier 3 Market-Risk Bonds",
    "new_kicker": "BASEL III",
    "new_text": "Tier 3 Eliminated Completely",
    "note": "Only Tier 1 and Tier 2 exist",
    "lid": "N021",
    "ch": 1,
    "t0": 374.44,
    "t_line_end": 384.44,
    "t1": 384.44,
    "hold": null,
    "sents": [
      [
        374.44,
        381.16
      ],
      [
        381.88,
        384.44
      ]
    ],
    "sub_ts": [
      374.44,
      377.64,
      380.32
    ]
  },
  {
    "kind": "capital_stack",
    "tag": "CHAPTER 1 RECAP",
    "title": "Stack, Deductions & Revaluation",
    "layers": [
      {
        "label": "CET1 \u00b7 Going-Concern",
        "val": "-Goodwill",
        "tone": "gold"
      },
      {
        "label": "AT1 \u00b7 Going-Concern",
        "val": "Perpetual",
        "tone": "teal"
      },
      {
        "label": "Tier 2 \u00b7 Gone-Concern",
        "val": "Reval 45%",
        "tone": "neutral"
      }
    ],
    "lid": "N024",
    "ch": 1,
    "t0": 385.08,
    "t_line_end": 398.52,
    "t1": 399.52,
    "hold": [
      398.52,
      399.52
    ],
    "sents": [
      [
        385.08,
        392.0
      ],
      [
        392.0,
        398.52
      ]
    ],
    "sub_ts": [
      385.08,
      388.96,
      394.04
    ]
  }
];
})(window);
