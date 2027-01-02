window.ABM_C10_CHAPTERS = window.ABM_C10_CHAPTERS || {};
window.ABM_C10_CHAPTERS[4] = [
  {
    "t0": 590.455,
    "kind": "cards",
    "heading": "Case Study · Vidarbha Cotton Yarns",
    "cards": [
      {
        "t": 590.455,
        "label": "FILE 1 · STAGES",
        "big": "120d Gross",
        "sub": "Three borrower files",
        "subStages": [
          {
            "t": 601.855,
            "text": "RM25 · WIP10 · FG15"
          },
          {
            "t": 612.835,
            "text": "Debtors 70d · Cr 30d"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 616.975,
        "label": "WORKING CAPITAL",
        "big": "₹180 Lakh",
        "sub": "Cost ₹720L · 360d yr",
        "subStages": [
          {
            "t": 626.495,
            "text": "Net 90d · 4 cycles"
          }
        ],
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 634.075,
    "kind": "question",
    "heading": "Case Q1 · Which Stage to Tighten First?",
    "question": "RM 25d · WIP 10d · FG 15d · Debtors 70d · Cr 30d",
    "question2": "Which single stage should Abhijit tighten first?",
    "question2At": 638.255,
    "hold": {
      "start": 643.205,
      "end": 650.205,
      "dur": 7
    },
    "revealAt": 650.635,
    "answer": "Debtors at 70 days",
    "answerStages": [
      {
        "t": 654.455,
        "text": "Over half of 120d gross cycle — frees most cash"
      }
    ]
  },
  {
    "t0": 663.315,
    "kind": "calcSum",
    "heading": "Case Q2 · Supplier Credit Cut 30d → 15d",
    "given": {
      "t": 663.315,
      "text": "Cost ₹720L · Old Net 90d (₹180L) · Cr 30d → 15d",
      "stages": []
    },
    "hold": {
      "start": 676.065,
      "end": 696.065,
      "dur": 20,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 696.315,
        "text": "New Net Cycle = 90 + 15 = 105 days",
        "tone": "neutral"
      },
      {
        "t": 707.215,
        "text": "720 × 105 ÷ 360",
        "tone": "teal"
      },
      {
        "t": 713.235,
        "text": "New WC = ₹210 Lakh",
        "tone": "teal"
      },
      {
        "t": 715.535,
        "text": "Extra WC = 210 − 180 = ₹30 Lakh",
        "tone": "gold"
      }
    ],
    "prompt": {
      "t": 672.415,
      "text": "How much EXTRA working capital needed?",
      "until": 696.315
    }
  },
  {
    "t0": 720.735,
    "kind": "question",
    "heading": "Case Q3 · Dairy vs Jeweller & Shipyard",
    "question": "Dairy = 5 days · Jeweller / Shipyard = months",
    "question2": "Does a longer cycle always mean bad management?",
    "question2At": 730.995,
    "hold": {
      "start": 734.825,
      "end": 739.825,
      "dur": 5
    },
    "revealAt": 740.155,
    "answer": "No — compare against industry peers",
    "answerStages": [
      {
        "t": 741.155,
        "text": "Nature of trade sets the normal cycle"
      }
    ]
  },
  {
    "t0": 753.015,
    "kind": "question",
    "heading": "Case Q4 · Misleading 2 : 1 Current Ratio",
    "question": "CA ₹200L · CL ₹100L (2 : 1 Current Ratio)",
    "question2": "Cheques bouncing · ₹140L stock dead for 2 yrs",
    "question2At": 765.495,
    "question3": "Why is that 2 : 1 Current Ratio misleading?",
    "question3At": 772.235,
    "hold": {
      "start": 774.665,
      "end": 781.665,
      "dur": 7
    },
    "revealAt": 782.055,
    "answer": "Dead stock inflates CA without cash",
    "answerStages": [
      {
        "t": 787.475,
        "text": "Real CA = ₹60L vs ₹100L short-term dues"
      }
    ]
  },
  {
    "t0": 798.755,
    "kind": "calcSum",
    "heading": "Case Q5 · Max Extra Short-Term Borrowing",
    "given": {
      "t": 798.755,
      "text": "CA ₹250L · CL ₹150L · Min CR = 1.25 : 1",
      "stages": [
        {
          "t": 802.546,
          "text": "Keep Current Ratio ≥ 1.25 : 1"
        }
      ]
    },
    "hold": {
      "start": 820.565,
      "end": 840.565,
      "dur": 20,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 840.835,
        "text": "Max CL = 250 ÷ 1.25 = ₹200 Lakh",
        "tone": "teal"
      },
      {
        "t": 848.855,
        "text": "Max Extra = 200 − 150 = ₹50 Lakh",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 840.835,
      "presses": [
        {
          "t": 840.835,
          "k": "2"
        },
        {
          "t": 841.064,
          "k": "5"
        },
        {
          "t": 841.293,
          "k": "0"
        },
        {
          "t": 841.523,
          "k": "÷"
        },
        {
          "t": 841.752,
          "k": "1"
        },
        {
          "t": 841.981,
          "k": "."
        },
        {
          "t": 842.211,
          "k": "2"
        },
        {
          "t": 842.44,
          "k": "5"
        },
        {
          "t": 842.669,
          "k": "="
        }
      ]
    },
    "prompt": {
      "t": 813.895,
      "text": "Max extra short-term borrowing = ?",
      "until": 840.835
    }
  }
];
