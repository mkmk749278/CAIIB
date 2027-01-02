// ABM_D08 — Chapter 1: Teesta Bank Note, Tester 1 (Compliance Testing & QAIP) & Tester 2 (Statutory Auditor)
(function () {
  window.ABM_D08_CHAPTERS = window.ABM_D08_CHAPTERS || {};
window.ABM_D08_CHAPTERS[1] = [
  {
    "id": "s01_note_opening",
    "kind": "cards",
    "t0": 0,
    "t1": 21.42,
    "heading": "Who Tests the Brakes? Four Testers",
    "cards": [
      {
        "t": 0.5,
        "label": "Office Note",
        "body": "An office note travels table to table — everyone signs",
        "body2": "Reaches Sunanda — she does not sign",
        "body2At": 7.06,
        "body3": "She takes out a ruler and a pencil",
        "body3At": 10.48,
        "tone": "gold"
      },
      {
        "t": 13.18,
        "label": "Four Testers",
        "body": "Last time’s open question: who tests the brakes?",
        "body2": "You say your brakes are good — who tests them?",
        "body2At": 15.56,
        "body3": "Today we meet four testers",
        "body3At": 19.02,
        "tone": "teal"
      }
    ]
  },
  {
    "id": "s02_two_wishes",
    "kind": "question",
    "t0": 21.42,
    "t1": 55.06,
    "heading": "Two Wishes on the Office Note",
    "question": "In the note are two wishes.",
    "question2": "1) Keep our statutory auditors for a 4th year (after 3 years).",
    "question2At": 23.44,
    "question3": "2) Make our main-branch concurrent auditor our statutory auditor.",
    "question3At": 34.9,
    "question4": "Would you sign?",
    "question4At": 42.9,
    "hold": {
      "start": 43.86,
      "end": 48.86,
      "dur": 5
    },
    "revealAt": 49.3,
    "answer": "No — Sunanda crosses out BOTH wishes.",
    "aCues": [
      {
        "t": 53.6,
        "text": "Let us see why neither wish is allowed."
      }
    ],
    "answerTone": "coral"
  },
  {
    "id": "s03_compliance_testing",
    "kind": "cards",
    "t0": 55.06,
    "t1": 87.06,
    "heading": "Tester 1: Compliance Testing & External QAIP",
    "cards": [
      {
        "t": 55.06,
        "label": "Compliance",
        "body": "1st tester: Compliance Dept samples cases at branches",
        "body2": "Checks whether rules are really followed on the ground",
        "body2At": 58.5,
        "body3": "Reports results to Board, ACB, or MD",
        "body3At": 63.48,
        "tone": "gold"
      },
      {
        "t": 68.7,
        "label": "Internal Audit",
        "body": "Who tests Compliance? Zubin, the internal auditor",
        "body2": "Zubin checks Compliance — but works for the same bank",
        "body2At": 71.32,
        "tone": "neutral"
      },
      {
        "t": 75.44,
        "label": "External QAIP",
        "body": "So an outsider also checks Compliance quality",
        "body2": "External review of quality programme at least once in 3 years",
        "body2At": 77.82,
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 73.36,
      "text": "Internal auditor works for the same bank",
      "tone": "neutral"
    }
  },
  {
    "id": "s04_q_policy_vs_qaip",
    "kind": "question",
    "t0": 87.06,
    "t1": 128.7,
    "heading": "Policy Review vs External QAIP",
    "question": "How often is the Compliance Policy reviewed?",
    "question2": "Do you still know it?",
    "question2At": 91.2,
    "hold": {
      "start": 92.1,
      "end": 98.1,
      "dur": 6
    },
    "revealAt": 98.1,
    "answer": "Every year (at least once a year).",
    "aCues": [
      {
        "t": 100.08,
        "text": "Quality programme = QAIP (Quality Assurance & Improvement Programme)."
      },
      {
        "t": 109.84,
        "text": "Keep the two apart:"
      },
      {
        "t": 111.66,
        "text": "Policy: every year · External QAIP review: once in 3 years."
      },
      {
        "t": 119.9,
        "text": "Serious breach ignored by bosses?"
      },
      {
        "t": 124.84,
        "text": "Compliance may report straight to the Board, past all of them."
      }
    ],
    "answerTone": "teal"
  },
  {
    "id": "s05_stat_auditor_term",
    "kind": "cards",
    "t0": 128.7,
    "t1": 156.48,
    "heading": "Tester 2: Statutory Auditor Term & Cooling-Off",
    "cards": [
      {
        "t": 128.7,
        "label": "Stat Auditor",
        "body": "Outside CA firm checks & signs yearly accounts",
        "body2": "Named: Statutory Auditor",
        "body2At": 136.98,
        "tone": "gold"
      },
      {
        "t": 139.38,
        "label": "3-Year Term",
        "body": "Stays for 3 years — familiarity kills hard questions",
        "body2": "After 3 years, the firm MUST rotate out",
        "body2At": 148.18,
        "tone": "teal"
      },
      {
        "t": 149.88,
        "label": "6-Yr Cooling",
        "body": "Cannot return soon",
        "body2": "Cooling-off period: 6 years (2 full terms)",
        "body2At": 151.94,
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 131.54,
      "text": "Chartered accountant firm audits and signs annual accounts",
      "text2": "After 3 years people get too familiar — rotation is mandatory",
      "text2At": 141.66,
      "tone": "gold"
    }
  },
  {
    "id": "s06_q_part_term",
    "kind": "question",
    "t0": 156.48,
    "t1": 175.62,
    "heading": "Part Term & Early Removal",
    "question": "Suppose a statutory audit firm leaves after only 1 year.",
    "question2": "Is its cooling-off waiting time shorter?",
    "question2At": 158.9,
    "hold": {
      "start": 160.44,
      "end": 165.44,
      "dur": 5
    },
    "revealAt": 165.74,
    "answer": "No — still 6 years, even after a part term.",
    "aCues": [
      {
        "t": 169.42,
        "text": "Nor can the bank remove the firm early on its own."
      },
      {
        "t": 172.58,
        "text": "Early removal requires prior RBI permission."
      }
    ],
    "answerTone": "coral"
  }
];
