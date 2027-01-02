window.ABM_C16_CHAPTERS = window.ABM_C16_CHAPTERS || {};
window.ABM_C16_CHAPTERS[3] = [
  {
    "t0": 1086.36,
    "kind": "calcSum",
    "heading": "Test 5 · Break-Even Point (Units & Rupees)",
    "given": {
      "t": 1086.36,
      "text": "Price ₹5,000 − Variable ₹3,000 = ₹2,000 Contribution",
      "text2": "Fixed Cost ₹80 L · Capacity 10,000 motors",
      "text2At": 1123.88
    },
    "steps": [
      {
        "t": 1128.0,
        "text": "BEP Units = 80 L ÷ 2,000 = 4,000 motors",
        "tone": "gold"
      },
      {
        "t": 1137.06,
        "text": "BEP Rupees = 4,000 × 5,000 = ₹200 L",
        "tone": "neutral"
      },
      {
        "t": 1146.74,
        "text": "P/V Ratio = 40% → 80 L ÷ 0.40 = ₹200 L",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 1162.7,
      "text": "BEP % Capacity = 4,000 ÷ 10,000 = 40% (Healthy < 50%)",
      "tone": "teal"
    }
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
        "sub": "85%+ = high risk band",
        "tone": "gold"
      },
      {
        "t": 1193.96,
        "label": "Margin of Safety",
        "big": "₹200 L (50%)",
        "sub": "Actual ₹400 L − BEP ₹200 L",
        "tone": "teal",
        "cues": [
          {
            "t": 1207.98,
            "text": "Sales can halve before loss"
          }
        ]
      }
    ],
    "foot": {
      "t": 1213.5,
      "text": "Sensitivity Analysis: stress sales −10% or costs +5%",
      "tone": "coral"
    }
  },
  {
    "t0": 1221.38,
    "kind": "question",
    "heading": "Quick Check · Safer Break-Even Level",
    "question": "Which pump maker is safer for the bank?",
    "options": [
      {
        "t": 1225.0,
        "text": "Unit 1: BEP 35% capacity",
        "correct": true
      },
      {
        "t": 1228.5,
        "text": "Unit 2: BEP 78% capacity",
        "correct": false
      }
    ],
    "revealAt": 1239.26,
    "answer": "Unit 1 — lower BEP gives wider Margin of Safety",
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
      "text": "FC ₹12 L · Price ₹250 · VC ₹150 · Cap 20k · Sales 16k"
    },
    "prompt": {
      "t": 1268.84,
      "text": "Find BEP Units, BEP ₹, % Capacity & MoS",
      "until": 1309.92
    },
    "steps": [
      {
        "t": 1309.92,
        "text": "Contrib ₹100 (40% P/V) → BEP = 12,000 units",
        "tone": "gold"
      },
      {
        "t": 1323.2,
        "text": "BEP Rupees = ₹30 L · Capacity = 60%",
        "tone": "neutral"
      },
      {
        "t": 1333.6,
        "text": "MoS = 40 L − 30 L = ₹10 L (25% of sales)",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1279.511,
      "end": 1309.511,
      "dur": 30.0
    }
  }
];
