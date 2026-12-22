/* Chapter 1: Warm-Up & Factoring (0.00 - 318.60s) */
(function () {
  'use strict';
  const { card, svgTwoExporters, svgThreeParty, svgTwoPanel, calcScene } = window.A14_UI;

  window.A14_SCENES.push(
    // 0.00 - 35.26: Two Exporters Hook + A13 Homework (hold 20.48-26.48)
    {
      start: 0.00, end: 35.26,
      chapter: 'Ch 1 · Factoring',
      kicker: 'Exporters',
      beats: [5.5, 10.96, 26.55, 31.20],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: 'Desk',
            kickerColor: 'amber',
            html: svgTwoExporters(s === 0 ? 0 : 1, 'Cash Today', 'No Risk'),
            strip: s === 0 ? 'Cash Today' : 'Sell Bills',
            stripHi: 'amber'
          };
        }
        const ans1 = s >= 3;
        const ans2 = s >= 4;
        return {
          kicker: ans1 ? 'Answer' : 'Homework',
          kickerColor: ans1 ? 'sage' : 'amber',
          html: calcScene(
            'Total',
            [
              ['$50k × 86.2', ans1 ? '₹43,10,000' : '?'],
              ['30d · 10.95%', ans1 ? '+ ₹38,790' : '?']
            ],
            ans2 ? 1 : (ans1 ? 0 : -1),
            ans2 ? '₹43,48,790' : (ans1 ? '₹43,10,000' : '?'),
            ans2 ? 'sage' : 'amber'
          ),
          strip: '',
          stripHi: ans2 ? 'sage' : 'amber'
        };
      }
    },

    // 35.26 - 68.86: Tiruppur vs Coimbatore + Split (hold 56.70-59.70)
    {
      start: 35.26, end: 68.86,
      chapter: 'Ch 1 · Factoring',
      kicker: 'Cases',
      beats: [44.18, 51.16, 59.96, 64.50],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Tiruppur',
            kickerColor: 'sky',
            html: svgTwoExporters(0, '20 buyers · 90d', 'Waiting'),
            strip: 'Many Small',
            stripHi: 'sky'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Coimbatore',
            kickerColor: 'amber',
            html: svgTwoExporters(1, '20 buyers · 90d', '$2M · 5y'),
            strip: 'One Big',
            stripHi: 'amber'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Call',
            kickerColor: 'amber',
            html: svgTwoExporters(2, '20 · 90d', '$2M · 5y'),
            strip: 'Sell?',
            stripHi: 'amber'
          };
        }
        return {
          kicker: 'Tools',
          kickerColor: 'sage',
          html: svgTwoPanel(
            s >= 4 ? 'right' : 'left',
            'Many Small', 'Factoring', 'Tiruppur',
            'One Big', 'Forfaiting', 'Coimbatore',
            '#78bce8', '#e8b05c'
          ),
          strip: '',
          stripHi: s >= 4 ? 'amber' : 'sky'
        };
      }
    },

    // 68.86 - 94.78: Recourse Teaser (hold 84.98-88.98) + Exam Weight
    {
      start: 68.86, end: 94.78,
      chapter: 'Ch 1 · Factoring',
      kicker: 'Recourse',
      beats: [77.42, 89.24],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Recall',
            kickerColor: 'coral',
            html: svgTwoPanel(
              'left',
              'Discount', 'Recourse', 'Back',
              'Outright', 'None', 'Leaves',
              '#e67a68', '#62c79b'
            ),
            strip: 'Claim Back',
            stripHi: 'coral'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Forfaiting',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('A', 'With', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
              ${card('B', 'Without', { size: 'tall', hi: 'sky', valColor: 'sky', big: true })}
            </div>`,
            strip: 'Recourse?',
            stripHi: 'amber'
          };
        }
        return {
          kicker: 'Exam',
          kickerColor: 'sage',
          html: `<div class="grid-3">
            ${card('Factoring', 'Asked', { size: 'tall', hi: 'sky', valColor: 'sky' })}
            ${card('Status', 'Asked', { size: 'tall', hi: 'amber', valColor: 'amber' })}
            ${card('DDA', 'Asked', { size: 'tall', hi: 'sage', valColor: 'sage' })}
          </div>`,
          strip: 'High Yield',
          stripHi: 'sage'
        };
      }
    },

    // 94.78 - 125.84: Assignment, 3 Parties & 4 Functions (hold 112.49-115.49)
    {
      start: 94.78, end: 125.84,
      chapter: 'Ch 1 · Factoring',
      kicker: 'Factoring',
      beats: [103.32, 110.18, 115.74, 120.78],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: s === 0 ? 'Assignment' : 'Parties',
            kickerColor: 'sky',
            html: svgThreeParty([
              { top: 'Seller', mid: 'Assignor', bot: 'Owed', color: '#78bce8', bg: '#173347' },
              { top: 'Buyer', mid: 'Factor', bot: 'Pays', color: '#e8b05c', bg: '#3b2d17' },
              { top: 'Client', mid: 'Debtor', bot: 'Owes', color: '#62c79b', bg: '#173a2c' }
            ], s === 0 ? 1 : 3, 'in'),
            strip: '',
            stripHi: 'sky'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Functions',
            kickerColor: 'amber',
            html: `<div class="grid-2x2">
              ${card('1', '?', { size: 'compact', hi: 'amber', valColor: 'amber' })}
              ${card('2', '?', { size: 'compact', hi: 'amber', valColor: 'amber' })}
              ${card('3', '?', { size: 'compact', hi: 'amber', valColor: 'amber' })}
              ${card('4', '?', { size: 'compact', hi: 'amber', valColor: 'amber' })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        const f4 = s >= 4;
        return {
          kicker: 'Functions',
          kickerColor: 'sage',
          html: `<div class="grid-2x2">
            ${card('1', 'Advance', { size: 'compact', hi: 'sky', valColor: 'sky' })}
            ${card('2', 'Ledger', { size: 'compact', hi: 'amber', valColor: 'amber' })}
            ${card('3', f4 ? 'Collect' : '...', { size: 'compact', hi: f4 ? 'sage' : '', valColor: f4 ? 'sage' : 'amber' })}
            ${card('4', f4 ? 'Bad-Debt' : '...', { size: 'compact', hi: f4 ? 'coral' : '', valColor: f4 ? 'coral' : 'amber' })}
          </div>`,
          strip: '',
          stripHi: f4 ? 'sage' : 'sky'
        };
      }
    },

    // 125.84 - 144.98: Recourse & Exposure Booking
    {
      start: 125.84, end: 144.98,
      chapter: 'Ch 1 · Factoring',
      kicker: 'Recourse',
      beats: [132.36, 138.00],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Recourse',
            kickerColor: 'coral',
            html: svgTwoPanel(
              'both',
              'With', 'Seller', 'Exposure',
              'Without', 'Buyer', 'Exposure',
              '#e67a68', '#62c79b'
            ),
            strip: '',
            stripHi: 'amber'
          };
        }
        return {
          kicker: 'Rule',
          kickerColor: 'sage',
          html: `<div class="grid-3">
            ${card('With', 'Seller', { size: 'tall', hi: 'coral', valColor: 'coral' })}
            ${card('Limited', 'Shared', { size: 'tall', hi: 'amber', valColor: 'amber' })}
            ${card('Without', 'Buyer', { size: 'tall', hi: 'sage', valColor: 'sage' })}
          </div>`,
          strip: 'Follows Risk',
          stripHi: 'sage'
        };
      }
    },

    // 144.98 - 194.00: Who May Factor + Domestic vs Export (hold 165.39-168.39)
    {
      start: 144.98, end: 194.00,
      chapter: 'Ch 1 · Factoring',
      kicker: 'Eligibility',
      beats: [155.54, 162.58, 168.68, 175.24, 183.56],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: s === 0 ? 'Eligible' : 'NBFC',
            kickerColor: 'amber',
            html: svgTwoPanel(
              s === 0 ? 'left' : 'right',
              'Banks', 'Exempt', 'No Reg.',
              'NBFC', '≥ 50%', 'Assets & Inc.',
              '#62c79b', '#e8b05c'
            ),
            strip: '',
            stripHi: s === 0 ? 'sage' : 'amber'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Check',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Export Only?', '?', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
              ${card('Domestic?', '?', { size: 'tall', hi: 'sky', valColor: 'sky', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 3) {
          return {
            kicker: 'Answer',
            kickerColor: 'sage',
            html: svgTwoPanel(
              'both',
              'Domestic', 'Common', 'India',
              'Export', 'One Kind', 'Global',
              '#62c79b', '#78bce8'
            ),
            strip: 'No · Both',
            stripHi: 'sage'
          };
        }
        return {
          kicker: s === 4 ? '2-Factor' : '2026',
          kickerColor: 'sky',
          html: svgThreeParty([
            { top: 'India', mid: 'Export', bot: 'Seller', color: '#78bce8', bg: '#173347' },
            { top: 'Abroad', mid: 'Import', bot: 'Buyer', color: '#e8b05c', bg: '#3b2d17' },
            { top: '2026', mid: 'Policy', bot: 'Bank', color: '#62c79b', bg: '#173a2c' }
          ], s === 4 ? 1 : 2, 'fwd'),
          strip: '',
          stripHi: 'sky'
        };
      }
    },

    // 194.00 - 258.82: Worked Factoring Sum ($60k) (holds 203.36-207.36 & 236.20-248.20)
    {
      start: 194.00, end: 258.82,
      chapter: 'Ch 1 · Factoring',
      kicker: 'Sum',
      beats: [207.66, 217.94, 227.48, 248.52, 254.00],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Advance',
            kickerColor: 'amber',
            html: calcScene(
              '80%',
              [
                ['Invoices', '$60,000'],
                ['Advance', '?']
              ],
              0,
              '?',
              'amber'
            ),
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Costs',
            kickerColor: 'sky',
            html: calcScene(
              'Advance',
              [
                ['Fee 0.5%', 'Invoices'],
                ['Int 7% · 90d', '$48,000']
              ],
              1,
              '$48,000',
              'sage'
            ),
            strip: '',
            stripHi: 'sage'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Year',
            kickerColor: 'coral',
            html: svgTwoPanel(
              'left',
              'USD', '360d', 'Dollars',
              'INR', '365d', 'Rupees',
              '#e67a68', '#78bce8'
            ),
            strip: 'USD = 360',
            stripHi: 'coral'
          };
        }
        if (s === 3) {
          return {
            kicker: 'Balance',
            kickerColor: 'amber',
            html: calcScene(
              'Net',
              [
                ['Fee 0.5%', '?'],
                ['Int ÷ 360', '?'],
                ['$12k − Costs', '?']
              ],
              -1,
              '?',
              'amber'
            ),
            strip: '',
            stripHi: 'amber'
          };
        }
        const done = s >= 5;
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: calcScene(
            'Balance',
            [
              ['Fee', '$300'],
              ['Int ($48k)', '$840'],
              ['Net', '$10,860']
            ],
            done ? 2 : 1,
            done ? '$10,860' : '$840',
            'sage'
          ),
          strip: '',
          stripHi: 'sage'
        };
      }
    },

    // 258.82 - 318.60: TReDS, Kalyanasundaram 1988 & 2 Checks (holds 296.82-299.82 & 307.08-310.08)
    {
      start: 258.82, end: 318.60,
      chapter: 'Ch 1 · Factoring',
      kicker: 'TReDS',
      beats: [265.96, 273.96, 280.14, 290.34, 300.10, 310.36],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: 'TReDS',
            kickerColor: 'sky',
            html: `<div class="grid-3">
              ${card('Seller', 'MSME', { size: 'tall', hi: 'sky', valColor: 'sky' })}
              ${card('Price', 'Bid', { size: 'tall', hi: s === 1 ? 'amber' : '', valColor: 'amber' })}
              ${card('Recourse', 'None', { size: 'tall', hi: s === 1 ? 'sage' : '', valColor: 'sage' })}
            </div>`,
            strip: '',
            stripHi: 'sky'
          };
        }
        if (s <= 3) {
          return {
            kicker: s === 2 ? '1988' : 'Dec 2023',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Year', '1988', { size: 'tall', hi: 'sky', valColor: 'sky', big: true })}
              ${card('Group', 'Kalyanasundaram', { size: 'tall', hi: 'amber', valColor: 'amber' })}
            </div>`,
            strip: 'Factoring Group',
            stripHi: 'amber'
          };
        }
        if (s === 4) {
          return {
            kicker: 'Check 1',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('No Recourse', 'Exposure?', { size: 'tall', hi: 'amber', valColor: 'amber' })}
              ${card('On', '?', { size: 'tall', hi: '', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 5) {
          return {
            kicker: 'Check 2',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('1 ✓', 'Debtor', { size: 'tall', hi: 'sage', valColor: 'sage' })}
              ${card('Banks Reg.?', '?', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        return {
          kicker: 'Verified',
          kickerColor: 'sage',
          html: `<div class="grid-2">
            ${card('No Recourse', 'Debtor', { size: 'tall', hi: 'sage', valColor: 'sage' })}
            ${card('Banks', 'Exempt', { size: 'tall', hi: 'sage', valColor: 'sage' })}
          </div>`,
          strip: 'Follows Risk',
          stripHi: 'sage'
        };
      }
    }
  );
})();
