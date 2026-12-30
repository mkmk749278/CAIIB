window.D04_CHAPTERS = window.D04_CHAPTERS || {};
window.D04_CHAPTERS[1] = [
  {
    "t0": 0.0,
    "kind": "cards",
    "heading": "Year-End Provisioning \u00b7 Opening Case",
    "cards": [
      {
        "t": 0.2,
        "label": "Loan File",
        "big": "\u20b9120L",
        "sub": "2.5 yrs NPA",
        "sub2": "Doubtful loan",
        "sub2At": 7.5,
        "tone": "coral",
        "sub3": "As on 31 March",
        "sub3At": 1.71
      },
      {
        "t": 11.0,
        "label": "Security",
        "big": "\u20b990L \u2192 \u20b950L",
        "sub": "Book vs sale value",
        "sub2": "Only \u20b950L today",
        "sub2At": 14.0,
        "tone": "gold"
      }
    ]
  },
  {
    "t0": 16.2,
    "kind": "question",
    "heading": "Opening Question \u00b7 How to Provide?",
    "question": "40% of \u20b9120L, or split secured & unsecured?",
    "questionAt": 16.4,
    "options": [
      {
        "t": 17.5,
        "text": "Flat 40% of \u20b9120L",
        "correct": false
      },
      {
        "t": 20.0,
        "text": "Split Sec & Unsec",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "hold": {
      "start": 22.77,
      "end": 26.77,
      "dur": 4.0
    },
    "revealAt": 27.1,
    "answer": "Hold your pick \u2014 we prove it in Chapter 1",
    "answerTone": "gold"
  },
  {
    "t0": 29.8,
    "kind": "calcSum",
    "heading": "Warm-up \u00b7 Standard CRE + UFCE",
    "given": {
      "t": 30.0,
      "text": "CRE \u20b950 cr \u00b7 UFCE 40% of EBID"
    },
    "prompt": {
      "t": 40.8,
      "text": "What is the total provision?",
      "until": 55.0,
      "text2": "Total provision on ₹50 cr?",
      "text2At": 45.65
    },
    "hold": {
      "start": 46.8,
      "end": 54.8,
      "dur": 8.0
    },
    "calc": {
      "t": 73.6,
      "presses": [
        {
          "t": 74.0,
          "k": "5"
        },
        {
          "t": 74.4,
          "k": "0"
        },
        {
          "t": 74.8,
          "k": "\u00d7"
        },
        {
          "t": 75.2,
          "k": "0"
        },
        {
          "t": 75.6,
          "k": "."
        },
        {
          "t": 76.0,
          "k": "0"
        },
        {
          "t": 76.4,
          "k": "1"
        },
        {
          "t": 76.8,
          "k": "4"
        },
        {
          "t": 77.3,
          "k": "="
        }
      ]
    },
    "steps": [
      {
        "t": 55.2,
        "text": "CRE Standard: 1.00% = \u20b950L",
        "tone": "teal"
      },
      {
        "t": 62.0,
        "text": "UFCE (40% EBID): +40 bps = \u20b920L",
        "tone": "gold",
        "text2": "1 basis point = 0.01%",
        "text2At": 66.09
      },
      {
        "t": 73.6,
        "text": "50 cr \u00d7 1.40% = \u20b90.70 cr (\u20b970L)",
        "tone": "teal",
        "text2": "₹70L on a loan that is still healthy",
        "text2At": 78.86
      }
    ]
  },
  {
    "t0": 82.0,
    "kind": "question",
    "heading": "Warm-up \u00b7 Security vs Guarantee",
    "question": "Bad loan has both \u2014 which comes off first?",
    "questionAt": 82.2,
    "options": [
      {
        "t": 84.5,
        "text": "Security first",
        "correct": true,
        "revealTone": "teal"
      },
      {
        "t": 86.2,
        "text": "Guarantee first",
        "correct": false
      }
    ],
    "hold": {
      "start": 88.91,
      "end": 91.91,
      "dur": 3.0
    },
    "revealAt": 92.2,
    "answer": "Security first \u2014 guarantee covers only the gap",
    "answerTone": "teal",
    "answer2": "Guarantee: only what security cannot cover",
    "answer2At": 93.71,
    "answer3": "Proof with real figures: chapter 3",
    "answer3At": 96.67
  },
  {
    "t0": 99.7,
    "kind": "cards",
    "heading": "Today's Class \u00b7 Three Parts",
    "cards": [
      {
        "t": 99.9,
        "label": "Part 1",
        "big": "3-Loan Case",
        "sub": "Classes & PCR",
        "tone": "teal"
      },
      {
        "t": 102.5,
        "label": "Part 2",
        "big": "Guarantees",
        "sub": "ECGC & CGTMSE",
        "tone": "gold"
      },
      {
        "t": 105.0,
        "label": "Part 3",
        "big": "3 Roads Out",
        "sub": "IBC, ARC, Watch",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 108.7,
    "kind": "cards",
    "heading": "Security Value \u00b7 Two Different Numbers",
    "cards": [
      {
        "t": 108.9,
        "label": "Book Value",
        "big": "On Paper",
        "sub": "Original sanction",
        "sub2": "Never used for provision",
        "sub2At": 113.5,
        "tone": "muted"
      },
      {
        "t": 115.0,
        "label": "Realisable",
        "big": "Sale Today",
        "sub": "Actual recovery",
        "sub2": "Used in provision",
        "sub2At": 117.5,
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 120.6,
    "kind": "list",
    "heading": "Before You Touch the Calculator",
    "items": [
      {
        "t": 120.8,
        "text": "1. How long has it been an NPA?",
        "tone": "gold"
      },
      {
        "t": 124.5,
        "text": "2. What will security actually fetch?",
        "tone": "teal"
      },
      {
        "t": 127.2,
        "text": "3. Any deductions (suspense / cover)?",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 130.0,
    "kind": "cards",
    "heading": "Exam Rules Cut-Off \u00b7 31 Dec 2026",
    "cards": [
      {
        "t": 130.2,
        "label": "In Force Now",
        "big": "RBI 2025",
        "sub": "Fixed % per class",
        "sub2": "May/Jun exam rule",
        "sub2At": 136.5,
        "tone": "teal"
      },
      {
        "t": 142.0,
        "label": "Coming Later",
        "big": "ECL 2027",
        "sub": "Starts 1 Apr 2027",
        "sub2": "Not on this paper",
        "sub2At": 148.0,
        "tone": "muted",
        "sub3": "Today: fixed % by class",
        "sub3At": 150.73
      }
    ]
  },
  {
    "t0": 156.7,
    "kind": "question",
    "heading": "Quick Check \u00b7 Which Security Value?",
    "question": "Book \u20b990L vs Realisable \u20b950L \u2014 which enters?",
    "questionAt": 156.9,
    "options": [
      {
        "t": 159.0,
        "text": "\u20b990L (Book)",
        "correct": false
      },
      {
        "t": 160.8,
        "text": "\u20b950L (Realisable)",
        "correct": true,
        "revealTone": "teal"
      }
    ],
    "hold": {
      "start": 164.03,
      "end": 167.03,
      "dur": 3.0
    },
    "revealAt": 167.4,
    "answer": "\u20b950L realisable value \u2014 realistic recovery",
    "answerTone": "teal",
    "question2": "Book ₹90L or realisable ₹50L: which figure goes in?",
    "question2At": 162.79,
    "answer2": "Book value is hope; realisable value is recovery",
    "answer2At": 171.91
  }
];
