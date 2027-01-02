window.ABM_C25_CHAPTERS = window.ABM_C25_CHAPTERS || {};
window.ABM_C25_CHAPTERS[3] = [
  {
    "t0": 650.72,
    "kind": "question",
    "heading": "Watch Out: Interest Suspense",
    "question": "Deduct unrealised interest (Interest Suspense) FIRST",
    "question2": "Never a real part of the loan",
    "question2At": 660.0,
    "question3": "Outstanding ₹66L (incl. ₹6L interest suspense)",
    "question3At": 663.2,
    "question4": "Security ₹40L · First doubtful year (D1) — provision?",
    "question4At": 668.6,
    "question5": "D1 rate on covered part = 25% · What is the provision?",
    "question5At": 671.0,
    "hold": {
      "start": 674.46,
      "end": 699.46,
      "dur": 25.0
    },
    "revealAt": 699.63,
    "answer": "₹30 lakh",
    "aCues": [
      {
        "t": 700.0,
        "text": "Net loan: ₹66L − ₹6L = ₹60 lakh"
      },
      {
        "t": 702.5,
        "text": "Covered 25% of ₹40L = ₹10L · Uncovered ₹20L in full"
      },
      {
        "t": 707.2,
        "text": "Total Provision: ₹10L + ₹20L = ₹30 lakh"
      }
    ],
    "answerTone": "teal"
  },
  {
    "t0": 708.76,
    "kind": "cards",
    "heading": "ECGC & CGTMSE Guarantee Cover",
    "cards": [
      {
        "t": 708.9,
        "label": "",
        "tone": "teal",
        "big": "ECGC Cover",
        "sub": "Extra protection on some loans",
        "sub2": "Export Credit Guarantee Corp",
        "sub2At": 712.0
      },
      {
        "t": 717.8,
        "label": "",
        "tone": "gold",
        "big": "CGTMSE Trust",
        "sub": "Credit guarantee for small units",
        "sub2": "Pays bank a share on default",
        "sub2At": 723.2
      },
      {
        "t": 726.8,
        "label": "",
        "tone": "coral",
        "big": "Right Order",
        "sub": "50% ECGC on whole loan? Wrong!",
        "sub2": "Do NOT start with the full loan",
        "sub2At": 730.8,
        "sub3": "Subtract security FIRST",
        "sub3At": 735.2
      }
    ],
    "foot": {
      "t": 733.3,
      "text": "Wrong start: taking cover on full loan",
      "text2": "Cover applies ONLY to the uncovered balance",
      "text2At": 737.5,
      "tone": "coral"
    }
  },
  {
    "t0": 740.12,
    "kind": "calcSum",
    "heading": "Worked Example: ECGC in D1",
    "given": {
      "t": 740.12,
      "text": "Loan ₹100L · Doubtful Year 1 (D1)",
      "cues": [
        {
          "t": 742.0,
          "text": "Loan ₹100 lakh · First doubtful year (25%)"
        },
        {
          "t": 746.2,
          "text": "Security ₹40L · ECGC cover 50%"
        }
      ]
    },
    "steps": [
      {
        "t": 750.2,
        "text": "1. Balance after security: ₹100L − ₹40L = ₹60L",
        "tone": "gold"
      },
      {
        "t": 753.4,
        "text": "2. ECGC takes 50% of ₹60L = ₹30L",
        "tone": "teal"
      },
      {
        "t": 756.4,
        "text": "3. Net uncovered ₹30L × 100% = ₹30L",
        "tone": "coral"
      },
      {
        "t": 760.8,
        "text": "4. Covered security ₹40L × 25% = ₹10L",
        "tone": "gold"
      }
    ],
    "foot": {
      "t": 764.8,
      "text": "Total Provision: ₹30L + ₹10L = ₹40 lakh",
      "tone": "teal"
    }
  },
  {
    "t0": 766.7,
    "kind": "question",
    "heading": "Your Turn: ECGC in D2",
    "question": "Now your turn",
    "question2": "Loan doubtful for 2 years (D2: 40% on covered)",
    "question2At": 768.5,
    "question3": "Outstanding ₹60L · Security ₹20L · ECGC 50% — provision?",
    "question3At": 771.0,
    "hold": {
      "start": 777.694,
      "end": 817.694,
      "dur": 40.0
    },
    "revealAt": 818.24,
    "answer": "₹28 lakh",
    "aCues": [
      {
        "t": 818.5,
        "text": "Uncovered: ₹60L − ₹20L = ₹40L"
      },
      {
        "t": 820.6,
        "text": "ECGC takes 50% (₹20L) → ₹20L left uncovered"
      },
      {
        "t": 824.0,
        "text": "Security: 40% of ₹20L = ₹8L"
      },
      {
        "t": 826.8,
        "text": "Total: ₹20L + ₹8L = ₹28 lakh"
      }
    ],
    "answerTone": "teal"
  },
  {
    "t0": 830.04,
    "kind": "cards",
    "heading": "CGTMSE Guarantee Order & Cap",
    "cards": [
      {
        "t": 830.2,
        "label": "Same Order",
        "body": "CGTMSE follows the ECGC order",
        "tone": "teal"
      },
      {
        "t": 833.0,
        "label": "Security First",
        "body": "Subtract security, then apply cover",
        "tone": "gold"
      },
      {
        "t": 836.5,
        "label": "RBI Cap Rule",
        "body": "Least of 75% loan, 75% open, or cap",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 847.0,
    "kind": "question",
    "heading": "Your Turn: CGTMSE Cover",
    "question": "Loan ₹20L · Doubtful > 2 yrs (D2–3: 40%)",
    "question2": "Security is ₹4 lakh",
    "question2At": 851.5,
    "question3": "Apply the CGTMSE cap rule — what is the provision?",
    "question3At": 853.0,
    "hold": {
      "start": 855.504,
      "end": 885.504,
      "dur": 30.0
    },
    "revealAt": 885.79,
    "answer": "₹5.60 lakh (₹5,60,000)",
    "aCues": [
      {
        "t": 886.0,
        "text": "Uncovered: ₹20L − ₹4L = ₹16 lakh"
      },
      {
        "t": 888.0,
        "text": "CGTMSE 75% of ₹16L = ₹12L → ₹4L left uncovered"
      },
      {
        "t": 892.5,
        "text": "Security: 40% of ₹4L = ₹1.6L"
      },
      {
        "t": 895.6,
        "text": "Total: ₹4L + ₹1.6L = ₹5.60 lakh"
      }
    ],
    "answerTone": "teal"
  },
  {
    "t0": 897.9,
    "kind": "cards",
    "heading": "Nostro Unreconciled Entries",
    "cards": [
      {
        "t": 898.1,
        "label": "",
        "tone": "teal",
        "big": "Nostro Account",
        "sub": "Not a loan — bank's account abroad",
        "sub2": "Our account held in a foreign bank",
        "sub2At": 901.6
      },
      {
        "t": 905.5,
        "label": "",
        "tone": "coral",
        "big": "Debit > 2 Yrs",
        "sub": "Unmatched debit entry abroad",
        "sub2": "After 2 years → 100% provision",
        "sub2At": 910.6
      },
      {
        "t": 914.2,
        "label": "",
        "tone": "gold",
        "big": "Credit > 3 Yrs",
        "sub": "Unmatched credit entry abroad",
        "sub2": "Blocked Account → counts for CRR & SLR",
        "sub2At": 916.6
      }
    ]
  },
  {
    "t0": 927.22,
    "kind": "cards",
    "heading": "PCR & Expected Credit Loss (ECL)",
    "cards": [
      {
        "t": 927.4,
        "label": "",
        "tone": "teal",
        "big": "PCR Formula",
        "sub": "Provisioning Coverage Ratio",
        "sub2": "Protection against bad loans",
        "sub2At": 929.8,
        "sub3": "Provisions ÷ Gross NPAs",
        "sub3At": 936.8
      },
      {
        "t": 940.8,
        "label": "",
        "tone": "gold",
        "big": "No RBI Floor",
        "sub": "Old notes say 70% — outdated!",
        "sub2": "Today: no RBI minimum; bank decides",
        "sub2At": 943.6,
        "sub3": "70% was one-time (Sept 2010)",
        "sub3At": 948.0
      },
      {
        "t": 952.6,
        "label": "",
        "tone": "coral",
        "big": "ECL (Apr 2027)",
        "sub": "Expected Credit Loss from 1 Apr 2027",
        "sub2": "Set aside for expected losses",
        "sub2At": 958.0,
        "sub3": "Exam cut-off: current IRAC rules apply",
        "sub3At": 966.0
      }
    ],
    "foot": {
      "t": 933.2,
      "text": "PCR = Provisions / Gross NPAs",
      "tone": "teal"
    }
  },
  {
    "t0": 970.6,
    "kind": "cards",
    "heading": "ECL Framework: Three Stages",
    "cards": [
      {
        "t": 970.8,
        "label": "",
        "tone": "teal",
        "big": "Stage 1",
        "sub": "Healthy loan — 12-month ECL",
        "sub2": "Next 12 months expected losses",
        "sub2At": 974.8
      },
      {
        "t": 980.0,
        "label": "",
        "tone": "gold",
        "big": "Stage 2",
        "sub": "Risk jumped (usually > 30d late)"
      },
      {
        "t": 985.5,
        "label": "",
        "tone": "coral",
        "big": "Stage 3",
        "sub": "Bad / impaired loan",
        "sub2": "Stage 2 & 3 → Lifetime ECL",
        "sub2At": 988.6
      }
    ]
  }
];
