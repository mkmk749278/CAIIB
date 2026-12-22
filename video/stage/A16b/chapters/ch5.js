/* A16b Chapter 5: Travel Counter — Notes, Cash & Surrender (660.54 – 892.56s) */
(function () {
  const UI = window.A16b_UI;
  const scenes = window.A16b_SCENES;

  // 5.1 App Recall + Foreign Currency Notes & 3 Exceptions (660.54 – 717.58s) [N059-N063a]
  scenes.push({
    chapter: 'Travel Counter',
    kicker: 'Recall',
    start: 660.54,
    end: 717.58,
    beats: [672.12, 675.0, 683.06, 690.34, 701.42, 709.18],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 672)) {
        return {
          kicker: 'Recall',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('App Mistake', 'Who Answers?', { hi: 'amber', valColor: 'amber' }) +
            UI.card('App or Bank?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1 || s === 2 || inHold) {
        return {
          kicker: inHold ? '' : 'Trip',
          kickerColor: 'amber',
          html: inHold ? (`<div class="row-2">` + UI.card('Own Trip', 'Notes Limit?', { hi: 'sky' }) + UI.card('Max', '?', { big: true, hi: 'amber', valColor: 'amber' }) + `</div>`) : UI.svgForexCounter(1, 'Notes?', 'USA', { lTop: 'Travel', lMid: 'Resident', lBot: 'Solo', mBot: 'Bank', rMid: 'Notes', rBot: 'Cap?' }),
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 3) {
        return {
          kicker: 'General Limit',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Notes / Trip', '$3,000', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Balance', 'Card / TC / Remit', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 4) {
        return {
          kicker: 'Exceptions 1 & 2',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Iraq / Libya', '$5,000', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('Iran / Russia / CIS', 'Full Amount', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 5) {
        return {
          kicker: 'Exception 3: Haj',
          kickerColor: 'sky',
          html: `<div class="row-2">` +
            UI.card('Haj / Umrah', 'Full in Cash', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Or Limit', 'Haj Committee', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: '',
          stripHi: 'sky'
        };
      }
      return {
        kicker: 'Exceptions',
        kickerColor: 'amber',
        html: `<div class="row-3">` +
          UI.card('Iraq/Libya', '$5,000', { hi: 'amber', valColor: 'amber' }) +
          UI.card('Russia/CIS', 'Full', { hi: 'sage', valColor: 'sage' }) +
          UI.card('Haj', 'Full', { hi: 'sky', valColor: 'sky' }) +
          `</div>`,
        strip: 'EXAM',
        stripHi: 'amber'
      };
    }
  });

  // 5.2 Rupee Cash Limit (< ₹50,000) + Two Sums (717.58 – 797.00s) [N064-N069a, HOLDs 732.28, 748.52, 773.24]
  scenes.push({
    chapter: 'Travel Counter',
    kicker: 'Paying in Cash',
    start: 717.58,
    end: 797.00,
    beats: [726.86, 735.52, 738.22, 758.52, 767.50, 783.24, 790.14],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Cash Rule',
          html: `<div class="row-2">` +
            UI.card('Cash Allowed', '< ₹50,000', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('≥ ₹50,000', 'Cheque / Card', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Whole Trip Limit',
          stripHi: 'amber'
        };
      }
      if (s === 1 || (inHold && t < 736)) {
        return {
          kicker: 'Cash Rule',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'A', 'Up to', '₹50k', 'B', 'Below', '<₹50k', '#e67a68', '#62c79b'),
          strip: '',
          stripHi: 'coral'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Below ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Rule', 'Below ₹50,000', { hi: 'sage', valColor: 'sage' }) +
            UI.card('₹50,000 Exact', 'No Cash ✗', { hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 3 || (inHold && t < 759)) {
        return {
          kicker: 'Try It',
          kickerColor: 'amber',
          html: UI.calcScene('Cash Allowed?', [
            ['Buy', '$590'],
            ['Rate', '₹84.60']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Yes · Cash ✓',
          kickerColor: 'sage',
          html: UI.calcScene('590 × 84.6', [
            ['Total', '₹49,914'],
            ['vs ₹50,000', 'Below ✓']
          ], 1, '₹49,914', 'sage'),
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 5 || inHold) {
        return {
          kicker: 'Next Day',
          kickerColor: 'amber',
          html: UI.calcScene('Cash Again?', [
            ['Yesterday', '$590'],
            ['Today', '+ $300']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'No Cash ✗',
          kickerColor: 'coral',
          html: UI.calcScene('890 × 84.6', [
            ['Trip Total', '$890'],
            ['In Rupees', '₹75,294']
          ], 1, '₹75,294', 'coral'),
          strip: '',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'Audit Alert',
        kickerColor: 'coral',
        html: `<div class="row-2">` +
          UI.card('Rule', 'Whole Trip', { hi: 'amber', valColor: 'amber' }) +
          UI.card('Splitting', 'Audit Red Flag', { hi: 'coral', valColor: 'coral' }) +
          `</div>`,
        strip: 'Never Split Purchases',
        stripHi: 'coral'
      };
    }
  });

  // 5.3 Retention & Surrender (797.00 – 841.88s) [N070, HOLD 802.18, N071-N073a]
  scenes.push({
    chapter: 'Travel Counter',
    kicker: 'Returning Home',
    start: 797.00,
    end: 841.88,
    beats: [806.34, 812.88, 820.84, 828.52],
    render: (t, s, inHold) => {
      if (s === 0 || inHold) {
        return {
          kicker: 'Return',
          kickerColor: 'amber',
          html: UI.svgLrsJar(0.65, '$2,600', 'Leftover FX', 'Keep or Sell?'),
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Keep',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Notes + TCs', 'Keep $2,000', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Coins', 'Any Amount ✓', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: 'Retention Limit: $2,000',
          stripHi: 'sage'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Surrender Excess',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Excess', 'Sell $600', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Deadline', '180 Days', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 3) {
        return {
          kicker: 'TRAP: 90 vs 180',
          kickerColor: 'coral',
          html: `<div class="row-2">` +
            UI.card('90 Days', 'Firms Only', { hi: 'coral', valColor: 'coral' }) +
            UI.card('180 Days', 'Individuals ✓', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'Jun 2026 Exam',
        kickerColor: 'amber',
        html: `<div class="row-2">` +
          UI.card('Add Together', 'Notes + TCs', { hi: 'sky', valColor: 'sky' }) +
          UI.card('Surrender', '180 Days', { big: true, hi: 'amber', valColor: 'amber' }) +
          `</div>`,
        strip: 'ASKED IN EXAM',
        stripHi: 'amber'
      };
    }
  });

  // 5.4 Travel Tested + Opening Settled (841.88 – 892.56s) [N074-N078, HOLDs 847.20, 858.71, 877.92]
  scenes.push({
    chapter: 'Travel Counter',
    kicker: 'Check',
    start: 841.88,
    end: 892.56,
    beats: [850.37, 853.5, 861.88, 866.5, 872.94, 882.14],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 851)) {
        return {
          kicker: 'Check 1',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Trip to Dubai', 'Notes Limit?', { hi: 'sky' }) +
            UI.card('Max Notes', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Check 1 ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Dubai Notes', '$3,000', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Rule', 'General Limit', { hi: 'sky' }) +
            `</div>`,
          strip: '$3,000 ✓',
          stripHi: 'sage'
        };
      }
      if (s === 2 || (inHold && t < 862)) {
        return {
          kicker: 'Check 2',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('1 Year Later', '$1,500 Notes', { hi: 'sky' }) +
            UI.card('Breach?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'No Breach ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('$1,500 Held', 'Within $2,000', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Status', 'Lawful ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'May Keep ≤ $2,000',
          stripHi: 'sage'
        };
      }
      if (s === 4) {
        return {
          kicker: 'Hold This Line',
          kickerColor: 'amber',
          html: UI.svgFourNodes(['$3k Out', '<₹50k Cash', '$2k Keep', '180 Days'], 3),
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 5 || inHold) {
        return {
          kicker: 'Opening',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', '1', '20% Stake', 'US Start-up', '2', '₹5L Loan', 'US Rent', '#62c79b', '#e8b05c'),
          strip: 'Both Fine?',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Settled ✓',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', '✓', 'ODI', 'Own Money', '✗', 'Loan', 'India Only', '#62c79b', '#e67a68'),
        strip: '',
        stripHi: 'sage'
      };
    }
  });
})();
