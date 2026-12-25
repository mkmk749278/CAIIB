/* AR Chapter 3 */
(function (root) {
  root.AR_CHAPTERS = root.AR_CHAPTERS || {};
  root.AR_CHAPTERS[3] = [
  {
    "lid": "N040",
    "ch": 3,
    "t0": 751.858,
    "t_line_end": 763.018,
    "hold": [
      763.208,
      768.208
    ],
    "kind": "pause",
    "tag": "3 O'CLOCK · TRADE DOCS",
    "title": "CIF Rotterdam · Storm Sinks Container",
    "items": [],
    "question": "Ship leaves Chennai and sinks — whose loss?",
    "options": [
      "Seller's Loss",
      "Buyer's Loss"
    ],
    "t1": 768.398,
    "sents": [
      [
        751.858,
        753.838
      ],
      [
        753.838,
        756.578
      ],
      [
        757.258,
        761.518
      ],
      [
        762.058,
        763.018
      ]
    ],
    "sub_ts": [
      751.858,
      753.838,
      757.258,
      762.058
    ]
  },
  {
    "lid": "N041",
    "ch": 3,
    "t0": 768.398,
    "t_line_end": 783.218,
    "hold": null,
    "kind": "pipeline",
    "tag": "CIF RISK TRANSFER",
    "title": "Buyer's Loss Once On Board",
    "items": [],
    "steps": [
      {
        "n": "1",
        "label": "On Board",
        "sub": "Risk passes at Chennai",
        "tone": "gold"
      },
      {
        "n": "2",
        "label": "Clean Docs",
        "sub": "Bank pays on docs",
        "tone": "teal"
      }
    ],
    "t1": 783.998,
    "sents": [
      [
        768.398,
        769.178
      ],
      [
        769.698,
        776.878
      ],
      [
        777.538,
        783.218
      ]
    ],
    "sub_ts": [
      768.398,
      769.698,
      777.538
    ],
    "step2_t": 777.538
  },
  {
    "lid": "N042",
    "ch": 3,
    "t0": 783.998,
    "t_line_end": 798.278,
    "hold": null,
    "kind": "split",
    "tag": "INCOTERMS 2020",
    "title": "11 Rules · DPU Replaced DAT",
    "items": [],
    "parts": [
      {
        "label": "7 Any Transport",
        "frac": 0.62,
        "tone": "gold"
      },
      {
        "label": "4 Sea Only",
        "frac": 0.38,
        "tone": "teal"
      }
    ],
    "note": "DPU = Delivered at Place Unloaded",
    "t1": 798.278,
    "sents": [
      [
        783.998,
        790.258
      ],
      [
        790.878,
        795.498
      ],
      [
        796.078,
        798.278
      ]
    ],
    "sub_ts": [
      783.998,
      790.878,
      796.078
    ]
  },
  {
    "lid": "N042a",
    "ch": 3,
    "t0": 798.278,
    "t_line_end": 814.938,
    "hold": null,
    "kind": "cards2",
    "tag": "INCOTERMS 2020 SHIFTS",
    "title": "Two Practical Additions",
    "items": [],
    "cards": [
      {
        "kicker": "FCA",
        "big": "On-Board BL",
        "sub": "Buyer instructs carrier",
        "tone": "gold"
      },
      {
        "kicker": "FCA & D RULES",
        "big": "Own Truck",
        "sub": "Seller or buyer transport",
        "tone": "teal"
      }
    ],
    "t1": 815.638,
    "sents": [
      [
        798.278,
        800.078
      ],
      [
        800.718,
        808.738
      ],
      [
        808.738,
        814.938
      ]
    ],
    "sub_ts": [
      798.278,
      800.718,
      808.738
    ],
    "right_t": 808.738
  },
  {
    "lid": "N042b",
    "ch": 3,
    "t0": 815.638,
    "t_line_end": 825.878,
    "hold": null,
    "kind": "pair",
    "tag": "UNLOADING TRAP",
    "title": "DDP vs DPU",
    "items": [],
    "left": {
      "kicker": "DDP",
      "big": "Buyer Unloads",
      "sub": "Seller does NOT unload",
      "tone": "coral"
    },
    "right": {
      "kicker": "DPU",
      "big": "Seller Unloads",
      "sub": "Only rule where seller unloads",
      "tone": "gold"
    },
    "t1": 826.658,
    "sents": [
      [
        815.638,
        816.638
      ],
      [
        817.078,
        821.338
      ],
      [
        821.738,
        822.458
      ],
      [
        822.998,
        825.878
      ]
    ],
    "sub_ts": [
      815.638,
      817.078,
      821.738,
      822.998
    ]
  },
  {
    "lid": "N043",
    "ch": 3,
    "t0": 826.658,
    "t_line_end": 838.058,
    "hold": null,
    "kind": "strike",
    "tag": "UCP 600",
    "title": "39 Articles · All LCs Irrevocable",
    "items": [],
    "old_text": "UCP 500 (49 articles)",
    "new_text": "UCP 600 (39 articles · Irrevocable)",
    "note": "No revocable LC by default",
    "t1": 838.718,
    "sents": [
      [
        826.658,
        829.418
      ],
      [
        829.918,
        832.818
      ],
      [
        832.818,
        838.058
      ]
    ],
    "sub_ts": [
      826.658,
      829.918,
      832.818
    ]
  },
  {
    "lid": "N044",
    "ch": 3,
    "t0": 838.718,
    "t_line_end": 851.438,
    "hold": null,
    "kind": "cards3",
    "tag": "UCP 600 NUMBERS",
    "title": "Three Core Deadlines",
    "items": [],
    "cards": [
      {
        "kicker": "EXAMINE DOCS",
        "big": "5 Days",
        "sub": "Banking days max",
        "tone": "gold"
      },
      {
        "kicker": "REFUSAL",
        "big": "1 Notice",
        "sub": "List all discrepancies",
        "tone": "coral"
      },
      {
        "kicker": "TRANSPORT DOCS",
        "big": "21 Days",
        "sub": "After shipment",
        "tone": "teal"
      }
    ],
    "t1": 852.158,
    "sents": [
      [
        838.718,
        840.338
      ],
      [
        840.938,
        843.238
      ],
      [
        843.638,
        847.038
      ],
      [
        847.238,
        851.438
      ]
    ],
    "sub_ts": [
      838.718,
      840.938,
      843.638,
      847.238
    ]
  },
  {
    "lid": "N044a",
    "ch": 3,
    "t0": 852.158,
    "t_line_end": 865.998,
    "hold": null,
    "kind": "cards3",
    "tag": "BILL OF LADING",
    "title": "Three Legal Functions",
    "items": [],
    "cards": [
      {
        "kicker": "1",
        "big": "Receipt",
        "sub": "Goods on ship",
        "tone": "gold"
      },
      {
        "kicker": "2",
        "big": "Contract",
        "sub": "Evidence of carriage",
        "tone": "teal"
      },
      {
        "kicker": "3",
        "big": "Title",
        "sub": "Holder claims goods",
        "tone": "gold"
      }
    ],
    "t1": 866.778,
    "sents": [
      [
        852.158,
        856.238
      ],
      [
        856.698,
        859.138
      ],
      [
        859.578,
        861.398
      ],
      [
        861.398,
        865.998
      ]
    ],
    "sub_ts": [
      852.158,
      856.698,
      859.578,
      861.398
    ]
  },
  {
    "lid": "N044b",
    "ch": 3,
    "t0": 866.778,
    "t_line_end": 869.278,
    "hold": [
      869.558,
      874.558
    ],
    "kind": "pause",
    "tag": "BILL OF LADING",
    "title": "Date of Issue vs Shipment Date",
    "items": [],
    "question": "Must Bill of Lading date and shipment date match?",
    "options": [
      "Always Same",
      "Not Always"
    ],
    "t1": 874.838,
    "sents": [
      [
        866.778,
        869.278
      ]
    ],
    "sub_ts": [
      866.778
    ]
  },
  {
    "lid": "N044c",
    "ch": 3,
    "t0": 874.838,
    "t_line_end": 880.698,
    "hold": null,
    "kind": "cards1",
    "tag": "ON-BOARD NOTATION",
    "title": "On-Board Date Wins",
    "items": [],
    "card": {
      "kicker": "SHIPMENT DATE",
      "big": "On-Board Note",
      "sub": "Separate dated note governs",
      "tone": "gold"
    },
    "t1": 881.258,
    "sents": [
      [
        874.838,
        875.418
      ],
      [
        875.958,
        880.698
      ]
    ],
    "sub_ts": [
      874.838,
      875.958
    ]
  },
  {
    "lid": "N044d",
    "ch": 3,
    "t0": 881.258,
    "t_line_end": 899.838,
    "hold": null,
    "kind": "pair",
    "tag": "BILL OF LADING CONTENTS",
    "title": "Full Set of Originals",
    "items": [],
    "left": {
      "kicker": "MUST SHOW",
      "big": "Goods + Ship",
      "sub": "Signed by carrier / agent",
      "tone": "gold"
    },
    "right": {
      "kicker": "COPIES",
      "big": "Info Only",
      "sub": "Cannot claim goods",
      "tone": "coral"
    },
    "t1": 900.478,
    "sents": [
      [
        881.258,
        882.298
      ],
      [
        882.698,
        886.658
      ],
      [
        887.138,
        891.338
      ],
      [
        891.758,
        894.278
      ],
      [
        894.278,
        899.838
      ]
    ],
    "sub_ts": [
      881.258,
      882.698,
      887.138,
      891.758,
      894.278
    ]
  },
  {
    "lid": "N044e",
    "ch": 3,
    "t0": 900.478,
    "t_line_end": 914.258,
    "hold": null,
    "kind": "cards1",
    "tag": "UCP HISTORY",
    "title": "Documents on Their Face",
    "items": [],
    "card": {
      "kicker": "FIRST USED IN",
      "big": "UCP 222 (1962)",
      "sub": "Exam history recall",
      "tone": "teal"
    },
    "t1": 914.258,
    "sents": [
      [
        900.478,
        902.358
      ],
      [
        903.018,
        904.838
      ],
      [
        905.418,
        907.838
      ],
      [
        908.338,
        914.258
      ]
    ],
    "sub_ts": [
      900.478,
      903.018,
      905.418,
      908.338
    ]
  }
];
})(window);
