window.CR_CHAPTERS = window.CR_CHAPTERS || {};
window.CR_CHAPTERS[2] = [
  {
    "t0": 188.88,
    "kind": "question",
    "heading": "10:30 · T-Bill Auction",
    "question": "3 banks win at 3 prices. Own price or same?",
    "hold": {
      "start": 198.14,
      "end": 204.14,
      "dur": 6.0
    },
    "revealAt": 204.38,
    "answer": "Own price · Multiple Price",
    "answer2At": 211.62,
    "answer2": "All Central G-Secs & T-Bills (Apr 2024)",
    "foots": [
      {
        "t": 191.95,
        "text": "3 banks · 3 winning prices",
        "tone": "teal"
      },
      {
        "t": 194.71,
        "text": "Own price or uniform?",
        "tone": "gold"
      },
      {
        "t": 205.31,
        "text": "Multiple Price auction",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 213.62,
    "kind": "calcSum",
    "heading": "91-Day T-Bill Annual Yield",
    "given": {
      "t": 213.62,
      "text": "91 days · Price ₹98.50 · Face Value ₹100"
    },
    "prompt": {
      "t": 224.5,
      "until": 262.54,
      "text": "Annual yield (%) = ?"
    },
    "hold": {
      "start": 227.54,
      "end": 262.54,
      "dur": 35.0,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 262.54,
        "text": "Gain = ₹1.50 · Divide by ₹98.50 (not 100)",
        "tone": "teal"
      },
      {
        "t": 272.18,
        "text": "1.50 ÷ 98.50 × 365 ÷ 91 = 6.11%",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 216.05,
        "text": "Buy at discount · get ₹100",
        "tone": "teal"
      },
      {
        "t": 220.34,
        "text": "91 days · Price ₹98.50",
        "tone": "gold"
      },
      {
        "t": 264.77,
        "text": "Which denominator?",
        "tone": "gold"
      },
      {
        "t": 268.49,
        "text": "Divide by ₹98.50 paid",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 278.74,
    "kind": "question",
    "heading": "CP & CD Buyback",
    "question": "Same yield formula. Buyback after how many days?",
    "hold": {
      "start": 287.49,
      "end": 292.49,
      "dur": 5.0
    },
    "revealAt": 292.68,
    "answer": "7 days (Old book: 30)",
    "foots": [
      {
        "t": 283.95,
        "text": "Buyback after how many days?",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 295.449,
    "kind": "question",
    "heading": "11:00 · CRR Requirement",
    "question": "Fortnight CRR % and daily minimum?",
    "hold": {
      "start": 305.91,
      "end": 312.91,
      "dur": 7.0
    },
    "revealAt": 313.16,
    "answer": "3% NDTL · 90% daily floor",
    "answer2At": 321.4,
    "answer2": "99% Oct–Nov · Back to 90% (1 Dec)",
    "foots": [
      {
        "t": 298.55,
        "text": "Are we safe with RBI?",
        "tone": "teal"
      },
      {
        "t": 300.59,
        "text": "Check CRR compliance",
        "tone": "gold"
      },
      {
        "t": 302.35,
        "text": "CRR rate & daily floor?",
        "tone": "gold"
      },
      {
        "t": 317.45,
        "text": "Daily minimum = 90%",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 327.64,
    "kind": "calcSum",
    "heading": "CRR Daily Shortfall Sum",
    "given": {
      "t": 327.64,
      "text": "NDTL = ₹70,000 cr · With RBI = ₹1,817 cr"
    },
    "prompt": {
      "t": 336.4,
      "until": 366.2,
      "text": "Daily CRR shortfall = ?"
    },
    "hold": {
      "start": 337.98,
      "end": 365.98,
      "dur": 28.0,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 366.2,
        "text": "3% = ₹2,100 cr → 90% daily = ₹1,890 cr",
        "tone": "teal"
      },
      {
        "t": 371.86,
        "text": "Shortfall = 1,890 − 1,817 = ₹73 cr",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 328.75,
        "text": "NDTL = ₹70,000 crore",
        "tone": "teal"
      },
      {
        "t": 331.63,
        "text": "Today's balance: ₹1,817 cr",
        "tone": "coral"
      },
      {
        "t": 368.94,
        "text": "90% of ₹2,100 = ₹1,890 cr",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 374.34,
    "kind": "calcSum",
    "heading": "CRR Penalty · 1 Day",
    "given": {
      "t": 374.34,
      "text": "Shortfall ₹73 cr · Bank Rate + 3% = 9.25%"
    },
    "prompt": {
      "t": 381.12,
      "until": 416.88,
      "text": "1-day penalty (365-day year) = ?"
    },
    "hold": {
      "start": 386.55,
      "end": 416.55,
      "dur": 30.0,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 416.88,
        "text": "₹73 cr × 9.25% ÷ 365 = ₹1.85 lakh",
        "tone": "gold"
      },
      {
        "t": 426.96,
        "text": "Day 2: Bank Rate + 5% · Never Repo",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 376.69,
        "text": "Bank Rate + 3% = 9.25%",
        "tone": "coral"
      },
      {
        "t": 383.73,
        "text": "365-day year convention",
        "tone": "teal"
      },
      {
        "t": 422.75,
        "text": "Penalty ≈ ₹1.85 lakh",
        "tone": "gold"
      },
      {
        "t": 429.55,
        "text": "Use Bank Rate, not Repo",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 433.06,
    "kind": "question",
    "heading": "Branch Cash · CRR vs SLR",
    "question": "Does cash in branches count for CRR?",
    "hold": {
      "start": 441.5,
      "end": 446.5,
      "dur": 5.0
    },
    "revealAt": 446.675,
    "answer": "No for CRR · Yes for SLR (18%)"
  }
];
