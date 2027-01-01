window.ABM_C06_CHAPTERS = window.ABM_C06_CHAPTERS || {};
window.ABM_C06_CHAPTERS[4] = [
  {
    "t0": 605.04,
    "kind": "cards",
    "heading": "Case Study · Swamimalai Spinning",
    "cards": [
      {
        "t": 605.04,
        "label": "Credit Review",
        "big": "5 Questions",
        "sub": "Branch manager Thenmozhi",
        "sub2": "Reviews account with officer",
        "sub2At": 608.46,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 613.48,
        "label": "Borrower",
        "big": "Spinning Mills",
        "sub": "Swamimalai Spinning Mills",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 618.2,
    "kind": "calcSum",
    "heading": "Case Q1 · Operating Cash Flow",
    "given": {
      "t": 618.2,
      "text": "Q1 figures — Operating Cash Flow",
      "text2": "NP ₹90 L · Dep ₹30 L",
      "text2At": 620.22,
      "text3": "Int paid ₹12 L · FD int ₹10 L",
      "text3At": 625.34,
      "text4": "Debtors +40 · Stock +25 · Creditors +15",
      "text4At": 631.1
    },
    "prompt": {
      "t": 636.46,
      "until": 679.41,
      "text": "Find Operating Cash Flow for the mill"
    },
    "steps": [
      {
        "t": 679.7,
        "text": "90 + 30 + 12 − 10 = ₹122 L",
        "tone": "gold"
      },
      {
        "t": 685.68,
        "text": "122 − 40 − 25 + 15 = ₹72 L",
        "tone": "teal"
      },
      {
        "t": 691.12,
        "text": "Got 70? Missed both interest lines",
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 688.455,
      "text": "Operating Cash Flow = ₹72 L",
      "tone": "teal"
    },
    "hold": {
      "start": 639.41,
      "end": 679.41,
      "dur": 40.0
    }
  },
  {
    "t0": 694.46,
    "kind": "question",
    "heading": "Case Q2 · Loan Converted to Shares",
    "question": "Owner had a ₹25 L loan to the mill",
    "question2": "Converted ₹25 L loan into shares",
    "question2At": 699.74,
    "question3": "No money moved — where in Cash Flow?",
    "question3At": 703.66,
    "revealAt": 716.34,
    "answer": "Nowhere",
    "answer2": "Non-cash — Notes to accounts only",
    "answer2At": 719.88,
    "answerTone": "teal",
    "hold": {
      "start": 706.06,
      "end": 716.06,
      "dur": 10.0
    }
  },
  {
    "t0": 721.54,
    "kind": "calcSum",
    "heading": "Case Q3 · Funds Flow & Bank Action",
    "given": {
      "t": 721.54,
      "text": "In: Accruals ₹120 L + New Loan ₹60 L",
      "text2": "Out: Looms ₹180 L + Repaid ₹20 L + Div ₹10 L",
      "text2At": 729.74,
      "text3": "Find NWC change & diversion",
      "text3At": 736.22,
      "text4": "What should the bank ask the owner?",
      "text4At": 738.32
    },
    "steps": [
      {
        "t": 770.72,
        "text": "Long-term In = 120 + 60 = ₹180 L",
        "text2": "Long-term Out = 180 + 20 + 10 = ₹210 L",
        "text2At": 772.2,
        "tone": "gold"
      },
      {
        "t": 774.88,
        "text": "Shortfall = 180 − 210 = −₹30 L",
        "text2": "₹30 L short-term funds put in looms",
        "text2At": 776.3,
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 782.06,
      "text": "Ask owner for ₹30 L long-term funds",
      "tone": "coral"
    },
    "hold": {
      "start": 740.17,
      "end": 770.17,
      "dur": 30.0
    }
  },
  {
    "t0": 785.1,
    "kind": "question",
    "heading": "Case Q4 · Bank's Own Cash Flow",
    "question": "Loan int rec · Deposit int paid · Div paid",
    "question2": "Where do these three go?",
    "question2At": 789.76,
    "question3": "Which head in a bank's own CFS?",
    "question3At": 795.62,
    "revealAt": 810.015,
    "answer": "Both interests: Operating",
    "answer2": "Dividend paid: Financing",
    "answer2At": 812.3,
    "answerTone": "teal",
    "hold": {
      "start": 797.81,
      "end": 809.81,
      "dur": 12.0
    }
  },
  {
    "t0": 813.58,
    "kind": "question",
    "heading": "Case Q5 · Higher Cash Credit Limit?",
    "question": "Owner wants a higher Cash Credit limit",
    "question2": "What should the credit officer recommend?",
    "question2At": 819.18,
    "revealAt": 832.46,
    "answer": "Not now",
    "answer2": "Profit ₹90 L, cash ₹72 L · ₹30 L diverted",
    "answer2At": 833.58,
    "answerTone": "coral",
    "hold": {
      "start": 820.46,
      "end": 832.46,
      "dur": 12.0
    }
  },
  {
    "t0": 838.8,
    "kind": "cards",
    "heading": "Credit Officer's Conditions",
    "cards": [
      {
        "t": 838.8,
        "label": "Condition 1",
        "big": "Bring ₹30 L",
        "sub": "Plug diversion first",
        "sub2": "Owner brings long-term funds",
        "sub2At": 842.8,
        "tone": "coral",
        "highlight": true
      },
      {
        "t": 844.2,
        "label": "Condition 2",
        "big": "Collect Dues",
        "sub": "Recover stuck debtors",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 846.846,
    "kind": "question",
    "heading": "Growing Dividend Outflow",
    "question": "One quick calculation on dividend",
    "question2": "Dividend ₹10,000 rises 10% every year",
    "question2At": 851.37,
    "question3": "Outflow in Year 1 & Year 2? Which head?",
    "question3At": 857.65,
    "revealAt": 871.846,
    "answer": "Year 1: ₹11,000 · Year 2: ₹12,100",
    "answer2": "2nd 10% is on ₹11,000",
    "answer2At": 875.23,
    "answerTone": "teal",
    "hold": {
      "start": 861.546,
      "end": 871.546,
      "dur": 10.0
    }
  },
  {
    "t0": 879.5,
    "kind": "cards",
    "heading": "Growing Dividend · Cash Flow Head",
    "cards": [
      {
        "t": 879.5,
        "label": "Cash Flow Head",
        "big": "Financing",
        "sub": "Dividend paid is always Financing",
        "tone": "teal",
        "highlight": true
      }
    ]
  },
  {
    "t0": 883.366,
    "kind": "cards",
    "heading": "Cash Management Habits",
    "cards": [
      {
        "t": 883.366,
        "label": "Plan & Collect",
        "big": "Cash Budget",
        "sub": "Fund management habits",
        "sub2": "Plan money for the year",
        "sub2At": 885.81,
        "sub3": "Collect fast from buyers",
        "sub3At": 890.01,
        "sub4": "Pay on due day",
        "sub4At": 892.45,
        "tone": "gold",
        "highlight": true
      },
      {
        "t": 896.546,
        "label": "Idle Cash",
        "big": "Short-Term",
        "sub": "Invest spare cash safely",
        "sub2": "Cash management habits",
        "sub2At": 899.65,
        "sub3": "How much cash to hold?",
        "sub3At": 903.53,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 906.8,
    "kind": "cards",
    "heading": "Two Cash Models",
    "cards": [
      {
        "t": 906.8,
        "label": "Steady Cash Need",
        "big": "Baumol",
        "sub": "Optimal cash balance",
        "tone": "teal"
      },
      {
        "t": 912.346,
        "label": "Volatile Cash Need",
        "big": "Miller-Orr",
        "sub": "Upper & lower limits",
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 918.866,
    "kind": "question",
    "heading": "Picture to Remember",
    "question": "Three quick recall checks",
    "question2": "1. Company pays interest — which head?",
    "question2At": 920.11,
    "question3": "2. Bank pays interest — which head?",
    "question3At": 923.086,
    "question4": "3. Funds Flow: Uses > Sources means?",
    "question4At": 925.906,
    "revealAt": 946.426,
    "answer": "Company: Financing",
    "answer2": "Bank: Operating · Uses > Sources = Diversion",
    "answer2At": 948.39,
    "answerTone": "teal",
    "hold": {
      "start": 931.116,
      "end": 946.116,
      "dur": 15.0
    }
  },
  {
    "t0": 953.5,
    "kind": "safeEnd",
    "title": "Cash & Funds Flow",
    "body": "Short-term funds diverted to long-term",
    "title2": "Next Question",
    "title2At": 954.7,
    "tone": "gold"
  },
  {
    "t0": 957.3,
    "kind": "safeEnd",
    "title": "Next Question",
    "body": "All this is about last year",
    "body2": "Loan is for next year — how to test?",
    "body2At": 959.3,
    "body3": "How does a banker test future figures?",
    "body3At": 961.57,
    "tone": "gold"
  },
  {
    "t0": 965.246,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 967.666
  }
];
