window.D05_CHAPTERS = window.D05_CHAPTERS || {};
window.D05_CHAPTERS[3] = [
  {
    "t0": 673.63,
    "kind": "cards",
    "heading": "Opening Puzzle Solved",
    "cards": [
      {
        "t": 673.63,
        "label": "South Bank",
        "big": "Positive Gap",
        "sub": "+1% hike → NII grew",
        "tone": "gold"
      },
      {
        "t": 676.95,
        "label": "Coastal Bank",
        "big": "Negative Gap",
        "sub": "+1% hike → NII shrank",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 681.25,
    "kind": "cards",
    "heading": "Common Exam Picture · Short Bucket",
    "cards": [
      {
        "t": 681.25,
        "label": "Cash Credit",
        "big": "Benchmark-Linked",
        "sub": "Reprices in months",
        "tone": "coral"
      },
      {
        "t": 685.13,
        "label": "Call Borrowed",
        "big": "Overnight Reset",
        "sub": "Reprices every night",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 690.37,
    "kind": "cards",
    "heading": "Short Bucket · Negative Gap",
    "cards": [
      {
        "t": 690.37,
        "label": "Call > Cash Credit",
        "big": "Negative Gap",
        "sub": "More short-term liabilities than assets",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 696.67,
    "kind": "cards",
    "heading": "Negative Gap · Rate Rise Impact",
    "cards": [
      {
        "t": 696.67,
        "label": "Rates Rise ↑",
        "big": "NII & NIM Fall",
        "sub": "Interest paid rises faster than earned",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 703.47,
    "kind": "cards",
    "heading": "Negative Gap · Rate Cut Impact",
    "cards": [
      {
        "t": 703.47,
        "label": "Rates Fall ↓",
        "big": "NII & NIM Rise",
        "sub": "Borrowing costs drop faster than loans",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 710.23,
    "kind": "question",
    "heading": "Bucket Check · 5-Year Floating Loan",
    "question": "A 5-year floating loan has its next rate reset in 5 months. Which bucket?",
    "hold": {
      "start": 715.296,
      "end": 718.296,
      "dur": 3.0
    },
    "subPrompt": {
      "t": 712.73,
      "text": "Pause & pick bucket"
    }
  },
  {
    "t0": 718.57,
    "kind": "cards",
    "heading": "Answer · Over 3 to 6 Months",
    "cards": [
      {
        "t": 718.57,
        "label": "Over 3–6 Months",
        "big": "Next Reset Wins",
        "sub": "5-month reset comes before 5-yr maturity",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 720.2,
        "text": "Earlier of maturity or next reset decides",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 724.85,
    "kind": "cards",
    "heading": "If Reset Were 2 Months Away",
    "cards": [
      {
        "t": 724.85,
        "label": "2-Month Reset",
        "big": "29 Days–3 Months",
        "sub": "Slotted by reset date",
        "tone": "gold"
      },
      {
        "t": 727.75,
        "label": "Golden Rule",
        "big": "Next Reset Date",
        "sub": "Ignore 5-yr maturity",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 730.02,
        "text": "Always count to the next reset",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 732.41,
    "kind": "question",
    "heading": "Quick Check · RSL > RSA",
    "question": "RSL is bigger than RSA. Is the bank asset-sensitive or liability-sensitive?",
    "hold": {
      "start": 737.306,
      "end": 740.306,
      "dur": 3.0
    },
    "subPrompt": {
      "t": 734.91,
      "text": "Pause & answer"
    }
  },
  {
    "t0": 740.59,
    "kind": "cards",
    "heading": "Answer · Liability-Sensitive",
    "cards": [
      {
        "t": 740.59,
        "label": "Liability-Sensitive",
        "big": "Negative Gap",
        "sub": "RSL > RSA",
        "tone": "teal"
      },
      {
        "t": 744.51,
        "label": "NII Direction",
        "big": "↑ Falls · ↓ Rises",
        "sub": "Opposite to rate move",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 747.49,
    "kind": "cards",
    "heading": "Chapter Recap · Repricing Gap",
    "cards": [
      {
        "t": 747.49,
        "label": "Count Only",
        "big": "Rate-Sensitive",
        "sub": "Skip cash & current",
        "tone": "gold"
      },
      {
        "t": 751.23,
        "label": "Positive Gap",
        "big": "Helps Only on ↑",
        "sub": "Loses when rates fall",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 755.99,
    "kind": "question",
    "heading": "Quick Check · Negative Gap + Cut",
    "question": "A bank has a negative gap and RBI cuts rates. Does NII rise or fall?",
    "hold": {
      "start": 761.516,
      "end": 764.516,
      "dur": 3.0
    },
    "subPrompt": {
      "t": 758.49,
      "text": "Pause & answer"
    },
    "foots": [
      {
        "t": 759.74,
        "text": "Negative gap + rate cut",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 764.73,
    "kind": "cards",
    "heading": "Answer · NII Rises",
    "cards": [
      {
        "t": 764.73,
        "label": "NII Rises",
        "big": "Costs Drop Faster",
        "sub": "More deposits than loans reset lower",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 766.06,
        "text": "More deposits move down to cheaper rates",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 769.33,
    "kind": "cards",
    "heading": "Turning Gap Into Rupees",
    "cards": [
      {
        "t": 769.33,
        "label": "Core Formula",
        "big": "ΔNII = Gap × Δr",
        "sub": "Rupee impact on NII",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 771.58,
        "text": "Change in NII = Gap × Change in rate",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 775.39,
    "kind": "cards",
    "heading": "Basis Points & South Bank Data",
    "cards": [
      {
        "t": 775.39,
        "label": "1 Basis Point",
        "big": "0.01% (1/100%)",
        "sub": "100 bps = 1%",
        "tone": "coral"
      },
      {
        "t": 778.79,
        "label": "South Bank",
        "big": "Gap +₹600 cr",
        "sub": "Rates up +75 bps",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 783.43,
    "kind": "cards",
    "heading": "Convert Basis Points First",
    "cards": [
      {
        "t": 783.43,
        "label": "75 bps = 0.75%",
        "big": "Never Key In 75",
        "sub": "Always divide bps by 100",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 787.48,
        "text": "Never key in 75!",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 789.43,
    "kind": "question",
    "heading": "Calculator Drill · South Bank ΔNII",
    "question": "Gap = +₹600 cr, rates +75 bps (0.75%). Key in 600 × 0.75%. What do you get?",
    "hold": {
      "start": 794.126,
      "end": 802.126,
      "dur": 8.0
    },
    "subPrompt": {
      "t": 791.93,
      "text": "Pause & compute"
    }
  },
  {
    "t0": 802.37,
    "kind": "cards",
    "heading": "Answer · +₹4.50 Crore",
    "cards": [
      {
        "t": 802.37,
        "label": "Calculator",
        "big": "600 × 0.75% = 4.5",
        "sub": "Plus × Plus = Plus",
        "tone": "coral"
      },
      {
        "t": 806.41,
        "label": "NII Impact",
        "big": "+₹4.50 crore",
        "sub": "Up ₹4 cr 50 lakh",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 809.71,
    "kind": "cards",
    "heading": "Your Turn · Coastal Bank",
    "cards": [
      {
        "t": 809.71,
        "label": "Given",
        "big": "RSA ₹4,100 cr",
        "sub": "RSL ₹4,900 cr",
        "tone": "teal"
      },
      {
        "t": 813.36,
        "label": "Rate Move",
        "big": "Rates +50 bps",
        "sub": "+0.50% increase",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 818.51,
    "kind": "question",
    "heading": "Practice Sum · Coastal Bank",
    "question": "RSA ₹4,100 cr, RSL ₹4,900 cr, rates +50 bps. Find Gap and ΔNII.",
    "hold": {
      "start": 821.296,
      "end": 836.296,
      "dur": 15.0
    }
  },
  {
    "t0": 836.51,
    "kind": "cards",
    "heading": "Answer · Gap −₹800 cr, ΔNII −₹4 cr",
    "cards": [
      {
        "t": 836.51,
        "label": "Gap & Rate",
        "big": "−₹800 × 0.50% = −4",
        "sub": "50 bps = 0.50%",
        "tone": "coral"
      }
    ],
    "foots": [
      {
        "t": 838.8,
        "text": "Gap = −₹800 cr · ΔNII = −₹4 cr",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 843.09,
    "kind": "cards",
    "heading": "Sign Rule · Minus × Plus = Minus",
    "cards": [
      {
        "t": 843.09,
        "label": "Coastal Bank",
        "big": "NII Falls ₹4 cr",
        "sub": "Negative gap loses on a rate hike",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 848.4,
    "kind": "cards",
    "heading": "Two Costly Exam Slips",
    "cards": [
      {
        "t": 848.4,
        "label": "Watch Out",
        "big": "1. Sign · 2. bps",
        "sub": "Dropping minus or keying 50 → ₹400 cr!",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 854.51,
    "kind": "cards",
    "heading": "Sign Rule · Minus × Minus = Plus",
    "cards": [
      {
        "t": 854.51,
        "label": "Negative Gap",
        "big": "Gap < 0",
        "sub": "Rate cut: Δr < 0",
        "tone": "coral"
      },
      {
        "t": 857.33,
        "label": "Result",
        "big": "NII Rises (+)",
        "sub": "Two minuses = plus",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 859.32,
        "text": "Two minuses make a plus",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 861.57,
    "kind": "cards",
    "heading": "Part-Year Rate Change Rule",
    "cards": [
      {
        "t": 861.57,
        "label": "Full Year",
        "big": "Gap × Δr",
        "sub": "Default formula",
        "tone": "teal"
      },
      {
        "t": 863.97,
        "label": "Part Year",
        "big": "× Time Fraction",
        "sub": "Scale for actual days",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 869.17,
    "kind": "cards",
    "heading": "Time Fraction · Days or Months",
    "cards": [
      {
        "t": 869.17,
        "label": "Prorating",
        "big": "Days/365 or Mo/12",
        "sub": "Match the period in the question",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 873.53,
    "kind": "cards",
    "heading": "Part-Year Example · Given",
    "cards": [
      {
        "t": 873.53,
        "label": "Example Data",
        "big": "+₹400 cr · +1%",
        "sub": "Lasts 182 days of the year",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 879.41,
    "kind": "cards",
    "heading": "Part-Year Calculation",
    "cards": [
      {
        "t": 879.41,
        "label": "Key In",
        "big": "400×1%×182÷365",
        "sub": "Prorate for 182 days",
        "tone": "gold"
      },
      {
        "t": 887.65,
        "label": "Result",
        "big": "≈ +₹1.99 crore",
        "sub": "₹1 crore 99 lakh",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 890.25,
    "kind": "cards",
    "heading": "Percentage Change in NII",
    "cards": [
      {
        "t": 890.25,
        "label": "Formula",
        "big": "ΔNII ÷ Start NII",
        "sub": "Multiply by 100",
        "tone": "coral"
      },
      {
        "t": 893.31,
        "label": "Output",
        "big": "% Change in NII",
        "sub": "Relative profit shift",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 897.53,
    "kind": "cards",
    "heading": "Net Interest Margin (NIM)",
    "cards": [
      {
        "t": 897.53,
        "label": "Definition",
        "big": "NII ÷ Avg Assets",
        "sub": "Expressed as %",
        "tone": "teal"
      },
      {
        "t": 901.83,
        "label": "Key Metric",
        "big": "NIM (%)",
        "sub": "Profit per rupee asset",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 905.11,
    "kind": "cards",
    "heading": "Average Total Assets Formula",
    "cards": [
      {
        "t": 905.11,
        "label": "Simple Average",
        "big": "(Opening + Closing) ÷ 2",
        "sub": "Average total assets for the year",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 911.23,
    "kind": "cards",
    "heading": "RBI Standard NIM Formula",
    "cards": [
      {
        "t": 911.23,
        "label": "RBI Formula",
        "big": "NII ÷ Avg Total",
        "sub": "× 100 (standard)",
        "tone": "coral"
      },
      {
        "t": 915.45,
        "label": "Default Rule",
        "big": "Use Total Assets",
        "sub": "Unless told otherwise",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 917.58,
        "text": "That is the standard RBI formula",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 919.77,
    "kind": "cards",
    "heading": "Alternative Base · Earning Assets",
    "cards": [
      {
        "t": 919.77,
        "label": "Some Textbooks",
        "big": "Avg Earning Assets",
        "sub": "Excludes cash & bldgs",
        "tone": "teal"
      },
      {
        "t": 924.75,
        "label": "Effect",
        "big": "Higher NIM %",
        "sub": "Smaller denominator",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 926.94,
        "text": "Smaller base gives a higher margin",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 929.51,
    "kind": "cards",
    "heading": "Exam Rule · Which NIM Base?",
    "cards": [
      {
        "t": 929.51,
        "label": "Default Base",
        "big": "Average Total Assets",
        "sub": "Use earning assets only if stated",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 935.61,
    "kind": "cards",
    "heading": "NPA Income Reversal Rule",
    "cards": [
      {
        "t": 935.61,
        "label": "Exam Favourite",
        "big": "Loan Turns NPA",
        "sub": "Unpaid interest booked",
        "tone": "coral"
      },
      {
        "t": 940.87,
        "label": "Mandatory Fix",
        "big": "Reverse Income",
        "sub": "Subtract from earned",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 946.01,
    "kind": "cards",
    "heading": "Accrual vs Cash Basis",
    "cards": [
      {
        "t": 946.01,
        "label": "Standard Loan",
        "big": "Accrual Allowed",
        "sub": "Book before cash",
        "tone": "teal"
      },
      {
        "t": 950.99,
        "label": "NPA Account",
        "big": "Cash Basis Only",
        "sub": "Count only when paid",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 956.69,
    "kind": "cards",
    "heading": "Effect of Reversal on NII & NIM",
    "cards": [
      {
        "t": 956.69,
        "label": "Unpaid Interest",
        "big": "Taken Out",
        "sub": "Interest earned falls",
        "tone": "gold"
      },
      {
        "t": 960.09,
        "label": "Impact",
        "big": "NII & NIM Fall",
        "sub": "Both drop together",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 964.75,
    "kind": "cards",
    "heading": "Worked Sum 3 · South Bank Year",
    "cards": [
      {
        "t": 964.75,
        "label": "Advances",
        "big": "₹6,000 cr @ 9.5%",
        "sub": "Loan portfolio",
        "tone": "coral"
      },
      {
        "t": 970.48,
        "label": "Investments",
        "big": "₹2,500 cr @ 7.2%",
        "sub": "Bond portfolio",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 975.59,
    "kind": "cards",
    "heading": "Sum 3 · Gross Interest Earned",
    "cards": [
      {
        "t": 975.59,
        "label": "Loans",
        "big": "6,000 × 9.5%",
        "sub": "= ₹570 crore",
        "tone": "teal"
      },
      {
        "t": 978.89,
        "label": "Investments",
        "big": "2,500 × 7.2%",
        "sub": "= ₹180 crore",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 983.57,
    "kind": "cards",
    "heading": "Sum 3 · Total Interest Earned",
    "cards": [
      {
        "t": 983.57,
        "label": "Combined Gross",
        "big": "₹570 + ₹180 = ₹750 cr",
        "sub": "Before NPA reversal",
        "tone": "teal"
      }
    ],
    "foots": [
      {
        "t": 985.16,
        "text": "Together: ₹750 crore gross interest",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 987.73,
    "kind": "cards",
    "heading": "Sum 3 · Asset Bases",
    "cards": [
      {
        "t": 987.73,
        "label": "Total Assets",
        "big": "₹10,000 crore",
        "sub": "Incl. ₹1,500 non-earn",
        "tone": "gold"
      },
      {
        "t": 992.21,
        "label": "Earning Assets",
        "big": "₹8,500 crore",
        "sub": "6,000 + 2,500",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 997.62,
    "kind": "cards",
    "heading": "Sum 3 · NPA Interest Reversal",
    "cards": [
      {
        "t": 997.62,
        "label": "New NPA",
        "big": "−₹30 cr Reversed",
        "sub": "Unpaid interest out",
        "tone": "coral"
      },
      {
        "t": 1001.81,
        "label": "Net Earned",
        "big": "₹720 crore",
        "sub": "750 − 30 = ₹720 cr",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 1007.13,
    "kind": "cards",
    "heading": "Sum 3 · Interest Paid",
    "cards": [
      {
        "t": 1007.13,
        "label": "Deposits",
        "big": "7,500 × 5.4%",
        "sub": "= ₹405 crore",
        "tone": "teal"
      },
      {
        "t": 1011.5,
        "label": "Borrowings",
        "big": "1,000 × 6.5%",
        "sub": "= ₹65 crore",
        "tone": "gold"
      }
    ],
    "foots": [
      {
        "t": 1012.92,
        "text": "Borrowings cost ₹65 crore",
        "tone": "teal"
      }
    ]
  }
];
