window.ABM_A21_CHAPTERS = window.ABM_A21_CHAPTERS || {};
window.ABM_A21_CHAPTERS[4] = [
  {
    "kind": "question",
    "heading": "Stationary, ARIMA & Two Terms",
    "question": "ARMA needs a steady (stationary) series",
    "question2": "Climbing series -> take differences -> ARIMA",
    "question2At": 1779.39,
    "question3": "In ARMA, which word means past values vs past errors?",
    "question3At": 1787.65,
    "hold": {
      "start": 1793.724,
      "end": 1801.72,
      "dur": 8
    },
    "revealAt": 1801.91,
    "answer": "Lags = past values",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1804.29,
        "text": "Residuals = past errors"
      }
    ],
    "t0": 1770.87,
    "t1": 1810.93
  },
  {
    "kind": "mindMap",
    "heading": "Forecasting Mind Map",
    "center": "Forecasting",
    "branches": [
      {
        "t": 1845.75,
        "label": "4 Quarterly SIs",
        "body": "400 (12 months = 1,200)",
        "tone": "gold",
        "ask": "What must 4 quarterly indices total?",
        "askAt": 1810.93
      },
      {
        "t": 1846.67,
        "label": "Season Direction",
        "body": "Divide to remove; multiply for quota",
        "tone": "teal",
        "ask": "Remove season: divide or multiply?",
        "askAt": 1813.97
      },
      {
        "t": 1850.51,
        "label": "Smooth Alpha",
        "body": "Small alpha smooths the noise",
        "tone": "coral",
        "ask": "Smooth line: small or big alpha?",
        "askAt": 1817.39
      },
      {
        "t": 1853.27,
        "label": "Big Miss Error",
        "body": "MSE (squares errors); skip shocks",
        "tone": "teal",
        "ask": "Which error punishes one big miss?",
        "askAt": 1821.59
      }
    ],
    "doneAt": 1853.27,
    "hold": {
      "start": 1825.414,
      "end": 1845.41,
      "dur": 20
    },
    "t0": 1810.93,
    "t1": 1863.31,
    "hubTitle": "Forecasting"
  },
  {
    "kind": "safeEnd",
    "title": "Homework & Next Class",
    "body": "May D = ₹ 200 crore, F = ₹ 190 crore, alpha = 0.20 -> June F?",
    "cues": [
      {
        "t": 1879.69,
        "text": "Next puzzle: housing vs small-business loan mix"
      },
      {
        "t": 1898.53,
        "text": "Take the festival out before handing round sweets"
      },
      {
        "t": 1901.53,
        "text": "Next time: two loan products on one graph"
      }
    ],
    "tone": "gold",
    "t0": 1863.31,
    "t1": 1901.534
  },
  {
    "kind": "safeEnd",
    "isBrand": true,
    "t0": 1901.534,
    "sub2At": 1903.03,
    "tone": "gold",
    "t1": 1908.29
  }
];
