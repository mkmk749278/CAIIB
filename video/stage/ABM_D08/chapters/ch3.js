// ABM_D08 — Chapter 3: Tester 3 (Credit Audit / LRM), Tester 4 (Legal Audit) & Culture of Compliance
(function () {
  window.ABM_D08_CHAPTERS = window.ABM_D08_CHAPTERS || {};
window.ABM_D08_CHAPTERS[3] = [
  {
    "id": "s13_credit_audit",
    "kind": "list",
    "t0": 356.62,
    "t1": 403.3,
    "heading": "Tester 3: Credit Audit (Loan Review Mechanism)",
    "items": [
      {
        "t": 356.62,
        "text": "Independent review of big loans after sanction (Loan Review Mechanism)",
        "text2": "Checks 3 things: loan policy, sanction terms, early warning signs",
        "text2At": 369.6,
        "tone": "gold"
      },
      {
        "t": 378.8,
        "text": "Timing: 3–6 months after new/renewed sanction (largest within 3 months)",
        "tone": "teal"
      },
      {
        "t": 388.22,
        "text": "Scope: 100% of large loans + random 5–10% sample of small loans",
        "text2": "Reads all big loans; random 5–10% sample of small ones",
        "text2At": 390.38,
        "tone": "neutral"
      },
      {
        "t": 395.22,
        "text": "Review cycle by risk: High 3 months · Average 6 months · Low 1 year",
        "text2": "High risk: 3m · Average risk: 6m · Low risk: yearly",
        "text2At": 397.84,
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 359.52,
      "text": "Independent officer re-opens big loan files after sanction",
      "text2": "3 checks: policy, sanction conditions & early trouble signs",
      "text2At": 373.6,
      "tone": "gold"
    }
  },
  {
    "id": "s14_q_factory_visit",
    "kind": "question",
    "t0": 403.3,
    "t1": 416.98,
    "heading": "Where Does the Credit Auditor Sit?",
    "question": "Must the credit auditor visit the borrower’s factory?",
    "hold": {
      "start": 406.74,
      "end": 410.74,
      "dur": 4
    },
    "revealAt": 410.98,
    "answer": "No — he sits in the branch with the loan files.",
    "aCues": [
      {
        "t": 414.12,
        "text": "Visiting the factory is somebody else’s work."
      }
    ],
    "answerTone": "teal"
  },
  {
    "id": "s15_q_court_case",
    "kind": "question",
    "t0": 416.98,
    "t1": 437.92,
    "heading": "Exam Trap · Credit Audit vs Recovery",
    "question": "Statement: \"Credit audit finds early warning signs, and then starts the court case.\"",
    "question2": "Which half is wrong?",
    "question2At": 424.46,
    "hold": {
      "start": 425.52,
      "end": 431.52,
      "dur": 6
    },
    "revealAt": 431.68,
    "answer": "The second half — he writes his report and goes home.",
    "aCues": [
      {
        "t": 435.02,
        "text": "Court cases are the work of the recovery team."
      }
    ],
    "answerTone": "coral"
  },
  {
    "id": "s16_legal_audit",
    "kind": "cards",
    "t0": 437.92,
    "t1": 480.6,
    "heading": "Tester 4: Legal Audit of Title Deeds",
    "cards": [
      {
        "t": 437.92,
        "label": "Title Deeds",
        "body": "Lawyer checks property title deeds to prevent false deeds",
        "body2": "Mandatory for all loans >= ₹5 crore (re-checked repeatedly)",
        "body2At": 447.52,
        "body3": "Re-checked until the loan is fully repaid",
        "body3At": 474.28,
        "tone": "gold"
      },
      {
        "t": 452.92,
        "label": "Quarterly Note",
        "body": "Quarterly status report to Board / ACB",
        "body2": "Shows deeds due, deeds checked & irregularities found",
        "body2At": 459.54,
        "tone": "teal"
      },
      {
        "t": 463.34,
        "label": "₹5 Cr Trap",
        "body": "Legal audit: ₹5 crore is fixed by RBI",
        "body2": "Credit audit: threshold is fixed by each bank’s Board (often ₹5 cr)",
        "body2At": 467.82,
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 445,
      "text": "RBI fears false title deeds — periodic re-verification required",
      "text2": "Continues until the loan is fully repaid",
      "text2At": 478,
      "tone": "gold"
    }
  },
  {
    "id": "s17_boring_bank",
    "kind": "list",
    "t0": 480.6,
    "t1": 505.68,
    "heading": "A Well-Run Bank Looks \"Boring\"",
    "items": [
      {
        "t": 480.6,
        "text": "Tenzin: how does a bank look where all this works? — Sunanda: \"Boring\"",
        "text2": "Nobody runs around the evening before an inspection",
        "text2At": 490.32,
        "tone": "teal"
      },
      {
        "t": 493.38,
        "text": "New products go to Compliance BEFORE launch, not after",
        "tone": "gold"
      },
      {
        "t": 497.58,
        "text": "Top management follows the rules themselves",
        "tone": "gold"
      },
      {
        "t": 500.28,
        "text": "A clerk who makes a mistake reports it at 11 AM, not 3 months later",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 484.18,
      "text": "Culture of compliance: calm, proactive, transparent",
      "tone": "teal"
    }
  }
];
