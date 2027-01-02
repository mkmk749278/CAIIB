window.ABM_A18_CHAPTERS = window.ABM_A18_CHAPTERS || {};
window.ABM_A18_CHAPTERS[1] = [
  {
    "kind": "question",
    "heading": "Homework Check: Backwards CI",
    "question": "Today: do two columns move together?",
    "question2": "First, the homework",
    "question2At": 10.5,
    "question3": "95% interval: ₹38 lakh to ₹46 lakh",
    "question3At": 16.18,
    "hold": {
      "start": 29.71,
      "end": 36.71,
      "dur": 7.0
    },
    "revealAt": 37.1,
    "answer": "Mean = (38 + 46) / 2 = ₹42 lakh",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 47.22,
        "text": "Margin of Error = (46 − 38) / 2 = ₹4 lakh"
      },
      {
        "t": 56.12,
        "text": "42 ± 4 gives 38 to 46 lakh"
      }
    ],
    "t0": 0,
    "t1": 65.44,
    "question4": "Mean and margin of error?",
    "question4At": 24.06
  },
  {
    "kind": "cards",
    "heading": "Gomti Bank, Lucknow — Two Columns",
    "cards": [
      {
        "t": 65.44,
        "label": "",
        "big": "Column X",
        "tone": "gold",
        "sub": "Kalpana sends 5 months of data",
        "sub2": "Monthly local marketing spend (₹lakh)",
        "sub2At": 70.36,
        "sub3": "First measure the link cleanly",
        "sub3At": 95.0
      },
      {
        "t": 75.66,
        "label": "",
        "big": "Column Y",
        "tone": "teal",
        "sub": "New retail deposits (₹crore)",
        "sub2": "More spend, more deposits: true?",
        "sub2At": 80.8,
        "sub3": "Measure via dots, r, ranks, and r²",
        "sub3At": 105.06
      }
    ],
    "t0": 65.44,
    "t1": 119.78
  },
  {
    "kind": "scatter",
    "heading": "Plot the Dots First",
    "t0": 119.78,
    "t1": 152.0,
    "steps": [
      {
        "t": 121,
        "text": "Always look at the dots first",
        "tone": "gold"
      },
      {
        "t": 124,
        "text": "X across:\nmarketing spend",
        "tone": "teal"
      },
      {
        "t": 129.5,
        "text": "Y up: new deposits",
        "tone": "teal"
      },
      {
        "t": 141,
        "text": "Five months, five dots",
        "tone": "gold"
      }
    ],
    "scatter": {
      "t": 119.78,
      "sets": [
        {
          "t": 135,
          "pts": [
            [
              0.1,
              0.12
            ],
            [
              0.3,
              0.28
            ],
            [
              0.5,
              0.54
            ],
            [
              0.7,
              0.7
            ],
            [
              0.9,
              0.93
            ]
          ],
          "tone": "teal",
          "step": 1.4
        }
      ],
      "x": "X: marketing spend",
      "y": "Y: new deposits"
    }
  },
  {
    "kind": "scatter",
    "heading": "1. Direction: Which Way Do They Go?",
    "t0": 152.0,
    "t1": 168.3,
    "steps": [
      {
        "t": 154.5,
        "text": "Climbing dots: positive link",
        "tone": "teal"
      },
      {
        "t": 162.3,
        "text": "Falling dots: negative link",
        "tone": "coral"
      }
    ],
    "scatter": {
      "t": 152.0,
      "sets": [
        {
          "t": 153.5,
          "pts": [
            [
              0.08,
              0.1
            ],
            [
              0.2,
              0.24
            ],
            [
              0.3,
              0.27
            ],
            [
              0.42,
              0.45
            ],
            [
              0.55,
              0.52
            ],
            [
              0.66,
              0.69
            ],
            [
              0.78,
              0.75
            ],
            [
              0.92,
              0.93
            ]
          ],
          "tone": "teal",
          "to": 162.2
        },
        {
          "t": 162.2,
          "pts": [
            [
              0.08,
              0.9
            ],
            [
              0.2,
              0.76
            ],
            [
              0.3,
              0.73
            ],
            [
              0.42,
              0.55
            ],
            [
              0.55,
              0.48
            ],
            [
              0.66,
              0.31000000000000005
            ],
            [
              0.78,
              0.25
            ],
            [
              0.92,
              0.06999999999999995
            ]
          ],
          "tone": "coral"
        }
      ],
      "x": "X",
      "y": "Y"
    }
  },
  {
    "kind": "scatter",
    "heading": "2. Strength: How Tight Is the Band?",
    "t0": 168.3,
    "t1": 194.5,
    "steps": [
      {
        "t": 170,
        "text": "Narrow line: strong link",
        "tone": "teal"
      },
      {
        "t": 176,
        "text": "Wide, loose cloud: weak link",
        "tone": "gold"
      },
      {
        "t": 185,
        "text": "Flat line: no relationship",
        "tone": "coral"
      }
    ],
    "scatter": {
      "t": 168.3,
      "sets": [
        {
          "t": 170,
          "pts": [
            [
              0.08,
              0.1
            ],
            [
              0.2,
              0.24
            ],
            [
              0.3,
              0.27
            ],
            [
              0.42,
              0.45
            ],
            [
              0.55,
              0.52
            ],
            [
              0.66,
              0.69
            ],
            [
              0.78,
              0.75
            ],
            [
              0.92,
              0.93
            ]
          ],
          "tone": "teal",
          "to": 175.5,
          "line": [
            0.02,
            0.05,
            0.98,
            0.98
          ]
        },
        {
          "t": 175.6,
          "pts": [
            [
              0.1,
              0.35
            ],
            [
              0.18,
              0.7
            ],
            [
              0.28,
              0.15
            ],
            [
              0.35,
              0.55
            ],
            [
              0.45,
              0.85
            ],
            [
              0.5,
              0.3
            ],
            [
              0.6,
              0.62
            ],
            [
              0.68,
              0.2
            ],
            [
              0.75,
              0.9
            ],
            [
              0.85,
              0.5
            ],
            [
              0.92,
              0.78
            ],
            [
              0.4,
              0.1
            ]
          ],
          "tone": "gold",
          "to": 183.5
        },
        {
          "t": 183.6,
          "pts": [
            [
              0.1,
              0.45
            ],
            [
              0.2,
              0.45
            ],
            [
              0.3,
              0.45
            ],
            [
              0.4,
              0.45
            ],
            [
              0.5,
              0.45
            ],
            [
              0.6,
              0.45
            ],
            [
              0.7,
              0.45
            ],
            [
              0.8,
              0.45
            ],
            [
              0.9,
              0.45
            ]
          ],
          "tone": "coral"
        }
      ],
      "x": "X",
      "y": "Y"
    }
  },
  {
    "kind": "scatter",
    "heading": "3. Shape: Line or Curve?",
    "t0": 194.5,
    "t1": 223.0,
    "steps": [
      {
        "t": 196,
        "text": "Straight line, or a curve?",
        "tone": "gold"
      },
      {
        "t": 213,
        "text": "U-shape: a clear, strong pattern",
        "tone": "teal"
      },
      {
        "t": 217,
        "text": "Yet r comes out near zero",
        "tone": "coral"
      },
      {
        "t": 220.5,
        "text": "The two halves cancel",
        "tone": "gold"
      }
    ],
    "scatter": {
      "t": 194.5,
      "sets": [
        {
          "t": 203,
          "pts": [
            [
              0.1,
              0.644
            ],
            [
              0.2,
              0.406
            ],
            [
              0.3,
              0.236
            ],
            [
              0.4,
              0.134
            ],
            [
              0.5,
              0.1
            ],
            [
              0.6,
              0.134
            ],
            [
              0.7,
              0.236
            ],
            [
              0.8,
              0.406
            ],
            [
              0.9,
              0.644
            ]
          ],
          "tone": "teal",
          "step": 0.9
        }
      ],
      "x": "X",
      "y": "Y"
    }
  },
  {
    "kind": "scatter",
    "heading": "4. Outliers: One Stray Dot",
    "t0": 223.0,
    "t1": 248.0,
    "steps": [
      {
        "t": 226,
        "text": "One dot far from the rest",
        "tone": "coral"
      },
      {
        "t": 230,
        "text": "It drags r sharply up or down",
        "tone": "gold"
      },
      {
        "t": 239.5,
        "text": "Plot the dots before any key",
        "tone": "teal"
      },
      {
        "t": 243,
        "text": "A tight U still scores near 0",
        "tone": "gold"
      }
    ],
    "scatter": {
      "t": 223.0,
      "sets": [
        {
          "t": 223.3,
          "pts": [
            [
              0.1,
              0.2
            ],
            [
              0.17,
              0.33
            ],
            [
              0.25,
              0.22
            ],
            [
              0.3,
              0.4
            ],
            [
              0.38,
              0.3
            ],
            [
              0.2,
              0.12
            ]
          ],
          "tone": "teal"
        },
        {
          "t": 226,
          "pts": [
            [
              0.9,
              0.95,
              1
            ]
          ],
          "tone": "teal"
        }
      ],
      "x": "X",
      "y": "Y"
    }
  },
  {
    "kind": "question",
    "heading": "Quick Check: Open Counters vs Wait Time",
    "question": "Y = customer wait time; X = open teller counters",
    "question2": "Dots fall in a tight band, top-left to bottom-right",
    "question2At": 256.94,
    "question3": "Direction? Strength?",
    "question3At": 260.56,
    "hold": {
      "start": 264.21,
      "end": 269.21,
      "dur": 5.0
    },
    "revealAt": 269.39,
    "answer": "Strong negative linear link",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 271.92,
        "text": "More counters → wait time drops steadily"
      }
    ],
    "t0": 248.0,
    "t1": 291.12
  },
  {
    "kind": "list",
    "heading": "Four Rules of Pearson Correlation (r)",
    "items": [
      {
        "t": 291.12,
        "text": "Pearson r: product-moment correlation",
        "tone": "gold"
      },
      {
        "t": 303.96,
        "text": "1. Always −1 ≤ r ≤ +1 (+1.2 is impossible)",
        "tone": "teal"
      },
      {
        "t": 317.22,
        "text": "+1 rising, −1 falling, 0 no linear link",
        "tone": "coral"
      },
      {
        "t": 332.36,
        "text": "2. Unit-free; 3. Symmetric r(X,Y) = r(Y,X)",
        "tone": "gold"
      }
    ],
    "t0": 291.12,
    "t1": 352.84
  },
  {
    "kind": "list",
    "heading": "Rule 4 & Notebook Reminder",
    "items": [
      {
        "t": 352.84,
        "text": "Correlation NEVER proves causation",
        "tone": "gold"
      },
      {
        "t": 357.18,
        "text": "Third factor (festive season) can push both",
        "tone": "teal"
      },
      {
        "t": 369.16,
        "text": "Keep: −1 ≤ r ≤ +1, and correlation ≠ cause",
        "tone": "coral"
      }
    ],
    "t0": 352.84,
    "t1": 386.4
  },
  {
    "kind": "table",
    "heading": "Lucknow, 5 Months: Row by Row",
    "t0": 386.4,
    "t1": 462.44,
    "head": [
      "Month",
      "1",
      "2",
      "3",
      "4",
      "5",
      "Total"
    ],
    "rows": [
      {
        "t": 386.4,
        "tone": "gold",
        "cells": [
          "X (₹lakh)",
          "2",
          "4",
          "6",
          "8",
          "10",
          [
            397,
            "30"
          ]
        ]
      },
      {
        "t": 387.6,
        "tone": "gold",
        "cells": [
          "Y (₹crore)",
          "10",
          "13",
          "18",
          "21",
          "28",
          [
            406,
            "90"
          ]
        ]
      },
      {
        "t": 420,
        "tone": "teal",
        "cells": [
          "dx = X − 6",
          "−4",
          "−2",
          "0",
          "2",
          "4",
          ""
        ]
      },
      {
        "t": 425.3,
        "tone": "teal",
        "cells": [
          "dy = Y − 18",
          "−8",
          "−5",
          "0",
          "3",
          "10",
          ""
        ]
      },
      {
        "t": 439.5,
        "tone": "gold",
        "cells": [
          "dx²",
          "16",
          "4",
          "0",
          "4",
          "16",
          [
            445,
            "40"
          ]
        ]
      },
      {
        "t": 446,
        "tone": "gold",
        "cells": [
          "dy²",
          "64",
          "25",
          "0",
          "9",
          "100",
          [
            451,
            "198"
          ]
        ]
      },
      {
        "t": 453,
        "tone": "coral",
        "cells": [
          "dx × dy",
          "32",
          "10",
          "0",
          "6",
          "40",
          [
            460.3,
            "88"
          ]
        ]
      }
    ]
  },
  {
    "kind": "calcSum",
    "heading": "Lucknow 5 Months — Computing Pearson r",
    "given": {
      "t": 462.44,
      "text": "Σdx² = 40, Σdy² = 198, Σdx·dy = 88"
    },
    "steps": [
      {
        "t": 466.88,
        "text": "40 × 198 = 7,920",
        "tone": "teal"
      },
      {
        "t": 474.1,
        "text": "√7,920 = 88.9944",
        "tone": "teal"
      },
      {
        "t": 477.2,
        "text": "r = 88 / 88.9944 = +0.9888",
        "tone": "teal"
      },
      {
        "t": 489.84,
        "text": "Very strong positive linear correlation",
        "tone": "gold"
      }
    ],
    "t0": 462.44,
    "t1": 507.58
  },
  {
    "kind": "question",
    "heading": "Your Turn: Training Hours vs Complaints",
    "question": "X (training hrs): 1, 2, 3, 4, 5",
    "question2": "Y (complaints): 10, 9, 6, 4, 1",
    "question2At": 512.66,
    "question3": "Find r by the deviation method",
    "question3At": 518.52,
    "hold": {
      "start": 527.63,
      "end": 552.63,
      "dur": 25.0
    },
    "revealAt": 555.22,
    "answer": "x̄ = 15/5 = 3; ȳ = 30/5 = 6",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 563.76,
        "text": "dx: −2..+2; dy: +4..−5 (opposite → −r)"
      },
      {
        "t": 581.74,
        "text": "Σdx² = 10; Σdy² = 54; Σdx·dy = −23"
      },
      {
        "t": 594.36,
        "text": "√(10 × 54) = √540 = 23.2379"
      },
      {
        "t": 603.34,
        "text": "r = −23 / 23.2379 = −0.9898 (strong −)"
      }
    ],
    "t0": 507.58,
    "t1": 622.42
  },
  {
    "kind": "calcSum",
    "heading": "Shortcut 1: From Covariance & Two SDs",
    "given": {
      "t": 651.4,
      "text": "Cov(X,Y) = 18, σx = 5, σy = 4.5"
    },
    "steps": [
      {
        "t": 622.42,
        "text": "Shortcut 1: r = Cov(X,Y) / (σx × σy)",
        "tone": "teal"
      },
      {
        "t": 663.02,
        "text": "5 × 4.5 = 22.5",
        "tone": "teal"
      },
      {
        "t": 666.82,
        "text": "r = 18 / 22.5 = +0.80",
        "tone": "teal"
      },
      {
        "t": 685.94,
        "text": "Check: |Cov| > σx·σy is impossible",
        "tone": "gold"
      }
    ],
    "t0": 622.42,
    "t1": 693.58
  },
  {
    "kind": "question",
    "heading": "Your Turn: Pearson r from Covariance",
    "question": "Cov(X,Y) = −12.6, σx = 3.5, σy = 6",
    "question2": "Compute Pearson r",
    "question2At": 702.56,
    "hold": {
      "start": 704.031,
      "end": 714.03,
      "dur": 10.0
    },
    "revealAt": 714.3,
    "answer": "3.5 × 6 = 21",
    "answerTone": "gold",
    "aCues": [
      {
        "t": 717.62,
        "text": "r = −12.6 / 21 = −0.60 (mod-strong −)"
      }
    ],
    "t0": 693.58,
    "t1": 730.8
  },
  {
    "kind": "question",
    "heading": "Finding Covariance (Forward & Backwards)",
    "question": "Lucknow: Σdx·dy = 88 → Cov = 88/5 = 17.6",
    "question2": "Sample Cov divides by (n − 1) = 4 → 22",
    "question2At": 743.02,
    "question3": "Backwards: r = 0.6, σx = 5, σy = 4",
    "question3At": 756.3,
    "question4": "What is the covariance?",
    "question4At": 768.1,
    "hold": {
      "start": 769.431,
      "end": 776.43,
      "dur": 7.0
    },
    "revealAt": 776.72,
    "answer": "Cov = 0.6 × 5 × 4 = 12",
    "answerTone": "gold",
    "t0": 730.8,
    "t1": 795.52
  }
];
