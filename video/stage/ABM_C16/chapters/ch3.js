window.ABM_C16_CHAPTERS = window.ABM_C16_CHAPTERS || {};
window.ABM_C16_CHAPTERS[3] = [
  {
    "t0": 1086.36,
    "kind": "calcSum",
    "heading": "Test 5 · Break-Even Point (Units & ₹)",
    "given": {
      "t": 1086.36,
      "text": "How many motors to stop losing money?",
      "text2": "Break-Even: no-profit, no-loss point",
      "text2At": 1098.2,
      "text3": "Contribution = Price − Variable Cost",
      "text3At": 1106.0
    },
    "steps": [
      {
        "t": 1112.5,
        "text": "₹5,000 − ₹3,000 = ₹2,000 / motor",
        "tone": "neutral"
      },
      {
        "t": 1124.2,
        "text": "Fixed Cost ₹80 L ÷ ₹2,000 = 4,000 units",
        "tone": "gold"
      },
      {
        "t": 1137.2,
        "text": "BEP ₹ = 4,000 × ₹5,000 = ₹200 L",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1146.74,
    "kind": "calcSum",
    "heading": "Break-Even · P/V Ratio & % Capacity",
    "given": {
      "t": 1146.74,
      "text": "Two more ways past papers ask BEP"
    },
    "steps": [
      {
        "t": 1149.5,
        "text": "P/V Ratio = 2,000 ÷ 5,000 = 40%",
        "tone": "gold"
      },
      {
        "t": 1157.0,
        "text": "BEP ₹ = ₹80 L ÷ 0.40 = ₹200 L",
        "tone": "neutral"
      },
      {
        "t": 1163.5,
        "text": "Installed Capacity: 10,000 motors",
        "text2": "4,000 ÷ 10,000 = 40% of capacity",
        "text2At": 1171.0,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1176.82,
    "kind": "cards",
    "heading": "Capacity Bands, Margin of Safety & Stress",
    "cards": [
      {
        "t": 1176.82,
        "label": "BEP Capacity Bands",
        "big": "< 50% Healthy",
        "sub": "Rule of thumb (not RBI)",
        "tone": "gold",
        "cues": [
          {
            "t": 1185.0,
            "text": "85%+ = heavy risk"
          }
        ]
      },
      {
        "t": 1194.2,
        "label": "Margin of Safety",
        "big": "₹200 L (50%)",
        "sub": "Projected sales: ₹400 L",
        "tone": "teal",
        "cues": [
          {
            "t": 1201.5,
            "text": "400 L − 200 L = 200 L (50%)"
          },
          {
            "t": 1208.2,
            "text": "Sales can halve safely"
          },
          {
            "t": 1214.0,
            "text": "Stress: sales −10% / cost +5%"
          }
        ]
      }
    ]
  },
  {
    "t0": 1221.38,
    "kind": "question",
    "heading": "Quick Check · Safer Break-Even",
    "question": "Which pump maker is safer?",
    "options": [
      {
        "t": 1225.0,
        "text": "Unit 1: 35% BEP",
        "correct": true
      },
      {
        "t": 1228.5,
        "text": "Unit 2: 78% BEP",
        "correct": false
      }
    ],
    "revealAt": 1239.26,
    "answer": "Unit 1 — wider Margin of Safety",
    "answerTone": "teal",
    "hold": {
      "start": 1234.061,
      "end": 1239.061,
      "dur": 5.0
    }
  },
  {
    "t0": 1249.76,
    "kind": "calcSum",
    "heading": "Practice · Full BEP & Margin of Safety",
    "given": {
      "t": 1249.76,
      "text": "One last practice sum",
      "text2": "Write down these five figures:",
      "text2At": 1251.2,
      "text3": "FC ₹12 L · Price ₹250 · VC ₹150",
      "text3At": 1253.4,
      "text4": "Cap 20k units · Sales 16k (₹40 L)",
      "text4At": 1262.0
    },
    "prompt": {
      "t": 1268.84,
      "text": "Find BEP Units, ₹, % Cap & MoS",
      "until": 1309.92
    },
    "steps": [
      {
        "t": 1309.92,
        "text": "Contrib ₹100 (40% P/V ratio)",
        "text2": "BEP Units = 12 L ÷ 100 = 12,000",
        "text2At": 1317.5,
        "tone": "gold"
      },
      {
        "t": 1323.2,
        "text": "BEP ₹ = ₹30 L · 60% Capacity",
        "tone": "neutral"
      },
      {
        "t": 1333.6,
        "text": "MoS = 40 L − 30 L = ₹10 L",
        "tone": "teal"
      },
      {
        "t": 1341.0,
        "text": "MoS % = 10 ÷ 40 = 25% of sales",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1279.511,
      "end": 1309.511,
      "dur": 30.0
    }
  }
];
