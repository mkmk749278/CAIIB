/* A15 Chapter 3: Country Risk & ECGC Grades (235.0 – 472.7s) */
(function () {
  const UI = window.A15_UI;
  const scenes = window.A15_SCENES;

  // Scene 3.1: Buyer Insolvent & Country Risk (235.0 – 251.2s) [N020, HOLD 241.56+3s, N021]
  scenes.push({
    chapter: 'Country Risk',
    kicker: 'Check',
    start: 235.0,
    end: 251.2,
    beats: [244.56, 246.5],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: 'Call',
          html: `<div class="row-1">` +
            UI.card('Insolvent', 'Comm / Pol?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Country Risk',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('Insolvent', 'Commercial ✓', { hi: s === 1 ? 'sage' : '' }) +
          UI.card('Country', 'By Nation', { hi: s >= 2 ? 'amber' : '' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // Scene 3.2: Transfer, Sovereign & Greece (251.2 – 288.4s) [N022, HOLD 259.17+4s, N023–N024]
  scenes.push({
    chapter: 'Country Risk',
    kicker: 'Transfer',
    start: 251.2,
    end: 288.4,
    beats: [263.44, 267.4, 271.18, 280.16],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: 'Name',
          html: `<div class="row-1">` +
            UI.card('FX Blocked', 'Which Risk?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1 || s === 2) {
        return {
          kicker: 'Types',
          kickerColor: 'sage',
          html: UI.svgTwoPanel(
            s === 1 ? 'left' : 'right',
            'Transfer', 'FX Blocked', 'Govt stops',
            'Sovereign', 'Govt Default', 'State owes',
            '#62c79b', '#e8b05c'
          ),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Dec 2024',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Case', 'Greece Debt', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('Answer', 'Country Risk', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Trap',
        kickerColor: 'coral',
        html: UI.svgTwoPanel(
          'both',
          'Transfer', '⊂ Country ✓', 'Subset',
          'War', '≠ Transfer ✗', 'Country only',
          '#62c79b', '#e67a68'
        ),
        strip: ''
      };
    }
  });

  // Scene 3.3: ECGC 7 Grades Ladder (288.4 – 323.0s) [N025–N029, HOLD 302.08+3s]
  scenes.push({
    chapter: 'Country Risk',
    kicker: 'Grades',
    start: 288.4,
    end: 323.0,
    beats: [296.66, 305.08, 310.88, 317.78],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Rating',
          html: `<div class="row-3">` +
            UI.card('1', 'Politics', { hi: 'sky' }) +
            UI.card('2', 'Economy', { hi: 'amber' }) +
            UI.card('3', 'Debt', { hi: 'coral' }) +
            `</div>`,
          strip: ''
        };
      }
      if (inHold || s === 1) {
        return {
          kicker: 'ECGC',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('ECGC List', 'How Many?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) return { kicker: '7 Grades', kickerColor: 'sage', html: UI.svgSevenGrades(5, false), strip: '' };
      if (s === 3) return { kicker: 'A1 – B2', html: UI.svgSevenGrades(1, false), strip: '' };
      return { kicker: 'C1 – D', kickerColor: 'coral', html: UI.svgSevenGrades(4, false), strip: '' };
    }
  });

  // Scene 3.4: Two Lists, Quarterly & Examples (323.0 – 344.3s) [N030–N032]
  scenes.push({
    chapter: 'Country Risk',
    kicker: 'Lists',
    start: 323.0,
    end: 344.3,
    beats: [329.76, 336.9],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: '2 Lists',
          html: UI.svgTwoPanel('both', 'List 1', 'Short-Term', 'ST', 'List 2', 'Med / Long', 'MLT', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Updates',
          html: `<div class="row-2">` +
            UI.card('Regular', 'Quarterly', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('Event', 'Ad-Hoc', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Examples',
        html: `<div class="row-3">` +
          UI.card('A1', 'US · UK', { hi: 'sage', valColor: 'sage' }) +
          UI.card('A2', 'UAE', { hi: 'sky', valColor: 'sky' }) +
          UI.card('D', 'Afg · Yemen', { hi: 'coral', valColor: 'coral' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // Scene 3.5: RBI Bank Rules & Traps (344.3 – 407.1s) [N034, HOLD 351.69+4s, N035–N036b]
  scenes.push({
    chapter: 'Country Risk',
    kicker: 'RBI',
    start: 344.3,
    end: 407.1,
    beats: [355.9, 365.98, 374.92, 384.7, 397.34],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: 'Bank',
          kickerColor: 'amber',
          html: `<div class="row-1">` +
            UI.card('Country Z', 'RBI Rule?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Rule 1',
          html: `<div class="row-2">` +
            UI.card('Group', 'Credit Risk', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Policy', 'Board-Approved', { hi: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2 || s === 3) {
        return {
          kicker: 'Trigger',
          html: UI.svgTwoPanel(
            s === 2 ? 'left' : 'right',
            'Watch', 'All Exposure', 'Funded + LC',
            'Trigger', 'NFE ≥ 1%', 'Assets · no LC',
            '#78bce8', '#e8b05c'
          ),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: `<div class="row-2">` +
            UI.card('Credit ✓', 'Not Mkt / Op ✗', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Trigger', 'NFE ≥ 1%', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Trap',
        kickerColor: 'coral',
        html: `<div class="row-2">` +
          UI.card('Country', '0.25%–100%', { hi: 'amber', valColor: 'amber' }) +
          UI.card('≠ Standard', 'Flat Rate', { hi: 'coral', valColor: 'coral' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // Scene 3.6: RBI Provision Ladder (407.1 – 444.2s) [N037–N040, HOLD 441.09+3s]
  scenes.push({
    chapter: 'Country Risk',
    kicker: 'Provisions',
    start: 407.1,
    end: 444.2,
    beats: [418.88, 426.58, 432.34],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Rule 2',
          html: `<div class="row-2">` +
            UI.card('Rate', '≥ Yearly', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Or Use', 'ECGC 7', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) return { kicker: 'A1 – B1', html: UI.svgSevenGrades(0, true), strip: '' };
      if (s === 2) return { kicker: 'B2 – D', kickerColor: 'coral', html: UI.svgSevenGrades(4, true), strip: '' };
      return {
        kicker: 'Exceptions',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('< 180d', '25% Only', { hi: 'sage', valColor: 'sage' }) +
          UI.card('India', '0% (Nil)', { hi: 'sky', valColor: 'sky' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // Scene 3.7: Old vs New RBI Labels Trap (444.2 – 472.7s) [N041–N041b]
  scenes.push({
    chapter: 'Country Risk',
    kicker: 'Trap',
    start: 444.2,
    end: 472.7,
    beats: [453.78, 461.0, 467.54],
    render: (t, s) => {
      if (s === 0 || s === 1) {
        return {
          kicker: 'Old Words',
          kickerColor: 'coral',
          html: `<div class="row-2">` +
            UI.card('Old Labels', 'Changed', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Letters & %', 'Unchanged ✓', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Rule',
        kickerColor: 'amber',
        html: `<div class="row-1">` +
          UI.card('Board Rule', 'Go By Letter', { big: true, hi: 'amber', valColor: 'amber' }) +
          `</div>`,
        strip: 'ECGC Grades · RBI %',
        stripHi: 'amber'
      };
    }
  });
})();
