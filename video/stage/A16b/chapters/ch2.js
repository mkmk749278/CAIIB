/* A16b Chapter 2: FEMA Sections Behind LRS (78.92 – 222.86s) */
(function () {
  const UI = window.A16b_UI;
  const scenes = window.A16b_SCENES;

  // 2.1 Section 4 Ban & Section 6 Capital Door (78.92 – 111.92s) [N009-N011, HOLD 100.58..103.58, N012]
  scenes.push({
    chapter: 'FEMA Sections',
    kicker: 'Starting Rule',
    start: 78.92,
    end: 111.92,
    beats: [85.22, 93.92, 103.82, 107.6],
    render: (t, s, inHold) => {
      if (s === 0) return { kicker: 'FEMA', html: UI.svgFemaGate('both', 'Sec 5', 'Trade & Services', 'Sec 6', 'Assets Abroad'), strip: '' };
      if (s === 1) return { kicker: 'Sec 4', kickerColor: 'coral', html: UI.svgFemaGate('right', 'Allowed', 'Unless Barred', 'Sec 4 Ban', 'Hold FX Abroad'), strip: '' };
      if (s === 2 || inHold) {
        return {
          kicker: 'Sec ?',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Section 4', 'Ban First', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Capital Door', 'Section ?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: '',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'Section 6',
        kickerColor: 'sage',
        html: UI.svgTwoPanel(s >= 4 ? 'right' : 'left', 'RBI', 'Debt', 'Capital', 'Govt', 'Non-Debt', 'Shares', '#38bdf8', '#62c79b'),
        strip: '',
        stripHi: 'sage'
      };
    }
  });

  // 2.2 Section 10(5) & 10(6) (111.92 – 150.80s) [N015-N016, HOLD 128.89..131.89, N017-N017a]
  scenes.push({
    chapter: 'FEMA Sections',
    kicker: 'At the Counter',
    start: 111.92,
    end: 150.80,
    beats: [122.14, 132.14, 141.42],
    render: (t, s, inHold) => {
      if (s === 0) {
        return { kicker: 'Sec 10(5)', html: UI.svgForexCounter(2, 'Declare', 'Check', { lTop: 'Branch', lMid: 'Customer', lBot: 'Resident', rMid: 'AD Bank', rBot: 'Sec 10(5)' }), strip: '' };
      }
      if (s === 1 || inHold) {
        return {
          kicker: 'Section 10(6)',
          kickerColor: 'coral',
          html: `<div class="row-2">` +
            UI.card('Declared', 'Son Fees', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Spent On', 'Lottery?', { hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Broken Law',
          kickerColor: 'coral',
          html: `<div class="row-3">` +
            UI.card('1', 'Misuse', { hi: 'coral', valColor: 'coral' }) +
            UI.card('2', 'Barred', { hi: 'coral', valColor: 'coral' }) +
            UI.card('3', 'Unsold', { hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: 'Sec 10(6)',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'Surrender',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('Surrender', 'Sell Back FX', { hi: 'sage', valColor: 'sage' }) +
          UI.card('Switch Use', 'Permitted ✓', { hi: 'sky', valColor: 'sky' }) +
          `</div>`,
        strip: '',
        stripHi: 'sage'
      };
    }
  });

  // 2.3 Sections 11, 13 & 15 Penalties & Compounding (150.80 – 192.06s) [N018-N020]
  scenes.push({
    chapter: 'FEMA Sections',
    kicker: 'Penalties',
    start: 150.80,
    end: 192.06,
    beats: [159.72, 168.58, 175.30, 184.10],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Section 11',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('RBI Directs', 'Banks', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Bank Fine', '₹10k + ₹2k/d', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Disciplining Banks',
          stripHi: 'amber'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Section 13',
          kickerColor: 'coral',
          html: `<div class="row-2">` +
            UI.card('Anyone', '3× Sum / ₹2L', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Continuing', '+ ₹5k / Day', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Money Penalty',
          stripHi: 'coral'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Civil Law',
          html: `<div class="row-2">` +
            UI.card('FEMA Jail?', 'Mostly No', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Decided By', 'Officer', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: 'Monetary Penalty'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Prison',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', '1', 'Sec 4', 'Assets', '2', 'Unpaid', '>90 Days', '#e67a68', '#e8b05c'),
          strip: '',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'Section 15',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('Compound', 'Settle & Pay', { hi: 'sage', valColor: 'sage' }) +
          UI.card('Decided In', '180 Days', { big: true, hi: 'amber', valColor: 'amber' }) +
          `</div>`,
        strip: 'Sec 15: Compounding',
        stripHi: 'sage'
      };
    }
  });

  // 2.4 Sections Tested + Memory Line (192.06 – 222.86s) [N021, HOLD 198.44, N022, HOLD 210.56, N023]
  scenes.push({
    chapter: 'FEMA Sections',
    kicker: 'Check',
    start: 192.06,
    end: 222.86,
    beats: [201.44, 204.2, 213.56, 217.5],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 205)) {
        return {
          kicker: 'Check 1',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Declaration', 'Before Deal', { hi: 'sky' }) +
            UI.card('Section?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Check 1 ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Declaration', 'Before Deal', { hi: 'sky' }) +
            UI.card('Answer', 'Sec 10(5)', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Sec 10(5) ✓',
          stripHi: 'sage'
        };
      }
      if (s === 2 || inHold) {
        return {
          kicker: 'Check 2',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Unused FX', 'Never Sold Back', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Section?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Check 2 ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Not Surrendered', 'Misuse', { hi: 'coral' }) +
            UI.card('Answer', 'Sec 10(6)', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: 'Sec 10(6) ✓',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Hold This Line',
        kickerColor: 'amber',
        html: UI.svgFourNodes(['4 Bans', '6 Permits', '10 Declares', '13 Fines'], 3),
        strip: '',
        stripHi: 'amber'
      };
    }
  });
})();
