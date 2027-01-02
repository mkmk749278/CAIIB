window.ABM_C25_CHAPTERS = window.ABM_C25_CHAPTERS || {};
window.ABM_C25_CHAPTERS[4] = [
  {
    "t0": 992.38,
    "kind": "cards",
    "heading": "Practice Case: Dudhganga Bank, Balapur",
    "cards": [
      {
        "t": 992.6,
        "label": "The Branch",
        "body": "Dudhganga Commercial Bank",
        "body2": "Sulochana (BM) · Bajirao (CO)",
        "body2At": 997.5,
        "tone": "gold"
      },
      {
        "t": 1002.6,
        "label": "Gajanan Mills",
        "body": "TL ₹80L (NPA 18m) · CC ₹20L",
        "body2": "Security ₹50L · ECGC 50%",
        "body2At": 1011,
        "body3": "CC ₹20L is perfectly regular",
        "body3At": 1016,
        "tone": "teal"
      },
      {
        "t": 1018.8,
        "label": "Other Loan",
        "body": "Bad loan of ₹50 lakh",
        "body2": "Security now worth only ₹4 lakh",
        "body2At": 1022.4,
        "tone": "coral"
      }
    ],
    "foot": {
      "t": 1005.8,
      "text": "Term Loan ₹80L became NPA 18 months ago",
      "tone": "coral"
    }
  },
  {
    "t0": 1026.8,
    "kind": "question",
    "heading": "Case Q1: Asset Class of Both Loans",
    "question": "In which class are the two loans of Gajanan Mills?",
    "hold": {
      "start": 1030.184,
      "end": 1040.184,
      "dur": 10
    },
    "revealAt": 1040.42,
    "answer": "Both are Doubtful — Year 1 (D1)",
    "aCues": [
      {
        "t": 1043.6,
        "text": "12m Sub-standard + 6m = Doubtful Year 1 (D1)"
      },
      {
        "t": 1047.6,
        "text": "Regular CC also D1 — borrower-wise classification"
      }
    ],
    "answerTone": "coral"
  },
  {
    "t0": 1051,
    "kind": "question",
    "heading": "Case Q2: ECGC Cover on Term Loan",
    "question": "TL ₹80L · Security ₹50L · 50% ECGC — how much does ECGC take?",
    "hold": {
      "start": 1055.084,
      "end": 1070.084,
      "dur": 15
    },
    "revealAt": 1070.3,
    "answer": "₹15 lakh",
    "aCues": [
      {
        "t": 1070.6,
        "text": "Balance after security: ₹80L − ₹50L = ₹30L"
      },
      {
        "t": 1072.6,
        "text": "ECGC takes 50% of ₹30L = ₹15 lakh"
      }
    ],
    "answerTone": "teal"
  },
  {
    "t0": 1075.4,
    "kind": "question",
    "heading": "Case Q3: Provision on the Term Loan",
    "question": "D1 (25%) · Security ₹50L · Net uncovered ₹15L — provision?",
    "hold": {
      "start": 1078.624,
      "end": 1103.624,
      "dur": 25
    },
    "revealAt": 1103.84,
    "answer": "₹27.5 lakh",
    "aCues": [
      {
        "t": 1104.3,
        "text": "Covered: 25% of ₹50L = ₹12.5 lakh"
      },
      {
        "t": 1108.3,
        "text": "Plus uncovered ₹15L in full"
      },
      {
        "t": 1110.8,
        "text": "Total Provision: ₹12.5L + ₹15L = ₹27.5 lakh"
      }
    ],
    "answerTone": "teal"
  },
  {
    "t0": 1112.9,
    "kind": "question",
    "heading": "Case Q4: Partial Payment Upgrade?",
    "question": "Owner pays 6 months of old EMIs tomorrow",
    "question2": "Some overdue balance still remains",
    "question2At": 1117.9,
    "question3": "Can Bajirao upgrade the account to Standard?",
    "question3At": 1120.2,
    "hold": {
      "start": 1121.924,
      "end": 1127.924,
      "dur": 6
    },
    "revealAt": 1128.14,
    "answer": "No — remains NPA",
    "aCues": [
      {
        "t": 1129.2,
        "text": "No — ALL arrears must be cleared in BOTH loans"
      }
    ],
    "answerTone": "coral"
  },
  {
    "t0": 1131.48,
    "kind": "question",
    "heading": "Case Q5: Eroded Security Loan",
    "question": "Other bad loan ₹50 lakh · Security now worth ₹4 lakh",
    "question2": "Which asset class, and how much provision?",
    "question2At": 1137.1,
    "hold": {
      "start": 1138.904,
      "end": 1153.904,
      "dur": 15
    },
    "revealAt": 1154.18,
    "answer": "Loss Asset — ₹50 lakh (100%)",
    "aCues": [
      {
        "t": 1154.5,
        "text": "₹4L / ₹50L = 8% (below 10% threshold)"
      },
      {
        "t": 1157.8,
        "text": "Loss Asset → 100% provision = ₹50 lakh"
      }
    ],
    "answerTone": "coral"
  },
  {
    "t0": 1161.88,
    "kind": "question",
    "heading": "From Memory: Three Quick Checks",
    "question": "Recall from memory — three questions",
    "question2": "1. Which SMA step does Cash Credit skip?",
    "question2At": 1163.8,
    "question3": "2. What must a borrower pay to turn Standard again?",
    "question3At": 1167,
    "question4": "3. D2–D3 provision rates: covered vs uncovered?",
    "question4At": 1170.4,
    "hold": {
      "start": 1175.604,
      "end": 1193.604,
      "dur": 18
    },
    "revealAt": 1193.74,
    "answer": "1. SMA-0 · 2. All arrears, all loans · 3. 40% / 100%",
    "aCues": [
      {
        "t": 1195.4,
        "text": "1. SMA-0 · 2. All arrears across all loans"
      },
      {
        "t": 1198,
        "text": "1. SMA-0 · 2. All arrears · 3. 40% covered / 100% uncovered"
      }
    ],
    "answerTone": "teal"
  },
  {
    "t0": 1201.6,
    "kind": "mindMap",
    "heading": "IRAC Rules at a Glance",
    "hubTitle": "IRAC Rules",
    "doneAt": 1206,
    "branches": [
      {
        "t": 1201.6,
        "label": "SMA & NPA",
        "body": "30 / 60 / 90d · CC no SMA-0",
        "tone": "teal"
      },
      {
        "t": 1202.2,
        "label": "Borrower Rule",
        "body": "All loans NPA · clear all",
        "tone": "coral"
      },
      {
        "t": 1203.8,
        "label": "Provisions",
        "body": "15% · 25/40/100% · 100% open",
        "tone": "gold"
      },
      {
        "t": 1204.6,
        "label": "Guarantees",
        "body": "Security first, then cover",
        "tone": "teal"
      }
    ],
    "center": "IRAC Rules"
  },
  {
    "t0": 1206.1,
    "kind": "safeEnd",
    "title": "Next Question to Carry",
    "body": "What if a borrower can pay — and refuses?",
    "cues": [
      {
        "t": 1206.8,
        "text": "Has the money, yet simply does not pay?"
      },
      {
        "t": 1210.4,
        "text": "Or quietly diverted our loan to buy flats?"
      }
    ],
    "tone": "gold",
    "hold": {
      "start": 1213.994,
      "end": 1215.994,
      "dur": 2
    }
  },
  {
    "t0": 1216.2,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 1219.5,
    "tone": "gold"
  }
];
