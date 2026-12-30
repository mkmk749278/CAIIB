window.D04_CHAPTERS = window.D04_CHAPTERS || {};
window.D04_CHAPTERS[3] = [
  {
    "t0": 496.1,
    "kind": "question",
    "heading": "ECGC Cover \u00b7 Sub-Standard Export Loan",
    "question": "ECGC on Sub-Std loan?",
    "questionAt": 496.3,
    "options": [
      {
        "t": 506.0,
        "text": "Yes, cuts now",
        "correct": false
      },
      {
        "t": 509.5,
        "text": "No, Doubtful only",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "hold": {
      "start": 513.01,
      "end": 516.01,
      "dur": 3.0
    },
    "revealAt": 516.3,
    "answer": "No \u2014 ECGC counts in Doubtful only",
    "answerTone": "teal",
    "question2": "Export loan, sub-standard, with ECGC cover",
    "question2At": 499.87,
    "question3": "Does ECGC cover cut provision now?",
    "question3At": 511.59,
    "answer2": "ECGC cover: only once Doubtful",
    "answer2At": 523.73
  },
  {
    "t0": 527.2,
    "kind": "cards",
    "heading": "ECGC vs CGTMSE \u00b7 Know the Difference",
    "cards": [
      {
        "t": 527.4,
        "label": "ECGC (Export)",
        "big": "Doubtful",
        "sub": "Only in D1/D2/D3",
        "sub2": "Zero in SS / Loss",
        "sub2At": 552.2,
        "tone": "gold"
      },
      {
        "t": 534.0,
        "label": "CGTMSE (MSME)",
        "big": "Any NPA",
        "sub": "SS, D1-D3 & Loss",
        "sub2": "Any NPA stage",
        "sub2At": 537.1,
        "tone": "teal",
        "sub3": "Rest is provided",
        "sub3At": 542.8,
        "sub4": "16L \u00d7 15% = 2.4L",
        "sub4At": 544.5
      }
    ]
  },
  {
    "t0": 560.2,
    "kind": "cards",
    "heading": "Harder File \u00b7 MSME D2 with Suspense",
    "cards": [
      {
        "t": 560.4,
        "label": "Balance",
        "big": "\u20b960L",
        "sub": "D2 \u00b7 75% CGTMSE",
        "sub2": "\u20b94L Int Suspense",
        "sub2At": 572.0,
        "tone": "gold"
      },
      {
        "t": 577.8,
        "label": "Suspense",
        "big": "Not Income",
        "sub": "Charged, unpaid",
        "sub2": "Deducted first",
        "sub2At": 582.5,
        "tone": "muted"
      },
      {
        "t": 586.4,
        "label": "Security",
        "big": "\u20b920L Book",
        "sub": "\u221225% haircut",
        "sub2": "\u2212\u20b91L sale cost",
        "sub2At": 591.0,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 595.1,
    "kind": "trap",
    "heading": "Suspense Trap \u00b7 Never Count as Provision",
    "myth": {
      "t": 595.3,
      "label": "Wrong Instinct",
      "body": "Count \u20b94L interest suspense as provision",
      "tone": "coral",
      "body2": "That is the trap",
      "body2At": 600.97,
      "strikeAt": 608.25
    },
    "truth": {
      "t": 603.1,
      "label": "Correct Order",
      "body": "Deduct \u20b94L from balance first \u2192 \u20b956L net",
      "tone": "teal",
      "body2": "₹60L − ₹4L = ₹56L",
      "body2At": 606.09
    }
  },
  {
    "t0": 610.6,
    "kind": "calcSum",
    "heading": "Step-by-Step \u00b7 Suspense \u2192 Security \u2192 Cover",
    "given": {
      "t": 610.8,
      "text": "Net \u20b956L \u00b7 Sec \u20b914L",
      "text2": "Never put the cover on the full ₹60L",
      "text2At": 635.79,
      "text3": "Cover works on the unsecured ₹42L",
      "text3At": 638.95
    },
    "steps": [
      {
        "t": 611.2,
        "text": "20 \u2212 5 \u2212 1 = \u20b914L",
        "tone": "teal",
        "text2": "Realisable \u20b914L",
        "text2At": 612.89
      },
      {
        "t": 618.5,
        "text": "No RBI haircut %",
        "tone": "muted",
        "text2": "Realistic value",
        "text2At": 623.29
      },
      {
        "t": 627.7,
        "text": "56 \u2212 14 = \u20b942L",
        "tone": "gold",
        "text2": "Security first",
        "text2At": 629.51,
        "text3": "\u20b942L unsecured",
        "text3At": 631.91
      },
      {
        "t": 642.0,
        "text": "75% = \u20b931.5L",
        "tone": "teal",
        "text2": "0% on cover",
        "text2At": 646.35
      }
    ]
  },
  {
    "t0": 648.6,
    "kind": "calcSum",
    "heading": "Final Provision \u00b7 Uncovered + Secured",
    "given": {
      "t": 648.8,
      "text": "Uncov \u20b910.5L @100% + Sec \u20b914L @40%"
    },
    "calc": {
      "t": 658.5,
      "presses": [
        {
          "t": 658.7,
          "k": "1"
        },
        {
          "t": 659.1,
          "k": "4"
        },
        {
          "t": 659.6,
          "k": "\u00d7"
        },
        {
          "t": 660.0,
          "k": "0"
        },
        {
          "t": 660.4,
          "k": "."
        },
        {
          "t": 660.8,
          "k": "4"
        },
        {
          "t": 661.4,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 649.0,
        "text": "Uncovered: 42 \u2212 31.5 = \u20b910.5L",
        "tone": "coral"
      },
      {
        "t": 656.4,
        "text": "Secured D2: 14 \u00d7 40% = \u20b95.6L",
        "tone": "gold"
      },
      {
        "t": 663.6,
        "text": "Total: 10.5 + 5.6 = \u20b916.1L",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 668.3,
    "kind": "calcSum",
    "heading": "Erosion Twist \u00b7 Security Drops to \u20b94L",
    "given": {
      "t": 668.5,
      "text": "\u20b94L < 10% of \u20b960L (\u20b96L) \u2192 Loss!",
      "text2": "Security would fetch only ₹4L",
      "text2At": 670.67
    },
    "steps": [
      {
        "t": 674.9,
        "text": "4L < 6L (10%) \u2192 Security ignored",
        "tone": "coral",
        "text2": "10% of ₹60L = ₹6L, and ₹4L is below it",
        "text2At": 680.4,
        "text3": "Security ignored: straight to Loss",
        "text3At": 690.51
      },
      {
        "t": 695.9,
        "text": "All \u20b956L unsec \u00b7 75% CGTMSE = \u20b942L",
        "tone": "gold"
      },
      {
        "t": 701.5,
        "text": "Uncovered \u20b914L @ 100% = \u20b914L",
        "tone": "teal"
      },
      {
        "t": 706.6,
        "text": "ECGC = \u20b90 on Loss (Doubtful only!)",
        "tone": "coral",
        "text2": "The whole balance is provided",
        "text2At": 713.39
      }
    ]
  },
  {
    "t0": 715.4,
    "kind": "trap",
    "heading": "Exam Warning \u00b7 Ignore LGD Today",
    "myth": {
      "t": 715.6,
      "label": "Distractor",
      "body": "LGD (Loss Given Default) in provision sum",
      "tone": "coral",
      "body2": "LGD: not in today's provision sums",
      "body2At": 717.53
    },
    "truth": {
      "t": 721.9,
      "label": "Rule",
      "body": "LGD belongs to ECL (Apr 2027) \u2014 never now",
      "tone": "teal",
      "body2": "Your paper: no LGD in a provision sum",
      "body2At": 727.61
    }
  },
  {
    "t0": 731.8,
    "kind": "calcSum",
    "heading": "Your Turn \u00b7 Export Loan D1 + ECGC",
    "given": {
      "t": 732.0,
      "text": "\u20b950L \u00b7 \u20b92L Susp \u00b7 D1 \u00b7 \u20b918L \u00b7 50%",
      "text2": "Suspense, then security, then cover",
      "text2At": 781.85
    },
    "prompt": {
      "t": 740.5,
      "text": "Work out the total provision",
      "until": 759.0,
      "text2": "Work out the provision",
      "text2At": 742.73
    },
    "hold": {
      "start": 743.919,
      "end": 758.919,
      "dur": 15.0
    },
    "steps": [
      {
        "t": 759.3,
        "text": "50 \u2212 2 = \u20b948L \u00b7 48 \u2212 18 = \u20b930L",
        "tone": "gold",
        "text2": "48 − 18 = ₹30L; cover takes half: ₹15L",
        "text2At": 761.35
      },
      {
        "t": 764.5,
        "text": "50% ECGC = \u20b915L \u2192 \u20b915L @ 100%",
        "tone": "coral"
      },
      {
        "t": 769.2,
        "text": "Sec D1: 18 \u00d7 25% = \u20b94.5L",
        "tone": "teal"
      },
      {
        "t": 773.8,
        "text": "Total = \u20b919.5L (Suspense first!)",
        "tone": "teal",
        "text2": "Total ₹19.5L",
        "text2At": 774.85,
        "text3": "Got ₹20.5L? Suspense was left in",
        "text3At": 777.49
      }
    ]
  }
];
