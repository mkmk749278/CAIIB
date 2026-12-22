/* Chapter 3: Trade Credit (549.95 - 787.85s) */
(function () {
  'use strict';
  const { card, svgImportRoute, calcScene } = window.A13_UI;

  window.A13_SCENES.push(
    // 549.95 - 583.58: Flip Recall (hold 555.36-558.36) + Suppliers' vs Buyers' + <=3 yrs != ECB
    {
      start: 549.95, end: 583.58,
      chapter: 'Ch 3 · Trade Credit',
      kicker: 'Recall',
      beats: [558.45, 565.0, 570.0, 575.1],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: s === 1 ? 'Answer' : 'Recall',
            kickerColor: s === 1 ? 'sage' : 'amber',
            html: `<div class="hero-panel ${s === 1 ? 'hi-sage' : 'hi-amber'}">
              <div class="c-lbl">Import Flips?</div>
              <div class="c-val big ${s === 1 ? 'sage' : 'amber'}">${s === 1 ? 'No' : '?'}</div>
            </div>`,
            strip: s === 1 ? 'Bill Sell Always' : 'Crystallisation',
            stripHi: s === 1 ? 'sage' : 'amber'
          };
        }
        if (s === 2 || s === 3) {
          return {
            kicker: 'Two Kinds',
            kickerColor: 'sky',
            html: `<div class="grid-2">
              ${card('Suppliers’', 'Waits', { size: 'tall', hi: s === 2 ? 'amber' : '', valColor: 'amber', big: true })}
              ${card('Buyers’', 'Bank Lends', { size: 'tall', hi: s === 3 ? 'sky' : '', valColor: 'sky', big: true })}
            </div>`,
            strip: s === 2 ? 'Supplier Waits' : 'Paid Now',
            stripHi: 'sky'
          };
        }
        return {
          kicker: 'Settled',
          kickerColor: 'sage',
          html: `<div class="grid-2">
            ${card('≤ 3 yrs', 'Trade Credit', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
            ${card('> 3 yrs', 'ECB', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
          </div>`,
          strip: 'Not ECB',
          stripHi: 'sage'
        };
      }
    },

    // 583.58 - 610.70: Eligible Lenders (hold 588.97-592.97)
    {
      start: 583.58, end: 610.70,
      chapter: 'Ch 3 · Trade Credit',
      kicker: 'Lenders',
      beats: [593.3, 603.7],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Lenders?',
            kickerColor: 'amber',
            html: svgImportRoute(2, 'Frankfurt', 'Who?', 'Madurai'),
            strip: 'Buyers’ Credit',
            stripHi: 'amber'
          };
        }
        return {
          kicker: s === 1 ? 'Eligible' : 'Indian',
          kickerColor: s === 1 ? 'sage' : 'sky',
          html: `<div class="grid-3">
            ${card('Abroad', 'Banks', { size: 'tall', hi: s === 1 ? 'sage' : '' })}
            ${card('IFSC', 'GIFT', { size: 'tall', hi: s === 1 ? 'sage' : '' })}
            ${card('Indian', 'FX Only', { size: 'tall', hi: s === 2 ? 'sky' : '', valColor: 'sky' })}
          </div>`,
          strip: s === 2 ? 'Can Be ₹' : 'Overseas + IFSC',
          stripHi: s === 1 ? 'sage' : 'sky'
        };
      }
    },

    // 610.70 - 666.96: Tenure Rules (hold 617.34-620.34) + Shipyards + Exam Trap
    {
      start: 610.70, end: 666.96,
      chapter: 'Ch 3 · Tenure',
      kicker: 'Tenure',
      beats: [620.6, 625.2, 642.7, 650.3, 656.5],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: 'MRI',
            kickerColor: s === 1 ? 'sage' : 'amber',
            html: `<div class="hero-panel ${s === 1 ? 'hi-sage' : 'hi-amber'}">
              <div class="c-lbl">Capital Good</div>
              <div class="c-val big ${s === 1 ? 'sage' : 'amber'}">${s === 1 ? '≤ 3 Years' : '?'}</div>
            </div>`,
            strip: s === 1 ? 'From Shipment' : 'How Long?',
            stripHi: s === 1 ? 'sage' : 'amber'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Non-Capital',
            kickerColor: 'sky',
            html: `<div class="grid-2">
              ${card('Capital', '3 yrs', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
              ${card('Raw Mat.', 'min(1y, Cycle)', { size: 'tall', hi: 'sky', valColor: 'sky' })}
            </div>`,
            strip: 'Whichever Less',
            stripHi: 'sky'
          };
        }
        if (s === 3) {
          return {
            kicker: 'Exception',
            kickerColor: 'amber',
            html: `<div class="hero-panel hi-amber">
              <div class="c-lbl">Shipyards</div>
              <div class="c-val big amber">≤ 3 Years</div>
            </div>`,
            strip: 'Non-Capital Exception',
            stripHi: 'amber'
          };
        }
        return {
          kicker: s === 4 ? 'Dec 2023' : 'Trap',
          kickerColor: 'coral',
          html: `<div class="grid-2">
            ${card('Right', 'Less ✓', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
            ${card('Wrong', 'More ✗', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
          </div>`,
          strip: 'Not Flat 360d',
          stripHi: 'coral'
        };
      }
    },

    // 666.96 - 714.99: Caps & All-in-Cost (hold 702.67-707.67)
    {
      start: 666.96, end: 714.99,
      chapter: 'Ch 3 · Caps',
      kicker: 'Limits',
      beats: [678.5, 688.3, 696.0, 707.95],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Auto Route',
            kickerColor: 'sky',
            html: `<div class="grid-2">
              ${card('General', '$50M', { size: 'tall', hi: 'sky', valColor: 'sky', big: true })}
              ${card('Oil/Air/Ship', '$150M', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
            </div>`,
            strip: 'Per Import',
            stripHi: 'sky'
          };
        }
        if (s === 1 || s === 2) {
          return {
            kicker: 'Cost Cap',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('FX', 'BM+300', { size: 'tall', hi: s === 1 ? 'amber' : '', valColor: 'amber', big: true })}
              ${card('INR', 'G-sec+250', { size: 'tall', hi: s === 2 ? 'sage' : '', valColor: 'sage', big: true })}
            </div>`,
            strip: s === 1 ? '+3.00% bps' : '+2.50% bps',
            stripHi: 'amber'
          };
        }
        const ans = s >= 4;
        return {
          kicker: ans ? '7.2% Max' : 'Drill',
          kickerColor: ans ? 'sage' : 'amber',
          html: calcScene('Cap', [
            ['BM', '4.2%'],
            ['Spread', '+3.0%']
          ], 1, ans ? '7.2%' : '?', ans ? 'sage' : 'amber'),
          strip: ans ? 'Cap Still Applies' : 'Max Rate?',
          stripHi: ans ? 'sage' : 'amber'
        };
      }
    },

    // 714.99 - 755.05: Security, Form TC, Currency Switch, EXIM Distinction
    {
      start: 714.99, end: 755.05,
      chapter: 'Ch 3 · Rules',
      kicker: 'Security',
      beats: [724.4, 738.6, 749.7],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Security',
            kickerColor: 'coral',
            html: `<div class="grid-2">
              ${card('Allowed', 'BG ✓', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
              ${card('Banned', 'LoU/LoC ✗', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
            </div>`,
            strip: 'Bank Guarantee Only',
            stripHi: 'coral'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Return',
            kickerColor: 'sky',
            html: `<div class="hero-panel hi-sky">
              <div class="c-lbl">Monthly</div>
              <div class="c-val big sky">Form TC · 10th</div>
            </div>`,
            strip: 'Suppliers’ > 180d',
            stripHi: 'sky'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Switch',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('FX→₹/FX', 'Yes ✓', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
              ${card('INR→FX', 'No ✗', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
            </div>`,
            strip: 'One-Way Only',
            stripHi: 'amber'
          };
        }
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: `<div class="hero-panel hi-coral">
            <div class="c-lbl">EXIM Bank</div>
            <div class="c-val big coral">Indian Exports</div>
          </div>`,
          strip: 'Not Imports',
          stripHi: 'coral'
        };
      }
    },

    // 755.05 - 787.85: Trade Credit Checks (holds 762.60-766.60 & 774.32-777.32)
    {
      start: 755.05, end: 787.85,
      chapter: 'Ch 3 · Trade Credit',
      kicker: 'Check',
      beats: [766.9, 770.2, 777.5, 781.5],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: 'Check 1',
            kickerColor: s === 1 ? 'sage' : 'amber',
            html: `<div class="hero-panel ${s === 1 ? 'hi-sage' : 'hi-amber'}">
              <div class="c-lbl">90d Cycle</div>
              <div class="c-val big ${s === 1 ? 'sage' : 'amber'}">${s === 1 ? '90 Days' : '?'}</div>
            </div>`,
            strip: s === 1 ? 'min(1y, 90d)' : 'Raw Material',
            stripHi: s === 1 ? 'sage' : 'amber'
          };
        }
        if (s <= 3) {
          return {
            kicker: 'Check 2',
            kickerColor: s === 3 ? 'coral' : 'amber',
            html: `<div class="hero-panel ${s === 3 ? 'hi-coral' : 'hi-amber'}">
              <div class="c-lbl">LoC?</div>
              <div class="c-val big ${s === 3 ? 'coral' : 'amber'}">${s === 3 ? 'No' : '?'}</div>
            </div>`,
            strip: s === 3 ? 'BG Only' : 'Banned Paper',
            stripHi: s === 3 ? 'coral' : 'amber'
          };
        }
        return {
          kicker: 'Lock',
          kickerColor: 'sage',
          html: `<div class="grid-2">
            ${card('Supplier', 'Waits', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
            ${card('Bank', 'Lends', { size: 'tall', hi: 'sky', valColor: 'sky', big: true })}
          </div>`,
          strip: '3y Cap · Cycle',
          stripHi: 'sage'
        };
      }
    }
  );
})();
