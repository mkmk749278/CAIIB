window.B11b_CHAPTERS = window.B11b_CHAPTERS || {};
window.B11b_CHAPTERS[3] = [
  {
    "t0": 718.357,
    "kind": "question",
    "heading": "Red Flag Check · Liquidity Facility",
    "question": "Liquidity facility drawn > 90 days?",
    "questionAt": 725.977,
    "revealAt": 732.937,
    "answer": "Turns NPA + 100% provision",
    "answer2": "Next: Credit Derivatives",
    "answer2At": 739.597,
    "hold": {
      "start": 728.187,
      "end": 732.187,
      "dur": 4
    }
  },
  {
    "t0": 740.437,
    "kind": "cards",
    "heading": "1 · Credit Default Swap (CDS)",
    "cards": [
      {
        "t": 744.157,
        "label": "Protection Buyer",
        "body": "Pays regular bps fee",
        "tone": "teal"
      },
      {
        "t": 751.117,
        "label": "Credit Event",
        "body": "Bankruptcy or default",
        "tone": "coral"
      },
      {
        "t": 757.1,
        "label": "Settlement",
        "body": "Physical · Cash · FIMMDA",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 765.7,
    "kind": "cards",
    "heading": "CDS · What Actually Transfers",
    "cards": [
      {
        "t": 766.4,
        "label": "Common Myth",
        "body": "Moves market price risk too",
        "tone": "coral"
      },
      {
        "t": 772.877,
        "label": "Key Rule",
        "body": "Credit risk only · Bond stays",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 776.397,
    "kind": "cards",
    "heading": "2 · Total Return Swap (TRS)",
    "cards": [
      {
        "t": 780.617,
        "label": "TR Payer",
        "body": "Passes coupons + price gains",
        "tone": "teal"
      },
      {
        "t": 785.917,
        "label": "TR Receiver",
        "body": "Pays rate + absorbs loss",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 793.277,
    "kind": "trap",
    "heading": "CDS vs TRS · Exam Trap (Dec 2023)",
    "myth": {
      "t": 793.277,
      "label": "Wrong Assumption",
      "body": "CDS sells asset & market price risk",
      "strikeAt": 801.497
    },
    "truth": {
      "t": 805.317,
      "label": "CDS Buyer's Aim",
      "body": "Shift credit risk · Keep loan & client"
    }
  },
  {
    "t0": 814.917,
    "kind": "cards",
    "heading": "3 · Credit Linked Note (CLN)",
    "cards": [
      {
        "t": 818.877,
        "label": "Funded",
        "body": "Bond + CDS",
        "tone": "teal"
      },
      {
        "t": 828.917,
        "label": "Double Risk",
        "body": "Borrower + Issuer",
        "tone": "coral"
      },
      {
        "t": 840.597,
        "label": "4th Tool",
        "body": "Credit Spread Option",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 836.697,
      "text": "Exam staple (rare in India)",
      "tone": "gold"
    }
  },
  {
    "t0": 843.817,
    "kind": "cards",
    "heading": "Unfunded CDS vs Funded CLN",
    "cards": [
      {
        "t": 853.137,
        "label": "Unfunded CDS",
        "body": "Periodic bps · Reference risk",
        "tone": "teal"
      },
      {
        "t": 860.637,
        "label": "Funded CLN",
        "body": "Cash upfront · Double risk",
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 844.263,
      "text": "Tested: Jun 2019 & Dec 2026",
      "tone": "gold"
    }
  },
  {
    "t0": 867.777,
    "kind": "cards",
    "heading": "4 · Credit Spread Option (CSO)",
    "cards": [
      {
        "t": 871.257,
        "label": "Trigger",
        "body": "Spread widens > strike",
        "tone": "gold"
      },
      {
        "t": 874.377,
        "label": "Key Point",
        "body": "Pays even without default",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 876.157,
    "kind": "cards",
    "heading": "Credit Derivatives vs Insurance / BG",
    "cards": [
      {
        "t": 882.197,
        "label": "Insurance",
        "body": "Insurable interest · No trade",
        "tone": "coral"
      },
      {
        "t": 885.557,
        "label": "BG & LC",
        "body": "Back one borrower's trade",
        "tone": "teal"
      },
      {
        "t": 892.937,
        "label": "Derivatives",
        "body": "Standardised · Novation exit",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 902.977,
    "kind": "question",
    "heading": "Check 1 · Credit + Market Risk",
    "question": "Which moves BOTH credit & market risk?",
    "questionAt": 906.997,
    "options": [
      {
        "t": 909.937,
        "text": "CDS",
        "correct": false
      },
      {
        "t": 911.077,
        "text": "TRS",
        "correct": true,
        "revealTone": "gold"
      }
    ],
    "revealAt": 916.077,
    "answer": "TRS (Total Return Swap)",
    "hold": {
      "start": 911.757,
      "end": 915.757,
      "dur": 4
    }
  },
  {
    "t0": 917.517,
    "kind": "question",
    "heading": "Check 2 · CLN Extra Risk",
    "question": "Why does a CLN investor carry more risk?",
    "questionAt": 918.697,
    "revealAt": 930.477,
    "answer": "Issuer default + Reference default",
    "hold": {
      "start": 924.217,
      "end": 928.217,
      "dur": 4
    }
  },
  {
    "t0": 935.057,
    "kind": "cards",
    "heading": "Four Credit Derivatives Recap",
    "cards": [
      {
        "t": 937.217,
        "label": "CDS",
        "body": "Credit risk alone",
        "tone": "teal"
      },
      {
        "t": 941.977,
        "label": "TRS",
        "body": "Credit + Market risk",
        "tone": "gold"
      },
      {
        "t": 946.657,
        "label": "CLN",
        "body": "Funded + Issuer risk",
        "tone": "coral"
      },
      {
        "t": 950.397,
        "label": "CSO",
        "body": "Spread widens (no default)",
        "tone": "gold"
      }
    ]
  }
];
