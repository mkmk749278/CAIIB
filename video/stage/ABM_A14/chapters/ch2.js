window.ABM_A14_CHAPTERS = window.ABM_A14_CHAPTERS || {};
window.ABM_A14_CHAPTERS[2] = [
  {
    "t0": 442.36,
    "kind": "cards",
    "heading": "Stratified Random Sampling",
    "cards": [
      {
        "t": 442.36,
        "label": "Mixed Book",
        "big": "3 Segments",
        "sub": "Deeper portfolio problem",
        "tone": "gold",
        "cues": [
          {
            "t": 449,
            "text": "3 distinct borrower groups"
          },
          {
            "t": 454.5,
            "text": "1,100 Retail · 600 MSME · 300 Agri"
          },
          {
            "t": 461.7,
            "text": "SRS might pick only 4 Agri"
          }
        ]
      },
      {
        "t": 473.64,
        "label": "Strata Rule",
        "big": "Every Stratum",
        "sub": "Homogeneous inside each",
        "tone": "teal",
        "highlightAt": 473.64,
        "cues": [
          {
            "t": 481,
            "text": "Non-overlapping subgroups"
          },
          {
            "t": 488.14,
            "text": "Random draw from each group"
          },
          {
            "t": 492.7,
            "text": "Key word: EVERY stratum"
          },
          {
            "t": 494.9,
            "text": "Shrinks sampling error"
          }
        ]
      }
    ]
  },
  {
    "t0": 503.82,
    "kind": "calcSum",
    "heading": "Proportionate Allocation · Gomti Bank",
    "given": {
      "t": 503.82,
      "text": "How many files per stratum?",
      "cues": [
        {
          "t": 508.5,
          "text": "Stratum n = Total n × (Stratum ÷ N)"
        }
      ]
    },
    "steps": [
      {
        "t": 519.56,
        "text": "Two ways on basic calculator:",
        "text2": "f = 100 ÷ 2,000 = 0.05 (5%)",
        "text2At": 526.5,
        "tone": "gold"
      },
      {
        "t": 536.38,
        "text": "Multiply each stratum × 0.05:",
        "text2": "Retail: 1,100 × 0.05 = 55",
        "text2At": 540.5,
        "text3": "MSME: 600 × 0.05 = 30",
        "text3At": 547.5,
        "tone": "neutral"
      },
      {
        "t": 553.5,
        "text": "Agri: 300 × 0.05 = 15",
        "tone": "neutral"
      },
      {
        "t": 558.42,
        "text": "Direct: 100×1,100÷2,000 = 55",
        "text2": "MSME 30 · Agri 15",
        "text2At": 568,
        "text3": "Sum: 55 + 30 + 15 = 100 ✓",
        "text3At": 576.2,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 583.58,
    "kind": "calcSum",
    "heading": "Your Turn · Deposit Strata",
    "given": {
      "t": 583.58,
      "text": "Your turn now:",
      "cues": [
        {
          "t": 584.6,
          "text": "N = 800: 440 Savings · 240 Current · 120 Term"
        },
        {
          "t": 596.5,
          "text": "Proportionate sample n = 40 accounts"
        }
      ]
    },
    "prompt": {
      "t": 600.6,
      "text": "Find sample count for each category",
      "until": 623.58
    },
    "steps": [
      {
        "t": 623.58,
        "text": "Check on calculator:",
        "text2": "f = 40 ÷ 800 = 0.05 (5%)",
        "text2At": 626,
        "tone": "gold"
      },
      {
        "t": 634,
        "text": "Savings 22 · Current 12 · Term 6",
        "tone": "teal"
      },
      {
        "t": 646.5,
        "text": "Check: 22 + 12 + 6 = 40 ✓",
        "tone": "neutral"
      }
    ],
    "hold": {
      "start": 603.34,
      "end": 623.34,
      "dur": 20
    }
  },
  {
    "t0": 650.45,
    "kind": "cards",
    "heading": "Cluster Sampling · 60 UP Branches",
    "cards": [
      {
        "t": 650.45,
        "label": "Field Problem",
        "big": "6 of 60",
        "sub": "Regional UP audit question",
        "tone": "gold",
        "cues": [
          {
            "t": 653.8,
            "text": "60 branches · budget = 6 towns"
          },
          {
            "t": 664.97,
            "text": "All 60 blows travel budget"
          },
          {
            "t": 672.2,
            "text": "Enter Cluster Sampling"
          },
          {
            "t": 674.97,
            "text": "Natural geographic clusters"
          },
          {
            "t": 686.5,
            "text": "Pick 6 branches → check ALL"
          }
        ]
      },
      {
        "t": 696.65,
        "label": "Trade-Off",
        "big": "Lower Cost",
        "sub": "No master borrower list",
        "tone": "teal",
        "highlightAt": 696.65,
        "cues": [
          {
            "t": 699,
            "text": "Only 60-branch list needed"
          },
          {
            "t": 708,
            "text": "Higher error if clusters differ"
          }
        ]
      }
    ]
  },
  {
    "t0": 715.29,
    "kind": "cards",
    "heading": "Stratified vs Cluster · Exam Trap",
    "cards": [
      {
        "t": 715.29,
        "label": "Stratified",
        "big": "Same Inside",
        "sub": "Most-tested exam mix-up",
        "tone": "teal",
        "cues": [
          {
            "t": 725.77,
            "text": "Completely opposite designs"
          },
          {
            "t": 728.8,
            "text": "Same inside · sample EVERY"
          },
          {
            "t": 736.5,
            "text": "Shrinks sampling error"
          }
        ]
      },
      {
        "t": 743.11,
        "label": "Cluster",
        "big": "Mixed Inside",
        "sub": "Mini-bank · pick SOME boxes",
        "tone": "gold",
        "highlightAt": 743.11,
        "cues": [
          {
            "t": 755,
            "text": "Inspect chosen clusters only"
          },
          {
            "t": 764.17,
            "text": "Strata = slices · Cluster = boxes"
          }
        ]
      }
    ]
  },
  {
    "t0": 774.29,
    "kind": "question",
    "heading": "Quick Check · Name Both Methods",
    "question": "Quick two-part check:",
    "revealAt": 802.53,
    "answer": "1. Stratified Random Sampling",
    "answerTone": "teal",
    "hold": {
      "start": 795.164,
      "end": 802.164,
      "dur": 7
    },
    "question2": "1. Housing/Vehicle/Edu → 20 each",
    "question2At": 777.4,
    "question3": "2. Pick 5 of 30 districts → ALL inside",
    "question3At": 785.6,
    "aCues": [
      {
        "t": 809.2,
        "text": "2. Cluster Sampling"
      }
    ]
  },
  {
    "t0": 813.99,
    "kind": "cards",
    "heading": "Non-Probability Sampling (1 of 2)",
    "cards": [
      {
        "t": 813.99,
        "label": "Non-Probability",
        "big": "No Random",
        "sub": "Farooq's front drawer",
        "tone": "coral",
        "cues": [
          {
            "t": 822.23,
            "text": "Ease, judgment, or referrals"
          },
          {
            "t": 832.4,
            "text": "No true Standard Error"
          }
        ]
      },
      {
        "t": 840.55,
        "label": "1. Convenience",
        "big": "Easiest Reach",
        "sub": "4 MCQ types start here",
        "tone": "gold",
        "highlightAt": 840.55,
        "cues": [
          {
            "t": 847,
            "text": "Front drawer / first 30 walk-ins"
          }
        ]
      }
    ]
  },
  {
    "t0": 859.19,
    "kind": "calcSum",
    "heading": "Non-Probability Sampling (2 of 2)",
    "given": {
      "t": 859.19,
      "text": "2. Judgment (Purposive / Selective)",
      "cues": [
        {
          "t": 864.8,
          "text": "Expert hand-picks weak KYC branches"
        }
      ]
    },
    "steps": [
      {
        "t": 876.31,
        "text": "3. Quota Sampling",
        "text2": "Fixed counts filled by walk-ins",
        "text2At": 879,
        "text3": "E.g. 40 salaried + 60 self-emp",
        "text3At": 887.5,
        "tone": "gold"
      },
      {
        "t": 896.13,
        "text": "4. Snowball Sampling",
        "text2": "Referrals for rare, unlisted groups",
        "text2At": 898.8,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 912.07,
    "kind": "cards",
    "heading": "Past-Paper Fact · TRP Sampling",
    "cards": [
      {
        "t": 912.07,
        "label": "People-Meters",
        "big": "TRP Panel",
        "sub": "Representative homes",
        "tone": "gold",
        "cues": [
          {
            "t": 920.5,
            "text": "Placed across regions"
          }
        ]
      },
      {
        "t": 929.27,
        "label": "Exam Key",
        "big": "SRS / Strat",
        "sub": "Older key: SRS",
        "tone": "teal",
        "highlightAt": 929.27,
        "cues": [
          {
            "t": 938.2,
            "text": "Better: Stratified / Multi-stage"
          }
        ]
      }
    ]
  },
  {
    "t0": 947.21,
    "kind": "question",
    "heading": "Quick Check · Non-Probability Trap",
    "question": "Target: 40 MSME + 60 Retail borrowers",
    "revealAt": 973.43,
    "answer": "Quota Sampling (Non-Probability)",
    "answerTone": "coral",
    "hold": {
      "start": 968.164,
      "end": 973.164,
      "dur": 5
    },
    "question2": "Interviews first 40 MSME & 60 Retail walk-ins",
    "question2At": 956,
    "question3": "Stratified Random or Quota Sampling?",
    "question3At": 965,
    "aCues": [
      {
        "t": 978.5,
        "text": "Walk-ins instead of random selection"
      }
    ]
  }
];
