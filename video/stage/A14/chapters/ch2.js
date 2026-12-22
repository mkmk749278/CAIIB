/* Chapter 2: Forfaiting & Comparison (318.60 - 524.50s) */
(function () {
  'use strict';
  const { card, svgThreeParty, svgTwoPanel, svgTimeline, calcScene } = window.A14_UI;

  window.A14_SCENES.push(
    // 318.60 - 345.00: TReDS Check (hold 324.18-327.18) + Coimbatore $2M + Aval
    {
      start: 318.60, end: 345.00,
      chapter: 'Ch 2 · Forfaiting',
      kicker: 'Recall',
      beats: [327.28, 338.40],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'TReDS',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Seller', 'Who?', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
              ${card('Answer', '?', { size: 'tall', hi: '', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        return {
          kicker: s === 1 ? 'Coimbatore' : 'Aval',
          kickerColor: s === 1 ? 'sky' : 'amber',
          html: svgThreeParty([
            { top: 'TReDS', mid: 'MSME', bot: '✓', color: '#62c79b', bg: '#173a2c' },
            { top: 'Notes', mid: '$200k × 10', bot: '6m', color: '#78bce8', bg: '#173347' },
            { top: 'Bank', mid: 'AVAL', bot: 'Guarantee', color: '#e8b05c', bg: '#3b2d17' }
          ], s === 1 ? 1 : 2, 'fwd'),
          strip: '',
          stripHi: s === 1 ? 'sky' : 'amber'
        };
      }
    },

    // 345.00 - 378.60: Without Recourse (hold 351.72-354.72) + 4 Risks + Market Practice
    {
      start: 345.00, end: 378.60,
      chapter: 'Ch 2 · Forfaiting',
      kicker: 'Recourse',
      beats: [354.94, 364.82, 371.40],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Default',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Claim Back?', '?', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
              ${card('Recourse', '?', { size: 'tall', hi: '', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Forfait',
            kickerColor: 'sage',
            html: `<div class="grid-2">
              ${card('Answer', 'NO', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
              ${card('Rule', 'No Recourse', { size: 'tall', hi: 'sage', valColor: 'sage' })}
            </div>`,
            strip: 'Outright',
            stripHi: 'sage'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Risks Exit',
            kickerColor: 'sky',
            html: `<div class="grid-2x2">
              ${card('1', 'Buyer', { size: 'compact', hi: 'sky', valColor: 'sky' })}
              ${card('2', 'Country', { size: 'compact', hi: 'amber', valColor: 'amber' })}
              ${card('3', 'Interest', { size: 'compact', hi: 'coral', valColor: 'coral' })}
              ${card('4', 'Currency', { size: 'compact', hi: 'sage', valColor: 'sage' })}
            </div>`,
            strip: '',
            stripHi: 'sky'
          };
        }
        return {
          kicker: 'Terms',
          kickerColor: 'amber',
          html: `<div class="grid-3">
            ${card('Tenor', '6m–5y+', { size: 'tall', hi: 'sky', valColor: 'sky' })}
            ${card('Value', '100%', { size: 'tall', hi: 'sage', valColor: 'sage' })}
            ${card('Rate', 'Fixed', { size: 'tall', hi: 'amber', valColor: 'amber' })}
          </div>`,
          strip: 'One Deal',
          stripHi: 'amber'
        };
      }
    },

    // 378.60 - 443.83: Note 1 & Note 2 Calculations (holds 392.07-404.07 & 421.18-431.18)
    {
      start: 378.60, end: 443.83,
      chapter: 'Ch 2 · Forfaiting',
      kicker: 'Note 1',
      beats: [404.34, 413.28, 431.40, 436.60],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: '180d',
            kickerColor: 'amber',
            html: calcScene(
              'Today',
              [
                ['Face', '$200,000'],
                ['6.4% · 180/360', '?']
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
            kicker: 'Solved',
            kickerColor: 'sage',
            html: calcScene(
              'Today',
              [
                ['Discount', '$6,400'],
                ['Net', '$193,600']
              ],
              1,
              '$193,600',
              'sage'
            ),
            strip: 'Zero Risk',
            stripHi: 'sage'
          };
        }
        if (s === 2) {
          return {
            kicker: '360d',
            kickerColor: 'amber',
            html: calcScene(
              'Today',
              [
                ['Face', '$200,000'],
                ['6.4% · 360/360', '?']
              ],
              0,
              '?',
              'amber'
            ),
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 3) {
          return {
            kicker: 'Solved',
            kickerColor: 'sage',
            html: calcScene(
              'Today',
              [
                ['Discount', '$12,800'],
                ['Net', '$187,200']
              ],
              1,
              '$187,200',
              'sage'
            ),
            strip: '',
            stripHi: 'sage'
          };
        }
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: svgTwoPanel(
            'right',
            '÷ 365', '$187,375', 'Wrong',
            '÷ 360', '$187,200', 'USD',
            '#e67a68', '#62c79b'
          ),
          strip: '',
          stripHi: 'coral'
        };
      }
    },

    // 443.83 - 475.56: 3 Charges (hold 455.16-458.16) + EXIM Bank & URF 800
    {
      start: 443.83, end: 475.56,
      chapter: 'Ch 2 · Forfaiting',
      kicker: 'Charges',
      beats: [451.28, 458.36, 464.22],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Charges',
            kickerColor: 'sky',
            html: svgTimeline([
              { top: '1', mid: 'Commitment', bot: 'Hold', color: '#e8b05c', bg: '#3b2d17' },
              { top: '2', mid: 'Discount', bot: 'Int.', color: '#78bce8', bg: '#173347' },
              { top: '3', mid: 'Docs', bot: 'Fee', color: '#62c79b', bg: '#173a2c' }
            ], 3),
            strip: '',
            stripHi: 'sky'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Fails',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Commitment', 'Refund?', { size: 'tall', hi: 'amber', valColor: 'amber' })}
              ${card('Answer', '?', { size: 'tall', hi: '', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 2) {
          return {
            kicker: 'No Refund',
            kickerColor: 'coral',
            html: `<div class="grid-2">
              ${card('Refund', 'Usually No', { size: 'tall', hi: 'coral', valColor: 'coral' })}
              ${card('Why', 'Funds Held', { size: 'tall', hi: 'amber', valColor: 'amber' })}
            </div>`,
            strip: '',
            stripHi: 'coral'
          };
        }
        return {
          kicker: 'India & ICC',
          kickerColor: 'sky',
          html: svgTwoPanel(
            'both',
            'India', 'EXIM · ADs', 'Forfait',
            'ICC', 'URF 800', 'Optional',
            '#78bce8', '#e8b05c'
          ),
          strip: '',
          stripHi: 'sky'
        };
      }
    },

    // 475.56 - 524.50: Comparison (hold 478.81-483.81) + 2 Checks (holds 505.04 & 513.02)
    {
      start: 475.56, end: 524.50,
      chapter: 'Ch 2 · Forfaiting',
      kicker: 'Compare',
      beats: [484.00, 490.84, 499.84, 502.50, 508.28, 516.28],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Compare',
            kickerColor: 'amber',
            html: svgTwoPanel(
              'both',
              'Factoring', '?', 'Short',
              'Forfaiting', '?', 'Medium',
              '#78bce8', '#e8b05c'
            ),
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Factoring',
            kickerColor: 'sky',
            html: svgTwoPanel(
              'left',
              'Factoring', 'Many Bills', 'Short · Ledger',
              'Forfaiting', '...', 'Next',
              '#78bce8', '#e8b05c'
            ),
            strip: '',
            stripHi: 'sky'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Forfaiting',
            kickerColor: 'amber',
            html: svgTwoPanel(
              'right',
              'Factoring', 'Many Bills', 'Ledger',
              'Forfaiting', 'One Deal', '100% · Aval',
              '#78bce8', '#e8b05c'
            ),
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 3 || s === 4) {
          return {
            kicker: s === 3 ? 'Check 1' : 'Forfaiting',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Forfaiting', 'Recourse?', { size: 'tall', hi: s === 4 ? 'coral' : 'amber', valColor: 'amber' })}
              ${card('Call', '?', { size: 'tall', hi: s === 4 ? 'amber' : '', valColor: 'amber', big: true })}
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
              ${card('1 ✓', 'Without', { size: 'tall', hi: 'sage', valColor: 'sage' })}
              ${card('Ledger?', '?', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        return {
          kicker: 'Rule',
          kickerColor: 'sage',
          html: svgTwoPanel(
            'both',
            'Many Small', 'Factoring', 'Ledger',
            'One Aval', 'Forfaiting', 'No Recourse',
            '#78bce8', '#62c79b'
          ),
          strip: '',
          stripHi: 'sage'
        };
      }
    }
  );
})();
