window.ABM_C16_CHAPTERS = window.ABM_C16_CHAPTERS || {};
window.ABM_C16_CHAPTERS[2] = [
  {
    "t0": 509.12,
    "kind": "calcSum",
    "heading": "Test 2 · Payback Period (Sarang Pumps)",
    "given": {
      "t": 509.12,
      "text": "Outlay ₹125 L · Inflows: 47, 31, 56, 61"
    },
    "steps": [
      {
        "t": 532.64,
        "text": "After Yr 2: 47 + 31 = ₹78 L recovered",
        "tone": "neutral"
      },
      {
        "t": 544.76,
        "text": "Remaining = 125 − 78 = ₹47 L (Yr 3 = 56)",
        "tone": "gold"
      },
      {
        "t": 555.42,
        "text": "Payback = 2 + (47 ÷ 56) = 2.84 years",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 563.96,
      "text": "Check: 78 + (0.84 × 56) = ₹125 L",
      "tone": "gold"
    }
  },
  {
    "t0": 574.74,
    "kind": "question",
    "heading": "Payback Blind Spots · Quick Check",
    "question": "Two blind spots: ignores time value & post-payback cash",
    "question2": "Huge Year-5 bonus after Yr-3 payback: credited?",
    "question2At": 587.54,
    "revealAt": 603.46,
    "answer": "No — ignores post-payback cash & time value",
    "answerTone": "coral",
    "hold": {
      "start": 598.15,
      "end": 603.15,
      "dur": 5.0
    }
  },
  {
    "t0": 612.32,
    "kind": "calcSum",
    "heading": "Practice · Simple Payback Period",
    "given": {
      "t": 612.32,
      "text": "Outlay ₹80 L · Inflows: Yr1 30, Yr2 30, Yr3 40"
    },
    "prompt": {
      "t": 622.62,
      "text": "Find Payback Period in years",
      "until": 635.04
    },
    "steps": [
      {
        "t": 635.04,
        "text": "Yr 1 + Yr 2 = 30 + 30 = ₹60 L",
        "tone": "neutral"
      },
      {
        "t": 640.5,
        "text": "Remaining = 80 − 60 = ₹20 L (Yr 3 = 40)",
        "tone": "gold"
      },
      {
        "t": 644.67,
        "text": "Payback = 2 + (20 ÷ 40) = 2.50 years",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 624.71,
      "end": 634.71,
      "dur": 10.0
    }
  },
  {
    "t0": 657.56,
    "kind": "calcSum",
    "heading": "Test 3 · Net Present Value (NPV @ 10%)",
    "given": {
      "t": 657.56,
      "text": "Discount every cash flow @ 10% cost of capital",
      "text2": "Calc: divide by 1.10 each yr",
      "text2At": 677.8
    },
    "steps": [
      {
        "t": 681.5,
        "text": "DF: 0.9091 · 0.8264 · 0.7513 · 0.6830",
        "tone": "neutral"
      },
      {
        "t": 703.2,
        "text": "Total PV = ₹152.08 L (4 yrs)",
        "tone": "gold"
      },
      {
        "t": 730.2,
        "text": "NPV = 152.08 − 125 = +₹27.08 L",
        "tone": "teal"
      }
    ],
    "calc": {
      "t": 677.8,
      "presses": [
        {
          "t": 679.5,
          "k": "1"
        },
        {
          "t": 680.2,
          "k": "/"
        },
        {
          "t": 680.8,
          "k": "1"
        },
        {
          "t": 681.2,
          "k": "."
        },
        {
          "t": 681.6,
          "k": "1"
        },
        {
          "t": 682.4,
          "k": "="
        },
        {
          "t": 687.0,
          "k": "/"
        },
        {
          "t": 687.5,
          "k": "1"
        },
        {
          "t": 687.9,
          "k": "."
        },
        {
          "t": 688.3,
          "k": "1"
        },
        {
          "t": 689.0,
          "k": "="
        }
      ]
    },
    "foot": {
      "t": 735.0,
      "text": "Positive NPV (+₹27.08 L) → Passes NPV test",
      "tone": "teal"
    }
  },
  {
    "t0": 742.86,
    "kind": "calcSum",
    "heading": "NPV Shortcut · Equal Annual Cash Flows",
    "given": {
      "t": 742.86,
      "text": "Annuity: ₹1 L/yr for 3 yrs @ 10%",
      "text2": "Factors: 0.9091 + 0.8264 + 0.7513",
      "text2At": 755.0
    },
    "prompt": {
      "t": 762.5,
      "text": "What is ₹1 L/yr for 3 yrs worth today?",
      "until": 789.48
    },
    "steps": [
      {
        "t": 789.48,
        "text": "PVAF = 0.9091 + 0.8264 + 0.7513 = 2.487",
        "tone": "gold"
      },
      {
        "t": 793.5,
        "text": "Present Value ≈ ₹2.49 L (₹2,48,700)",
        "tone": "teal"
      },
      {
        "t": 796.0,
        "text": "Annuity due (first today): multiply × 1.10",
        "tone": "neutral"
      }
    ],
    "hold": {
      "start": 767.221,
      "end": 789.221,
      "dur": 22.0
    }
  },
  {
    "t0": 801.04,
    "kind": "calcSum",
    "heading": "Test 4 · Internal Rate of Return (IRR)",
    "given": {
      "t": 801.04,
      "text": "IRR = Discount rate where NPV = 0"
    },
    "steps": [
      {
        "t": 815.0,
        "text": "At 10%: NPV = +₹27.08 L · At 20%: −₹2.47 L",
        "tone": "neutral"
      },
      {
        "t": 837.16,
        "text": "Swing = 27.08 + 2.47 = 29.55 (gap 10%)",
        "tone": "gold"
      },
      {
        "t": 853.76,
        "text": "IRR = 10 + (27.08 ÷ 29.55) × 10 = 19.16%",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 861.0,
      "text": "19.16% beats 10% hurdle — yet Yr 2 DSCR failed!",
      "tone": "coral"
    }
  },
  {
    "t0": 867.9,
    "kind": "question",
    "heading": "Quick Check · NPV & IRR Direction",
    "question": "If NPV at 12% is negative, IRR is:",
    "options": [
      {
        "t": 871.5,
        "text": "Higher than 12%",
        "correct": false
      },
      {
        "t": 873.5,
        "text": "Lower than 12%",
        "correct": true
      }
    ],
    "revealAt": 881.71,
    "answer": "Lower than 12% (lower rate lifts NPV to zero)",
    "answerTone": "teal",
    "hold": {
      "start": 876.531,
      "end": 881.531,
      "dur": 5.0
    }
  },
  {
    "t0": 890.64,
    "kind": "calcSum",
    "heading": "Practice · 2-Year NPV & IRR",
    "given": {
      "t": 890.64,
      "text": "Outlay ₹100 L · Yr1 ₹66 L · Yr2 ₹60.5 L"
    },
    "prompt": {
      "t": 903.9,
      "text": "Find NPV @ 10%, NPV @ 20%, and IRR",
      "until": 952.15
    },
    "steps": [
      {
        "t": 952.15,
        "text": "At 10%: 60 + 50 − 100 = +₹10.00 L",
        "tone": "gold"
      },
      {
        "t": 968.74,
        "text": "At 20%: 55 + 42.01 − 100 = −₹2.99 L",
        "tone": "coral"
      },
      {
        "t": 984.76,
        "text": "IRR = 10 + (10 ÷ 12.99) × 10 = 17.70%",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 911.921,
      "end": 951.921,
      "dur": 40.0
    }
  },
  {
    "t0": 996.02,
    "kind": "calcSum",
    "heading": "Exam Extension · NPV of a Bond",
    "given": {
      "t": 996.02,
      "text": "₹1,000 bond · 8% half-yearly (₹40 × 4) · 10% yield",
      "text2": "Price ₹950 · 5% PVAF(4)=3.546 · PVF(4)=0.8227",
      "text2At": 1025.26
    },
    "prompt": {
      "t": 1031.5,
      "text": "Find Bond Present Value & NPV",
      "until": 1066.48
    },
    "steps": [
      {
        "t": 1066.48,
        "text": "PV Coupons = 40 × 3.546 = ₹141.84",
        "tone": "neutral"
      },
      {
        "t": 1072.0,
        "text": "PV Face = 1,000 × 0.8227 = ₹822.70",
        "tone": "gold"
      },
      {
        "t": 1078.0,
        "text": "Total ₹964.54 − ₹950 = +₹14.54 NPV",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1036.171,
      "end": 1066.171,
      "dur": 30.0
    }
  }
];
