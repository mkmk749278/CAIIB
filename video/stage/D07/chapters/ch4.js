window.D07_CHAPTERS = window.D07_CHAPTERS || {};
window.D07_CHAPTERS[4] = [
  {
    "t0": 683.8,
    "kind": "question",
    "heading": "Aggregating Economic Capital",
    "question": "Can South Bank just add Corp + Retail cap?",
    "questionAt": 684.0,
    "options": [
      {
        "t": 687.5,
        "text": "Yes, always add them",
        "correct": false
      },
      {
        "t": 689.2,
        "text": "Only if correlation \u03c1 = +1",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "hold": {
      "start": 691.197,
      "end": 694.197,
      "dur": 3.0
    },
    "revealAt": 694.4,
    "answer": "Only if \u03c1 = +1",
    "answer2": "Otherwise total is smaller",
    "answer2At": 701.4,
    "answerTone": "teal"
  },
  {
    "t0": 703.4,
    "kind": "cards",
    "heading": "Combining Risk Capital \u00b7 2 Rules",
    "cards": [
      {
        "t": 703.6,
        "label": "Step 1 \u00b7 Align",
        "big": "Same Base",
        "sub": "Horizon & confidence",
        "tone": "teal"
      },
      {
        "t": 709.3,
        "label": "Step 2 \u00b7 Combine",
        "big": "Allow \u03c1",
        "sub": "Allow for correlation",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 711.9,
    "kind": "calcSum",
    "heading": "Square-Root Capital \u00b7 \u03c1 = 0",
    "given": {
      "t": 712.1,
      "text": "\u221a(C\u2081\u00b2 + C\u2082\u00b2 + 2\u03c1C\u2081C\u2082)",
      "text2": "Right-angle triangle rule",
      "text2At": 717.5,
      "text3": "Corp \u20b960 cr \u00b7 Retail \u20b980 cr",
      "text3At": 723.8
    },
    "calc": {
      "t": 733.5,
      "presses": [
        {
          "t": 733.8,
          "k": "3"
        },
        {
          "t": 734.2,
          "k": "6"
        },
        {
          "t": 734.6,
          "k": "0"
        },
        {
          "t": 735.0,
          "k": "0"
        },
        {
          "t": 735.6,
          "k": "+"
        },
        {
          "t": 736.2,
          "k": "6"
        },
        {
          "t": 736.6,
          "k": "4"
        },
        {
          "t": 737.0,
          "k": "0"
        },
        {
          "t": 737.4,
          "k": "0"
        },
        {
          "t": 741.4,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 726.8,
        "text": "At \u03c1 = +1: 60 + 80 = \u20b9140 cr",
        "tone": "coral"
      },
      {
        "t": 733.5,
        "text": "At \u03c1 = 0: 3,600 + 6,400 = 10,000",
        "tone": "gold"
      },
      {
        "t": 743.8,
        "text": "\u221a10,000 = \u20b9100 cr",
        "text2": "140 \u2212 100 = \u20b940 cr saved",
        "text2At": 746.5,
        "text3": "\u20b940 cr = diversification benefit",
        "text3At": 750.8,
        "tone": "teal"
      },
      {
        "t": 753.2,
        "text": "Don't forget \u221a or average to 70!",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 758.9,
    "kind": "calcSum",
    "heading": "Concentration Rises \u00b7 \u03c1 = 0.5",
    "given": {
      "t": 759.1,
      "text": "Same profit \u00b7 \u03c1 rises to 0.5"
    },
    "calc": {
      "t": 765.8,
      "presses": [
        {
          "t": 766.0,
          "k": "1"
        },
        {
          "t": 766.4,
          "k": "0"
        },
        {
          "t": 766.8,
          "k": "0"
        },
        {
          "t": 767.2,
          "k": "0"
        },
        {
          "t": 767.6,
          "k": "0"
        },
        {
          "t": 768.4,
          "k": "+"
        },
        {
          "t": 769.2,
          "k": "4"
        },
        {
          "t": 769.6,
          "k": "8"
        },
        {
          "t": 770.0,
          "k": "0"
        },
        {
          "t": 770.4,
          "k": "0"
        },
        {
          "t": 772.0,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 765.7,
        "text": "2 \u00d7 0.5 \u00d7 60 \u00d7 80 = 4,800",
        "tone": "gold"
      },
      {
        "t": 771.5,
        "text": "10,000 + 4,800 = 14,800",
        "tone": "gold"
      },
      {
        "t": 775.2,
        "text": "\u221a14,800 = \u20b9121.66 cr",
        "text2": "Same profit \u2192 \u20b9121.66 cr cap!",
        "text2At": 779.5,
        "tone": "coral"
      },
      {
        "t": 785.5,
        "text": "Stress test: drop benefit, add",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 793.3,
    "kind": "calcSum",
    "heading": "Your Turn \u00b7 Agri & MSME (\u03c1 = 0)",
    "given": {
      "t": 793.5,
      "text": "Agri \u20b930 cr \u00b7 MSME \u20b940 cr \u00b7 \u03c1 = 0"
    },
    "prompt": {
      "t": 801.5,
      "text": "What is total economic capital?",
      "until": 819.8
    },
    "hold": {
      "start": 804.747,
      "end": 819.747,
      "dur": 15.0
    },
    "calc": {
      "t": 820.1,
      "presses": [
        {
          "t": 820.3,
          "k": "9"
        },
        {
          "t": 820.7,
          "k": "0"
        },
        {
          "t": 821.1,
          "k": "0"
        },
        {
          "t": 821.6,
          "k": "+"
        },
        {
          "t": 822.0,
          "k": "1"
        },
        {
          "t": 822.4,
          "k": "6"
        },
        {
          "t": 822.8,
          "k": "0"
        },
        {
          "t": 823.2,
          "k": "0"
        },
        {
          "t": 823.8,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 820.1,
        "text": "900 + 1,600 = 2,500",
        "tone": "gold"
      },
      {
        "t": 824.0,
        "text": "\u221a2,500 = \u20b950 cr",
        "text2": "\u20b950 cr (\u20b920 cr saved!)",
        "text2At": 826.4,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 828.2,
    "kind": "cards",
    "heading": "Pillar 2 \u00b7 Supervisory Review & ICAAP",
    "cards": [
      {
        "t": 828.4,
        "label": "Board-Approved",
        "big": "ICAAP",
        "sub": "Reviewed \u2265 yearly",
        "sub2": "Beyond Pillar 1",
        "sub2At": 838.0,
        "tone": "teal"
      },
      {
        "t": 841.5,
        "label": "Allocation Rule",
        "big": "By Risk",
        "sub": "Not by asset size",
        "sub2": "Each line's risk",
        "sub2At": 844.5,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 848.0,
    "kind": "question",
    "heading": "Quick Check \u00b7 Correlation Effect",
    "question": "As \u03c1 moves to +1, diversification benefit?",
    "questionAt": 848.2,
    "options": [
      {
        "t": 851.5,
        "text": "Grows larger",
        "correct": false
      },
      {
        "t": 852.6,
        "text": "Shrinks to zero",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "hold": {
      "start": 854.157,
      "end": 857.157,
      "dur": 3.0
    },
    "revealAt": 857.4,
    "answer": "Shrinks to nothing \u2014 losses arrive together",
    "answerTone": "teal"
  }
];
