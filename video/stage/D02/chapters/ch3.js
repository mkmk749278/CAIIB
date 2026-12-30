window.D02_CHAPTERS = window.D02_CHAPTERS || {};
window.D02_CHAPTERS[3] = [
  {
    "t0": 661.7,
    "kind": "question",
    "heading": "Recall · Weekly CRILC Default Report",
    "question": "Which weekday does the weekly CRILC default report go?",
    "questionAt": 663.43,
    "options": [],
    "hold": {
      "start": 668.971,
      "end": 671.971,
      "dur": 3.0
    },
    "revealAt": 672.1,
    "answer": "Friday (or preceding working day if holiday)",
    "answerTone": "gold",
    "question2": "Which weekday does the weekly CRILC default report go?",
    "question2At": 663.43
  },
  {
    "t0": 676.4,
    "kind": "cards",
    "heading": "File 1 · Farm Loans & SLBC Crop Seasons",
    "cards": [
      {
        "t": 676.6,
        "label": "Sugarcane",
        "big": "Unpaid 7m",
        "sub": "Not a 90-day loan",
        "tone": "teal",
        "sub2": "Subba Rao: 7 months unpaid",
        "sub2At": 678.23,
        "highlightAt": 678.23,
        "sub3": "90 days is wrong here",
        "sub3At": 682.69
      },
      {
        "t": 686.8,
        "label": "SLBC Calendar",
        "big": "Crop Season",
        "sub": "Time up to harvest",
        "tone": "gold",
        "sub2": "Time up to harvest",
        "sub2At": 689.57,
        "highlightAt": 689.57
      }
    ]
  },
  {
    "t0": 695.9,
    "kind": "calcSum",
    "heading": "Short-Duration Crops (≤ 1 Yr · e.g. Paddy)",
    "given": {
      "t": 696.1,
      "text": "Short crop (≤ 1 yr): 2 seasons overdue"
    },
    "steps": [
      {
        "t": 702.9,
        "text": "Loan 1 Jun 2023 -> Due 1 Jun 2024",
        "tone": "teal",
        "text2": "Paddy loan 1 Jun 2023 -> due 1 Jun 2024",
        "text2At": 705.07
      },
      {
        "t": 713.6,
        "text": "+ 2 seasons = NPA 1 Jun 2026",
        "tone": "gold"
      },
      {
        "t": 722.0,
        "text": "Count from DUE date only",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 726.8,
    "kind": "cards",
    "heading": "Long-Duration Crops (> 1 Yr · Sugarcane)",
    "cards": [
      {
        "t": 727.0,
        "label": "Rule",
        "big": "1 Season",
        "sub": "> 1 crop season",
        "tone": "gold"
      },
      {
        "t": 734.2,
        "label": "Subba Rao",
        "big": "Standard ✓",
        "sub": "7m < 18m season",
        "tone": "teal"
      },
      {
        "t": 741.1,
        "label": "NPA Only If",
        "big": "18m Post Due",
        "sub": "After 31 August",
        "tone": "coral",
        "sub2": "Full crop season",
        "sub2At": 745.31,
        "highlightAt": 745.31
      }
    ]
  },
  {
    "t0": 754.8,
    "kind": "cards",
    "heading": "Who Gets the Crop-Season Calendar?",
    "cards": [
      {
        "t": 755.0,
        "label": "Covered",
        "big": "Farmers · SHG",
        "sub": "JLG & FPOs up to ₹4 cr",
        "tone": "teal"
      },
      {
        "t": 765.0,
        "label": "Others",
        "big": "Normal 90d",
        "sub": "All other farm loans",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 768.5,
    "kind": "cards",
    "heading": "File 2 · Cash Credit: Limit vs Drawing Power",
    "cards": [
      {
        "t": 768.7,
        "label": "Sanctioned",
        "big": "Limit",
        "sub": "Bank's sanctioned cap",
        "tone": "teal",
        "sub2": "Most the bank allows",
        "sub2At": 774.53,
        "highlightAt": 774.53
      },
      {
        "t": 776.8,
        "label": "Actual Ceiling",
        "big": "Drawing Power",
        "sub": "Stock − margin (use lower)",
        "tone": "gold",
        "sub2": "The lower one counts",
        "sub2At": 783.13,
        "highlightAt": 783.13
      }
    ]
  },
  {
    "t0": 785.3,
    "kind": "list",
    "heading": "Out of Order · Any 1 of 3 Tests = NPA",
    "cols": 1,
    "items": [
      {
        "t": 785.5,
        "text": "Test 1: Balance > DP/Limit for 90d",
        "tone": "coral",
        "text2": "Any one of the three is enough",
        "text2At": 789.35,
        "text3": "Test 1: balance above the lower limit",
        "text3At": 791.61
      },
      {
        "t": 798.1,
        "text": "Krishna: ₹19L > ₹18L (101d) -> NPA",
        "tone": "gold",
        "text2": "Test 1 fails: NPA",
        "text2At": 804.07,
        "text3": "Under the limit: still not safe",
        "text3At": 807.23,
        "text4": "Two more tests",
        "text4At": 810.03
      },
      {
        "t": 812.4,
        "text": "Test 2: Zero credits for 90d",
        "tone": "teal"
      },
      {
        "t": 818.8,
        "text": "Test 3: Credits < 90d interest",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 825.7,
    "kind": "trap",
    "heading": "Old-Book Trap · Daily Out-of-Order Check",
    "myth": {
      "t": 825.9,
      "label": "Old Rule",
      "body": "Balance-sheet date only",
      "strikeAt": 830.0,
      "tone": "coral"
    },
    "truth": {
      "t": 830.2,
      "label": "Active Rule",
      "body": "Checked EVERY day-end",
      "tone": "teal",
      "body2": "applies every overdraft even",
      "body2At": 834.73
    }
  },
  {
    "t0": 838.2,
    "kind": "cards",
    "heading": "Stock Statement & Annual / Ad Hoc Review",
    "cards": [
      {
        "t": 838.4,
        "label": "Stock Stmt",
        "big": "> 3m + 90d",
        "sub": "Irregular + 90d",
        "tone": "coral",
        "sub2": "> 3m = irregular",
        "sub2At": 843.47,
        "highlightAt": 843.47
      },
      {
        "t": 854.4,
        "label": "Short Slip",
        "big": "Not NPA",
        "sub": "Brief slip ok",
        "tone": "teal"
      },
      {
        "t": 863.1,
        "label": "Review",
        "big": "180 Days",
        "sub": "Unreviewed = NPA",
        "tone": "gold",
        "sub2": "Review in 3m",
        "sub2At": 869.53,
        "highlightAt": 869.53,
        "sub3": "180d -> NPA",
        "sub3At": 871.93
      }
    ]
  },
  {
    "t0": 876.6,
    "kind": "cards",
    "heading": "File 3 · Credit Card Rule (High-Yield Exam)",
    "cards": [
      {
        "t": 876.8,
        "label": "MAD Unpaid",
        "big": "> 90 Days",
        "sub": "From due date -> NPA",
        "tone": "coral",
        "sub2": "Least amount he must pay",
        "sub2At": 878.33,
        "highlightAt": 878.33,
        "sub3": "Unpaid 90 days: NPA",
        "sub3At": 882.07,
        "sub4": "Asked again and again",
        "sub4At": 886.25
      },
      {
        "t": 891.6,
        "label": "3-Day Grace",
        "big": "Fee / Bureau",
        "sub": "90d still counts from due",
        "tone": "gold",
        "sub2": "Report after 3 days",
        "sub2At": 898.95,
        "highlightAt": 898.95,
        "sub3": "90 days from due date",
        "sub3At": 901.59
      }
    ]
  },
  {
    "t0": 904.9,
    "kind": "cards",
    "heading": "Mystery Solved · Prakash Was Right: 2 NPAs",
    "cards": [
      {
        "t": 905.1,
        "label": "NPA (2 Files)",
        "big": "CC & Card",
        "sub": "101d > DP · 106d MAD",
        "tone": "coral",
        "highlight": true,
        "sub2": "Krishna & Mr. Ravi",
        "sub2At": 907.41,
        "highlightAt": 907.41
      },
      {
        "t": 910.0,
        "label": "Standard (1 File)",
        "big": "Sugarcane",
        "sub": "7m < 18m crop season",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 914.331,
      "end": 916.331,
      "dur": 2.0
    }
  },
  {
    "t0": 916.5,
    "kind": "cards",
    "heading": "Upgradation · Climbing Back to Standard",
    "cards": [
      {
        "t": 916.7,
        "label": "Clearance",
        "big": "All Arrears",
        "sub": "Every loan",
        "tone": "gold"
      },
      {
        "t": 924.5,
        "label": "Upgrade",
        "big": "Instant",
        "sub": "No wait",
        "tone": "teal",
        "sub2": "Write-off ≠ upgrade",
        "sub2At": 930.61,
        "highlightAt": 930.61
      },
      {
        "t": 934.6,
        "label": "Restructured",
        "big": "Separate",
        "sub": "Later class",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 940.5,
    "kind": "question",
    "heading": "Special Check 1 · CC Credits < Interest",
    "question": "CC is under limit, but 90d credits cover half the interest. Status?",
    "questionAt": 940.7,
    "options": [],
    "hold": {
      "start": 948.961,
      "end": 951.961,
      "dur": 3.0
    },
    "revealAt": 952.3,
    "answer": "NPA — fails Out-of-Order Test 3",
    "answerTone": "coral",
    "question2": "CC under limit; 90 days' credits = half the interest. Status?",
    "question2At": 942.33
  },
  {
    "t0": 956.1,
    "kind": "question",
    "heading": "Special Check 2 · Unreviewed Ad Hoc Limit",
    "question": "Ad hoc limit sanctioned 1 Oct, unreviewed on 10 Apr. Status?",
    "questionAt": 956.3,
    "options": [],
    "hold": {
      "start": 963.181,
      "end": 966.181,
      "dur": 3.0
    },
    "revealAt": 966.5,
    "answer": "NPA — 191 days (> 180 days unreviewed)",
    "answerTone": "coral",
    "answer2": "First October tenth",
    "answer2At": 967.39
  },
  {
    "t0": 974.2,
    "kind": "question",
    "heading": "Special Check 3 · Partial Arrears Paid",
    "question": "All interest paid; 1 principal EMI left. Standard?",
    "questionAt": 974.4,
    "options": [
      {
        "t": 979.0,
        "text": "Yes",
        "correct": false
      },
      {
        "t": 980.2,
        "text": "No",
        "correct": true,
        "revealTone": "coral"
      }
    ],
    "hold": {
      "start": 982.131,
      "end": 985.131,
      "dur": 3.0
    },
    "revealAt": 985.4,
    "answer": "No — every overdue rupee must clear",
    "answerTone": "coral",
    "answer2": "Every overdue rupee",
    "answer2At": 986.37
  },
  {
    "t0": 990.3,
    "kind": "cards",
    "heading": "Chapter 3 Recap · Special Cases",
    "cards": [
      {
        "t": 990.5,
        "label": "Farm & CC",
        "big": "Seasons · 3 Tests",
        "sub": "Review > 180d = NPA",
        "tone": "teal"
      },
      {
        "t": 998.0,
        "label": "Upgrade",
        "big": "100% Arrears",
        "sub": "All loans cleared",
        "tone": "gold"
      }
    ]
  }
];
