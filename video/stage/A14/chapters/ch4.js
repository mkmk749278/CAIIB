/* Chapter 4: EEFC, FCA Abroad, DDA & Old Rules (699.45 - 911.86s) */
(function () {
  'use strict';
  const { card, svgTwoPanel } = window.A14_UI;

  window.A14_SCENES.push(
    // 699.45 - 738.72: Hamburg Pays Check (hold 705.35-708.35) + EEFC Eligibility & Credits
    {
      start: 699.45, end: 738.72,
      chapter: 'Ch 4 · Export Accounts',
      kicker: 'Hamburg',
      beats: [708.56, 714.66, 728.04],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'USD',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Convert?', 'Now?', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
              ${card('Call', '?', { size: 'tall', hi: '', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 1) {
          return {
            kicker: 'EEFC',
            kickerColor: 'sage',
            html: `<div class="grid-2">
              ${card('Answer', 'NO', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
              ${card('Park', 'EEFC', { size: 'tall', hi: 'sky', valColor: 'sky', big: true })}
            </div>`,
            strip: '',
            stripHi: 'sage'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Eligibility',
            kickerColor: 'sky',
            html: `<div class="grid-2">
              ${card('Who', 'Resident', { size: 'tall', hi: 'sky', valColor: 'sky' })}
              ${card('Cap', '100%', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
            </div>`,
            strip: 'AD Bank',
            stripHi: 'sky'
          };
        }
        return {
          kicker: 'Credits',
          kickerColor: 'amber',
          html: svgTwoPanel(
            'both',
            'YES', 'Earnings', 'Exports · Prof.',
            'NO', 'Blocked', 'Loans · Inv · ECGC',
            '#62c79b', '#e67a68'
          ),
          strip: '',
          stripHi: 'amber'
        };
      }
    },

    // 738.72 - 786.88: EEFC Interest Check (hold 742.46-745.46) + Next-Month Sweep + FCA Abroad / IFSC
    {
      start: 738.72, end: 786.88,
      chapter: 'Ch 4 · Export Accounts',
      kicker: 'Interest',
      beats: [745.70, 759.82, 772.46, 780.00],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Check',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('EEFC', 'Interest?', { size: 'tall', hi: 'amber', valColor: 'amber' })}
              ${card('Call', '?', { size: 'tall', hi: '', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 1) {
          return {
            kicker: 'EEFC',
            kickerColor: 'coral',
            html: `<div class="grid-3">
              ${card('Interest', '0%', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
              ${card('Loans', 'NO', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
              ${card('Re-Credit', 'NO', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'coral'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Sweep',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Convert', 'Next Month', { size: 'tall', hi: 'amber', valColor: 'amber' })}
              ${card('Role', 'Parking', { size: 'tall', hi: 'sky', valColor: 'sky' })}
            </div>`,
            strip: 'Last Day',
            stripHi: 'amber'
          };
        }
        return {
          kicker: s === 3 ? 'Abroad' : 'IFSC',
          kickerColor: 'sky',
          html: svgTwoPanel(
            s === 3 ? 'left' : 'right',
            'Abroad', 'Next Month', 'End',
            'IFSC', '3 Months', 'GIFT City',
            '#78bce8', '#62c79b'
          ),
          strip: '',
          stripHi: s === 3 ? 'sky' : 'sage'
        };
      }
    },

    // 786.88 - 850.92: Diamond Dollar Account (DDA) + Apr 2025 3-yr Trap + Rules
    {
      start: 786.88, end: 850.92,
      chapter: 'Ch 4 · Export Accounts',
      kicker: 'DDA',
      beats: [796.10, 805.32, 814.00, 826.72, 837.30, 844.16],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'DDA',
            kickerColor: 'sky',
            html: `<div class="grid-2">
              ${card('Who', 'Diamonds', { size: 'tall', hi: 'sky', valColor: 'sky' })}
              ${card('Also', 'Jewellery', { size: 'tall', hi: 'amber', valColor: 'amber' })}
            </div>`,
            strip: '',
            stripHi: 'sky'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Criteria',
            kickerColor: 'sage',
            html: `<div class="grid-2">
              ${card('Track', '3 Years', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
              ${card('3y Avg', '≥ ₹3 Cr', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'sage'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Average',
            kickerColor: 'sky',
            html: `<div class="grid-2">
              ${card('Slow Yr', 'OK ✓', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
              ${card('3y Avg', '≥ ₹3 Cr', { size: 'tall', hi: 'sky', valColor: 'sky', big: true })}
            </div>`,
            strip: '',
            stripHi: 'sky'
          };
        }
        if (s === 3) {
          return {
            kicker: 'Apr 2025',
            kickerColor: 'coral',
            html: svgTwoPanel(
              'right',
              'Old', '2 Years', 'Superseded',
              'Now', '3 Years', 'Answer 3',
              '#e67a68', '#62c79b'
            ),
            strip: '',
            stripHi: 'coral'
          };
        }
        if (s === 4) {
          return {
            kicker: 'Terms',
            kickerColor: 'amber',
            html: `<div class="grid-3">
              ${card('Max', '5 DDAs', { size: 'tall', hi: 'amber', valColor: 'amber' })}
              ${card('Currency', 'USD', { size: 'tall', hi: 'sky', valColor: 'sky', big: true })}
              ${card('0% Int', 'CRR+SLR', { size: 'tall', hi: 'coral', valColor: 'coral' })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 5) {
          return {
            kicker: 'Other FC',
            kickerColor: 'coral',
            html: svgTwoPanel(
              'right',
              'Other FC', 'NO', 'Blocked',
              'Except', 'EEFC', 'Allowed',
              '#e67a68', '#62c79b'
            ),
            strip: '',
            stripHi: 'coral'
          };
        }
        return {
          kicker: 'Exam',
          kickerColor: 'sage',
          html: `<div class="grid-2">
            ${card('Jun 2025', 'Asked', { size: 'tall', hi: 'sky', valColor: 'sky' })}
            ${card('Dec 2026', 'Repeated', { size: 'tall', hi: 'amber', valColor: 'amber' })}
          </div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
    },

    // 850.92 - 911.86: Oct 2026 Superseded Rules + 2 Checks (holds 884.10 & 898.34)
    {
      start: 850.92, end: 911.86,
      chapter: 'Ch 4 · Export Accounts',
      kicker: 'Old Rules',
      beats: [863.34, 871.26, 879.72, 887.30, 902.68],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Old Books',
            kickerColor: 'coral',
            html: `<div class="grid-3">
              ${card('1', 'Agent Comm.', { size: 'tall', hi: 'coral', valColor: 'coral' })}
              ${card('2', 'Invoice Cap', { size: 'tall', hi: 'coral', valColor: 'coral' })}
              ${card('3', 'Refunds', { size: 'tall', hi: 'coral', valColor: 'coral' })}
            </div>`,
            strip: '',
            stripHi: 'coral'
          };
        }
        if (s <= 2) {
          return {
            kicker: s === 1 ? 'Oct 2026' : 'Exam',
            kickerColor: 'sage',
            html: svgTwoPanel(
              'right',
              'Old Caps', 'Gone', 'Oct 2026',
              'Today', 'Policy', 'Bank',
              '#e67a68', '#62c79b'
            ),
            strip: '',
            stripHi: 'sage'
          };
        }
        if (s === 3) {
          return {
            kicker: 'Check 1',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Gold Card', 'Standby?', { size: 'tall', hi: 'amber', valColor: 'amber' })}
              ${card('Call', '?', { size: 'tall', hi: '', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 4) {
          return {
            kicker: 'Check 2',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('1 ✓', '≥ 20%', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
              ${card('3y · 2.5Cr', 'DDA?', { size: 'tall', hi: 'amber', valColor: 'amber' })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        return {
          kicker: 'Issuers',
          kickerColor: 'sage',
          html: svgTwoPanel(
            'both',
            'Gold Card', 'Bank', '≥ 20%',
            'Status', 'DGFT', 'DDA ≥ 3Cr',
            '#78bce8', '#62c79b'
          ),
          strip: '',
          stripHi: 'sage'
        };
      }
    }
  );
})();
