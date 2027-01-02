window.ABM_A18_CHAPTERS = window.ABM_A18_CHAPTERS || {};
window.ABM_A18_CHAPTERS[3] = [
  {
    "kind": "question",
    "heading": "Wainganga Bank Case — Q2: r = +1.12?",
    "question": "Kiran's sheet: Cov = 28, σx = 5, σy = 5",
    "question2": "He writes r = 28 / 25 = +1.12",
    "question2At": 1667.12,
    "question3": "What should Rohini tell him?",
    "question3At": 1673.3,
    "hold": {
      "start": 1674.658,
      "end": 1679.66,
      "dur": 5
    },
    "revealAt": 1679.66,
    "answer": "Reject immediately — mathematically impossible",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1696.12,
        "text": "r must stay within −1 to +1; check inputs"
      }
    ],
    "t0": 1655.66,
    "t1": 1718.12
  },
  {
    "kind": "question",
    "heading": "Wainganga Bank Case — Q3: Raw Totals",
    "question": "n = 5, ΣX = 15, ΣY = 50, ΣXY = 134",
    "question2": "ΣX² = 55, ΣY² = 540",
    "question2At": 1718.72,
    "question3": "Compute Pearson r from these six totals",
    "question3At": 1735.1,
    "hold": {
      "start": 1740.608,
      "end": 1755.61,
      "dur": 15
    },
    "revealAt": 1755.9,
    "answer": "Top: 5(134) − 15(50) = 670 − 750 = −80",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1772.42,
        "text": "Part 1: 5(55) − 225 = 50"
      },
      {
        "t": 1781.7,
        "text": "Part 2: 5(540) − 2500 = 200"
      },
      {
        "t": 1798.08,
        "text": "r = −80 / √10,000 = −80 / 100 = −0.80"
      }
    ],
    "t0": 1718.12,
    "t1": 1818.26
  },
  {
    "kind": "question",
    "heading": "Wainganga Bank Case — Q4: Two Bad Claims",
    "question": "Borrower visits vs overdue NPA %: r = −0.90",
    "question2": "Kiran: 90% explained & visits cause drop",
    "question2At": 1828.8,
    "question3": "What is wrong, and true explained %?",
    "question3At": 1842.64,
    "hold": {
      "start": 1846.658,
      "end": 1856.66,
      "dur": 10
    },
    "revealAt": 1857,
    "answer": "Both claims are wrong",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1858.86,
        "text": "r² = (−0.90)² = 0.81 -> 81% explained"
      },
      {
        "t": 1873.24,
        "text": "Correlation ≠ causation (3rd factor possible)"
      }
    ],
    "t0": 1818.26,
    "t1": 1902.5
  },
  {
    "kind": "question",
    "heading": "Wainganga Bank Case — Q5: Probable Error",
    "question": "n = 25 branches, Pearson r = +0.60",
    "question2": "Compute PE and check the 6 × PE rule",
    "question2At": 1911.16,
    "hold": {
      "start": 1921.538,
      "end": 1941.54,
      "dur": 20
    },
    "revealAt": 1941.9,
    "answer": "1 − r² = 1 − 0.36 = 0.64; √25 = 5",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1962.84,
        "text": "PE = (0.6745 × 0.64) / 5 = 0.0863"
      },
      {
        "t": 1967.68,
        "text": "6 × PE = 0.5180"
      },
      {
        "t": 1973.34,
        "text": "0.60 > 0.5180 -> Yes, significant"
      }
    ],
    "t0": 1902.5,
    "t1": 2006.01
  },
  {
    "kind": "mindMap",
    "heading": "ABM A18 — Four Tools for Two Columns",
    "center": "Correlation",
    "branches": [
      {
        "t": 2023.03,
        "label": "1. Scatter Plot",
        "body": "Direction, strength, curves, outliers",
        "tone": "gold",
        "ask": "First check on two columns?",
        "askAt": 2006.01
      },
      {
        "t": 2030.25,
        "label": "2. Pearson r",
        "body": "Deviations, totals, or Cov/(σx·σy); −1..+1",
        "tone": "teal"
      },
      {
        "t": 2041.47,
        "label": "3. Spearman ρ",
        "body": "Ranks + (m³−m)/12 per tied group",
        "tone": "coral"
      },
      {
        "t": 2050.39,
        "label": "4. r², SE & PE",
        "body": "r² = % explained; SE on n−2; PE 0.6745/√n",
        "tone": "teal"
      }
    ],
    "doneAt": 2050.39,
    "hold": {
      "start": 2010.853,
      "end": 2022.85,
      "dur": 12
    },
    "t0": 2006.01,
    "t1": 2066.93,
    "hubTitle": "Correlation"
  },
  {
    "kind": "safeEnd",
    "title": "Homework & Next Class",
    "body": "Homework: Pearson r = −0.70",
    "cues": [
      {
        "t": 2070.07,
        "text": "Find r² and % of Y variation unexplained"
      },
      {
        "t": 2094.57,
        "text": "Square r before you speak in per cent"
      },
      {
        "t": 2097.07,
        "text": "Next time: draw the forecast line through dots"
      }
    ],
    "tone": "gold",
    "t0": 2066.93,
    "t1": 2097.073
  },
  {
    "kind": "safeEnd",
    "isBrand": true,
    "t0": 2097.073,
    "sub2At": 2098.57,
    "tone": "gold",
    "t1": 2102.444
  }
];
