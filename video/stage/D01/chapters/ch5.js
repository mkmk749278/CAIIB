window.D01_CHAPTERS = window.D01_CHAPTERS || {};
window.D01_CHAPTERS[5] = [
  {
    "t0": 1413.75,
    "kind": "cards",
    "heading": "Coastal Bank · Capital & Reserves",
    "cards": [
      {
        "t": 1413.75,
        "label": "Case",
        "big": "Coastal Bank",
        "sub": "All figures in ₹ crore",
        "tone": "teal"
      },
      {
        "t": 1420.6,
        "label": "Equity",
        "big": "800 · 1,800",
        "sub": "Cap · Prem+Free · Reval 400",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 1418.0,
      "text": "All figures in ₹ crore",
      "tone": "teal"
    }
  },
  {
    "t0": 1428.19,
    "kind": "cards",
    "heading": "Coastal Bank · Liab & Off-BS",
    "cards": [
      {
        "t": 1428.19,
        "label": "Liabilities",
        "big": "42k · 4k · 1k",
        "sub": "1k incl. 150 std prov",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1439.67,
    "kind": "cards",
    "heading": "Off-BS & Intangibles",
    "cards": [
      {
        "t": 1439.67,
        "label": "Off-BS",
        "big": "BG 6,500",
        "sub": "Guarantees outstanding",
        "tone": "coral"
      },
      {
        "t": 1442.65,
        "label": "Other Assets",
        "big": "Intang. 100",
        "sub": "Inside Other Assets",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1446.31,
    "kind": "question",
    "heading": "Coastal Bank · Step 1",
    "question": "What is Coastal Bank's balance-sheet total (₹ cr)?",
    "hold": {
      "start": 1449.758,
      "end": 1463.758,
      "dur": 14.0
    },
    "subPrompt": {
      "t": 1447.8,
      "text": "Watch guarantees & std prov"
    }
  },
  {
    "t0": 1464.03,
    "kind": "cards",
    "heading": "Answer Step 1 · BS Total",
    "cards": [
      {
        "t": 1464.03,
        "label": "Total",
        "big": "₹50,000 cr",
        "sub": "800+1800+400+42k+4k+1k",
        "tone": "teal"
      },
      {
        "t": 1473.0,
        "label": "Excluded",
        "big": "BG & Dup Prov",
        "sub": "6,500 below · 150 in 1k",
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 1465.4,
      "text": "800+1800+400+42k+4k+1k",
      "tone": "teal"
    }
  },
  {
    "t0": 1480.23,
    "kind": "question",
    "heading": "Coastal Bank · Step 2",
    "question": "What is Coastal Bank's net worth (₹ cr)?",
    "hold": {
      "start": 1483.018,
      "end": 1491.018,
      "dur": 8.0
    },
    "subPrompt": {
      "t": 1481.4,
      "text": "Exclude reval & intangibles"
    }
  },
  {
    "t0": 1491.25,
    "kind": "cards",
    "heading": "Answer Step 2 · Net Worth",
    "cards": [
      {
        "t": 1491.25,
        "label": "Net Worth",
        "big": "₹2,500 cr",
        "sub": "800 + 1,800 − 100",
        "tone": "teal"
      },
      {
        "t": 1496.5,
        "label": "Excluded",
        "big": "Reval ₹400 cr",
        "sub": "Stays out of net worth",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1499.89,
    "kind": "list",
    "heading": "Coastal Bank · Step 3 (Known Assets)",
    "items": [
      {
        "t": 1499.89,
        "text": "Cash & RBI 2,500 · Banks 1,500",
        "tone": "teal"
      },
      {
        "t": 1505.5,
        "text": "Investments 13,000 · Fixed 1,000",
        "tone": "gold"
      },
      {
        "t": 1510.0,
        "text": "Other Assets 2,000 (sum = 20,000)",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 1512.8,
    "kind": "question",
    "heading": "Coastal Bank · Find Advances",
    "question": "50,000 − 20,000 = Advances (Sch 9)?",
    "hold": {
      "start": 1516.938,
      "end": 1530.938,
      "dur": 14.0
    },
    "subPrompt": {
      "t": 1514.2,
      "text": "Subtract known 5 shelves"
    }
  },
  {
    "t0": 1531.25,
    "kind": "cards",
    "heading": "Answer Step 3 · Advances",
    "cards": [
      {
        "t": 1531.25,
        "label": "Sch 9 Adv.",
        "big": "₹30,000 cr",
        "sub": "50,000 − 20,000",
        "tone": "teal"
      }
    ]
  }
];
