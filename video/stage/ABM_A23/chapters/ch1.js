window.ABM_A23_CHAPTERS = window.ABM_A23_CHAPTERS || {};
window.ABM_A23_CHAPTERS[1] = [
  {
    "kind": "list",
    "heading": "Module A Finale: Monte Carlo Simulation",
    "items": [
      {
        "t": 0.5,
        "text": "Final Module A class: Monte Carlo simulation",
        "tone": "gold"
      },
      {
        "t": 13.62,
        "text": "Runs on a basic calculator for exam sums",
        "tone": "teal"
      },
      {
        "t": 24.26,
        "text": "Simplex recap: row 1 (-2 vs 40) drops out",
        "tone": "coral"
      },
      {
        "t": 35.9,
        "text": "Row 2: 100 / 5 = 20 → that row leaves",
        "tone": "gold"
      }
    ],
    "t0": 0,
    "t1": 44.26
  },
  {
    "kind": "cards",
    "heading": "Why Simulate? Farooq's Cash-Packet Problem",
    "cards": [
      {
        "t": 44.26,
        "label": "",
        "big": "The Dilemma",
        "tone": "gold",
        "sub": "9:30 AM: how much cash to order?",
        "sub2": "100 days: 10 to 40 packets a day",
        "sub2At": 51.8,
        "sub3": "Too few: counters run dry",
        "sub3At": 60.5
      },
      {
        "t": 74.54,
        "label": "",
        "big": "Deterministic",
        "tone": "teal",
        "sub": "Every input fixed and known (LP)",
        "sub2": "One exact best answer",
        "sub2At": 83.5
      },
      {
        "t": 91.2,
        "label": "",
        "big": "Stochastic",
        "tone": "coral",
        "sub": "Inputs follow probabilities",
        "sub2": "Simulation imitates a real system",
        "sub2At": 102.0,
        "sub3": "For problems too complex for a formula",
        "sub3At": 112.34
      }
    ],
    "t0": 44.26,
    "t1": 124.14
  },
  {
    "kind": "question",
    "heading": "Past Bottlenecks or Future Plans?",
    "question": "Can simulation look back at an old bottleneck,",
    "question2": "or is it only for planning ahead?",
    "question2At": 129.7,
    "hold": {
      "start": 134.84,
      "end": 139.84,
      "dur": 5.0
    },
    "revealAt": 140.12,
    "answer": "Both!",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 141.2,
        "text": "Traces past problems & forecasts tomorrow"
      },
      {
        "t": 147.24,
        "text": "Used alongside other analytical tools"
      },
      {
        "t": 155.5,
        "text": "Monte Carlo: random numbers + probability table"
      }
    ],
    "t0": 124.14,
    "t1": 164.06
  },
  {
    "kind": "list",
    "heading": "Monte Carlo Method: The 5 Steps",
    "items": [
      {
        "t": 171.12,
        "text": "1. Name the uncertain variable: daily demand",
        "tone": "gold"
      },
      {
        "t": 177.0,
        "text": "2. Counts → probabilities → cumulative",
        "tone": "teal"
      },
      {
        "t": 188.78,
        "text": "3. Give each level its two-digit tags",
        "tone": "coral"
      },
      {
        "t": 200.1,
        "text": "4. Match each random number to a demand",
        "tone": "teal"
      },
      {
        "t": 207.26,
        "text": "5. Work out the average, profit or cost",
        "tone": "gold"
      }
    ],
    "t0": 164.06,
    "t1": 218.38
  },
  {
    "kind": "table",
    "heading": "Farooq’s Table: 100 Working Days",
    "t0": 218.38,
    "t1": 251.62,
    "head": [
      "Packets a day",
      "10",
      "20",
      "30",
      "40"
    ],
    "rows": [
      {
        "t": 218.5,
        "tone": "teal",
        "cells": [
          "Days",
          [
            221.2,
            "20"
          ],
          [
            227.8,
            "35"
          ],
          [
            235.5,
            "30"
          ],
          [
            242.6,
            "15"
          ]
        ]
      },
      {
        "t": 222.5,
        "tone": "teal",
        "cells": [
          "Probability",
          [
            224.3,
            "0.20"
          ],
          [
            229.0,
            "0.35"
          ],
          [
            237.2,
            "0.30"
          ],
          [
            244.0,
            "0.15"
          ]
        ]
      },
      {
        "t": 224.4,
        "tone": "gold",
        "cells": [
          "Cumulative",
          [
            225.0,
            "0.20"
          ],
          [
            233.6,
            "0.55"
          ],
          [
            240.5,
            "0.85"
          ],
          [
            246.0,
            "1.00"
          ]
        ]
      }
    ]
  },
  {
    "kind": "cards",
    "heading": "Two-Digit Tags: 00 to 99",
    "cards": [
      {
        "t": 251.62,
        "label": "",
        "big": "20% share",
        "tone": "teal",
        "sub": "100 numbers: 00 to 99",
        "sub2": "Takes 00 to 19, which is 20 numbers",
        "sub2At": 261.5,
        "sub3": "00–09 is ten, 10–19 is ten",
        "sub3At": 269.7
      },
      {
        "t": 278.2,
        "label": "",
        "big": "00 to 20 ✗",
        "tone": "coral",
        "sub": "That makes 21 numbers",
        "sub2": "20 would overlap the next row",
        "sub2At": 283.0
      }
    ],
    "t0": 251.62,
    "t1": 285.08
  },
  {
    "kind": "table",
    "heading": "Tags on Farooq’s Board",
    "t0": 285.08,
    "t1": 310.3,
    "head": [
      "Packets a day",
      "10",
      "20",
      "30",
      "40"
    ],
    "rows": [
      {
        "t": 285.1,
        "tone": "teal",
        "cells": [
          "Cumulative",
          "0.20",
          "0.55",
          "0.85",
          "1.00"
        ]
      },
      {
        "t": 286.5,
        "tone": "gold",
        "cells": [
          "Tags",
          [
            287.6,
            "00–19"
          ],
          [
            292.8,
            "20–54"
          ],
          [
            298.4,
            "55–84"
          ],
          [
            303.4,
            "85–99"
          ]
        ]
      },
      {
        "t": 288.3,
        "tone": "teal",
        "cells": [
          "How many",
          [
            288.6,
            "20"
          ],
          [
            290.5,
            "35"
          ],
          [
            300.5,
            "30"
          ],
          [
            306.0,
            "15"
          ]
        ]
      }
    ]
  },
  {
    "kind": "cards",
    "heading": "If the Table Starts at 01",
    "cards": [
      {
        "t": 310.3,
        "label": "",
        "big": "01 to 100",
        "tone": "gold",
        "sub": "Some papers number it this way",
        "sub2": "00 stands for 100",
        "sub2At": 318.5,
        "sub3": "First 20%: 01 to 20",
        "sub3At": 323.0
      },
      {
        "t": 326.3,
        "label": "",
        "big": "Next 35%",
        "tone": "teal",
        "sub": "21 to 55, still 35 numbers"
      },
      {
        "t": 333.48,
        "label": "",
        "big": "Check First",
        "tone": "coral",
        "sub": "Does it start at 00 or 01?",
        "sub2": "Never mix the two",
        "sub2At": 337.5
      }
    ],
    "t0": 310.3,
    "t1": 344.18
  },
  {
    "kind": "table",
    "heading": "Five Simulated Days",
    "t0": 344.18,
    "t1": 387.1,
    "head": [
      "Day",
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "rows": [
      {
        "t": 347.5,
        "tone": "teal",
        "cells": [
          "Random no.",
          [
            350.2,
            "14"
          ],
          [
            350.9,
            "62"
          ],
          [
            351.8,
            "45"
          ],
          [
            352.7,
            "91"
          ],
          [
            353.6,
            "28"
          ]
        ]
      },
      {
        "t": 356.0,
        "tone": "teal",
        "cells": [
          "Its tags",
          [
            357.3,
            "00–19"
          ],
          [
            363.8,
            "55–84"
          ],
          [
            370.4,
            "20–54"
          ],
          [
            376.6,
            "85–99"
          ],
          [
            383.2,
            "20–54"
          ]
        ]
      },
      {
        "t": 359.5,
        "tone": "gold",
        "cells": [
          "Demand",
          [
            360.2,
            "10"
          ],
          [
            366.8,
            "30"
          ],
          [
            373.2,
            "20"
          ],
          [
            379.7,
            "40"
          ],
          [
            386.0,
            "20"
          ]
        ]
      }
    ]
  },
  {
    "kind": "calcSum",
    "heading": "The Simulated Average",
    "given": {
      "t": 387.1,
      "text": "Demands: 10, 30, 20, 40, 20"
    },
    "steps": [
      {
        "t": 392.5,
        "text": "10 + 30 + 20 + 40 + 20 = 120 packets",
        "tone": "teal"
      },
      {
        "t": 398.52,
        "text": "120 / 5 = 24 packets a day",
        "tone": "gold"
      }
    ],
    "t0": 387.1,
    "t1": 402.02
  },
  {
    "kind": "question",
    "heading": "Your Turn: 5-Day Simulation Run",
    "question": "Tags: 00–19 → 10 | 20–54 → 20 | 55–84 → 30 | 85–99 → 40",
    "question2": "Random numbers: 05, 89, 64, 92, 58",
    "question2At": 405.92,
    "question3": "Find the average daily demand",
    "question3At": 415.02,
    "hold": {
      "start": 421.78,
      "end": 461.78,
      "dur": 40.0
    },
    "revealAt": 462.02,
    "answer": "05 → 10  |  89 → 40  |  64 → 30",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 472.92,
        "text": "92 → 40  |  58 → 30"
      },
      {
        "t": 482.1,
        "text": "Total = 10+40+30+40+30 = 150 pkts"
      },
      {
        "t": 496.06,
        "text": "Average = 150 / 5 = 30 pkts/day"
      }
    ],
    "t0": 402.02,
    "t1": 500.88
  },
  {
    "kind": "table",
    "heading": "Expected Value of Daily Demand",
    "t0": 500.88,
    "t1": 551.2,
    "head": [
      "Packets a day",
      "10",
      "20",
      "30",
      "40"
    ],
    "rows": [
      {
        "t": 515.5,
        "tone": "teal",
        "cells": [
          "Probability",
          [
            517.5,
            "0.20"
          ],
          [
            517.7,
            "0.35"
          ],
          [
            517.9,
            "0.30"
          ],
          [
            518.1,
            "0.15"
          ]
        ]
      },
      {
        "t": 527.5,
        "tone": "teal",
        "cells": [
          "Demand × P",
          [
            529.8,
            "2"
          ],
          [
            533.2,
            "7"
          ],
          [
            537.0,
            "9"
          ],
          [
            541.4,
            "6"
          ]
        ]
      },
      {
        "t": 542.16,
        "tone": "gold",
        "cells": [
          "Add them",
          "2",
          "+ 7",
          "+ 9",
          "+ 6 = 24"
        ]
      }
    ]
  },
  {
    "kind": "list",
    "heading": "Why Short Simulation Runs Wander",
    "items": [
      {
        "t": 551.2,
        "text": "First 5-day run hit 24; second hit 30",
        "tone": "gold"
      },
      {
        "t": 565.64,
        "text": "Tiny samples swing above and below true mean",
        "tone": "teal"
      },
      {
        "t": 579.22,
        "text": "Run hundreds or thousands of days to settle",
        "tone": "coral"
      },
      {
        "t": 588.24,
        "text": "Long runs converge toward the 24-packet mean",
        "tone": "gold"
      }
    ],
    "t0": 551.2,
    "t1": 595.6
  },
  {
    "kind": "question",
    "heading": "Does Simulation Find the Best Order?",
    "question": "Run Farooq's model for 1,000 simulated days.",
    "question2": "Does it find the mathematically best order?",
    "question2At": 609.32,
    "hold": {
      "start": 611.271,
      "end": 616.27,
      "dur": 5.0
    },
    "revealAt": 616.6,
    "answer": "No! Simulation tests a plan; LP optimises",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 623.46,
        "text": "It only tests the plan you give it"
      },
      {
        "t": 636.5,
        "text": "30 packets instead? Run it again, compare"
      },
      {
        "t": 643.62,
        "text": "Costly, slow, needs computer & coding skills"
      },
      {
        "t": 652.42,
        "text": "Garbage-in, garbage-out if probs are wrong"
      }
    ],
    "t0": 595.6,
    "t1": 660.84
  },
  {
    "kind": "question",
    "heading": "Exam Check: Which Statements Hold True?",
    "question": "1. Models a real-world system",
    "question2": "2. Needs computer knowledge to build/run",
    "question2At": 664.02,
    "question3": "3. Imitates how the real system behaves",
    "question3At": 666.64,
    "question4": "Which of these statements are true?",
    "question4At": 669.56,
    "hold": {
      "start": 670.501,
      "end": 678.5,
      "dur": 8.0
    },
    "revealAt": 678.84,
    "answer": "All three statements are true",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 688.0,
        "text": "Skip simulation when a plain formula works"
      }
    ],
    "t0": 660.84,
    "t1": 698.48
  }
];
