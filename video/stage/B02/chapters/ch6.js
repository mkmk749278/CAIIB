/* B02 Chapter 6 */
(function (root) {
  root.B02_CHAPTERS = root.B02_CHAPTERS || {};
  root.B02_CHAPTERS[6] = [
  {
    "kind": "cards1",
    "tag": "WORKED CASE",
    "title": "Apex Bank Stress Test",
    "card": {
      "kicker": "EXAM STYLE",
      "big": "Work Each Step Yourself",
      "sub": "Pause anytime for your calculator",
      "tone": "gold"
    },
    "lid": "N141a",
    "ch": 6,
    "t0": 2058.608,
    "t_line_end": 2068.428,
    "t1": 2068.928,
    "hold": null,
    "sents": [
      [
        2058.608,
        2068.428
      ]
    ],
    "sub_ts": [
      2058.608
    ]
  },
  {
    "kind": "pair",
    "tag": "APEX BANK · GIVEN",
    "title": "Capital Base",
    "left": {
      "kicker": "REGULATORY CAPITAL",
      "big": "₹1,200 cr",
      "sub": "Starting capital",
      "tone": "gold"
    },
    "right": {
      "kicker": "RISK-WEIGHTED ASSETS",
      "big": "₹8,000 cr",
      "sub": "Total RWA",
      "tone": "teal"
    },
    "lid": "N141b",
    "ch": 6,
    "t0": 2068.928,
    "t_line_end": 2079.368,
    "t1": 2079.808,
    "hold": null,
    "sents": [
      [
        2068.928,
        2070.988
      ],
      [
        2071.348,
        2079.368
      ]
    ],
    "sub_ts": [
      2068.928,
      2071.348
    ]
  },
  {
    "kind": "dial",
    "tag": "APEX BANK · DIAL",
    "title": "Three Dial Markers",
    "leftLabel": "Appetite 15%",
    "leftSub": "Board target",
    "midLabel": "Tolerance ±1%",
    "midSub": "Alarm at 14%",
    "rightLabel": "Capacity 11.5%",
    "rightSub": "Regulatory floor",
    "needleDeg": 265,
    "lid": "N141l",
    "ch": 6,
    "t0": 2079.808,
    "t_line_end": 2094.708,
    "t1": 2094.708,
    "hold": null,
    "sents": [
      [
        2079.808,
        2094.708
      ]
    ],
    "sub_ts": [
      2079.808,
      2083.682,
      2087.556
    ]
  },
  {
    "kind": "cards3",
    "tag": "APEX BANK · SHOCK",
    "title": "Single-Variable Sensitivity Test",
    "cards": [
      {
        "kicker": "G-SEC BOOK",
        "big": "₹2,500 cr",
        "sub": "Government-bond portfolio",
        "tone": "gold"
      },
      {
        "kicker": "YIELD JUMP",
        "big": "+200 bps",
        "sub": "= +2% rate shock",
        "tone": "coral"
      },
      {
        "kicker": "SENSITIVITY",
        "big": "4% per 1%",
        "sub": "Bond price drop rate",
        "tone": "teal"
      }
    ],
    "lid": "N141c",
    "ch": 6,
    "t0": 2094.708,
    "t_line_end": 2112.888,
    "t1": 2113.428,
    "hold": null,
    "sents": [
      [
        2094.708,
        2096.388
      ],
      [
        2096.648,
        2112.888
      ]
    ],
    "sub_ts": [
      2094.708,
      2099.435,
      2104.162
    ]
  },
  {
    "kind": "pause",
    "tag": "STEP 1 · YOUR TURN",
    "title": "Current Ratio & Alarm",
    "question": "Find current capital ratio and lower tolerance alarm.",
    "given": [
      "Capital = ₹1,200 cr   ·   RWA = ₹8,000 cr",
      "Appetite = 15%   ·   Tolerance = ±1%"
    ],
    "long_pause": true,
    "lid": "N141d",
    "ch": 6,
    "t0": 2113.428,
    "t_line_end": 2119.298,
    "t1": 2129.658,
    "hold": [
      2119.478,
      2129.478
    ],
    "sents": [
      [
        2113.428,
        2119.298
      ]
    ],
    "sub_ts": [
      2113.428
    ]
  },
  {
    "kind": "calc_sum",
    "tag": "STEP 1 SOLUTION",
    "title": "Current Ratio & Alarm",
    "given_bar": "Cap ₹1,200 cr · RWA ₹8,000 cr · Tol ±1%",
    "steps": [
      "1,200 ÷ 8,000 × 100 = 15%",
      "Alarm = 15% − 1% = 14%"
    ],
    "calc_keys": [
      "1",
      "2",
      "0",
      "0",
      "÷",
      "8",
      "0",
      "0",
      "0",
      "×",
      "1",
      "0",
      "0",
      "="
    ],
    "lid": "N141e",
    "ch": 6,
    "t0": 2129.658,
    "t_line_end": 2141.028,
    "t1": 2141.028,
    "hold": null,
    "sents": [
      [
        2129.658,
        2136.188
      ],
      [
        2136.428,
        2141.028
      ]
    ],
    "sub_ts": [
      2129.658,
      2136.428
    ]
  },
  {
    "kind": "pause",
    "tag": "STEP 2 · YOUR TURN",
    "title": "Bond Portfolio Stress Loss",
    "question": "Find the rupee stress loss on the G-Sec book.",
    "given": [
      "G-Sec Book = ₹2,500 cr",
      "Yield Jump = +2%  ·  Drop = 4% per 1%"
    ],
    "long_pause": true,
    "lid": "N141f",
    "ch": 6,
    "t0": 2141.028,
    "t_line_end": 2147.163,
    "t1": 2157.553,
    "hold": [
      2147.358,
      2157.358
    ],
    "sents": [
      [
        2141.028,
        2147.163
      ]
    ],
    "sub_ts": [
      2141.028
    ]
  },
  {
    "kind": "calc_sum",
    "tag": "STEP 2 SOLUTION",
    "title": "₹200 Crore Stress Loss",
    "given_bar": "G-Sec ₹2,500 cr · +2% × 4% = 8% drop",
    "steps": [
      "Price Drop = 4% × 2 = 8%",
      "2,500 × 0.08 = ₹200 cr Loss"
    ],
    "calc_keys": [
      "2",
      "5",
      "0",
      "0",
      "×",
      "0",
      ".",
      "0",
      "8",
      "="
    ],
    "lid": "N141g",
    "ch": 6,
    "t0": 2157.553,
    "t_line_end": 2172.108,
    "t1": 2172.528,
    "hold": null,
    "sents": [
      [
        2157.553,
        2162.328
      ],
      [
        2162.328,
        2172.108
      ]
    ],
    "sub_ts": [
      2157.553,
      2162.328
    ]
  },
  {
    "kind": "pause",
    "tag": "STEP 3 · YOUR TURN",
    "title": "Stressed Capital & Ratio",
    "question": "Find stressed capital and stressed capital ratio.",
    "given": [
      "Capital = ₹1,200 cr   ·   Loss = ₹200 cr",
      "RWA = ₹8,000 cr (unchanged)"
    ],
    "long_pause": true,
    "lid": "N141h",
    "ch": 6,
    "t0": 2172.528,
    "t_line_end": 2180.238,
    "t1": 2190.538,
    "hold": [
      2180.388,
      2190.388
    ],
    "sents": [
      [
        2172.528,
        2180.238
      ]
    ],
    "sub_ts": [
      2172.528
    ]
  },
  {
    "kind": "calc_sum",
    "tag": "STEP 3 SOLUTION",
    "title": "12.5% Stressed Ratio",
    "given_bar": "Cap ₹1,200 cr − ₹200 cr · RWA ₹8,000 cr",
    "steps": [
      "Stressed Capital = ₹1,000 cr",
      "1,000 ÷ 8,000 × 100 = 12.5%"
    ],
    "calc_keys": [
      "1",
      "0",
      "0",
      "0",
      "÷",
      "8",
      "0",
      "0",
      "0",
      "×",
      "1",
      "0",
      "0",
      "="
    ],
    "lid": "N141i",
    "ch": 6,
    "t0": 2190.538,
    "t_line_end": 2202.888,
    "t1": 2203.248,
    "hold": null,
    "sents": [
      [
        2190.538,
        2195.688
      ],
      [
        2195.888,
        2202.888
      ]
    ],
    "sub_ts": [
      2190.538,
      2195.888
    ]
  },
  {
    "kind": "pause",
    "tag": "STEP 4 · YOUR TURN",
    "title": "Capacity or Tolerance?",
    "question": "Which line is breached, and who gets this finding?",
    "given": [
      "Stressed Ratio = 12.5%",
      "Capacity = 11.5%   ·   Tolerance Alarm = 14%"
    ],
    "long_pause": true,
    "lid": "N141j",
    "ch": 6,
    "t0": 2203.248,
    "t_line_end": 2211.063,
    "t1": 2217.413,
    "hold": [
      2211.238,
      2217.238
    ],
    "sents": [
      [
        2203.248,
        2211.063
      ]
    ],
    "sub_ts": [
      2203.248
    ]
  },
  {
    "kind": "dial",
    "tag": "STEP 4 SOLUTION",
    "title": "Tolerance Breached · Capacity Safe",
    "leftLabel": "12.5% < 14%",
    "leftSub": "Tolerance breached",
    "midLabel": "Action: Board + ALCO",
    "midSub": "Immediate Board action plan",
    "rightLabel": "12.5% > 11.5%",
    "rightSub": "Above capacity",
    "needleDeg": 302,
    "lid": "N141k",
    "ch": 6,
    "t0": 2217.413,
    "t_line_end": 2232.568,
    "t1": 2232.948,
    "hold": null,
    "sents": [
      [
        2217.413,
        2225.548
      ],
      [
        2225.828,
        2232.568
      ]
    ],
    "sub_ts": [
      2217.413,
      2221.353,
      2225.294
    ]
  },
  {
    "lid": "N147a",
    "ch": 6,
    "t0": 2232.948,
    "t_line_end": 2255.398,
    "t1": 2261.918,
    "hold": [
      2255.658,
      2261.658
    ],
    "sents": [
      [
        2232.948,
        2236.248
      ],
      [
        2236.688,
        2238.488
      ],
      [
        2238.688,
        2244.208
      ],
      [
        2244.468,
        2248.328
      ],
      [
        2248.528,
        2253.068
      ],
      [
        2253.388,
        2255.398
      ]
    ],
    "sub_ts": [
      2232.948,
      2237.326,
      2241.704,
      2246.081
    ],
    "kind": "pause_statements",
    "timerTopRight": true,
    "tag": "EXAM Q1 / 6 · STATEMENTS",
    "title": "Which Statements Are Correct?",
    "statements": [
      "1. Forward-looking plausible shocks",
      "2. Regulatory formality only",
      "3. Sensitivity = many variables"
    ],
    "options": [
      "1 Only",
      "1 & 2",
      "1 & 3",
      "All"
    ]
  },
  {
    "kind": "cards1",
    "tag": "Q1 ANSWER",
    "title": "Statement 1 Only",
    "card": {
      "kicker": "CORRECT: 1 ONLY",
      "big": "Forward & Action-Driven",
      "sub": "Sensitivity = 1 var (Scenario = many)",
      "tone": "teal"
    },
    "lid": "N147b",
    "ch": 6,
    "t0": 2261.918,
    "t_line_end": 2272.428,
    "t1": 2272.868,
    "hold": null,
    "sents": [
      [
        2261.918,
        2262.828
      ],
      [
        2263.208,
        2272.428
      ]
    ],
    "sub_ts": [
      2261.918,
      2263.208
    ]
  },
  {
    "kind": "pause",
    "tag": "EXAM Q2 / 6 · EXCEPT",
    "title": "COSO 2004 Objectives",
    "question": "All are COSO 2004 objectives EXCEPT:",
    "options": [
      "Strategic",
      "Operations",
      "Monitoring",
      "Compliance"
    ],
    "long_pause": true,
    "lid": "N147c",
    "ch": 6,
    "t0": 2272.868,
    "t_line_end": 2285.288,
    "t1": 2291.048,
    "hold": [
      2285.668,
      2290.668
    ],
    "sents": [
      [
        2272.868,
        2274.768
      ],
      [
        2275.048,
        2283.508
      ],
      [
        2283.708,
        2285.288
      ]
    ],
    "sub_ts": [
      2272.868,
      2274.806,
      2276.743,
      2278.681,
      2280.618
    ]
  },
  {
    "kind": "cards1",
    "tag": "Q2 ANSWER",
    "title": "Monitoring Is a Component",
    "card": {
      "kicker": "ODD ONE OUT",
      "big": "Monitoring",
      "sub": "4th objective is Reporting",
      "tone": "teal"
    },
    "lid": "N147d",
    "ch": 6,
    "t0": 2291.048,
    "t_line_end": 2295.988,
    "t1": 2296.468,
    "hold": null,
    "sents": [
      [
        2291.048,
        2291.648
      ],
      [
        2291.668,
        2293.728
      ],
      [
        2294.048,
        2295.988
      ]
    ],
    "sub_ts": [
      2291.048,
      2291.668,
      2294.048
    ]
  },
  {
    "kind": "pause",
    "tag": "EXAM Q3 / 6 · TREASURY CASE",
    "title": "Same Desk Deals, Values & Settles",
    "question": "Which control is broken, and which office tracks risk?",
    "options": [
      "Name the broken split",
      "Name the independent office"
    ],
    "long_pause": true,
    "lid": "N147e",
    "ch": 6,
    "t0": 2296.468,
    "t_line_end": 2310.543,
    "t1": 2316.913,
    "hold": [
      2310.728,
      2316.728
    ],
    "sents": [
      [
        2296.468,
        2298.588
      ],
      [
        2299.108,
        2305.748
      ],
      [
        2306.048,
        2310.543
      ]
    ],
    "sub_ts": [
      2296.468,
      2299.108,
      2306.048
    ]
  },
  {
    "kind": "treasury3",
    "tag": "Q3 ANSWER",
    "title": "Front / Middle / Back Split Broken",
    "lid": "N147f",
    "ch": 6,
    "t0": 2316.913,
    "t_line_end": 2325.988,
    "t1": 2326.548,
    "hold": null,
    "sents": [
      [
        2316.913,
        2319.928
      ],
      [
        2320.188,
        2325.988
      ]
    ],
    "sub_ts": [
      2316.913,
      2319.273,
      2321.632
    ]
  },
  {
    "lid": "N147g",
    "ch": 6,
    "t0": 2326.548,
    "t_line_end": 2348.993,
    "t1": 2355.363,
    "hold": [
      2349.178,
      2355.178
    ],
    "sents": [
      [
        2326.548,
        2328.308
      ],
      [
        2328.548,
        2333.468
      ],
      [
        2333.868,
        2338.508
      ],
      [
        2338.928,
        2346.828
      ],
      [
        2347.168,
        2348.993
      ]
    ],
    "sub_ts": [
      2326.548,
      2330.925,
      2335.302,
      2339.678
    ],
    "kind": "pause_statements",
    "timerTopRight": true,
    "tag": "EXAM Q4 / 6 · STATEMENTS",
    "title": "Which Statements Are Correct?",
    "statements": [
      "1. Board approves risk policy",
      "2. RMCB: majority executives",
      "3. CRO exit → Board & RBI"
    ],
    "options": [
      "1 Only",
      "1 & 3",
      "2 & 3",
      "All"
    ]
  },
  {
    "kind": "cards1",
    "tag": "Q4 ANSWER",
    "title": "Statements 1 and 3 Only",
    "card": {
      "kicker": "CORRECT: 1 & 3",
      "big": "RMCB = Majority NED",
      "sub": "Statement 2 is false",
      "tone": "teal"
    },
    "lid": "N147h",
    "ch": 6,
    "t0": 2355.363,
    "t_line_end": 2363.248,
    "t1": 2363.968,
    "hold": null,
    "sents": [
      [
        2355.363,
        2357.108
      ],
      [
        2357.448,
        2363.248
      ]
    ],
    "sub_ts": [
      2355.363,
      2357.448
    ]
  },
  {
    "kind": "pause",
    "tag": "EXAM Q5 / 6 · BRANCH CASE",
    "title": "Counterfeit Note Provisions",
    "question": "Bank pays small frequent losses from provisions, no cover:",
    "options": [
      "Name the response",
      "Name its other term"
    ],
    "long_pause": true,
    "lid": "N147i",
    "ch": 6,
    "t0": 2363.968,
    "t_line_end": 2376.608,
    "t1": 2382.188,
    "hold": [
      2376.898,
      2381.898
    ],
    "sents": [
      [
        2363.968,
        2365.468
      ],
      [
        2365.748,
        2374.128
      ],
      [
        2374.428,
        2376.608
      ]
    ],
    "sub_ts": [
      2363.968,
      2365.748,
      2374.428
    ]
  },
  {
    "kind": "cards1",
    "tag": "Q5 ANSWER",
    "title": "Accept / Risk Retention",
    "card": {
      "kicker": "CORRECT",
      "big": "Accept = Risk Retention",
      "sub": "Self-bearing expected losses via provisions",
      "tone": "teal"
    },
    "lid": "N147j",
    "ch": 6,
    "t0": 2382.188,
    "t_line_end": 2390.548,
    "t1": 2391.168,
    "hold": null,
    "sents": [
      [
        2382.188,
        2384.488
      ],
      [
        2384.868,
        2390.548
      ]
    ],
    "sub_ts": [
      2382.188,
      2384.868
    ]
  },
  {
    "lid": "N147k",
    "ch": 6,
    "t0": 2391.168,
    "t_line_end": 2401.168,
    "t1": 2406.688,
    "hold": [
      2401.428,
      2406.428
    ],
    "sents": [
      [
        2391.168,
        2392.788
      ],
      [
        2393.128,
        2395.368
      ],
      [
        2395.528,
        2401.168
      ]
    ],
    "sub_ts": [
      2391.168,
      2395.068
    ],
    "kind": "pause_statements",
    "tag": "EXAM Q6 / 6 · NO OPTIONS",
    "title": "Two Quick Recall Terms",
    "statements": [
      "1. Give the full form of PCA",
      "2. Early-warning audit soon after deals"
    ]
  },
  {
    "kind": "pair",
    "tag": "Q6 ANSWER",
    "title": "PCA & Concurrent Audit",
    "left": {
      "kicker": "PCA",
      "big": "Prompt Corrective Action",
      "sub": "RBI early intervention",
      "tone": "gold"
    },
    "right": {
      "kicker": "3RD LINE AUDIT",
      "big": "Concurrent Audit",
      "sub": "Early warning soon after deals",
      "tone": "teal"
    },
    "lid": "N147l",
    "ch": 6,
    "t0": 2406.688,
    "t_line_end": 2411.288,
    "t1": 2411.588,
    "hold": null,
    "sents": [
      [
        2406.688,
        2407.848
      ],
      [
        2408.088,
        2411.288
      ]
    ],
    "sub_ts": [
      2406.688,
      2408.088
    ]
  }
];
})(window);
