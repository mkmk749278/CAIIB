window.B14b_CHAPTERS = window.B14b_CHAPTERS || {};
window.B14b_CHAPTERS[4] = [
  {
    "t0": 700.01,
    "kind": "cards",
    "heading": "Coastal Bank Case · Step-by-Step",
    "cards": [
      {
        "t": 700.01,
        "label": "Step 1",
        "big": "Compute ASF",
        "sub": "Liabilities & Capital",
        "tone": "gold"
      },
      {
        "t": 705.2,
        "label": "Step 2",
        "big": "Compute RSF",
        "sub": "Assets & OBS LCs",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 710.53,
    "kind": "list",
    "heading": "Coastal Bank · Liabilities",
    "items": [
      {
        "t": 710.53,
        "text": "₹450 cr Reg. Capital (> 1 yr) → 100%",
        "tone": "gold"
      },
      {
        "t": 715.5,
        "text": "₹1,200 cr Less-stable retail → 90%",
        "tone": "teal"
      },
      {
        "t": 720.8,
        "text": "₹300 cr 9-mo SIDBI refinance → 50%",
        "tone": "gold"
      },
      {
        "t": 725.5,
        "text": "₹250 cr 3-mo inter-bank → 0%",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 730.96,
    "kind": "question",
    "heading": "Coastal Bank · Step 1",
    "question": "What is Coastal Bank's total ASF (in ₹ crore)?",
    "hold": {
      "start": 735.315,
      "end": 751.315,
      "dur": 16.0
    },
    "subPrompt": {
      "t": 732.0,
      "text": "450 + 1,200×0.9 + 300×0.5 + 0"
    }
  },
  {
    "t0": 751.32,
    "kind": "list",
    "heading": "Coastal Bank · ASF Solution",
    "items": [
      {
        "t": 751.32,
        "text": "Capital: 450 × 100% = ₹450 cr",
        "tone": "gold"
      },
      {
        "t": 758.0,
        "text": "Less-stable retail: 1,200 × 90% = ₹1,080 cr",
        "tone": "teal"
      },
      {
        "t": 766.0,
        "text": "SIDBI 9-mo: 300 × 50% = ₹150 cr",
        "tone": "gold"
      },
      {
        "t": 773.0,
        "text": "3-mo IB: 0 → TOTAL ASF = ₹1,680 cr",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 781.1,
    "kind": "cards",
    "heading": "Coastal Bank · Assets (Chunk 1)",
    "cards": [
      {
        "t": 781.1,
        "label": "0% RSF",
        "big": "₹180 cr CRR",
        "sub": "Total CRR = ₹0 cr",
        "tone": "teal"
      },
      {
        "t": 787.5,
        "label": "5% RSF",
        "big": "₹400 cr L1",
        "sub": "Govt secs unencumb.",
        "tone": "gold"
      },
      {
        "t": 794.0,
        "label": "85% RSF",
        "big": "₹1,000 cr Corp",
        "sub": "2-yr loan, 100% RW",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 798.5,
    "kind": "question",
    "heading": "Coastal Bank · Note Chunk 1",
    "question": "Keep these 3 RSF values ready before Chunk 2.",
    "hold": {
      "start": 802.695,
      "end": 807.695,
      "dur": 5.0
    },
    "subPrompt": {
      "t": 800.0,
      "text": "0 + 20 + 850 = ₹870 cr so far"
    }
  },
  {
    "t0": 807.91,
    "kind": "cards",
    "heading": "Coastal Bank · Assets (Chunk 2)",
    "cards": [
      {
        "t": 807.91,
        "label": "100% RSF",
        "big": "₹500 cr NBFC",
        "sub": "18-month FI loan",
        "tone": "coral"
      },
      {
        "t": 813.5,
        "label": "3% RSF",
        "big": "₹300 cr LC",
        "sub": "Off-bal. trade LC",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 818.0,
    "kind": "question",
    "heading": "Coastal Bank · Step 2",
    "question": "What is Coastal Bank's total RSF (in ₹ crore)?",
    "hold": {
      "start": 822.18,
      "end": 840.18,
      "dur": 18.0
    },
    "subPrompt": {
      "t": 819.5,
      "text": "Add Chunk 1 + NBFC + Trade LC"
    }
  },
  {
    "t0": 840.18,
    "kind": "list",
    "heading": "Coastal Bank · RSF Solution",
    "items": [
      {
        "t": 840.18,
        "text": "CRR: 0 · L1: 400 × 5% = ₹20 cr",
        "tone": "teal"
      },
      {
        "t": 848.5,
        "text": "Corp loan: 1,000 × 85% = ₹850 cr",
        "tone": "gold"
      },
      {
        "t": 856.5,
        "text": "NBFC 18-mo: 500 × 100% = ₹500 cr",
        "tone": "coral"
      },
      {
        "t": 864.3,
        "text": "Trade LC: 300 × 3% = ₹9 cr → ₹1,379 cr",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 872.72,
    "kind": "question",
    "heading": "Coastal Bank · Step 3",
    "question": "Compute NSFR (1,680 ÷ 1,379 × 100) & compliance status.",
    "hold": {
      "start": 887.235,
      "end": 899.235,
      "dur": 12.0
    },
    "subPrompt": {
      "t": 883.0,
      "text": "Round to 2 decimal places"
    }
  },
  {
    "t0": 899.41,
    "kind": "cards",
    "heading": "Coastal Bank · Base Result",
    "cards": [
      {
        "t": 899.41,
        "label": "NSFR",
        "big": "121.83%",
        "sub": "1,680 ÷ 1,379 × 100",
        "tone": "teal"
      },
      {
        "t": 902.5,
        "label": "Status",
        "big": "COMPLIANT",
        "sub": "Above 100% floor",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 905.25,
    "kind": "cards",
    "heading": "Coastal Bank · Stress Twist",
    "cards": [
      {
        "t": 905.25,
        "label": "Replace",
        "big": "-₹400 cr Retail",
        "sub": "90% ASF lost",
        "tone": "coral"
      },
      {
        "t": 910.0,
        "label": "With",
        "big": "+₹400 cr 3-mo IB",
        "sub": "0% ASF gained",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 914.0,
    "kind": "question",
    "heading": "Coastal Bank · Step 4",
    "question": "What is the new NSFR & compliance status after stress?",
    "hold": {
      "start": 919.505,
      "end": 935.505,
      "dur": 16.0
    },
    "subPrompt": {
      "t": 917.0,
      "text": "Find lost ASF first"
    }
  },
  {
    "t0": 935.82,
    "kind": "list",
    "heading": "Coastal Bank · Stress Solution",
    "items": [
      {
        "t": 935.82,
        "text": "Lost ASF: 400 × 90% = -₹360 cr",
        "tone": "coral"
      },
      {
        "t": 944.0,
        "text": "New ASF: 1,680 − 360 = ₹1,320 cr",
        "tone": "gold"
      },
      {
        "t": 951.0,
        "text": "NSFR: 1,320 ÷ 1,379 = 95.72%",
        "tone": "coral"
      },
      {
        "t": 957.0,
        "text": "BREACH · Shortfall = ₹59 cr",
        "tone": "coral"
      }
    ]
  }
];
