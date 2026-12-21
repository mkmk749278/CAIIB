/* Chapter 3: Unpaid Bills & Crystallisation (477.40 - 883.00s) */
(function () {
  'use strict';
  const { card, svgCounter, svgTimeline, calcScene } = window.A12_UI;

  window.A12_SCENES.push(
    // 477.40 - 523.84: Overdue check (holds 483.29-486.29 & 503.39-506.39) + Crystallisation intro
    {
      start: 477.40, end: 523.84,
      chapter: 'Ch 3 · Crystallisation',
      kicker: 'Unpaid',
      beats: [480.8, 486.4, 494.7, 499.0, 506.7, 515.4],
      render: (t, s) => {
        if (s <= 2) {
          const rev = s >= 2;
          return {
            kicker: rev ? '25 May' : 'NDD',
            kickerColor: rev ? 'coral' : 'amber',
            html: `<div class="hero-panel ${rev ? 'hi-coral' : (s === 0 ? 'hi-amber' : 'hi-sky')}">
              <div class="c-lbl">1 Mar + Days?</div>
              <div class="c-val big ${rev ? 'coral' : 'amber'}">${rev ? '85d → 25 May' : '?'}</div>
            </div>`,
            strip: rev ? 'Overdue' : 'Notional Due',
            stripHi: rev ? 'coral' : 'amber'
          };
        }
        if (s <= 4) {
          return {
            kicker: 'Overdue',
            kickerColor: 'coral',
            html: `<div class="grid-2">
              ${card('Usance', 'Past Due', { size: 'tall', hi: s === 3 ? 'coral' : '', valColor: 'coral' })}
              ${card('Sight', 'NTP + Grace', { size: 'tall', hi: s === 4 ? 'amber' : '', valColor: 'amber' })}
            </div>`,
            strip: 'Rule',
            stripHi: s === 4 ? 'amber' : 'coral'
          };
        }
        return {
          kicker: s >= 6 ? 'Crystallisation' : 'FX Risk',
          kickerColor: 'coral',
          html: `<div class="grid-2">
            ${card('Before', '$100,000', { size: 'tall', hi: s === 5 ? 'amber' : '', valColor: 'amber', sub: 'Floating' })}
            ${card('After', 'Fixed INR', { size: 'tall', hi: s >= 6 ? 'coral' : '', valColor: 'coral', sub: 'Locked' })}
          </div>`,
          strip: s >= 6 ? 'USD → INR' : 'Risk Shifts',
          stripHi: s >= 6 ? 'coral' : 'amber'
        };
      }
    },

    // 523.84 - 572.04: FEDAI policy, legacy 30d, externalisation, 25 May + 30d hold (567.81-571.81)
    {
      start: 523.84, end: 572.04,
      chapter: 'Ch 3 · Crystallisation Day',
      kicker: 'FEDAI',
      beats: [531.9, 539.0, 543.8, 553.0, 561.2],
      render: (t, s) => {
        if (s <= 2) {
          return {
            kicker: 'FEDAI',
            kickerColor: 'sky',
            html: `<div class="grid-2">
              ${card('Today', 'Bank Policy', { size: 'tall', hi: s === 0 ? 'sage' : '', valColor: 'sage' })}
              ${card('Legacy', '30 Days', { size: 'tall', hi: s >= 1 ? 'amber' : '', valColor: 'amber' })}
            </div>`,
            strip: s === 0 ? 'No Fixed Day' : (s === 1 ? 'Old Rule: 30d' : 'Holiday → Next Day'),
            stripHi: s === 0 ? 'sage' : 'amber'
          };
        }
        if (s <= 4) {
          return {
            kicker: 'Externalisation',
            kickerColor: 'coral',
            html: `<div class="hero-panel ${s === 3 ? 'hi-coral' : 'hi-amber'}">
              <div class="c-lbl">FX Blocked</div>
              <div class="c-val big coral">Still Crystallise</div>
            </div>`,
            strip: 'Per Policy',
            stripHi: s === 3 ? 'coral' : 'amber'
          };
        }
        return {
          kicker: 'Date',
          kickerColor: 'amber',
          html: `<div class="hero-panel hi-amber">
            <div class="c-lbl">25 May + 30d</div>
            <div class="c-val big amber">Date ?</div>
          </div>`,
          strip: '30d Policy',
          stripHi: 'amber'
        };
      }
    },

    // 572.04 - 645.34: 24 June, Counter SELL side (holds 581.33-585.33 & 606.63-612.63), ₹86.40L, Exch Loss ₹60,000
    {
      start: 572.04, end: 645.34,
      chapter: 'Ch 3 · TT Selling Rate',
      kicker: '24 June',
      beats: [585.6, 592.7, 601.5, 612.8, 624.5, 629.5, 634.6],
      render: (t, s) => {
        if (s <= 1) {
          const rev = s >= 1;
          return {
            kicker: rev ? 'Sells $' : '24 Jun',
            kickerColor: rev ? 'coral' : 'amber',
            html: svgCounter(rev ? 'sell' : 'both', 'Buy', rev ? 'TT Sell' : 'Sell ?', '$ In', '$ Out'),
            strip: rev ? 'Bank Sells' : 'Which Side?',
            stripHi: rev ? 'coral' : 'amber'
          };
        }
        if (s <= 4) {
          const revVal = s >= 4;
          return {
            kicker: revVal ? 'INR Debt' : 'TT Selling',
            kickerColor: revVal ? 'coral' : 'amber',
            html: `<div class="grid-2">
              ${card('Rate', '₹86.40', { size: 'tall', hi: s === 2 ? 'coral' : '', valColor: 'coral' })}
              ${card('$100,000', revVal ? '₹86,40,000' : '?', { size: 'tall', hi: s === 3 ? 'amber' : (revVal ? 'coral' : ''), valColor: revVal ? 'coral' : 'amber', big: true })}
            </div>`,
            strip: 'Unpaid → TT Selling',
            stripHi: revVal ? 'coral' : 'amber'
          };
        }
        if (s <= 6) {
          return {
            kicker: 'Trap',
            kickerColor: 'coral',
            html: svgCounter(s >= 5 ? 'sell' : 'both', 'Lower', 'Higher + Mgn', 'Buy', s >= 6 ? '+ Margin' : 'Sell'),
            strip: 'Higher + Margin',
            stripHi: 'coral'
          };
        }
        return {
          kicker: 'Exch Loss',
          kickerColor: 'coral',
          html: `<div class="grid-3">
            ${card('Debt', '₹86,40,000', { size: 'tall', hi: 'coral', valColor: 'coral' })}
            ${card('Advance', '₹85,80,000', { size: 'tall', hi: 'sky', valColor: 'sky' })}
            ${card('Loss', '₹60,000', { size: 'tall', hi: 'amber', valColor: 'coral', big: true })}
          </div>`,
          strip: '86.40L − 85.80L = ₹60,000',
          stripHi: 'coral'
        };
      }
    },

    // 645.34 - 700.92: Overdue interest 30d @ 10.95% (hold 667.57-677.57) -> ₹77,220 -> Total ₹87,17,220
    {
      start: 645.34, end: 700.92,
      chapter: 'Ch 3 · Overdue Interest',
      kicker: '30d Overdue',
      beats: [652.0, 661.5, 677.9, 685.8, 691.8],
      render: (t, s) => {
        if (s <= 3) {
          const rev = s >= 3;
          const act = s === 0 ? 0 : (s <= 2 ? 1 : 2);
          const disp = s === 0 ? '85,80,000' : (s === 1 ? '10.95% · 30d' : (s === 2 ? '÷ 365' : '₹77,220'));
          return {
            kicker: rev ? 'Overdue' : '30d Int',
            kickerColor: rev ? 'coral' : 'amber',
            html: calcScene(
              rev ? 'Paid' : '30d',
              [
                ['Advance', '₹85,80,000'],
                ['Rate', '10.95% × 30 ÷ 365'],
                ['Int', rev ? '₹77,220' : '?']
              ],
              rev ? 2 : act,
              disp,
              rev ? 'coral' : 'amber'
            ),
            strip: rev ? 'Debt: ₹86,40,000' : '85,80,000 × 0.1095 × 30 ÷ 365',
            stripHi: rev ? 'coral' : 'amber'
          };
        }
        return {
          kicker: s >= 5 ? 'Summary' : 'Total Dues',
          kickerColor: 'coral',
          html: `<div class="grid-3">
            ${card('Debt', '₹86,40,000', { size: 'tall', hi: s === 4 ? 'amber' : '', valColor: 'amber' })}
            ${card('30d', '+ ₹77,220', { size: 'tall', hi: s === 5 ? 'coral' : '', valColor: 'coral' })}
            ${card('Total', '₹87,17,220', { size: 'tall', hi: s === 5 ? 'coral' : 'sky', valColor: 'coral' })}
          </div>`,
          strip: 'TT Sell + Overdue',
          stripHi: s === 5 ? 'coral' : 'amber'
        };
      }
    },

    // 700.92 - 751.34: Late Realisation 14 Jul (hold 709.01-713.01) + Nostro value date + Collection contrast
    {
      start: 700.92, end: 751.34,
      chapter: 'Ch 3 · Late Realisation',
      kicker: '14 Jul',
      beats: [713.3, 720.6, 735.4, 742.0],
      render: (t, s) => {
        if (s <= 2) {
          const rev = s >= 1;
          return {
            kicker: rev ? 'TT Buying' : '14 Jul',
            kickerColor: rev ? 'sage' : 'sky',
            html: svgTimeline([
              { top: '24 Jun', mid: '₹86.40L', bot: 'Debt', color: '#e67a68', bg: '#3f201b' },
              { top: '14 Jul', mid: rev ? 'TT Buy' : 'Rate?', bot: rev ? '₹85.95' : 'Nostro', color: '#62c79b', bg: '#173a2c' },
              { top: 'FX', mid: rev ? '₹85.95L' : '?', bot: '14 Jul', color: '#e8b05c', bg: '#3b2d17' }
            ], s === 0 ? 1 : (s === 1 ? 2 : 1)),
            strip: s >= 2 ? 'Value Date' : (rev ? '× ₹85.95' : 'Nostro'),
            stripHi: rev ? 'sage' : 'sky'
          };
        }
        return {
          kicker: 'Collection',
          kickerColor: 'sky',
          html: `<div class="grid-2">
            ${card('No Advance', 'No Crystallise', { size: 'tall', hi: s === 3 ? 'sky' : '', valColor: 'sky' })}
            ${card('On Credit', 'TT Buy', { size: 'tall', hi: s === 4 ? 'sage' : '', valColor: 'sage' })}
          </div>`,
          strip: 'Collection Contrast',
          stripHi: s === 4 ? 'sage' : 'sky'
        };
      }
    },

    // 751.34 - 794.86: 20d interest on ₹86.40L = ₹51,840 + Final shortfall hold (777.10-787.10) -> ₹96,840
    {
      start: 751.34, end: 794.86,
      chapter: 'Ch 3 · Final Settlement',
      kicker: '20d Int',
      beats: [760.5, 767.0, 772.0, 787.2],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: '20d Int',
            kickerColor: 'amber',
            html: calcScene(
              '20d',
              [
                ['Debt', '₹86,40,000'],
                ['Rate', '10.95% × 20 ÷ 365'],
                ['Int', s >= 1 ? '₹51,840' : '?']
              ],
              s === 0 ? 1 : 2,
              s === 0 ? '86,40,000' : '₹51,840',
              'coral'
            ),
            strip: '24 Jun → 14 Jul',
            stripHi: s >= 1 ? 'coral' : 'amber'
          };
        }
        const rev = s >= 4;
        return {
          kicker: rev ? 'Payable' : 'Your Turn',
          kickerColor: rev ? 'coral' : 'amber',
          html: `<div class="grid-3">
            ${card('Gap', rev ? '₹45,000' : '86.40 − 85.95', { size: 'tall', hi: s === 2 ? 'amber' : '', valColor: 'amber' })}
            ${card('20d', '+ ₹51,840', { size: 'tall', hi: s === 3 ? 'sky' : '', valColor: 'sky' })}
            ${card('Pays', rev ? '₹96,840' : '?', { size: 'tall', hi: rev ? 'coral' : '', valColor: rev ? 'coral' : 'amber', big: true })}
          </div>`,
          strip: rev ? '45,000 + 51,840 = ₹96,840' : 'Net Payable',
          stripHi: rev ? 'coral' : 'amber'
        };
      }
    },

    // 794.86 - 855.46: Dishonour, EDPMS stays open, Dec 2025 Performance Guarantee set-off
    {
      start: 794.86, end: 855.46,
      chapter: 'Ch 3 · EDPMS & Set-Off',
      kicker: 'Dishonour',
      beats: [803.7, 812.3, 822.5, 831.1, 840.7, 848.0],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Dishonour',
            kickerColor: 'coral',
            html: `<div class="hero-panel hi-coral">
              <div class="c-lbl">Before Crystallisation</div>
              <div class="c-val big coral">TT Sell + Charges</div>
            </div>`,
            strip: 'Recover Bill',
            stripHi: 'coral'
          };
        }
        if (s <= 3) {
          return {
            kicker: 'EDPMS',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Own INR', 'Stops Int', { size: 'tall', hi: s === 2 ? 'sky' : '', valColor: 'sky' })}
              ${card('EDPMS', 'Open', { size: 'tall', hi: s === 1 || s === 3 ? 'coral' : '', valColor: 'coral' })}
            </div>`,
            strip: 'Open Till FX Lands',
            stripHi: s === 2 ? 'sky' : 'coral'
          };
        }
        return {
          kicker: 'Dec 25 · Set-Off',
          kickerColor: 'sage',
          html: svgTimeline([
            { top: '1', mid: 'EDPMS', bot: 'Close', color: '#62c79b', bg: '#173a2c' },
            { top: '2', mid: 'Set-Off', bot: 'BG', color: '#e67a68', bg: '#3f201b' },
            { top: '3', mid: 'Balance', bot: 'Credit', color: '#e8b05c', bg: '#3b2d17' }
          ], s === 4 ? 0 : (s === 5 ? 1 : 2)),
          strip: '1 → 2 → 3',
          stripHi: s === 4 ? 'sage' : (s === 5 ? 'coral' : 'amber')
        };
      }
    },

    // 855.46 - 883.00: 2 Quick checks (holds 860.30-863.30 & 870.30-873.30)
    {
      start: 855.46, end: 883.00,
      chapter: 'Ch 3 · Checks',
      kicker: 'Check 1',
      beats: [863.6, 867.0, 873.6, 878.0],
      render: (t, s) => {
        if (s <= 1) {
          const rev = s >= 1;
          return {
            kicker: rev ? 'Answer' : 'Check 1',
            kickerColor: rev ? 'coral' : 'amber',
            html: `<div class="hero-panel ${rev ? 'hi-coral' : 'hi-amber'}">
              <div class="c-lbl">Crystallisation Rate?</div>
              <div class="c-val big ${rev ? 'coral' : 'amber'}">${rev ? 'TT Selling' : '?'}</div>
            </div>`,
            strip: 'Unpaid → INR',
            stripHi: rev ? 'coral' : 'amber'
          };
        }
        const rev2 = s >= 3;
        return {
          kicker: rev2 ? 'Answer' : 'Check 2',
          kickerColor: rev2 ? 'sage' : 'sky',
          html: `<div class="grid-2">
            ${card('Unpaid', 'TT Sell', { size: 'tall', hi: s === 4 ? 'coral' : '', valColor: 'coral' })}
            ${card('Late FX', rev2 ? 'TT Buy' : '?', { size: 'tall', hi: s === 3 ? 'sage' : (s === 2 ? 'sky' : ''), valColor: rev2 ? 'sage' : 'amber', big: true })}
          </div>`,
          strip: rev2 ? 'Value Date' : 'Afterwards',
          stripHi: rev2 ? 'sage' : 'sky'
        };
      }
    }
  );
})();
