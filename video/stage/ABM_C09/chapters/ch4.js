window.ABM_C09_CHAPTERS = window.ABM_C09_CHAPTERS || {};
window.ABM_C09_CHAPTERS[4] = [
  {
    "t0": 612.162,
    "kind": "trap",
    "heading": "Section 188 · Core Rule & Carve-Out",
    "myth": {
      "t": 612.162,
      "label": "MYTH",
      "body": "Related-party sales are illegal",
      "strikeAt": 622.402,
      "body2": "RPTs are NOT illegal",
      "body2At": 626.982,
      "tone": "coral"
    },
    "truth": {
      "t": 630.942,
      "label": "SECTION 188",
      "body": "7 contract types → Board meeting",
      "body2": "Exempt: Ordinary + Arm's-Length",
      "body2At": 653.522,
      "body3": "Arm's-length = like strangers",
      "body3At": 670.122,
      "tone": "teal"
    },
    "foot": {
      "t": 641.302,
      "text": "Goods, property, leasing, services",
      "text2": "Posts, agents & underwriting",
      "text2At": 645.522,
      "text3": "Board resolution at meeting",
      "text3At": 649.122,
      "text4": "Arm's-length = priced like strangers",
      "text4At": 666.122,
      "tone": "gold"
    }
  },
  {
    "t0": 678.022,
    "kind": "list",
    "heading": "Shareholder Limits & Penalties",
    "items": [
      {
        "t": 686.942,
        "text": "Ordinary Resolution above limits",
        "stages": [
          {
            "t": 692.502,
            "text": "Ordinary Resolution = simple majority"
          },
          {
            "t": 694.042,
            "text": "Related shareholder cannot vote"
          },
          {
            "t": 699.502,
            "text": "Private company: no voting bar"
          },
          {
            "t": 703.062,
            "text": "Exceptions: Pvt Co or ≥90% relatives"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 708.162,
        "text": "Rule thresholds under Sec 188",
        "stages": [
          {
            "t": 709.782,
            "text": "Goods / lease / services: ≥10% turnover"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 714.282,
        "text": "Property: ≥10% NW · Post: >₹2.5L/mo",
        "tone": "teal"
      },
      {
        "t": 731.862,
        "text": "Voidable if not ratified in 3 mo",
        "stages": [
          {
            "t": 736.622,
            "text": "Company can cancel unapproved deal"
          },
          {
            "t": 741.142,
            "text": "Penalty: ₹25L listed · ₹5L other"
          }
        ],
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 678.022,
      "text": "Triggered if non-arm's-length & above limit",
      "stages": [
        {
          "t": 725.702,
          "text": "What if approval is skipped?"
        }
      ],
      "tone": "gold"
    }
  },
  {
    "t0": 745.042,
    "kind": "calcSum",
    "heading": "Testing the 10% Turnover Limit",
    "given": {
      "t": 745.042,
      "text": "Turnover ₹3,000L · Below-market ₹360L",
      "stages": [
        {
          "t": 751.422,
          "text": "Turnover ₹3,000L · Non-arm's-length ₹360L"
        }
      ]
    },
    "prompt": {
      "t": 762.102,
      "until": 783.702,
      "text": "10% of ₹3,000L — shareholder vote needed?"
    },
    "steps": [
      {
        "t": 783.702,
        "text": "10% of ₹3,000L = ₹300L limit",
        "tone": "gold"
      },
      {
        "t": 789.148,
        "text": "₹360L > ₹300L (+₹60L) → Ordinary Resolution",
        "tone": "coral"
      }
    ],
    "calc": {
      "t": 783.702,
      "presses": [
        {
          "t": 783.702,
          "k": "3"
        },
        {
          "t": 784.17,
          "k": "0"
        },
        {
          "t": 784.638,
          "k": "0"
        },
        {
          "t": 785.105,
          "k": "0"
        },
        {
          "t": 785.573,
          "k": "×"
        },
        {
          "t": 786.041,
          "k": "1"
        },
        {
          "t": 786.509,
          "k": "0"
        },
        {
          "t": 786.977,
          "k": "÷"
        },
        {
          "t": 787.445,
          "k": "1"
        },
        {
          "t": 787.912,
          "k": "0"
        },
        {
          "t": 788.38,
          "k": "0"
        },
        {
          "t": 788.848,
          "k": "="
        }
      ]
    },
    "hold": {
      "start": 773.472,
      "end": 783.472,
      "dur": 10,
      "pauseSign": true
    }
  },
  {
    "t0": 798.842,
    "kind": "question",
    "heading": "Exempt Approval vs AS 18 Disclosure",
    "question": "Opposite case: exempt from Sec 188",
    "revealAt": 819.142,
    "answer": "No — disclosure is NEVER excused",
    "answerStages": [
      {
        "t": 823.722,
        "text": "AS 18 goes even further"
      },
      {
        "t": 827.302,
        "text": "Disclose control even with 0 deals"
      },
      {
        "t": 834.702,
        "text": "Show name, relation, type, amount, balance"
      },
      {
        "t": 845.322,
        "text": "Deals >10% of type shown separately"
      }
    ],
    "answerTone": "teal",
    "hold": {
      "start": 813.142,
      "end": 819.142,
      "dur": 6,
      "pauseSign": true
    },
    "question2": "Ordinary course + market price",
    "question2At": 801.722,
    "question3": "Can the company omit it from notes?",
    "question3At": 809.622
  },
  {
    "t0": 850.002,
    "kind": "cards",
    "heading": "Round-Trip Sales (Circular Trading)",
    "cards": [
      {
        "t": 850.002,
        "label": "LOOP",
        "big": "No Trucks",
        "sub": "No factory at all",
        "subStages": [
          {
            "t": 862.062,
            "text": "₹360L scrap loop"
          },
          {
            "t": 869.082,
            "text": "No goods move"
          }
        ],
        "tone": "coral"
      },
      {
        "t": 871.042,
        "label": "NAME",
        "big": "Round-Trip",
        "sub": "Paper loop only",
        "tone": "gold"
      },
      {
        "t": 883.522,
        "label": "MOTIVE",
        "big": "Fake DP",
        "sub": "Why stage loops?",
        "subStages": [
          {
            "t": 887.382,
            "text": "Inflate sales/DP"
          },
          {
            "t": 896.582,
            "text": "Illusion exposed"
          },
          {
            "t": 903.202,
            "text": "5-day bank check"
          }
        ],
        "tone": "teal"
      }
    ]
  }
];
