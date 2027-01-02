window.ABM_A11_CHAPTERS = window.ABM_A11_CHAPTERS || {};
window.ABM_A11_CHAPTERS[1] = [
  {
    "kind": "cards",
    "heading": "Two Counting Problems at the Branch",
    "cards": [
      {
        "t": 0.5,
        "label": "",
        "big": "One Trial",
        "tone": "gold",
        "sub": "Basic calculator beside notebook",
        "sub2": "Yes-or-no trial: pays EMI or not",
        "sub2At": 6.04,
        "sub3": "Variance = p × q (yes × no)",
        "sub3At": 12.5
      },
      {
        "t": 23.6,
        "label": "",
        "big": "Fixed Batch",
        "tone": "teal",
        "sub": "10 independent loans in a row",
        "sub2": "Binomial: fixed yes-or-no trials",
        "sub2At": 53.3
      },
      {
        "t": 39.54,
        "label": "",
        "big": "Open Window",
        "tone": "gold",
        "sub": "Lobby ATM: avg 3 breakdowns/day",
        "sub2": "Poisson: rare events, fixed window",
        "sub2At": 63.62
      }
    ],
    "t0": 0,
    "t1": 70.4,
    "hold": {
      "start": 35.26,
      "end": 39.26,
      "dur": 4.0
    }
  },
  {
    "kind": "cards",
    "heading": "Alka's Fixed Loan Batch",
    "cards": [
      {
        "t": 70.4,
        "label": "",
        "big": "B I N S",
        "tone": "gold",
        "sub": "Ten loans: count fixed upfront",
        "sub2": "Four conditions for Binomial",
        "sub2At": 74.0,
        "sub3": "Remember the letters B, I, N, S",
        "sub3At": 77.2
      }
    ],
    "t0": 70.4,
    "t1": 81.1
  },
  {
    "kind": "list",
    "heading": "Four Binomial Conditions: B I N S",
    "items": [
      {
        "t": 81.1,
        "text": "B - Binary: two outcomes (success / failure)",
        "tone": "gold"
      },
      {
        "t": 94.32,
        "text": "I - Independent: one loan does not affect next",
        "tone": "teal"
      },
      {
        "t": 101.6,
        "text": "N - Number fixed: trial count n known upfront",
        "tone": "coral"
      },
      {
        "t": 110.86,
        "text": "S - Same p: constant p, and q = 1 − p",
        "tone": "gold"
      }
    ],
    "t0": 81.1,
    "t1": 122.5
  },
  {
    "kind": "cards",
    "heading": "Binomial Probability Formula",
    "cards": [
      {
        "t": 122.5,
        "label": "",
        "big": "P(X = r)",
        "tone": "gold",
        "sub": "P(X = r) = nCr × p^r × q^(n − r)",
        "sub2": "nCr = ways r successes land in n",
        "sub2At": 136.84,
        "sub3": "Basic calculator: no power key",
        "sub3At": 150.8
      }
    ],
    "t0": 122.5,
    "t1": 157.86
  },
  {
    "kind": "question",
    "heading": "Your Turn: Exactly Two Defaults",
    "question": "n = 5 loans, p = 0.10 default, q = 0.90",
    "question2": "Find P(X = 2): exactly 2 loans default?",
    "question2At": 173.56,
    "hold": {
      "start": 178.31,
      "end": 203.31,
      "dur": 25.0
    },
    "revealAt": 203.66,
    "answer": "Step 1: 5C2 = (5 × 4) ÷ 2 = 10",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 211.46,
        "text": "Step 2: 0.10 × 0.10 = 0.01"
      },
      {
        "t": 221.42,
        "text": "10 × 0.01 = 0.10"
      },
      {
        "t": 226.52,
        "text": "Step 3: 0.90 × 0.90 × 0.90 = 0.729"
      },
      {
        "t": 238.22,
        "text": "Step 4: 0.10 × 0.729 = 0.0729 (7.29%)"
      }
    ],
    "t0": 157.86,
    "t1": 248.56
  },
  {
    "kind": "question",
    "heading": "Complement Rule: At Least One",
    "question": "Same batch (n = 5, p = 0.10, q = 0.90)",
    "question2": "Find P(X ≥ 1): at least one default?",
    "question2At": 255.96,
    "hold": {
      "start": 258.1,
      "end": 283.1,
      "dur": 25.0
    },
    "revealAt": 283.36,
    "answer": "P(at least 1) = 1 − P(0)",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 291.0,
        "text": "P(0) = 5C0 × 0.10⁰ × 0.90⁵ = 0.90⁵"
      },
      {
        "t": 299.34,
        "text": "0.90⁵ = 0.59049"
      },
      {
        "t": 308.38,
        "text": "P(≥ 1) = 1 − 0.59049 = 0.4095"
      }
    ],
    "t0": 248.56,
    "t1": 320.34
  },
  {
    "kind": "question",
    "heading": "At Most One Default: P(X ≤ 1)",
    "question": "Same batch (n = 5, p = 0.10, q = 0.90)",
    "question2": "Find P(X ≤ 1): at most one default?",
    "question2At": 324.68,
    "hold": {
      "start": 328.94,
      "end": 358.94,
      "dur": 30.0
    },
    "revealAt": 359.22,
    "answer": "Never forget zero!",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 360.8,
        "text": "P(X ≤ 1) = P(0) + P(1)"
      },
      {
        "t": 365.58,
        "text": "P(1) = 5 × 0.10 × 0.6561 = 0.32805"
      },
      {
        "t": 387.0,
        "text": "0.59049 + 0.32805 = 0.91854 (0.9185)"
      }
    ],
    "t0": 320.34,
    "t1": 397.12
  },
  {
    "kind": "question",
    "heading": "Your Turn: Four-Loan Batch",
    "question": "n = 4 loans, p = 0.20 late, q = 0.80 timely",
    "question2": "Find P(0), P(≥ 1), P(1), and P(≤ 1)?",
    "question2At": 405.48,
    "hold": {
      "start": 414.2,
      "end": 444.2,
      "dur": 30.0
    },
    "revealAt": 444.4,
    "answer": "0.80 × 0.80 = 0.64",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 456.5,
        "text": "P(0) = 0.64 × 0.64 = 0.4096"
      },
      {
        "t": 464.5,
        "text": "P(≥ 1) = 1 − 0.4096 = 0.5904"
      },
      {
        "t": 476.24,
        "text": "P(1) = 4 × 0.20 × 0.512 = 0.4096"
      },
      {
        "t": 478.88,
        "text": "P(≤ 1) = 0.4096 + 0.4096 = 0.8192"
      }
    ],
    "t0": 397.12,
    "t1": 486.18
  },
  {
    "kind": "cards",
    "heading": "Binomial Mean, Variance and SD",
    "cards": [
      {
        "t": 499.96,
        "label": "",
        "big": "Formulas",
        "tone": "gold",
        "sub": "Mean = n × p; Variance = n × p × q",
        "sub2": "SD = √(n × p × q)",
        "sub2At": 511.52
      },
      {
        "t": 486.18,
        "label": "",
        "big": "n = 10, p = 0.2",
        "tone": "teal",
        "sub": "q = 1 − 0.20 = 0.80",
        "sub2": "Mean = 10 × 0.2 = 2.00",
        "sub2At": 521.5,
        "sub3": "Variance = 2 × 0.8 = 1.60",
        "sub3At": 526.6,
        "sub4": "SD = √1.60 = 1.2649",
        "sub4At": 533.2
      },
      {
        "t": 536.42,
        "label": "",
        "big": "Var < Mean",
        "tone": "coral",
        "sub": "Var = Mean × q, and q < 1",
        "sub2": "Mean 5, Variance 6 is impossible",
        "sub2At": 551.12
      }
    ],
    "t0": 486.18,
    "t1": 561.1
  },
  {
    "kind": "question",
    "heading": "Reverse Problem: Recover q, p and n",
    "question": "Variance = Mean × q",
    "hold": {
      "start": 575.74,
      "end": 579.74,
      "dur": 4.0
    },
    "revealAt": 580.04,
    "answer": "Example: Mean = 6, Variance = 4.2",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 590.7,
        "text": "q = Variance ÷ Mean = 4.2 ÷ 6 = 0.70"
      },
      {
        "t": 599.74,
        "text": "p = 1 − q = 1 − 0.70 = 0.30"
      },
      {
        "t": 608.1,
        "text": "n = Mean ÷ p = 6 ÷ 0.30 = 20 loans"
      },
      {
        "t": 617.1,
        "text": "Check: 20 × 0.30 = 6; 6 × 0.70 = 4.2"
      }
    ],
    "t0": 561.1,
    "t1": 624.74,
    "question2": "Given only Mean and Variance: find q, p, n?",
    "question2At": 568.1
  },
  {
    "kind": "question",
    "heading": "Your Turn: Find q, p and n",
    "question": "Binomial Mean = 8, Variance = 4.8. Find q, p, n?",
    "hold": {
      "start": 634.34,
      "end": 649.34,
      "dur": 15.0
    },
    "revealAt": 649.68,
    "answer": "q = 4.8 ÷ 8 = 0.60",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 656.0,
        "text": "p = 1 − 0.60 = 0.40"
      },
      {
        "t": 660.7,
        "text": "n = 8 ÷ 0.40 = 20"
      },
      {
        "t": 665.6,
        "text": "Check: 20 × 0.40 × 0.60 = 4.8"
      }
    ],
    "t0": 624.74,
    "t1": 671.4
  },
  {
    "kind": "cards",
    "heading": "Binomial Mode: m = (n + 1) × p",
    "cards": [
      {
        "t": 671.4,
        "label": "",
        "big": "Non-Integer",
        "tone": "teal",
        "sub": "Mode = most likely count",
        "sub2": "Test number m = (n + 1) × p",
        "sub2At": 677.6,
        "sub3": "(10 + 1) × 0.20 = 2.2 → Mode 2",
        "sub3At": 692.0,
        "sub4": "(8 + 1) × 0.50 = 4.5 → Mode 4",
        "sub4At": 710.6
      },
      {
        "t": 721.4,
        "label": "",
        "big": "Exact Integer",
        "tone": "gold",
        "sub": "n = 11, p = 0.25 → (11 + 1) × 0.25 = 3",
        "sub2": "Bimodal: m − 1 and m → modes 2 and 3",
        "sub2At": 736.04,
        "sub3": "Decimal drops; integer keeps m − 1, m",
        "sub3At": 751.48
      }
    ],
    "t0": 671.4,
    "t1": 759.24
  },
  {
    "kind": "question",
    "heading": "Your Turn: Find the Mode",
    "question": "Binomial batch: n = 14, p = 0.40. Mode or modes?",
    "hold": {
      "start": 768.19,
      "end": 778.19,
      "dur": 10.0
    },
    "revealAt": 778.46,
    "answer": "(14 + 1) × 0.40 = 15 × 0.40 = 6 (exact)",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 786.32,
        "text": "Bimodal: two modes, 5 and 6"
      }
    ],
    "t0": 759.24,
    "t1": 800.16
  }
];
