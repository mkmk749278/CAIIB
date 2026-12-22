/* Chapter 3: Gold Card & Status Holders (524.50 - 699.45s) */
(function () {
  'use strict';
  const { card, svgTwoPanel, svgTimeline, svgStarLadder } = window.A14_UI;

  window.A14_SCENES.push(
    // 524.50 - 563.84: Commitment Fee Check (hold 530.57-533.57) + Gold Card Eligibility & Exclusions
    {
      start: 524.50, end: 563.84,
      chapter: 'Ch 3 · Gold Card & Status',
      kicker: 'Recall',
      beats: [533.82, 540.08, 547.12, 559.24],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Fee',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Promise → Buy', 'Fee?', { size: 'tall', hi: 'amber', valColor: 'amber' })}
              ${card('Name', '?', { size: 'tall', hi: '', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s <= 2) {
          return {
            kicker: 'Gold Card',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Recall ✓', 'Commitment', { size: 'tall', hi: 'sage', valColor: 'sage' })}
              ${card('Gold Card', s === 1 ? 'Best Exporters' : 'Good Track', { size: 'tall', hi: 'amber', valColor: 'amber' })}
            </div>`,
            strip: s === 1 ? 'RBI Scheme' : 'MSME Included',
            stripHi: 'amber'
          };
        }
        return {
          kicker: 'Excluded',
          kickerColor: 'coral',
          html: svgTwoPanel(
            s === 3 ? 'left' : 'right',
            'Out 1', 'ECGC SAL', 'Case-by-Case',
            'Out 2', '> 10%', 'Overdues',
            '#e67a68', '#e67a68'
          ),
          strip: '',
          stripHi: 'coral'
        };
      }
    },

    // 563.84 - 611.68: Gold Card Limits (hold 569.86-573.86), Speed & Perks
    {
      start: 563.84, end: 611.68,
      chapter: 'Ch 3 · Gold Card & Status',
      kicker: 'Limits',
      beats: [573.98, 586.90, 594.38, 603.50],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Limits',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Tenor', '3 Years', { size: 'tall', hi: 'sky', valColor: 'sky' })}
              ${card('Standby', '?', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Standby',
            kickerColor: 'sage',
            html: `<div class="grid-3">
              ${card('Tenor', '3 Years', { size: 'tall', hi: 'sky', valColor: 'sky' })}
              ${card('Standby', '≥ 20%', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
              ${card('Record', 'Clean', { size: 'tall', hi: 'amber', valColor: 'amber' })}
            </div>`,
            strip: '',
            stripHi: 'sage'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Speed',
            kickerColor: 'sky',
            html: svgTimeline([
              { top: 'Fresh', mid: '25d', bot: 'New', color: '#78bce8', bg: '#173347' },
              { top: 'Renew', mid: '15d', bot: 'Repeat', color: '#e8b05c', bg: '#3b2d17' },
              { top: 'Ad Hoc', mid: '7d', bot: 'Urgent', color: '#62c79b', bg: '#173a2c' }
            ], 3),
            strip: '',
            stripHi: 'sky'
          };
        }
        return {
          kicker: s === 3 ? 'Perks' : 'Rate',
          kickerColor: 'sage',
          html: `<div class="grid-3">
            ${card('PCFC', 'Priority', { size: 'tall', hi: 'sky', valColor: 'sky' })}
            ${card('Waiver', 'Collat./ECIB', { size: 'tall', hi: 'amber', valColor: 'amber' })}
            ${card('Rate', '≤ Normal', { size: 'tall', hi: s === 4 ? 'sage' : '', valColor: 'sage' })}
          </div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
    },

    // 611.68 - 656.98: DGFT Status Holders (5 Ranks + Privileges + MSME 2x)
    {
      start: 611.68, end: 656.98,
      chapter: 'Ch 3 · Gold Card & Status',
      kicker: 'Status',
      beats: [622.16, 631.24, 638.16, 643.08, 651.50],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'DGFT',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Body', 'DGFT', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
              ${card('Basis', 'Exports', { size: 'tall', hi: 'sky', valColor: 'sky' })}
            </div>`,
            strip: 'Top Exporters',
            stripHi: 'amber'
          };
        }
        if (s === 1) {
          return {
            kicker: '5 Ranks',
            kickerColor: 'amber',
            html: svgStarLadder(5),
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Perks',
            kickerColor: 'sky',
            html: `<div class="grid-2">
              ${card('Clearance', 'Self-Decl.', { size: 'tall', hi: 'sky', valColor: 'sky' })}
              ${card('Schemes', 'No BG', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
            </div>`,
            strip: '',
            stripHi: 'sky'
          };
        }
        if (s === 3) {
          return {
            kicker: 'Routing',
            kickerColor: 'amber',
            html: svgTwoPanel(
              'both',
              'Docs', 'Direct', 'Buyer',
              'Money', 'Via Bank', 'Bank',
              '#78bce8', '#e8b05c'
            ),
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 4) {
          return {
            kicker: 'Free Goods',
            kickerColor: 'sage',
            html: `<div class="grid-2">
              ${card('Cap 1', '₹1 Cr', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
              ${card('Cap 2', '2% Avg', { size: 'tall', hi: 'sky', valColor: 'sky', big: true })}
            </div>`,
            strip: 'Lower Cap',
            stripHi: 'sage'
          };
        }
        return {
          kicker: 'MSME',
          kickerColor: 'amber',
          html: `<div class="grid-2">
            ${card('Micro/Small', '2×', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
            ${card('For', '1★ Only', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
          </div>`,
          strip: '',
          stripHi: 'amber'
        };
      }
    },

    // 656.98 - 699.45: Dec 2024 Trap & Oct 2026 Rule (hold 665.44-669.44)
    {
      start: 656.98, end: 699.45,
      chapter: 'Ch 3 · Gold Card & Status',
      kicker: 'Trap',
      beats: [669.68, 677.40, 689.46],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Dec 2024',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('10% Write-Off', 'Still?', { size: 'tall', hi: 'amber', valColor: 'amber' })}
              ${card('Today', '?', { size: 'tall', hi: '', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Old Rule',
            kickerColor: 'coral',
            html: svgTwoPanel(
              'left',
              'Status', '10%', 'Old',
              'Others', '5%', 'Old',
              '#e67a68', '#e67a68'
            ),
            strip: 'Superseded',
            stripHi: 'coral'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Oct 2026',
            kickerColor: 'sage',
            html: svgTwoPanel(
              'right',
              '10% / 5%', 'Gone', 'Old',
              'Oct 2026', 'Bank Policy', 'Current',
              '#e67a68', '#62c79b'
            ),
            strip: '',
            stripHi: 'sage'
          };
        }
        return {
          kicker: 'Small Bills',
          kickerColor: 'sky',
          html: `<div class="grid-2">
            ${card('Bill', '≤ ₹10L', { size: 'tall', hi: 'sky', valColor: 'sky', big: true })}
            ${card('Rule', 'Self-Decl.', { size: 'tall', hi: 'sage', valColor: 'sage' })}
          </div>`,
          strip: '',
          stripHi: 'sky'
        };
      }
    }
  );
})();
