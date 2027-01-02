window.ABM_A04_CHAPTERS = window.ABM_A04_CHAPTERS || {};
window.ABM_A04_CHAPTERS[5] = [
  {
    "t0": 1526.144,
    "kind": "cards",
    "heading": "The Three-Mean Ladder · AM ≥ GM ≥ HM",
    "cards": [
      {
        "t": 1526.144,
        "title": "NRI Factors",
        "body": "AM above GM",
        "tone": "teal",
        "label": "NRI Factors"
      },
      {
        "t": 1551,
        "title": "SIP NAVs",
        "body": "AM 53.75, GM 47.29",
        "tone": "gold",
        "label": "SIP NAVs"
      },
      {
        "t": 1560,
        "title": "Harmonic Mean",
        "body": "Lowest: 42.11",
        "tone": "coral",
        "label": "Harmonic Mean"
      }
    ],
    "beats": [
      1529.714,
      1538.214,
      1545.554,
      1550.844,
      1560.834
    ],
    "subBeats": [
      {
        "t": 1534.5,
        "text": "AM on top, HM at the base"
      },
      {
        "t": 1543.5,
        "text": "True for all positive data"
      }
    ]
  },
  {
    "t0": 1568,
    "kind": "question",
    "heading": "The Three-Mean Ladder · AM ≥ GM ≥ HM",
    "question": "AM ₹53.75 > GM ₹47.29 > HM ₹42.11. When equal?",
    "subPrompt": {
      "t": 1568.264,
      "text": "When do rungs collapse?"
    },
    "hold": {
      "start": 1580.024,
      "end": 1585.024,
      "dur": 5
    },
    "revealAt": 1585.324,
    "answer": "Only when every observation is identical",
    "answer2": "Any difference: AM > GM > HM",
    "answer2At": 1601.984,
    "answerTone": "gold",
    "beats": [
      1569.554,
      1575.564,
      1587.274,
      1594.304,
      1604.344
    ],
    "subBeats": [
      {
        "t": 1571.4,
        "text": "When are all three equal?"
      },
      {
        "t": 1593.5,
        "text": "All values 50: three means agree"
      },
      {
        "t": 1602,
        "text": "As soon as two values differ"
      }
    ]
  },
  {
    "t0": 1609.984,
    "kind": "calcSum",
    "heading": "Two-Number Identity · GM² = AM × HM",
    "given": {
      "t": 1609.984,
      "text": "Two positive numbers a, b"
    },
    "steps": [
      {
        "t": 1625.504,
        "text": "(a+b)/2 × 2ab/(a+b) = ab = GM²",
        "tone": "teal"
      },
      {
        "t": 1651.7,
        "text": "GM = √(AM × HM)",
        "tone": "gold"
      },
      {
        "t": 1658.6,
        "text": "HM = GM² ÷ AM",
        "tone": "gold"
      },
      {
        "t": 1666.3,
        "text": "AM = GM² ÷ HM",
        "tone": "gold"
      }
    ],
    "beats": [
      1612.204,
      1620.014,
      1627.104,
      1630.744,
      1634.544,
      1641.994,
      1649.274,
      1654.634,
      1661.974,
      1669.754
    ],
    "subBeats": [
      {
        "t": 1618,
        "text": "Two numbers only"
      },
      {
        "t": 1629.5,
        "text": "AM = (a + b) ÷ 2"
      },
      {
        "t": 1633.5,
        "text": "Multiply the two means"
      },
      {
        "t": 1641.5,
        "text": "Everything cancels but ab"
      },
      {
        "t": 1651.7,
        "text": "Find GM"
      },
      {
        "t": 1658.6,
        "text": "Find HM"
      },
      {
        "t": 1666.3,
        "text": "Find AM"
      }
    ]
  },
  {
    "t0": 1673.844,
    "kind": "calcSum",
    "heading": "Worked Sum · AM = 32, HM = 18",
    "given": {
      "t": 1673.844,
      "text": "2 numbers · AM = 32, HM = 18 → GM?"
    },
    "steps": [
      {
        "t": 1684.844,
        "text": "32 × 18 = 576  →  √576 = 24",
        "tone": "gold"
      },
      {
        "t": 1707.104,
        "text": "Numbers: 10.83 & 53.17 (32 > 24 > 18)",
        "tone": "teal"
      },
      {
        "t": 1732.724,
        "text": "GM² = AM × HM holds ONLY for n = 2",
        "tone": "coral"
      }
    ],
    "calc": {
      "t": 1684.844,
      "presses": [
        {
          "t": 1684.844,
          "k": "3"
        },
        {
          "t": 1685.394,
          "k": "2"
        },
        {
          "t": 1685.944,
          "k": "×"
        },
        {
          "t": 1686.494,
          "k": "1"
        },
        {
          "t": 1687.044,
          "k": "8"
        },
        {
          "t": 1687.594,
          "k": "="
        }
      ]
    },
    "beats": [
      1674.784,
      1679.024,
      1683.574,
      1687.524,
      1693.554,
      1701.714,
      1713.504,
      1726.604,
      1738.034,
      1751.764
    ],
    "subBeats": [
      {
        "t": 1676.0,
        "text": "AM = 32 · HM = 18"
      },
      {
        "t": 1682.9,
        "text": "Find GM"
      },
      {
        "t": 1693,
        "text": "32 × 18 = 576 → √576 = 24"
      },
      {
        "t": 1701,
        "text": "Ladder: 32 > 24 > 18"
      },
      {
        "t": 1715.5,
        "text": "Numbers: 10.83 and 53.17"
      },
      {
        "t": 1724.5,
        "text": "Sum 64 → AM 32 · Prod 576"
      },
      {
        "t": 1742,
        "text": "GM² = AM × HM: 2 numbers only"
      },
      {
        "t": 1751.5,
        "text": "3+ numbers: ladder holds, not GM²"
      }
    ]
  },
  {
    "t0": 1760.204,
    "kind": "question",
    "heading": "Your Turn · Reverse Direction",
    "question": "For 2 positive numbers, AM = 30 and GM = 24. Find HM.",
    "subPrompt": {
      "t": 1763.204,
      "text": "No x² key: type 24 × 24"
    },
    "hold": {
      "start": 1777.054,
      "end": 1787.054,
      "dur": 10
    },
    "revealAt": 1787.264,
    "answer": "24 × 24 = 576  →  576 ÷ 30 = 19.20",
    "answer2": "AM ≥ GM ≥ HM  ·  GM² = AM × HM (n = 2)",
    "answer2At": 1808.624,
    "answerTone": "gold",
    "beats": [
      1761.134,
      1765.384,
      1772.804,
      1787.574,
      1790.174,
      1794.424,
      1802.544,
      1815.644
    ],
    "subBeats": [
      {
        "t": 1768.5,
        "text": "AM = 30, GM = 24 · Find HM"
      },
      {
        "t": 1788.8,
        "text": "24 × 24 = 576"
      },
      {
        "t": 1795,
        "text": "24 × 24 = 576 · 576 ÷ 30 = 19.20"
      },
      {
        "t": 1804,
        "text": "Ladder: 30 > 24 > 19.20 (12 & 48)"
      },
      {
        "t": 1814.5,
        "text": "Memory: AM ≥ GM ≥ HM; GM² = AM × HM"
      }
    ]
  }
];
