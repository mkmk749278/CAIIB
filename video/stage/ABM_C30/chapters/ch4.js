window.ABM_C30_CHAPTERS = window.ABM_C30_CHAPTERS || {};
window.ABM_C30_CHAPTERS[4] = [
  {
    "t0": 655.92,
    "kind": "question",
    "heading": "Case Study · Q1 Corporate Applicant",
    "question": "Kayadhu Commercial Bank, Hingoli",
    "qCues": [
      {
        "t": 659.6,
        "text": "Credit desk · 5 questions"
      },
      {
        "t": 663.5,
        "text": "Borrower: Asna Oil Mills"
      },
      {
        "t": 668.12,
        "text": "Q1: Company files & names IRP. Allowed?"
      }
    ],
    "revealAt": 683.26,
    "answer": "May file — IBBI names IRP",
    "answerTone": "teal",
    "hold": {
      "start": 676.966,
      "end": 682.966,
      "dur": 6
    }
  },
  {
    "t0": 687.44,
    "kind": "question",
    "heading": "Case Study · Q2 CoC Quorum",
    "question": "Q2: Total CoC votes = ₹100 Cr.",
    "question2": "₹30 Cr attends first meeting. Valid?",
    "question2At": 693,
    "revealAt": 704.4,
    "answer": "No — Quorum needs 33% (30% < 33%)",
    "answerTone": "coral",
    "hold": {
      "start": 697.146,
      "end": 704.146,
      "dur": 7
    }
  },
  {
    "t0": 707.98,
    "kind": "calcSum",
    "heading": "Case Study · Q3 Dissenting Lender",
    "given": {
      "t": 707.98,
      "text": "Q3: Plan ₹55 Cr",
      "cues": [
        {
          "t": 713.4,
          "text": "Sale value = ₹45 Cr"
        },
        {
          "t": 715.4,
          "text": "CIRP costs = ₹5 Cr (both)"
        },
        {
          "t": 717.8,
          "text": "Dissenting bank share = 20%"
        }
      ]
    },
    "prompt": {
      "t": 722.9,
      "text": "Minimum payout for dissenting bank?",
      "until": 755.1
    },
    "steps": [
      {
        "t": 755.1,
        "text": "Sale: (45 − 5) × 20% = ₹8 Cr",
        "tone": "gold"
      },
      {
        "t": 760.5,
        "text": "Plan: (55 − 5) × 20% = ₹10 Cr",
        "tone": "neutral"
      },
      {
        "t": 764.42,
        "text": "Take the lower amount",
        "text2": "Minimum = ₹8 Cr",
        "text2At": 765.2,
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 724.906,
      "end": 754.906,
      "dur": 30
    }
  },
  {
    "t0": 766.82,
    "kind": "question",
    "heading": "Case Study · Q4 Operational Creditor",
    "question": "Q4: Supplier gets ₹0 in sale, ₹2 Cr in plan. Minimum?",
    "revealAt": 785.56,
    "answer": "₹2 Cr — Supplier gets HIGHER",
    "answerTone": "teal",
    "hold": {
      "start": 777.306,
      "end": 785.306,
      "dur": 8
    }
  },
  {
    "t0": 788.36,
    "kind": "question",
    "heading": "Case Study · Q5 Plan Breach Penalty",
    "question": "Q5: Buyer breaks ₹55 Cr approved plan.",
    "question2": "What is the highest penalty?",
    "question2At": 793.9,
    "revealAt": 810.56,
    "answer": "20% of ₹55 Cr = ₹11 Cr",
    "answer2": "₹11 Cr > ₹1 Cr → Max ₹11 Cr",
    "answer2At": 813.8,
    "answerTone": "gold",
    "hold": {
      "start": 795.336,
      "end": 810.336,
      "dur": 15
    }
  },
  {
    "t0": 816.16,
    "kind": "question",
    "heading": "Recall Check · Four Key Rules",
    "question": "Now from memory:",
    "qCues": [
      {
        "t": 817.8,
        "text": "1. Three CoC voting numbers?"
      },
      {
        "t": 821.2,
        "text": "2. Three CIRP time limits (days)?"
      },
      {
        "t": 823.4,
        "text": "3. When does 12A window close?"
      },
      {
        "t": 826.5,
        "text": "4. Dissenting lender minimum?"
      }
    ],
    "hold": {
      "start": 829.346,
      "end": 859.346,
      "dur": 30
    }
  },
  {
    "t0": 859.52,
    "kind": "mindMap",
    "heading": "Class Mind Map · CIRP under IBC",
    "center": "CIRP",
    "branches": [
      {
        "t": 859.52,
        "label": "CoC Votes",
        "big": "51% / 66% / 90%",
        "tone": "gold"
      },
      {
        "t": 865.4,
        "label": "Time Limits",
        "big": "180 / +90 / 330d",
        "tone": "teal"
      },
      {
        "t": 870,
        "label": "12A Window",
        "big": "Closes at 1st RFRP",
        "tone": "coral"
      },
      {
        "t": 873.2,
        "label": "Dissenting FC",
        "big": "Lower of 2 values",
        "tone": "gold"
      }
    ],
    "doneAt": 875.5,
    "hubTitle": "CIRP"
  },
  {
    "t0": 877.2,
    "kind": "safeEnd",
    "title": "Next Class",
    "body": "A question to take home",
    "tone": "gold",
    "cues": [
      {
        "t": 879.6,
        "text": "No buyer → Company liquidated"
      },
      {
        "t": 883.4,
        "text": "Workers, banks, tax, owners in line"
      },
      {
        "t": 888.5,
        "text": "Who is first, and who is last?"
      },
      {
        "t": 892.7,
        "text": "Strip full: Day 1 to Day 330"
      }
    ],
    "hold": {
      "start": 890.436,
      "end": 892.436,
      "dur": 2
    }
  },
  {
    "t0": 897.4,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 900.5,
    "tone": "gold"
  }
];
