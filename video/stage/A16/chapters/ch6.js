/* A16 Chapter 6: Close — Mr Rao Case, Past-Exam Round, Scheme Map & Homework (918.99 – 1304.3s) */
(function () {
  const UI = window.A16_UI;
  const scenes = window.A16_SCENES;

  // Scene 6.1: Mrs Lakshmi Verdict (918.99 – 933.93s) [N064–N065, HOLD 923.02..927.02]
  scenes.push({
    chapter: 'Close',
    kicker: 'Verdict',
    start: 918.99,
    end: 933.93,
    beats: [927.20],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: 'Opening Call',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Option A', 'All ₹10L?', 'With Gift', 'Option B', 'Not Gift?', 'Friend', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      return {
        kicker: 'All ₹10L ✓',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'LRS', 'All ₹10L ✓', 'Gift OK', 'TCS', 'Nil ✓', '≤₹10L', '#62c79b', '#78bce8'),
        strip: '',
        stripHi: 'sage'
      };
    }
  });

  // Scene 6.2: Mr Rao 3-Step Case (933.93 – 1062.11s) [N061a–N061g, HOLDs 964.38, 999.09, 1043.18]
  scenes.push({
    chapter: 'Close · Case',
    kicker: 'Mr Rao Case',
    start: 933.93,
    end: 1062.11,
    beats: [952.53, 972.77, 986.21, 1009.53, 1018.5, 1029.17, 1051.41],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'FY 2026-27',
          kickerColor: 'sky',
          html: `<div class="row-2">` +
            UI.card('Mr Rao', 'PAN on File', { hi: 'sky' }) +
            UI.card('USD / INR', '84.40 / 84.50', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'South Bank Forex Branch',
          stripHi: 'sky'
        };
      }
      if (s === 1 || (inHold && t < 973.0)) {
        return {
          kicker: 'Step 1 · Jun',
          kickerColor: 'amber',
          html: UI.calcScene('Rate & TCS?', [
            ['Tuition (Own)', '$10,000'],
            ['Quote', '84.40 / 84.50']
          ], 0, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Step 1 ✓',
          kickerColor: 'sage',
          html: UI.calcScene('TCS = Nil', [
            ['Sell @ 84.50', '₹8,45,000'],
            ['Under ₹10L', 'Nil ✓']
          ], 1, 'Nil ✓', 'sage'),
          strip: 'Outflow = Sell @ 84.50',
          stripHi: 'sage'
        };
      }
      if (s === 3 || (inHold && t < 1010.0)) {
        return {
          kicker: 'Step 2 · Sep',
          kickerColor: 'amber',
          html: UI.calcScene('Gift TCS?', [
            ['Jun + Sep', '$10k + $10k'],
            ['Gift (20%)', '@ 84.50']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Step 2 · Total',
          kickerColor: 'sky',
          html: UI.calcScene('Excess', [
            ['Total', '₹16,90,000'],
            ['− ₹10L Free', '₹6,90,000']
          ], 1, '₹6,90,000', 'amber'),
          strip: 'Running Total = ₹16.90L',
          stripHi: 'sky'
        };
      }
      if (s === 5) {
        return {
          kicker: 'Step 2 ✓',
          kickerColor: 'sage',
          html: UI.calcScene('Gift TCS', [
            ['Excess', '₹6,90,000'],
            ['× 20% Gift', '₹1,38,000']
          ], 1, '₹1,38,000', 'sage'),
          strip: '₹6.90L × 20% = ₹1,38,000',
          stripHi: 'sage'
        };
      }
      if (s === 6 || (inHold && t >= 1042.0)) {
        return {
          kicker: 'Step 3 · Jan',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Loan', '$5k', 'TCS?', 'Tour', '₹4L', 'TCS?', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      return {
        kicker: 'Step 3 ✓',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Loan ✓', 'Nil', 'Bank', 'Tour ✓', '₹8k', '2%', '#62c79b', '#e8b05c'),
        strip: '',
        stripHi: 'sage'
      };
    }
  });

  // Scene 6.3: Past-Exam Round Q1–Q3 (1062.11 – 1137.55s) [N065a–N065g, HOLDs 1076.74, 1102.71, 1124.54]
  scenes.push({
    chapter: 'Past-Exam Round',
    kicker: 'Q1 – Q3',
    start: 1062.11,
    end: 1137.55,
    beats: [1066.25, 1080.87, 1084.95, 1107.99, 1110.79, 1129.73],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: '6 Questions',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Past-Exam', '6 Questions', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('Formats', 'Mixed + Typed', { hi: 'sky' }) +
            `</div>`,
          strip: 'Real Exam Forms',
          stripHi: 'amber'
        };
      }
      if (s === 1 || (inHold && t < 1081.0)) {
        return {
          kicker: 'Q1 · Branch',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('NRI in Pune', '$50k · NRE', { hi: 'sky' }) +
            UI.card('Under LRS?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Q1 ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('NRI Client', 'Not Resident', { hi: 'coral' }) +
            UI.card('LRS', 'No ✗', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Residents Only',
          stripHi: 'sage'
        };
      }
      if (s === 3 || (inHold && t < 1108.0)) {
        return {
          kicker: 'Q2 · NOT Correct',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: '1', mid: '$250k', bot: 'Donor', color: '#78bce8', bg: '#173347' },
            { top: '2', mid: 'Cheque', bot: 'E-Pay', color: '#78bce8', bg: '#173347' },
            { top: '3', mid: 'NRE?', bot: 'Credit', color: '#e8b05c', bg: '#3b2d17' }
          ], 3),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Q2 ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('NOT Correct', 'Option 3 ✓', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Correct A/c', 'NRO Only', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Goes to NRO, Never NRE',
          stripHi: 'sage'
        };
      }
      if (s === 5 || (inHold && t >= 1123.0)) {
        return {
          kicker: 'Q3 · Correct?',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Flat', bot: 'Current?', color: '#78bce8', bg: '#173347' },
            { top: '2', mid: 'Bhutan', bot: 'In LRS?', color: '#78bce8', bg: '#173347' },
            { top: '3', mid: 'Lottery', bot: 'Sched I?', color: '#e8b05c', bg: '#3b2d17' }
          ], 3),
          strip: ''
        };
      }
      return {
        kicker: 'Q3 ✓',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('Correct', 'Only 3 ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
          UI.card('1 & 2', 'Cap · No FX', { hi: 'coral', valColor: 'coral' }) +
          `</div>`,
        strip: 'Lottery = Schedule I ✓',
        stripHi: 'sage'
      };
    }
  });

  // Scene 6.4: Past-Exam Round Q4–Q6 (1137.55 – 1209.21s) [N065h–N065m, HOLDs 1148.64, 1170.26, 1191.88]
  scenes.push({
    chapter: 'Past-Exam Round',
    kicker: 'Q4 – Q6',
    start: 1137.55,
    end: 1209.21,
    beats: [1153.81, 1161.47, 1175.53, 1181.86, 1202.07],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 1154.0)) {
        return {
          kicker: 'Q4 · Emigration',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Canada Land', '+$3L Points', { hi: 'coral' }) +
            UI.card('Release?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Q4 ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Points Land', 'No ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Rule', 'Prescribed Only', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Never for Immigration Points',
          stripHi: 'sage'
        };
      }
      if (s === 2 || (inHold && t < 1176.0)) {
        return {
          kicker: 'Q5 · No Options',
          kickerColor: 'amber',
          html: UI.calcScene('Combined?', [
            ['Family', '2 Parents + 1 Minor'],
            ['Each FY', '$250,000']
          ], 0, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Q5 ✓',
          kickerColor: 'sage',
          html: UI.calcScene('Combined', [
            ['3 Residents', 'Minor Included'],
            ['3 × $250k', '$7,50,000']
          ], 1, '$7,50,000', 'sage'),
          strip: 'Minor Gets Full Jar',
          stripHi: 'sage'
        };
      }
      if (s === 4 || (inHold && t >= 1190.0)) {
        return {
          kicker: 'Q6 · No Options',
          kickerColor: 'amber',
          html: UI.calcScene('Limit Left?', [
            ['Sent', '$190,000'],
            ['Brought Back', '$60,000']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Q6 ✓',
        kickerColor: 'sage',
        html: UI.calcScene('Left in FY', [
          ['250k − 190k', '$60,000'],
          ['$60k Back', 'No Refill']
        ], 1, '$60,000', 'sage'),
        strip: 'Returned Funds Never Refill',
        stripHi: 'sage'
      };
    }
  });

  // Scene 6.5: Quick 3 & 4-Node Scheme Map (1209.21 – 1296.85s) [N066–N073, HOLDs 1213.95..1282.24]
  scenes.push({
    chapter: 'Close · Recap',
    kicker: 'Quick 3',
    start: 1209.21,
    end: 1296.85,
    beats: [1217.17, 1223.53, 1236.37, 1240.0, 1247.37, 1260.51, 1274.39, 1286.51],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 1217.5)) {
        return {
          kicker: 'Quick 1',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Foreign Shares', 'Buy Abroad', { hi: 'sky' }) +
            UI.card('Lane?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1 || (inHold && t < 1224.0)) {
        return {
          kicker: 'Quick 2',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Shares', 'Capital ✓', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Schedule II?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2 || (inHold && t < 1236.5)) {
        return {
          kicker: 'Quick 3',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Sched II', 'Ministry ✓', { hi: 'sage', valColor: 'sage' }) +
            UI.card('₹15L Med TCS?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Quick 3 ✓',
          kickerColor: 'sage',
          html: UI.calcScene('Med TCS', [
            ['Excess', '₹5,00,000'],
            ['× 2%', '₹10,000']
          ], 1, '₹10,000', 'sage'),
          strip: '₹10,000 ✓',
          stripHi: 'sage'
        };
      }
      if (s === 4 || (inHold && t < 1247.5)) {
        return { kicker: 'Map', kickerColor: 'amber', html: UI.svgFourNodes(0), strip: '' };
      }
      if (s === 5 || (inHold && t < 1260.6)) {
        return { kicker: 'Map', kickerColor: 'amber', html: UI.svgFourNodes(1), strip: '' };
      }
      if (s === 6 || (inHold && t < 1274.5)) {
        return { kicker: 'Map', kickerColor: 'amber', html: UI.svgFourNodes(2), strip: '' };
      }
      if (s === 7 || (inHold && t < 1286.6)) {
        return { kicker: 'Map', kickerColor: 'amber', html: UI.svgFourNodes(3), strip: '' };
      }
      return {
        kicker: 'Full Scheme ✓',
        kickerColor: 'sage',
        html: UI.svgFourNodes(4),
        strip: '',
        stripHi: 'sage'
      };
    }
  });

  // Scene 6.6: Homework (1296.85 – 1304.3s) [N074]
  scenes.push({
    chapter: 'Homework',
    kicker: 'Try Tonight',
    start: 1296.85,
    end: 1304.3,
    beats: [1300.5],
    render: (t, s) => ({
      kicker: 'Homework',
      kickerColor: 'amber',
      html: `<div class="row-2">` +
        UI.card('May + Aug', '₹6L Fees + ₹8L Gift', { hi: 'sky', valColor: 'sky' }) +
        UI.card('Gift TCS?', 'Add First', { big: true, hi: 'amber', valColor: 'amber' }) +
        `</div>`,
      strip: 'FY 2026-27 · Own Funds',
      stripHi: 'amber'
    })
  });
})();
