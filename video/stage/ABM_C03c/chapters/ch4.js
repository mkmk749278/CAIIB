window.ABM_C03c_CHAPTERS = window.ABM_C03c_CHAPTERS || {};
window.ABM_C03c_CHAPTERS[4] = [
  {
    "t0": 598.84,
    "kind": "cards",
    "heading": "Rapid Drill · 5 Desk Cases",
    "cards": [
      {
        "t": 598.84,
        "label": "Credit Desk",
        "big": "5 Cases",
        "sub": "New branch desk",
        "sub2": "Manager & new officer",
        "sub2At": 603.46,
        "sub3": "5 files waiting on desk",
        "sub3At": 606.9,
        "tone": "gold",
        "highlight": true
      }
    ]
  },
  {
    "t0": 609.08,
    "kind": "question",
    "heading": "Case 1 of 5 · Large Corporate",
    "question": "File 1: Large steel firm (non-MSME)",
    "question2": "Takes a floating rupee loan today",
    "question2At": 613.86,
    "question3": "On which hook does it hang?",
    "question3At": 616.18,
    "revealAt": 624.92,
    "answer": "MCLR",
    "answerTone": "teal",
    "hold": {
      "start": 619.65,
      "end": 624.65,
      "dur": 5.0
    }
  },
  {
    "t0": 626.48,
    "kind": "question",
    "heading": "Case 2 of 5 · Floating Car Loan",
    "question": "File 2: Floating-rate car loan",
    "question2": "Linked to 1-year MCLR — right?",
    "question2At": 630.82,
    "revealAt": 638.32,
    "answer": "Wrong.",
    "answer2": "Retail loan — must use External Benchmark",
    "answer2At": 640.34,
    "answerTone": "coral",
    "hold": {
      "start": 632.98,
      "end": 637.98,
      "dur": 5.0
    }
  },
  {
    "t0": 644.14,
    "kind": "calcSum",
    "heading": "Case 3 of 5 · Rate & Month-1 Interest",
    "given": {
      "t": 644.14,
      "text": "File 3: Use the calculator",
      "text2": "1Y MCLR 8.4% · Strategy 0.3% · Risk 1.15%",
      "text2At": 647.86,
      "text3": "Find effective rate?",
      "text3At": 658.24,
      "text4": "And Month-1 interest on ₹10 Cr?",
      "text4At": 660.72
    },
    "steps": [
      {
        "t": 693.46,
        "text": "Rate = 8.4 + 0.3 + 1.15 = 9.85%",
        "tone": "gold"
      },
      {
        "t": 695.62,
        "text": "Annual = 9.85% × ₹10 Cr = ₹98.50 L",
        "tone": "teal"
      },
      {
        "t": 699.72,
        "text": "Month 1 = ₹98.50 L ÷ 12 ≈ ₹8.21 L",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 663.11,
      "end": 693.11,
      "dur": 30.0,
      "pauseSign": true
    },
    "calc": {
      "t": 693.46,
      "presses": [
        {
          "t": 693.46,
          "k": "8"
        },
        {
          "t": 693.876,
          "k": "."
        },
        {
          "t": 694.292,
          "k": "4"
        },
        {
          "t": 694.709,
          "k": "+"
        },
        {
          "t": 695.125,
          "k": "0"
        },
        {
          "t": 695.541,
          "k": "."
        },
        {
          "t": 695.957,
          "k": "3"
        },
        {
          "t": 696.373,
          "k": "+"
        },
        {
          "t": 696.79,
          "k": "1"
        },
        {
          "t": 697.206,
          "k": "."
        },
        {
          "t": 697.622,
          "k": "1"
        },
        {
          "t": 698.038,
          "k": "5"
        },
        {
          "t": 698.454,
          "k": "="
        },
        {
          "t": 698.87,
          "k": "C"
        },
        {
          "t": 699.287,
          "k": "9"
        },
        {
          "t": 699.703,
          "k": "8"
        },
        {
          "t": 700.119,
          "k": "."
        },
        {
          "t": 700.535,
          "k": "5"
        },
        {
          "t": 700.951,
          "k": "÷"
        },
        {
          "t": 701.368,
          "k": "1"
        },
        {
          "t": 701.784,
          "k": "2"
        },
        {
          "t": 702.2,
          "k": "="
        }
      ]
    }
  },
  {
    "t0": 704.12,
    "kind": "question",
    "heading": "Case 4 of 5 · Spread Hike",
    "question": "File 4: Bank had a bad year",
    "question2": "Raise client's risk premium — allowed?",
    "question2At": 707.4,
    "revealAt": 716.3,
    "answer": "No — only if borrower weakens",
    "answerTone": "coral",
    "hold": {
      "start": 711.11,
      "end": 716.11,
      "dur": 5.0
    }
  },
  {
    "t0": 720.26,
    "kind": "question",
    "heading": "Case 5 of 5 · Spot the Wrong One",
    "question": "File 5: Three statements",
    "question2": "1. MCLR reviewed monthly",
    "question2At": 724.2,
    "question3": "2. EBLR reset ≤ every 3 months",
    "question3At": 726.06,
    "question4": "3. Base Rate for new loans — wrong?",
    "question4At": 730.2,
    "revealAt": 741.48,
    "answer": "3 is wrong.",
    "answer2": "Base Rate only for old loans till repaid",
    "answer2At": 742.26,
    "answerTone": "teal",
    "hold": {
      "start": 734.21,
      "end": 741.21,
      "dur": 7.0
    }
  },
  {
    "t0": 748.839,
    "kind": "mindMap",
    "heading": "Two Hooks · Class Map",
    "center": "Two Hooks",
    "hubTitle": "Two Hooks",
    "doneAt": 766.319,
    "branches": [
      {
        "t": 750.959,
        "label": "Reset",
        "body": "MCLR ≤1Y · EBLR ≤3M",
        "tone": "teal"
      },
      {
        "t": 753.039,
        "label": "Inside Bank",
        "body": "MCLR · 4 parts",
        "tone": "gold"
      },
      {
        "t": 758.659,
        "label": "Outside Bank",
        "body": "EBLR · Repo / T-Bill",
        "tone": "teal"
      },
      {
        "t": 764.379,
        "label": "Spread",
        "body": "Borrower risk · ≥ 0",
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 767.699,
    "kind": "question",
    "heading": "Picture to Remember",
    "question": "1. Which hook for retail & MSME?",
    "question2": "2. Max sleep on MCLR?",
    "question2At": 771.319,
    "question3": "3. CRR divisor: 100 or less?",
    "question3At": 774.459,
    "revealAt": 788.579,
    "answer": "External · 1 Year",
    "answer2": "External · 1 Year · 100 − CRR",
    "answer2At": 791.899,
    "answerTone": "teal",
    "hold": {
      "start": 778.289,
      "end": 788.289,
      "dur": 10.0
    }
  },
  {
    "t0": 793.719,
    "kind": "safeEnd",
    "title": "Next Question",
    "title2": "Who Is Small?",
    "title2At": 798.499,
    "body": "Small enterprise?",
    "body2": "₹20 Cr sales — still MSME?",
    "body2At": 800.599,
    "body3": "How does India classify MSMEs?",
    "body3At": 802.579,
    "tone": "gold"
  },
  {
    "t0": 804.099,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 807.839
  }
];
