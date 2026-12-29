window.B07_CHAPTERS = window.B07_CHAPTERS || {};
window.B07_CHAPTERS[3] = [
  {
    "t0": 482.7,
    "kind": "cards",
    "heading": "General Market Risk · Rate Moves",
    "cards": [
      {
        "t": 486.96,
        "label": "Second Question",
        "big": "General Market Risk",
        "sub": "Price swing when economy rates move",
        "tone": "teal",
        "highlight": true
      }
    ],
    "hold": {
      "start": 491.51,
      "end": 494.51,
      "dur": 3.0
    }
  },
  {
    "t0": 494.82,
    "kind": "list",
    "heading": "Duration Formula · Sensitivity",
    "items": [
      {
        "t": 498.18,
        "label": "Duration",
        "body": "% price fall per +1% yield",
        "body2": "% price fall per +1% yield (MD)",
        "body2At": 505.52,
        "tone": "teal"
      },
      {
        "t": 510.34,
        "label": "Charge",
        "body": "Loss under prescribed yield shock",
        "body2": "MD × Δy × Market Value",
        "body2At": 516.4,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 523.48,
        "label": "% Price",
        "body": "Put minus sign in front",
        "body2": "Yield up → Price down",
        "body2At": 530.04,
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 532.26,
    "kind": "cards",
    "heading": "Assumed Yield Shock & 15 Bands",
    "cards": [
      {
        "t": 536.74,
        "label": "Short (≤ 1 yr)",
        "big": "Δy = 1.00%",
        "sub": "Full 1% shock",
        "sub2": "15 bands in 3 zones",
        "sub2At": 561.56,
        "sub3": "Zone 1: 4 bands",
        "sub3At": 565.82,
        "tone": "gold"
      },
      {
        "t": 569.46,
        "label": "Mid (1–3.6 yrs)",
        "big": "3 Bands",
        "sub": "Zone 2 · steps down",
        "sub2": "4 + 3 + 8 = 15 bands",
        "sub2At": 577.98,
        "tone": "teal"
      },
      {
        "t": 543.88,
        "label": "Long (> 7.3 yrs)",
        "big": "Δy = 0.60%",
        "sub": "Long rates swing less",
        "sub2": "Learn both ends",
        "sub2At": 555.04,
        "sub3": "Zone 3: 8 bands",
        "sub3At": 574.64,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 582.26,
    "kind": "cards",
    "heading": "Homework Bond · General Risk",
    "cards": [
      {
        "t": 584.36,
        "label": "GoI Bond (5 yrs)",
        "big": "₹100 cr · MD = 4",
        "sub": "5 years remaining life",
        "sub2": "Band 4.3–5.7y · Δy = 0.70%",
        "sub2At": 590.298,
        "sub3": "Find general market risk charge",
        "sub3At": 598.32,
        "tone": "gold",
        "highlight": true
      }
    ],
    "hold": {
      "start": 601.09,
      "end": 611.09,
      "dur": 10.0,
      "pauseSign": true
    }
  },
  {
    "t0": 611.46,
    "kind": "calcSum",
    "heading": "Worked · GoI Bond General Risk",
    "steps": [
      {
        "t": 611.46,
        "text": "100 × 4 = 400",
        "tone": "teal"
      },
      {
        "t": 616.376,
        "text": "400 × 0.007 = ₹2.80 cr",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 622.34,
        "text": "0% credit & 0% specific → still ₹2.8 cr!",
        "tone": "coral"
      }
    ],
    "calc": {
      "startAt": 611.46,
      "presses": [
        {
          "t": 611.46,
          "k": "1"
        },
        {
          "t": 612.331,
          "k": "0"
        },
        {
          "t": 613.202,
          "k": "0"
        },
        {
          "t": 614.073,
          "k": "×"
        },
        {
          "t": 614.944,
          "k": "4"
        },
        {
          "t": 615.815,
          "k": "×"
        },
        {
          "t": 616.685,
          "k": "0"
        },
        {
          "t": 617.556,
          "k": "."
        },
        {
          "t": 618.427,
          "k": "0"
        },
        {
          "t": 619.298,
          "k": "0"
        },
        {
          "t": 620.169,
          "k": "7"
        },
        {
          "t": 621.04,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 631.0,
    "kind": "question",
    "heading": "Long vs Short in Same Band",
    "question": "Long & short in same band cancel 100%?",
    "options": [
      {
        "t": 637.88,
        "text": "Yes",
        "correct": false
      },
      {
        "t": 649.66,
        "text": "No",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 656.24,
    "answer": "Not completely.",
    "answerTone": "gold",
    "hold": {
      "start": 651.78,
      "end": 655.78,
      "dur": 4.0
    }
  },
  {
    "t0": 663.68,
    "kind": "cards",
    "heading": "Basis Risk & Vertical Disallowance",
    "cards": [
      {
        "t": 663.68,
        "label": "Basis Risk",
        "big": "Mismatch",
        "sub": "Bonds don't lockstep",
        "tone": "coral"
      },
      {
        "t": 670.46,
        "label": "Vertical Charge",
        "big": "5% Matched",
        "sub": "Inside each band",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 676.3,
        "label": "Dec 2024 Exam",
        "big": "Small Slice",
        "sub": "Matched per band",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 683.639,
    "kind": "calcSum",
    "heading": "Vertical Disallowance · Example",
    "steps": [
      {
        "t": 690.459,
        "text": "Long ₹4 cr · Short ₹3 cr → Matched = 3",
        "tone": "teal"
      },
      {
        "t": 696.718,
        "text": "3 × 0.05 = ₹0.15 cr vertical",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 704.259,
        "text": "Leftover = ₹1.0 cr net long",
        "tone": "teal"
      }
    ],
    "calc": {
      "startAt": 696.718,
      "presses": [
        {
          "t": 696.718,
          "k": "3"
        },
        {
          "t": 697.775,
          "k": "×"
        },
        {
          "t": 698.832,
          "k": "0"
        },
        {
          "t": 699.889,
          "k": "."
        },
        {
          "t": 700.945,
          "k": "0"
        },
        {
          "t": 702.002,
          "k": "5"
        },
        {
          "t": 703.059,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 707.899,
    "kind": "trap",
    "heading": "Classic Trap · Vertical Rate",
    "myth": {
      "t": 710.679,
      "strikeAt": 717.479,
      "label": "Basel Maturity Method",
      "big": "10%",
      "body": "Not used in India"
    },
    "truth": {
      "t": 717.479,
      "label": "India Duration Method",
      "big": "5%",
      "body": "5% of matched in each band"
    }
  },
  {
    "t0": 720.199,
    "kind": "cards",
    "heading": "Sideways Offset · Horizontal Risk",
    "cards": [
      {
        "t": 720.199,
        "label": "Band Leftovers",
        "big": "Sideways",
        "sub": "Offset across bands",
        "tone": "teal"
      },
      {
        "t": 726.799,
        "label": "Horizontal",
        "big": "Maturity Gap",
        "sub": "Rates move apart",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 732.779,
    "kind": "list",
    "heading": "Horizontal Disallowance Rates",
    "items": [
      {
        "t": 736.059,
        "label": "Within Zone 1",
        "body": "40%",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 739.619,
        "label": "Within Zone 2 / 3",
        "body": "30%",
        "tone": "teal"
      },
      {
        "t": 740.819,
        "label": "Neighbours (1-2 / 2-3)",
        "body": "40%",
        "tone": "gold"
      },
      {
        "t": 751.896,
        "label": "Far Ends (Zone 1 vs 3)",
        "body": "100% (zero relief)",
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 757.299,
    "kind": "list",
    "heading": "Fixed 4-Step Offset Sequence",
    "items": [
      {
        "t": 759.319,
        "label": "1 · Vertical",
        "body": "Inside each band (5%)",
        "tone": "teal"
      },
      {
        "t": 762.239,
        "label": "2 · Within-Zone",
        "body": "Inside each zone (40% / 30%)",
        "tone": "gold"
      },
      {
        "t": 764.459,
        "label": "3 · Neighbours",
        "body": "Z1–Z2 & Z2–Z3 (40%)",
        "tone": "teal"
      },
      {
        "t": 766.979,
        "label": "4 · Far + Net",
        "body": "Z1–Z3 (100%)",
        "body2": "Unmatched net charged in full",
        "body2At": 770.699,
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 775.599,
    "kind": "cards",
    "heading": "Ladder Chain · Step 1 (Neighbours)",
    "cards": [
      {
        "t": 780.719,
        "label": "Zone 1",
        "big": "+1.0 cr",
        "sub": "Net long",
        "sub2": "Z1–Z2 @ 40%",
        "sub2At": 792.399,
        "tone": "gold"
      },
      {
        "t": 786.269,
        "label": "Zone 2",
        "big": "−0.6 cr",
        "sub": "Net short",
        "sub2": "Find disallowance",
        "sub2At": 794.119,
        "tone": "teal"
      },
      {
        "t": 789.859,
        "label": "Zone 3",
        "big": "−0.2 cr",
        "sub": "Net short",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 795.929,
      "end": 803.929,
      "dur": 8.0,
      "pauseSign": true
    }
  },
  {
    "t0": 804.199,
    "kind": "calcSum",
    "heading": "Chain · Z1–Z2 Neighbour Match",
    "steps": [
      {
        "t": 804.199,
        "text": "Matched = min(1.0, 0.6) = 0.6 cr",
        "tone": "teal"
      },
      {
        "t": 808.439,
        "text": "0.6 × 0.40 = ₹0.24 cr",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 814.059,
        "text": "Zone 1 left = +0.4 cr long",
        "tone": "teal"
      }
    ],
    "calc": {
      "startAt": 806.379,
      "presses": [
        {
          "t": 806.379,
          "k": "0"
        },
        {
          "t": 807.305,
          "k": "."
        },
        {
          "t": 808.23,
          "k": "6"
        },
        {
          "t": 809.156,
          "k": "×"
        },
        {
          "t": 810.082,
          "k": "0"
        },
        {
          "t": 811.008,
          "k": "."
        },
        {
          "t": 811.933,
          "k": "4"
        },
        {
          "t": 812.859,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 818.079,
    "kind": "cards",
    "heading": "Chain · Far Ends (Zone 1 vs 3)",
    "cards": [
      {
        "t": 818.479,
        "label": "Tally So Far",
        "big": "0.15 + 0.24",
        "sub": "Vertical + Neighbours",
        "sub2": "Z2 & Z3 both short → no match",
        "sub2At": 828.519,
        "tone": "teal"
      },
      {
        "t": 832.904,
        "label": "Remaining",
        "big": "Z1 +0.4 · Z3 −0.2",
        "sub": "Far ends @ 100%",
        "sub2": "Find far charge & final net",
        "sub2At": 841.379,
        "tone": "gold",
        "highlight": true
      }
    ],
    "hold": {
      "start": 845.979,
      "end": 855.979,
      "dur": 10.0,
      "pauseSign": true
    }
  },
  {
    "t0": 856.439,
    "kind": "list",
    "heading": "Chain · Far Ends & Final Net",
    "items": [
      {
        "t": 856.439,
        "label": "Far Ends (Z1–Z3)",
        "body": "0.2 × 100% = ₹0.20 cr",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 863.159,
        "label": "Final Net Long",
        "body": "0.2 cr unmatched × 100% = ₹0.20 cr",
        "body2": "₹0.20 cr, in full (June 2023)",
        "body2At": 873.819,
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 875.879,
    "kind": "cards",
    "heading": "Add All Four General Risk Pieces",
    "cards": [
      {
        "t": 877.859,
        "label": "Vertical + Neighbours",
        "big": "0.15 + 0.24",
        "sub": "Band & Z1–Z2",
        "tone": "teal"
      },
      {
        "t": 882.739,
        "label": "Far Ends + Net",
        "big": "0.20 + 0.20",
        "sub": "Total GMR charge?",
        "tone": "gold",
        "highlight": true
      }
    ],
    "hold": {
      "start": 888.319,
      "end": 894.319,
      "dur": 6.0
    }
  },
  {
    "t0": 894.559,
    "kind": "calcSum",
    "heading": "Total General Market Risk",
    "steps": [
      {
        "t": 894.559,
        "text": "0.15 + 0.24 + 0.20 + 0.20 = ₹0.79 cr",
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 900.779,
        "text": "Net was 0.20 cr → Full charge ~4× higher!",
        "tone": "coral"
      }
    ],
    "calc": {
      "startAt": 894.559,
      "presses": [
        {
          "t": 894.559,
          "k": "0"
        },
        {
          "t": 894.688,
          "k": "."
        },
        {
          "t": 894.818,
          "k": "1"
        },
        {
          "t": 894.947,
          "k": "5"
        },
        {
          "t": 895.077,
          "k": "+"
        },
        {
          "t": 895.206,
          "k": "0"
        },
        {
          "t": 895.335,
          "k": "."
        },
        {
          "t": 895.465,
          "k": "2"
        },
        {
          "t": 895.594,
          "k": "4"
        },
        {
          "t": 895.724,
          "k": "+"
        },
        {
          "t": 895.853,
          "k": "0"
        },
        {
          "t": 895.983,
          "k": "."
        },
        {
          "t": 896.112,
          "k": "2"
        },
        {
          "t": 896.241,
          "k": "+"
        },
        {
          "t": 896.371,
          "k": "0"
        },
        {
          "t": 896.5,
          "k": "."
        },
        {
          "t": 896.63,
          "k": "2"
        },
        {
          "t": 896.759,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 907.659,
    "kind": "list",
    "heading": "4 GMR Components & Currency Rule",
    "items": [
      {
        "t": 912.339,
        "label": "1–3 · Ladder",
        "body": "Net position · Vertical · Horizontal",
        "tone": "teal"
      },
      {
        "t": 918.319,
        "label": "4 · Options",
        "body": "Separate charge when options held",
        "tone": "gold"
      },
      {
        "t": 921.319,
        "label": "Per Currency",
        "body": "Own ladder per currency · No cross-offset",
        "tone": "coral",
        "highlight": true
      }
    ]
  },
  {
    "t0": 926.959,
    "kind": "cards",
    "heading": "Quick Practice · Within Zone 3",
    "cards": [
      {
        "t": 933.039,
        "label": "Inside Zone 3",
        "big": "+0.5 cr · −0.3 cr",
        "sub": "Two bands in Zone 3",
        "sub2": "What is the within-zone disallowance?",
        "sub2At": 937.619,
        "tone": "gold",
        "highlight": true
      }
    ],
    "hold": {
      "start": 939.739,
      "end": 947.739,
      "dur": 8.0,
      "pauseSign": true
    }
  },
  {
    "t0": 948.019,
    "kind": "calcSum",
    "heading": "Within Zone 3 · Result",
    "steps": [
      {
        "t": 948.019,
        "text": "Matched = 0.3 cr · Zone 3 rate = 30%",
        "tone": "teal"
      },
      {
        "t": 953.839,
        "text": "0.3 × 0.30 = ₹0.09 cr",
        "tone": "gold",
        "highlight": true
      }
    ],
    "calc": {
      "startAt": 952.719,
      "presses": [
        {
          "t": 952.719,
          "k": "0"
        },
        {
          "t": 953.273,
          "k": "."
        },
        {
          "t": 953.828,
          "k": "3"
        },
        {
          "t": 954.382,
          "k": "×"
        },
        {
          "t": 954.936,
          "k": "0"
        },
        {
          "t": 955.49,
          "k": "."
        },
        {
          "t": 956.045,
          "k": "3"
        },
        {
          "t": 956.599,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 957.799,
    "kind": "question",
    "heading": "Order Check · Disallowances",
    "question": "Which disallowance always runs first?",
    "options": [
      {
        "t": 960.619,
        "text": "Vertical (inside band)",
        "correct": true,
        "revealTone": "gold"
      },
      {
        "t": 961.079,
        "text": "Horizontal (across)",
        "correct": false
      }
    ],
    "revealAt": 966.179,
    "answer": "Vertical inside each band runs first",
    "answerTone": "gold",
    "hold": {
      "start": 961.929,
      "end": 965.929,
      "dur": 4.0
    }
  },
  {
    "t0": 972.919,
    "kind": "cards",
    "heading": "Rate-Risk Rule Lock-In",
    "cards": [
      {
        "t": 972.919,
        "label": "Ladder",
        "big": "MD × Δy × V",
        "sub": "15 bands · 3 zones",
        "tone": "teal"
      },
      {
        "t": 978.079,
        "label": "Inside",
        "big": "5% · 40/30%",
        "sub": "Band · Zone",
        "tone": "gold"
      },
      {
        "t": 982.119,
        "label": "Across",
        "big": "40% · 100%",
        "sub": "Neighbours · Far",
        "tone": "coral",
        "highlight": true
      }
    ],
    "hold": {
      "start": 985.769,
      "end": 986.769,
      "dur": 1.0
    }
  }
];
