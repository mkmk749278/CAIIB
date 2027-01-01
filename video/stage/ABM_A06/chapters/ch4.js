window.ABM_A06_CHAPTERS = window.ABM_A06_CHAPTERS || {};
window.ABM_A06_CHAPTERS[4] = [
  {
    "t0": 886.417,
    "kind": "cards",
    "heading": "Branch Case · Two Lending Desks",
    "cards": [
      {
        "t": 897.5,
        "title": "Retail Desk",
        "body": "5–45 days turnaround",
        "tone": "teal",
        "label": "Retail Desk"
      },
      {
        "t": 904.5,
        "title": "Retail Quartiles",
        "body": "Q1 = 10 · Q3 = 18",
        "tone": "neutral",
        "label": "Retail Quartiles"
      },
      {
        "t": 914.077,
        "title": "MSME Desk",
        "body": "8–32d · Q1=12, Q3=26",
        "tone": "gold",
        "label": "MSME Desk"
      }
    ],
    "beats": [
      893.737,
      904.5,
      911.347
    ]
  },
  {
    "t0": 921.877,
    "kind": "question",
    "heading": "Case · Q1 of 5 (Range)",
    "question": "Retail: 5–45d. MSME: 8–32d. Find both ranges; which looks wider?",
    "hold": {
      "start": 931.527,
      "end": 941.527,
      "dur": 10
    },
    "revealAt": 941.957,
    "answer": "Retail 40d vs MSME 24d → Retail looks wider",
    "answerTone": "gold",
    "beats": [
      926.487,
      948.117,
      958.547
    ],
    "answer2": "Tip: Always subtract Smallest from Largest",
    "answer2At": 952
  },
  {
    "t0": 962.137,
    "kind": "question",
    "heading": "Case · Q2 of 5 (Retail QD)",
    "question": "Retail desk: Q1 = 10 days, Q3 = 18 days. Find Quartile Deviation.",
    "hold": {
      "start": 974.627,
      "end": 981.627,
      "dur": 7
    },
    "revealAt": 982.077,
    "answer": "(18 − 10) ÷ 2 = 4 days (8 is IQR)",
    "answerTone": "gold",
    "beats": [
      968.157,
      984.907,
      991.787
    ]
  },
  {
    "t0": 995.577,
    "kind": "question",
    "heading": "Case · Q3 of 5 (Coeff of QD)",
    "question": "Retail (10, 18) vs MSME (12, 26). Compare Coeff of QD: which is steadier?",
    "hold": {
      "start": 1014.497,
      "end": 1039.497,
      "dur": 25
    },
    "revealAt": 1039.797,
    "answer": "Retail 0.2857 < MSME 0.3684 → Retail steadier",
    "answer2": "8 ÷ 28 = 0.2857 vs 14 ÷ 38 = 0.3684",
    "answer2At": 1046.817,
    "answerTone": "gold",
    "beats": [
      1004.887,
      1042.227,
      1048.017,
      1055.767,
      1064.007
    ],
    "subPrompt": {
      "t": 1007,
      "text": "Retail: Q1=10, Q3=18 · MSME: Q1=12, Q3=26"
    },
    "answer3": "0.2857 < 0.3684 → Retail is steadier",
    "answer3At": 1056.5
  },
  {
    "t0": 1067.437,
    "kind": "question",
    "heading": "Case · Q4 of 5 (MD from Median)",
    "question": "Processing hours: 4, 6, 8, 14 (Median = 7). Find MD from Median.",
    "hold": {
      "start": 1080.997,
      "end": 1095.997,
      "dur": 15
    },
    "revealAt": 1096.257,
    "answer": "Gaps 3 + 1 + 1 + 7 = 12 → 12 ÷ 4 = 3 hours",
    "answerTone": "gold",
    "beats": [
      1072.397,
      1079.207,
      1098.537,
      1105.287,
      1117.107
    ],
    "answer2": "Divide by n = 4 (median 7 is for Coeff)",
    "answer2At": 1107,
    "answer3": "Drop minus signs (else total drops to 4)",
    "answer3At": 1116.5
  },
  {
    "t0": 1124.737,
    "kind": "question",
    "heading": "Case · Q5 of 5 (Rupees vs Days)",
    "question": "Compare ₹ lakh spread vs turnaround days: Absolute or Relative?",
    "hold": {
      "start": 1138.177,
      "end": 1143.177,
      "dur": 5
    },
    "revealAt": 1143.377,
    "answer": "Relative measure (unit-free ratio)",
    "answerTone": "gold",
    "beats": [
      1129.217,
      1136.077,
      1147.907,
      1156.247
    ],
    "answer2": "Absolute stays locked in ₹ or days",
    "answer2At": 1152.5
  }
];
