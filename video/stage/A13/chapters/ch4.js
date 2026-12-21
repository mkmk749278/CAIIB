/* Chapter 4: Proof of Import & IDPMS (787.85 - 939.50s) */
(function () {
  'use strict';
  const { card, svgScale, svgTimeline } = window.A13_UI;

  window.A13_SCENES.push(
    // 787.85 - 806.50: Trade Credit Recall (hold 793.80-796.80) + Proof Question (hold 802.38-806.38)
    {
      start: 787.85, end: 806.50,
      chapter: 'Ch 4 · Proof & IDPMS',
      kicker: 'Recall',
      beats: [797.1, 798.5],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: s === 1 ? 'Answer' : 'Recall',
            kickerColor: s === 1 ? 'sage' : 'amber',
            html: `<div class="hero-panel ${s === 1 ? 'hi-sage' : 'hi-amber'}">
              <div class="c-lbl">Not ECB</div>
              <div class="c-val big ${s === 1 ? 'sage' : 'amber'}">${s === 1 ? '≤ 3 Years' : '?'}</div>
            </div>`,
            strip: s === 1 ? 'Trade Credit Cap' : 'How Many Years?',
            stripHi: s === 1 ? 'sage' : 'amber'
          };
        }
        return {
          kicker: 'Proof?',
          kickerColor: 'amber',
          html: svgScale(0, 'Pay', 'FX Out', 'Proof', '?'),
          strip: 'Goods Arrived?',
          stripHi: 'amber'
        };
      }
    },

    // 806.50 - 828.80: Bill of Entry vs Bill of Lading
    {
      start: 806.50, end: 828.80,
      chapter: 'Ch 4 · Proof & IDPMS',
      kicker: 'BoE',
      beats: [813.0, 819.45],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: s === 0 ? 'Proof' : 'Dec 2025',
            kickerColor: s === 0 ? 'sage' : 'sky',
            html: `<div class="hero-panel ${s === 0 ? 'hi-sage' : 'hi-sky'}">
              <div class="c-lbl">Customs</div>
              <div class="c-val big ${s === 0 ? 'sage' : 'sky'}">Bill of Entry</div>
            </div>`,
            strip: s === 0 ? 'Import Proof' : 'Asked Twice',
            stripHi: s === 0 ? 'sage' : 'sky'
          };
        }
        return {
          kicker: 'Distinction',
          kickerColor: 'coral',
          html: `<div class="grid-2">
            ${card('B/L', 'Shipper', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
            ${card('BoE', 'Customs ✓', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
          </div>`,
          strip: 'BoE = Proof',
          stripHi: 'sage'
        };
      }
    },

    // 828.80 - 863.80: IDPMS Two-Pan Scale, EDI vs Non-EDI 5 Days
    {
      start: 828.80, end: 863.80,
      chapter: 'Ch 4 · Proof & IDPMS',
      kicker: 'IDPMS',
      beats: [837.5, 845.45, 855.45],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: 'IDPMS',
            kickerColor: s === 1 ? 'sage' : 'sky',
            html: svgScale(s === 1 ? 2 : 1, 'Pay', 'FX', 'BoE', 'Goods'),
            strip: s === 1 ? 'BoE · IDPMS' : 'Import Twin',
            stripHi: s === 1 ? 'sage' : 'sky'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Ports',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('EDI', 'Auto', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
              ${card('Non-EDI', '5 Days', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
            </div>`,
            strip: '5 Working Days',
            stripHi: 'amber'
          };
        }
        return {
          kicker: 'Matching',
          kickerColor: 'sky',
          html: svgScale(2, 'Pay', 'Match', 'BoE', 'Match'),
          strip: 'Open Till Matched',
          stripHi: 'sage'
        };
      }
    },

    // 863.80 - 898.45: Small Imports <= ₹10L, Services > ₹10L, Old 3-Month Trap (holds 885.64, 895.38)
    {
      start: 863.80, end: 898.45,
      chapter: 'Ch 4 · Proof & IDPMS',
      kicker: '₹10L',
      beats: [873.1, 880.65, 889.0],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Small',
            kickerColor: 'sage',
            html: `<div class="hero-panel hi-sage">
              <div class="c-lbl">≤ ₹10 Lakh</div>
              <div class="c-val big sage">Declaration</div>
            </div>`,
            strip: 'Or Quarterly',
            stripHi: 'sage'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Services',
            kickerColor: 'sky',
            html: `<div class="grid-2">
              ${card('Business', '> ₹10L ✓', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
              ${card('Individual', 'Exempt ✗', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
            </div>`,
            strip: 'Business Only',
            stripHi: 'sky'
          };
        }
        const ans = s === 3;
        return {
          kicker: ans ? 'Old' : '3m Rule?',
          kickerColor: ans ? 'coral' : 'amber',
          html: `<div class="grid-2">
            ${card('Old', ans ? '3m ✗' : '3m', { size: 'tall', hi: ans ? 'coral' : '', valColor: ans ? 'coral' : '', big: true })}
            ${card('Today', ans ? 'IDPMS' : '?', { size: 'tall', hi: ans ? 'sage' : 'amber', valColor: ans ? 'sage' : 'amber', big: true })}
          </div>`,
          strip: ans ? 'Bank Follow-Up' : 'Still True?',
          stripHi: ans ? 'sage' : 'amber'
        };
      }
    },

    // 898.45 - 913.10: Merchanting Trade (Dubai -> Kenya, 6 months)
    {
      start: 898.45, end: 913.10,
      chapter: 'Ch 4 · Merchanting',
      kicker: 'Merchant',
      beats: [906.05],
      render: (t, s) => ({
        kicker: s === 0 ? 'Merchant' : '6 Months',
        kickerColor: s === 0 ? 'sky' : 'sage',
        html: svgTimeline([
          { top: 'Buy', mid: 'Dubai', bot: 'Out', color: '#e67a68', bg: '#3f201b' },
          { top: 'Cap', mid: '6m', bot: 'No India', color: '#e8b05c', bg: '#3b2d17' },
          { top: 'Sell', mid: 'Kenya', bot: 'In', color: '#62c79b', bg: '#173a2c' }
        ], s === 0 ? 0 : 1),
        strip: s === 0 ? 'Dubai → Kenya' : 'Closes Both',
        stripHi: s === 0 ? 'sky' : 'sage'
      })
    },

    // 913.10 - 939.50: Proof Checks (holds 917.70-920.70 & 927.61-931.61)
    {
      start: 913.10, end: 939.50,
      chapter: 'Ch 4 · Proof & IDPMS',
      kicker: 'Check',
      beats: [921.0, 923.5, 931.85, 935.0],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: 'Check 1',
            kickerColor: s === 1 ? 'sage' : 'amber',
            html: `<div class="hero-panel ${s === 1 ? 'hi-sage' : 'hi-amber'}">
              <div class="c-lbl">Goods Proof</div>
              <div class="c-val big ${s === 1 ? 'sage' : 'amber'}">${s === 1 ? 'Bill of Entry' : '?'}</div>
            </div>`,
            strip: s === 1 ? 'Customs Proof' : 'Which Doc?',
            stripHi: s === 1 ? 'sage' : 'amber'
          };
        }
        if (s <= 3) {
          return {
            kicker: 'Check 2',
            kickerColor: s === 3 ? 'sage' : 'amber',
            html: `<div class="hero-panel ${s === 3 ? 'hi-sage' : 'hi-amber'}">
              <div class="c-lbl">₹8 Lakh BoE</div>
              <div class="c-val big ${s === 3 ? 'sage' : 'amber'}">${s === 3 ? 'Declaration' : '?'}</div>
            </div>`,
            strip: s === 3 ? '≤ ₹10L Rule' : 'How Close?',
            stripHi: s === 3 ? 'sage' : 'amber'
          };
        }
        return {
          kicker: 'Lock',
          kickerColor: 'sage',
          html: svgScale(2, 'BoE', 'Goods', 'IDPMS', 'Money'),
          strip: 'Matched',
          stripHi: 'sage'
        };
      }
    }
  );
})();
