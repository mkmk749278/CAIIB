window.ABM_A20_CHAPTERS = window.ABM_A20_CHAPTERS || {};
window.ABM_A20_CHAPTERS[3] = [
  {
    "kind": "question",
    "heading": "Parabola: Finding a and c",
    "question": "sum Y = 100; sum X²Y = 214",
    "question2": "X: -2..+2 → sum X² = 10, sum X⁴ = 34",
    "question2At": 1432.01,
    "question3": "100 = 5a + 10c  and  214 = 10a + 34c",
    "question3At": 1442.57,
    "question4": "Double eq 1 and subtract from eq 2: what is left?",
    "question4At": 1449.99,
    "hold": {
      "start": 1450.94,
      "end": 1465.94,
      "dur": 15
    },
    "revealAt": 1466.27,
    "answer": "214 - 200 = 14; (34 - 20)c = 14c → 14 = 14c",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1468.13,
        "text": "c = 1"
      },
      {
        "t": 1469.79,
        "text": "5a + 10(1) = 100 → 5a = 90 → a = 18"
      },
      {
        "t": 1475.99,
        "text": "a = 18 matches middle year (X = 0)"
      }
    ],
    "t0": 1428.53,
    "t1": 1494.35
  },
  {
    "kind": "question",
    "heading": "Udaipur Case Q1: Coded X & Intercept a",
    "question": "Mahi Bank Udaipur: 5-year gold loans",
    "question2": "Y1-Y5: 80, 92, 100, 112, 126 crore",
    "question2At": 1514.0,
    "question3": "Code X (origin Y3) and find intercept a",
    "question3At": 1524.21,
    "hold": {
      "start": 1535.23,
      "end": 1550.23,
      "dur": 15
    },
    "revealAt": 1550.47,
    "answer": "5 odd yrs → X: -2, -1, 0, +1, +2 (sum = 0)",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1558.75,
        "text": "sum Y = 80+92+100+112+126 = 510"
      },
      {
        "t": 1568.67,
        "text": "a = 510 / 5 = 102 crore"
      }
    ],
    "t0": 1494.35,
    "t1": 1574.15
  },
  {
    "kind": "question",
    "heading": "Udaipur Case Q2: Slope b & Trend Line",
    "question": "Y: 80, 92, 100, 112, 126 | X: -2,-1,0,+1,+2",
    "question2": "Find sum XY, sum X², and annual slope b",
    "question2At": 1578.99,
    "hold": {
      "start": 1582.56,
      "end": 1607.56,
      "dur": 25
    },
    "revealAt": 1609.75,
    "answer": "XY: -160, -92, 0, +112, +252",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1627.0,
        "text": "Positives 364, negatives 252"
      },
      {
        "t": 1633.0,
        "text": "sum XY = 364 - 252 = 112"
      },
      {
        "t": 1634.33,
        "text": "sum X² = 10"
      },
      {
        "t": 1636.45,
        "text": "b = 112 / 10 = 11.20 → Yc = 102 + 11.20X"
      }
    ],
    "t0": 1574.15,
    "t1": 1648.85
  },
  {
    "kind": "question",
    "heading": "Udaipur Case Q3: Forecast Year 7",
    "question": "Trend line: Yc = 102 + 11.20X (origin Y3)",
    "question2": "Forecast the gold-loan book for Year 7",
    "question2At": 1649.75,
    "hold": {
      "start": 1655.12,
      "end": 1667.12,
      "dur": 12
    },
    "revealAt": 1667.33,
    "answer": "Year 7 is 4 years past Year 3 → X = +4",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1672.33,
        "text": "11.20 × 4 = 44.80"
      },
      {
        "t": 1678.83,
        "text": "44.80 + 102 = 146.80 crore"
      }
    ],
    "t0": 1648.85,
    "t1": 1682.23
  },
  {
    "kind": "question",
    "heading": "Udaipur Case Q4: 3-Yr MA & Trap Check",
    "question": "Y2-Y4: 92, 100, 112 crore",
    "question2": "Claim: MA eliminates secular trend + noise",
    "question2At": 1690.29,
    "question3": "Compute Y3 3-year MA; is the claim right?",
    "question3At": 1694.03,
    "hold": {
      "start": 1699.21,
      "end": 1714.21,
      "dur": 15
    },
    "revealAt": 1714.45,
    "answer": "Y3 MA = 304 / 3 = 101.33 crore",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1729.73,
        "text": "Claim is WRONG: MA smooths S, C and I"
      },
      {
        "t": 1737.67,
        "text": "MA reveals secular trend, never removes it"
      }
    ],
    "t0": 1682.23,
    "t1": 1748.61
  },
  {
    "kind": "question",
    "heading": "Udaipur Case Q5: % of Trend & Component",
    "question": "Year 5: actual Y = 126, trend Yc = 124.40 crore",
    "question2": "1. Find % of Trend for Year 5",
    "question2At": 1762.67,
    "question3": "2. Wedding demand every autumn: which force?",
    "question3At": 1766.95,
    "hold": {
      "start": 1773.78,
      "end": 1788.78,
      "dur": 15
    },
    "revealAt": 1789.03,
    "answer": "% of Trend = (126 / 124.40) × 100 = 101.29%",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1804.21,
        "text": "Actual gold loans ~1.3% above trend"
      },
      {
        "t": 1807.05,
        "text": "Autumn wedding demand = Seasonal Variation"
      }
    ],
    "t0": 1748.61,
    "t1": 1817.41
  },
  {
    "kind": "mindMap",
    "heading": "Four Memory Hooks of Time Series",
    "center": "Time Series",
    "branches": [
      {
        "t": 1845.15,
        "label": "S vs C Clock",
        "body": "Inside 1 yr = S; past 1 yr = C",
        "tone": "gold",
        "ask": "Seasonal vs cyclical?",
        "askAt": 1817.41
      },
      {
        "t": 1849.91,
        "label": "Odd SA & Even MA",
        "body": "Odd SA drop mid; even MA centre in 2",
        "tone": "teal",
        "ask": "Odd SA and even MA?",
        "askAt": 1817.41
      },
      {
        "t": 1855.35,
        "label": "LS Shortcut",
        "body": "Only when sum X = 0",
        "tone": "coral",
        "ask": "When do shortcuts work?",
        "askAt": 1817.41
      },
      {
        "t": 1859.53,
        "label": "Even-Year X",
        "body": "Step by 2s: -3, -1, +1, +3",
        "tone": "teal",
        "ask": "Even-year X steps?",
        "askAt": 1817.41
      }
    ],
    "doneAt": 1859.53,
    "hold": {
      "start": 1830.81,
      "end": 1842.81,
      "dur": 12
    },
    "t0": 1817.41,
    "t1": 1866.33,
    "hubTitle": "Time Series"
  },
  {
    "kind": "safeEnd",
    "title": "Homework & Next Class",
    "body": "Four forces separated: T, S, C and I",
    "cues": [
      {
        "t": 1888.29,
        "text": "Homework: 6 even yrs → X codes with sum X = 0?"
      },
      {
        "t": 1898.53,
        "text": "Next class: seasonal indices & deseasonalising"
      },
      {
        "t": 1910.15,
        "text": "Trend, season, cycle, and accident"
      }
    ],
    "tone": "gold",
    "t0": 1866.33,
    "t1": 1913.29
  },
  {
    "kind": "safeEnd",
    "isBrand": true,
    "t0": 1913.29,
    "sub2At": 1914.79,
    "tone": "gold",
    "t1": 1918.12
  }
];
