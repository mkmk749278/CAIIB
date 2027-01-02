window.ABM_A19_CHAPTERS = window.ABM_A19_CHAPTERS || {};
window.ABM_A19_CHAPTERS[2] = [
  {
    "t0": 555.78,
    "kind": "cards",
    "heading": "Why You Cannot Flip Y on X",
    "cards": [
      {
        "t": 555.78,
        "label": "Reverse Goal",
        "body": "Predict X from target Y",
        "tone": "gold"
      },
      {
        "t": 568,
        "label": "Common Trap",
        "body": "Do NOT algebraically invert Y on X",
        "tone": "coral",
        "body2At": 574.5,
        "body2": "Key exam step"
      },
      {
        "t": 581,
        "label": "Reason",
        "body": "Y on X shrinks vertical errors",
        "body2At": 589.5,
        "body2": "X on Y shrinks horizontal errors",
        "tone": "teal"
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
        "label": "Equation",
        "body": "X̂ = c + bₓᵧ · Y",
        "tone": "gold",
        "body2At": 605.64,
        "body2": "Key exam step"
      },
      {
        "t": 612,
        "label": "Golden Rule",
        "body": "Predict X → Y sits at bottom",
        "body2At": 618,
        "body2": "Σxy / Σy²  or  Cov / σᵧ²",
        "tone": "teal"
      },
      {
        "t": 624.66,
        "label": "Intercept",
        "body": "c = X̄ − bₓᵧ · Ȳ",
        "tone": "coral"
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
        "label": "Inputs",
        "body": "Σxy = 88 · Σy² = 198",
        "body2At": 646,
        "body2": "X̄ = 6 · Ȳ = 18",
        "tone": "teal"
      },
      {
        "t": 653.04,
        "label": "Slope bₓᵧ",
        "body": "88 / 198 = 0.4444",
        "tone": "gold"
      },
      {
        "t": 661.2,
        "label": "Intercept & Line",
        "body": "6 − 0.4444(18) = −2",
        "body2At": 672.25,
        "body2": "X̂ = −2 + 0.4444Y",
        "tone": "coral"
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
        "label": "Crossing Point",
        "body": "Always meet at (X̄, Ȳ)",
        "body2At": 699.51,
        "body2": "Solve both lines → get means",
        "tone": "gold"
      },
      {
        "t": 713.07,
        "label": "Angle Between Lines",
        "body": "r = 0 → 90° (perpendicular)",
        "body2At": 722,
        "body2": "r = ±1 → merge into 1 line",
        "tone": "teal"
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
        "label": "Goal",
        "body": "Estimate hours X for 35 files",
        "tone": "gold"
      },
      {
        "t": 743.8,
        "label": "Inputs",
        "body": "X̄ = 12 · Ȳ = 30",
        "body2At": 750,
        "body2": "Cov = 20 · σᵧ = 5",
        "tone": "teal"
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
        "label": "Verified Answer",
        "body": "bₓᵧ = 0.80 · c = −12",
        "body2At": 812.29,
        "body2": "X̂ = −12 + 0.80(35) = 16 hrs",
        "tone": "gold"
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
        "label": "Roster Answer",
        "body": "X̂ = −12 + 0.80(35) = 16 hrs",
        "tone": "teal",
        "body2At": 828.34,
        "body2": "Key exam step"
      },
      {
        "t": 838.67,
        "label": "Slope Product",
        "body": "bᵧₓ × bₓᵧ = r²",
        "body2At": 848.67,
        "body2": "r = ±√(bᵧₓ × bₓᵧ)",
        "tone": "gold"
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
        "label": "Cross-Check",
        "body": "√(2.20 × 0.4444) = +0.9888",
        "tone": "teal",
        "body2At": 880.63,
        "body2": "Key exam step"
      },
      {
        "t": 891.17,
        "label": "Rule 1 & 2",
        "body": "Same sign · Product ≤ 1",
        "body2At": 904.2,
        "body2": "One > 1 → other must be < 1",
        "tone": "gold"
      },
      {
        "t": 917.23,
        "label": "Rule 3 · Unlabeled",
        "body": "If product > 1 → swap lines",
        "tone": "coral",
        "body2At": 924.79,
        "body2": "Key exam step"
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
        "label": "Queue vs Satisfaction",
        "body": "bᵧₓ = −1.60 · bₓᵧ = −0.40",
        "tone": "coral",
        "body2At": 941.19,
        "body2": "Key exam step"
      },
      {
        "t": 950.03,
        "label": "Compute r",
        "body": "√(1.60 × 0.40) = √0.64 = 0.80",
        "body2At": 959,
        "body2": "Attach minus → r = −0.80",
        "tone": "gold"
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
        "label": "Meaning",
        "body": "Typical miss around the line",
        "body2At": 1028.51,
        "body2": "Smaller SEE = tighter fit",
        "tone": "teal"
      },
      {
        "t": 1042.29,
        "label": "Formula",
        "body": "SEE = √[ SSE / (n − 2) ]",
        "body2At": 1054.37,
        "body2": "Lose 2 df (intercept + slope)",
        "tone": "gold"
      },
      {
        "t": 1066.45,
        "label": "Fast SSE",
        "body": "SSE = Σy² − bᵧₓ · Σxy",
        "tone": "coral",
        "body2At": 1073.7,
        "body2": "Key exam step"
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
        "label": "SSE",
        "body": "198 − 2.20(88) = 4.40",
        "tone": "teal",
        "body2At": 1093.9,
        "body2": "Key exam step"
      },
      {
        "t": 1106.85,
        "label": "Divide by n − 2",
        "body": "4.40 / (5 − 2) = 1.4667",
        "tone": "coral",
        "body2At": 1113.32,
        "body2": "Key exam step"
      },
      {
        "t": 1119.79,
        "label": "Square Root",
        "body": "SEE = √1.4667 = ₹1.21 cr",
        "body2At": 1128.6,
        "body2": "Forecast ₹31.20 cr ± ₹1.21 cr",
        "tone": "gold"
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
        "label": "Observed Range",
        "body": "X = ₹2L to ₹10L",
        "body2At": 1241.2,
        "body2": "₹12L: near edge (cautious)",
        "tone": "teal"
      },
      {
        "t": 1253.65,
        "label": "Far Outside (₹50L)",
        "body": "Risky extrapolation",
        "body2At": 1261,
        "body2": "Market saturates · line breaks",
        "tone": "coral"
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
        "label": "When Only Totals Given",
        "body": "b = [nΣXY − ΣX·ΣY] / [nΣX² − (ΣX)²]",
        "tone": "gold",
        "body2At": 1278.16,
        "body2": "Key exam step"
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
        "label": "Verified Answer",
        "body": "b = 100 / 50 = 2",
        "body2At": 1353.88,
        "body2": "a = 8 − 2(3) = 2",
        "tone": "gold"
      }
    ]
  }
];
