window.ABM_A06_CHAPTERS = window.ABM_A06_CHAPTERS || {};
window.ABM_A06_CHAPTERS[2] = [
  {
    "t0": 306.14,
    "kind": "cards",
    "heading": "Trimming Extreme Quarters",
    "cards": [
      {
        "t": 306.14,
        "title": "1 Outlier",
        "body": "68 days distorts Range",
        "tone": "coral",
        "label": "1 Outlier"
      },
      {
        "t": 319.98,
        "title": "Drop 25% Each End",
        "body": "Middle 50%: Q1 to Q3",
        "tone": "teal",
        "label": "Drop 25% Each End"
      }
    ],
    "beats": [
      312.88,
      326.52
    ]
  },
  {
    "t0": 333.4,
    "kind": "trap",
    "heading": "Exam Trap · IQR vs QD",
    "myth": {
      "t": 333.4,
      "title": "Interquartile Range (IQR)",
      "body": "Q3 − Q1 (whole middle box — no ÷ 2)",
      "strikeAt": 357.72,
      "label": "Interquartile Range (IQR)"
    },
    "truth": {
      "t": 344.66,
      "title": "Quartile Deviation (QD)",
      "body": "(Q3 − Q1) ÷ 2 (semi-interquartile range)",
      "tone": "gold",
      "label": "Quartile Deviation (QD)"
    },
    "beats": [
      338.76,
      350.91,
      362.62
    ]
  },
  {
    "t0": 367.9,
    "kind": "cards",
    "heading": "Exam Check · IQR vs QD",
    "cards": [
      {
        "t": 367.9,
        "title": "IQR",
        "body": "Q3 − Q1 (no ÷ 2)",
        "tone": "teal",
        "label": "IQR"
      },
      {
        "t": 374.5,
        "title": "QD",
        "body": "(Q3 − Q1) ÷ 2",
        "tone": "gold",
        "label": "QD"
      }
    ],
    "beats": [
      372,
      375.28
    ]
  },
  {
    "t0": 381.36,
    "kind": "calcSum",
    "heading": "Worked Quartile Deviation",
    "given": {
      "t": 381.36,
      "text": "Q1 = 24 days · Q3 = 44 days"
    },
    "steps": [
      {
        "t": 392.72,
        "text": "IQR = 44 − 24 = 20 days",
        "tone": "teal"
      },
      {
        "t": 401.56,
        "text": "QD = 20 ÷ 2 = 10 days",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 390.8,
      "presses": [
        {
          "t": 392.72,
          "k": "4"
        },
        {
          "t": 393,
          "k": "4"
        },
        {
          "t": 393.28,
          "k": "−"
        },
        {
          "t": 393.56,
          "k": "2"
        },
        {
          "t": 393.84,
          "k": "4"
        },
        {
          "t": 394.12,
          "k": "÷"
        },
        {
          "t": 394.4,
          "k": "2"
        },
        {
          "t": 394.68,
          "k": "="
        }
      ]
    },
    "beats": [
      385.85,
      394.74,
      401.81,
      408.26
    ]
  },
  {
    "t0": 412.8,
    "kind": "calcSum",
    "heading": "Coefficient of Quartile Deviation",
    "given": {
      "t": 412.8,
      "text": "Coeff = (Q3 − Q1) ÷ (Q3 + Q1)"
    },
    "steps": [
      {
        "t": 425.5,
        "text": "44 + 24 = 68",
        "tone": "teal"
      },
      {
        "t": 433.5,
        "text": "20 ÷ 68 = 0.2941 (29.41%)",
        "tone": "gold"
      },
      {
        "t": 444.8,
        "text": "Check: 10 ÷ 34 = 0.2941",
        "tone": "teal"
      }
    ],
    "calc": {
      "t": 423.62,
      "presses": [
        {
          "t": 431.5,
          "k": "2"
        },
        {
          "t": 431.78,
          "k": "0"
        },
        {
          "t": 432.06,
          "k": "÷"
        },
        {
          "t": 432.34,
          "k": "6"
        },
        {
          "t": 432.62,
          "k": "8"
        },
        {
          "t": 432.9,
          "k": "="
        }
      ]
    },
    "beats": [
      418.06,
      425.8,
      433.88,
      444.87,
      453.77
    ]
  },
  {
    "t0": 457.4,
    "kind": "question",
    "heading": "Your Turn · Quartile Deviation",
    "question": "Q1 = ₹20 lakh and Q3 = ₹30 lakh. Find QD and Coefficient of QD.",
    "hold": {
      "start": 471.23,
      "end": 481.23,
      "dur": 10
    },
    "revealAt": 481.5,
    "answer": "IQR = 30 − 20 = ₹10 L · QD = 10 ÷ 2 = ₹5 L",
    "answer2": "Coeff = 10 ÷ (30 + 20) = 10 ÷ 50 = 0.20",
    "answer2At": 491,
    "answerTone": "gold",
    "beats": [
      462.13,
      469.11,
      485.43,
      493.14,
      499.83
    ],
    "subPrompt": {
      "t": 468.5,
      "text": "Q1 = ₹20 L · Q3 = ₹30 L · Find QD & Coeff"
    },
    "answer3": "Mid-quartile check: 5 ÷ 25 = 0.20",
    "answer3At": 497.5
  },
  {
    "t0": 502.82,
    "kind": "cards",
    "heading": "QD · Strengths & Limitation",
    "cards": [
      {
        "t": 502.82,
        "title": "Outlier-Proof",
        "body": "Extremes cannot budge it",
        "tone": "teal",
        "label": "Outlier-Proof"
      },
      {
        "t": 512.5,
        "title": "Open-Ended Tables",
        "body": "Only measure that works",
        "tone": "gold",
        "label": "Open-Ended Tables"
      },
      {
        "t": 520.06,
        "title": "Limitation",
        "body": "Ignores outer 50% of data",
        "tone": "coral",
        "label": "Limitation"
      }
    ],
    "beats": [
      504.65,
      513.29,
      525.02
    ]
  }
];
