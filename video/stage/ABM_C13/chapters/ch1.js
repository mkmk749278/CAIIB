window.ABM_C13_CHAPTERS = window.ABM_C13_CHAPTERS || {};
window.ABM_C13_CHAPTERS[1] = [
  {
    "t0": 0,
    "kind": "cards",
    "heading": "Trade Bills & TReDS",
    "cards": [
      {
        "t": 0.5,
        "label": "INVOICE",
        "big": "₹10 Lakh",
        "sub": "73 days credit",
        "subStages": [
          {
            "t": 12.74,
            "text": "Cash needed Monday"
          },
          {
            "t": 14.42,
            "text": "Keep calculator ready"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 19.38,
        "label": "CHANNEL",
        "big": "Bills + TReDS",
        "sub": "Instead of Cash Credit",
        "subStages": [
          {
            "t": 26.38,
            "text": "Beyond open book debts"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 28.7,
        "label": "TODAY",
        "big": "3 Skills",
        "sub": "Purchase vs Discount",
        "subStages": [
          {
            "t": 40.64,
            "text": "Spot fake friendly bills"
          },
          {
            "t": 42.98,
            "text": "Who bears TReDS loss"
          }
        ],
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 44.7,
    "kind": "cards",
    "heading": "Bill of Exchange · NI Act, 1881",
    "cards": [
      {
        "t": 44.7,
        "label": "DRAWER",
        "big": "Seller",
        "sub": "Binding instrument",
        "subStages": [
          {
            "t": 55.12,
            "text": "NI Act, 1881"
          },
          {
            "t": 65.74,
            "text": "Unconditional order"
          },
          {
            "t": 69.46,
            "text": "Signs written order"
          },
          {
            "t": 79.08,
            "text": "Supplies the goods"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 71.94,
        "label": "DRAWEE",
        "big": "Buyer",
        "sub": "Directed to pay",
        "subStages": [
          {
            "t": 81.46,
            "text": "Pays on due date"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 76.32,
        "label": "PAYEE",
        "big": "Bank",
        "sub": "Named recipient",
        "subStages": [
          {
            "t": 83.8,
            "text": "Finances the bill"
          }
        ],
        "tone": "neutral"
      }
    ]
  },
  {
    "t0": 87.52,
    "kind": "cards",
    "heading": "Bill Purchase vs Bill Discounting",
    "cards": [
      {
        "t": 87.52,
        "label": "DEMAND / SIGHT",
        "big": "Bill Purchase",
        "sub": "Draw the line",
        "subStages": [
          {
            "t": 94.18,
            "text": "Payable immediately"
          },
          {
            "t": 100.52,
            "text": "Bank buys outright"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 104.12,
        "label": "USANCE / TIME",
        "big": "Bill Discount",
        "sub": "60 / 73 / 90 days",
        "subStages": [
          {
            "t": 114.42,
            "text": "Interest cut upfront"
          },
          {
            "t": 117.54,
            "text": "73 days → Discounting"
          },
          {
            "t": 126.66,
            "text": "Never Bill Purchase"
          }
        ],
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 128.54,
    "kind": "cards",
    "heading": "Clean vs Documentary · D/P & D/A",
    "cards": [
      {
        "t": 128.54,
        "label": "CLEAN BILL",
        "big": "No LR / RR",
        "sub": "No transport papers",
        "subStages": [
          {
            "t": 142.06,
            "text": "Documentary = LR / RR / BL"
          }
        ],
        "tone": "neutral"
      },
      {
        "t": 143.66,
        "label": "D / P",
        "big": "Pay Cash",
        "sub": "Docs on payment",
        "subStages": [
          {
            "t": 153.52,
            "text": "Pay full cash first"
          },
          {
            "t": 163.9,
            "text": "Standard for sight bills"
          }
        ],
        "tone": "teal"
      },
      {
        "t": 151.54,
        "label": "D / A",
        "big": "Sign Accepted",
        "sub": "Docs on signature",
        "subStages": [
          {
            "t": 164.6,
            "text": "Buyer signs Accepted"
          },
          {
            "t": 174.68,
            "text": "Pay at maturity (73d)"
          }
        ],
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 177.32,
    "kind": "question",
    "heading": "Quick Check · Sight Bill",
    "question": "Seller brings a demand bill payable at sight",
    "hold": {
      "start": 188.04,
      "end": 193.04,
      "dur": 5,
      "pauseSign": true
    },
    "revealAt": 193.225,
    "answer": "Bill Purchase",
    "answerStages": [
      {
        "t": 198.62,
        "text": "Demand = Purchase · Usance = Discount"
      }
    ],
    "question2": "Bill Purchase or Bill Discounting?",
    "question2At": 184.48
  },
  {
    "t0": 201.92,
    "kind": "question",
    "heading": "Maturity Day Count",
    "question": "Count maturity day on a usance bill",
    "hold": {
      "start": 213.63,
      "end": 239.63,
      "dur": 26,
      "pauseSign": true
    },
    "revealAt": 239.84,
    "answer": "Jan 21 days left",
    "answerStages": [
      {
        "t": 245.78,
        "text": "Jan 21 + Feb 28 = 49"
      },
      {
        "t": 248.68,
        "text": "+ Mar 31 = 80 · + Apr 30 = 110"
      },
      {
        "t": 254,
        "text": "110 + 10 = 10 May 2027"
      }
    ],
    "question2": "Leave out the first day",
    "question2At": 206.22,
    "question3": "120 days from 10 Jan 2027 · Which day?",
    "question3At": 208.696
  }
];
