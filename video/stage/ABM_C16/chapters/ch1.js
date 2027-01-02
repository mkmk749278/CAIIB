window.ABM_C16_CHAPTERS = window.ABM_C16_CHAPTERS || {};
window.ABM_C16_CHAPTERS[1] = [
  {
    "t0": 0.5,
    "kind": "cards",
    "heading": "Project Appraisal · Five Financial Tests",
    "cards": [
      {
        "t": 0.5,
        "label": "Sarang Pumps Machine",
        "big": "19% IRR",
        "sub": "4-year winding machine plan",
        "tone": "gold",
        "cues": [
          {
            "t": 12.56,
            "text": "Keep basic calculator open"
          },
          {
            "t": 18.2,
            "text": "Does cash cover bank yearly?"
          },
          {
            "t": 31.0,
            "text": "One 4-year table, 5 tests"
          }
        ]
      },
      {
        "t": 22.8,
        "label": "Five Core Tests",
        "big": "DSCR · NPV · IRR",
        "sub": "Plus BEP & Sensitivity",
        "tone": "teal",
        "highlightAt": 37.5,
        "cues": [
          {
            "t": 37.5,
            "text": "Spot Year-2 default traps"
          }
        ]
      }
    ],
    "foot": {
      "t": 43.06,
      "text": "Outlay ₹125 L: ₹100 L Loan (12%) + ₹25 L Equity",
      "text2": "Strong overall return can still default in Year 2",
      "text2At": 56.86,
      "tone": "coral"
    }
  },
  {
    "t0": 66.84,
    "kind": "cards",
    "heading": "Four Pillars of Project Appraisal",
    "cards": [
      {
        "t": 66.84,
        "label": "1. Technical",
        "body": "Location, power, tech, capacity",
        "tone": "gold",
        "highlightAt": 86.9
      },
      {
        "t": 95.82,
        "label": "2. Commercial / Market",
        "body": "Real buyers, price, rivals",
        "tone": "teal",
        "highlightAt": 95.82
      },
      {
        "t": 104.04,
        "label": "3. Managerial",
        "body": "Track record & floor discipline",
        "tone": "gold",
        "highlightAt": 104.04
      },
      {
        "t": 113.16,
        "label": "4. Financial",
        "body": "DSCR, Payback, NPV, IRR, BEP",
        "tone": "teal",
        "highlightAt": 113.16
      }
    ],
    "foot": {
      "t": 123.12,
      "text": "First 3 pillars cleared · Now test financial viability",
      "text2": "5th Angle: Economic Appraisal (jobs, forex, pollution)",
      "text2At": 131.16,
      "tone": "gold"
    }
  },
  {
    "t0": 148.24,
    "kind": "question",
    "heading": "Quick Check · Economic vs Financial",
    "question": "Plant earns well but pollutes town’s river",
    "question2": "Which appraisal passes? Which may fail?",
    "question2At": 152.5,
    "revealAt": 162.4,
    "answer": "Financial passes · Economic may fail",
    "answerTone": "teal",
    "hold": {
      "start": 156.18,
      "end": 162.18,
      "dur": 6.0
    }
  },
  {
    "t0": 166.2,
    "kind": "question",
    "heading": "Quick Check · Appraisal Pillar",
    "question": "Break-even & sensitivity analysis belong where?",
    "options": [
      {
        "t": 170.5,
        "text": "Technical Appraisal",
        "correct": false
      },
      {
        "t": 172.5,
        "text": "Financial Appraisal",
        "correct": true
      }
    ],
    "revealAt": 180.8,
    "answer": "Financial Appraisal (tests margins & cash survival)",
    "answerTone": "teal",
    "hold": {
      "start": 175.54,
      "end": 180.54,
      "dur": 5.0
    }
  },
  {
    "t0": 190.6,
    "kind": "cards",
    "heading": "Test 1 · Gross DSCR vs Net DSCR",
    "cards": [
      {
        "t": 190.6,
        "label": "Gross DSCR (Standard)",
        "big": "(PAT+Dep+Int) ÷ (Int+Prin)",
        "bigSize": 34,
        "sub": "Interest in top & bottom",
        "tone": "gold",
        "cues": [
          {
            "t": 206.14,
            "text": "Yearly cash coverage ratio"
          },
          {
            "t": 223.9,
            "text": "Add back dep & loan interest"
          }
        ]
      },
      {
        "t": 239.26,
        "label": "Net DSCR (Narrower)",
        "big": "(PAT + Dep) ÷ Principal",
        "bigSize": 36,
        "sub": "Excludes interest both sides",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 195.0,
      "text": "Loan ₹100 L · 4 equal ₹25 L instalments · 12% reducing",
      "text2": "Default exam formula = Gross DSCR",
      "text2At": 245.0,
      "tone": "gold"
    }
  },
  {
    "t0": 252.3,
    "kind": "calcSum",
    "heading": "Sarang Pumps · Year 1 & Year 2 DSCR",
    "given": {
      "t": 252.3,
      "text": "Yr 1: 15 + 20 + 12 = ₹47 L",
      "text2": "Yr 2: Line shift dips PAT to ₹2 L",
      "text2At": 278.8
    },
    "steps": [
      {
        "t": 267.66,
        "text": "Yr 1: 47 ÷ (12 + 25) = 47 ÷ 37 = 1.27",
        "tone": "gold"
      },
      {
        "t": 290.16,
        "text": "Yr 2: 31 ÷ (9 + 25) = 31 ÷ 34 = 0.91",
        "tone": "coral"
      },
      {
        "t": 304.16,
        "text": "Yr 3: 1.81 · Yr 4: 2.18",
        "tone": "teal"
      }
    ],
    "calc": {
      "t": 256.0,
      "presses": [
        {
          "t": 258.0,
          "k": "1"
        },
        {
          "t": 258.4,
          "k": "5"
        },
        {
          "t": 259.0,
          "k": "+"
        },
        {
          "t": 259.5,
          "k": "2"
        },
        {
          "t": 259.9,
          "k": "0"
        },
        {
          "t": 260.4,
          "k": "+"
        },
        {
          "t": 260.9,
          "k": "1"
        },
        {
          "t": 261.3,
          "k": "2"
        },
        {
          "t": 262.0,
          "k": "="
        },
        {
          "t": 272.0,
          "k": "/"
        },
        {
          "t": 272.5,
          "k": "3"
        },
        {
          "t": 273.0,
          "k": "7"
        },
        {
          "t": 273.8,
          "k": "="
        }
      ]
    },
    "foot": {
      "t": 298.0,
      "text": "Year 2 DSCR = 0.91 (< 1.0 → Cash shortfall!)",
      "tone": "coral"
    }
  },
  {
    "t0": 321.86,
    "kind": "trap",
    "heading": "DSCR Exam Trap · Average vs Worst Year",
    "myth": {
      "t": 321.86,
      "label": "Average DSCR = 195 ÷ 130 = 1.50",
      "body": "Average looks comfortable — sanction as is?",
      "strikeAt": 344.4
    },
    "truth": {
      "t": 344.4,
      "label": "Check Every Single Year",
      "body": "Yr 2 DSCR 0.91 causes default! Restructure Yr 2 principal",
      "body2": "Lower Yr 2 principal · Raise Yr 3–4 instalments",
      "body2At": 356.6
    },
    "foot": {
      "t": 324.0,
      "text": "Never average yearly ratios: sum all cash ÷ sum all dues",
      "text2": "Every single year must stay above 1.0",
      "text2At": 352.0,
      "tone": "teal"
    }
  },
  {
    "t0": 369.22,
    "kind": "question",
    "heading": "Quick Check · Gross vs Net DSCR",
    "question": "Which includes term-loan interest in top & bottom?",
    "options": [
      {
        "t": 371.5,
        "text": "Gross DSCR",
        "correct": true
      },
      {
        "t": 373.5,
        "text": "Net DSCR",
        "correct": false
      }
    ],
    "revealAt": 382.96,
    "answer": "Gross DSCR (standard exam default)",
    "answerTone": "teal",
    "hold": {
      "start": 377.67,
      "end": 382.67,
      "dur": 5.0
    }
  },
  {
    "t0": 393.88,
    "kind": "calcSum",
    "heading": "Practice · Calculate Gross DSCR",
    "given": {
      "t": 393.88,
      "text": "PAT ₹24 L · Dep ₹12 L · Int ₹9 L · Prin ₹21 L"
    },
    "prompt": {
      "t": 404.02,
      "text": "Calculate Gross DSCR",
      "until": 429.92
    },
    "steps": [
      {
        "t": 429.92,
        "text": "Cash Available = 24 + 12 + 9 = ₹45 L",
        "tone": "gold"
      },
      {
        "t": 435.5,
        "text": "Debt Service = 9 + 21 = ₹30 L",
        "tone": "neutral"
      },
      {
        "t": 440.86,
        "text": "Gross DSCR = 45 ÷ 30 = 1.50",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 409.92,
      "end": 429.92,
      "dur": 20.0
    }
  },
  {
    "t0": 449.14,
    "kind": "calcSum",
    "heading": "DSCR Cousin · Vanquish Ratio",
    "given": {
      "t": 449.14,
      "text": "Vanquish Ratio = Term Loan ÷ EBITDA",
      "text2": "Loan ₹120 L · PAT 14 · Tax 6 · Int 9 · Dep 11",
      "text2At": 461.86
    },
    "prompt": {
      "t": 470.5,
      "text": "Find EBITDA, then Vanquish Ratio",
      "until": 490.14
    },
    "steps": [
      {
        "t": 490.14,
        "text": "EBITDA = 14 + 6 + 9 + 11 = ₹40 L",
        "tone": "gold"
      },
      {
        "t": 494.5,
        "text": "Vanquish Ratio = 120 ÷ 40 = 3.0 yrs",
        "tone": "teal"
      },
      {
        "t": 503.0,
        "text": "EBIT (before Dep) = ₹29 L · Lower is better",
        "tone": "neutral"
      }
    ],
    "hold": {
      "start": 474.89,
      "end": 489.89,
      "dur": 15.0
    }
  }
];
