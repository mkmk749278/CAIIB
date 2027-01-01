window.ABM_A09_CHAPTERS = window.ABM_A09_CHAPTERS || {};
window.ABM_A09_CHAPTERS[6] = [
  {
    "t0": 1912.57,
    "kind": "question",
    "heading": "Quick Point 1 of 6: Probability Fence",
    "question": "A spreadsheet shows recovery probability = 1.25. Can that ever be valid?",
    "hold": {
      "start": 1924.53,
      "end": 1929.53
    },
    "revealAt": 1929.81,
    "answer": "No — probability must lie between 0 and 1 inclusive",
    "answerTone": "coral"
  },
  {
    "t0": 1940.45,
    "kind": "question",
    "heading": "Quick Point 2 of 6: Classical Chance",
    "question": "10 spare lamps in a storeroom, 3 ready to use. Pick 1 at random. P(working)?",
    "hold": {
      "start": 1949.59,
      "end": 1954.59
    },
    "revealAt": 1954.83,
    "answer": "3 ÷ 10 = 0.30 (30%)",
    "answerTone": "gold"
  },
  {
    "t0": 1958.61,
    "kind": "question",
    "heading": "Quick Point 3 of 6: Empirical Frequency",
    "question": "Die rolled 30 times, number 4 appears 6 times. Empirical relative frequency?",
    "hold": {
      "start": 1970.25,
      "end": 1975.25
    },
    "revealAt": 1975.25,
    "answer": "6 ÷ 30 = 0.20 (1/5)",
    "answerTone": "gold"
  },
  {
    "t0": 1980.89,
    "kind": "question",
    "heading": "Quick Point 4 of 6: Order Matters",
    "question": "Appoint President & Vice President from 6 managers. Permutations or Combinations? How many?",
    "hold": {
      "start": 1992.03,
      "end": 1999.03
    },
    "revealAt": 1999.25,
    "answer": "Permutations (distinct posts): 6 × 5 = 30 ways",
    "answerTone": "gold"
  },
  {
    "t0": 2005.93,
    "kind": "question",
    "heading": "Quick Point 5 of 6: Best-Case Counting Check",
    "question": "10 bulbs (4 working, 6 defective). Test 3/day & replace defectives. Best case after 4 days?",
    "hold": {
      "start": 2029.53,
      "end": 2047.53
    },
    "revealAt": 2047.75,
    "answer": "All 10 bulbs working (Day 1 → 7 · Day 2 → 10)",
    "answerTone": "gold",
    "subBeats": [
      {
        "t": 2017.35,
        "text": "Replace any defective bulbs found, return all 3",
        "tone": "teal"
      },
      {
        "t": 2051.25,
        "text": "Days 3 and 4 stay at 10 working bulbs",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 2062.55,
    "kind": "question",
    "heading": "Quick Point 6 of 6: Bayes' Terms",
    "question": "40% before NPA alert → 62.5% after NPA alert. What are the two technical names?",
    "hold": {
      "start": 2081.21,
      "end": 2088.21
    },
    "revealAt": 2088.21,
    "answer": "Prior probability (40%) → Posterior probability (62.5%)",
    "answerTone": "gold",
    "subBeats": [
      {
        "t": 2070.17,
        "text": "Bayes' Theorem updates 40% to 62.5%",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 2095.17,
    "kind": "mindMap",
    "heading": "Probability Mind Map — Four Core Rules",
    "center": "Probability",
    "readyAt": 2095.17,
    "doneAt": 2121.45,
    "hold": {
      "start": 2097.45,
      "end": 2109.45
    },
    "branches": [
      {
        "t": 2109.73,
        "label": "Addition Rule",
        "body": "OR adds & trims overlap",
        "tone": "gold"
      },
      {
        "t": 2113.31,
        "label": "Multiplication Rule",
        "body": "AND multiplies chances",
        "tone": "teal"
      },
      {
        "t": 2115.49,
        "label": "Complement Rule",
        "body": "1 − P(None) for at least one",
        "tone": "gold"
      },
      {
        "t": 2117.91,
        "label": "Bayes' Theorem",
        "body": "Update odds via 1,000-loan tree",
        "tone": "teal"
      }
    ],
    "subBeats": [
      {
        "t": 2121.45,
        "text": "Desk habit: sketch a 1,000-loan tree for NPA splits",
        "tone": "gold"
      },
      {
        "t": 2129.22,
        "text": "Check bad-loan rates before blaming volume",
        "tone": "teal"
      }
    ]
  },
  {
    "t0": 2136.09,
    "kind": "safeEnd",
    "title": "Next Class Preview",
    "body": "Random Variables, Expected Value & Probability Distributions",
    "body2": "From single chances to expected rupees",
    "body2At": 2146.85,
    "tone": "teal"
  },
  {
    "t0": 2150.37,
    "kind": "safeEnd",
    "isBrand": true,
    "sub2At": 2153.37,
    "tone": "gold"
  }
];
