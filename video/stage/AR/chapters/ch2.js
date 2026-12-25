/* AR Chapter 2 */
(function (root) {
  root.AR_CHAPTERS = root.AR_CHAPTERS || {};
  root.AR_CHAPTERS[2] = [
  {
    "lid": "N023",
    "ch": 2,
    "t0": 334.64,
    "t_line_end": 347.36,
    "hold": [
      347.53,
      355.53
    ],
    "kind": "pause",
    "tag": "1 O'CLOCK · LRS",
    "title": "Liberalised Remittance Scheme",
    "items": [],
    "question": "Yearly LRS limit, and does returned money refill it?",
    "options": [
      "Yearly Limit?",
      "Refills if returned?"
    ],
    "t1": 355.7,
    "sents": [
      [
        334.64,
        337.2
      ],
      [
        337.62,
        343.32
      ],
      [
        343.66,
        347.36
      ]
    ],
    "sub_ts": [
      334.64,
      337.62,
      343.66
    ]
  },
  {
    "lid": "N024",
    "ch": 2,
    "t0": 355.7,
    "t_line_end": 364.06,
    "hold": null,
    "kind": "cards2",
    "tag": "1 O'CLOCK · LRS",
    "title": "$250,000 Per Financial Year",
    "items": [],
    "cards": [
      {
        "kicker": "ANNUAL CAP",
        "big": "$250,000",
        "sub": "All remittances combined",
        "tone": "gold"
      },
      {
        "kicker": "RETURNED FUNDS",
        "big": "No Refill",
        "sub": "Limit stays used",
        "tone": "coral"
      }
    ],
    "t1": 364.46,
    "sents": [
      [
        355.7,
        359.84
      ],
      [
        360.32,
        361.02
      ],
      [
        361.38,
        364.06
      ]
    ],
    "sub_ts": [
      355.7,
      360.32,
      361.38
    ]
  },
  {
    "lid": "N025",
    "ch": 2,
    "t0": 364.46,
    "t_line_end": 378.26,
    "hold": null,
    "kind": "pair",
    "tag": "WHO CAN USE LRS?",
    "title": "Individuals Only (Including Minors)",
    "items": [],
    "left": {
      "kicker": "ALLOWED",
      "big": "Individuals",
      "sub": "Higher for medical / study / emigration",
      "tone": "gold"
    },
    "right": {
      "kicker": "NOT ALLOWED",
      "big": "Entities",
      "sub": "No company, firm, or trust",
      "tone": "coral"
    },
    "t1": 378.26,
    "sents": [
      [
        364.46,
        367.1
      ],
      [
        367.48,
        369.88
      ],
      [
        370.22,
        378.26
      ]
    ],
    "sub_ts": [
      364.46,
      367.48,
      370.22
    ]
  },
  {
    "lid": "N026",
    "ch": 2,
    "t0": 378.26,
    "t_line_end": 388.06,
    "hold": null,
    "kind": "strike",
    "tag": "PAN REQUIREMENT",
    "title": "Mandatory on Every Remittance",
    "items": [],
    "old_text": "No PAN up to $25,000",
    "new_text": "PAN required every time",
    "note": "Zero exemption threshold",
    "t1": 388.06,
    "sents": [
      [
        378.26,
        379.24
      ],
      [
        379.24,
        381.22
      ],
      [
        381.22,
        385.5
      ],
      [
        385.5,
        388.06
      ]
    ],
    "sub_ts": [
      378.26,
      379.24,
      381.22,
      385.5
    ]
  },
  {
    "lid": "N027",
    "ch": 2,
    "t0": 388.06,
    "t_line_end": 399.58,
    "hold": null,
    "kind": "split",
    "tag": "TCS · APRIL 2026",
    "title": "First ₹10 Lakh Free Per Year",
    "items": [],
    "parts": [
      {
        "label": "₹10L Free (0%)",
        "frac": 0.5,
        "tone": "gold"
      },
      {
        "label": "Edu / Med: 2% (was 5%)",
        "frac": 0.5,
        "tone": "teal"
      }
    ],
    "note": "Threshold ₹10 lakh",
    "t1": 399.58,
    "sents": [
      [
        388.06,
        391.06
      ],
      [
        391.06,
        393.94
      ],
      [
        393.94,
        398.38
      ],
      [
        398.38,
        399.58
      ]
    ],
    "sub_ts": [
      388.06,
      391.06,
      393.94,
      398.38
    ]
  },
  {
    "lid": "N028",
    "ch": 2,
    "t0": 399.58,
    "t_line_end": 410.32,
    "hold": null,
    "kind": "cards3",
    "tag": "TCS RATES",
    "title": "Other Remittance Categories",
    "items": [],
    "cards": [
      {
        "kicker": "GIFTS / INVEST",
        "big": "20%",
        "sub": "Above ₹10 lakh",
        "tone": "coral"
      },
      {
        "kicker": "EDU LOAN",
        "big": "0% (Nil)",
        "sub": "Bank education loan",
        "tone": "gold"
      },
      {
        "kicker": "TOUR PACKAGE",
        "big": "2%",
        "sub": "From the first rupee",
        "tone": "teal"
      }
    ],
    "t1": 410.72,
    "sents": [
      [
        399.58,
        402.86
      ],
      [
        402.86,
        405.34
      ],
      [
        405.76,
        410.32
      ]
    ],
    "sub_ts": [
      399.58,
      402.86,
      405.76
    ]
  },
  {
    "lid": "N029",
    "ch": 2,
    "t0": 410.72,
    "t_line_end": 419.26,
    "hold": [
      419.53,
      439.53
    ],
    "kind": "pause",
    "tag": "SUM 3 · TCS",
    "title": "Medical Treatment Abroad from Savings",
    "items": [],
    "question": "How much TCS on ₹18 lakh sent from savings?",
    "given": [
      "Amount: ₹18 lakh · Purpose: Medical",
      "Threshold: ₹10L free · Rate: 2%"
    ],
    "long_pause": true,
    "t1": 439.8,
    "sents": [
      [
        410.72,
        411.66
      ],
      [
        411.66,
        417.68
      ],
      [
        418.28,
        419.26
      ]
    ],
    "sub_ts": [
      410.72,
      411.66,
      418.28
    ]
  },
  {
    "lid": "N030",
    "ch": 2,
    "t0": 439.8,
    "t_line_end": 446.12,
    "hold": null,
    "kind": "sum",
    "tag": "SUM 3 · SOLUTION",
    "title": "Taxable Portion Above ₹10 Lakh",
    "items": [],
    "steps": [
      "₹18 lakh − ₹10 lakh = ₹8 lakh",
      "2% × ₹8,00,000 = ₹16,000"
    ],
    "t1": 446.44,
    "sents": [
      [
        439.8,
        442.68
      ],
      [
        443.18,
        446.12
      ]
    ],
    "sub_ts": [
      439.8,
      443.18
    ]
  },
  {
    "lid": "N031",
    "ch": 2,
    "t0": 446.44,
    "t_line_end": 450.56,
    "hold": null,
    "kind": "cards1",
    "tag": "TCS CREDIT",
    "title": "Not an Extra Cost",
    "items": [],
    "card": {
      "kicker": "ADJUSTABLE",
      "big": "Income Tax Credit",
      "sub": "Claimed back in tax return",
      "tone": "gold"
    },
    "t1": 451.0,
    "sents": [
      [
        446.44,
        447.9
      ],
      [
        448.12,
        450.56
      ]
    ],
    "sub_ts": [
      446.44,
      448.12
    ]
  },
  {
    "lid": "N031a",
    "ch": 2,
    "t0": 451.0,
    "t_line_end": 466.0,
    "hold": null,
    "kind": "pair",
    "tag": "CONSULTANCY ABROAD",
    "title": "Company Limits Without RBI Approval",
    "items": [],
    "left": {
      "kicker": "INFRASTRUCTURE",
      "big": "$10 Million",
      "sub": "Per project",
      "tone": "gold"
    },
    "right": {
      "kicker": "OTHER PROJECTS",
      "big": "$1 Million",
      "sub": "Not LRS — company limit",
      "tone": "teal"
    },
    "t1": 466.5,
    "sents": [
      [
        451.0,
        453.2
      ],
      [
        453.76,
        455.84
      ],
      [
        456.38,
        463.5
      ],
      [
        464.0,
        466.0
      ]
    ],
    "sub_ts": [
      451.0,
      453.76,
      456.38,
      464.0
    ]
  },
  {
    "lid": "N031b",
    "ch": 2,
    "t0": 466.5,
    "t_line_end": 480.32,
    "hold": [
      480.59,
      486.59
    ],
    "kind": "pause",
    "tag": "LRS OR COMPANY?",
    "title": "Which Payment Fits Under LRS?",
    "items": [],
    "question": "Which of these two falls under LRS?",
    "options": [
      "Daughter's stay for father's surgery",
      "Opening a company branch abroad"
    ],
    "t1": 486.86,
    "sents": [
      [
        466.5,
        467.04
      ],
      [
        467.54,
        472.5
      ],
      [
        472.96,
        478.18
      ],
      [
        478.68,
        480.32
      ]
    ],
    "sub_ts": [
      466.5,
      467.54,
      472.96,
      478.68
    ]
  },
  {
    "lid": "N031c",
    "ch": 2,
    "t0": 486.86,
    "t_line_end": 490.12,
    "hold": null,
    "kind": "cards1",
    "tag": "LRS ANSWER",
    "title": "Daughter's Stay Fits Under LRS",
    "items": [],
    "card": {
      "kicker": "PERSONAL",
      "big": "Daughter's Stay",
      "sub": "Branch setup is company business",
      "tone": "gold"
    },
    "t1": 490.7,
    "sents": [
      [
        486.86,
        487.44
      ],
      [
        487.88,
        490.12
      ]
    ],
    "sub_ts": [
      486.86,
      487.88
    ]
  },
  {
    "lid": "N031d",
    "ch": 2,
    "t0": 490.7,
    "t_line_end": 501.56,
    "hold": null,
    "kind": "timeline",
    "tag": "LRS INVESTMENTS",
    "title": "Unused Foreign Income",
    "items": [],
    "points": [
      {
        "pos": 0.2,
        "label": "Reinvest abroad: OK"
      },
      {
        "pos": 0.8,
        "label": "Else bring back in 180 days"
      }
    ],
    "t1": 501.98,
    "sents": [
      [
        490.7,
        495.46
      ],
      [
        495.86,
        497.2
      ],
      [
        497.58,
        501.56
      ]
    ],
    "sub_ts": [
      490.7,
      495.86,
      497.58
    ]
  },
  {
    "lid": "N031e",
    "ch": 2,
    "t0": 501.98,
    "t_line_end": 519.16,
    "hold": null,
    "kind": "cards3",
    "tag": "RUPEE LOAN TO NRI",
    "title": "Strictly Prohibited Uses in India",
    "items": [],
    "cards": [
      {
        "kicker": "NO",
        "big": "Chit / Nidhi",
        "sub": "Prohibited schemes",
        "tone": "coral"
      },
      {
        "kicker": "NO",
        "big": "Farming",
        "sub": "Agriculture or plantation",
        "tone": "coral"
      },
      {
        "kicker": "NO",
        "big": "Real Estate",
        "sub": "Farm houses or TDR",
        "tone": "coral"
      }
    ],
    "t1": 519.58,
    "sents": [
      [
        501.98,
        503.08
      ],
      [
        503.5,
        506.5
      ],
      [
        506.92,
        510.34
      ],
      [
        510.34,
        512.94
      ],
      [
        513.42,
        514.84
      ],
      [
        515.38,
        519.16
      ]
    ],
    "sub_ts": [
      501.98,
      503.5,
      506.92,
      510.34,
      513.42,
      515.38
    ]
  },
  {
    "lid": "N032",
    "ch": 2,
    "t0": 519.58,
    "t_line_end": 530.42,
    "hold": [
      530.64,
      535.64
    ],
    "kind": "pause",
    "tag": "2 O'CLOCK · PEOPLE ABROAD",
    "title": "Nurse in Dubai Gets Rent in Kochi",
    "items": [],
    "question": "Where does Indian rental income go?",
    "options": [
      "NRE Account",
      "NRO Account"
    ],
    "t1": 535.86,
    "sents": [
      [
        519.58,
        521.28
      ],
      [
        521.86,
        526.1
      ],
      [
        526.44,
        530.42
      ]
    ],
    "sub_ts": [
      519.58,
      521.86,
      526.44
    ]
  },
  {
    "lid": "N033",
    "ch": 2,
    "t0": 535.86,
    "t_line_end": 546.56,
    "hold": null,
    "kind": "pair",
    "tag": "NRE VS NRO",
    "title": "Source of Income Decides the Account",
    "items": [],
    "left": {
      "kicker": "NRO",
      "big": "Indian Income",
      "sub": "Rent goes here",
      "tone": "gold"
    },
    "right": {
      "kicker": "NRE",
      "big": "Foreign Income",
      "sub": "Freely repatriable · Tax-free interest",
      "tone": "teal"
    },
    "t1": 547.04,
    "sents": [
      [
        535.86,
        538.34
      ],
      [
        538.84,
        541.16
      ],
      [
        541.62,
        546.56
      ]
    ],
    "sub_ts": [
      535.86,
      538.84,
      541.62
    ]
  },
  {
    "lid": "N034",
    "ch": 2,
    "t0": 547.04,
    "t_line_end": 558.32,
    "hold": null,
    "kind": "cards2",
    "tag": "NRO RULES",
    "title": "Taxed Interest & Repatriation",
    "items": [],
    "cards": [
      {
        "kicker": "CAPITAL / BALANCES",
        "big": "$1 Million / yr",
        "sub": "After taxes",
        "tone": "gold"
      },
      {
        "kicker": "CURRENT INCOME",
        "big": "Outside Limit",
        "sub": "Rent after tax",
        "tone": "teal"
      }
    ],
    "t1": 558.74,
    "sents": [
      [
        547.04,
        549.44
      ],
      [
        549.98,
        554.0
      ],
      [
        554.36,
        558.32
      ]
    ],
    "sub_ts": [
      547.04,
      549.98,
      554.36
    ]
  },
  {
    "lid": "N035",
    "ch": 2,
    "t0": 558.74,
    "t_line_end": 574.9,
    "hold": null,
    "kind": "pair",
    "tag": "TWO MORE ACCOUNTS",
    "title": "FCNR (B) and SNRR",
    "items": [],
    "left": {
      "kicker": "FCNR (B)",
      "big": "1–5 Yr FD",
      "sub": "Foreign currency · Never savings",
      "tone": "teal"
    },
    "right": {
      "kicker": "SNRR",
      "big": "0% Interest",
      "sub": "Business in India",
      "tone": "gold"
    },
    "t1": 575.46,
    "sents": [
      [
        558.74,
        559.54
      ],
      [
        559.54,
        566.34
      ],
      [
        566.84,
        574.9
      ]
    ],
    "sub_ts": [
      558.74,
      559.54,
      566.84
    ],
    "right_t": 566.84
  },
  {
    "lid": "N036",
    "ch": 2,
    "t0": 575.46,
    "t_line_end": 585.54,
    "hold": null,
    "kind": "strike",
    "tag": "SNRR · JUNE 2026",
    "title": "Two Key Updates",
    "items": [],
    "old_text": "7-year SNRR tenure limit",
    "new_text": "No 7-yr cap · NRO → SNRR within $1M",
    "note": "Updated June 2026",
    "t1": 586.04,
    "sents": [
      [
        575.46,
        577.68
      ],
      [
        578.08,
        578.84
      ],
      [
        579.2,
        585.54
      ]
    ],
    "sub_ts": [
      575.46,
      578.08,
      579.2
    ]
  },
  {
    "lid": "N038",
    "ch": 2,
    "t0": 586.04,
    "t_line_end": 601.44,
    "hold": null,
    "kind": "cards2",
    "tag": "RESIDENCY · FEMA",
    "title": "Stay Plus Purpose",
    "items": [],
    "cards": [
      {
        "kicker": "STAY TEST",
        "big": "> 182 Days",
        "sub": "Preceding year",
        "tone": "gold"
      },
      {
        "kicker": "PURPOSE",
        "big": "Day 1 Resident",
        "sub": "Permanent return flips status",
        "tone": "teal"
      }
    ],
    "t1": 601.72,
    "sents": [
      [
        586.04,
        588.72
      ],
      [
        589.2,
        591.22
      ],
      [
        591.78,
        597.5
      ],
      [
        597.88,
        601.44
      ]
    ],
    "sub_ts": [
      586.04,
      589.2,
      591.78,
      597.88
    ]
  },
  {
    "lid": "N039",
    "ch": 2,
    "t0": 601.72,
    "t_line_end": 612.42,
    "hold": null,
    "kind": "strike",
    "tag": "RESIDENCY · INCOME TAX",
    "title": "Days Only · New Term in April 2026",
    "items": [],
    "old_text": "Previous year",
    "new_text": "Tax year (counts days only)",
    "note": "Does not ask purpose",
    "t1": 612.84,
    "sents": [
      [
        601.72,
        606.44
      ],
      [
        607.04,
        612.42
      ]
    ],
    "sub_ts": [
      601.72,
      607.04
    ]
  },
  {
    "lid": "N039a",
    "ch": 2,
    "t0": 612.84,
    "t_line_end": 624.84,
    "hold": [
      624.84,
      630.84
    ],
    "kind": "pause",
    "tag": "NRI RUPEE LOAN",
    "title": "Account Credit & Permitted Use",
    "items": [],
    "question": "Credit to NRE or NRO? Can she buy farm land?",
    "options": [
      "NRE vs NRO?",
      "Farm land allowed?"
    ],
    "t1": 630.84,
    "sents": [
      [
        612.84,
        614.6
      ],
      [
        615.28,
        617.44
      ],
      [
        617.82,
        622.26
      ],
      [
        622.86,
        624.84
      ]
    ],
    "sub_ts": [
      612.84,
      615.28,
      617.82,
      622.86
    ]
  },
  {
    "lid": "N039b",
    "ch": 2,
    "t0": 630.84,
    "t_line_end": 640.26,
    "hold": null,
    "kind": "cards2",
    "tag": "NRI RUPEE LOAN",
    "title": "NRO Only · No Restricted Land",
    "items": [],
    "cards": [
      {
        "kicker": "CREDIT",
        "big": "NRO Only",
        "sub": "Personal or own business OK",
        "tone": "gold"
      },
      {
        "kicker": "BANNED",
        "big": "No Farm Land",
        "sub": "No plantation or real estate trade",
        "tone": "coral"
      }
    ],
    "t1": 640.8,
    "sents": [
      [
        630.84,
        632.38
      ],
      [
        632.38,
        636.8
      ],
      [
        637.3,
        640.26
      ]
    ],
    "sub_ts": [
      630.84,
      632.38,
      637.3
    ]
  },
  {
    "lid": "N039c",
    "ch": 2,
    "t0": 640.8,
    "t_line_end": 656.84,
    "hold": null,
    "kind": "pair",
    "tag": "POWER OF ATTORNEY",
    "title": "What the Local Holder Can & Cannot Do",
    "items": [],
    "left": {
      "kicker": "ALLOWED",
      "big": "Bills & Remit",
      "sub": "Remit only to account holder",
      "tone": "gold"
    },
    "right": {
      "kicker": "PROHIBITED",
      "big": "No Gifts / New A/c",
      "sub": "Cannot open NRE or FCNR(B)",
      "tone": "coral"
    },
    "t1": 657.3,
    "sents": [
      [
        640.8,
        643.5
      ],
      [
        643.94,
        647.98
      ],
      [
        648.38,
        649.8
      ],
      [
        650.26,
        656.84
      ]
    ],
    "sub_ts": [
      640.8,
      643.94,
      648.38,
      650.26
    ]
  },
  {
    "lid": "N039d",
    "ch": 2,
    "t0": 657.3,
    "t_line_end": 674.14,
    "hold": null,
    "kind": "split",
    "tag": "CURRENCY DECLARATION FORM",
    "title": "Landing with $20,000 Cash",
    "items": [],
    "parts": [
      {
        "label": "Notes > $5,000",
        "frac": 0.48,
        "tone": "gold"
      },
      {
        "label": "Total (incl. TCs) > $10,000",
        "frac": 0.52,
        "tone": "teal"
      }
    ],
    "note": "CDF needed → Can deposit in NRE",
    "t1": 674.68,
    "sents": [
      [
        657.3,
        659.76
      ],
      [
        659.76,
        662.56
      ],
      [
        663.02,
        669.14
      ],
      [
        669.14,
        670.26
      ],
      [
        670.86,
        674.14
      ]
    ],
    "sub_ts": [
      657.3,
      659.76,
      663.02,
      669.14,
      670.86
    ]
  },
  {
    "lid": "N039e",
    "ch": 2,
    "t0": 674.68,
    "t_line_end": 688.36,
    "hold": null,
    "kind": "pair",
    "tag": "RBI PRIOR APPROVAL",
    "title": "Opening Accounts in India",
    "items": [],
    "left": {
      "kicker": "APPROVAL NEEDED",
      "big": "Pak / Bang Co.",
      "sub": "Pakistan (all) · Bangladesh company",
      "tone": "coral"
    },
    "right": {
      "kicker": "EXEMPT",
      "big": "Bang Individual",
      "sub": "Valid visa & residence permit",
      "tone": "gold"
    },
    "t1": 688.36,
    "sents": [
      [
        674.68,
        677.72
      ],
      [
        678.1,
        682.28
      ],
      [
        682.98,
        688.36
      ]
    ],
    "sub_ts": [
      674.68,
      678.1,
      682.98
    ]
  },
  {
    "lid": "N039f",
    "ch": 2,
    "t0": 688.36,
    "t_line_end": 699.96,
    "hold": null,
    "kind": "pipeline",
    "tag": "RFC DOMESTIC",
    "title": "Moving Abroad Again",
    "items": [],
    "steps": [
      {
        "n": "1",
        "label": "RFC (D)",
        "sub": "Resident forex",
        "tone": "gold"
      },
      {
        "n": "2",
        "label": "NRE / FCNR(B)",
        "sub": "Balance shifts back",
        "tone": "teal"
      }
    ],
    "t1": 700.5,
    "sents": [
      [
        688.36,
        692.88
      ],
      [
        693.54,
        695.16
      ],
      [
        695.78,
        699.96
      ]
    ],
    "sub_ts": [
      688.36,
      693.54,
      695.78
    ]
  },
  {
    "lid": "N039p",
    "ch": 2,
    "t0": 700.5,
    "t_line_end": 721.5,
    "hold": null,
    "kind": "timeline",
    "tag": "RFC DOMESTIC RULE",
    "title": "Unspent Trip Dollars or Foreign Gifts",
    "items": [],
    "points": [
      {
        "pos": 0.18,
        "label": "Deposit in Month 1"
      },
      {
        "pos": 0.82,
        "label": "Convert by end of next month"
      }
    ],
    "t1": 722.02,
    "sents": [
      [
        700.5,
        702.56
      ],
      [
        703.04,
        708.36
      ],
      [
        708.82,
        711.62
      ],
      [
        711.96,
        712.86
      ],
      [
        712.86,
        721.5
      ]
    ],
    "sub_ts": [
      700.5,
      703.04,
      708.82,
      711.96,
      712.86
    ]
  },
  {
    "lid": "N039g",
    "ch": 2,
    "t0": 722.02,
    "t_line_end": 736.16,
    "hold": null,
    "kind": "strike",
    "tag": "NRI DEPOSIT RETURNS",
    "title": "Old STAT Returns Replaced",
    "items": [],
    "old_text": "STAT 5 (FCNR-B) · STAT 8 (NRE/NRO)",
    "new_text": "One monthly return: NRD-CSR",
    "note": "Covers all non-resident deposits",
    "t1": 736.64,
    "sents": [
      [
        722.02,
        723.66
      ],
      [
        724.28,
        727.14
      ],
      [
        727.64,
        730.36
      ],
      [
        731.02,
        736.16
      ]
    ],
    "sub_ts": [
      722.02,
      724.28,
      727.64,
      731.02
    ]
  },
  {
    "lid": "N039h",
    "ch": 2,
    "t0": 736.64,
    "t_line_end": 751.48,
    "hold": null,
    "kind": "cards2",
    "tag": "EXAM TRAP · RETURNS",
    "title": "STAT 5 vs BAL",
    "items": [],
    "cards": [
      {
        "kicker": "FCNR (B)",
        "big": "STAT 5",
        "sub": "Not STAT 6",
        "tone": "coral"
      },
      {
        "kicker": "NOSTRO / VOSTRO",
        "big": "BAL",
        "sub": "Statement of balances",
        "tone": "teal"
      }
    ],
    "t1": 751.858,
    "sents": [
      [
        736.64,
        739.78
      ],
      [
        739.78,
        743.62
      ],
      [
        743.62,
        746.52
      ],
      [
        746.52,
        751.48
      ]
    ],
    "sub_ts": [
      736.64,
      739.78,
      743.62,
      746.52
    ]
  }
];
})(window);
