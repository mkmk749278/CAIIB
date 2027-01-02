window.ABM_C25_CHAPTERS = window.ABM_C25_CHAPTERS || {};
window.ABM_C25_CHAPTERS[2] = [
  {
    "t0": 347.38,
    "kind": "cards",
    "heading": "Standard Asset Provisioning",
    "cards": [
      {
        "t": 347.5,
        "label": "0.25% Rate",
        "body": "Now the calculator",
        "body2": "Keep profit aside as a provision",
        "body2At": 350.0,
        "body3": "Even standard loans need cover",
        "body3At": 354.3,
        "tone": "teal"
      },
      {
        "t": 363.4,
        "label": "CRE Rates",
        "body": "Commercial Real Estate: 1.00%",
        "body2": "CRE Residential Housing: 0.75%",
        "body2At": 366.5,
        "tone": "gold"
      },
      {
        "t": 370.2,
        "label": "0.40% General",
        "body": "Nearly all other standard loans",
        "body2": "Bad loans need much more",
        "body2At": 373.6,
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 356.8,
      "text": "0.25%: Farm · individual home · MSE loans",
      "tone": "teal"
    }
  },
  {
    "t0": 377.28,
    "kind": "cards",
    "heading": "Sub-Standard Assets (First 12 Months)",
    "cards": [
      {
        "t": 377.4,
        "label": "15% Secured",
        "body": "NPA for up to 12 months",
        "body2": "15% on full outstanding amount",
        "body2At": 381.2,
        "body3": "Do NOT subtract security",
        "body3At": 384.0,
        "tone": "gold"
      },
      {
        "t": 386.5,
        "label": "25% Unsecured",
        "body": "No real security from Day 1",
        "tone": "coral"
      },
      {
        "t": 392.2,
        "label": "20% Infra",
        "body": "Infra loans with escrow account",
        "body2": "Exception rate: 20%",
        "body2At": 397.3,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 398.8,
    "kind": "question",
    "heading": "Sub-Standard: Split or Flat?",
    "question": "Unsecured = security ≤ 10% of loan on Day 1",
    "question2": "Sub-standard loan ₹100 lakh · Security ₹15 lakh (15%)",
    "question2At": 404.2,
    "question3": "Do we split it and charge 25% on the open ₹85 lakh?",
    "question3At": 410.4,
    "hold": { "start": 413.2, "end": 419.2, "dur": 6.0 },
    "revealAt": 419.44,
    "answer": "No — 15% on the full ₹100 lakh",
    "aCues": [
      { "t": 420.8, "text": "No — 15% > 10%, so it is secured: 15% on all ₹100 lakh" },
      { "t": 425.2, "text": "Sub-standard year: no splitting, no guarantee deduction" }
    ],
    "answerTone": "teal"
  },
  {
    "t0": 429.96,
    "kind": "cards",
    "heading": "Doubtful & Loss Assets",
    "cards": [
      {
        "t": 430.1,
        "label": "Uncovered 100%",
        "body": "Doubtful after 12 months NPA",
        "body2": "Split: covered vs uncovered",
        "body2At": 433.5,
        "body3": "Uncovered part: 100% always",
        "body3At": 439.4,
        "tone": "coral"
      },
      {
        "t": 444.0,
        "label": "Covered Part",
        "body": "D1 (Yr 1): 25% on security",
        "body2": "D2–3 (Yr 2–3): 40% · D3+: 100%",
        "body2At": 450.2,
        "body3": "40% is ONLY on covered part",
        "body3At": 455.5,
        "tone": "gold"
      },
      {
        "t": 461.9,
        "label": "Loss Asset",
        "body": "Money will surely not return",
        "body2": "Provision: 100% of loan",
        "body2At": 466.1,
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 448.1,
      "text": "D1: 25% on covered part",
      "text2": "D3+ (over 3 yrs): 100% on covered part",
      "text2At": 453.0,
      "text3": "Never take 40% on the full loan",
      "text3At": 459.5,
      "tone": "gold"
    }
  },
  {
    "t0": 468.14,
    "kind": "cards",
    "heading": "Security Erosion: Immediate Downgrade",
    "cards": [
      {
        "t": 468.3,
        "label": "Erosion < 50%",
        "body": "Security value drops sharply",
        "body2": "< 50% of last valuation → skip 12m",
        "body2At": 472.2,
        "body3": "Doubtful immediately",
        "body3At": 478.6,
        "tone": "gold"
      },
      {
        "t": 480.9,
        "label": "Erosion < 10%",
        "body": "Security < 10% of loan → Loss",
        "body2": "Do not confuse with Day-1 rule",
        "body2At": 487.1,
        "tone": "coral"
      },
      {
        "t": 489.5,
        "label": "Day 1 vs Eroded",
        "body": "≤10% from Day 1 → 25% Yr 1",
        "body2": "Was good, then eroded → 100% Loss",
        "body2At": 497.2,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 502.36,
    "kind": "cards",
    "heading": "Accelerated Provisioning",
    "cards": [
      {
        "t": 502.5,
        "label": "Who Pays More",
        "body": "Faster provisioning table",
        "body2": "Director listed >1× as wilful defaulter",
        "body2At": 507.0,
        "tone": "coral"
      },
      {
        "t": 512.8,
        "label": "Months 1 to 6",
        "body": "First 6 months: nothing changes",
        "tone": "gold"
      },
      {
        "t": 515.6,
        "label": "Months 6 to 12",
        "body": "15% → 25% · Unsecured 25% → 40%",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 521.78,
    "kind": "question",
    "heading": "Accelerated Provisioning: Your Turn",
    "question": "Year 2 (D1): 40% on the covered part",
    "question2": "From Year 3 onward: 100% on everything",
    "question2At": 527.4,
    "question3": "Loan ₹80 crore, unsecured, 7 months NPA — how much?",
    "question3At": 530.6,
    "hold": { "start": 535.5, "end": 553.5, "dur": 18.0 },
    "revealAt": 553.84,
    "answer": "₹32 crore (40% of ₹80 crore)",
    "aCues": [
      { "t": 557.0, "text": "₹32 Cr · Even a standard loan to such a company needs 5%" }
    ],
    "answerTone": "coral"
  },
  {
    "t0": 560.5,
    "kind": "calcSum",
    "heading": "Vaishali's Four Closing Files",
    "given": {
      "t": 560.5,
      "text": "Four NPA files for year-end closing",
      "cues": [
        { "t": 564.6, "text": "File 1: Sub-standard secured ₹100L" }
      ]
    },
    "steps": [
      {
        "t": 567.5,
        "text": "1. Sub-std secured ₹100L × 15% = ₹15L",
        "tone": "gold",
        "cues": [
          { "t": 569.2, "text": "1. Sub-std secured ₹100L × 15% = ₹15 lakh" }
        ]
      },
      {
        "t": 571.8,
        "text": "2. Sub-std unsecured ₹40L × 25% = ₹10L",
        "tone": "coral",
        "cues": [
          { "t": 576.2, "text": "2. Sub-std unsecured ₹40L × 25% = ₹10 lakh" }
        ]
      },
      {
        "t": 579.0,
        "text": "3. Doubtful 2 yrs: ₹100L, security ₹60L",
        "tone": "gold",
        "cues": [
          { "t": 581.8, "text": "3. Loan ₹100L · Security ₹60L · Uncovered ₹40L" },
          { "t": 585.4, "text": "3. 40% of ₹60L = ₹24L" },
          { "t": 588.8, "text": "3. + 100% of uncovered ₹40L = ₹40L" },
          { "t": 592.0, "text": "3. Doubtful 2 yrs total = ₹64 lakh" }
        ]
      },
      {
        "t": 594.0,
        "text": "4. Loss asset ₹20L × 100% = ₹20 lakh",
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 598.4,
      "text": "Total Provision: 15 + 10 + 64 + 20 = ₹109 lakh",
      "tone": "coral",
      "cues": [
        { "t": 601.5, "text": "₹109 lakh deducted from this year's profit" }
      ]
    }
  },
  {
    "t0": 603.7,
    "kind": "question",
    "heading": "Your Turn: Doubtful 2 Years",
    "question": "Now your turn",
    "question2": "Loan has been doubtful for 2 years (D2)",
    "question2At": 605.2,
    "question3": "Outstanding ₹80 lakh · Security ₹50 lakh — provision?",
    "question3At": 607.8,
    "hold": { "start": 613.68, "end": 643.68, "dur": 30.0 },
    "revealAt": 644.02,
    "answer": "₹50 lakh",
    "aCues": [
      { "t": 644.5, "text": "Covered: 40% of ₹50L = ₹20L" },
      { "t": 646.9, "text": "Uncovered ₹30L × 100% = ₹30L → Total ₹50 lakh" }
    ],
    "answerTone": "teal"
  }
];
