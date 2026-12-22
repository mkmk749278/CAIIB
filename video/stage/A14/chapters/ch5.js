/* Chapter 5: Surat Branch Case — Surat Star Gems (911.86 - 1037.50s) */
(function () {
  'use strict';
  const { card, calcScene } = window.A14_UI;

  window.A14_SCENES.push(
    // 911.86 - 945.98: Case Brief (Surat Star Gems)
    {
      start: 911.86, end: 945.98,
      chapter: 'Ch 5 · Surat Case',
      kicker: 'Surat',
      beats: [922.00, 933.70, 940.00],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: 'Surat',
            kickerColor: 'sky',
            html: `<div class="grid-3">
              ${card('Track', '4 Yrs', { size: 'tall', hi: 'sky', valColor: 'sky' })}
              ${card('Wants', '2 DDAs', { size: 'tall', hi: s === 1 ? 'amber' : '', valColor: 'amber' })}
              ${card('EEFC', '$400k', { size: 'tall', hi: s === 1 ? 'sage' : '', valColor: 'sage' })}
            </div>`,
            strip: '',
            stripHi: 'sky'
          };
        }
        return {
          kicker: 'Facts',
          kickerColor: 'amber',
          html: `<div class="grid-2">
            ${card('Existing', '4 DDAs', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
            ${card('Turnover', '2.4 · 3.1 · 3.8', { size: 'tall', hi: s >= 3 ? 'amber' : 'sky', valColor: 'amber' })}
          </div>`,
          strip: '',
          stripHi: 'amber'
        };
      }
    },

    // 945.98 - 974.88: Step 1 Turnover Test (hold 951.66-961.66)
    {
      start: 945.98, end: 974.88,
      chapter: 'Ch 5 · Surat Case',
      kicker: 'Step 1',
      beats: [961.80, 968.50],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Step 1',
            kickerColor: 'amber',
            html: calcScene(
              'Pass?',
              [
                ['2.4+3.1+3.8', '?'],
                ['÷ 3', '?']
              ],
              -1,
              '?',
              'amber'
            ),
            strip: '',
            stripHi: 'amber'
          };
        }
        const ok = s >= 2;
        return {
          kicker: 'Step 1',
          kickerColor: 'sage',
          html: calcScene(
            'Result',
            [
              ['Sum', '₹9.3 Cr'],
              ['÷ 3', '₹3.1 Cr']
            ],
            1,
            ok ? 'PASS ✓' : '₹3.1 Cr',
            'sage'
          ),
          strip: '',
          stripHi: 'sage'
        };
      }
    },

    // 974.88 - 1010.32: Step 2 DDA Count (hold 982.35-986.35) & Step 3 Interest (hold 997.93-1001.93)
    {
      start: 974.88, end: 1010.32,
      chapter: 'Ch 5 · Surat Case',
      kicker: 'Step 2',
      beats: [986.56, 991.44, 1002.22],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Step 2',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Holds', '4 DDAs', { size: 'tall', hi: 'sky', valColor: 'sky', big: true })}
              ${card('Open?', '?', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Step 2',
            kickerColor: 'sage',
            html: `<div class="grid-2">
              ${card('Open', 'ONLY 1', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
              ${card('Cap', '4+1=5', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'sage'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Step 3',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Interest', 'DDA?', { size: 'tall', hi: 'amber', valColor: 'amber' })}
              ${card('Call', '?', { size: 'tall', hi: '', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        return {
          kicker: 'Step 3',
          kickerColor: 'coral',
          html: `<div class="grid-3">
            ${card('Interest', '0%', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
            ${card('Type', 'USD', { size: 'tall', hi: 'sky', valColor: 'sky', big: true })}
            ${card('Reserves', 'CRR+SLR', { size: 'tall', hi: 'amber', valColor: 'amber' })}
          </div>`,
          strip: '',
          stripHi: 'coral'
        };
      }
    },

    // 1010.32 - 1037.50: Step 4 EEFC $400k + OD Request (hold 1020.13-1025.13)
    {
      start: 1010.32, end: 1037.50,
      chapter: 'Ch 5 · Surat Case',
      kicker: 'Step 4',
      beats: [1025.36, 1031.50],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Step 4',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('EEFC', 'How Much?', { size: 'tall', hi: 'amber', valColor: 'amber' })}
              ${card('OD?', '?', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
            </div>`,
            strip: '',
            stripHi: 'amber'
          };
        }
        return {
          kicker: 'Step 4',
          kickerColor: 'sage',
          html: `<div class="grid-3">
            ${card('Credit', '$400k', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
            ${card('Sweep', 'Next Mo.', { size: 'tall', hi: 'sky', valColor: 'sky' })}
            ${card('OD', 'NO ✗', { size: 'tall', hi: s >= 2 ? 'coral' : 'amber', valColor: 'coral', big: true })}
          </div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
    }
  );
})();
