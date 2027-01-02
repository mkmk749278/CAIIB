window.ABM_C29_CHAPTERS = window.ABM_C29_CHAPTERS || {};
window.ABM_C29_CHAPTERS[2] = [
  {
    "t0": 224.54,
    "kind": "cards",
    "heading": "Pillar 1 · Information Utility",
    "cards": [
      {
        "t": 230.96,
        "title": "NeSL",
        "text": "Electronic loan & default record",
        "tone": "gold",
        "label": "NeSL"
      },
      {
        "t": 238,
        "title": "Electronic Record",
        "text": "Loans & defaults stored",
        "tone": "gold",
        "label": "Electronic Record"
      },
      {
        "t": 245,
        "title": "May 2026 Law",
        "text": "Bank record = enough proof",
        "tone": "teal",
        "label": "May 2026 Law"
      }
    ]
  },
  {
    "t0": 254.66,
    "kind": "cards",
    "heading": "Pillar 2 · Adjudicating Authority",
    "cards": [
      {
        "t": 259.14,
        "title": "NCLT",
        "text": "Companies & LLPs",
        "tone": "teal",
        "label": "NCLT"
      },
      {
        "t": 265,
        "title": "DRT",
        "text": "Individuals & Firms",
        "tone": "gold",
        "label": "DRT"
      }
    ]
  },
  {
    "t0": 269.9,
    "kind": "cards",
    "heading": "Pillar 3 · IP and 3 IPAs",
    "cards": [
      {
        "t": 272,
        "title": "Insolvency Professional",
        "text": "Licensed · runs the case",
        "tone": "gold",
        "label": "Insolvency Professional"
      },
      {
        "t": 279,
        "title": "Resolution Professional",
        "text": "Overseen by an IPA",
        "tone": "teal",
        "label": "Resolution Professional"
      },
      {
        "t": 287,
        "title": "3 Agencies (IPAs)",
        "text": "CA · CS · Cost Accountants",
        "tone": "gold",
        "label": "3 Agencies (IPAs)"
      }
    ]
  },
  {
    "t0": 295.18,
    "kind": "list",
    "heading": "Appeals Ladder & Regulator",
    "items": [
      {
        "t": 298,
        "label": "NCLAT",
        "text": "First appeal from NCLT",
        "tone": "gold"
      },
      {
        "t": 305.5,
        "label": "Supreme Court",
        "text": "Question of law only",
        "tone": "coral"
      },
      {
        "t": 312,
        "label": "IBBI",
        "text": "Regulator · 10 members",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 322.96,
    "kind": "cards",
    "heading": "Appeal to NCLAT · Timelines",
    "cards": [
      {
        "t": 325,
        "title": "NCLT → NCLAT",
        "text": "A stands for Appeal",
        "tone": "gold",
        "label": "NCLT → NCLAT"
      },
      {
        "t": 332.5,
        "title": "Filing Window",
        "text": "30 days + 15 = 45 max",
        "tone": "coral",
        "label": "Filing Window"
      },
      {
        "t": 344.5,
        "title": "May 2026 Rule",
        "text": "Decide within 3 months",
        "tone": "teal",
        "label": "May 2026 Rule"
      }
    ]
  },
  {
    "t0": 351,
    "kind": "calcSum",
    "heading": "Counting NCLAT Appeal Dates",
    "given": {
      "t": 351,
      "text": "NCLT Order: 10 June (June has 30 days)"
    },
    "prompt": "30 days normal + 15 days condonation",
    "steps": [
      {
        "t": 355.5,
        "text": "June left: 30 − 10 = 20 days",
        "tone": "gold"
      },
      {
        "t": 358.5,
        "text": "+ 10 days in July → 10 July",
        "tone": "teal"
      },
      {
        "t": 362.5,
        "text": "+ 15 more days → 25 July (last)",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 366.68,
    "kind": "cards",
    "heading": "Appeal to Supreme Court",
    "cards": [
      {
        "t": 366.68,
        "title": "Normal Window",
        "text": "45 days from NCLAT",
        "tone": "gold",
        "label": "Normal Window"
      },
      {
        "t": 371.5,
        "title": "Condonation",
        "text": "+ 15 days (60 max)",
        "tone": "coral",
        "label": "Condonation"
      }
    ]
  },
  {
    "t0": 375.52,
    "kind": "question",
    "heading": "Your Turn · Supreme Court Dates",
    "question": "NCLAT order: 1 August (31 days)",
    "question2": "Normal (45d) & Last possible (+15d)?",
    "question2At": 382,
    "revealAt": 413.2,
    "answer": "Normal: 15 September",
    "answer2": "Last possible: 30 September",
    "answer2At": 419.5,
    "answerTone": "teal",
    "hold": {
      "start": 388.172,
      "end": 413.172,
      "dur": 25
    }
  }
];
