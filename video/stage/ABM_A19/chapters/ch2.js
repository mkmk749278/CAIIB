window.ABM_A19_CHAPTERS = window.ABM_A19_CHAPTERS || {};
window.ABM_A19_CHAPTERS[2] = [
  {
    "t0": 555.78,
    "kind": "cards",
    "heading": "Why You Cannot Flip Y on X",
    "cards": [
      {
        "t": 555.78,
        "label": "",
        "tone": "gold",
        "big": "Reverse Goal",
        "sub": "Predict X from target Y"
      },
      {
        "t": 568,
        "label": "",
        "tone": "coral",
        "big": "Common Trap",
        "sub": "Do NOT algebraically invert Y on X",
        "sub2": "Ŷ = 4.80 + 2.20X stays one-way",
        "sub2At": 574.5
      },
      {
        "t": 581,
        "label": "",
        "tone": "teal",
        "big": "Reason",
        "sub": "Y on X shrinks vertical errors",
        "sub2": "X on Y shrinks horizontal errors",
        "sub2At": 589.5
      }
    ]
  },
  {
    "t0": 599.28,
    "kind": "cards",
    "heading": "Regression Line of X on Y",
    "cards": [
      {
        "t": 599.28,
        "label": "",
        "tone": "gold",
        "big": "Equation",
        "sub": "X̂ = c + bₓᵧ · Y",
        "sub2": "Slope bₓᵧ: ΔX per +1 unit of Y",
        "sub2At": 605.64
      },
      {
        "t": 612,
        "label": "",
        "tone": "teal",
        "big": "Golden Rule",
        "sub": "Predict X → Y sits at bottom",
        "sub2": "Σxy / Σy²  or  Cov / σᵧ²",
        "sub2At": 618
      },
      {
        "t": 624.66,
        "label": "",
        "tone": "coral",
        "big": "Intercept",
        "sub": "c = X̄ − bₓᵧ · Ȳ"
      }
    ]
  },
  {
    "t0": 634.58,
    "kind": "cards",
    "heading": "Worked Example · X on Y",
    "cards": [
      {
        "t": 634.58,
        "label": "",
        "tone": "teal",
        "big": "Inputs",
        "sub": "Σxy = 88 · Σy² = 198",
        "sub2": "X̄ = 6 · Ȳ = 18",
        "sub2At": 646
      },
      {
        "t": 653.04,
        "label": "",
        "tone": "gold",
        "big": "Slope bₓᵧ",
        "sub": "88 / 198 = 0.4444"
      },
      {
        "t": 661.2,
        "label": "",
        "tone": "coral",
        "big": "Intercept & Line",
        "sub": "6 − 0.4444(18) = −2",
        "sub2": "X̂ = −2 + 0.4444Y",
        "sub2At": 672.25
      }
    ]
  },
  {
    "t0": 679.1,
    "kind": "cards",
    "heading": "Worked Example · X on Y",
    "cards": [
      {
        "t": 679.1,
        "label": "Intercept & Line",
        "body": "X̂ = −2 + 0.4444Y",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 685.95,
    "kind": "cards",
    "heading": "Geometry of Two Lines",
    "cards": [
      {
        "t": 685.95,
        "label": "",
        "tone": "gold",
        "big": "Crossing Point",
        "sub": "Always meet at (X̄, Ȳ)",
        "sub2": "Solve both lines → get means",
        "sub2At": 699.51
      },
      {
        "t": 713.07,
        "label": "",
        "tone": "teal",
        "big": "Angle Between Lines",
        "sub": "r = 0 → 90° (perpendicular)",
        "sub2": "r = ±1 → merge into 1 line",
        "sub2At": 722
      }
    ]
  },
  {
    "t0": 731.51,
    "kind": "cards",
    "heading": "Staffing Puzzle · X on Y",
    "cards": [
      {
        "t": 731.51,
        "label": "",
        "tone": "gold",
        "big": "Goal",
        "sub": "Estimate hours X for 35 files"
      },
      {
        "t": 743.8,
        "label": "",
        "tone": "teal",
        "big": "Inputs",
        "sub": "X̄ = 12 · Ȳ = 30",
        "sub2": "Cov = 20 · σᵧ = 5",
        "sub2At": 750
      }
    ]
  },
  {
    "t0": 755.93,
    "kind": "question",
    "heading": "Your Turn · X on Y",
    "question": "X̄ = 12 · Ȳ = 30 · Cov = 20 · σᵧ = 5",
    "question2At": 763.67,
    "question2": "Find X on Y & hours for Y = 35",
    "question3At": 771.41,
    "question3": "Pause to calculate",
    "tone": "gold",
    "hold": {
      "start": 764.2,
      "dur": 30.17,
      "end": 794.37
    }
  },
  {
    "t0": 779.38,
    "kind": "question",
    "heading": "Your Turn · X on Y",
    "question": "X̄ = 12 · Ȳ = 30 · Cov = 20 · σᵧ = 5",
    "question2": "Find X on Y & hours for Y = 35",
    "question3At": 786.22,
    "question3": "σᵧ² = 25 · bₓᵧ = 20 / 25",
    "answer": "bₓᵧ = 0.80 · c = −12",
    "tone": "gold",
    "aCues": [
      {
        "t": 804.57,
        "text": "X̂ = −12 + 0.80(35) = 16 hrs"
      }
    ],
    "revealAt": 794.57,
    "hold": {
      "start": 764.2,
      "dur": 30.17,
      "end": 794.37
    }
  },
  {
    "t0": 811.29,
    "kind": "cards",
    "heading": "Your Turn · X on Y · Check",
    "cards": [
      {
        "t": 811.29,
        "label": "",
        "tone": "gold",
        "big": "Verified Answer",
        "sub": "bₓᵧ = 0.80 · c = −12",
        "sub2": "X̂ = −12 + 0.80(35) = 16 hrs",
        "sub2At": 812.29
      }
    ]
  },
  {
    "t0": 818,
    "kind": "cards",
    "heading": "Staffing Result & r Link",
    "cards": [
      {
        "t": 818,
        "label": "",
        "tone": "teal",
        "big": "Roster Answer",
        "sub": "X̂ = −12 + 0.80(35) = 16 hrs",
        "sub2": "0.80 × 35 = 28 · 28 − 12 = 16",
        "sub2At": 828.34
      },
      {
        "t": 838.67,
        "label": "",
        "tone": "gold",
        "big": "Slope Product",
        "sub": "bᵧₓ × bₓᵧ = r²",
        "sub2": "r = ±√(bᵧₓ × bₓᵧ)",
        "sub2At": 848.67
      }
    ]
  },
  {
    "t0": 859.38,
    "kind": "cards",
    "heading": "Staffing Result & r Link",
    "cards": [
      {
        "t": 859.38,
        "label": "Slope Product",
        "body": "r = ±√(bᵧₓ × bₓᵧ)",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 870.09,
    "kind": "cards",
    "heading": "Three Slope-Product Checks",
    "cards": [
      {
        "t": 870.09,
        "label": "",
        "tone": "teal",
        "big": "Cross-Check",
        "sub": "√(2.20 × 0.4444) = +0.9888",
        "sub2": "Matches r from last class",
        "sub2At": 880.63
      },
      {
        "t": 891.17,
        "label": "",
        "tone": "gold",
        "big": "Rule 1 & 2",
        "sub": "Same sign · Product ≤ 1",
        "sub2": "One > 1 → other must be < 1",
        "sub2At": 904.2
      },
      {
        "t": 917.23,
        "label": "",
        "tone": "coral",
        "big": "Rule 3 · Unlabeled",
        "sub": "If product > 1 → swap lines",
        "sub2": "That pairing is impossible",
        "sub2At": 924.79
      }
    ]
  },
  {
    "t0": 932.35,
    "kind": "cards",
    "heading": "Worked Check · Negative Slopes",
    "cards": [
      {
        "t": 932.35,
        "label": "",
        "tone": "coral",
        "big": "Queue vs Satisfaction",
        "sub": "bᵧₓ = −1.60 · bₓᵧ = −0.40",
        "sub2": "Both slopes are negative",
        "sub2At": 941.19
      },
      {
        "t": 950.03,
        "label": "",
        "tone": "gold",
        "big": "Compute r",
        "sub": "√(1.60 × 0.40) = √0.64 = 0.80",
        "sub2": "Attach minus → r = −0.80",
        "sub2At": 959
      }
    ]
  },
  {
    "t0": 965.48,
    "kind": "cards",
    "heading": "Worked Check · Negative Slopes",
    "cards": [
      {
        "t": 965.48,
        "label": "Compute r",
        "body": "Attach minus → r = −0.80",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 971.95,
    "kind": "question",
    "heading": "Quick Check · Recovery r",
    "question": "bᵧₓ = −1.25 · bₓᵧ = −0.20",
    "question2At": 982,
    "question2": "What is correlation r?",
    "question3At": 991.5,
    "question3": "Multiply, square root, keep sign",
    "answer": "r = −0.50",
    "tone": "coral",
    "aCues": [
      {
        "t": 1003,
        "text": "√(0.25) = 0.50 · negative sign"
      }
    ],
    "revealAt": 997.19,
    "hold": {
      "start": 986.8,
      "dur": 10.2,
      "end": 997
    }
  },
  {
    "t0": 1014.73,
    "kind": "cards",
    "heading": "Standard Error of Estimate (SEE)",
    "cards": [
      {
        "t": 1014.73,
        "label": "",
        "tone": "teal",
        "big": "Meaning",
        "sub": "Typical miss around the line",
        "sub2": "Smaller SEE = tighter fit",
        "sub2At": 1028.51
      },
      {
        "t": 1042.29,
        "label": "",
        "tone": "gold",
        "big": "Formula",
        "sub": "SEE = √[ SSE / (n − 2) ]",
        "sub2": "Lose 2 df (intercept + slope)",
        "sub2At": 1054.37
      },
      {
        "t": 1066.45,
        "label": "",
        "tone": "coral",
        "big": "Fast SSE",
        "sub": "SSE = Σy² − bᵧₓ · Σxy",
        "sub2": "All movement − part explained",
        "sub2At": 1073.7
      }
    ]
  },
  {
    "t0": 1080.95,
    "kind": "cards",
    "heading": "Worked SEE (n = 5)",
    "cards": [
      {
        "t": 1080.95,
        "label": "",
        "tone": "teal",
        "big": "SSE",
        "sub": "198 − 2.20(88) = 4.40",
        "sub2": "2.20 × 88 = 193.60",
        "sub2At": 1093.9
      },
      {
        "t": 1106.85,
        "label": "",
        "tone": "coral",
        "big": "Divide by n − 2",
        "sub": "4.40 / 3 = 1.4667",
        "sub2": "Not by n = 5",
        "sub2At": 1113.32
      },
      {
        "t": 1119.79,
        "label": "",
        "tone": "gold",
        "big": "Square Root",
        "sub": "SEE = √1.4667 = ₹1.21 cr",
        "sub2": "Forecast ₹31.20 cr ± ₹1.21 cr",
        "sub2At": 1128.6
      }
    ]
  },
  {
    "t0": 1137.33,
    "kind": "cards",
    "heading": "95% Prediction Band",
    "cards": [
      {
        "t": 1137.33,
        "label": "Large Sample Rule",
        "body": "Forecast ± 1.96 × SEE",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 1148.29,
    "kind": "question",
    "heading": "Quick Check · 95% Band",
    "question": "Forecast = ₹50 cr · SEE = ₹3 cr",
    "question2At": 1154.09,
    "question2": "Find the 95% prediction band",
    "question3At": 1159.9,
    "question3": "Pause to calculate",
    "tone": "teal",
    "hold": {
      "start": 1156.7,
      "dur": 18.15,
      "end": 1174.85
    }
  },
  {
    "t0": 1165.88,
    "kind": "question",
    "heading": "Quick Check · 95% Band",
    "question": "Forecast = ₹50 cr · SEE = ₹3 cr",
    "question2": "Find the 95% prediction band",
    "question3At": 1170.01,
    "question3": "1.96 × 3 = 5.88 on each side",
    "answer": "₹44.12 cr to ₹55.88 cr",
    "tone": "teal",
    "aCues": [
      {
        "t": 1180,
        "text": "50 ± 5.88"
      }
    ],
    "revealAt": 1175.05,
    "hold": {
      "start": 1156.7,
      "dur": 18.15,
      "end": 1174.85
    }
  },
  {
    "t0": 1184.67,
    "kind": "question",
    "heading": "Quick Check · SEE",
    "question": "n = 6 branches · SSE = 16",
    "question2At": 1193,
    "question2": "Calculate SEE",
    "question3At": 1202,
    "question3": "Divide by n − 2 = 4, then √",
    "answer": "SEE = √(16 / 4) = 2.00",
    "tone": "coral",
    "aCues": [
      {
        "t": 1217.5,
        "text": "Never divide by n or n − 1"
      }
    ],
    "revealAt": 1207.97,
    "hold": {
      "start": 1197.5,
      "dur": 10.3,
      "end": 1207.8
    }
  },
  {
    "t0": 1228.75,
    "kind": "cards",
    "heading": "Danger · Extrapolation",
    "cards": [
      {
        "t": 1228.75,
        "label": "",
        "tone": "teal",
        "big": "Observed Range",
        "sub": "X = ₹2L to ₹10L",
        "sub2": "₹12L: near edge (cautious)",
        "sub2At": 1241.2
      },
      {
        "t": 1253.65,
        "label": "",
        "tone": "coral",
        "big": "Far Outside (₹50L)",
        "sub": "Risky extrapolation",
        "sub2": "Market saturates · line breaks",
        "sub2At": 1261
      }
    ]
  },
  {
    "t0": 1268.13,
    "kind": "cards",
    "heading": "Raw-Totals Slope Formula",
    "cards": [
      {
        "t": 1268.13,
        "label": "",
        "tone": "gold",
        "big": "When Only Totals Given",
        "sub": "b = [nΣXY − ΣX·ΣY] / [nΣX² − (ΣX)²]",
        "sub2": "Same formula with plain sums",
        "sub2At": 1278.16
      }
    ]
  },
  {
    "t0": 1288.19,
    "kind": "question",
    "heading": "Your Turn · Raw Totals",
    "question": "n = 5 · ΣX = 15 · ΣY = 40 · ΣXY = 140 · ΣX² = 55",
    "question2At": 1297.58,
    "question2": "Find slope b (and intercept a)",
    "question3At": 1306.97,
    "question3": "Pause to calculate",
    "tone": "gold",
    "hold": {
      "start": 1301.4,
      "dur": 30.29,
      "end": 1331.69
    }
  },
  {
    "t0": 1316.64,
    "kind": "question",
    "heading": "Your Turn · Raw Totals",
    "question": "n = 5 · ΣX = 15 · ΣY = 40 · ΣXY = 140 · ΣX² = 55",
    "question2": "Find slope b (and intercept a)",
    "question3At": 1323.5,
    "question3": "Top: 5(140) − 15(40) = 100",
    "answer": "b = 100 / 50 = 2",
    "tone": "gold",
    "aCues": [
      {
        "t": 1341.89,
        "text": "a = 8 − 2(3) = 2"
      }
    ],
    "revealAt": 1331.89,
    "hold": {
      "start": 1301.4,
      "dur": 30.29,
      "end": 1331.69
    }
  },
  {
    "t0": 1352.88,
    "kind": "cards",
    "heading": "Your Turn · Raw Totals · Check",
    "cards": [
      {
        "t": 1352.88,
        "label": "",
        "tone": "gold",
        "big": "Verified Answer",
        "sub": "b = 100 / 50 = 2",
        "sub2": "a = 8 − 2(3) = 2",
        "sub2At": 1353.88
      }
    ]
  }
];
