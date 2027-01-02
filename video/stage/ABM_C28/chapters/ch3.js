window.ABM_C28_CHAPTERS = window.ABM_C28_CHAPTERS || {};
window.ABM_C28_CHAPTERS[3] = [
  {
    "t0": 423.86,
    "kind": "cards",
    "heading": "Swiss Challenge Auction",
    "cards": [
      {
        "t": 435.48,
        "title": "Base Bid",
        "text": "First bilateral offer",
        "tone": "gold",
        "label": "Base Bid"
      },
      {
        "t": 442,
        "title": "Open Bidding",
        "text": "Invited rival offers",
        "tone": "teal",
        "label": "Open Bidding"
      },
      {
        "t": 448.28,
        "title": "Min Mark-up",
        "text": "5% to 15% of base bid",
        "tone": "gold",
        "label": "Min Mark-up"
      }
    ]
  },
  {
    "t0": 451.16,
    "kind": "calcSum",
    "heading": "Swiss Challenge · Example",
    "given": [
      "Base Bid: ₹60 Cr",
      "Min Step: 10%"
    ],
    "prompt": "Minimum Rival Bid & Match Right",
    "steps": [
      {
        "t": 457.42,
        "label": "Min Rival Bid",
        "value": "₹66 Cr (+10%)",
        "tone": "teal"
      },
      {
        "t": 459.94,
        "label": "Rival ₹68 Cr",
        "value": "Base matches or loses",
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
        "title": "Immediate Hit",
        "text": "Make provision at once",
        "tone": "coral",
        "label": "Immediate Hit"
      },
      {
        "t": 476.48,
        "title": "Higher Of",
        "text": "Bid discount OR normal prov",
        "tone": "gold",
        "label": "Higher Of"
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
        "title": "Single Buyer",
        "text": "All lenders ≥ ₹100 Cr",
        "tone": "gold",
        "label": "Single Buyer"
      },
      {
        "t": 498.28,
        "title": "ICA Joint Exit",
        "text": "75% value + 60% no. · any amt",
        "tone": "teal",
        "label": "ICA Joint Exit"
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
        "title": "Sales ≥ ₹100 Cr",
        "text": "2 external valuations",
        "tone": "gold",
        "label": "Sales ≥ ₹100 Cr"
      },
      {
        "t": 515,
        "title": "Old Rule Gone",
        "text": "Previously ₹50 Cr",
        "tone": "teal",
        "label": "Old Rule Gone"
      }
    ]
  },
  {
    "t0": 518.22,
    "kind": "question",
    "heading": "Quick Check · ICA Joint Exit",
    "question": "5 banks · ₹60 Cr total · ICA vote to exit",
    "question2": "Can they skip Swiss Challenge?",
    "question2At": 526,
    "revealAt": 537.42,
    "answer": "No — joint exit needs it for ANY amount",
    "answerTone": "coral",
    "hold": {
      "start": 529.17,
      "end": 537.17,
      "dur": 8
    }
  }
];
