window.C02B_CHAPTERS = window.C02B_CHAPTERS || {};
window.C02B_CHAPTERS[4] = [
  {
    "t0": 645.18,
    "kind": "list",
    "heading": "Linked Desk Case · Given",
    "cols": 2,
    "items": [
      {
        "t": 649.62,
        "text": "Friday evening · Short cash",
        "text2": "NDTL: ₹36,000 crore",
        "text2At": 657.02,
        "tone": "gold"
      },
      {
        "t": 659.28,
        "text": "Repo 6% · SDF 5.75% · MSF 6.25%",
        "tone": "teal"
      },
      {
        "t": 664.8,
        "text": "VRR Bid: ₹500 cr @ 6.05%",
        "text2": "Cut-off 6.05% · 40% pro-rata",
        "text2At": 672.24,
        "tone": "gold"
      },
      {
        "t": 677.66,
        "text": "Need: ₹900 cr · 0 excess SLR",
        "tone": "coral"
      }
    ]
  },
  {
    "t0": 684.44,
    "kind": "calcSum",
    "heading": "Step 1 · Morning VRR Allotment",
    "given": {
      "t": 684.44,
      "text": "Bid ₹500 cr @ 6.05% · 40% pro-rata"
    },
    "steps": [
      {
        "t": 698.685,
        "text": "500 × 0.40 = ₹200 crore",
        "tone": "gold"
      },
      {
        "t": 703.28,
        "text": "Rate: 6.05% (own bid)",
        "tone": "teal"
      }
    ],
    "hold": {
      "start": 690.46,
      "end": 698.46,
      "dur": 8.0,
      "pauseSign": true
    }
  },
  {
    "t0": 705.864,
    "kind": "calcSum",
    "heading": "Step 2 · Max MSF & Uncovered Gap",
    "given": {
      "t": 705.864,
      "text": "NDTL ₹36,000 cr · Need ₹900 cr"
    },
    "prompt": {
      "t": 716.764,
      "until": 731.644,
      "text": "Max 2% MSF & uncovered gap = ?"
    },
    "steps": [
      {
        "t": 731.644,
        "text": "Max MSF: 36,000 × 0.02 = ₹720 cr",
        "tone": "gold"
      },
      {
        "t": 737.444,
        "text": "Uncovered: 900 − 720 = ₹180 cr",
        "tone": "teal"
      }
    ],
    "foot": {
      "t": 743.784,
      "text": "Trap: 3% dip = ₹1,080 cr hides gap",
      "tone": "coral"
    },
    "hold": {
      "start": 719.374,
      "end": 731.374,
      "dur": 12.0,
      "pauseSign": true
    }
  },
  {
    "t0": 749.484,
    "kind": "calcSum",
    "heading": "Step 3 · Overnight MSF Interest",
    "given": {
      "t": 749.484,
      "text": "₹720 cr · MSF 6.25% · 1 night"
    },
    "prompt": {
      "t": 759.824,
      "until": 775.364,
      "text": "1-night interest in ₹ lakh = ?"
    },
    "steps": [
      {
        "t": 775.364,
        "text": "₹720 cr = 72,000 lakh",
        "tone": "neutral"
      },
      {
        "t": 779.164,
        "text": "72,000 × 0.0625 ÷ 365",
        "tone": "neutral"
      },
      {
        "t": 785.284,
        "text": "= ₹12.33 lakh",
        "tone": "gold"
      }
    ],
    "calc": {
      "t": 779.164,
      "maxDecimals": 2,
      "presses": [
        {
          "t": 779.224,
          "k": "7"
        },
        {
          "t": 779.489,
          "k": "2"
        },
        {
          "t": 779.754,
          "k": "0"
        },
        {
          "t": 780.019,
          "k": "0"
        },
        {
          "t": 780.284,
          "k": "0"
        },
        {
          "t": 780.384,
          "k": "×"
        },
        {
          "t": 780.664,
          "k": "0"
        },
        {
          "t": 780.984,
          "k": "."
        },
        {
          "t": 781.304,
          "k": "0"
        },
        {
          "t": 781.623,
          "k": "6"
        },
        {
          "t": 781.943,
          "k": "2"
        },
        {
          "t": 782.263,
          "k": "5"
        },
        {
          "t": 782.684,
          "k": "÷"
        },
        {
          "t": 783.684,
          "k": "3"
        },
        {
          "t": 784.101,
          "k": "6"
        },
        {
          "t": 784.519,
          "k": "5"
        },
        {
          "t": 785.284,
          "k": "="
        }
      ]
    },
    "foot": {
      "t": 793.844,
      "text": "Trap: 6% repo gives ₹11.84 lakh",
      "tone": "coral"
    },
    "hold": {
      "start": 763.044,
      "end": 775.044,
      "dur": 12.0,
      "pauseSign": true
    }
  }
];
