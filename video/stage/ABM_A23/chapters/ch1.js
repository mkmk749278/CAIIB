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
        "text": "Row 2: 100 / 5 = 20 -> that row leaves",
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
        "sub": "10 to 40 packets/day (100-day record)",
        "sub2": "Too few -> counters run dry",
        "sub2At": 60.5,
        "sub3": "Too many -> idle cash sits in vault",
        "sub3At": 64.18
      },
      {
        "t": 74.54,
        "label": "",
        "big": "Deterministic",
        "tone": "teal",
        "sub": "Fixed, known inputs (like LP)",
        "sub2": "Same input -> same output every time",
        "sub2At": 86.88
      },
      {
        "t": 97.5,
        "label": "",
        "big": "Stochastic",
        "tone": "coral",
        "sub": "Inputs follow probabilities",
        "sub2": "Imitates real system for what-if plans",
        "sub2At": 112.34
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
        "t": 164.06,
        "text": "1. Define uncertain variable  2. Freq -> cum prob",
        "tone": "gold"
      },
      {
        "t": 171.12,
        "text": "Cumulative probability must end cleanly at 1.00",
        "tone": "teal"
      },
      {
        "t": 188.78,
        "text": "3. Assign non-overlapping 2-digit tags (00-99)",
        "tone": "coral"
      },
      {
        "t": 207.26,
        "text": "4. Map random nos  5. Compute avg / profit / cost",
        "tone": "gold"
      }
    ],
    "t0": 164.06,
    "t1": 218.38
  },
  {
    "kind": "cards",
    "heading": "Lucknow Branch: 100-Day Demand Table",
    "cards": [
      {
        "t": 218.38,
        "label": "",
        "big": "10 & 20 Pkts",
        "tone": "gold",
        "sub": "10 pkts: 20 days -> P = 0.20 (cum 0.20)",
        "sub2": "20 pkts: 35 days -> P = 0.35 (cum 0.55)",
        "sub2At": 225.94
      },
      {
        "t": 230.64,
        "label": "",
        "big": "30 & 40 Pkts",
        "tone": "teal",
        "sub": "30 pkts: 30 days -> P = 0.30 (cum 0.85)",
        "sub2": "40 pkts: 15 days -> P = 0.15 (cum 1.00)",
        "sub2At": 241.34
      }
    ],
    "t0": 218.38,
    "t1": 251.62
  },
  {
    "kind": "cards",
    "heading": "Assigning 2-Digit Random Tags (00-99)",
    "cards": [
      {
        "t": 251.62,
        "label": "",
        "big": "00-99 Tags",
        "tone": "gold",
        "sub": "End = 1 below cumulative %",
        "sub2": "10 pkts: 00-19  |  20 pkts: 20-54",
        "sub2At": 267.94,
        "sub3": "30 pkts: 55-84  |  40 pkts: 85-99",
        "sub3At": 285.08
      },
      {
        "t": 302.38,
        "label": "",
        "big": "01-00 Caution",
        "tone": "coral",
        "sub": "01-00 table shifts every tag up by +1",
        "sub2": "e.g., 01-20, 21-55 (00 = 100)",
        "sub2At": 311.26,
        "sub3": "Check exam rule; never mix both systems",
        "sub3At": 333.48
      }
    ],
    "t0": 251.62,
    "t1": 344.18
  },
  {
    "kind": "calcSum",
    "heading": "Worked 5-Day Simulation Run",
    "given": {
      "t": 344.18,
      "text": "Random numbers: 14, 62, 45, 91, 28 (using 00-99 tags)"
    },
    "steps": [
      {
        "t": 367.74,
        "text": "14->10  |  62->30  |  45->20",
        "tone": "teal"
      },
      {
        "t": 381.06,
        "text": "91->40  |  28->20",
        "tone": "teal"
      },
      {
        "t": 387.7,
        "text": "Total = 10+30+20+40+20 = 120 pkts",
        "tone": "teal"
      },
      {
        "t": 398.52,
        "text": "Simulated avg = 120 / 5 = 24 pkts/day",
        "tone": "gold"
      }
    ],
    "t0": 344.18,
    "t1": 402.02
  },
  {
    "kind": "question",
    "heading": "Your Turn: 5-Day Simulation Run",
    "question": "Map these 5 random numbers (00-99 table):",
    "question2": "05,  89,  64,  92,  58",
    "question2At": 405.92,
    "question3": "Find the simulated average daily demand.",
    "question3At": 415.02,
    "hold": {
      "start": 421.78,
      "end": 461.78,
      "dur": 40.0
    },
    "revealAt": 462.02,
    "answer": "05->10  |  89->40  |  64->30",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 472.92,
        "text": "92->40  |  58->30"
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
    "kind": "calcSum",
    "heading": "Theoretical Expected Value",
    "given": {
      "t": 500.88,
      "text": "E(X) = sum of (Demand x Probability) for Lucknow branch"
    },
    "steps": [
      {
        "t": 512.98,
        "text": "10x0.20 = 2   |   20x0.35 = 7",
        "tone": "teal"
      },
      {
        "t": 531.08,
        "text": "30x0.30 = 9   |   40x0.15 = 6",
        "tone": "teal"
      },
      {
        "t": 542.16,
        "text": "Expected Value = 2+7+9+6 = 24 pkts/day",
        "tone": "gold"
      }
    ],
    "t0": 500.88,
    "t1": 551.2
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
        "text": "Gives estimates, not exact optimal answers"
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
