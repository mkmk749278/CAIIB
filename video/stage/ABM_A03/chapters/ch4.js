window.ABM_A03_CHAPTERS = window.ABM_A03_CHAPTERS || {};
window.ABM_A03_CHAPTERS[4] = [
  {
    "t0": 1154.23,
    "kind": "cards",
    "heading": "Repair 2 · Wrong Entry Correction",
    "cards": [
      {
        "t": 1154.23,
        "label": "Reported",
        "big": "₹42L (25 loans)",
        "sub": "₹35L typed as ₹85L",
        "tone": "coral"
      },
      {
        "t": 1169.85,
        "label": "Repair",
        "big": "Total First",
        "sub": "Count × wrong mean",
        "tone": "gold",
        "highlight": true
      }
    ],
    "foots": [
      {
        "t": 1161.16,
        "text": "Slip: ₹35L loan keyed as ₹85L",
        "tone": "teal"
      },
      {
        "t": 1176.26,
        "text": "Wrong total = count × wrong mean",
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 1181.67,
    "kind": "calcSum",
    "heading": "Corrected Mean · Step by Step",
    "given": {
      "t": 1181.67,
      "text": "25 loans · Wrong mean ₹42L · Wrong ₹85L · Right ₹35L"
    },
    "steps": [
      {
        "t": 1184.0,
        "text": "Wrong total: 25 × 42 = 1,050",
        "tone": "neutral"
      },
      {
        "t": 1192.43,
        "text": "Drop wrong: 1,050 − 85 = 965",
        "tone": "coral"
      },
      {
        "t": 1200.5,
        "text": "Add right: 965 + 35 = 1,000",
        "tone": "teal"
      },
      {
        "t": 1204.5,
        "text": "Correct mean: 1,000 ÷ 25 = ₹40 Lakh",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1184.86,
        "text": "Wrong total: 25 × 42 = ₹1,050 lakh",
        "tone": "teal"
      },
      {
        "t": 1191.06,
        "text": "1,050 − 85 = 965 (wrong entry out)",
        "tone": "neutral"
      },
      {
        "t": 1201.28,
        "text": "965 + 35 = 1,000  →  1,000 ÷ 25 = ₹40L",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1209.53,
    "kind": "calcSum",
    "heading": "Second Check · Spread the Error",
    "given": {
      "t": 1209.53,
      "text": "₹85L instead of ₹35L overstated total by +₹50L"
    },
    "steps": [
      {
        "t": 1216.0,
        "text": "Error per file: 50 ÷ 25 = ₹2 Lakh",
        "tone": "teal"
      },
      {
        "t": 1222.0,
        "text": "42 − 2 = ₹40 Lakh",
        "tone": "gold"
      },
      {
        "t": 1227.5,
        "text": "Rule: wrong total − wrong + right, then divide",
        "tone": "neutral"
      }
    ],
    "foots": [
      {
        "t": 1224.52,
        "text": "−50 ÷ 25 = −2  →  42 − 2 = ₹40 lakh",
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
        "big": "+₹2L Higher",
        "sub": "₹42L instead of ₹40L",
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
    "heading": "Your Turn · Correct the Deposit Mean",
    "question": "20 deposit accounts average ₹50,000.",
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
        "text": "20 accounts · Wrong mean = ₹50,000",
        "tone": "teal"
      },
      {
        "t": 1261.38,
        "text": "₹72k keyed as ₹32k · Find true mean",
        "tone": "neutral"
      }
    ],
    "question2At": 1255.5,
    "question2": "20 accounts average ₹50k. ₹72k typed as ₹32k. Corrected mean?"
  },
  {
    "t0": 1279.04,
    "kind": "calcSum",
    "heading": "Solution · ₹52,000",
    "given": {
      "t": 1279.04,
      "text": "20 accounts · Wrong ₹50k · Drop ₹32k · Add ₹72k"
    },
    "steps": [
      {
        "t": 1279.04,
        "text": "Wrong total: 20 × 50 = 1,000",
        "tone": "neutral"
      },
      {
        "t": 1284.0,
        "text": "1,000 − 32 = 968   →   968 + 72 = 1,040",
        "tone": "teal"
      },
      {
        "t": 1290.5,
        "text": "1,040 ÷ 20 = ₹52,000",
        "tone": "gold"
      },
      {
        "t": 1295.19,
        "text": "Check: understated by ₹40k across 20",
        "tone": "teal",
        "text2At": 1301.5,
        "text2": "40 ÷ 20 = +2  →  50 + 2 = ₹52,000"
      }
    ],
    "foots": [
      {
        "t": 1292.0,
        "text": "1,040 ÷ 20 = ₹52,000 corrected mean",
        "tone": "teal"
      },
      {
        "t": 1301.49,
        "text": "+40 ÷ 20 = +2  →  50 + 2 = ₹52k",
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
      "body": "Minus wrong entry · Plus right entry"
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
