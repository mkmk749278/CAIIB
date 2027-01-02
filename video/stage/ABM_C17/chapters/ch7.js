window.ABM_C17_CHAPTERS = window.ABM_C17_CHAPTERS || {};
window.ABM_C17_CHAPTERS[7] = [
  {
    "t0": 853.179,
    "kind": "cards",
    "heading": "Case Drill · Two Project Files",
    "cards": [
      {
        "t": 853.179,
        "label": "FILE 1 · PPP INFRA",
        "big": "Solar Park",
        "sub": "Terna Bank · Dharashiv",
        "subStages": [
          {
            "t": 855.799,
            "text": "2 project files today"
          },
          {
            "t": 863.899,
            "text": "PPP Infrastructure"
          },
          {
            "t": 869.399,
            "text": "25-yr economic life"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 871.179,
        "label": "FILE 2 · CRE-RH",
        "big": "Residency",
        "sub": "Housing project",
        "subStages": [
          {
            "t": 875.239,
            "text": "₹300 Cr · 4 qtrs late"
          }
        ],
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 882.459,
    "kind": "question",
    "heading": "Case Q1 · Land Gate",
    "question": "Solar Park (PPP Infra): min land before 1st payout?",
    "hold": {
      "start": 889.439,
      "end": 894.439,
      "dur": 5
    },
    "revealAt": 894.759,
    "answer": "50% (PPP Infrastructure)",
    "answer2": "Private non-PPP solar needs 75%",
    "answer2At": 898.919
  },
  {
    "t0": 903.299,
    "kind": "calcSum",
    "heading": "Case Q2 · Max Repayment Tenor",
    "given": {
      "t": 903.299,
      "text": "Solar Park · 25-yr economic life",
      "stages": []
    },
    "hold": {
      "start": 912.169,
      "end": 932.169,
      "dur": 20,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 932.539,
        "text": "25 × 85% = 21.25 years",
        "tone": "teal"
      }
    ],
    "calc": {
      "t0": 932.539,
      "presses": [
        {
          "t": 932.539,
          "k": "2"
        },
        {
          "t": 933.242,
          "k": "5"
        },
        {
          "t": 933.945,
          "k": "×"
        },
        {
          "t": 934.648,
          "k": "0"
        },
        {
          "t": 935.35,
          "k": "."
        },
        {
          "t": 936.053,
          "k": "8"
        },
        {
          "t": 936.756,
          "k": "5"
        },
        {
          "t": 937.459,
          "k": "="
        }
      ],
      "t": 932.539
    },
    "prompt": {
      "t": 908.039,
      "text": "Longest tenor (incl. moratorium) = ?",
      "until": 932.539
    }
  },
  {
    "t0": 939.439,
    "kind": "question",
    "heading": "Case Q3 · Housing DCCO Cap",
    "question": "Residency (housing project)",
    "question2": "Max DCCO delay while staying Standard?",
    "question2At": 943.639,
    "hold": {
      "start": 947.799,
      "end": 952.799,
      "dur": 5
    },
    "revealAt": 953.059,
    "answer": "2 years (24 months)",
    "answer2": "Housing is CRE-RH, not infra (3y = trap)",
    "answer2At": 954.159
  },
  {
    "t0": 959.119,
    "kind": "calcSum",
    "heading": "Case Q4 · Residency Provision",
    "given": {
      "t": 959.119,
      "text": "Residency · ₹300 Cr · 4 qtrs late",
      "stages": []
    },
    "hold": {
      "start": 969.619,
      "end": 1009.619,
      "dur": 40,
      "pauseSign": true
    },
    "steps": [
      {
        "t": 1009.904,
        "text": "Basic 1% × ₹300 Cr = ₹3.0 Cr",
        "tone": "neutral"
      },
      {
        "t": 1013.319,
        "text": "Delay: 4 × 0.5625% = 2.25% → ₹6.75 Cr",
        "tone": "gold"
      },
      {
        "t": 1022.359,
        "text": "Total = ₹3.0 + ₹6.75 = ₹9.75 Cr",
        "tone": "teal"
      }
    ],
    "calc": {
      "t0": 1009.904,
      "presses": [
        {
          "t": 1009.904,
          "k": "3"
        },
        {
          "t": 1011.1,
          "k": "0"
        },
        {
          "t": 1012.295,
          "k": "0"
        },
        {
          "t": 1013.49,
          "k": "×"
        },
        {
          "t": 1014.686,
          "k": "0"
        },
        {
          "t": 1015.881,
          "k": "."
        },
        {
          "t": 1017.077,
          "k": "0"
        },
        {
          "t": 1018.273,
          "k": "2"
        },
        {
          "t": 1019.468,
          "k": "2"
        },
        {
          "t": 1020.663,
          "k": "5"
        },
        {
          "t": 1021.859,
          "k": "="
        },
        {
          "t": 1022.359,
          "k": "+"
        },
        {
          "t": 1023.129,
          "k": "3"
        },
        {
          "t": 1023.899,
          "k": "="
        }
      ],
      "t": 1009.904
    },
    "prompt": {
      "t": 966.899,
      "text": "Total provision to hold = ?",
      "until": 1009.904
    }
  },
  {
    "t0": 1025.879,
    "kind": "question",
    "heading": "Case Q5 · Unconditional Take-Out",
    "question": "Solar Park running · Unconditional take-out",
    "question2": "What two things does Terna Bank gain?",
    "question2At": 1031.939,
    "hold": {
      "start": 1034.449,
      "end": 1044.449,
      "dur": 10
    },
    "revealAt": 1044.739,
    "answer": "1. Solves ALM (no 20y loan on 2y deposits)",
    "answer2": "2. Credit risk leaves bank too",
    "answer2At": 1049.439
  },
  {
    "t0": 1056.119,
    "kind": "mindMap",
    "heading": "Class Mind Map · 4 Anchors",
    "center": "Project Finance",
    "hubTitle": "Project Finance",
    "hubStages": [
      {
        "t": 1056.119,
        "text": "From memory..."
      },
      {
        "t": 1058.059,
        "text": "Land gate: PPP vs others?"
      },
      {
        "t": 1062.879,
        "text": "Toll · Annuity · HAM risk?"
      },
      {
        "t": 1068.079,
        "text": "Max DCCO delay?"
      },
      {
        "t": 1094.039,
        "text": "RBI 2025 Anchors"
      }
    ],
    "hold": {
      "start": 1068.819,
      "end": 1093.819,
      "dur": 25
    },
    "doneAt": 1107.439,
    "branches": [
      {
        "t": 1094.039,
        "label": "Land",
        "body": "PPP 50% · Else 75%",
        "tone": "gold"
      },
      {
        "t": 1098.419,
        "label": "Toll",
        "body": "Builder risk",
        "tone": "coral"
      },
      {
        "t": 1100.319,
        "label": "Ann/HAM",
        "body": "NHAI risk",
        "tone": "teal"
      },
      {
        "t": 1104.539,
        "label": "DCCO",
        "body": "Infra 3y · Else 2y",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1107.439,
    "kind": "safeEnd",
    "title": "Next Class · Documentation",
    "title2": "Papers & Guarantees",
    "title2At": 1113.519,
    "body": "Which loan papers let the bank recover in court?",
    "body2": "Whose guarantee stands behind the borrower?",
    "body2At": 1115.159,
    "tone": "gold"
  },
  {
    "t0": 1117.619,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 1121.279
  }
];
