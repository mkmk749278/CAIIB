window.ABM_C07_CHAPTERS = window.ABM_C07_CHAPTERS || {};
window.ABM_C07_CHAPTERS[2] = [
  {
    "kind": "list",
    "t0": 409.56,
    "t1": 429.5,
    "heading": "Sensitivity Analysis",
    "dimPrev": true,
    "items": [
      {
        "t": 409.8,
        "text": "Base case is now realistic",
        "tone": "teal"
      },
      {
        "t": 415.0,
        "text": "Test: What if things slip?",
        "tone": "gold"
      },
      {
        "t": 423.4,
        "text": "Work round numbers on calc",
        "tone": "neutral"
      }
    ]
  },
  {
    "kind": "cards",
    "t0": 429.5,
    "t1": 451.26,
    "heading": "Base Case Numbers",
    "cards": [
      {
        "t": 430.0,
        "label": "SALES & VC",
        "big": "₹1,000 / 700 L",
        "sub": "Base projection",
        "tone": "neutral"
      },
      {
        "t": 438.2,
        "label": "CONTRIBUTION",
        "big": "₹300 L",
        "sub": "Sales − Variable Cost",
        "sub2At": 441.6,
        "sub2": "30% of every rupee",
        "tone": "teal"
      },
      {
        "t": 446.4,
        "label": "BASE PROFIT",
        "big": "₹100 L",
        "sub": "After ₹200 L fixed cost",
        "tone": "gold"
      }
    ]
  },
  {
    "kind": "list",
    "t0": 451.26,
    "t1": 486.2,
    "heading": "Stress 1: Sales Drop 10%",
    "dimPrev": true,
    "items": [
      {
        "t": 451.5,
        "text": "What if sales fall 10%?",
        "text2At": 457.0,
        "text2": "Sales: ₹1,000 L → ₹900 L",
        "tone": "coral"
      },
      {
        "t": 462.8,
        "text": "Variable cost: ₹700 L → ₹630 L",
        "tone": "teal"
      },
      {
        "t": 470.6,
        "text": "Fixed costs do not shrink",
        "text2At": 478.8,
        "text2": "Fixed cost stays ₹200 L",
        "tone": "coral"
      },
      {
        "t": 481.2,
        "text": "Compute: 900 − 630 − 200",
        "tone": "gold"
      }
    ]
  },
  {
    "kind": "list",
    "t0": 486.2,
    "t1": 511.4,
    "heading": "Why Profit Falls Harder",
    "dimPrev": true,
    "items": [
      {
        "t": 486.7,
        "text": "Stressed profit = ₹70 lakh",
        "text2At": 490.0,
        "text2": "Compare sales vs profit",
        "tone": "gold"
      },
      {
        "t": 492.0,
        "text": "Sales −10% → Profit −30%",
        "tone": "coral"
      },
      {
        "t": 496.8,
        "text": "Fixed costs magnify the hit",
        "tone": "gold"
      },
      {
        "t": 503.4,
        "text": "Quick check on contribution",
        "text2At": 505.4,
        "text2": "10% of ₹300 L = ₹30 L lost",
        "tone": "teal"
      }
    ]
  },
  {
    "kind": "cards",
    "t0": 511.4,
    "t1": 525.88,
    "heading": "Your Turn · Base Case",
    "cards": [
      {
        "t": 511.6,
        "label": "SALES",
        "big": "₹1,000 L",
        "sub": "Your calculator",
        "tone": "gold"
      },
      {
        "t": 514.5,
        "label": "COSTS",
        "big": "₹700 + 200 L",
        "sub": "VC + FC",
        "tone": "teal"
      },
      {
        "t": 520.0,
        "label": "PROFIT",
        "big": "₹100 L",
        "sub": "Starting base",
        "tone": "gold"
      }
    ]
  },
  {
    "kind": "question",
    "t0": 525.88,
    "t1": 559.66,
    "heading": "Calculator Check · Steel +5%",
    "question": "Sales ₹1,000 L, VC ₹700 L (+5%), FC ₹200 L.",
    "question2At": 532.2,
    "question2": "What is the new stressed profit in ₹ lakh?",
    "subPrompt": {
      "t": 536.0,
      "text": "Find 5% of ₹700 L first"
    },
    "revealAt": 553.2,
    "answer": "Let us check",
    "answer2At": 555.0,
    "answer2": "5% of ₹700 L = ₹35 L extra cost"
  },
  {
    "kind": "list",
    "t0": 559.66,
    "t1": 589.76,
    "heading": "Cost Stress Result",
    "dimPrev": true,
    "items": [
      {
        "t": 560.0,
        "text": "VC ₹735 L → Profit ₹65 L",
        "tone": "gold"
      },
      {
        "t": 571.4,
        "text": "5% cost jump → 35% profit cut",
        "tone": "coral"
      },
      {
        "t": 577.3,
        "text": "Never stop at the base sheet",
        "tone": "teal"
      },
      {
        "t": 581.5,
        "text": "Stress tests repayment safety",
        "tone": "gold"
      }
    ]
  }
];
