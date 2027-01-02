window.ABM_C16_CHAPTERS = window.ABM_C16_CHAPTERS || {};
window.ABM_C16_CHAPTERS[2] = [
  {
    "t0": 509.12,
    "kind": "calcSum",
    "heading": "Test 2 · Payback Period (Sarang Pumps)",
    "given": {
      "t": 509.12,
      "text": "Mohite's question: Payback Period",
      "text2": "Years to earn back ₹125 L outlay?",
      "text2At": 512.0,
      "text3": "Inflows: Yr1 47 · Yr2 31 · Yr3 56 · Yr4 61",
      "text3At": 521.5
    },
    "steps": [
      {
        "t": 532.64,
        "text": "Yr 1 + Yr 2 = 47 + 31 = ₹78 L",
        "tone": "neutral"
      },
      {
        "t": 544.76,
        "text": "Need 125 − 78 = ₹47 L (Yr 3 = 56)",
        "tone": "gold"
      },
      {
        "t": 555.42,
        "text": "Payback = 2 + (47 ÷ 56) = 2.84 yrs",
        "tone": "teal"
      },
      {
        "t": 564.5,
        "text": "Check: 78 + (0.84 × 56) = ₹125 L",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 574.74,
    "kind": "question",
    "heading": "Payback Blind Spots · Quick Check",
    "question": "Ignores time value & post-payback cash",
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
      "text": "Outlay ₹80 L · Yr1 30, Yr2 30, Yr3 40"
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
        "text": "Need 80 − 60 = ₹20 L (Yr 3 = 40)",
        "tone": "gold"
      },
      {
        "t": 644.67,
        "text": "Payback = 2 + (20 ÷ 40) = 2.50 yrs",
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
    "heading": "Test 3 · NPV Discount Factors (10%)",
    "given": {
      "t": 657.56,
      "text": "Discount future ₹ at 10% CoC",
      "text2": "No power key? Divide by 1.10",
      "text2At": 671.0
    },
    "steps": [
      {
        "t": 681.5,
        "text": "Yr 1: 1 ÷ 1.10 = 0.9091",
        "tone": "gold"
      },
      {
        "t": 688.5,
        "text": "Yr 2: ÷ 1.10 = 0.8264",
        "tone": "neutral"
      },
      {
        "t": 693.5,
        "text": "Yr 3: ÷ 1.10 = 0.7513",
        "tone": "gold"
      },
      {
        "t": 698.5,
        "text": "Yr 4: ÷ 1.10 = 0.6830",
        "tone": "teal"
      }
    ],
    "calc": {
      "t": 677.8,
      "presses": [
        {
          "t": 679.2,
          "k": "1"
        },
        {
          "t": 679.8,
          "k": "/"
        },
        {
          "t": 680.3,
          "k": "1"
        },
        {
          "t": 680.7,
          "k": "."
        },
        {
          "t": 681.1,
          "k": "1"
        },
        {
          "t": 686.5,
          "k": "/"
        },
        {
          "t": 687.1,
          "k": "1"
        },
        {
          "t": 687.5,
          "k": "."
        },
        {
          "t": 687.9,
          "k": "1"
        },
        {
          "t": 693.0,
          "k": "/"
        },
        {
          "t": 693.6,
          "k": "1"
        },
        {
          "t": 694.0,
          "k": "."
        },
        {
          "t": 694.4,
          "k": "1"
        },
        {
          "t": 698.0,
          "k": "/"
        },
        {
          "t": 698.6,
          "k": "1"
        },
        {
          "t": 699.0,
          "k": "."
        },
        {
          "t": 699.4,
          "k": "1"
        },
        {
          "t": 700.2,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 703.2,
    "kind": "calcSum",
    "heading": "Test 3 · Sarang Pumps NPV @ 10%",
    "given": {
      "t": 703.2,
      "text": "Inflows: 47 · 31 · 56 · 61 L",
      "text2": "Multiply each inflow × its factor",
      "text2At": 708.5
    },
    "steps": [
      {
        "t": 712.5,
        "text": "Yr 1: 42.73 L · Yr 2: 25.62 L",
        "tone": "neutral"
      },
      {
        "t": 718.5,
        "text": "Yr 3: 42.07 L · Yr 4: 41.66 L",
        "tone": "gold"
      },
      {
        "t": 725.5,
        "text": "Total PV = ₹152.08 L",
        "tone": "gold"
      },
      {
        "t": 731.0,
        "text": "NPV = 152.08 − 125 = +₹27.08 L",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 742.86,
    "kind": "calcSum",
    "heading": "NPV Shortcut · Equal Annual Cash Flows",
    "given": {
      "t": 742.86,
      "text": "Annuity: same amount every year",
      "text2": "Add the 3 yearly factors first",
      "text2At": 753.3,
      "text3": "10% PVFs: 0.9091 + 0.8264 + 0.7513",
      "text3At": 755.8
    },
    "prompt": {
      "t": 763.6,
      "text": "₹1 L/yr for 3 yrs: worth today?",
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
        "text": "Annuity due (today): multiply × 1.10",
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
      "text": "IRR = Discount rate where NPV = 0",
      "text2": "Try higher rate (20%) till NPV < 0",
      "text2At": 810.0
    },
    "steps": [
      {
        "t": 817.0,
        "text": "At 20%: Total PV = ₹122.53 L",
        "text2": "At 20%: NPV = −₹2.47 L (10–20%)",
        "text2At": 826.5,
        "tone": "coral"
      },
      {
        "t": 837.5,
        "text": "Swing = 27.08 + 2.47 = 29.55",
        "text2": "(27.08 ÷ 29.55) × 10 = +9.16%",
        "text2At": 847.0,
        "tone": "gold"
      },
      {
        "t": 854.0,
        "text": "IRR = 10 + 9.16 = 19.16%",
        "tone": "teal"
      },
      {
        "t": 861.5,
        "text": "19.16% > 10%, yet Yr 2 failed!",
        "tone": "coral"
      }
    ]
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
    "answer": "Lower than 12% (lower rate lifts NPV)",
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
      "text": "2-year NPV & IRR practice",
      "text2": "Outlay ₹100 L · Yr1 ₹66 L · Yr2 ₹60.5 L",
      "text2At": 896.2
    },
    "prompt": {
      "t": 903.9,
      "text": "Find NPV @ 10%, NPV @ 20%, and IRR",
      "until": 952.15
    },
    "steps": [
      {
        "t": 952.15,
        "text": "At 10%: 66÷1.1 = 60 · 60.5÷1.1² = 50",
        "text2": "At 10%: 60 + 50 − 100 = +₹10 L",
        "text2At": 961.5,
        "tone": "gold"
      },
      {
        "t": 968.74,
        "text": "At 20%: 66÷1.2 = 55 · 60.5÷1.2² = 42.01",
        "text2": "At 20%: 55 + 42.01 − 100 = −₹2.99 L",
        "text2At": 977.5,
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
      "text": "One more discounting use:",
      "text2": "Bond NPV (asked in 2026 paper)",
      "text2At": 999.0,
      "text3": "Inflows: coupon interest + face value",
      "text3At": 1005.8,
      "text4": "₹1,000 bond · 8% half-yearly · 2 yrs",
      "text4At": 1010.3,
      "text5": "Target yield: 10% p.a.",
      "text5At": 1015.6,
      "text6": "Market price: ₹950 · ₹40 × 4 @ 5%",
      "text6At": 1017.2,
      "text7": "5% PVAF (4 yrs) = 3.546",
      "text7At": 1025.5,
      "cues": [
        {
          "t": 1029.3,
          "text": "Year-4 PVF = 0.8227"
        }
      ]
    },
    "prompt": {
      "t": 1020.2,
      "text": "4 half-years × ₹40 @ 5% discount",
      "text2": "Find Bond PV and NPV",
      "text2At": 1033.0,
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
        "text": "₹964.54 − ₹950 = +₹14.54 NPV",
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
