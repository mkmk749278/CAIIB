window.ABM_A23_CHAPTERS = window.ABM_A23_CHAPTERS || {};
window.ABM_A23_CHAPTERS[2] = [
  {
    "kind": "cards",
    "heading": "Two Kinds of Inputs",
    "cards": [
      {
        "t": 701.0,
        "label": "",
        "big": "Controllable",
        "tone": "teal",
        "sub": "Farooq decides them",
        "sub2": "Packets to stock",
        "sub2At": 703.8
      },
      {
        "t": 706.0,
        "label": "",
        "big": "Uncontrollable",
        "tone": "coral",
        "sub": "Nobody decides them",
        "sub2": "Customers who walk in",
        "sub2At": 708.1
      }
    ],
    "t0": 698.48,
    "t1": 711.6
  },
  {
    "kind": "cards",
    "heading": "Two Look-Alike Checks",
    "cards": [
      {
        "t": 715.84,
        "label": "",
        "big": "Verification",
        "tone": "teal",
        "sub": "Did we build it correctly?",
        "sub2": "No mistakes in the program",
        "sub2At": 718.8
      },
      {
        "t": 720.6,
        "label": "",
        "big": "Validation",
        "tone": "gold",
        "sub": "Is it like real life?",
        "sub2": "Behaves like the branch",
        "sub2At": 723.0
      }
    ],
    "t0": 711.6,
    "t1": 725.9
  },
  {
    "kind": "cards",
    "heading": "How the Clock Moves",
    "cards": [
      {
        "t": 729.32,
        "label": "",
        "big": "Fixed Steps",
        "tone": "teal",
        "sub": "Look every 5 minutes",
        "sub2": "May miss the exact moment",
        "sub2At": 734.5
      },
      {
        "t": 737.6,
        "label": "",
        "big": "Next Event",
        "tone": "gold",
        "sub": "Jump customer to customer",
        "sub2": "Skips the quiet minutes",
        "sub2At": 742.0
      }
    ],
    "t0": 725.9,
    "t1": 744.76
  },
  {
    "kind": "list",
    "heading": "When to Stop the Run",
    "items": [
      {
        "t": 748.5,
        "text": "After a fixed time: an 8-hour banking day",
        "tone": "gold"
      },
      {
        "t": 752.5,
        "text": "After a fixed count of customers or trials",
        "tone": "teal"
      },
      {
        "t": 756.0,
        "text": "When the average settles: steady state",
        "tone": "coral"
      }
    ],
    "t0": 744.76,
    "t1": 767.26
  },
  {
    "kind": "cards",
    "heading": "Musi Commercial Bank, Warangal",
    "cards": [
      {
        "t": 772.0,
        "label": "",
        "big": "30 Cards",
        "tone": "gold",
        "sub": "Prepaid travel cards",
        "sub2": "Stocked every morning",
        "sub2At": 774.6
      },
      {
        "t": 776.0,
        "label": "",
        "big": "+ ₹80",
        "tone": "teal",
        "sub": "Fee on each card sold"
      },
      {
        "t": 780.2,
        "label": "",
        "big": "− ₹20",
        "tone": "coral",
        "sub": "Loss on each card left over"
      }
    ],
    "t0": 767.26,
    "t1": 785.0
  },
  {
    "kind": "table",
    "heading": "Demand on the Past 50 Days",
    "t0": 785.0,
    "t1": 812.3,
    "head": [
      "Cards a day",
      "20",
      "30",
      "40",
      "50"
    ],
    "rows": [
      {
        "t": 790.5,
        "tone": "teal",
        "cells": [
          "Days",
          [
            793.0,
            "15"
          ],
          [
            795.3,
            "20"
          ],
          [
            797.3,
            "10"
          ],
          [
            799.6,
            "5"
          ]
        ]
      }
    ]
  },
  {
    "kind": "question",
    "heading": "Warangal Forex Desk: Q1 (Tags for 30 Cards)",
    "question": "Demand 20, 30, 40, 50 cards",
    "question2": "on 15, 20, 10, 5 days out of 50",
    "question2At": 812.6,
    "question3": "30 cards: probability, and its 00–99 tags?",
    "question3At": 815.0,
    "hold": {
      "start": 824.981,
      "end": 844.98,
      "dur": 20
    },
    "revealAt": 845.16,
    "answer": "30 cards: 20 / 50 = 0.40",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 850.3,
        "text": "20 cards before it: 0.30, tags 00–29"
      },
      {
        "t": 857.78,
        "text": "Cumulative 0.70, so 30 cards: tags 30–69"
      },
      {
        "t": 866.4,
        "text": "Not 30–70: that is 41 numbers"
      }
    ],
    "t0": 812.3,
    "t1": 872.94
  },
  {
    "kind": "table",
    "heading": "The Finished Tag Table",
    "t0": 872.94,
    "t1": 892.14,
    "head": [
      "Cards a day",
      "20",
      "30",
      "40",
      "50"
    ],
    "rows": [
      {
        "t": 873.0,
        "tone": "teal",
        "cells": [
          "Probability",
          "0.30",
          "0.40",
          [
            878.4,
            "0.20"
          ],
          [
            885.9,
            "0.10"
          ]
        ]
      },
      {
        "t": 873.1,
        "tone": "teal",
        "cells": [
          "Cumulative",
          "0.30",
          "0.70",
          [
            880.5,
            "0.90"
          ],
          [
            887.8,
            "1.00"
          ]
        ]
      },
      {
        "t": 873.2,
        "tone": "gold",
        "cells": [
          "Tags",
          "00–29",
          "30–69",
          [
            882.0,
            "70–89"
          ],
          [
            890.0,
            "90–99"
          ]
        ]
      }
    ]
  },
  {
    "kind": "question",
    "heading": "Warangal Q2: Simulated Average Demand",
    "question": "Tags: 00–29 → 20 | 30–69 → 30 | 70–89 → 40 | 90–99 → 50",
    "question2": "Random numbers: 18, 74, 42, 95",
    "question2At": 894.5,
    "hold": {
      "start": 902.691,
      "end": 922.69,
      "dur": 20
    },
    "revealAt": 922.9,
    "answer": "18 → 20 and 74 → 40",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 927.0,
        "text": "42 → 30 and 95 → 50"
      },
      {
        "t": 932.56,
        "text": "Total = 140 → avg = 140 / 4 = 35 cards/day"
      },
      {
        "t": 941.9,
        "text": "Trap: 27.5 is capped sales, not demand"
      }
    ],
    "t0": 892.14,
    "t1": 952.32,
    "question3": "Average daily demand over the four days?",
    "question3At": 898.5
  },
  {
    "kind": "question",
    "heading": "Warangal Q3: 4-Day Net Profit",
    "question": "Stock 30/day | +₹80 sold | -₹20 unsold",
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
        "text": "110 x ₹80 = ₹8,800  |  10 x ₹20 = ₹200"
      },
      {
        "t": 1016.62,
        "text": "Net profit = ₹8,800 - ₹200 = ₹8,600"
      },
      {
        "t": 1020.38,
        "text": "Trap: ₹8,800 forgets unsold penalty"
      }
    ],
    "t0": 952.32,
    "t1": 1027.08
  },
  {
    "kind": "question",
    "heading": "Warangal Q4: Day 5 Dynamic Stocking Rule",
    "question": "Day 4 demand was 50, so stock 50 on Day 5",
    "question2": "Random number 12 | +₹80 sold, −₹20 unsold",
    "question2At": 1035.32,
    "question3": "Day 5 net profit?",
    "question3At": 1043.32,
    "hold": {
      "start": 1045.491,
      "end": 1065.49,
      "dur": 20
    },
    "revealAt": 1065.78,
    "answer": "12 is in 00–29: demand 20 cards",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1071.76,
        "text": "Sold 20 (₹1,600)  |  Unsold 30 (₹600)"
      },
      {
        "t": 1078.8,
        "text": "Net profit = ₹1,600 - ₹600 = ₹1,000"
      },
      {
        "t": 1093.58,
        "text": "Trap: ₹1,600 ignores unsold penalty"
      }
    ],
    "t0": 1027.08,
    "t1": 1102.86
  },
  {
    "kind": "question",
    "heading": "Warangal Q5: Is 30 Cards Proven Optimal?",
    "question": "Stocking 30 earned ₹8,600 over 4 days.",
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
        "t": 1130.9,
        "text": "Simulation tests a policy; it never optimises"
      },
      {
        "t": 1137.3,
        "text": "35 or 40 cards were never tested"
      },
      {
        "t": 1141.52,
        "text": "Four days is far too short a run"
      },
      {
        "t": 1153.86,
        "text": "Do not blame the random-number table"
      }
    ],
    "t0": 1102.86,
    "t1": 1162.56
  },
  {
    "kind": "question",
    "heading": "Four Things From Memory",
    "question": "1. Where does each 00–99 tag row end?",
    "hold": {
      "start": 1176.571,
      "end": 1196.57,
      "dur": 20
    },
    "revealAt": 1196.86,
    "answer": "1. One below the cumulative: 00–19",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1206.0,
        "text": "2. It wanders around the true average"
      },
      {
        "t": 1211.2,
        "text": "3. The best answer: it only tests a policy"
      },
      {
        "t": 1216.5,
        "text": "4. Fixed steps, or next event"
      }
    ],
    "t0": 1162.56,
    "t1": 1224.0,
    "question2": "2. What does a short run do?",
    "question2At": 1168.9,
    "question3": "3. What can simulation not guarantee?",
    "question3At": 1170.9,
    "question4": "4. Two ways the clock can move?",
    "question4At": 1173.3
  },
  {
    "kind": "safeEnd",
    "title": "Homework, Then Module B",
    "body": "Probability 0.15; cumulative before it 0.40",
    "cues": [
      {
        "t": 1237.8,
        "text": "0.15 comes after 0.40: which 00–99 tags?"
      },
      {
        "t": 1249.3,
        "text": "Module A is complete. Well done!"
      },
      {
        "t": 1257.0,
        "text": "Module B: the people come in"
      }
    ],
    "tone": "gold",
    "t0": 1224.0,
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
