window.ABM_A04_CHAPTERS = window.ABM_A04_CHAPTERS || {};
window.ABM_A04_CHAPTERS[3] = [
  {
    "t0": 665.812,
    "kind": "cards",
    "heading": "Grouped Geometric Mean",
    "cards": [
      {
        "t": 678.952,
        "title": "Direct Powers",
        "body": "GM = (x₁^f₁ · x₂^f₂ · …)^(1/N), N = Σf",
        "tone": "gold"
      },
      {
        "t": 702.932,
        "title": "Log Formula",
        "body": "GM = antilog( Σ f·log x ÷ N )",
        "tone": "teal"
      }
    ],
    "beats": [
      670.592,
      677.182,
      682.192,
      694.202,
      706.772,
      717.292
    ]
  },
  {
    "t0": 724.092,
    "kind": "calcSum",
    "heading": "Worked Grouped GM · N = 6",
    "given": {
      "t": 724.092,
      "text": "x: 2 (f=2)  ·  4 (f=3)  ·  8 (f=1)"
    },
    "steps": [
      {
        "t": 737.452,
        "text": "N = 2 + 3 + 1 = 6   ·   2²=4, 4³=64, 8¹=8",
        "tone": "teal"
      },
      {
        "t": 760.532,
        "text": "Product = 4 × 64 × 8 = 2,048",
        "tone": "teal"
      },
      {
        "t": 784.572,
        "text": "6th root (12-press) = 3.57  (exact 3.56 < AM 4)",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 760.532,
      "presses": [
        {
          "t": 760.532,
          "k": "4"
        },
        {
          "t": 760.982,
          "k": "×"
        },
        {
          "t": 761.432,
          "k": "6"
        },
        {
          "t": 761.882,
          "k": "4"
        },
        {
          "t": 762.332,
          "k": "×"
        },
        {
          "t": 762.782,
          "k": "8"
        },
        {
          "t": 763.232,
          "k": "="
        }
      ]
    },
    "beats": [
      725.202,
      730.892,
      736.202,
      741.042,
      747.252,
      751.344,
      755.264,
      758.761,
      764.402,
      776.622,
      790.162,
      801.932
    ]
  },
  {
    "t0": 808.272,
    "kind": "cards",
    "heading": "Two Grouped-GM Variations",
    "cards": [
      {
        "t": 808.272,
        "title": "Class Intervals (10–20)",
        "body": "Use class midpoint m in place of x",
        "tone": "teal"
      },
      {
        "t": 817.912,
        "title": "Printed Log Values",
        "body": "Sum (f × log x), divide by N, take antilog",
        "tone": "gold"
      }
    ],
    "beats": [
      809.902,
      813.852,
      816.862,
      820.372,
      826.602
    ]
  },
  {
    "t0": 829.912,
    "kind": "cards",
    "heading": "Where Geometric Mean Stops",
    "cards": [
      {
        "t": 829.912,
        "title": "Any Zero → GM = 0",
        "body": "Product collapses to 0, wiping out all data",
        "tone": "coral"
      },
      {
        "t": 851.912,
        "title": "Negative → Undefined",
        "body": "Even root of a negative product is not real",
        "tone": "coral"
      },
      {
        "t": 861.592,
        "title": "Why −10% Works",
        "body": "Add 1 first → +0.90; only ≤ −100% breaks GM",
        "tone": "teal"
      }
    ],
    "beats": [
      834.222,
      844.512,
      855.732,
      869.592,
      881.072
    ]
  },
  {
    "t0": 884.552,
    "kind": "question",
    "heading": "Your Turn · Grouped Geometric Mean",
    "question": "x = 1 (f=1),  x = 4 (f=2),  x = 16 (f=1). Find the GM.",
    "subPrompt": {
      "t": 887.552,
      "text": "Check total frequency N first!"
    },
    "hold": {
      "start": 902.192,
      "end": 917.192,
      "dur": 15.0
    },
    "revealAt": 917.432,
    "answer": "N = 4  ·  1¹ × 4² × 16¹ = 256",
    "answer2": "√256 = 16  →  √16 = 4 (exact)",
    "answer2At": 938.232,
    "answerTone": "gold",
    "beats": [
      886.012,
      891.632,
      898.722,
      917.722,
      920.812,
      927.515,
      933.255,
      940.102,
      945.562
    ]
  }
];
