window.ABM_A11_CHAPTERS = window.ABM_A11_CHAPTERS || {};
window.ABM_A11_CHAPTERS[2] = [
  {
    "kind": "list",
    "heading": "Poisson Distribution: Rare Events",
    "items": [
      {
        "t": 800.16,
        "text": "Rare independent events, constant rate λ",
        "tone": "gold"
      },
      {
        "t": 816.7,
        "text": "Mean = Variance = λ; SD = √λ",
        "tone": "teal"
      },
      {
        "t": 830.5,
        "text": "P(X = x) = e^(−λ) × λ^x ÷ x!",
        "tone": "coral"
      },
      {
        "t": 841.22,
        "text": "Shortcut: P(x) = P(x − 1) × λ ÷ x",
        "tone": "gold"
      }
    ],
    "t0": 800.16,
    "t1": 858.0
  },
  {
    "kind": "cards",
    "heading": "The Constant e in Poisson",
    "cards": [
      {
        "t": 858.0,
        "label": "",
        "big": "e = 2.718",
        "tone": "coral",
        "sub": "e is NOT an error term; e ≈ 2.718",
        "sub2": "Exam usually prints e^(−λ)",
        "sub2At": 867.84,
        "sub3": "If missing: 1 ÷ (2.718^λ)",
        "sub3At": 873.02
      }
    ],
    "t0": 858.0,
    "t1": 883.26
  },
  {
    "kind": "calcSum",
    "heading": "Worked Sum: ATM Breakdowns (λ = 3)",
    "given": {
      "t": 883.26,
      "text": "λ = 3/day, e⁻³ = 0.0498; SD, P(0), P(2), P(≤ 2)"
    },
    "steps": [
      {
        "t": 901.04,
        "text": "SD = √3 = 1.7321; P(0) = 0.0498",
        "tone": "teal"
      },
      {
        "t": 916.18,
        "text": "P(1) = 0.0498 × 3 = 0.1494",
        "tone": "teal"
      },
      {
        "t": 929.14,
        "text": "P(2) = 0.1494 × 3 ÷ 2 = 0.2241",
        "tone": "teal"
      },
      {
        "t": 944.87,
        "text": "P(≤ 2) = 0.0498+0.1494+0.2241 = 0.4233",
        "tone": "gold"
      }
    ],
    "t0": 883.26,
    "t1": 954.0
  },
  {
    "kind": "cards",
    "heading": "Quick Check of P(≤ 2)",
    "cards": [
      {
        "t": 954.0,
        "label": "",
        "big": "e⁻³ taken out",
        "tone": "teal",
        "sub": "1 + λ + λ² ÷ 2",
        "sub2": "1 + 3 + 4.5 = 8.5",
        "sub2At": 959.4,
        "sub3": "8.5 × 0.0498 = 0.4233",
        "sub3At": 966.0
      }
    ],
    "t0": 954.0,
    "t1": 971.6
  },
  {
    "kind": "question",
    "heading": "Your Turn: Helpdesk Errors",
    "question": "λ = 2 per shift, e⁻² = 0.1353",
    "question2": "Find P(1) and P(at least 1)?",
    "question2At": 983.32,
    "hold": {
      "start": 987.347,
      "end": 1002.35,
      "dur": 15.0
    },
    "revealAt": 1002.54,
    "answer": "P(1) = 0.1353 × 2 = 0.2706",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1009.5,
        "text": "P(≥ 1) = 1 − 0.1353 = 0.8647"
      }
    ],
    "t0": 971.6,
    "t1": 1022.36
  },
  {
    "kind": "question",
    "heading": "Time-Window Twist: Scale Lambda First",
    "question": "Hourly rate given, asked for 20 min or 6 hr?",
    "hold": {
      "start": 1032.897,
      "end": 1036.9,
      "dur": 4.0
    },
    "revealAt": 1037.14,
    "answer": "6 calls/hr, P(2) in 20 min, e⁻²=0.1353",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1051.74,
        "text": "Never divide probability; scale λ first"
      },
      {
        "t": 1058.48,
        "text": "New λ = 6 × 20 ÷ 60 = 2 calls/20 min"
      },
      {
        "t": 1068.86,
        "text": "P(2) = 0.1353 × 2 × 2 ÷ 2 = 0.2706"
      }
    ],
    "t0": 1022.36,
    "t1": 1081.8
  },
  {
    "kind": "question",
    "heading": "Your Turn: Scale Lambda",
    "question": "1 glitch per 2 hours; e⁻³ = 0.0498",
    "question2": "Find P(1 glitch) in a 6-hour banking day?",
    "question2At": 1087.36,
    "hold": {
      "start": 1096.107,
      "end": 1111.11,
      "dur": 15.0
    },
    "revealAt": 1111.27,
    "answer": "Scale λ: 1 × 6 ÷ 2 = 3 per 6-hour day",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1120.94,
        "text": "P(1) = 0.0498 × 3 = 0.1494"
      },
      {
        "t": 1129.72,
        "text": "Rule: scale λ first, then compute"
      }
    ],
    "t0": 1081.8,
    "t1": 1136.08
  },
  {
    "kind": "question",
    "heading": "Bridge: Poisson Approximation",
    "question": "What connects Binomial and Poisson?",
    "hold": {
      "start": 1142.057,
      "end": 1146.06,
      "dur": 4.0
    },
    "revealAt": 1146.34,
    "answer": "Large n, small p → set λ = n × p",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1153.6,
        "text": "0.99²⁰⁰ is painful by hand"
      },
      {
        "t": 1160.0,
        "text": "Poisson is easier and almost exact"
      }
    ],
    "t0": 1136.08,
    "t1": 1166.4
  },
  {
    "kind": "calcSum",
    "heading": "Bridge Sum: 200 Cheques",
    "given": {
      "t": 1166.4,
      "text": "n = 200 cheques, p = 0.01, e⁻² = 0.1353"
    },
    "steps": [
      {
        "t": 1179.46,
        "text": "λ = 200 × 0.01 = 2",
        "tone": "teal"
      },
      {
        "t": 1184.36,
        "text": "P(0) = 0.1353; P(1) = 0.2706",
        "tone": "teal"
      },
      {
        "t": 1200.4,
        "text": "P(≤ 1) = 0.1353 + 0.2706 = 0.4059",
        "tone": "teal"
      },
      {
        "t": 1208.0,
        "text": "P(≥ 2) = 1 − 0.4059 = 0.5941",
        "tone": "gold"
      }
    ],
    "t0": 1166.4,
    "t1": 1214.5
  },
  {
    "kind": "cards",
    "heading": "Two Spreads, Almost Identical",
    "cards": [
      {
        "t": 1214.5,
        "label": "",
        "big": "Binomial SD",
        "tone": "teal",
        "sub": "√(n × p × q)",
        "sub2": "√(200 × 0.01 × 0.99) = √1.98",
        "sub2At": 1220.0,
        "sub3": "= 1.4071",
        "sub3At": 1227.8
      },
      {
        "t": 1230.6,
        "label": "",
        "big": "Poisson SD",
        "tone": "gold",
        "sub": "√λ = √2",
        "sub2": "= 1.4142",
        "sub2At": 1235.2
      }
    ],
    "t0": 1214.5,
    "t1": 1239.12
  },
  {
    "kind": "question",
    "heading": "Your Turn: Debit Card Defects",
    "question": "n = 500 cards, p = 0.002, e⁻¹ = 0.3679",
    "question2": "Find P(0 defective cards)?",
    "question2At": 1252.76,
    "hold": {
      "start": 1256.087,
      "end": 1266.09,
      "dur": 10.0
    },
    "revealAt": 1266.48,
    "answer": "λ = 500 × 0.002 = 1",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1272.16,
        "text": "P(0) = e⁻¹ = 0.3679"
      }
    ],
    "t0": 1239.12,
    "t1": 1279.96
  },
  {
    "kind": "calcSum",
    "heading": "Large Lambda Shortcut: P(X = λ)",
    "given": {
      "t": 1279.96,
      "text": "λ = 100 visitors/day; find P(X = 100)"
    },
    "steps": [
      {
        "t": 1298.34,
        "text": "Shortcut: 1 ÷ √(2 × π × λ)",
        "tone": "teal"
      },
      {
        "t": 1312.24,
        "text": "2 × 3.1416 × 100 = 628.32",
        "tone": "teal"
      },
      {
        "t": 1317.24,
        "text": "√628.32 = 25.07",
        "tone": "teal"
      },
      {
        "t": 1320.5,
        "text": "1 ÷ 25.07 ≈ 0.04 (4% chance)",
        "tone": "gold"
      }
    ],
    "t0": 1279.96,
    "t1": 1328.34
  },
  {
    "kind": "cards",
    "heading": "Large Lambda: Spread on Normal Days",
    "cards": [
      {
        "t": 1328.34,
        "label": "",
        "big": "λ = 100",
        "tone": "teal",
        "sub": "Exam tip: pick option closest to 0.04",
        "sub2": "Bell curve estimates normal spread",
        "sub2At": 1335.72,
        "sub3": "SD = √100 = 10",
        "sub3At": 1345.0,
        "sub4": "95%: 100 ± 20 → 80 to 120",
        "sub4At": 1355.5
      }
    ],
    "t0": 1328.34,
    "t1": 1371.92
  },
  {
    "kind": "cards",
    "heading": "Shape: Skewness and Kurtosis",
    "cards": [
      {
        "t": 1371.92,
        "label": "",
        "big": "Binomial",
        "tone": "teal",
        "sub": "Skewness = lean; Kurtosis = peak sharpness",
        "sub2": "Skew = (q − p) ÷ √(npq); 0 if p = 0.5",
        "sub2At": 1384.1,
        "sub3": "Kurtosis β₂ = 3 + (1 − 6pq) ÷ npq",
        "sub3At": 1398.34
      },
      {
        "t": 1407.68,
        "label": "",
        "big": "Poisson",
        "tone": "gold",
        "sub": "Skew = 1 ÷ √λ (always > 0)",
        "sub2": "Positively skewed; less as λ grows",
        "sub2At": 1418.34,
        "sub3": "Kurtosis β₂ = 3 + 1 ÷ λ",
        "sub3At": 1423.62
      }
    ],
    "t0": 1371.92,
    "t1": 1429.4
  },
  {
    "kind": "cards",
    "heading": "Numbers Check: λ = 4",
    "cards": [
      {
        "t": 1429.4,
        "label": "",
        "big": "Poisson, λ = 4",
        "tone": "gold",
        "sub": "√4 = 2",
        "sub2": "Skewness = 1 ÷ 2 = 0.50",
        "sub2At": 1435.1,
        "sub3": "β₂ = 3 + 1 ÷ 4 = 3.25",
        "sub3At": 1441.1
      }
    ],
    "t0": 1429.4,
    "t1": 1445.88
  },
  {
    "kind": "question",
    "heading": "Branch Audit 1: Microloan Spread",
    "question": "Audit sheet: 100 independent microloans",
    "question2": "p = 0.40 repeat, q = 0.60 first-time",
    "question2At": 1463.7,
    "hold": {
      "start": 1476.226,
      "end": 1496.23,
      "dur": 20.0
    },
    "revealAt": 1496.6,
    "answer": "Variance = 100 × 0.40 × 0.60 = 24",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 1503.6,
        "text": "SD = √24 = 4.8990"
      }
    ],
    "t0": 1445.88,
    "t1": 1509.04,
    "question3": "Variance and SD of repeat borrowers?",
    "question3At": 1471.0
  }
];
