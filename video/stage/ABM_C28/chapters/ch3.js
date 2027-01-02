window.ABM_C28_CHAPTERS = window.ABM_C28_CHAPTERS || {};
window.ABM_C28_CHAPTERS[3] = [
  {
    "t0": 423.86,
    "kind": "cards",
    "heading": "Swiss Challenge Auction",
    "cards": [
      {
        "t": 426.8,
        "label": "Base Bid",
        "big": "First Offer",
        "sub": "Unsolicited ARC offer",
        "cues": [
          {
            "t": 429.2,
            "text": "Could another pay more?"
          },
          {
            "t": 435.48,
            "text": "First bilateral offer"
          },
          {
            "t": 437.0,
            "text": "Called the base bid"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 442.0,
        "label": "Min Mark-up",
        "big": "5%–15%",
        "sub": "Open rival bidding",
        "cues": [
          {
            "t": 443.6,
            "text": "₹1 more is not enough"
          },
          {
            "t": 448.28,
            "text": "Min step: 5% to 15%"
          }
        ],
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 451.16,
    "kind": "calcSum",
    "heading": "Swiss Challenge · Example",
    "given": {
      "t": 451.4,
      "text": "Base Bid: ₹60 Cr · Min Step: 10%"
    },
    "steps": [
      {
        "t": 457.42,
        "text": "Min Rival Bid = ₹66 Cr (+10%)",
        "tone": "teal"
      },
      {
        "t": 459.94,
        "text": "Rival bids ₹68 Cr",
        "cues": [
          {
            "t": 461.3,
            "text": "First ARC gets right to match"
          },
          {
            "t": 464.0,
            "text": "Match ₹68 Cr or higher → wins"
          },
          {
            "t": 467.6,
            "text": "Else rival buyer wins"
          }
        ],
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 469.52,
    "kind": "cards",
    "heading": "If Bank Rejects Winner",
    "cards": [
      {
        "t": 472.5,
        "label": "Immediate Hit",
        "big": "Provide Now",
        "sub": "Make provision at once",
        "tone": "coral"
      },
      {
        "t": 476.48,
        "label": "Higher Of",
        "big": "Max Loss",
        "sub": "Bid discount OR normal prov",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 482.1,
    "kind": "cards",
    "heading": "When Swiss Challenge Is a Must",
    "cards": [
      {
        "t": 487.3,
        "label": "Single Buyer",
        "big": "≥ ₹100 Cr",
        "sub": "Bilateral offer threshold",
        "cues": [
          {
            "t": 491.4,
            "text": "Count ALL lenders' dues"
          }
        ],
        "tone": "gold"
      },
      {
        "t": 498.28,
        "label": "ICA Joint Exit",
        "big": "Any Amount",
        "sub": "75% value + 60% lenders",
        "cues": [
          {
            "t": 505.8,
            "text": "Mandatory for any amount"
          }
        ],
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 509.02,
    "kind": "cards",
    "heading": "External Valuations",
    "cards": [
      {
        "t": 512.76,
        "label": "Sales ≥ ₹100 Cr",
        "big": "2 Reports",
        "sub": "2 external valuations",
        "tone": "gold"
      },
      {
        "t": 515.0,
        "label": "Old Rule Gone",
        "big": "Was ₹50 Cr",
        "sub": "Now raised to ₹100 Cr",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 518.22,
    "kind": "question",
    "heading": "Quick Check · ICA Joint Exit",
    "question": "5 banks · ₹60 Cr total loan",
    "question2": "ICA vote to exit together",
    "question2At": 522.4,
    "question3": "Can they skip Swiss Challenge?",
    "question3At": 527.6,
    "revealAt": 537.9,
    "answer": "No — joint exit needs it for ANY amount",
    "answerTone": "coral",
    "hold": {
      "start": 529.17,
      "end": 537.17,
      "dur": 8
    }
  }
];
