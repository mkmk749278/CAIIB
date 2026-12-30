window.BR_CHAPTERS = window.BR_CHAPTERS || {};
window.BR_CHAPTERS[5] = [
  {
    "t0": 750.93,
    "kind": "cards",
    "heading": "3:00 PM \u00b7 Queue Outside the Branch",
    "cards": [
      {
        "t": 750.93,
        "label": "Outside Door",
        "big": "Long Queue",
        "sub": "Machines back on",
        "tone": "coral",
        "sub2": "Queue down to the tea stall",
        "sub2At": 752.35
      },
      {
        "t": 758.7,
        "label": "Town Rumour",
        "big": "Bank Run",
        "sub": "Depositors want cash",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 763.43,
    "kind": "question",
    "heading": "3:00 PM \u00b7 Solvent vs Liquid",
    "question": "12% CRAR \u2014 healthy. Can it still die this week?",
    "options": [
      {
        "t": 767,
        "text": "Yes",
        "correct": true,
        "revealTone": "coral"
      },
      {
        "t": 768,
        "text": "No",
        "correct": false
      }
    ],
    "revealAt": 774.53,
    "answer": "Yes \u2014 it can still fail",
    "answerTone": "coral",
    "hold": {
      "start": 769.202,
      "end": 774.202,
      "dur": 5
    },
    "answer2": "Solvent = own more than we owe",
    "answer2At": 776.0,
    "answer3": "Liquid = have the cash today",
    "answer3At": 779.6,
    "answer4": "Queue outside wants cash today",
    "answer4At": 781.65
  },
  {
    "t0": 785.09,
    "kind": "cards",
    "heading": "Basel III Liquidity Ratios \u00b7 Both \u2265 100%",
    "cards": [
      {
        "t": 786.9,
        "label": "LCR (30 Days)",
        "big": "HQLA / Net Out",
        "sub": "Survive 30 bad days",
        "tone": "teal"
      },
      {
        "t": 791,
        "label": "NSFR (1 Year)",
        "big": "ASF / RSF",
        "sub": "Stable 1-year funding",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 798.03,
    "kind": "cards",
    "heading": "LCR & NSFR Formulas (\u00d7 100%)",
    "cards": [
      {
        "t": 800.9,
        "label": "LCR Formula",
        "big": "HQLA \u00f7 NCO",
        "sub": "30-day net cash outflow",
        "tone": "teal"
      },
      {
        "t": 807.1,
        "label": "NSFR Formula",
        "big": "ASF \u00f7 RSF",
        "sub": "Available \u00f7 Required",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 814.63,
    "kind": "calcSum",
    "heading": "Worked Sum 4 \u00b7 Liquidity Coverage Ratio",
    "given": {
      "t": 814.63,
      "text": "LCR = HQLA \u00f7 Net Cash Outflows",
      "text2": "HQLA = \u20b9360 crore",
      "text2At": 817.75,
      "text3": "HQLA \u20b9360 \u00b7 Out \u20b91,200 \u00b7 In \u20b91,000 cr",
      "text3At": 821.5
    },
    "prompt": {
      "t": 827.8,
      "text": "Find LCR % \u2014 watch the inflow cap!",
      "until": 864.47
    },
    "steps": [
      {
        "t": 864.47,
        "text": "Trap: inflows are capped!",
        "tone": "coral",
        "text2": "Cap = 75% \u00d7 1,200 = \u20b9900 cr",
        "text2At": 866.9
      },
      {
        "t": 874.04,
        "text": "Net Outflows = 1,200 \u2212 900 = \u20b9300 cr",
        "tone": "teal"
      },
      {
        "t": 878.4,
        "text": "LCR = 360 / 300 = 120% \u2713",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 829.222,
      "end": 864.222,
      "dur": 35,
      "pauseSign": true
    },
    "foot": {
      "t": 882.8,
      "text": "120% \u2265 100% \u2014 cash will last \u2713",
      "tone": "teal"
    }
  },
  {
    "t0": 884.67,
    "kind": "cards",
    "heading": "LCR Updates \u00b7 April 2026 & RBI Cash",
    "cards": [
      {
        "t": 884.67,
        "label": "Apr 2026",
        "big": "1-Min",
        "sub": "Phone exit",
        "sub2": "Instant mobile exit",
        "sub2At": 888.15,
        "tone": "gold"
      },
      {
        "t": 892.2,
        "label": "Digital",
        "big": "+2.5%",
        "sub": "Run-off",
        "tone": "coral"
      },
      {
        "t": 898.69,
        "label": "RBI Cash",
        "big": "LCR/NSFR",
        "sub": "Watch rule",
        "sub2": "LCR: excess CRR",
        "sub2At": 900.95,
        "sub3": "NSFR: all cash",
        "sub3At": 906.05,
        "tone": "teal"
      }
    ]
  }
];
