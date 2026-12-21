/* Chapter 4: South Bank Pune Full 4-Step Case Study (883.00 - 1125.18s) */
(function () {
  'use strict';
  const { card, calcScene } = window.A12_UI;

  window.A12_SCENES.push(
    // 883.00 - 929.22: Pune Case Setup
    {
      start: 883.00, end: 929.22,
      chapter: 'Ch 4 · Pune Branch Case',
      kicker: 'Pune Case',
      beats: [893.5, 898.0, 901.3, 910.8, 914.8, 918.5, 923.5],
      render: (t, s) => {
        if (s <= 2) {
          return {
            kicker: 'Pune',
            kickerColor: 'amber',
            html: `<div class="grid-3">
              ${card('Amt', '$200,000', { size: 'tall', hi: s === 0 ? 'amber' : '', valColor: 'amber' })}
              ${card('Tenor', '60d Sight', { size: 'tall', hi: s === 1 ? 'sky' : '', valColor: 'sky' })}
              ${card('Date', '1 Apr', { size: 'tall', hi: s === 2 ? 'sage' : '', valColor: 'sage' })}
            </div>`,
            strip: 'No LC · No Forward',
            stripHi: s === 0 ? 'amber' : (s === 1 ? 'sky' : 'sage')
          };
        }
        if (s <= 5) {
          return {
            kicker: 'Quotes',
            kickerColor: 'sky',
            html: `<div class="grid-3">
              ${card('Spot', '84.70 / 84.80', { size: 'tall', hi: s === 3 ? 'sky' : '', valColor: 'sky' })}
              ${card('2m', '+ 0.30', { size: 'tall', hi: s === 4 ? 'amber' : '', valColor: 'amber' })}
              ${card('Mgn', '0.20% / 0.25%', { size: 'tall', hi: s === 5 ? 'coral' : '', valColor: 'coral' })}
            </div>`,
            strip: 'Buy / Sell',
            stripHi: s === 4 ? 'amber' : (s === 5 ? 'coral' : 'sky')
          };
        }
        return {
          kicker: 'Rates',
          kickerColor: 'sage',
          html: `<div class="grid-3">
            ${card('Int', '7.3%', { size: 'tall', hi: s === 6 ? 'sage' : '', valColor: 'sage' })}
            ${card('NTP', '25d', { size: 'tall', hi: s === 7 ? 'amber' : '', valColor: 'amber' })}
            ${card('Overdue', '10.95%', { size: 'tall', hi: s === 7 ? 'coral' : '', valColor: 'coral' })}
          </div>`,
          strip: '365d Year',
          stripHi: s === 7 ? 'amber' : 'sage'
        };
      }
    },

    // 929.22 - 967.82: Step 1 (hold 937.46-949.46) -> 84.83 -> ₹1,69,66,000
    {
      start: 929.22, end: 967.82,
      chapter: 'Ch 4 · Step 1',
      kicker: 'Step 1',
      beats: [933.5, 949.5, 958.5, 962.8],
      render: (t, s) => {
        const revRate = s >= 3;
        const revVal = s >= 4;
        const disp = s === 0 ? '84.70 + 0.30' : (s === 1 ? '− 0.20%' : (s === 2 ? '85 × 0.998' : (s === 3 ? '₹84.83' : '₹1,69,66,000')));
        return {
          kicker: revVal ? 'Step 1' : 'Step 1',
          kickerColor: revVal ? 'sage' : 'amber',
          html: calcScene(
            revVal ? 'Value' : 'Buy',
            [
              ['Buy + 2m', '84.70 + 0.30 = 85'],
              ['− 0.20%', revRate ? '84.83' : '?'],
              ['× $200k', revVal ? '₹1,69,66,000' : '?']
            ],
            s <= 1 ? 0 : (s <= 3 ? 1 : 2),
            disp,
            revVal ? 'sage' : 'amber'
          ),
          strip: revVal ? '₹1,69,66,000' : 'Lower − Margin',
          stripHi: revVal ? 'sage' : 'amber'
        };
      }
    },

    // 967.82 - 1014.96: Step 2 (hold 992.40-1004.40) -> Int ₹2,88,422 -> Net ₹1,66,77,578
    {
      start: 967.82, end: 1014.96,
      chapter: 'Ch 4 · Step 2',
      kicker: 'Step 2',
      beats: [977.0, 987.2, 1004.5, 1009.5],
      render: (t, s) => {
        if (s <= 3) {
          const rev = s >= 3;
          const act = s === 0 ? 0 : (s === 1 ? 1 : 2);
          const disp = s === 0 ? '60 + 25 = 85d' : (s === 1 ? '× 7.3% × 85' : (s === 2 ? '÷ 365' : '₹2,88,422'));
          return {
            kicker: 'Step 2',
            kickerColor: rev ? 'sage' : 'amber',
            html: calcScene(
              rev ? 'Int' : '85d',
              [
                ['Days', '60d + 25d = 85d'],
                ['Math', '1,69,66,000 × 7.3% × 85 ÷ 365'],
                ['Int', rev ? '₹2,88,422' : '?']
              ],
              rev ? 2 : act,
              disp,
              rev ? 'sage' : 'amber'
            ),
            strip: rev ? '₹2,88,422' : 'Upfront Interest',
            stripHi: rev ? 'sage' : 'amber'
          };
        }
        return {
          kicker: 'Net Credit',
          kickerColor: 'sage',
          html: `<div class="grid-3">
            ${card('Adv', '₹1,69,66,000', { size: 'tall', hi: 'sky', valColor: 'sky' })}
            ${card('Int', '− ₹2,88,422', { size: 'tall', hi: 'coral', valColor: 'coral' })}
            ${card('Net', '₹1,66,77,578', { size: 'tall', hi: 'sage', valColor: 'sage' })}
          </div>`,
          strip: '₹1,66,77,578',
          stripHi: 'sage'
        };
      }
    },

    // 1014.96 - 1066.42: Step 3 (hold 1035.38-1047.38) -> 86.215 -> Debt ₹1,72,43,000
    {
      start: 1014.96, end: 1066.42,
      chapter: 'Ch 4 · Step 3',
      kicker: 'Step 3',
      beats: [1024.0, 1028.2, 1047.5, 1057.2, 1061.8],
      render: (t, s) => {
        const revRate = s >= 4;
        const revDebt = s >= 5;
        const disp = s === 0 ? '85.90 / 86.00' : (s <= 2 ? '86 + 0.25%' : (s === 3 ? '86 × 1.0025' : (s === 4 ? '₹86.215' : '₹1,72,43,000')));
        return {
          kicker: 'Step 3',
          kickerColor: revDebt ? 'coral' : 'amber',
          html: calcScene(
            revDebt ? 'Debt' : 'Sell',
            [
              ['Spot', '85.90 / 86.00'],
              ['+ 0.25%', revRate ? '86.215' : '?'],
              ['× $200k', revDebt ? '₹1,72,43,000' : '?']
            ],
            s <= 1 ? 0 : (s <= 4 ? 1 : 2),
            disp,
            revDebt ? 'coral' : 'amber'
          ),
          strip: revDebt ? '₹1,72,43,000' : 'TT Selling',
          stripHi: revDebt ? 'coral' : 'amber'
        };
      }
    },

    // 1066.42 - 1125.18: Step 4 (hold 1093.70-1108.70) -> Exch Loss ₹2,77,000 + Overdue ₹1,52,694 = ₹1,73,95,694
    {
      start: 1066.42, end: 1125.18,
      chapter: 'Ch 4 · Step 4',
      kicker: 'Step 4',
      beats: [1076.0, 1086.0, 1109.2, 1114.2, 1119.5],
      render: (t, s) => {
        if (s <= 2) {
          return {
            kicker: 'Step 4',
            kickerColor: 'amber',
            html: calcScene(
              'Step 4',
              [
                ['Loss', '1,72,43,000 − 1,69,66,000'],
                ['30d', '1,69,66,000 × 10.95% × 30 ÷ 365'],
                ['Dues', 'Debt + 30d']
              ],
              s,
              s === 0 ? 'Loss ?' : (s === 1 ? '10.95% · 30d' : 'Run Keys'),
              'amber'
            ),
            strip: 'On Old Advance',
            stripHi: s % 2 === 0 ? 'amber' : 'sky'
          };
        }
        return {
          kicker: 'Step 4',
          kickerColor: 'coral',
          html: `<div class="grid-3">
            ${card('Loss', '₹2,77,000', { size: 'tall', hi: s === 3 ? 'amber' : '', valColor: 'amber' })}
            ${card('30d', '₹1,52,694', { size: 'tall', hi: s === 4 ? 'sky' : '', valColor: 'sky' })}
            ${card('Total', '₹1,73,95,694', { size: 'tall', hi: s >= 5 ? 'coral' : 'sage', valColor: 'coral' })}
          </div>`,
          strip: '1,72,43,000 + 1,52,694',
          stripHi: s >= 5 ? 'coral' : 'amber'
        };
      }
    }
  );
})();
