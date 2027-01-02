window.ABM_A15_CHAPTERS = window.ABM_A15_CHAPTERS || {};
window.ABM_A15_CHAPTERS[3] = [
  {
    "t0": 884.08,
    "kind": "calcSum",
    "heading": "Worked Sum · Finite Desk SE",
    "given": {
      "t": 884.08,
      "text": "Corporate desk · step by step",
      "cues": [
        {
          "t": 894.48,
          "text": "N = 100 · σ = ₹15L"
        },
        {
          "t": 902.82,
          "text": "n = 25 without replacement"
        },
        {
          "t": 908.02,
          "text": "Find FPC and finite-pop SE"
        },
        {
          "t": 913.16,
          "text": "25 ÷ 100 = 25% > 5% & WOR"
        },
        {
          "t": 922.66,
          "text": "Both keys turn → apply FPC ✓"
        }
      ]
    },
    "steps": [
      {
        "t": 926.52,
        "text": "No brackets needed:",
        "text2": "100 − 25 = 75",
        "text2At": 933.26,
        "tone": "gold"
      },
      {
        "t": 937.06,
        "text": "75 ÷ 99 = 0.757576",
        "tone": "gold"
      },
      {
        "t": 947.54,
        "text": "Press [√] once",
        "text2": "FPC = 0.8704 (~0.87)",
        "text2At": 949.98,
        "tone": "teal"
      },
      {
        "t": 955.54,
        "text": "Rooted ratio is cleanly < 1",
        "text2": "Plain SE = 15 ÷ √25 = ₹3.00L",
        "text2At": 959.92,
        "tone": "gold"
      },
      {
        "t": 973.32,
        "text": "Finite SE = 3 × 0.8704 = 2.6112",
        "text2": "Rounds to ₹2.61 lakh",
        "text2At": 982,
        "tone": "teal"
      },
      {
        "t": 987.8,
        "text": "Pulled SE down: ₹3.00L → ₹2.61L",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 999.06,
    "kind": "calcSum",
    "heading": "Your Turn · Branch Audit FPC",
    "given": {
      "t": 999.06,
      "text": "Exam-style branch-audit sum:",
      "cues": [
        {
          "t": 1003.04,
          "text": "N = 2,200 · n = 200 without replacement"
        }
      ]
    },
    "prompt": {
      "t": 1012.02,
      "text": "Check n ÷ N, then compute FPC to 2 decimals",
      "until": 1047.06
    },
    "steps": [
      {
        "t": 1047.06,
        "text": "n ÷ N = 200 ÷ 2,200 = 9.09%",
        "text2": "> 5% & WOR → apply FPC ✓",
        "text2At": 1057.68,
        "tone": "gold"
      },
      {
        "t": 1063.26,
        "text": "2,200 − 200 = 2,000",
        "text2": "2,000 ÷ 2,199 = 0.9095",
        "text2At": 1070.92,
        "tone": "teal"
      },
      {
        "t": 1077.9,
        "text": "√0.9095 = 0.9537 → 0.95",
        "text2": "0.95 · zero brackets needed",
        "text2At": 1085.68,
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1021.44,
      "end": 1047.06,
      "dur": 25.6
    }
  },
  {
    "t0": 1092.42,
    "kind": "cards",
    "heading": "Five Rules Before the Caselet",
    "cards": [
      {
        "t": 1092.42,
        "label": "CLT Rules",
        "big": "Any · 30+",
        "sub": "Keep all 5 rules together",
        "tone": "gold",
        "cues": [
          {
            "t": 1100.36,
            "text": "Normal → any n · Skewed → n ≥ 30"
          },
          {
            "t": 1105,
            "text": "Plain SE = σ ÷ √n"
          }
        ]
      },
      {
        "t": 1108,
        "label": "FPC & z-Score",
        "big": "× FPC",
        "sub": "Both keys → × √[(N−n)/(N−1)]",
        "tone": "teal",
        "highlightAt": 1108,
        "cues": [
          {
            "t": 1113.5,
            "text": "Always divide by SE in z"
          }
        ]
      }
    ]
  },
  {
    "t0": 1118.54,
    "kind": "cards",
    "heading": "5-Mark Case Study · MSME Desk",
    "cards": [
      {
        "t": 1118.54,
        "label": "Population Facts",
        "big": "N = 400",
        "sub": "MSME working-capital review",
        "tone": "gold",
        "cues": [
          {
            "t": 1130.84,
            "text": "Write down these 4 facts"
          },
          {
            "t": 1133.24,
            "text": "Active MSME accounts N = 400"
          },
          {
            "t": 1142.3,
            "text": "Right-skewed · μ = ₹50L · σ = ₹20L"
          }
        ]
      },
      {
        "t": 1153.24,
        "label": "Sample Plan",
        "big": "n = 100",
        "sub": "Random, without replacement",
        "tone": "teal",
        "highlightAt": 1153.24,
        "cues": [
          {
            "t": 1161.74,
            "text": "5 short exam questions follow"
          }
        ]
      }
    ]
  },
  {
    "t0": 1166.06,
    "kind": "question",
    "heading": "Case Study · Q1 Sampling Fraction",
    "question": "N = 400 · n = 100 without replacement",
    "question2": "What is n ÷ N in %? Apply FPC?",
    "question2At": 1169.5,
    "revealAt": 1182.34,
    "answer": "100 ÷ 400 = 0.25 = 25%",
    "answerTone": "teal",
    "hold": {
      "start": 1174.74,
      "end": 1182.34,
      "dur": 7.6
    },
    "aCues": [
      {
        "t": 1188,
        "text": "25% > 5% & WOR → YES, apply FPC"
      }
    ]
  },
  {
    "t0": 1200.3,
    "kind": "calcSum",
    "heading": "Case Study · Q2 Finite Pop Multiplier",
    "given": {
      "t": 1200.3,
      "text": "N = 400 · n = 100 without replacement"
    },
    "prompt": {
      "t": 1202,
      "text": "Calculate FPC to 4 decimals & 2 decimals",
      "until": 1228.96
    },
    "steps": [
      {
        "t": 1228.96,
        "text": "400 − 100 = 300",
        "tone": "gold"
      },
      {
        "t": 1234.5,
        "text": "300 ÷ 399 = 0.75188",
        "tone": "teal"
      },
      {
        "t": 1240.28,
        "text": "√0.75188 = 0.8671 (0.87)",
        "tone": "gold"
      }
    ],
    "hold": {
      "start": 1208.76,
      "end": 1228.96,
      "dur": 20.2
    }
  },
  {
    "t0": 1248.38,
    "kind": "calcSum",
    "heading": "Case Study · Q3 Plain & Finite SE",
    "given": {
      "t": 1248.38,
      "text": "σ = ₹20L · n = 100 · FPC = 0.8671"
    },
    "prompt": {
      "t": 1250.5,
      "text": "Find plain SE, then finite-population SE",
      "until": 1281.26
    },
    "steps": [
      {
        "t": 1281.26,
        "text": "Plain SE = 20 ÷ √100 = 20 ÷ 10 = ₹2L",
        "tone": "gold"
      },
      {
        "t": 1290.32,
        "text": "Finite SE = 2 × 0.8671 = ₹1.7342L",
        "text2": "Rounds to ₹1.73 lakh",
        "text2At": 1298.5,
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 1258.7,
      "end": 1281.26,
      "dur": 22.6
    }
  },
  {
    "t0": 1305.38,
    "kind": "question",
    "heading": "Case Study · Q4 Skewed Loans Trap",
    "question": "Classic audit-table confusion:",
    "question2": "Claim: skewed loans block bell for x̄, OR",
    "question2At": 1311.78,
    "question3": "n = 100 turns individual loans normal. Right?",
    "question3At": 1322,
    "revealAt": 1334.48,
    "answer": "Watch both halves of that claim",
    "answerTone": "coral",
    "hold": {
      "start": 1326.92,
      "end": 1334.48,
      "dur": 7.6
    },
    "aCues": [
      {
        "t": 1343.24,
        "text": "BOTH halves of the claim are wrong!"
      }
    ]
  },
  {
    "t0": 1346.06,
    "kind": "cards",
    "heading": "Case Q4 · Single Loans vs Sample Mean",
    "cards": [
      {
        "t": 1346.06,
        "label": "Individual Loans",
        "big": "Stay Skewed",
        "sub": "Sampling never reshapes them",
        "tone": "coral"
      },
      {
        "t": 1353.4,
        "label": "Sample Mean x̄",
        "big": "≈ Normal",
        "sub": "CLT applies (n = 100 ≥ 30)",
        "tone": "teal",
        "highlightAt": 1353.4
      }
    ]
  },
  {
    "t0": 1364.44,
    "kind": "question",
    "heading": "Case Study · Q5 Two What-If Twists",
    "question": "What-if twist testing both keys:",
    "question2": "(a) Full census n = 400 → FPC & SE?",
    "question2At": 1370.74,
    "question3": "(b) n = 100 WITH replacement → SE?",
    "question3At": 1380,
    "revealAt": 1400.4,
    "answer": "Check both twists:",
    "answerTone": "teal",
    "hold": {
      "start": 1387.78,
      "end": 1400.42,
      "dur": 12.6
    }
  },
  {
    "t0": 1400.42,
    "kind": "cards",
    "heading": "Case Q5 · Both Twists Solved",
    "cards": [
      {
        "t": 1400.42,
        "label": "(a) Full Census (n = 400)",
        "big": "FPC = 0",
        "sub": "400 − 400 = 0 → SE = 0",
        "tone": "gold",
        "cues": [
          {
            "t": 1408.5,
            "text": "Zero sampling error left"
          }
        ]
      },
      {
        "t": 1416.02,
        "label": "(b) With Replacement",
        "big": "SE = ₹2L",
        "sub": "Key 1 fails → drop FPC",
        "tone": "teal",
        "highlightAt": 1416.02,
        "cues": [
          {
            "t": 1423.5,
            "text": "Stays at plain ₹2L"
          },
          {
            "t": 1430.04,
            "text": "Every rule used in one audit"
          }
        ]
      }
    ]
  }
];
