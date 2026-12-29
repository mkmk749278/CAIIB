window.C05_SCENES = [
  {
    "id": "S01_hook",
    "start": 0.0,
    "end": 25.9,
    "kind": "pause_mcq",
    "eyebrow": "OPENING PUZZLE",
    "title": "RBI Raises Repo Rate",
    "prompt": "Fixed-coupon G-sec value?",
    "promptAt": 0.5,
    "subItems": [
      {
        "at": 1.9,
        "text": "Repo Rate ↑",
        "tone": "teal"
      },
      {
        "at": 13.38,
        "text": "Coupon = Same",
        "tone": "gold"
      }
    ],
    "options": [
      {
        "at": 15.64,
        "label": "A",
        "text": "Value stays flat"
      },
      {
        "at": 18.44,
        "label": "B",
        "text": "Bond prices drop"
      }
    ],
    "hold": {
      "start": 21.75,
      "end": 25.75
    }
  },
  {
    "id": "S02_hw_years",
    "start": 25.9,
    "end": 53.8,
    "kind": "grid4_reveal",
    "eyebrow": "LAST CLASS HOMEWORK",
    "title": "Four Launch Years",
    "promptAt": 35.24,
    "promptEnd": 42.18,
    "promptText": "Say all 4 years",
    "hold": {
      "start": 36.93,
      "end": 41.93
    },
    "cards": [
      {
        "at": 30.66,
        "revAt": 43.14,
        "label": "NDS",
        "val": "Feb 2002",
        "tone": "gold"
      },
      {
        "at": 31.68,
        "revAt": 46.08,
        "label": "RTGS",
        "val": "Mar 2004",
        "tone": "teal"
      },
      {
        "at": 32.22,
        "revAt": 49.02,
        "label": "NDS-OM",
        "val": "Aug 2005",
        "tone": "gold"
      },
      {
        "at": 33.96,
        "revAt": 52.02,
        "label": "NEFT",
        "val": "Nov 2005",
        "tone": "teal"
      }
    ]
  },
  {
    "id": "S03_slr_recall",
    "start": 53.8,
    "end": 81.9,
    "kind": "big_reveal_list",
    "eyebrow": "RESERVES RECALL",
    "title": "SLR Share of NDTL Today?",
    "hold": {
      "start": 61.42,
      "end": 65.42
    },
    "heroAt": 65.7,
    "hero": "18% of NDTL",
    "pills": [
      {
        "at": 67.92,
        "text": "Cash & Gold"
      },
      {
        "at": 69.76,
        "text": "Excess CRR"
      },
      {
        "at": 72.28,
        "text": "SDF Overnight"
      },
      {
        "at": 76.16,
        "text": "Approved G-Secs"
      }
    ],
    "hold2": {
      "start": 78.62,
      "end": 81.62
    }
  },
  {
    "id": "S04_roadmap",
    "start": 81.9,
    "end": 105.1,
    "kind": "two_phase_cards",
    "eyebrow": "EXAM WEIGHT & PLAN",
    "title": "Tonight's Bond Class",
    "phase2At": 95.1,
    "phase1": [
      {
        "at": 86.381,
        "head": "Dec 2023",
        "body": "Bond Cases",
        "tone": "gold"
      },
      {
        "at": 89.26,
        "head": "Jul 2024",
        "body": "Current Yield",
        "tone": "teal"
      },
      {
        "at": 93.02,
        "head": "Jun & Dec 2026",
        "body": "G-Secs & STRIPS",
        "tone": "gold"
      }
    ],
    "phase2": [
      {
        "at": 96.84,
        "head": "1. Bond Family",
        "body": "7 Types & SLR",
        "tone": "gold"
      },
      {
        "at": 99.18,
        "head": "2. Bond Price",
        "body": "Basic Calculator",
        "tone": "teal"
      },
      {
        "at": 101.18,
        "head": "3. Yields & Curve",
        "body": "YTM · Dirty Price",
        "tone": "gold"
      }
    ]
  },
  {
    "id": "S05_bond_basics",
    "start": 105.1,
    "end": 122.36,
    "kind": "two_cards",
    "eyebrow": "BOND BASICS",
    "title": "What Is a Bond?",
    "cards": [
      {
        "at": 107.84,
        "head": "Tradable Loan",
        "big": "Creditor",
        "sub": "Interest + Principal",
        "tone": "gold"
      },
      {
        "at": 115.72,
        "head": "G-Secs",
        "big": "Gilt-Edged",
        "sub": "Virtually Zero Default",
        "tone": "teal"
      }
    ]
  },
  {
    "id": "S06_centre_state",
    "start": 122.36,
    "end": 165.1,
    "kind": "list_two_col",
    "eyebrow": "ISSUERS",
    "title": "Central vs State",
    "leftHead": "Central",
    "leftTone": "gold",
    "leftAt": 122.36,
    "leftItems": [
      {
        "at": 122.36,
        "text": "T-Bills: 91/182/364d"
      },
      {
        "at": 129.34,
        "text": "CMBs: < 91d"
      },
      {
        "at": 132.68,
        "text": "Dated: 3–50 yrs"
      },
      {
        "at": 137.48,
        "text": "Not 5–40 yrs",
        "tone": "coral"
      },
      {
        "at": 144.14,
        "text": "RBI PDO"
      }
    ],
    "rightHead": "State (SGS)",
    "rightTone": "teal",
    "rightAt": 146.76,
    "rightItems": [
      {
        "at": 146.76,
        "text": "Dated only"
      },
      {
        "at": 151.26,
        "text": "Ex-SDLs"
      },
      {
        "at": 154.62,
        "text": "₹100 · Semi-annual"
      },
      {
        "at": 158.28,
        "text": "Asked: Dec 2025"
      }
    ]
  },
  {
    "id": "S07_auctions_holiday",
    "start": 165.1,
    "end": 202.5,
    "kind": "three_cards",
    "eyebrow": "AUCTIONS & RULES",
    "title": "e-Kuber & Holidays",
    "cards": [
      {
        "at": 165.36,
        "head": "e-Kuber",
        "big": "RBI Core",
        "sub": "G-Sec Auctions",
        "swapAt": 173.56,
        "swapBig": "5% / 10%",
        "swapSub": "Centre 5% · SGS 10%",
        "sub2At": 178.34,
        "sub2": "Avg Price",
        "tone": "gold"
      },
      {
        "at": 180.12,
        "head": "Beyond SLR",
        "big": "3 Reasons",
        "sub": "Safe · Liquid · Yield",
        "sub2At": 190.06,
        "sub2": "Jun 2026",
        "tone": "teal"
      },
      {
        "at": 193.16,
        "head": "Holidays",
        "big": "Next / Prev",
        "sub": "Coupon → Next",
        "sub2At": 199.0,
        "sub2": "Maturity → Prev",
        "tone": "gold"
      }
    ]
  },
  {
    "id": "S08_var_group1",
    "start": 202.5,
    "end": 239.0,
    "kind": "grid4_build",
    "eyebrow": "SEVEN VARIETIES · GROUP 1",
    "title": "Core Bond Structures",
    "cards": [
      {
        "at": 208.04,
        "head": "1. Fixed-Rate",
        "body": "Constant Coupon",
        "tone": "gold"
      },
      {
        "at": 211.4,
        "head": "2. Floating-Rate",
        "body": "T-Bill + Spread",
        "tone": "teal"
      },
      {
        "at": 217.28,
        "head": "3. Zero-Coupon",
        "body": "0 Reinvestment Risk",
        "tone": "gold"
      },
      {
        "at": 228.2,
        "head": "4. STRIPS",
        "body": "Coupons + Principal",
        "tone": "teal"
      }
    ]
  },
  {
    "id": "S09_strips_deep",
    "start": 239.0,
    "end": 295.0,
    "kind": "strips_visual",
    "eyebrow": "STRIPS & RECONSTITUTION",
    "title": "Cutting & Reassembling G-Secs",
    "events": [
      {
        "at": 239.48,
        "tag": "12 JUN 2025 RULE"
      },
      {
        "at": 244.68,
        "tag": "SGS ELIGIBLE"
      },
      {
        "at": 255.68,
        "tag": "RECONSTITUTION"
      },
      {
        "at": 263.36,
        "tag": "DEC 2026"
      },
      {
        "at": 268.14,
        "tag": "PHASE_B"
      },
      {
        "at": 270.02,
        "tag": "COUPONS"
      },
      {
        "at": 275.98,
        "tag": "PAR"
      },
      {
        "at": 276.8,
        "tag": "ELEVEN"
      },
      {
        "at": 278.92,
        "tag": "NO AUCTION"
      },
      {
        "at": 280.24,
        "tag": "EXISTING BOND"
      },
      {
        "at": 283.34,
        "tag": "AFS / FVTPL"
      }
    ]
  },
  {
    "id": "S10_var_group2",
    "start": 295.0,
    "end": 318.3,
    "kind": "three_cards",
    "eyebrow": "SEVEN VARIETIES · GROUP 2",
    "title": "Special-Feature Bonds",
    "cards": [
      {
        "at": 299.6,
        "head": "5. Call / Put",
        "big": "Exit Rights",
        "sub": "Call: Issuer ↓",
        "sub2At": 303.68,
        "sub2": "Put: Investor ↑",
        "tone": "gold"
      },
      {
        "at": 308.7,
        "head": "6. Step-Up",
        "big": "Coupon ↑",
        "sub": "Preset Triggers",
        "tone": "teal"
      },
      {
        "at": 313.24,
        "head": "7. Convertible",
        "big": "Debt → Equity",
        "sub": "Lowers Debt Burden",
        "tone": "gold"
      }
    ]
  },
  {
    "id": "S11_slr_demat",
    "start": 318.3,
    "end": 349.4,
    "kind": "three_cards",
    "eyebrow": "SLR & CUSTODY",
    "title": "SLR vs Non-SLR",
    "cards": [
      {
        "at": 318.44,
        "head": "Approved SLR",
        "big": "Unencumbered",
        "sub": "G-Sec · T-Bill · CMB",
        "sub2At": 329.28,
        "sub2": "SGS · STRIPS",
        "tone": "emerald"
      },
      {
        "at": 330.48,
        "head": "Non-SLR",
        "big": "Excluded",
        "sub": "Corp Bonds",
        "sub2At": 333.8,
        "sub2": "Oil · Fertiliser",
        "tone": "coral"
      },
      {
        "at": 336.88,
        "head": "Electronic",
        "big": "No Paper",
        "sub": "G-Sec: SGL",
        "sub2At": 348.6,
        "sub2": "Corp: Demat",
        "tone": "teal"
      }
    ]
  },
  {
    "id": "S12_rbi_buckets",
    "start": 349.4,
    "end": 378.3,
    "kind": "myth_vs_rule",
    "eyebrow": "RBI 2025 DIRECTIONS",
    "title": "Investment Categories",
    "mythAt": 349.54,
    "mythTitle": "OLD BOOK TRAP",
    "mythBody": "HTM · AFS · HFT (3 Equal)",
    "ruleAt": 358.04,
    "ruleTitle": "2025 CONSOLIDATED RULE",
    "buckets": [
      {
        "at": 365.06,
        "name": "HTM",
        "sub": "Held to Maturity"
      },
      {
        "at": 367.46,
        "name": "AFS",
        "sub": "Available for Sale"
      },
      {
        "at": 370.74,
        "name": "FVTPL",
        "sub": "HFT sits inside"
      }
    ]
  },
  {
    "id": "S13_q_ch1",
    "start": 378.3,
    "end": 438.8,
    "kind": "multi_check",
    "eyebrow": "CHAPTER 1 CHECK",
    "title": "Bonds & SLR Rapid Check",
    "checks": [
      {
        "start": 380.5,
        "holdStart": 385.01,
        "holdEnd": 389.01,
        "revAt": 389.24,
        "q": "1. Do corporate bonds count for SLR?",
        "ans": "NO · Non-SLR"
      },
      {
        "start": 392.64,
        "holdStart": 398.2,
        "holdEnd": 402.2,
        "revAt": 402.26,
        "q": "2. Hold private debentures in paper?",
        "ans": "NO · Demat Only"
      },
      {
        "start": 407.7,
        "holdStart": 415.46,
        "holdEnd": 419.46,
        "revAt": 419.74,
        "q": "3. Strip 10-yr ₹2,000 cr fixed SGS?",
        "ans": "YES (≤14 yr, ≥₹1,000 cr)"
      }
    ],
    "recapAt": 428.66,
    "recap": "G-Secs = SLR · STRIPS Eligible",
    "recap2At": 433.96,
    "recap2": "Demat Only · HFT inside FVTPL"
  },
  {
    "id": "S14_ch2_bridge",
    "start": 438.8,
    "end": 454.9,
    "kind": "single_check",
    "eyebrow": "CHAPTER 2 · BOND PRICING",
    "title": "Quick Bridge",
    "q": "Today's 3 Investment Categories?",
    "qAt": 441.8,
    "hold": {
      "start": 445.18,
      "end": 449.18
    },
    "ansAt": 449.48,
    "ans": "HTM · AFS · FVTPL",
    "ansSub": "HFT inside FVTPL"
  },
  {
    "id": "S15_seesaw",
    "start": 454.9,
    "end": 510.4,
    "kind": "seesaw_pv",
    "eyebrow": "WHY PRICES DROP",
    "title": "Present Value & The See-Saw",
    "formulaAt": 455.1,
    "ytmDefAt": 463.3,
    "calcRuleAt": 468.46,
    "tipUpAt": 476.4,
    "tipDownAt": 483.52,
    "trapAt": 489.98,
    "meeraAt": 502.3
  },
  {
    "id": "S16_sum1_annual",
    "start": 510.4,
    "end": 553.4,
    "kind": "worked_sum",
    "eyebrow": "WORKED SUM 1 · ANNUAL",
    "title": "3-Yr Bond · FV ₹1,000 · 8% · YTM 9%",
    "hintAt": 519.54,
    "hint": "YTM 9% > Coupon 8% → Price < ₹1,000",
    "steps": [
      {
        "at": 526.76,
        "valAt": 530.923,
        "lhs": "Yr 1: 80 ÷ 1.09",
        "rhs": "₹73.39"
      },
      {
        "at": 533.32,
        "valAt": 537.6,
        "lhs": "Yr 2: 80 ÷ 1.09²",
        "rhs": "₹67.33"
      },
      {
        "at": 539.66,
        "valAt": 545.924,
        "lhs": "Yr 3: 1080 ÷ 1.09³",
        "rhs": "₹833.96"
      }
    ],
    "totalAt": 547.72,
    "totalValAt": 550.76,
    "totalLabel": "Fair Price",
    "total": "₹974.69"
  },
  {
    "id": "S17_sum2_semi",
    "start": 553.4,
    "end": 604.2,
    "kind": "worked_sum",
    "eyebrow": "WORKED SUM 2 · SEMI-ANNUAL G-SEC",
    "title": "2-Yr G-Sec · ₹100 · 7% · YTM 8%",
    "pre1At": 553.58,
    "pre1Head": "CLASSIC EXAM TRAP",
    "pre1Body": "Indian dated G-secs pay HALF-YEARLY, not annually",
    "pre2At": 559.94,
    "pre2Body": "Given: 2-Yr G-Sec · FV ₹100 · 7% Half-Yearly · YTM 8%",
    "hintAt": 568.14,
    "hint": "Halve: ₹3.50 & 4% · Double: 4 Periods",
    "steps": [
      {
        "at": 576.54,
        "valAt": 582.46,
        "lhs": "P1–P3: 3.50 ÷ 1.04¹·²·³",
        "rhs": "3.37 + 3.24 + 3.11"
      },
      {
        "at": 586.84,
        "valAt": 592.96,
        "lhs": "P4: 103.50 ÷ 1.04⁴",
        "rhs": "₹88.47"
      }
    ],
    "totalAt": 594.78,
    "totalValAt": 595.693,
    "totalLabel": "Fair Price",
    "total": "₹98.19",
    "trapAt": 598.38,
    "trap": "Trap: ₹98.22 (forgot to halve)"
  },
  {
    "id": "S18_your_turn",
    "start": 604.2,
    "end": 647.8,
    "kind": "worked_sum",
    "eyebrow": "YOUR TURN · SEMI-ANNUAL",
    "title": "1-Yr · FV ₹100 · 8% Semi-Annual · YTM 10%",
    "hintAt": 605.38,
    "hint": "Two half-yearly coupons · Price = ?",
    "hint2At": 630.245,
    "hint2": "Halve: ₹4 coupon · 5% rate · 2 periods",
    "hold": {
      "start": 615.1,
      "end": 630.1
    },
    "steps": [
      {
        "at": 630.245,
        "valAt": 633.58,
        "lhs": "P1: 4 ÷ 1.05",
        "rhs": "₹3.81"
      },
      {
        "at": 633.58,
        "valAt": 639.48,
        "lhs": "P2: 104 ÷ 1.05²",
        "rhs": "₹94.33"
      }
    ],
    "totalAt": 641.5,
    "totalValAt": 642.22,
    "totalLabel": "Fair Price",
    "total": "₹98.14",
    "trapAt": 644.72,
    "trap": "Matched ₹98.14? Calculator rhythm solid!",
    "trapTone": "emerald"
  },
  {
    "id": "S19_q_ch2",
    "start": 647.8,
    "end": 684.7,
    "kind": "multi_check",
    "eyebrow": "CHAPTER 2 CHECK",
    "title": "Price & Yield Check",
    "checks": [
      {
        "start": 650.14,
        "holdStart": 656.11,
        "holdEnd": 660.11,
        "revAt": 660.38,
        "q": "1. Yield = Coupon → Discount, Par or Premium?",
        "ans": "At Par"
      },
      {
        "start": 660.92,
        "holdStart": 668.25,
        "holdEnd": 672.25,
        "revAt": 672.42,
        "q": "2. 5-yr semi-annual at 9% → Rate & Periods?",
        "ans": "4.5% · 10 Periods"
      }
    ],
    "recapAt": 676.02,
    "recap": "Price & Yield: See-Saw Rule",
    "recap2At": 678.38,
    "recap2": "Semi-Annual: Halve Rate, Double Periods",
    "recap3At": 681.9,
    "recap3": "Trap: Never forget either half"
  },
  {
    "id": "S20_ch3_bridge",
    "start": 684.7,
    "end": 704.7,
    "kind": "single_check",
    "eyebrow": "CHAPTER 3 · YIELDS & DIRTY PRICE",
    "title": "Quick Bridge",
    "q": "Premium Bond: YTM higher or lower than Coupon?",
    "qAt": 687.944,
    "hold": {
      "start": 693.144,
      "end": 697.144
    },
    "ansAt": 697.484,
    "ans": "YTM < Coupon (Lower)",
    "ansSub": "Redemption loss pulls YTM down"
  },
  {
    "id": "S21_three_yields",
    "start": 704.7,
    "end": 737.2,
    "kind": "three_cards",
    "eyebrow": "THREE YIELD MEASURES",
    "title": "Coupon vs Current vs YTM",
    "bannerAt": 726.984,
    "banner": "YTM ≈ [ C + (F − P) / n ] ÷ [ (F + P) / 2 ]",
    "cards": [
      {
        "at": 707.644,
        "head": "Coupon Yield",
        "big": "C ÷ FV",
        "sub": "Annual ÷ Face Value",
        "tone": "gold"
      },
      {
        "at": 711.264,
        "head": "Current Yield",
        "big": "C ÷ Price",
        "sub": "Ignores Capital Gain",
        "tone": "teal"
      },
      {
        "at": 717.144,
        "head": "YTM",
        "big": "IRR",
        "sub": "Reinvested at YTM",
        "tone": "gold"
      }
    ]
  },
  {
    "id": "S22_ytm_annual",
    "start": 737.2,
    "end": 768.06,
    "kind": "worked_sum",
    "eyebrow": "WORKED SUM · YTM APPROX",
    "title": "4-Yr · FV ₹1,000 · C ₹84 · Price ₹960",
    "steps": [
      {
        "at": 745.184,
        "valAt": 746.944,
        "lhs": "Current Yield: 84 ÷ 960",
        "rhs": "8.75%"
      },
      {
        "at": 752.404,
        "valAt": 759.004,
        "lhs": "Top: 84 + (40 ÷ 4)",
        "rhs": "₹94"
      },
      {
        "at": 759.964,
        "valAt": 762.188,
        "lhs": "Avg ₹980 → 94 ÷ 980",
        "rhs": "9.59%"
      }
    ],
    "totalAt": 765.664,
    "totalValAt": 762.188,
    "totalLabel": "Approx YTM",
    "total": "9.59%"
  },
  {
    "id": "S23_ytm_semi",
    "start": 768.06,
    "end": 826.6,
    "kind": "worked_sum",
    "eyebrow": "SEMI-ANNUAL YTM TRAP",
    "title": "3-Yr G-Sec · ₹100 · 8% Half-Yearly · P ₹96",
    "hintAt": 768.064,
    "hint": "Find half-year YTM first, then DOUBLE",
    "hint2At": 778.444,
    "hint2": "Given: ₹100 FV · ₹4 half-yr · 6 periods · P ₹96",
    "hint3At": 786.244,
    "hint3": "Your turn: Find Approx Annual YTM",
    "hold": {
      "start": 790.604,
      "end": 804.604
    },
    "steps": [
      {
        "at": 804.924,
        "valAt": 812.004,
        "lhs": "Top: 4 + (4 ÷ 6)",
        "rhs": "4.6667"
      },
      {
        "at": 815.124,
        "valAt": 817.804,
        "lhs": "4.6667 ÷ 98 (Half-Yr)",
        "rhs": "4.76%"
      }
    ],
    "totalAt": 820.744,
    "totalValAt": 816.024,
    "totalLabel": "Annual YTM (× 2)",
    "total": "9.52%",
    "trapAt": 823.864,
    "trap": "Trap: Stopping at 4.76%"
  },
  {
    "id": "S24_interp",
    "start": 826.6,
    "end": 869.78,
    "kind": "worked_sum",
    "eyebrow": "INTERPOLATION",
    "title": "Target ₹96 · Between 8% and 9%",
    "hintAt": 832.184,
    "hint": "Paper gives 2 trial prices",
    "hint2At": 837.444,
    "hint2": "8% → ₹97.42 · 9% → ₹94.94",
    "hint3At": 844.664,
    "hint3": "Target: ₹96 (between 8% & 9%)",
    "hold": {
      "y": 562,
      "start": 857.104,
      "end": 865.104
    },
    "steps": [
      {
        "at": 847.164,
        "valAt": 851.044,
        "lhs": "Full Drop (8%→9%)",
        "rhs": "2.48"
      },
      {
        "at": 853.824,
        "valAt": 853.824,
        "lhs": "Needed Drop (97.42→96)",
        "rhs": "1.42"
      },
      {
        "at": 855.424,
        "valAt": 865.284,
        "lhs": "How far from 8% to 9%?",
        "lhs2": "How far: 1.42 ÷ 2.48",
        "rhs": "0.57"
      }
    ],
    "totalAt": 867.944,
    "totalValAt": 867.944,
    "totalLabel": "Yield",
    "total": "8.57%"
  },
  {
    "id": "S25_clean_dirty",
    "start": 869.78,
    "end": 905.2,
    "kind": "dirty_and_days",
    "eyebrow": "SECONDARY TRADING",
    "title": "Clean Price + Accrued = Dirty Price",
    "cleanAt": 873.584,
    "accAt": 876.324,
    "dirtyAt": 883.384,
    "dayCards": [
      {
        "at": 889.504,
        "head": "Dated G-Secs",
        "val": "30 / 360",
        "tone": "gold"
      },
      {
        "at": 898.644,
        "head": "T-Bills",
        "val": "Actual / 365",
        "tone": "teal"
      },
      {
        "at": 902.364,
        "head": "Corporate",
        "val": "Actual / Actual",
        "tone": "gold"
      }
    ]
  },
  {
    "id": "S26_dirty_sum",
    "start": 905.2,
    "end": 952.7,
    "kind": "worked_sum",
    "eyebrow": "WORKED TRADE · DIRTY PRICE",
    "title": "₹5 Cr · 7.2% G-Sec · Clean 101.40 · 70 Days",
    "steps": [
      {
        "at": 915.784,
        "valAt": 921.944,
        "lhs": "Accrued: 7.2 × 70 ÷ 360",
        "rhs": "₹1.40"
      },
      {
        "at": 923.764,
        "valAt": 930.581,
        "lhs": "Dirty: 101.40 + 1.40",
        "rhs": "₹102.80"
      },
      {
        "at": 932.764,
        "valAt": 938.352,
        "lhs": "Cash: ₹5 Cr × 102.80%",
        "rhs": "₹5.14 Cr"
      }
    ],
    "totalAt": 941.124,
    "totalValAt": 941.124,
    "totalLabel": "Broken-Period Int",
    "total": "₹7 Lakh → P&L",
    "trapAt": 944.004,
    "trap": "RBI Rule: Expense to P&L, never capitalise"
  },
  {
    "id": "S27_spread_fbil",
    "start": 952.7,
    "end": 980.62,
    "kind": "three_cards",
    "eyebrow": "VALUATION & SPREADS",
    "title": "Credit Spread, Floor & FBIL",
    "cards": [
      {
        "at": 952.904,
        "head": "Credit Spread",
        "big": "Extra Yield",
        "sub": "Default + Liquidity",
        "tone": "gold"
      },
      {
        "at": 960.544,
        "head": "Unquoted Rated",
        "big": "≥ 50 bps",
        "sub": "Over G-Sec Yield",
        "tone": "teal"
      },
      {
        "at": 970.004,
        "head": "G-Sec Prices",
        "big": "FBIL",
        "sub": "Not FIMMDA",
        "tone": "gold"
      }
    ]
  },
  {
    "id": "S28_q_ch3",
    "start": 980.62,
    "end": 1028.2,
    "kind": "multi_check",
    "eyebrow": "CHAPTER 3 CHECK",
    "title": "Clean & Dirty Price Check",
    "checks": [
      {
        "start": 982.984,
        "holdStart": 988.274,
        "holdEnd": 992.274,
        "revAt": 992.624,
        "q": "1. Quoted on NDS-OM: Clean or Dirty?",
        "ans": "Clean Price"
      },
      {
        "start": 993.684,
        "holdStart": 998.864,
        "holdEnd": 1002.864,
        "revAt": 1003.049,
        "q": "2. Day-count for Indian dated G-sec?",
        "ans": "30 / 360"
      },
      {
        "start": 1005.084,
        "holdStart": 1009.924,
        "holdEnd": 1013.924,
        "revAt": 1014.164,
        "q": "3. Capitalise broken-period interest?",
        "ans": "NO · Charge to P&L"
      }
    ],
    "recapAt": 1019.224,
    "recap": "Quote Clean · Settle Dirty (30/360) · Expense to P&L"
  },
  {
    "id": "S29_ch4_bridge",
    "start": 1028.2,
    "end": 1046.2,
    "kind": "single_check",
    "eyebrow": "CHAPTER 4 · YIELD CURVE & RISKS",
    "title": "Quick Bridge",
    "q": "Extra yield on corporate bond over G-sec?",
    "qAt": 1031.644,
    "hold": {
      "start": 1036.924,
      "end": 1040.924
    },
    "ansAt": 1041.104,
    "ans": "Credit Spread (Extra)",
    "ansSub": "Widens as quality weakens"
  },
  {
    "id": "S30_curves",
    "start": 1046.2,
    "end": 1077.6,
    "kind": "yield_curves",
    "eyebrow": "THE YIELD CURVE",
    "title": "Three Shapes & Zero-Coupon Curve",
    "axesAt": 1046.464,
    "normalAt": 1051.004,
    "flatAt": 1058.584,
    "invAt": 1062.224,
    "zeroAt": 1067.544
  },
  {
    "id": "S31_risks",
    "start": 1077.6,
    "end": 1097.8,
    "kind": "list_two_col",
    "eyebrow": "BOND RISKS",
    "title": "G-Sec Risks vs Extra Risks",
    "leftHead": "Even G-Secs Carry",
    "leftTone": "gold",
    "leftAt": 1077.884,
    "leftItems": [
      {
        "at": 1077.884,
        "text": "Interest-Rate Risk"
      },
      {
        "at": 1084.624,
        "text": "Reinvestment Risk"
      },
      {
        "at": 1087.744,
        "text": "Liquidity Risk"
      }
    ],
    "rightHead": "Added Risks",
    "rightTone": "coral",
    "rightAt": 1091.144,
    "rightItems": [
      {
        "at": 1091.144,
        "text": "Corporate → Credit Risk"
      },
      {
        "at": 1093.264,
        "text": "Callable → Call Risk"
      }
    ]
  },
  {
    "id": "S32_q_ch4",
    "start": 1097.8,
    "end": 1134.62,
    "kind": "multi_check",
    "eyebrow": "CHAPTER 4 CHECK",
    "title": "Yield Curve & Risks Check",
    "checks": [
      {
        "start": 1099.504,
        "holdStart": 1105.584,
        "holdEnd": 1109.584,
        "revAt": 1109.964,
        "q": "1. Inverted curve: 10-yr vs 1-yr yield?",
        "ans": "LOWER (slopes down)"
      },
      {
        "start": 1113.724,
        "holdStart": 1118.454,
        "holdEnd": 1122.454,
        "revAt": 1122.824,
        "q": "2. Eliminates reinvestment risk?",
        "ans": "Zero-Coupon / STRIPS"
      }
    ],
    "recapAt": 1127.644,
    "recap": "Rate · Reinvestment · Liquidity · Curve Maps Time"
  },
  {
    "id": "S33_linked_12",
    "start": 1134.62,
    "end": 1219.3,
    "kind": "linked_steps",
    "eyebrow": "LINKED TRADE · STEPS 1–2",
    "title": "₹10 Cr · 8.10% G-Sec · 2 Yr · Clean 98 · 40d",
    "introAt": 1139.764,
    "introText": "Meera's Trade: ₹10 Cr · 8.10% · Clean ₹98 · 40 Days",
    "steps": [
      {
        "start": 1151.664,
        "holdStart": 1154.034,
        "holdEnd": 1162.034,
        "revAt": 1162.384,
        "label": "Step 1 · Current Yield",
        "calc": "8.10 ÷ 98 × 100",
        "ans": "8.27%"
      },
      {
        "start": 1171.284,
        "holdStart": 1178.544,
        "holdEnd": 1192.544,
        "revAt": 1192.964,
        "rev2At": 1201.324,
        "label": "Step 2 · Approx Annual YTM",
        "calc1": "Top: 4.05 + 0.50 = 4.55",
        "calc": "4.55 ÷ 99 = 4.596% × 2",
        "ans": "9.19%"
      }
    ],
    "footerAt": 1209.024,
    "footer": "Discount Order: YTM 9.19% > CY 8.27% > Coupon 8.10%"
  },
  {
    "id": "S34_linked_34",
    "start": 1219.3,
    "end": 1270.8,
    "kind": "linked_steps",
    "eyebrow": "LINKED TRADE · STEPS 3–4",
    "title": "₹10 Cr · 8.10% G-Sec · Clean 98 · 40 Days",
    "steps": [
      {
        "start": 1219.564,
        "promptAt": 1223.804,
        "promptTxt": "Try on calculator now",
        "holdStart": 1226.314,
        "holdEnd": 1238.314,
        "revAt": 1238.584,
        "label": "Step 3 · Accrued & Dirty",
        "calc": "8.10 × 40 ÷ 360 = ₹0.90",
        "ans": "Dirty ₹98.90"
      },
      {
        "start": 1248.584,
        "holdStart": 1255.264,
        "holdEnd": 1261.264,
        "revAt": 1261.644,
        "label": "Step 4 · Cash & Accounting",
        "calc": "₹10 Cr × 98.90%",
        "ans": "₹9.89 Cr"
      }
    ],
    "footerAt": 1265.844,
    "footer": "₹9 Lakh Broken-Period Int → Expense to P&L"
  },
  {
    "id": "S35_pp_q1",
    "start": 1270.8,
    "end": 1299.2,
    "kind": "pause_mcq",
    "eyebrow": "PAST PAPERS · Q1 OF 6",
    "title": "Which Is NOT Approved SLR?",
    "prompt": "Pick the non-SLR security",
    "promptAt": 1271.044,
    "options": [
      {
        "at": 1280.044,
        "label": "A",
        "text": "Central Dated G-Secs"
      },
      {
        "at": 1281.944,
        "label": "B",
        "text": "Cash Management Bills"
      },
      {
        "at": 1283.664,
        "label": "C",
        "text": "STRIPS"
      },
      {
        "at": 1285.044,
        "label": "D",
        "text": "Oil & Fertiliser Bonds"
      }
    ],
    "hold": {
      "start": 1287.214,
      "end": 1292.214
    },
    "revealAt": 1292.364,
    "correctIdx": 3,
    "noteAt": 1295.584,
    "note": "Special & corporate bonds = Non-SLR"
  },
  {
    "id": "S36_pp_q2",
    "start": 1299.2,
    "end": 1333.1,
    "kind": "single_check",
    "eyebrow": "PAST PAPERS · Q2 OF 6",
    "title": "Current Yield (2 Decimals)",
    "q": "Coupon 6.40% · FV ₹100 · Price ₹96",
    "qAt": 1299.364,
    "qSubAt": 1309.504,
    "qSub": "Find: Current Yield = ?",
    "qTipAt": 1311.444,
    "qTip": "Pause & try on calculator",
    "hold": {
      "start": 1314.654,
      "end": 1326.654
    },
    "ansAt": 1326.904,
    "ans": "6.67%",
    "ansSub": "6.40 ÷ 96 × 100"
  },
  {
    "id": "S37_pp_q3",
    "start": 1333.1,
    "end": 1354.0,
    "kind": "single_check",
    "eyebrow": "PAST PAPERS · Q3 OF 6",
    "title": "Rates Fall Sharply",
    "q": "Fixed G-Secs: Price & Reinvestment Risk?",
    "qAt": 1338.824,
    "hold": {
      "start": 1341.934,
      "end": 1346.934
    },
    "ansAt": 1347.204,
    "ans": "BOTH RISE",
    "ansSub": "Prices ↑ · Reinvest at lower yields"
  },
  {
    "id": "S38_pp_q4",
    "start": 1354.0,
    "end": 1369.8,
    "kind": "single_check",
    "eyebrow": "PAST PAPERS · Q4 OF 6",
    "title": "State G-Sec Auctions",
    "q": "Max Non-Competitive Share?",
    "qAt": 1354.004,
    "hold": {
      "start": 1360.904,
      "end": 1364.904
    },
    "ansAt": 1365.184,
    "ans": "10% (SGS Cap)",
    "ansSubAt": 1365.864,
    "ansSub": "Trap: 5% is Central G-Secs"
  },
  {
    "id": "S39_pp_q5",
    "start": 1369.8,
    "end": 1383.18,
    "kind": "single_check",
    "eyebrow": "PAST PAPERS · Q5 OF 6",
    "title": "G-Sec Reconstitution",
    "q": "What is Reconstitution?",
    "qAt": 1370.024,
    "hold": {
      "start": 1373.714,
      "end": 1377.714
    },
    "ansAt": 1377.784,
    "ans": "Reassemble STRIPS",
    "ansSub": "Back into original bond on e-Kuber"
  },
  {
    "id": "S40_pp_q6",
    "start": 1383.18,
    "end": 1415.6,
    "kind": "single_check",
    "eyebrow": "PAST PAPERS · Q6 OF 6",
    "title": "Dirty Price per ₹100",
    "q": "9% G-Sec · Clean ₹102.50 · 60 Days",
    "qAt": 1383.184,
    "qSubAt": 1392.384,
    "qSub": "Find: Dirty Price per ₹100",
    "hold": {
      "start": 1394.438,
      "end": 1406.438
    },
    "ansAt": 1406.603,
    "ans": "₹104.00",
    "ansSubAt": 1408.544,
    "ansSub": "Accrued: 9 × 60 ÷ 360 = ₹1.50"
  },
  {
    "id": "S41_meera_close",
    "start": 1415.6,
    "end": 1436.4,
    "kind": "three_cards",
    "eyebrow": "THREE GOLDEN RULES",
    "title": "Meera's Rate-Hike Afternoon",
    "hold": {
      "start": 1428.274,
      "end": 1436.274
    },
    "cards": [
      {
        "at": 1418.184,
        "head": "1. See-Saw",
        "big": "Yield ↑ Price ↓",
        "sub": "Fixed coupon shrinks",
        "tone": "gold"
      },
      {
        "at": 1420.444,
        "head": "2. Semi-Annual",
        "big": "÷2 · ×2",
        "sub": "Halve rate, double n",
        "tone": "teal"
      },
      {
        "at": 1424.524,
        "head": "3. G-Sec Trade",
        "big": "30 / 360",
        "sub": "Quoted clean",
        "tone": "gold"
      }
    ]
  },
  {
    "id": "S42_mindmap",
    "start": 1436.4,
    "end": 1453.6,
    "kind": "mindmap",
    "eyebrow": "CLASS MIND MAP",
    "title": "Bonds Map",
    "hubAt": 1436.479,
    "b1At": 1438.504,
    "b2At": 1441.244,
    "b3At": 1443.984,
    "nextAt": 1447.384
  },
  {
    "id": "S43_remember_hw",
    "start": 1453.6,
    "end": 1468.2,
    "kind": "homework_card",
    "eyebrow": "BEFORE NEXT CLASS",
    "title": "Dirty Price Practice Sum",
    "cardAt": 1453.764,
    "teaserAt": 1464.724
  },
  {
    "id": "S44_end_safe",
    "start": 1468.2,
    "end": 1489.593,
    "kind": "end_safe",
    "teaserAt": 1468.2,
    "teaserSubAt": 1473.804,
    "endCardAt": 1477.944,
    "endSubAt": 1480.864
  }
];
window.C05_DURATION = 1488.593;
