window.ABM_A23_CHAPTERS = window.ABM_A23_CHAPTERS || {};
window.ABM_A23_CHAPTERS[2] = [
  {
    "kind": "mindMap",
    "heading": "Four Simulation Terms to Know",
    "center": "Key Terms",
    "branches": [
      {
        "t": 698.48,
        "label": "Inputs",
        "body": "Control (stock) vs uncontrollable (arrivals)",
        "tone": "gold"
      },
      {
        "t": 715.84,
        "label": "Verify vs Valid",
        "body": "Verify = bug-free code; Validate = real match",
        "tone": "teal"
      },
      {
        "t": 729.32,
        "label": "Clock Advance",
        "body": "Fixed time steps vs next-event steps",
        "tone": "coral"
      },
      {
        "t": 744.76,
        "label": "Stopping Rules",
        "body": "Fixed time, fixed trials, or steady state",
        "tone": "teal"
      }
    ],
    "doneAt": 744.76,
    "t0": 698.48,
    "t1": 767.26,
    "hubTitle": "Key Terms"
  },
  {
    "kind": "question",
    "heading": "Warangal Forex Desk: Q1 (Tags for 30 Cards)",
    "question": "Stock 30 cards/day: +₹ 80 sold, -₹ 20 unsold",
    "question2": "50 days: 20(15d), 30(20d), 40(10d), 50(5d)",
    "question2At": 786.16,
    "question3": "4 random numbers starting 18, ending 95",
    "question3At": 812.74,
    "question4": "Find prob & 00-99 tags for 30 cards.",
    "question4At": 814.08,
    "hold": {
      "start": 824.981,
      "end": 844.98,
      "dur": 20
    },
    "revealAt": 845.16,
    "answer": "30 cards: 20/50 = 0.40 (20: 0.30, 00-29)",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 857.78,
        "text": "Cum prob = 0.70 -> tags 30-69 (NOT 30-70)"
      },
      {
        "t": 872.94,
        "text": "40: 0.20 (70-89)  |  50: 0.10 (90-99)"
      }
    ],
    "t0": 767.26,
    "t1": 892.14
  },
  {
    "kind": "question",
    "heading": "Warangal Q2: Simulated Average Demand",
    "question": "Random numbers: 18, 74, 42, 95",
    "question2": "What is the simulated average daily demand?",
    "question2At": 893.36,
    "hold": {
      "start": 902.691,
      "end": 922.69,
      "dur": 20
    },
    "revealAt": 922.9,
    "answer": "18->20  |  74->40  |  42->30  |  95->50",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 932.56,
        "text": "Total = 140 -> avg = 140 / 4 = 35 cards/day"
      },
      {
        "t": 941.9,
        "text": "Trap: 27.5 is capped sales, not demand"
      }
    ],
    "t0": 892.14,
    "t1": 952.32
  },
  {
    "kind": "question",
    "heading": "Warangal Q3: 4-Day Net Profit",
    "question": "Stock 30/day | +₹ 80 sold | -₹ 20 unsold",
    "question2": "Demands: 20, 40, 30, 50",
    "question2At": 953.5,
    "question3": "Find 4-day net profit.",
    "question3At": 962.14,
    "hold": {
      "start": 966.401,
      "end": 991.4,
      "dur": 25
    },
    "revealAt": 991.64,
    "answer": "Day 1: 20 sold, 10 unsold",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 997.18,
        "text": "Days 2-4: 30 sold each (90 total, 0 unsold)"
      },
      {
        "t": 1010.08,
        "text": "110 x ₹ 80 = ₹ 8,800  |  10 x ₹ 20 = ₹ 200"
      },
      {
        "t": 1016.62,
        "text": "Net profit = ₹ 8,800 - ₹ 200 = ₹ 8,600"
      },
      {
        "t": 1020.38,
        "text": "Trap: ₹ 8,800 forgets unsold penalty"
      }
    ],
    "t0": 952.32,
    "t1": 1027.08
  },
  {
    "kind": "question",
    "heading": "Warangal Q4: Day 5 Dynamic Stocking Rule",
    "question": "Day 5 rule: stock yesterday's demand (= 50)",
    "question2": "Day 5 random number = 12",
    "question2At": 1035.32,
    "question3": "Find Day 5 net profit.",
    "question3At": 1043.32,
    "hold": {
      "start": 1045.491,
      "end": 1065.49,
      "dur": 20
    },
    "revealAt": 1065.78,
    "answer": "12 in 00-29 -> demand = 20 cards",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1071.76,
        "text": "Sold 20 (₹ 1,600)  |  Unsold 30 (₹ 600)"
      },
      {
        "t": 1078.8,
        "text": "Net profit = ₹ 1,600 - ₹ 600 = ₹ 1,000"
      },
      {
        "t": 1093.58,
        "text": "Trap: ₹ 1,600 ignores unsold penalty"
      }
    ],
    "t0": 1027.08,
    "t1": 1102.86
  },
  {
    "kind": "question",
    "heading": "Warangal Q5: Is 30 Cards Proven Optimal?",
    "question": "Stocking 30 earned ₹ 8,600 over 4 days.",
    "question2": "Does this prove 30 is mathematically best?",
    "question2At": 1115.6,
    "hold": {
      "start": 1118.811,
      "end": 1128.81,
      "dur": 10
    },
    "revealAt": 1129.12,
    "answer": "No!",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1141.52,
        "text": "1. Simulation tests a policy; never optimises"
      },
      {
        "t": 1153.86,
        "text": "2. Four days is far too short a sample"
      }
    ],
    "t0": 1102.86,
    "t1": 1162.56
  },
  {
    "kind": "question",
    "heading": "Quick Memory Check: 4 Takeaways",
    "question": "Recall the 4 core rules of Monte Carlo.",
    "hold": {
      "start": 1176.571,
      "end": 1196.57,
      "dur": 20
    },
    "revealAt": 1196.86,
    "answer": "00-99 end rule | short runs wander",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1197.46,
        "text": "Tests, not optimises | fixed vs next-event"
      }
    ],
    "t0": 1162.56,
    "t1": 1228.08
  },
  {
    "kind": "safeEnd",
    "title": "Homework & Module A Complete",
    "body": "Homework: 00-99 table, prob 0.15, prior cum 0.40",
    "cues": [
      {
        "t": 1249.3,
        "text": "What is the exact 2-digit interval for this row?"
      },
      {
        "t": 1257.2,
        "text": "Module A finished — see you in Module B!"
      }
    ],
    "tone": "gold",
    "t0": 1228.08,
    "t1": 1257.201
  },
  {
    "kind": "safeEnd",
    "isBrand": true,
    "t0": 1257.201,
    "sub2At": 1258.7,
    "tone": "gold",
    "t1": 1262.98
  }
];
