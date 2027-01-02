window.ABM_C22_CHAPTERS = window.ABM_C22_CHAPTERS || {};
window.ABM_C22_CHAPTERS[2] = [
  {
    "t0": 259.28,
    "kind": "cards",
    "heading": "Expected Loss Formula · EL = PD × LGD × EAD",
    "cards": [
      {
        "t": 282.52,
        "label": "PD · Probability",
        "big": "How likely?",
        "sub": "Chance of default (1 year)",
        "tone": "gold"
      },
      {
        "t": 289.5,
        "label": "LGD · Loss Given Default",
        "big": "100% − Rec%",
        "sub": "60% recovery → 40% loss",
        "tone": "coral"
      },
      {
        "t": 317.5,
        "label": "EAD · Exposure",
        "big": "How much owed?",
        "sub": "Drawn + likely undrawn",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 299.6,
      "text": "Recovery risk: actual recovery is lower or delayed",
      "text2": "4 loan risks: default, spread, downgrade, recovery",
      "text2At": 308.5,
      "tone": "gold"
    }
  },
  {
    "t0": 327.64,
    "kind": "cards",
    "heading": "Exam Trap · What Does Security Reduce?",
    "cards": [
      {
        "t": 327.64,
        "label": "Security & PD",
        "big": "No Effect",
        "sub": "Warehouse brings no sales",
        "tone": "coral"
      },
      {
        "t": 340.5,
        "label": "Security & LGD",
        "big": "Lowers LGD",
        "sub": "Bank recovers more on failure",
        "tone": "teal",
        "highlightAt": 343.0
      }
    ],
    "foot": {
      "t": 343.0,
      "text": "Rule: Collateral reduces LGD, never PD",
      "tone": "teal"
    }
  },
  {
    "t0": 348.26,
    "kind": "calcSum",
    "heading": "Worked Example · Expected Loss",
    "steps": [
      {
        "t": 350.54,
        "text": "EAD ₹80 L · PD 3% · Rec 60%",
        "tone": "gold"
      },
      {
        "t": 357.98,
        "text": "LGD = 100% − 60% = 40%",
        "tone": "teal"
      },
      {
        "t": 362.7,
        "text": "₹80 L × 0.03 = ₹2.40 L",
        "tone": "gold"
      },
      {
        "t": 368.5,
        "text": "₹2.40 L × 0.40 = ₹96,000",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 375.02,
      "text": "Expected average annual loss = ₹96,000",
      "tone": "teal"
    }
  },
  {
    "t0": 382.28,
    "kind": "question",
    "heading": "Your Turn · Expected Loss Calculation",
    "question": "EAD = ₹50 L · PD = 4% · Recovery = 75%",
    "question2": "Calculate Expected Loss (EL)",
    "question2At": 391.0,
    "revealAt": 424.56,
    "answer": "LGD = 25% → 50 L × 0.04 × 0.25 = ₹50,000",
    "answer2": "₹1.50 L trap uses 75% recovery instead of 25% LGD",
    "answer2At": 436.26,
    "answerTone": "teal",
    "hold": {
      "start": 394.29,
      "end": 424.29,
      "dur": 30.0
    }
  },
  {
    "t0": 442.98,
    "kind": "cards",
    "heading": "Expected Loss vs Unexpected Loss",
    "cards": [
      {
        "t": 447.54,
        "label": "Expected Loss (EL)",
        "big": "Pricing + Prov.",
        "sub": "Normal annual rain (budget)",
        "tone": "teal",
        "highlightAt": 451.0
      },
      {
        "t": 456.78,
        "label": "Unexpected Loss (UL)",
        "big": "Bank Capital",
        "sub": "Rare flood (savings buffer)",
        "tone": "coral",
        "highlightAt": 456.78
      }
    ],
    "foot": {
      "t": 464.44,
      "text": "Normal rain = provisions · Rare flood = capital",
      "tone": "gold"
    }
  },
  {
    "t0": 470.48,
    "kind": "question",
    "heading": "Quick Check · How Much Capital?",
    "question": "Expected loss = ₹2 Cr · Bad year actual loss = ₹7 Cr",
    "question2": "How much should bank capital absorb?",
    "question2At": 475.5,
    "revealAt": 488.9,
    "answer": "₹5 Crore (₹7 Cr actual − ₹2 Cr expected)",
    "answer2": "Interest pricing & provisions absorb the ₹2 Cr EL",
    "answer2At": 490.5,
    "answerTone": "teal",
    "hold": {
      "start": 478.68,
      "end": 488.68,
      "dur": 10.0
    }
  }
];
