window.ABM_C11_CHAPTERS = window.ABM_C11_CHAPTERS || {};
window.ABM_C11_CHAPTERS[4] = [
  {
    "t0": 1242.204,
    "kind": "cards",
    "heading": "Cash Budget Method · Seasonal Units",
    "cards": [
      {
        "t": 1242.204,
        "label": "WHO USES IT",
        "big": "Seasonal & Project",
        "sub": "Sugar mill",
        "subStages": [
          {
            "t": 1250.564,
            "text": "Why not Tandon II?"
          },
          {
            "t": 1261.444,
            "text": "Dec peak vs Aug"
          },
          {
            "t": 1263.464,
            "text": "Crushes cane 4–5 mo"
          },
          {
            "t": 1274.824,
            "text": "March snapshot fails"
          },
          {
            "t": 1281.344,
            "text": "Sugar, tea, projects"
          },
          {
            "t": 1295.044,
            "text": "Month-by-month cash"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 1299.684,
        "label": "HOW IT WORKS",
        "big": "Peak Deficit",
        "sub": "Receipts vs payments",
        "subStages": [
          {
            "t": 1307.924,
            "text": "Deficits stack up"
          },
          {
            "t": 1311.324,
            "text": "Surplus pays down"
          },
          {
            "t": 1313.964,
            "text": "Carry cumulative bal"
          }
        ],
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1325.564,
    "kind": "calcSum",
    "heading": "Worked Sum · Sugar Mill Cash Budget",
    "given": {
      "t": 1325.564,
      "text": "Nov: Rec ₹40L · Pay ₹90L",
      "stages": [
        {
          "t": 1339.204,
          "text": "Dec: Rec ₹55L · Pay ₹135L"
        },
        {
          "t": 1352.464,
          "text": "Dec cum: −50 − 80 = −₹130L"
        },
        {
          "t": 1356.204,
          "text": "Jan: Rec ₹110L · Pay ₹95L"
        },
        {
          "t": 1367.848,
          "text": "Jan cum: −130 + 15 = −₹115L"
        },
        {
          "t": 1377.784,
          "text": "Using ₹80L runs out of cash"
        }
      ]
    },
    "steps": [
      {
        "t": 1337.724,
        "text": "Nov: −₹50L (Cumulative −₹50L)",
        "tone": "neutral"
      },
      {
        "t": 1349.664,
        "text": "Dec: −₹80L (Cumulative −₹130L PEAK)",
        "tone": "gold"
      },
      {
        "t": 1364.524,
        "text": "Jan: +₹15L (Cumulative −₹115L)",
        "tone": "teal"
      }
    ],
    "calc": {
      "showAt": 1339.204,
      "presses": [
        {
          "t": 1350.944,
          "k": "5"
        },
        {
          "t": 1349.939,
          "k": "0"
        },
        {
          "t": 1348.934,
          "k": "+"
        },
        {
          "t": 1347.93,
          "k": "8"
        },
        {
          "t": 1346.925,
          "k": "0"
        },
        {
          "t": 1345.92,
          "k": "="
        }
      ],
      "result": "130",
      "resultAt": 1345.92
    },
    "foot": {
      "t": 1369.944,
      "text": "Peak Need = ₹130L in Dec (not ₹80L)"
    }
  },
  {
    "t0": 1381.044,
    "kind": "calcSum",
    "heading": "Your Turn · Tea Unit Cash Budget",
    "given": {
      "t": 1381.044,
      "text": "Apr: 30 vs 75 · May: 45 vs 110 · Jun: 90 vs 80",
      "stages": [
        {
          "t": 1387.264,
          "text": "Apr: Rec ₹30L · Pay ₹75L"
        },
        {
          "t": 1392.764,
          "text": "May: Rec ₹45L · Pay ₹110L · Jun 90/80"
        },
        {
          "t": 1403.924,
          "text": "Zero opening cash"
        },
        {
          "t": 1407.084,
          "text": "Which month sets peak & how much?"
        },
        {
          "t": 1449.464,
          "text": "May cum: 45 + 65 = ₹110L peak"
        }
      ]
    },
    "hold": {
      "start": 1409.304,
      "end": 1439.304,
      "dur": 30.0,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 1439.509,
        "text": "Apr: 30 − 75 = −₹45L",
        "tone": "neutral"
      },
      {
        "t": 1444.504,
        "text": "May: −₹65L → Cum −₹110L PEAK",
        "tone": "gold"
      },
      {
        "t": 1454.304,
        "text": "Jun: +₹10L → Cum −₹100L",
        "tone": "teal"
      }
    ],
    "calc": {
      "showAt": 1444.504,
      "presses": [
        {
          "t": 1444.504,
          "k": "4"
        },
        {
          "t": 1446.139,
          "k": "5"
        },
        {
          "t": 1447.773,
          "k": "+"
        },
        {
          "t": 1449.408,
          "k": "6"
        },
        {
          "t": 1451.042,
          "k": "5"
        },
        {
          "t": 1452.677,
          "k": "="
        }
      ],
      "result": "110",
      "resultAt": 1452.677
    },
    "foot": {
      "t": 1457.404,
      "text": "Peak Need = ₹110L in May (April carries over)"
    }
  }
];
