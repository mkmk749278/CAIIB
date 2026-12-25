/* AR Chapter 4 */
(function (root) {
  root.AR_CHAPTERS = root.AR_CHAPTERS || {};
  root.AR_CHAPTERS[4] = [
  {
    "lid": "N045",
    "ch": 4,
    "t0": 914.258,
    "t_line_end": 930.238,
    "hold": [
      930.588,
      937.588
    ],
    "kind": "pause",
    "tag": "4–6 O'CLOCK · TRADE FINANCE",
    "title": "Export Realisation Period",
    "items": [],
    "question": "Months to bring export money in (Forex vs INR)?",
    "options": [
      "Foreign Currency?",
      "Rupee Invoice?"
    ],
    "t1": 937.938,
    "sents": [
      [
        914.258,
        921.118
      ],
      [
        921.118,
        925.378
      ],
      [
        925.998,
        928.338
      ],
      [
        928.738,
        930.238
      ]
    ],
    "sub_ts": [
      914.258,
      921.118,
      925.998,
      928.738
    ]
  },
  {
    "lid": "N046",
    "ch": 4,
    "t0": 937.938,
    "t_line_end": 951.858,
    "hold": null,
    "kind": "export_voyage",
    "tag": "EXPORT REALISATION",
    "title": "9 Months Forex · 12 Months INR",
    "items": [],
    "left": {
      "kicker": "EDPMS",
      "big": "9m / 12m",
      "sub": "E = Export tracking",
      "tone": "gold"
    },
    "right": {
      "kicker": "IDPMS",
      "big": "Imports",
      "sub": "I = Import tracking",
      "tone": "teal"
    },
    "t1": 952.378,
    "sents": [
      [
        937.938,
        939.258
      ],
      [
        939.598,
        941.498
      ],
      [
        942.118,
        945.178
      ],
      [
        945.798,
        949.318
      ],
      [
        949.318,
        951.858
      ]
    ],
    "sub_ts": [
      937.938,
      939.598,
      942.118,
      945.798,
      949.318
    ]
  },
  {
    "lid": "N046a",
    "ch": 4,
    "t0": 952.378,
    "t_line_end": 966.058,
    "hold": null,
    "kind": "pipeline",
    "tag": "AFTER REALISATION",
    "title": "e-BRC Sent to DGFT",
    "items": [],
    "steps": [
      {
        "n": "1",
        "label": "Money Arrives",
        "sub": "Bank realises bill",
        "tone": "gold"
      },
      {
        "n": "2",
        "label": "e-BRC → DGFT",
        "sub": "Export benefits",
        "tone": "teal"
      }
    ],
    "t1": 966.718,
    "sents": [
      [
        952.378,
        958.898
      ],
      [
        959.578,
        963.558
      ],
      [
        964.138,
        966.058
      ]
    ],
    "sub_ts": [
      952.378,
      959.578,
      964.138
    ]
  },
  {
    "lid": "N046b",
    "ch": 4,
    "t0": 966.718,
    "t_line_end": 977.578,
    "hold": [
      977.808,
      982.808
    ],
    "kind": "pause",
    "tag": "TRADE FAIR ABROAD",
    "title": "Foreign Currency Account After Fair",
    "items": [],
    "question": "How long can export proceeds stay abroad after fair?",
    "options": [
      "1 Month",
      "6 Months",
      "9 Months"
    ],
    "t1": 983.038,
    "sents": [
      [
        966.718,
        970.738
      ],
      [
        970.958,
        974.118
      ],
      [
        974.658,
        977.578
      ]
    ],
    "sub_ts": [
      966.718,
      970.958,
      974.658
    ]
  },
  {
    "lid": "N046c",
    "ch": 4,
    "t0": 983.038,
    "t_line_end": 988.058,
    "hold": null,
    "kind": "timeline",
    "tag": "TRADE FAIR PROCEEDS",
    "title": "One Month After Closing",
    "items": [],
    "points": [
      {
        "pos": 0.2,
        "label": "Fair closes"
      },
      {
        "pos": 0.8,
        "label": "1 month → Remit to India"
      }
    ],
    "t1": 988.478,
    "sents": [
      [
        983.038,
        985.138
      ],
      [
        985.458,
        988.058
      ]
    ],
    "sub_ts": [
      983.038,
      985.458
    ]
  },
  {
    "lid": "N047",
    "ch": 4,
    "t0": 988.478,
    "t_line_end": 998.458,
    "hold": null,
    "kind": "strike",
    "tag": "OCT 2026 SHIFT",
    "title": "Export Document Submission",
    "items": [],
    "old_text": "Fixed 21 days to submit docs",
    "new_text": "Each bank sets own policy",
    "note": "FEMA Export/Import Regs 2026",
    "t1": 998.978,
    "sents": [
      [
        988.478,
        991.878
      ],
      [
        991.878,
        995.558
      ],
      [
        996.078,
        998.458
      ]
    ],
    "sub_ts": [
      988.478,
      991.878,
      996.078
    ]
  },
  {
    "lid": "N048",
    "ch": 4,
    "t0": 998.978,
    "t_line_end": 1005.358,
    "hold": null,
    "kind": "strike",
    "tag": "OCT 2026 SHIFT",
    "title": "Overseas Warehouse Sales",
    "items": [],
    "old_text": "15 months from shipment",
    "new_text": "9 months from sale",
    "note": "Clock starts on sale",
    "t1": 1005.778,
    "sents": [
      [
        998.978,
        1002.978
      ],
      [
        1003.458,
        1005.358
      ]
    ],
    "sub_ts": [
      998.978,
      1003.458
    ]
  },
  {
    "lid": "N049",
    "ch": 4,
    "t0": 1005.778,
    "t_line_end": 1016.578,
    "hold": null,
    "kind": "strike",
    "tag": "OCT 2026 SHIFT",
    "title": "Export Write-Off Limit",
    "items": [],
    "old_text": "5% exporter / 10% status holder",
    "new_text": "Self-declaration ≤ ₹10 lakh",
    "note": "Per shipping bill",
    "t1": 1016.958,
    "sents": [
      [
        1005.778,
        1010.258
      ],
      [
        1010.678,
        1011.958
      ],
      [
        1012.378,
        1016.578
      ]
    ],
    "sub_ts": [
      1005.778,
      1010.678,
      1012.378
    ]
  },
  {
    "lid": "N050",
    "ch": 4,
    "t0": 1016.958,
    "t_line_end": 1023.178,
    "hold": null,
    "kind": "strike",
    "tag": "OCT 2026 SHIFT",
    "title": "Import Payment Period",
    "items": [],
    "old_text": "Fixed 6 months from shipment",
    "new_text": "Follows the contract",
    "note": "Contract terms govern",
    "t1": 1023.178,
    "sents": [
      [
        1016.958,
        1021.058
      ],
      [
        1021.058,
        1023.178
      ]
    ],
    "sub_ts": [
      1016.958,
      1021.058
    ]
  },
  {
    "lid": "N051",
    "ch": 4,
    "t0": 1023.178,
    "t_line_end": 1031.178,
    "hold": null,
    "kind": "cards2",
    "tag": "SUM 4 · PACKING CREDIT",
    "title": "CIF Order Breakdown",
    "items": [],
    "cards": [
      {
        "kicker": "CIF VALUE",
        "big": "$95,000",
        "sub": "Order total",
        "tone": "teal"
      },
      {
        "kicker": "FREIGHT & INS",
        "big": "$5,000",
        "sub": "Must be deducted",
        "tone": "coral"
      }
    ],
    "t1": 1031.618,
    "sents": [
      [
        1023.178,
        1024.558
      ],
      [
        1024.558,
        1026.978
      ],
      [
        1026.978,
        1031.178
      ]
    ],
    "sub_ts": [
      1023.178,
      1024.558,
      1026.978
    ]
  },
  {
    "lid": "N052",
    "ch": 4,
    "t0": 1031.618,
    "t_line_end": 1040.338,
    "hold": [
      1040.338,
      1070.338
    ],
    "kind": "pause",
    "tag": "SUM 4 · PACKING CREDIT",
    "title": "Calculate Packing Credit Limit",
    "items": [],
    "question": "How much packing credit can she get?",
    "given": [
      "CIF $95,000 · F&I $5,000 · Rate ₹85",
      "Domestic cost ₹74L · Margin 10%"
    ],
    "long_pause": true,
    "t1": 1070.338,
    "sents": [
      [
        1031.618,
        1033.538
      ],
      [
        1033.538,
        1038.238
      ],
      [
        1038.238,
        1040.338
      ]
    ],
    "sub_ts": [
      1031.618,
      1033.538,
      1038.238
    ]
  },
  {
    "lid": "N053",
    "ch": 4,
    "t0": 1070.338,
    "t_line_end": 1082.738,
    "hold": null,
    "kind": "sum",
    "tag": "SUM 4 · STEP 1",
    "title": "Lower of FOB Value and Domestic Cost",
    "items": [],
    "steps": [
      "FOB = $95,000 − $5,000 = $90,000",
      "$90,000 × ₹85 = ₹76.50 lakh",
      "Lower of ₹76.50L & ₹74L = ₹74 lakh"
    ],
    "t1": 1083.158,
    "sents": [
      [
        1070.338,
        1074.478
      ],
      [
        1074.478,
        1078.738
      ],
      [
        1078.738,
        1082.738
      ]
    ],
    "sub_ts": [
      1070.338,
      1074.478,
      1078.738
    ]
  },
  {
    "lid": "N054",
    "ch": 4,
    "t0": 1083.158,
    "t_line_end": 1086.438,
    "hold": null,
    "kind": "sum",
    "tag": "SUM 4 · ANSWER",
    "title": "Deduct 10% Margin from ₹74 Lakh",
    "items": [],
    "steps": [
      "Margin = 10% of ₹74L = ₹7.40 lakh",
      "Limit = ₹74L − ₹7.40L = ₹66.60 lakh"
    ],
    "t1": 1086.858,
    "sents": [
      [
        1083.158,
        1086.438
      ]
    ],
    "sub_ts": [
      1083.158
    ],
    "prev_steps": [
      "FOB = $95,000 − $5,000 = $90,000 → ₹76.50L",
      "Lower of ₹76.50L & ₹74L = ₹74.00 lakh"
    ]
  },
  {
    "lid": "N055",
    "ch": 4,
    "t0": 1086.858,
    "t_line_end": 1101.758,
    "hold": null,
    "kind": "pipeline",
    "tag": "CRYSTALLISATION",
    "title": "Unpaid Export Bill",
    "items": [],
    "steps": [
      {
        "n": "1",
        "label": "Unpaid Bill",
        "sub": "TT Selling rate",
        "tone": "coral"
      },
      {
        "n": "2",
        "label": "Late Dollars",
        "sub": "TT Buying rate",
        "tone": "teal"
      }
    ],
    "t1": 1102.438,
    "sents": [
      [
        1086.858,
        1091.078
      ],
      [
        1091.498,
        1096.338
      ],
      [
        1096.778,
        1098.638
      ],
      [
        1098.638,
        1101.758
      ]
    ],
    "sub_ts": [
      1086.858,
      1091.498,
      1096.778,
      1098.638
    ]
  }
];
})(window);
