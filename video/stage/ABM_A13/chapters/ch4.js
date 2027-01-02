window.ABM_A13_CHAPTERS = window.ABM_A13_CHAPTERS || {};
window.ABM_A13_CHAPTERS[4] = [
  {
    "t0": 1649.74,
    "kind": "cards",
    "heading": "Fresh Case Q1 · Corporate Loan EL",
    "cards": [
      {
        "t": 1649.74,
        "label": "Given",
        "big": "₹25 cr",
        "sub": "PD 2% · Recovery 60%",
        "tone": "amber",
        "cues": [
          {
            "t": 1655.92,
            "text": "Weekly risk review: credit, treasury, options"
          },
          {
            "t": 1664.28,
            "text": "Five fresh questions across three desks"
          },
          {
            "t": 1666.22,
            "text": "Morning review sheet: three portfolios"
          },
          {
            "t": 1669.2,
            "text": "Loan ₹25 cr, PD 2%, Recovery 60%"
          },
          {
            "t": 1679.26,
            "text": "Bond book ₹20 cr, daily σ 0.8%"
          },
          {
            "t": 1687.28,
            "text": "Two European options on non-dividend stocks"
          },
          {
            "t": 1693.36,
            "text": "Q1: compute corporate loan Expected Loss"
          }
        ]
      },
      {
        "t": 1711.76,
        "label": "Answer",
        "big": "₹20 lakh",
        "sub": "25 × 0.02 × 0.40 = 0.20 cr",
        "tone": "teal",
        "highlightAt": 1711.76,
        "cues": [
          {
            "t": 1713.22,
            "text": "LGD = 100% − 60% = 40% (0.40)"
          },
          {
            "t": 1720.7,
            "text": "25 × 0.02 = 0.50 crore"
          },
          {
            "t": 1728.67,
            "text": "0.50 × 0.40 = ₹0.20 crore (₹20 lakh)"
          }
        ]
      }
    ],
    "t1": 1735.88
  },
  {
    "t0": 1735.88,
    "kind": "cards",
    "heading": "Fresh Case Q2 · One-Day 99% VaR",
    "cards": [
      {
        "t": 1735.88,
        "label": "Given",
        "big": "₹20 cr · 0.8%",
        "sub": "99% confidence (z = 2.33)",
        "tone": "gold"
      },
      {
        "t": 1761.18,
        "label": "Answer",
        "big": "₹37.28 lakh",
        "sub": "20 × 2.33 × 0.008 = 0.3728 cr",
        "tone": "teal",
        "highlightAt": 1761.18,
        "cues": [
          {
            "t": 1762.72,
            "text": "20 × 2.33 = 46.6; × 0.008"
          },
          {
            "t": 1770.35,
            "text": "1-Day 99% VaR = ₹0.3728 cr (₹37.28 L)"
          }
        ]
      }
    ],
    "t1": 1778.38
  },
  {
    "t0": 1778.38,
    "kind": "cards",
    "heading": "Fresh Case Q3 · Nine-Day 99% VaR",
    "cards": [
      {
        "t": 1778.38,
        "label": "Given",
        "big": "9 Days",
        "sub": "Scale ₹0.3728 cr (1-day)",
        "tone": "amber",
        "cues": [
          {
            "t": 1784.8,
            "text": "Find 9-day 99% VaR & why not ×9"
          }
        ]
      },
      {
        "t": 1806.7,
        "label": "Answer",
        "big": "₹1.1184 cr",
        "sub": "× √9 = × 3 (not × 9)",
        "tone": "teal",
        "highlightAt": 1806.7,
        "cues": [
          {
            "t": 1807.9,
            "text": "Square root of 9 equals 3"
          },
          {
            "t": 1811.24,
            "text": "0.3728 × 3 = ₹1.1184 crore"
          },
          {
            "t": 1818.54,
            "text": "Triples (√9 = 3), never multiplies by 9"
          }
        ]
      }
    ],
    "t1": 1829.12
  },
  {
    "t0": 1829.12,
    "kind": "cards",
    "heading": "Fresh Case Q4 · Call Payoff at Expiry",
    "cards": [
      {
        "t": 1829.12,
        "label": "Given",
        "big": "K 100 · S 92",
        "sub": "European call expires today",
        "tone": "coral",
        "cues": [
          {
            "t": 1840.52,
            "text": "Find European call payoff at expiry"
          }
        ]
      },
      {
        "t": 1848.38,
        "label": "Answer",
        "big": "₹0",
        "sub": "Never negative (expires unused)",
        "tone": "teal",
        "highlightAt": 1848.38,
        "cues": [
          {
            "t": 1852.58,
            "text": "Max(92 − 100, 0) = ₹0, never −₹8"
          }
        ]
      }
    ],
    "t1": 1861.08
  },
  {
    "t0": 1861.08,
    "kind": "cards",
    "heading": "Fresh Case Q5 · Put Price via Parity",
    "cards": [
      {
        "t": 1861.08,
        "label": "Given",
        "big": "S 410 · K 400",
        "sub": "Call ₹36 · DF 0.95",
        "tone": "gold",
        "cues": [
          {
            "t": 1867.28,
            "text": "S = ₹410, K = ₹400, Call = ₹36, DF = 0.95"
          },
          {
            "t": 1878.78,
            "text": "Find fair European put via parity"
          }
        ]
      },
      {
        "t": 1898.94,
        "label": "Answer",
        "big": "₹6",
        "sub": "380 + 36 − 410 = ₹6",
        "tone": "teal",
        "highlightAt": 1898.94,
        "cues": [
          {
            "t": 1900.26,
            "text": "Step 1: PV(K) = 400 × 0.95 = ₹380"
          },
          {
            "t": 1908.9,
            "text": "Step 2: 380 + 36 = ₹416"
          },
          {
            "t": 1913.98,
            "text": "Step 3: 416 − 410 = ₹6 (put price)"
          },
          {
            "t": 1918.42,
            "text": "Check: 36 + 380 = 416 = 6 + 410"
          }
        ]
      }
    ],
    "t1": 1928.06
  },
  {
    "t0": 1928.06,
    "kind": "cards",
    "heading": "Quick Check 1 · Pricing vs. Capital",
    "cards": [
      {
        "t": 1928.06,
        "label": "Question",
        "big": "EL vs. UL",
        "sub": "Which gets provisions vs. capital?",
        "tone": "amber",
        "cues": [
          {
            "t": 1930.28,
            "text": "Five quick conceptual checks, no calculator"
          },
          {
            "t": 1933.84,
            "text": "Q1: Expected Loss vs Unexpected Loss"
          },
          {
            "t": 1939.42,
            "text": "Which uses pricing/provisions vs capital?"
          }
        ]
      },
      {
        "t": 1953.42,
        "label": "Answer",
        "big": "Prov · Capital",
        "sub": "EL = pricing · UL = capital",
        "tone": "teal",
        "highlightAt": 1953.42
      }
    ],
    "t1": 1960.94
  },
  {
    "t0": 1960.94,
    "kind": "cards",
    "heading": "Quick Check 2 · The 1.96 z-Score Trap",
    "cards": [
      {
        "t": 1960.94,
        "label": "Question",
        "big": "z = 1.96?",
        "sub": "Used for 95% 1-day VaR",
        "tone": "coral",
        "cues": [
          {
            "t": 1969.84,
            "text": "Why is z = 1.96 wrong for 95% VaR?"
          }
        ]
      },
      {
        "t": 1982.36,
        "label": "Answer",
        "big": "1.645 / 1.65",
        "sub": "1.96 is two-tailed; VaR is 1-tail",
        "tone": "teal",
        "highlightAt": 1982.36,
        "cues": [
          {
            "t": 1987.96,
            "text": "VaR is 1-tailed: use 1.645 or 1.65"
          }
        ]
      }
    ],
    "t1": 1998.7
  },
  {
    "t0": 1998.7,
    "kind": "cards",
    "heading": "Quick Check 3 · Monthly σ over 25 Days",
    "cards": [
      {
        "t": 1998.7,
        "label": "Question",
        "big": "÷ 25 or ÷ √25?",
        "sub": "Converting monthly to daily σ",
        "tone": "amber",
        "cues": [
          {
            "t": 2007.86,
            "text": "Monthly σ over 25 days: ÷ 25 or ÷ √25?"
          }
        ]
      },
      {
        "t": 2018.28,
        "label": "Answer",
        "big": "÷ 5 (√25)",
        "sub": "Never divide by 25",
        "tone": "teal",
        "highlightAt": 2018.28
      }
    ],
    "t1": 2023.32
  },
  {
    "t0": 2023.32,
    "kind": "cards",
    "heading": "Quick Check 4 · Put-Call Parity Scope",
    "cards": [
      {
        "t": 2023.32,
        "label": "Question",
        "big": "Eur or Amer?",
        "sub": "Where does exact parity hold?",
        "tone": "gold"
      },
      {
        "t": 2037.38,
        "label": "Answer",
        "big": "European Only",
        "sub": "Early exercise breaks parity",
        "tone": "teal",
        "highlightAt": 2037.38
      }
    ],
    "t1": 2043.8
  },
  {
    "t0": 2043.8,
    "kind": "cards",
    "heading": "Quick Check 5 · Higher Volatility Impact",
    "cards": [
      {
        "t": 2043.8,
        "label": "Question",
        "big": "σ Rises",
        "sub": "Effect on call & put prices?",
        "tone": "amber",
        "cues": [
          {
            "t": 2052.08,
            "text": "Other inputs fixed: σ rises, what happens?"
          }
        ]
      },
      {
        "t": 2064.52,
        "label": "Answer",
        "big": "Both Rise",
        "sub": "More upside, downside floored 0",
        "tone": "teal",
        "highlightAt": 2064.52
      }
    ],
    "t1": 2073.59
  },
  {
    "t0": 2073.59,
    "kind": "cards",
    "heading": "From Memory · Four Summary Hooks",
    "cards": [
      {
        "t": 2073.59,
        "label": "Recall",
        "big": "4 Sentences",
        "sub": "Carry all three folders",
        "tone": "gold"
      },
      {
        "t": 2076.5,
        "label": "Pause & Recall",
        "big": "EL · VaR · PCP",
        "sub": "Can you name all four?",
        "tone": "amber",
        "highlightAt": 2076.5,
        "cues": [
          {
            "t": 2076.91,
            "text": "Recall all four hooks from memory"
          }
        ]
      }
    ],
    "t1": 2090.55
  },
  {
    "t0": 2090.55,
    "kind": "mindMap",
    "heading": "Class Mind Map · Three Banking Desks",
    "center": "Risk & Price",
    "branches": [
      {
        "t": 2090.55,
        "label": "Credit EL",
        "tone": "gold",
        "body": "PD × (1−R) × EAD"
      },
      {
        "t": 2102.5,
        "label": "Market VaR",
        "tone": "coral",
        "body": "1-Tail · × √T"
      },
      {
        "t": 2108.5,
        "label": "Month → Day",
        "tone": "amber",
        "body": "÷ √Trading Days"
      },
      {
        "t": 2113.5,
        "label": "Options PCP",
        "tone": "teal",
        "body": "European Only"
      }
    ],
    "doneAt": 2116.5,
    "hubTitle": "Risk & Price",
    "t1": 2117.97
  },
  {
    "t0": 2117.97,
    "kind": "safeEnd",
    "title": "Homework · Bring to Next Class",
    "body": "1-Day 95% VaR = ₹40 lakh",
    "tone": "gold",
    "cues": [
      {
        "t": 2124,
        "text": "Find 4-day 95% VaR (zero mean)"
      }
    ],
    "t1": 2133.77
  },
  {
    "t0": 2133.77,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 2135.8,
    "tone": "gold"
  }
];
