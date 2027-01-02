Boards JSON for ABM_D15 (Fraud Risk Management: EWS, RFA, FMR, DAKSH, Provisioning, and SCBMF).

```json
[
  {
    "kind": "question",
    "heading": "Husk in the Sacks — Call RBI Now?",
    "lines": [
      [1, "Zubin brings rice-mill sack to Sunanda's desk"],
      [4, "Rice mill warehouse: husk, ₹ 4 crore lent"],
      [7, "Walk the full road from warning to last rupee"],
      [9, "Tenzin wants to call RBI now. Let him?"]
    ],
    "answer": [
      [10, "Not yet — 3 stops come before reporting"],
      [12, "Skip a stop and a court may throw it out"]
    ]
  },
  {
    "kind": "cards",
    "heading": "Stop 1 & Stop 2: EWS and Red Flag (RFA)",
    "cards": [
      {
        "big": "Stop 1: EWS",
        "tone": "gold",
        "facts": [
          [15, "Bounced cheques, late stock, cash out"],
          [18, "Risk Committee of Board picks signs"],
          [19, "Examine alert in ≤ 30 days"]
        ]
      },
      {
        "big": "Stop 2: RFA",
        "tone": "coral",
        "facts": [
          [22, "Suspicious sign -> Red Flagged Account"],
          [25, "≥ ₹ 3 crore exposure -> CRILC in 7 days"],
          [28, "Old rule ₹ 50 crore is gone; now ₹ 3 Cr"]
        ],
        "foot": [31, "Count each bank's own exposure"]
      },
      {
        "big": "180-Day Cap",
        "tone": "teal",
        "facts": [
          [34, "A red flag cannot wave for years"],
          [35, "Decide fraud / no fraud in 180 days"],
          [36, "Longer -> explain to Special Board Comm."]
        ]
      }
    ]
  },
  {
    "kind": "list",
    "heading": "Stop 3: Natural Justice (Show Cause Notice)",
    "rows": [
      [38, "Must hear borrower first (SC 2023 ruling)"],
      [40, "Issue detailed Show Cause Notice (SCN)"],
      [42, "Give at least 21 days to reply"],
      [44, "Reasoned order day = Date of Classification"]
    ]
  },
  {
    "kind": "question",
    "heading": "Three Clocks So Far",
    "lines": [
      [46, "Date of Classification starts the next clock"],
      [48, "1. Red flag on CRILC  2. Decision  3. Borrower reply"],
      [49, "How many days for each?"]
    ],
    "answer": [
      [50, "CRILC: 7 days | Decision: 180 days"],
      [50, "Borrower reply: at least 21 days"]
    ]
  },
  {
    "kind": "cards",
    "heading": "Door 1: Police & Agency Thresholds",
    "cards": [
      {
        "big": "Private Bank",
        "tone": "gold",
        "facts": [
          [53, "Fraud declared -> 2 doors: Police & RBI"],
          [56, "Every fraud ≥ ₹ 1 lakh -> Police"],
          [59, "≥ ₹ 1 crore -> State Police + SFIO"]
        ]
      },
      {
        "big": "Public Sector",
        "tone": "teal",
        "facts": [
          [61, "Different threshold for PSBs"],
          [62, "Below ₹ 6 crore -> State Police"],
          [63, "₹ 6 crore and above -> CBI"]
        ]
      }
    ]
  },
  {
    "kind": "question",
    "heading": "Quick Check: ₹ 60 Million Fraud at a PSB",
    "lines": [
      [64, "Public sector bank finds ₹ 60 million fraud"],
      [65, "Which agency gets it? (Watch the zeros)"]
    ],
    "answer": [
      [67, "10 million = ₹ 1 crore -> ₹ 6 crore"],
      [68, "CBI gets it (old 3/25/50 Cr tiers gone)"],
      [71, "Old 3/25/50 Cr tiers gone; only ₹ 6 Cr"]
    ]
  },
  {
    "kind": "list",
    "heading": "Door 2: RBI Fraud Monitoring Return (FMR)",
    "rows": [
      [74, "Every fraud (any amount): FMR within 14 days"],
      [77, "Clock starts at Date of Classification (not 21d)"],
      [80, "Nodal officer: at least General Manager rank"],
      [83, "Feeds CFR (flash & monthly certs gone)"]
    ]
  },
  {
    "kind": "cards",
    "heading": "Payment Frauds: DAKSH & CPFIR",
    "cards": [
      {
        "big": "DAKSH Portal",
        "tone": "teal",
        "facts": [
          [86, "Card / digital payment fraud -> DAKSH"],
          [88, "Report in 7 days; any amount & attempts"],
          [91, "Replaced EDSP on 1 January 2023"]
        ]
      },
      {
        "big": "CPFIR vs CFR",
        "tone": "gold",
        "facts": [
          [93, "Payment frauds -> CPFIR registry"],
          [95, "Loan frauds (rice mill) -> CFR via FMR"],
          [97, "Bank cheated on card -> both CPFIR & FMR"]
        ]
      }
    ]
  },
  {
    "kind": "question",
    "heading": "Attempted Loan Fraud — Tell RBI?",
    "lines": [
      [99, "False papers for ₹ 1.50 crore loan"],
      [100, "Bank catches it in time; zero money paid out"],
      [101, "Must RBI be told?"]
    ],
    "answer": [
      [102, "No (rule since 15 November 2012)"],
      [104, "≥ ₹ 1 crore -> report to Audit Committee (ACB)"],
      [106, "Old answers saying 'yes' are wrong"]
    ]
  },
  {
    "kind": "list",
    "heading": "Board Review & Robbery / Theft Clocks",
    "rows": [
      [109, "Seniors place regular fraud review to Board/ACB"],
      [111, "Public trust demands highest ethical standards"],
      [113, "Robbery / theft (incl. attempts): RBI in 7 days"],
      [114, "Quarterly robbery list: within 15 days"]
    ]
  },
  {
    "kind": "question",
    "heading": "Quick Recall: FMR vs DAKSH Clocks",
    "lines": [
      [116, "Loan fraud -> FMR: how many days?"],
      [117, "Card fraud -> DAKSH: how many days?"]
    ],
    "answer": [
      [118, "FMR: 14 days | DAKSH: 7 days"],
      [120, "Forged cheque: paying bank reports"]
    ]
  },
  {
    "kind": "cards",
    "heading": "Provisioning, Penalty & Case Closure",
    "cards": [
      {
        "big": "Provisioning",
        "tone": "teal",
        "facts": [
          [122, "Take ₹ 4 crore loss out of profit"],
          [124, "Reported on time -> spread over 4 qtrs"],
          [126, "Late report -> 100% at once + Sec. 47A"]
        ]
      },
      {
        "big": "Closure Rules",
        "tone": "gold",
        "facts": [
          [129, "Close when police/court & staff done"],
          [132, "Up to ₹ 1 Cr: early close after 3+ yrs"],
          [132, "(Only for reporting, once staff done)"]
        ]
      }
    ]
  },
  {
    "kind": "question",
    "heading": "Spreading ₹ 16 Crore Loss — Part 1",
    "lines": [
      [134, "₹ 16 crore fraud in Q3 (Oct–Dec), reported on time"],
      [135, "Spread across 4 equal quarters"],
      [136, "How much is one quarterly part?"]
    ],
    "answer": [
      [137, "₹ 4 crore per quarter"]
    ]
  },
  {
    "kind": "question",
    "heading": "Spreading ₹ 16 Crore Loss — Part 2",
    "lines": [
      [138, "Fraud found in Q3 (₹ 4 crore per quarter)"],
      [138, "How many parts fall before 31 March?"]
    ],
    "answer": [
      [139, "2 parts (Q3 and Q4) = ₹ 8 crore from profit"],
      [142, "Remaining ₹ 8 crore -> from Reserves on 31 Mar"],
      [143, "Never from Statutory Reserve"]
    ]
  },
  {
    "kind": "question",
    "heading": "Your Turn: ₹ 24 Crore Fraud in Q4",
    "lines": [
      [145, "₹ 24 crore fraud in Q4, reported on time (4 parts)"],
      [146, "How much from profit, and how much from reserves?"]
    ],
    "answer": [
      [147, "One part = 24 / 4 = ₹ 6 crore"],
      [148, "1 quarter left -> ₹ 6 crore from profit"],
      [148, "Remaining 3 parts -> ₹ 18 crore from reserves"]
    ]
  },
  {
    "kind": "question",
    "heading": "Staff Accountability & Borrower Cooling-Off",
    "lines": [
      [151, "Every fraud -> examine staff accountability"],
      [152, "PSB ≥ ₹ 3 crore -> refer to ABBFF"],
      [154, "Mill owner repays in full; asks for new loan"],
      [155, "Can he get a new loan next morning?"]
    ],
    "answer": [
      [156, "No — 5-year bar from full repayment"],
      [158, "IBC / new honest owners: mill is free"],
      [159, "Old promoter still stays barred"]
    ]
  },
  {
    "kind": "list",
    "heading": "Board Oversight: SCBMF & Policy Review",
    "rows": [
      [162, "SCBMF: Special Committee of Board (≥ 3 members)"],
      [163, "Chaired by independent/non-exec director (not MD)"],
      [165, "1 whole-time director + ≥ 2 non-exec/independent"],
      [168, "Board reviews Fraud Policy at least every 3 yrs"]
    ]
  },
  {
    "kind": "question",
    "heading": "Chilika Bank (Private) — Q1: Show Cause",
    "lines": [
      [170, "Gopalpur, Chilika Bank (private): Manjari & Ratna"],
      [172, "Borrower got SCN 12 days ago; still silent"],
      [173, "May Manjari sign the fraud order today?"]
    ],
    "answer": [
      [174, "No"],
      [175, "Must allow at least 21 days to reply"]
    ]
  },
  {
    "kind": "question",
    "heading": "Chilika Bank — Q2: Red Flag at 200 Days",
    "lines": [
      [176, "Account has carried a Red Flag for 200 days"],
      [177, "Who is waiting for an explanation?"]
    ],
    "answer": [
      [178, "SCBMF (Special Committee of the Board)"],
      [179, "Limit was 180 days"]
    ]
  },
  {
    "kind": "question",
    "heading": "Chilika Bank — Q3: ₹ 40,000 Card Fraud",
    "lines": [
      [180, "Customer lost ₹ 40,000 on card this morning"],
      [182, "Small amount — do we still need to report it?"]
    ],
    "answer": [
      [183, "Yes — on DAKSH within 7 days"],
      [184, "Amount does not matter"]
    ]
  },
  {
    "kind": "question",
    "heading": "Chilika Bank — Q4: Late FMR on ₹ 12 Crore",
    "lines": [
      [185, "₹ 12 crore loan classified as fraud"],
      [186, "FMR sent to RBI on Day 20 (limit: 14 days)"],
      [187, "Can the bank spread the loss over 4 quarters?"]
    ],
    "answer": [
      [188, "No — 6 days late"],
      [189, "Full ₹ 12 crore charged to profit at once"]
    ]
  },
  {
    "kind": "question",
    "heading": "Chilika Bank — Q5: Police / Agency?",
    "lines": [
      [190, "Private bank; ₹ 12 crore loan fraud"],
      [190, "Who gets the criminal complaint?"]
    ],
    "answer": [
      [191, "State Police and SFIO"],
      [192, "Private bank -> NOT CBI"]
    ]
  },
  {
    "kind": "map",
    "heading": "ABM D15 — Four Clocks Recall",
    "center": "Fraud Clocks",
    "branches": [
      {
        "label": "7 Days",
        "ask": [194, "What runs on 7 days?"],
        "tell": [198, "CRILC Red Flag & DAKSH payment fraud"]
      },
      {
        "label": "14 Days",
        "ask": [195, "What runs on 14 days?"],
        "tell": [199, "FMR to RBI (from classification)"]
      },
      {
        "label": "21 Days",
        "ask": [196, "What runs on 21 days?"],
        "tell": [200, "Minimum SCN reply time for borrower"]
      },
      {
        "label": "180 Days",
        "ask": [197, "What runs on 180 days?"],
        "tell": [201, "Decide fraud or remove Red Flag"]
      }
    ]
  },
  {
    "kind": "end",
    "heading": "The Full Road & Next Class",
    "title": "The Full Road & Next Class",
    "lines": [
      [203, "EWS -> Red Flag -> SCN -> Order"],
      [205, "Split: Police/SFIO/CBI & RBI (FMR/DAKSH)"],
      [207, "Officer outside Sunanda's door: mistake, not theft"],
      [209, "Next class: mistake vs crime — who decides?"],
      [212, "Husk stays on window sill as a reminder"]
    ]
  }
]
```
