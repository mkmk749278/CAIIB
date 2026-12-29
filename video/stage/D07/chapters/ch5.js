window.D07_CHAPTERS = window.D07_CHAPTERS || {};
window.D07_CHAPTERS[5] = [
  {
    "t0": 861.2,
    "kind": "calcSum",
    "heading": "Case Study \u00b7 Step 1: Total EL",
    "given": {
      "t": 861.4,
      "text": "2 desks + 1 distractor figure",
      "text2": "A: \u20b9500cr \u00b7 PD 2% \u00b7 LGD 50%",
      "text2At": 868.5,
      "text3": "B: \u20b9400cr \u00b7 PD 1.5% \u00b7 LGD 40%",
      "text3At": 877.5,
      "text4": "+ \u20b9100 cr G-Secs (spot trap!)",
      "text4At": 885.8
    },
    "prompt": {
      "t": 888.5,
      "text": "Find total expected loss",
      "until": 903.8
    },
    "hold": {
      "start": 891.717,
      "end": 903.717,
      "dur": 12.0
    },
    "calc": {
      "t": 908.0,
      "presses": [
        {
          "t": 908.3,
          "k": "5"
        },
        {
          "t": 909.0,
          "k": "+"
        },
        {
          "t": 909.8,
          "k": "2"
        },
        {
          "t": 910.4,
          "k": "."
        },
        {
          "t": 911.0,
          "k": "4"
        },
        {
          "t": 915.0,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 903.9,
        "text": "Skip G-Secs (0% default risk)",
        "tone": "coral"
      },
      {
        "t": 908.0,
        "text": "Desk A: 500 \u00d7 2% \u00d7 50% = \u20b95 cr",
        "tone": "gold"
      },
      {
        "t": 912.8,
        "text": "Desk B: 400 \u00d7 1.5% \u00d7 40% = \u20b92.4",
        "tone": "gold"
      },
      {
        "t": 918.7,
        "text": "Total EL = \u20b97.4 cr",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 920.8,
    "kind": "calcSum",
    "heading": "Case Study \u00b7 Step 2: Capital (\u03c1 = 0)",
    "given": {
      "t": 921.0,
      "text": "Desk A \u20b945 cr \u00b7 Desk B \u20b960 cr"
    },
    "prompt": {
      "t": 923.5,
      "text": "Total capital at \u03c1 = 0 & benefit?",
      "until": 940.2
    },
    "hold": {
      "start": 928.147,
      "end": 940.147,
      "dur": 12.0
    },
    "calc": {
      "t": 940.5,
      "presses": [
        {
          "t": 940.8,
          "k": "2"
        },
        {
          "t": 941.2,
          "k": "0"
        },
        {
          "t": 941.6,
          "k": "2"
        },
        {
          "t": 942.0,
          "k": "5"
        },
        {
          "t": 942.8,
          "k": "+"
        },
        {
          "t": 943.5,
          "k": "3"
        },
        {
          "t": 943.9,
          "k": "6"
        },
        {
          "t": 944.3,
          "k": "0"
        },
        {
          "t": 944.7,
          "k": "0"
        },
        {
          "t": 946.0,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 940.4,
        "text": "45\u00b2 + 60\u00b2 = 2,025 + 3,600",
        "tone": "gold"
      },
      {
        "t": 946.0,
        "text": "\u221a5,625 = \u20b975 cr",
        "tone": "teal"
      },
      {
        "t": 950.2,
        "text": "Benefit: 105 \u2212 75 = \u20b930 cr saved",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 954.8,
    "kind": "calcSum",
    "heading": "Case Study \u00b7 Step 3: Slowdown (\u03c1 = 0.5)",
    "given": {
      "t": 955.0,
      "text": "Slowdown lifts \u03c1 to 0.5"
    },
    "prompt": {
      "t": 959.0,
      "text": "How much MORE capital needed?",
      "until": 978.7
    },
    "hold": {
      "start": 963.657,
      "end": 978.657,
      "dur": 15.0
    },
    "calc": {
      "t": 979.0,
      "presses": [
        {
          "t": 979.3,
          "k": "5"
        },
        {
          "t": 979.7,
          "k": "6"
        },
        {
          "t": 980.1,
          "k": "2"
        },
        {
          "t": 980.5,
          "k": "5"
        },
        {
          "t": 981.2,
          "k": "+"
        },
        {
          "t": 981.9,
          "k": "2"
        },
        {
          "t": 982.3,
          "k": "7"
        },
        {
          "t": 982.7,
          "k": "0"
        },
        {
          "t": 983.1,
          "k": "0"
        },
        {
          "t": 985.0,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 978.9,
        "text": "2 \u00d7 0.5 \u00d7 45 \u00d7 60 = 2,700",
        "tone": "gold"
      },
      {
        "t": 984.5,
        "text": "5,625 + 2,700 = 8,325",
        "tone": "gold"
      },
      {
        "t": 988.2,
        "text": "\u221a8,325 = \u20b991.24 cr",
        "tone": "coral"
      },
      {
        "t": 992.2,
        "text": "Extra: 91.24 \u2212 75 = +\u20b916.24 cr",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 995.0,
    "kind": "question",
    "heading": "Case Study \u00b7 Step 4: Fair Metric",
    "question": "Compare desks fairly after allocation?",
    "questionAt": 995.2,
    "options": [
      {
        "t": 999.2,
        "text": "ROA",
        "correct": false
      },
      {
        "t": 1000.2,
        "text": "ROE",
        "correct": false
      },
      {
        "t": 1001.2,
        "text": "RAROC",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "hold": {
      "start": 1002.837,
      "end": 1006.837,
      "dur": 4.0
    },
    "revealAt": 1007.0,
    "answer": "RAROC \u2014 return vs capital its risk needs",
    "answerTone": "teal"
  }
];
