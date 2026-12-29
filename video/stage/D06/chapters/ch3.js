window.D06_CHAPTERS = window.D06_CHAPTERS || {};
window.D06_CHAPTERS[3] = [
  {
    "t0": 373.46,
    "kind": "question",
    "heading": "Direction Check · Positive Gap",
    "question": "Gap = +1.85 yrs. Rates rise: net worth rises or falls?",
    "questionAt": 380.88,
    "revealAt": 387.6,
    "answer": "It falls",
    "answer2": "Long assets lose more than short liabilities",
    "answer2At": 388.92,
    "hold": {
      "start": 384.17,
      "end": 387.17,
      "dur": 3.0
    }
  },
  {
    "t0": 396.2,
    "kind": "calcSum",
    "heading": "Route 1 · Direct Equity Hit (+200 bps)",
    "given": {
      "t": 396.8,
      "text": "ΔEquity = −DG × RSA × Δr",
      "text2": "Equity = Net Worth · 200 bps = 2%",
      "text2At": 404.86,
      "text3": "Shock: +200 bps = +2%",
      "text3At": 407.52
    },
    "steps": [
      {
        "t": 413.64,
        "text": "Standard shock: +200 bps (+2%)",
        "text2": "1.85 × ₹10,000 × 2% = ₹370 cr",
        "text2At": 417.062,
        "text3": "With minus sign → −₹370 cr",
        "text3At": 422.7,
        "tone": "teal"
      },
      {
        "t": 430.1,
        "text": "₹370 / ₹1,000 = −37% of net worth",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 431.66,
    "kind": "calcSum",
    "heading": "Route 2 · Modified Duration of Equity (MDOE)",
    "given": {
      "t": 436.52,
      "text": "MDOE = DG × Leverage (RSA / Equity)"
    },
    "steps": [
      {
        "t": 446.98,
        "text": "Lev = 10,000/1,000 = 10 → MDOE = 18.5",
        "tone": "teal"
      },
      {
        "t": 453.04,
        "text": "−18.5 × 2% = −37% (same −₹370 cr)",
        "tone": "gold"
      },
      {
        "t": 456.18,
        "text": "% ΔEquity = −MDOE × Δr",
        "text2": "₹ hit = % × Net Worth",
        "text2At": 460.52,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 463.74,
    "kind": "calcSum",
    "heading": "MDE Example & Two Exam Slips",
    "given": {
      "t": 465.22,
      "text": "MDE = Modified Duration of Equity",
      "text2": "With TA: Leverage = TA / Equity",
      "text2At": 469.66,
      "text3": "MDE = 9.45 · Shock = +150 bps (+1.5%)",
      "text3At": 476.74
    },
    "steps": [
      {
        "t": 484.24,
        "text": "9.45 × 1.5% = 14.175% → −14.18%",
        "tone": "gold"
      },
      {
        "t": 495.12,
        "text": "Slip 1: 150 bps = 1.5%, never 15%",
        "text2": "Slip 2: +Gap & rate fall → NW rises!",
        "text2At": 496.78,
        "tone": "coral"
      },
      {
        "t": 507.42,
        "text": "Full chain: DG → Lev → MDE → ₹ hit",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 508.78,
    "kind": "question",
    "heading": "Economic Value vs P&L",
    "question": "Does the −₹370 cr fall hit this year's P&L?",
    "questionAt": 512.06,
    "revealAt": 516.74,
    "answer": "No",
    "answer2": "Banking book held at cost (not MTM)",
    "answer2At": 519.0,
    "answer3": "Economic value drop, not accounting loss",
    "answer3At": 525.4,
    "hold": {
      "start": 513.53,
      "end": 516.53,
      "dur": 3.0
    }
  },
  {
    "t0": 527.94,
    "kind": "list",
    "heading": "Outlier Line, Proxies & Limits of DGA",
    "items": [
      {
        "t": 535.1,
        "text": "Outlier: > 20% NW drop at ±200 bps",
        "tone": "coral"
      },
      {
        "t": 538.22,
        "text": "Book values allowed (market better)",
        "text2": "Missing duration → bucket midpoint",
        "text2At": 545.14,
        "tone": "teal"
      },
      {
        "t": 550.68,
        "text": "Straight-line: small parallel moves",
        "text2": "Misses big shocks, twists, prepays",
        "text2At": 554.62,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 559.56,
    "kind": "question",
    "heading": "Quick Check · Rates Fall",
    "question": "Positive duration gap + rates fall → net worth?",
    "questionAt": 562.68,
    "revealAt": 568.48,
    "answer": "It rises",
    "answer2": "Assets climb more than liabilities",
    "answer2At": 569.96,
    "hold": {
      "start": 565.06,
      "end": 568.06,
      "dur": 3.0
    }
  }
];
