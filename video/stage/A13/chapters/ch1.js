/* Chapter 1: Warm-Up & Rules for Paying (0.00 - 237.75s) */
(function () {
  'use strict';
  const { card, svgImportRoute, svgCounter } = window.A13_UI;

  window.A13_SCENES.push(
    // 0.00 - 26.50: Opening Madurai MRI + A12 Homework (hold 17.22-22.22)
    {
      start: 0.00, end: 26.50,
      chapter: 'Ch 1 · Importer Side',
      kicker: 'Madurai',
      beats: [5.5, 10.7, 22.45],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: 'Madurai',
            kickerColor: 'amber',
            html: svgImportRoute(s === 0 ? 0 : 1, 'Germany', '$1.2M', 'MRI'),
            strip: s === 0 ? 'MRI · $1.2M' : 'Importer Side',
            stripHi: s === 0 ? 'amber' : 'coral'
          };
        }
        const ans = s >= 3;
        return {
          kicker: ans ? 'Answer' : 'Homework',
          kickerColor: ans ? 'sage' : 'amber',
          html: `<div class="grid-2">
            ${card('Debt', ans ? '₹87L' : '?', { size: 'tall', hi: ans ? 'sage' : 'amber', valColor: ans ? 'sage' : 'amber', big: true })}
            ${card('Loss', ans ? '₹1.20L' : '?', { size: 'tall', hi: ans ? 'coral' : '', valColor: ans ? 'coral' : 'amber', big: true })}
          </div>`,
          strip: ans ? '₹87L · ₹1.20L' : '$100k × ₹87',
          stripHi: ans ? 'sage' : 'amber'
        };
      }
    },

    // 26.50 - 47.34: Counter Side Check (hold 33.42-36.42) + Exam Weight
    {
      start: 26.50, end: 47.34,
      chapter: 'Ch 1 · Importer Side',
      kicker: 'Counter',
      beats: [36.65, 43.55],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Counter',
            kickerColor: 'amber',
            html: svgCounter('both', 'Export', 'Import', 'Buys', 'Pays $'),
            strip: 'Which Side?',
            stripHi: 'amber'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Selling',
            kickerColor: 'coral',
            html: svgCounter('sell', 'Export', 'SELL', 'Buys', 'Sells'),
            strip: 'Bank Sells FX',
            stripHi: 'coral'
          };
        }
        return {
          kicker: 'Exam',
          kickerColor: 'sky',
          html: `<div class="grid-2">
            ${card('Part 1', 'Import Bills', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
            ${card('Part 2', 'Trade Credit', { size: 'tall', hi: 'sky', valColor: 'sky', big: true })}
          </div>`,
          strip: 'Recent Papers',
          stripHi: 'sky'
        };
      }
    },

    // 47.34 - 76.20: Madurai MRI Two Offers (hold 68.78-72.78)
    {
      start: 47.34, end: 76.20,
      chapter: 'Ch 1 · Importer Side',
      kicker: 'MRI',
      beats: [53.0, 58.5, 72.85],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'MRI',
            kickerColor: 'amber',
            html: svgImportRoute(2, 'Germany', '$1.2M', 'MRI'),
            strip: 'Two Offers',
            stripHi: 'amber'
          };
        }
        return {
          kicker: s === 3 ? 'Hold' : 'ECB?',
          kickerColor: s === 3 ? 'sky' : 'amber',
          html: `<div class="grid-2">
            ${card('Supplier', '2 yrs', { size: 'tall', hi: s === 1 ? 'amber' : (s === 3 ? 'sky' : ''), valColor: 'amber', big: true })}
            ${card('Frankfurt', 'Lends', { size: 'tall', hi: s === 2 ? 'sky' : (s === 3 ? 'sage' : ''), valColor: 'sky', big: true })}
          </div>`,
          strip: s === 3 ? 'Settled Ch 3' : 'Same Or ECB?',
          stripHi: s === 3 ? 'sky' : 'amber'
        };
      }
    },

    // 76.20 - 103.06: 1 Oct 2026 Rules, IEC/FTP, 3 Payment Modes
    {
      start: 76.20, end: 103.06,
      chapter: 'Ch 1 · Paying Rules',
      kicker: 'Rules',
      beats: [82.4, 92.6, 97.3],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Effective',
            kickerColor: 'sky',
            html: `<div class="hero-panel hi-sky">
              <div class="c-lbl">New Rules</div>
              <div class="c-val big sky">1 Oct 2026</div>
            </div>`,
            strip: 'Import Regulations',
            stripHi: 'sky'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Checks',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('1', 'IEC', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
              ${card('2', 'FTP', { size: 'tall', hi: 'sky', valColor: 'sky', big: true })}
            </div>`,
            strip: 'Free · Restricted',
            stripHi: 'amber'
          };
        }
        return {
          kicker: 'Modes',
          kickerColor: 'sage',
          html: `<div class="grid-3">
            ${card('1', 'Advance', { size: 'tall', hi: s === 2 ? 'amber' : '' })}
            ${card('2', 'LC', { size: 'tall', hi: s === 2 ? 'sky' : '' })}
            ${card('3', 'Collection', { size: 'tall', hi: s === 3 ? 'sage' : '', valColor: s === 3 ? 'sage' : '' })}
          </div>`,
          strip: s === 3 ? 'Pay Or Accept' : 'Three Routes',
          stripHi: 'sage'
        };
      }
    },

    // 103.06 - 124.94: Currencies & ACU
    {
      start: 103.06, end: 124.94,
      chapter: 'Ch 1 · Paying Rules',
      kicker: 'Currency',
      beats: [109.9, 118.3],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Currency',
            kickerColor: 'sky',
            html: `<div class="grid-2">
              ${card('Nepal/Bhutan', '₹ Only', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
              ${card('Others', '₹ / FX', { size: 'tall', hi: 'sky', valColor: 'sky', big: true })}
            </div>`,
            strip: 'Settlement Currency',
            stripHi: 'sky'
          };
        }
        return {
          kicker: 'ACU',
          kickerColor: s === 2 ? 'coral' : 'amber',
          html: `<div class="grid-3">
            ${card('USD', 'Active', { size: 'tall', hi: 'sage', valColor: 'sage' })}
            ${card('Yen', 'Active', { size: 'tall', hi: 'sage', valColor: 'sage' })}
            ${card('Euro', 'Paused', { size: 'tall', hi: s === 2 ? 'coral' : '', valColor: 'coral' })}
          </div>`,
          strip: s === 2 ? 'Euro Suspended' : 'ACU Neighbours',
          stripHi: s === 2 ? 'coral' : 'amber'
        };
      }
    },

    // 124.94 - 143.66: Payment Clock (hold 131.50-135.50)
    {
      start: 124.94, end: 143.66,
      chapter: 'Ch 1 · Paying Rules',
      kicker: 'Clock',
      beats: [135.75, 141.15],
      render: (t, s) => ({
        kicker: s === 0 ? 'Clock' : 'Today',
        kickerColor: s === 0 ? 'amber' : 'sage',
        html: `<div class="grid-2">
          ${card('Old', '6m', { size: 'tall', hi: s === 2 ? 'coral' : '', valColor: s === 2 ? 'coral' : '', big: true })}
          ${card('Today', s >= 1 ? 'Contract' : '?', { size: 'tall', hi: s >= 1 ? 'sage' : 'amber', valColor: s >= 1 ? 'sage' : 'amber', big: true })}
        </div>`,
        strip: s === 0 ? '6m Or Contract?' : (s === 2 ? '6m Old Rule' : 'Bank Extends'),
        stripHi: s === 0 ? 'amber' : (s === 2 ? 'coral' : 'sage')
      })
    },

    // 143.66 - 177.16: Advances & Old Limits (hold 149.55-153.55)
    {
      start: 143.66, end: 177.16,
      chapter: 'Ch 1 · Paying Rules',
      kicker: 'Advances',
      beats: [153.8, 162.0, 169.6],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: s === 0 ? 'Advance' : 'Policy',
            kickerColor: s === 0 ? 'amber' : 'sage',
            html: `<div class="hero-panel ${s === 0 ? 'hi-amber' : 'hi-sage'}">
              <div class="c-lbl">Guarantee</div>
              <div class="c-val big ${s === 0 ? 'amber' : 'sage'}">${s === 0 ? 'Needed ?' : 'Bank Policy'}</div>
            </div>`,
            strip: s === 0 ? 'Overseas BG?' : 'SBLC / BG Cap',
            stripHi: s === 0 ? 'amber' : 'sage'
          };
        }
        return {
          kicker: s === 2 ? 'Old Caps' : 'Exam',
          kickerColor: s === 2 ? 'coral' : 'sky',
          html: `<div class="grid-3">
            ${card('General', '$200k', { size: 'tall', hi: s === 2 ? 'coral' : '' })}
            ${card('Board', '$5M', { size: 'tall', hi: s === 2 ? 'coral' : '' })}
            ${card('Govt', '$100k', { size: 'tall', hi: s === 2 ? 'coral' : '' })}
          </div>`,
          strip: s === 2 ? 'Old Figures' : 'Follow Today First',
          stripHi: s === 2 ? 'coral' : 'sky'
        };
      }
    },

    // 177.16 - 203.16: Two Fixed Rules (Gold/Silver IIBX + Refund)
    {
      start: 177.16, end: 203.16,
      chapter: 'Ch 1 · Paying Rules',
      kicker: 'Fixed',
      beats: [184.2, 191.5, 196.3],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: 'Bullion',
            kickerColor: s === 0 ? 'coral' : 'sage',
            html: `<div class="grid-2">
              ${card('Gold/Silver', 'No Adv', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
              ${card('IIBX', s === 1 ? '≤ 11d' : 'Exception', { size: 'tall', hi: s === 1 ? 'sage' : '', valColor: 'sage', big: true })}
            </div>`,
            strip: s === 0 ? 'Fixed Rule 1' : 'GIFT City · 11d',
            stripHi: s === 0 ? 'coral' : 'sage'
          };
        }
        return {
          kicker: 'No Goods',
          kickerColor: 'coral',
          html: `<div class="grid-2">
            ${card('Step 1', 'Refund', { size: 'tall', hi: s === 2 ? 'amber' : '', valColor: 'amber', big: true })}
            ${card('Default', 'SBLC/BG', { size: 'tall', hi: s === 3 ? 'coral' : '', valColor: 'coral', big: true })}
          </div>`,
          strip: s === 2 ? 'Bring Back' : 'Future Needs BG',
          stripHi: s === 2 ? 'amber' : 'coral'
        };
      }
    },

    // 203.16 - 237.75: Paying Rules Checks (holds 208.77-211.77 & 221.26-224.26)
    {
      start: 203.16, end: 237.75,
      chapter: 'Ch 1 · Paying Rules',
      kicker: 'Check',
      beats: [212.0, 215.5, 224.6, 229.0],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: 'Check 1',
            kickerColor: s === 1 ? 'sage' : 'amber',
            html: `<div class="hero-panel ${s === 1 ? 'hi-sage' : 'hi-amber'}">
              <div class="c-lbl">Payment Clock</div>
              <div class="c-val big ${s === 1 ? 'sage' : 'amber'}">${s === 1 ? 'Contract' : '?'}</div>
            </div>`,
            strip: s === 1 ? 'Bank Extends' : 'Who Decides?',
            stripHi: s === 1 ? 'sage' : 'amber'
          };
        }
        if (s <= 3) {
          return {
            kicker: 'Check 2',
            kickerColor: s === 3 ? 'coral' : 'amber',
            html: `<div class="hero-panel ${s === 3 ? 'hi-coral' : 'hi-amber'}">
              <div class="c-lbl">Gold Advance</div>
              <div class="c-val big ${s === 3 ? 'coral' : 'amber'}">${s === 3 ? 'No' : 'Yes/No ?'}</div>
            </div>`,
            strip: s === 3 ? 'IIBX Only' : 'Ordinary Trader',
            stripHi: s === 3 ? 'coral' : 'amber'
          };
        }
        return {
          kicker: 'Lock',
          kickerColor: 'sage',
          html: `<div class="grid-2">
            ${card('Clock', 'Contract', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
            ${card('Gold', 'IIBX Only', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
          </div>`,
          strip: 'Policy Decides',
          stripHi: 'sage'
        };
      }
    }
  );
})();
