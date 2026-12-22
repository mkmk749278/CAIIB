/* A16 Chapter 3: LRS — Who, How Much, What For (249.28 – 542.44s) */
(function () {
  const UI = window.A16_UI;
  const scenes = window.A16_SCENES;

  // Scene 3.1: The LRS Jar — USD 250,000 per FY (249.28 – 306.46s) [N021–N023b, HOLDs 256.03 & 268.00]
  scenes.push({
    chapter: '2 · LRS Rules',
    kicker: 'The Jar',
    start: 249.28,
    end: 306.46,
    beats: [259.36, 263.0, 271.38, 278.50, 284.58, 295.54],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 260.0)) {
        return {
          kicker: 'Warm Check',
          html: `<div class="row-2">` +
            UI.card('Gift Abroad', 'To Friend', { hi: 'sky' }) +
            UI.card('Lane?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1 || s === 2 || (inHold && t >= 265.0)) {
        return {
          kicker: 'LRS Limit',
          kickerColor: 'amber',
          html: UI.svgLrsJar(0.0, '?', 'LRS Yearly Jar', 'Per Person / FY?', '#e8b05c'),
          strip: s === 1 ? 'Gift = Current ✓' : ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Limit',
          kickerColor: 'sage',
          html: UI.svgLrsJar(0.35, '$250k', 'Per Person · Per FY', 'Apr – Mar', '#62c79b'),
          strip: 'Not Per Transaction',
          stripHi: 'sage'
        };
      }
      if (s === 4) {
        return {
          kicker: 'One Jar',
          kickerColor: 'amber',
          html: UI.svgLrsJar(0.60, '$250k', 'Current + Capital', 'Share One Jar', '#e8b05c'),
          strip: 'No Cap on Count',
          stripHi: 'amber'
        };
      }
      if (s === 5) {
        return {
          kicker: 'Balance',
          kickerColor: 'sky',
          html: UI.calcScene('Left in FY', [
            ['Yearly Jar', '$250,000'],
            ['Sent So Far', '−$180,000']
          ], 1, '$70,000', 'sage'),
          strip: '$250k − $180k = $70k',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'April Reset',
        kickerColor: 'sage',
        html: UI.svgLrsJar(0.15, 'Apr 1', 'Refills Each April', 'ODI/OPI Same Jar', '#62c79b'),
        strip: '',
        stripHi: 'sage'
      };
    }
  });

  // Scene 3.2: Who Can Use LRS & Purposes (306.46 – 361.74s) [N024–N025a]
  scenes.push({
    chapter: '2 · LRS Rules',
    kicker: 'Who & What',
    start: 306.46,
    end: 361.74,
    beats: [314.04, 324.22, 335.64, 344.56],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Eligible',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Barred', 'Firms·HUFs', 'Cos·Trusts', 'Allowed ✓', 'Individuals', 'Minors', '#e67a68', '#62c79b'),
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Barred',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Barred', 'Firms·Cos', 'HUFs', 'Prop', 'Own Jar', 'Same', '#e67a68', '#e8b05c'),
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Dec 2023',
          kickerColor: 'coral',
          html: `<div class="row-2">` +
            UI.card('Sole Prop', '2nd Jar? ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Law', 'One Person', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'DEC 2023',
          stripHi: 'amber'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Purposes',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Current Uses', 'Travel · Studies', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Also Allowed', 'Medical · Gifts', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: 'Maintenance of Relatives',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Dec 2023',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('right', 'Co. Branch', 'Not LRS', 'Corp', 'Attendant ✓', '$250k', 'Patient', '#e67a68', '#62c79b'),
        strip: 'DEC 2023',
        stripHi: 'amber'
      };
    }
  });

  // Scene 3.3: Gifts & Relatives Rules (361.74 – 422.00s) [N026–N028b, HOLD 365.99..368.99]
  scenes.push({
    chapter: '2 · LRS Rules',
    kicker: 'Gift Rules',
    start: 361.74,
    end: 422.00,
    beats: [369.28, 376.92, 390.82, 411.22],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: 'Opening Call',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'A', 'All ₹10L?', 'Friend', 'B', 'No Gift?', 'Relative', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Gift Allowed ✓',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('left', 'Gift ✓', 'Anyone', '$250k', 'Maint.', 'Relatives', 's.2(77)', '#62c79b', '#78bce8'),
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Gift Trap',
          kickerColor: 'coral',
          html: `<div class="row-2">` +
            UI.card('Resident → Resident', 'US Account', { hi: 'coral' }) +
            UI.card('Under LRS?', 'NOT Allowed ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: '',
          stripHi: 'coral'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Rupee Gift',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'NRE', 'Never ✗', 'Barred', 'NRO ✓', '₹ Gift', 'In $250k', '#e67a68', '#62c79b'),
          strip: '',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Relatives',
        kickerColor: 'sky',
        html: `<div class="row-2">` +
          UI.card('s. 2(77)', 'Spouse · Parents', { hi: 'sky', valColor: 'sky' }) +
          UI.card('Also', 'Children · Siblings', { hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: 'In-Laws · HUF Members',
        stripHi: 'sky'
      };
    }
  });

  // Scene 3.4: Refill Myth & Barred Items (422.00 – 463.52s) [N029–N030a, HOLDs 425.77 & 444.80]
  scenes.push({
    chapter: '2 · LRS Rules',
    kicker: 'No Refill',
    start: 422.00,
    end: 463.52,
    beats: [429.02, 435.52, 448.02],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 429.0)) {
        return {
          kicker: 'Refill Test',
          kickerColor: 'amber',
          html: UI.svgLrsJar(0.75, 'Return?', 'Bring Money Back', 'Refills Jar?', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Stays Used',
          kickerColor: 'coral',
          html: UI.svgLrsJar(0.75, 'NO ✗', 'Once Sent = Counted', 'Stays Used for FY', '#e67a68'),
          strip: '',
          stripHi: 'coral'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Barred',
          kickerColor: 'coral',
          html: `<div class="row-3">` +
            UI.card('Barred 1', 'Margins ✗', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Barred 2', 'FX Trading ✗', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Barred 3', 'Sched I ✗', { hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: '',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'Also Barred',
        kickerColor: 'coral',
        html: `<div class="row-3">` +
          UI.card('Secondary', 'FCCBs ✗', { hi: 'coral', valColor: 'coral' }) +
          UI.card('Capital', 'FATF List ✗', { hi: 'coral', valColor: 'coral' }) +
          UI.card('Strict', 'Terror Lists ✗', { hi: 'coral', valColor: 'coral' }) +
          `</div>`,
        strip: '',
        stripHi: 'coral'
      };
    }
  });

  // Scene 3.5: Above $250k & Credit Cards (463.52 – 509.14s) [N031–N033]
  scenes.push({
    chapter: '2 · LRS Rules',
    kicker: 'Above Limit',
    start: 463.52,
    end: 509.14,
    beats: [471.94, 480.26, 498.40, 501.78],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: '3 Exceptions',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Medical', bot: 'No RBI', color: '#62c79b', bg: '#173a2c' },
            { top: '2', mid: 'Studies', bot: 'No RBI', color: '#78bce8', bg: '#173347' },
            { top: '3', mid: 'Emigration', bot: 'No RBI', color: '#e8b05c', bg: '#3b2d17' }
          ], 3),
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 1) {
        return {
          kicker: 'On Estimate',
          kickerColor: 'sky',
          html: `<div class="row-2">` +
            UI.card('Proof', 'Estimate', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('Sick Abroad', 'Bank Releases', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Hospital or University Estimate',
          stripHi: 'sky'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Dec 2025',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('US Surgery', '$315,000', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('Doctor Est.', 'Release ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'PAST EXAM · NO RBI NEEDED',
          stripHi: 'sage'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Other Uses',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Other Purpose', '>$250k', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Needs', 'RBI Approval', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Only 3 Skip RBI',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Cards Abroad',
        kickerColor: 'sky',
        html: UI.svgTwoPanel('both', 'Credit Card', 'Exempt', 'Rule 7', 'Debit/FX', 'Counted ✓', 'Uses Jar', '#62c79b', '#e8b05c'),
        strip: '',
        stripHi: 'sky'
      };
    }
  });

  // Scene 3.6: Chapter 2 Quick Checks (509.14 – 542.44s) [N034–N035, HOLDs 513.94 & 527.21]
  scenes.push({
    chapter: '2 · LRS Rules',
    kicker: 'Check',
    start: 509.14,
    end: 542.44,
    beats: [516.94, 520.0, 531.48, 536.0],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 518.0)) {
        return {
          kicker: 'Check 1',
          kickerColor: 'amber',
          html: UI.svgLrsJar(0.0, '?', 'LRS Limit', 'Per Person / FY?', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Check 1 ✓',
          kickerColor: 'sage',
          html: UI.svgLrsJar(0.5, '$250k', 'USD 250,000 ✓', 'Per Person / FY', '#62c79b'),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 525.0)) {
        return {
          kicker: 'Check 2',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Surgery Est.', '$300,000', { big: true, hi: 'sky' }) +
            UI.card('Without RBI?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Check 2 ✓',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('Surgery Est.', '$300,000', { hi: 'sky' }) +
          UI.card('Release', 'Yes ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: 'One $250k Jar · No Refills',
        stripHi: 'sage'
      };
    }
  });
})();
