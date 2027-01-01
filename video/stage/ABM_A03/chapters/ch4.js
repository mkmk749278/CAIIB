window.ABM_A03_CHAPTERS = window.ABM_A03_CHAPTERS || {};
window.ABM_A03_CHAPTERS[4] = [
  {
    "t0": 1154.23,
    "kind": "cards",
    "heading": "Repair 2 \u00b7 Wrong Entry Correction",
    "cards": [
      {
        "t": 1154.23,
        "label": "Reported",
        "big": "\u20b942L (25 loans)",
        "sub": "\u20b935L typed as \u20b985L",
        "tone": "coral"
      },
      {
        "t": 1169.85,
        "label": "Repair",
        "big": "Total First",
        "sub": "Count \u00d7 wrong mean",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1161.16,
        "text": "Follow the board",
        "tone": "teal"
      },
      {
        "t": 1176.26,
        "text": "Next step on board",
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 1181.67,
    "kind": "calcSum",
    "heading": "Corrected Mean \u00b7 Step by Step",
    "given": {
      "t": 1181.67,
      "text": "25 loans \u00b7 Wrong mean \u20b942L \u00b7 Wrong \u20b985L \u00b7 Right \u20b935L"
    },
    "steps": [
      {
        "t": 1184.0,
        "text": "Wrong total: 25 \u00d7 42 = 1,050",
        "tone": "neutral"
      },
      {
        "t": 1192.43,
        "text": "Drop wrong: 1,050 \u2212 85 = 965",
        "tone": "coral"
      },
      {
        "t": 1200.5,
        "text": "Add right: 965 + 35 = 1,000",
        "tone": "teal"
      },
      {
        "t": 1204.5,
        "text": "Correct mean: 1,000 \u00f7 25 = \u20b940 Lakh",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1184.86,
        "text": "Multiply carefully",
        "tone": "teal"
      },
      {
        "t": 1191.06,
        "text": "Compute the total",
        "tone": "neutral"
      },
      {
        "t": 1201.28,
        "text": "Add on calculator",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1209.53,
    "kind": "calcSum",
    "heading": "Second Check \u00b7 Spread the Error",
    "given": {
      "t": 1209.53,
      "text": "\u20b985L instead of \u20b935L overstated total by +\u20b950L"
    },
    "steps": [
      {
        "t": 1216.0,
        "text": "Error per file: 50 \u00f7 25 = \u20b92 Lakh",
        "tone": "teal"
      },
      {
        "t": 1222.0,
        "text": "42 \u2212 2 = \u20b940 Lakh",
        "tone": "gold"
      },
      {
        "t": 1227.5,
        "text": "Rule: wrong total \u2212 wrong + right, then divide",
        "tone": "neutral"
      }
    ],
    "foots": [
      {
        "t": 1224.52,
        "text": "Subtract carefully",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1235.49,
    "kind": "cards",
    "heading": "Why Wrong Entries Matter on the Desk",
    "cards": [
      {
        "t": 1235.49,
        "label": "Unfixed Typo",
        "big": "+\u20b92L Higher",
        "sub": "\u20b942L instead of \u20b940L",
        "tone": "coral"
      },
      {
        "t": 1242.0,
        "label": "Credit Impact",
        "big": "Distorted Limits",
        "sub": "Skews branch risk limits",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1248.83,
    "kind": "question",
    "heading": "Your Turn \u00b7 Correct the Deposit Mean",
    "question": "20 deposit accounts average \u20b950,000.",
    "subPrompt": {
      "t": 1259.0,
      "text": "Use calculator"
    },
    "hold": {
      "start": 1263.849,
      "end": 1278.849,
      "dur": 15.0
    },
    "foots": [
      {
        "t": 1251.36,
        "text": "Check the mean",
        "tone": "teal"
      },
      {
        "t": 1261.38,
        "text": "Solve step by step",
        "tone": "neutral"
      }
    ],
    "question2At": 1255.5,
    "question2": "20 accounts average \u20b950k. \u20b972k typed as \u20b932k. Corrected mean?"
  },
  {
    "t0": 1279.04,
    "kind": "calcSum",
    "heading": "Solution \u00b7 \u20b952,000",
    "given": {
      "t": 1279.04,
      "text": "20 accounts \u00b7 Wrong \u20b950k \u00b7 Drop \u20b932k \u00b7 Add \u20b972k"
    },
    "steps": [
      {
        "t": 1279.04,
        "text": "Wrong total: 20 \u00d7 50 = 1,000",
        "tone": "neutral"
      },
      {
        "t": 1284.0,
        "text": "1,000 \u2212 32 = 968   \u2192   968 + 72 = 1,040",
        "tone": "teal"
      },
      {
        "t": 1290.5,
        "text": "1,040 \u00f7 20 = \u20b952,000",
        "tone": "gold"
      },
      {
        "t": 1295.19,
        "text": "Check: understated by \u20b940k across 20",
        "tone": "teal",
        "text2At": 1301.5,
        "text2": "40 \u00f7 20 = +2  \u2192  50 + 2 = \u20b952,000"
      }
    ],
    "foots": [
      {
        "t": 1292.0,
        "text": "Divide by total count",
        "tone": "teal"
      },
      {
        "t": 1301.49,
        "text": "Next step on board",
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 1309.45,
    "kind": "trap",
    "heading": "Watch the Signs on Wrong Entries",
    "myth": {
      "t": 1309.45,
      "label": "Trap",
      "body": "Flipping signs moves mean wrong way",
      "strikeAt": 1316.0
    },
    "truth": {
      "t": 1312.5,
      "label": "Rule",
      "body": "Minus wrong entry \u00b7 Plus right entry"
    },
    "foots": [
      {
        "t": 1318.26,
        "text": "Watch the sign",
        "tone": "teal"
      }
    ]
  }
];
