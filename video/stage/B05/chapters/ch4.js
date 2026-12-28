/* B05 Chapter 4 */
(function (root) {
  root.B05_CHAPTERS = root.B05_CHAPTERS || {};
  root.B05_CHAPTERS[4] = [
  {
    "kind": "pair",
    "tag": "CHAPTER 4 \u00b7 SECOND RULER",
    "title": "What If Risk Weights Understate Risk?",
    "left": {
      "kicker": "RATIOS SO FAR",
      "big": "Divide by RWA",
      "sub": "Rely on weights",
      "tone": "teal"
    },
    "right": {
      "kicker": "THE DANGER",
      "big": "Hidden Leverage",
      "sub": "Understated risk",
      "tone": "coral"
    },
    "lid": "N065",
    "ch": 4,
    "t0": 1116.679,
    "t_line_end": 1126.939,
    "t1": 1130.179,
    "hold": [
      1127.179,
      1130.179
    ],
    "sents": [
      [
        1116.679,
        1118.799
      ],
      [
        1119.379,
        1126.939
      ]
    ],
    "sub_ts": [
      1116.679,
      1121.099
    ]
  },
  {
    "kind": "pair",
    "tag": "POST-2008 BACKSTOP",
    "title": "Two Rulers Side by Side",
    "left": {
      "kicker": "RULER 1",
      "big": "Risk-Weighted",
      "sub": "CRAR on RWA",
      "tone": "teal"
    },
    "right": {
      "kicker": "RULER 2",
      "big": "Unweighted",
      "sub": "Leverage Ratio",
      "tone": "gold"
    },
    "lid": "N067",
    "ch": 4,
    "t0": 1130.419,
    "t_line_end": 1145.119,
    "t1": 1145.119,
    "hold": null,
    "sents": [
      [
        1130.419,
        1138.999
      ],
      [
        1139.399,
        1143.519
      ],
      [
        1143.839,
        1145.119
      ]
    ],
    "sub_ts": [
      1130.419,
      1136.979
    ]
  },
  {
    "kind": "leverage_ruler",
    "tag": "LEVERAGE RATIO",
    "title": "Tier 1 \u00f7 Total Exposure Measure",
    "lid": "N068",
    "ch": 4,
    "t0": 1145.519,
    "t_line_end": 1167.459,
    "t1": 1167.459,
    "hold": null,
    "sents": [
      [
        1145.519,
        1149.959
      ],
      [
        1150.359,
        1167.459
      ]
    ],
    "sub_ts": [
      1145.519,
      1151.579,
      1158.079
    ]
  },
  {
    "kind": "cards1",
    "tag": "SIMPLE BACKSTOP",
    "title": "No Weights, No Netting, No Collateral",
    "card": {
      "kicker": "GROSS EXPOSURE",
      "big": "Counts Everything",
      "sub": "On-BS \u00b7 Deriv \u00b7 Repo \u00b7 Off-BS",
      "tone": "gold"
    },
    "lid": "N069",
    "ch": 4,
    "t0": 1167.959,
    "t_line_end": 1177.279,
    "t1": 1177.279,
    "hold": null,
    "sents": [
      [
        1167.959,
        1172.899
      ],
      [
        1173.179,
        1173.939
      ],
      [
        1174.359,
        1177.279
      ]
    ],
    "sub_ts": [
      1167.959,
      1172.199
    ]
  },
  {
    "kind": "leverage_ruler",
    "tag": "INDIA MINIMUMS",
    "title": "4.0% D-SIB \u00b7 3.5% Other Banks",
    "lid": "N070",
    "ch": 4,
    "t0": 1177.639,
    "t_line_end": 1189.279,
    "t1": 1189.279,
    "hold": null,
    "sents": [
      [
        1177.639,
        1183.319
      ],
      [
        1184.259,
        1189.279
      ]
    ],
    "sub_ts": [
      1177.639,
      1181.699,
      1184.759
    ]
  },
  {
    "kind": "pause",
    "tag": "FORWARD SUM",
    "title": "Calculate Leverage Ratio",
    "question": "Tier 1 = \u20b96,300 Cr \u00b7 Exposure = \u20b91,50,000 Cr. Ratio?",
    "given": [
      "Formula: Tier 1 \u00f7 Exposure",
      "Compare against 4.0% and 3.5%"
    ],
    "long_pause": true,
    "lid": "N071",
    "ch": 4,
    "t0": 1189.759,
    "t_line_end": 1199.999,
    "t1": 1210.279,
    "hold": [
      1200.279,
      1210.279
    ],
    "sents": [
      [
        1189.759,
        1198.059
      ],
      [
        1198.539,
        1199.999
      ]
    ],
    "sub_ts": [
      1189.759,
      1192.839,
      1196.019
    ]
  },
  {
    "kind": "steps",
    "tag": "ANSWER \u00b7 4.2%",
    "title": "Passes Both Minimums",
    "given_bar": "Tier 1 = \u20b96,300 Cr \u00b7 Exposure = \u20b91,50,000 Cr",
    "steps": [
      "6,300 \u00f7 1,50,000 = 0.042",
      "Leverage Ratio = 4.2% (Passes 3.5% & 4.0%)"
    ],
    "lid": "N072",
    "ch": 4,
    "t0": 1210.559,
    "t_line_end": 1220.699,
    "t1": 1220.699,
    "hold": null,
    "sents": [
      [
        1210.559,
        1220.699
      ]
    ],
    "sub_ts": [
      1210.559,
      1214.706
    ]
  },
  {
    "kind": "pause",
    "tag": "BACKWARD SUM",
    "title": "Maximum Exposure (Non-D-SIB)",
    "question": "Non-D-SIB \u00b7 Tier 1 = \u20b94,200 Cr \u00b7 Min 3.5%. Max exposure?",
    "given": [
      "Max Exposure = Tier 1 \u00f7 0.035",
      "Pause if needed"
    ],
    "long_pause": true,
    "lid": "N073",
    "ch": 4,
    "t0": 1220.919,
    "t_line_end": 1234.479,
    "t1": 1242.709,
    "hold": [
      1234.709,
      1242.709
    ],
    "sents": [
      [
        1220.919,
        1228.299
      ],
      [
        1228.799,
        1232.959
      ],
      [
        1232.959,
        1234.479
      ]
    ],
    "sub_ts": [
      1220.919,
      1226.139,
      1230.279
    ]
  },
  {
    "kind": "steps",
    "tag": "ANSWER \u00b7 \u20b91,20,000 CR",
    "title": "Non-D-SIB Max Exposure",
    "given_bar": "Tier 1 = \u20b94,200 Cr \u00b7 Non-D-SIB 3.5%",
    "steps": [
      "4,200 \u00f7 3.5 = 1,200",
      "1,200 \u00d7 100 = \u20b91,20,000 Cr"
    ],
    "lid": "N074",
    "ch": 4,
    "t0": 1242.939,
    "t_line_end": 1254.379,
    "t1": 1254.379,
    "hold": null,
    "sents": [
      [
        1242.939,
        1254.379
      ]
    ],
    "sub_ts": [
      1242.939,
      1248.407
    ]
  },
  {
    "kind": "steps",
    "tag": "AS A D-SIB (4.0%)",
    "title": "Tighter Cap at 4.0%",
    "given_bar": "Tier 1 = \u20b94,200 Cr \u00b7 D-SIB 4.0%",
    "steps": [
      "4,200 \u00f7 4 = 1,050",
      "1,050 \u00d7 100 = \u20b91,05,000 Cr"
    ],
    "lid": "N075",
    "ch": 4,
    "t0": 1254.379,
    "t_line_end": 1265.779,
    "t1": 1265.779,
    "hold": null,
    "sents": [
      [
        1254.379,
        1265.779
      ]
    ],
    "sub_ts": [
      1254.379,
      1260.339
    ]
  },
  {
    "kind": "pair",
    "tag": "MOST ASKED IN EXAM",
    "title": "Leverage Minimums & Backward Sums",
    "left": {
      "kicker": "4 PAST PAPERS",
      "big": "Jun 23 \u2013 Jun 26",
      "sub": "Leverage minimums asked most",
      "tone": "gold"
    },
    "right": {
      "kicker": "BACKWARD SUM",
      "big": "Tier 1 \u2192 Max Exp",
      "sub": "Divide Tier 1 by min %",
      "tone": "teal"
    },
    "lid": "N076",
    "ch": 4,
    "t0": 1266.259,
    "t_line_end": 1281.059,
    "t1": 1281.059,
    "hold": null,
    "sents": [
      [
        1266.259,
        1281.059
      ]
    ],
    "sub_ts": [
      1266.259,
      1272.939
    ]
  },
  {
    "kind": "pair",
    "tag": "APRIL 2027 UPDATE",
    "title": "Gross Exposure & Foreign G-SIB Buffer",
    "left": {
      "kicker": "FROM APR 2027",
      "big": "Gross Exposure",
      "sub": "+ Foreign G-SIB leverage buffer",
      "tone": "teal"
    },
    "right": {
      "kicker": "MINIMUMS STAY",
      "big": "4.0% & 3.5%",
      "sub": "Tier 1 \u00f7 unweighted exposure",
      "tone": "gold"
    },
    "lid": "N077",
    "ch": 4,
    "t0": 1281.559,
    "t_line_end": 1301.719,
    "t1": 1301.719,
    "hold": null,
    "sents": [
      [
        1281.559,
        1296.659
      ],
      [
        1297.219,
        1301.719
      ]
    ],
    "sub_ts": [
      1281.559,
      1292.239
    ]
  },
  {
    "kind": "strike",
    "tag": "2026 UPDATE \u00b7 1 / 4",
    "title": "Quarterly Profit Rule (8 May 2026)",
    "old_kicker": "REMOVED",
    "old_text": "25% NPA Provision Deviation Check",
    "new_kicker": "FROM 8 MAY 2026",
    "new_text": "Old 25% Deviation Rule Removed",
    "note": "Quarterly profits count if reviewed",
    "lid": "N078",
    "ch": 4,
    "t0": 1302.439,
    "t_line_end": 1320.139,
    "t1": 1320.139,
    "hold": null,
    "sents": [
      [
        1302.439,
        1307.619
      ],
      [
        1307.619,
        1320.139
      ]
    ],
    "sub_ts": [
      1302.439,
      1307.239,
      1314.639
    ]
  },
  {
    "kind": "strike",
    "tag": "2026 UPDATE \u00b7 2 / 4",
    "title": "IFR Discontinued (18 May 2026)",
    "old_kicker": "OUTDATED",
    "old_text": "IFR Counts in Tier 2",
    "new_kicker": "FROM 18 MAY 2026",
    "new_text": "IFR Discontinued \u2192 Ordinary Reserves",
    "note": "Reject any option placing IFR in Tier 2",
    "lid": "N079",
    "ch": 4,
    "t0": 1320.563,
    "t_line_end": 1340.963,
    "t1": 1340.963,
    "hold": null,
    "sents": [
      [
        1320.563,
        1336.243
      ],
      [
        1336.903,
        1340.963
      ]
    ],
    "sub_ts": [
      1320.563,
      1327.983,
      1333.803
    ]
  },
  {
    "kind": "pair",
    "tag": "2026 UPDATE \u00b7 3 / 4",
    "title": "Stage 1 & 2 ECL Provisions (Apr 2027)",
    "left": {
      "kicker": "FROM 1 APR 2027",
      "big": "Stage 1 & 2 ECL",
      "sub": "Performing-loan loss provisions",
      "tone": "teal"
    },
    "right": {
      "kicker": "TIER 2 CAP STAYS",
      "big": "1.25% Credit RWA",
      "sub": "Same ceiling as before",
      "tone": "gold"
    },
    "lid": "N080",
    "ch": 4,
    "t0": 1341.723,
    "t_line_end": 1360.903,
    "t1": 1360.903,
    "hold": null,
    "sents": [
      [
        1341.723,
        1360.903
      ]
    ],
    "sub_ts": [
      1341.723,
      1351.123
    ]
  },
  {
    "kind": "pair",
    "tag": "2026 UPDATE \u00b7 4 / 4",
    "title": "FY 2026\u201327 Dividend Bands",
    "left": {
      "kicker": "FY 2026\u201327 BANDS",
      "big": "8% to 20% + z",
      "sub": "z = D-SIB surcharge (0 if none)",
      "tone": "gold"
    },
    "right": {
      "kicker": "CET1 \u2264 8% + z",
      "big": "Zero Dividend",
      "sub": "No dividend permitted at all",
      "tone": "coral"
    },
    "lid": "N081",
    "ch": 4,
    "t0": 1360.903,
    "t_line_end": 1382.383,
    "t1": 1382.383,
    "hold": null,
    "sents": [
      [
        1360.903,
        1376.743
      ],
      [
        1377.583,
        1382.383
      ]
    ],
    "sub_ts": [
      1360.903,
      1371.783
    ]
  },
  {
    "kind": "cards1",
    "tag": "ABOVE 8% + z",
    "title": "Rising Share of Adjusted Profit",
    "card": {
      "kicker": "PAYOUT CAP",
      "big": "Max 75% Profit",
      "sub": "After deducting 50% of net NPAs",
      "tone": "gold"
    },
    "lid": "N081a",
    "ch": 4,
    "t0": 1382.963,
    "t_line_end": 1392.803,
    "t1": 1392.803,
    "hold": null,
    "sents": [
      [
        1382.963,
        1392.803
      ]
    ],
    "sub_ts": [
      1382.963,
      1387.223
    ]
  },
  {
    "kind": "pair",
    "tag": "KEEP TWO TABLES SEPARATE",
    "title": "CCB Table vs Dividend Table",
    "left": {
      "kicker": "CCB TABLE",
      "big": "5.5% \u2013 8.0%",
      "sub": "Caps all payouts together",
      "tone": "gold"
    },
    "right": {
      "kicker": "DIVIDEND TABLE",
      "big": "Starts > 8% + z",
      "sub": "Zero dividend \u2264 8% + z",
      "tone": "teal"
    },
    "lid": "N082",
    "ch": 4,
    "t0": 1393.423,
    "t_line_end": 1408.623,
    "t1": 1408.623,
    "hold": null,
    "sents": [
      [
        1393.423,
        1408.623
      ]
    ],
    "sub_ts": [
      1393.423,
      1400.223
    ]
  }
];
})(window);
