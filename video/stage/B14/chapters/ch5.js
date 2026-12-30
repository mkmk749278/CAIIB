window.B14_CHAPTERS = window.B14_CHAPTERS || {};
window.B14_CHAPTERS[5] = [
  {
    "t0": 1293.68,
    "kind": "question",
    "heading": "Full Balance-Sheet Case · South Bank",
    "question": "Let’s work a complete LCR balance-sheet case for South Bank.",
    "question2": "Jot figures down or pause whenever you want.",
    "question2At": 1298.7,
    "options": [],
    "hold": {
      "start": 1302.13,
      "end": 1310.13,
      "dur": 8.0
    },
    "revealAt": 1310.78,
    "answer": "Step 1 · Level 1: Cash ₹1,000 + Ex-CRR ₹600 + Ex-SLR ₹2,400",
    "answerTone": "teal"
  },
  {
    "t0": 1318.5,
    "kind": "calcSum",
    "heading": "South Bank · Step 1 · Level 1 HQLA",
    "given": {
      "t": 1318.7,
      "text": "Cash ₹1,000 + Ex-CRR ₹600 + Ex-SLR ₹2,400"
    },
    "steps": [
      {
        "t": 1323.5,
        "text": "Drop Mandatory CRR ₹2,500 cr",
        "tone": "coral"
      },
      {
        "t": 1328.2,
        "text": "Level 1 HQLA = ₹4,000 crore",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1336.88,
    "kind": "question",
    "heading": "South Bank · Step 1B · Add Level 2 HQLA",
    "question": "Level 1 = ₹4,000 cr · L2A (AA−) = ₹2,000 cr · L2B (A+) = ₹600 cr.",
    "question2": "Apply 15% & 50% haircuts, check both caps, find total HQLA.",
    "question2At": 1348.2,
    "options": [],
    "hold": {
      "start": 1355.2,
      "end": 1369.2,
      "dur": 14.0
    },
    "revealAt": 1369.5,
    "answer": "Total Eligible HQLA = ₹6,000 crore",
    "answer2": "L2A: 2,000 × 0.85 = ₹1,700 crore",
    "answer2At": 1372.0,
    "answer3": "L2B: 600 × 0.50 = ₹300 crore",
    "answer3At": 1381.0,
    "answer4": "Total L2 = ₹2,000 cr (≤ 2/3 L1) · L2B = 5% (≤ 15%)",
    "answer4At": 1389.3,
    "answerTone": "teal"
  },
  {
    "t0": 1402.76,
    "kind": "question",
    "heading": "South Bank · Step 2A · Retail Outflows",
    "question": "Step 2: 30-day gross outflows (1 Apr 2026 rules).",
    "question2": "Retail: ₹40k cr IMB stable (7.5%) + ₹40k cr IMB less stable (12.5%).",
    "question2At": 1408.3,
    "options": [],
    "hold": {
      "start": 1420.04,
      "end": 1428.04,
      "dur": 8.0
    },
    "revealAt": 1428.62,
    "answer": "Next: add wholesale outflows",
    "answerTone": "gold"
  },
  {
    "t0": 1428.32,
    "kind": "question",
    "heading": "South Bank · Step 2B · Total Gross Outflows",
    "question": "Wholesale: ₹10k cr non-fin trusts (40%) + ₹13k cr maturing (100%).",
    "question2": "What are total gross cash outflows?",
    "question2At": 1441.1,
    "options": [],
    "hold": {
      "start": 1442.92,
      "end": 1460.92,
      "dur": 18.0
    },
    "revealAt": 1461.52,
    "answer": "₹25,000 crore gross outflows",
    "answer2": "₹3,000 + ₹5,000 + ₹4,000 + ₹13,000 = ₹25,000 cr",
    "answer2At": 1464.0,
    "answerTone": "gold"
  },
  {
    "t0": 1470.5,
    "kind": "calcSum",
    "heading": "South Bank · Gross Outflows Total",
    "steps": [
      {
        "t": 1470.7,
        "text": "₹3,000 + ₹5,000 + ₹4,000 = ₹12,000 cr",
        "tone": "gold"
      },
      {
        "t": 1476.5,
        "text": "+ ₹13,000 cr wholesale = ₹25,000 cr",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1482.4,
    "kind": "calcSum",
    "heading": "South Bank · Step 2C · 75% Inflow Cap",
    "given": {
      "t": 1482.7,
      "text": "Gross = ₹25,000 cr · Expected inflows = ₹19,500 cr"
    },
    "steps": [
      {
        "t": 1492.0,
        "text": "75% cap = 25,000 × 0.75 = ₹18,750 cr",
        "tone": "gold"
      },
      {
        "t": 1502.5,
        "text": "₹19,500 cr > cap -> cap at ₹18,750 cr",
        "tone": "coral"
      },
      {
        "t": 1508.4,
        "text": "Net Outflows = 25,000 − 18,750 = ₹6,250 cr",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1517.16,
    "kind": "question",
    "heading": "South Bank · Step 3 · LCR & Shortfall",
    "question": "Eligible HQLA = ₹6,000 cr · 30-day Net Cash Outflows = ₹6,250 cr.",
    "question2": "Compute South Bank’s LCR % and rupee shortfall.",
    "question2At": 1525.0,
    "options": [],
    "hold": {
      "start": 1531.06,
      "end": 1543.06,
      "dur": 12.0
    },
    "revealAt": 1543.36,
    "answer": "LCR = 6,000 ÷ 6,250 × 100 = 96%",
    "answer2": "Shortfall = ₹250 crore (4 pp below 100% floor)",
    "answer2At": 1551.5,
    "answerTone": "coral"
  }
];
