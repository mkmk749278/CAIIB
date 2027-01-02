window.ABM_C16_CHAPTERS = window.ABM_C16_CHAPTERS || {};
window.ABM_C16_CHAPTERS[4] = [
  {
    "t0": 1347.76,
    "kind": "calcSum",
    "heading": "Case Study · Nellai Spice Mills (Q1 DSCR)",
    "given": {
      "t": 1347.76,
      "text": "Tirunelveli ₹2 Cr spice plant · 5 banker questions",
      "text2": "Yr 1: PAT 28 · Dep 16 · Int 16 · Prin 24",
      "text2At": 1368.94
    },
    "prompt": {
      "t": 1382.98,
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
        "text": "Dues = 16 + 24 = ₹40 L → DSCR = 1.50",
        "tone": "teal"
      },
      {
        "t": 1420.7,
        "text": "Got 1.10? You forgot ₹16 L interest on top!",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 1387.999,
      "end": 1407.999,
      "dur": 20.0
    }
  },
  {
    "t0": 1425.78,
    "kind": "question",
    "heading": "Case Q2 · Multi-Year Average Trap",
    "question": "Avg DSCR = 192 ÷ 120 = 1.60 · Yr 2 = 36 ÷ 40",
    "question2": "Should Murugan sanction on this schedule?",
    "question2At": 1445.84,
    "revealAt": 1460.64,
    "answer": "No! Yr 2 DSCR = 0.90 → restructure Yr 2 principal",
    "answer2": "Banks get paid year by year, never on average",
    "answer2At": 1474.64,
    "answerTone": "coral",
    "hold": {
      "start": 1453.219,
      "end": 1460.219,
      "dur": 7.0
    }
  },
  {
    "t0": 1481.98,
    "kind": "calcSum",
    "heading": "Case Q3 · Break-Even % of Capacity",
    "given": {
      "t": 1481.98,
      "text": "FC ₹54 L · Price ₹400 · VC ₹220 · Cap 50k bags"
    },
    "prompt": {
      "t": 1495.98,
      "text": "Q3: Find BEP as % of installed capacity",
      "until": 1522.22
    },
    "steps": [
      {
        "t": 1522.22,
        "text": "Contribution = 400 − 220 = ₹180 / bag",
        "tone": "gold"
      },
      {
        "t": 1528.0,
        "text": "BEP = 54 L ÷ 180 = 30,000 bags (60% cap)",
        "tone": "teal"
      },
      {
        "t": 1537.34,
        "text": "Trap: never divide FC by selling price!",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 1501.959,
      "end": 1521.959,
      "dur": 20.0
    }
  },
  {
    "t0": 1546.8,
    "kind": "calcSum",
    "heading": "Case Q4 · Margin of Safety",
    "given": {
      "t": 1546.8,
      "text": "Projected ₹160 L (40k bags) · BEP ₹120 L (30k)"
    },
    "prompt": {
      "t": 1557.9,
      "text": "Q4: Find Margin of Safety in ₹ and %",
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
        "text": "MoS % = 40 ÷ 160 = 25% of projected sales",
        "tone": "teal"
      },
      {
        "t": 1586.92,
        "text": "Trap: divide by actual sales, never BEP!",
        "tone": "coral"
      }
    ],
    "hold": {
      "start": 1564.279,
      "end": 1576.279,
      "dur": 12.0
    }
  },
  {
    "t0": 1598.12,
    "kind": "question",
    "heading": "Case Q5 · Sensitivity Stress Verdict",
    "question": "Base: NPV +18 L, IRR 16% (CoC 12%)",
    "question2": "−10% spice price: NPV −6 L, IRR 10%. Verdict?",
    "question2At": 1612.0,
    "revealAt": 1631.98,
    "answer": "Require higher margin or firm buyer contracts",
    "answer2": "Base 16% IRR fails a small 10% price dip",
    "answer2At": 1649.36,
    "answerTone": "coral",
    "hold": {
      "start": 1623.749,
      "end": 1631.749,
      "dur": 8.0
    }
  },
  {
    "t0": 1658.76,
    "kind": "question",
    "heading": "Rapid Fire 1 · Target Profit Units",
    "question": "Units for ₹2 L target profit: what goes on top?",
    "revealAt": 1680.42,
    "answer": "(Fixed Cost + Target Profit) ÷ Contribution",
    "answerTone": "teal",
    "hold": {
      "start": 1675.139,
      "end": 1680.139,
      "dur": 5.0
    }
  },
  {
    "t0": 1685.08,
    "kind": "question",
    "heading": "Rapid Fire 2 · Profitability Index",
    "question": "PI = PV Inflows ÷ Outlay · Minimum to accept?",
    "revealAt": 1698.78,
    "answer": "PI > 1.0 (means PV > Outlay & NPV > 0)",
    "answerTone": "teal",
    "hold": {
      "start": 1693.519,
      "end": 1698.519,
      "dur": 5.0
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
    "answer": "Discounted Payback (discounting shrinks inflows)",
    "answerTone": "teal",
    "hold": {
      "start": 1714.639,
      "end": 1719.639,
      "dur": 5.0
    }
  },
  {
    "t0": 1727.8,
    "kind": "question",
    "heading": "Rapid Fire 4 · Mutually Exclusive Conflict",
    "question": "Different sizes: NPV & IRR disagree. Pick which?",
    "options": [
      {
        "t": 1732.0,
        "text": "Follow NPV (rupee gain)",
        "correct": true
      },
      {
        "t": 1734.0,
        "text": "Follow IRR (% rate)",
        "correct": false
      }
    ],
    "revealAt": 1742.82,
    "answer": "Follow NPV — shows actual rupee wealth added",
    "answerTone": "teal",
    "hold": {
      "start": 1737.589,
      "end": 1742.589,
      "dur": 5.0
    }
  },
  {
    "t0": 1750.76,
    "kind": "question",
    "heading": "Rapid Fire 5 · Cash Break-Even Point",
    "question": "Which non-cash cost leaves Fixed Cost first?",
    "revealAt": 1764.94,
    "answer": "Remove Depreciation (non-cash expense)",
    "answer2": "BEP aids price, mix & volume strategy",
    "answer2At": 1769.68,
    "answerTone": "teal",
    "hold": {
      "start": 1759.679,
      "end": 1764.679,
      "dur": 5.0
    }
  },
  {
    "t0": 1781.9,
    "kind": "question",
    "heading": "4-Point Memory Recall",
    "question": "1. Interest in DSCR? · 2. Why worst year?",
    "question2": "3. When NPV & IRR say yes? · 4. Lower or higher BEP?",
    "question2At": 1791.0,
    "hold": {
      "start": 1800.319,
      "end": 1824.319,
      "dur": 24.0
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
        "body": "Int top+bottom · every yr > 1",
        "tone": "gold"
      },
      {
        "t": 1833.0,
        "label": "NPV & IRR",
        "body": "NPV > 0 · IRR > CoC",
        "tone": "teal"
      },
      {
        "t": 1839.0,
        "label": "Break-Even",
        "body": "Lower BEP = wider MoS",
        "tone": "gold"
      },
      {
        "t": 1844.3,
        "label": "Banker Check",
        "body": "Worst yr DSCR + BEP %",
        "tone": "coral"
      }
    ]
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
    "sub2At": 1871.0,
    "tone": "gold"
  }
];
