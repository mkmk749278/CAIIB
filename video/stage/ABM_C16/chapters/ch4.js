window.ABM_C16_CHAPTERS = window.ABM_C16_CHAPTERS || {};
window.ABM_C16_CHAPTERS[4] = [
  {
    "t0": 1347.76,
    "kind": "calcSum",
    "heading": "Case Study · Nellai Spice Mills (Q1)",
    "given": {
      "t": 1347.76,
      "text": "Tirunelveli · Murugan & Kayal",
      "text2": "₹2 Cr spice-grinding plant proposal",
      "text2At": 1356,
      "text3": "5 banker questions — pause & answer",
      "text3At": 1363.2,
      "text4": "Yr 1: PAT 28 · Dep 16 · Int 16",
      "text4At": 1369.2,
      "text5": "Principal instalment: ₹24 L",
      "text5At": 1378
    },
    "prompt": {
      "t": 1383.2,
      "text": "Q1: Calculate Year 1 Gross DSCR",
      "until": 1408.28
    },
    "steps": [
      {
        "t": 1408.28,
        "text": "Cash = 28 + 16 + 16 = ₹60 L",
        "tone": "gold"
      },
      {
        "t": 1413.5,
        "text": "Dues = 16 + 24 = ₹40 L → 1.50",
        "tone": "teal"
      },
      {
        "t": 1420.7,
        "text": "1.10? Forgot ₹16 L interest on top!",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 1387.999,
      "end": 1407.999,
      "dur": 20
    }
  },
  {
    "t0": 1425.78,
    "kind": "question",
    "heading": "Case Q2 · Multi-Year Average Trap",
    "question": "3-Yr Avg DSCR: 192 ÷ 120 = 1.60",
    "question2": "Yet Year 2: ₹36 L cash vs ₹40 L due",
    "question2At": 1437,
    "question3": "Sanction on this schedule?",
    "question3At": 1446,
    "revealAt": 1460.64,
    "answer": "No! Yr 2 = 0.90 → restructure Yr 2",
    "answer2": "Banks get paid yearly, not on average",
    "answer2At": 1473,
    "answerTone": "coral",
    "hold": {
      "start": 1453.219,
      "end": 1460.219,
      "dur": 7
    }
  },
  {
    "t0": 1481.98,
    "kind": "calcSum",
    "heading": "Case Q3 · Break-Even % Capacity",
    "given": {
      "t": 1481.98,
      "text": "FC ₹54 L · Price ₹400 · VC ₹220",
      "text2": "Installed capacity: 50,000 bags",
      "text2At": 1491
    },
    "prompt": {
      "t": 1496.2,
      "text": "Q3: Find BEP % of capacity",
      "until": 1522.22
    },
    "steps": [
      {
        "t": 1522.22,
        "text": "Contrib = 400 − 220 = ₹180 / bag",
        "tone": "gold"
      },
      {
        "t": 1528,
        "text": "BEP = 54 L ÷ 180 = 30k (60%)",
        "tone": "teal"
      },
      {
        "t": 1537.34,
        "text": "Trap: never divide FC by price!",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 1501.959,
      "end": 1521.959,
      "dur": 20
    }
  },
  {
    "t0": 1546.8,
    "kind": "calcSum",
    "heading": "Case Q4 · Margin of Safety",
    "given": {
      "t": 1546.8,
      "text": "Sales ₹160 L (40k) · BEP ₹120 L (30k)"
    },
    "prompt": {
      "t": 1557.9,
      "text": "Q4: Find Margin of Safety (₹ and %)",
      "until": 1576.62
    },
    "steps": [
      {
        "t": 1576.62,
        "text": "MoS = 160 L − 120 L = ₹40 L",
        "tone": "gold"
      },
      {
        "t": 1581.5,
        "text": "MoS % = 40 ÷ 160 = 25%",
        "tone": "teal"
      },
      {
        "t": 1586.92,
        "text": "Trap: divide by actual sales, not BEP!",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 1564.279,
      "end": 1576.279,
      "dur": 12
    }
  },
  {
    "t0": 1598.12,
    "kind": "question",
    "heading": "Case Q5 · Sensitivity Stress Verdict",
    "question": "Base: NPV +18 L, IRR 16% (CoC 12%)",
    "question2": "−10% price: NPV −6 L, IRR 10%",
    "question2At": 1611,
    "question3": "What does stress test tell Murugan?",
    "question3At": 1618,
    "revealAt": 1631.98,
    "answer": "−10% dip turns NPV < 0, IRR < 12%",
    "answer2": "Need higher margin or firm contracts",
    "answer2At": 1643.88,
    "answerTone": "coral",
    "hold": {
      "start": 1623.749,
      "end": 1631.749,
      "dur": 8
    }
  },
  {
    "t0": 1649.36,
    "kind": "cards",
    "heading": "Case Q5 · Sensitivity Trap",
    "cards": [
      {
        "t": 1649.36,
        "title": "Base 16% IRR ≠ Safe",
        "tone": "coral",
        "label": "Base 16% IRR ≠ Safe",
        "body": "Spice prices swing fast — act on stress test"
      }
    ]
  },
  {
    "t0": 1658.76,
    "kind": "question",
    "heading": "Rapid Fire 1 · Target Profit Units",
    "question": "Spice mill's file is closed",
    "question2": "Five quick past-paper rules",
    "question2At": 1661.5,
    "question3": "Guess each one before you hear it",
    "question3At": 1664.2,
    "question4": "Units for ₹2 L profit: what on top?",
    "question4At": 1666.8,
    "revealAt": 1680.42,
    "answer": "(Fixed Cost + Target Profit) ÷ Contribution",
    "answerTone": "teal",
    "hold": {
      "start": 1675.139,
      "end": 1680.139,
      "dur": 5
    }
  },
  {
    "t0": 1685.08,
    "kind": "question",
    "heading": "Rapid Fire 2 · Profitability Index",
    "question": "PI = PV Inflows ÷ Outlay · Minimum?",
    "revealAt": 1698.78,
    "answer": "PI > 1.0 (means PV > Outlay)",
    "answerTone": "teal",
    "hold": {
      "start": 1693.519,
      "end": 1698.519,
      "dur": 5
    }
  },
  {
    "t0": 1707.16,
    "kind": "question",
    "heading": "Rapid Fire 3 · Simple vs Discounted Payback",
    "question": "Which payback period is always longer?",
    "options": [
      {
        "t": 1709.5,
        "text": "Simple Payback",
        "correct": false
      },
      {
        "t": 1711.5,
        "text": "Discounted Payback",
        "correct": true
      }
    ],
    "revealAt": 1719.9,
    "answer": "Discounted Payback (shrinks inflows)",
    "answerTone": "teal",
    "hold": {
      "start": 1714.639,
      "end": 1719.639,
      "dur": 5
    }
  },
  {
    "t0": 1727.8,
    "kind": "question",
    "heading": "Rapid Fire 4 · NPV vs IRR Conflict",
    "question": "Different sizes: NPV & IRR disagree?",
    "options": [
      {
        "t": 1732,
        "text": "Follow NPV",
        "correct": true
      },
      {
        "t": 1734,
        "text": "Follow IRR",
        "correct": false
      }
    ],
    "revealAt": 1743.8,
    "answer": "NPV — shows rupee wealth gained",
    "answer2": "IRR is only % (ignores size)",
    "answer2At": 1746,
    "answerTone": "teal",
    "hold": {
      "start": 1737.589,
      "end": 1742.589,
      "dur": 5
    }
  },
  {
    "t0": 1750.76,
    "kind": "question",
    "heading": "Rapid Fire 5 · Cash Break-Even Point",
    "question": "Which non-cash cost leaves Fixed Cost?",
    "revealAt": 1764.94,
    "answer": "Remove Depreciation (non-cash)",
    "answerTone": "teal",
    "hold": {
      "start": 1759.679,
      "end": 1764.679,
      "dur": 5
    }
  },
  {
    "t0": 1769.68,
    "kind": "cards",
    "heading": "Break-Even · Strategic Planning",
    "cards": [
      {
        "t": 1769.68,
        "label": "Exam Gap-Fill",
        "big": "Strategic Planning",
        "sub": "Final use of BEP",
        "tone": "gold"
      },
      {
        "t": 1775.32,
        "label": "Three Decisions",
        "big": "Price · Mix · Output",
        "sub": "How much to produce",
        "tone": "teal",
        "highlightAt": 1775.32
      }
    ]
  },
  {
    "t0": 1781.9,
    "kind": "list",
    "heading": "4-Point Memory Recall",
    "items": [
      {
        "t": 1784,
        "text": "1. Interest in DSCR?",
        "tone": "gold"
      },
      {
        "t": 1787.6,
        "text": "2. Why worst year?",
        "tone": "teal"
      },
      {
        "t": 1791.8,
        "text": "3. NPV & IRR rule?",
        "tone": "gold"
      },
      {
        "t": 1796.2,
        "text": "4. Lower or higher BEP?",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 1800.319,
      "end": 1824.319,
      "dur": 24
    }
  },
  {
    "t0": 1824.66,
    "kind": "mindMap",
    "heading": "Class Mind Map · Project Appraisal",
    "center": "Appraisal",
    "doneAt": 1844.3,
    "branches": [
      {
        "t": 1824.66,
        "label": "DSCR",
        "body": "Int both; >1",
        "tone": "gold"
      },
      {
        "t": 1833,
        "label": "NPV & IRR",
        "body": "NPV>0; IRR>CoC",
        "tone": "teal"
      },
      {
        "t": 1839,
        "label": "Break-Even",
        "body": "Lower = safer",
        "tone": "gold"
      },
      {
        "t": 1844.3,
        "label": "Check",
        "body": "Worst yr + BEP",
        "tone": "coral"
      }
    ],
    "hubTitle": "Appraisal"
  },
  {
    "t0": 1854.16,
    "kind": "safeEnd",
    "title": "Next Class Question",
    "body": "What special RBI rules govern 20-year roads, power & ports?",
    "tone": "gold"
  },
  {
    "t0": 1866.62,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 1871,
    "tone": "gold"
  }
];
