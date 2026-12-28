/* B05 Chapter 5 */
(function (root) {
  root.B05_CHAPTERS = root.B05_CHAPTERS || {};
  root.B05_CHAPTERS[5] = [
  {
    "kind": "cards1",
    "tag": "CASE STUDY",
    "title": "Putting the Full Stack to Work",
    "card": {
      "kicker": "REALISTIC CASE",
      "big": "Harbour Bank",
      "sub": "Non-D-SIB \u00b7 Ratios \u00b7 Payouts \u00b7 Leverage",
      "tone": "gold"
    },
    "lid": "N085",
    "ch": 5,
    "t0": 1409.203,
    "t_line_end": 1416.223,
    "t1": 1417.473,
    "hold": [
      1416.473,
      1417.473
    ],
    "sents": [
      [
        1409.203,
        1416.223
      ]
    ],
    "sub_ts": [
      1409.203,
      1412.743
    ]
  },
  {
    "kind": "capital_stack",
    "tag": "HARBOUR BANK \u00b7 GIVEN",
    "title": "RWA \u20b950,000 Cr \u00b7 Non-D-SIB",
    "layers": [
      {
        "label": "CET1",
        "val": "\u20b93,500 Cr",
        "tone": "gold"
      },
      {
        "label": "AT1",
        "val": "\u20b9750 Cr",
        "tone": "teal"
      },
      {
        "label": "Tier 2",
        "val": "\u20b91,000 Cr",
        "tone": "neutral"
      }
    ],
    "lid": "N086",
    "ch": 5,
    "t0": 1417.723,
    "t_line_end": 1432.863,
    "t1": 1434.103,
    "hold": [
      1433.103,
      1434.103
    ],
    "sents": [
      [
        1417.723,
        1422.843
      ],
      [
        1423.363,
        1432.863
      ]
    ],
    "sub_ts": [
      1417.723,
      1423.363,
      1427.619
    ]
  },
  {
    "kind": "pause",
    "tag": "HARBOUR \u00b7 STEP 1",
    "title": "Calculate CET1, Tier 1 & Total Ratios",
    "question": "RWA \u20b950,000 Cr. Find CET1 %, Tier 1 %, Total %",
    "given": [
      "CET1: \u20b93,500 Cr",
      "AT1: \u20b9750 Cr",
      "Tier 2: \u20b91,000 Cr"
    ],
    "long_pause": true,
    "lid": "N087",
    "ch": 5,
    "t0": 1434.343,
    "t_line_end": 1442.963,
    "t1": 1458.463,
    "hold": [
      1443.463,
      1458.463
    ],
    "sents": [
      [
        1434.343,
        1439.943
      ],
      [
        1440.383,
        1442.963
      ]
    ],
    "sub_ts": [
      1434.343,
      1436.855,
      1438.623,
      1441.103
    ]
  },
  {
    "kind": "steps",
    "tag": "STEP 1 ANSWER",
    "title": "7.0% \u00b7 8.5% \u00b7 10.5%",
    "given_bar": "RWA = \u20b950,000 Cr",
    "steps": [
      "CET1: 3,500 \u00f7 50,000 = 7.0%",
      "Tier 1: (3,500 + 750) = 4,250 \u2192 8.5%",
      "Total: (4,250 + 1,000) = 5,250 \u2192 10.5%"
    ],
    "lid": "N088",
    "ch": 5,
    "t0": 1458.963,
    "t_line_end": 1478.483,
    "t1": 1478.483,
    "hold": null,
    "sents": [
      [
        1458.963,
        1463.963
      ],
      [
        1463.963,
        1471.183
      ],
      [
        1471.643,
        1478.483
      ]
    ],
    "sub_ts": [
      1458.963,
      1465.583,
      1471.963
    ]
  },
  {
    "kind": "pause",
    "tag": "HARBOUR \u00b7 STEP 2",
    "title": "Buffer Cap, Dividend & Shortfall",
    "question": "At 7% CET1: Retention? Dividend? Extra CET1 for 8%?",
    "given": [
      "CET1: 7.0% \u00b7 AT1: 1.5% \u00b7 Tier 2: 2.0%",
      "RWA: \u20b950,000 Cr \u00b7 Non-D-SIB"
    ],
    "long_pause": true,
    "lid": "N089",
    "ch": 5,
    "t0": 1479.043,
    "t_line_end": 1495.058,
    "t1": 1503.203,
    "hold": [
      1495.203,
      1503.203
    ],
    "sents": [
      [
        1479.043,
        1483.103
      ],
      [
        1483.623,
        1495.058
      ]
    ],
    "sub_ts": [
      1479.043,
      1484.563,
      1489.503
    ]
  },
  {
    "kind": "steps",
    "tag": "STEP 2 ANSWER",
    "title": "60% Retain \u00b7 Zero Dividend \u00b7 \u20b9500 Cr",
    "given_bar": "7.0% CET1 (6.75\u20137.375% band)",
    "steps": [
      "AT1 1.5% \u00b7 T2 2.0% \u2192 No CET1 gap",
      "Retain 60% \u00b7 Cap payouts 40%",
      "2026 Rule (\u2264 8%) \u2192 Zero dividend",
      "+1% \u00d7 \u20b950,000 Cr = \u20b9500 Cr"
    ],
    "lid": "N090",
    "ch": 5,
    "t0": 1503.348,
    "t_line_end": 1537.503,
    "t1": 1537.503,
    "hold": null,
    "sents": [
      [
        1503.348,
        1510.583
      ],
      [
        1511.103,
        1522.183
      ],
      [
        1522.183,
        1529.683
      ],
      [
        1529.683,
        1537.503
      ]
    ],
    "sub_ts": [
      1503.35,
      1510.58,
      1522.18,
      1529.68
    ]
  },
  {
    "kind": "pause",
    "tag": "HARBOUR \u00b7 STEP 3",
    "title": "Leverage Ratio Check",
    "question": "Tier 1 \u20b94,250 Cr \u00b7 Exposure \u20b91,15,000 Cr. Pass today? As D-SIB?",
    "given": [
      "Non-D-SIB min: 3.5%",
      "D-SIB min: 4.0%"
    ],
    "long_pause": true,
    "lid": "N091",
    "ch": 5,
    "t0": 1538.143,
    "t_line_end": 1552.565,
    "t1": 1562.765,
    "hold": [
      1552.765,
      1562.765
    ],
    "sents": [
      [
        1538.143,
        1543.763
      ],
      [
        1544.283,
        1552.565
      ]
    ],
    "sub_ts": [
      1538.143,
      1542.803,
      1548.143
    ]
  },
  {
    "kind": "steps",
    "tag": "STEP 3 ANSWER",
    "title": "3.70% \u00b7 Passes 3.5%, Fails 4.0%",
    "given_bar": "Tier 1 \u20b94,250 Cr \u00f7 Exposure \u20b91,15,000 Cr",
    "steps": [
      "4,250 \u00f7 1,15,000 = 3.70%",
      "Passes 3.5% (Non-D-SIB) \u00b7 Fails 4.0% (D-SIB)"
    ],
    "lid": "N092",
    "ch": 5,
    "t0": 1562.965,
    "t_line_end": 1576.623,
    "t1": 1576.623,
    "hold": null,
    "sents": [
      [
        1562.965,
        1569.663
      ],
      [
        1569.663,
        1576.623
      ]
    ],
    "sub_ts": [
      1562.965,
      1569.663
    ]
  },
  {
    "kind": "pair",
    "tag": "TWO CASE SLIPS",
    "title": "Avoid These Two Exam Traps",
    "left": {
      "kicker": "SLIP 1",
      "big": "Use Tier 1",
      "sub": "Never total capital for leverage",
      "tone": "coral"
    },
    "right": {
      "kicker": "SLIP 2",
      "big": "Check CET1",
      "sub": "10.5% total still fails dividend",
      "tone": "gold"
    },
    "lid": "N093",
    "ch": 5,
    "t0": 1577.103,
    "t_line_end": 1590.303,
    "t1": 1590.303,
    "hold": null,
    "sents": [
      [
        1577.103,
        1590.303
      ]
    ],
    "sub_ts": [
      1577.103,
      1583.423
    ]
  }
];
})(window);
