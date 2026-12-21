/* Chapter 1: Opening Hook & Discounting the Bill (0.00 - 281.80s) */
(function () {
  'use strict';
  const { card, svgRoute, svgCounter, calcScene } = window.A12_UI;

  window.A12_SCENES.push(
    // 0.00 - 19.80: Tiruppur -> Hamburg story + Recall hold (16.52-19.52)
    {
      start: 0.00, end: 19.80,
      chapter: 'Ch 1 · Export Bills',
      kicker: 'Tiruppur → Hamburg',
      beats: [3.2, 6.8, 11.54, 14.2],
      render: (t, s) => {
        if (s <= 2) {
          const st = s === 0 ? 0 : (s === 1 ? 1 : 2);
          return {
            kicker: st === 2 ? 'Unpaid' : 'Case Story',
            kickerColor: st === 2 ? 'coral' : 'amber',
            html: svgRoute(st),
            strip: st === 0 ? '$100,000 · 60d' : (st === 1 ? 'Paid · 1 Mar' : 'Who Bears Risk?'),
            stripHi: st === 2 ? 'coral' : (st === 1 ? 'sage' : 'amber')
          };
        }
        return {
          kicker: 'Recall',
          kickerColor: 'sky',
          html: `<div class="hero-panel ${s === 3 ? 'hi-sky' : 'hi-amber'}">
            <div class="chalk ivory">Packing Credit</div>
            <div class="c-val big amber">Repaid By ?</div>
          </div>`,
          strip: 'Last Class',
          stripHi: s === 3 ? 'sky' : 'amber'
        };
      }
    },

    // 19.80 - 36.94: Export bill repays PC + Exam link
    {
      start: 19.80, end: 36.94,
      chapter: 'Ch 1 · Export Bills',
      kicker: 'Export Bill',
      beats: [23.8, 29.94, 33.8],
      render: (t, s) => ({
        kicker: s >= 2 ? 'Exam Case' : 'Repayment',
        kickerColor: s >= 2 ? 'amber' : 'sage',
        html: `<div class="grid-2">
          ${card('1', 'Discounting', { size: 'tall', hi: s === 0 || s === 2 ? 'sage' : '', valColor: 'sage', sub: 'Buy Bill' })}
          ${card('2', 'Crystallisation', { size: 'tall', hi: s === 1 || s === 3 ? 'coral' : '', valColor: 'coral', sub: 'Unpaid' })}
        </div>`,
        strip: s === 0 ? 'Export Bill Repays' : (s === 1 ? 'Paid → Unpaid' : 'Linked Case'),
        stripHi: s % 2 === 0 ? 'sage' : 'amber'
      })
    },

    // 36.94 - 65.72: Case on board + Opening Hook hold (56.38-60.38)
    {
      start: 36.94, end: 65.72,
      chapter: 'Ch 1 · Export Bills',
      kicker: 'Case Board',
      beats: [40.2, 44.24, 49.9, 53.5, 60.5],
      render: (t, s) => {
        if (s <= 2) {
          return {
            kicker: 'Case',
            kickerColor: 'amber',
            html: `<div class="grid-3">
              ${card('Amount', '$100,000', { size: 'tall', hi: s === 0 ? 'amber' : '', valColor: 'amber' })}
              ${card('Tenor', '60d Sight', { size: 'tall', hi: s === 1 ? 'sky' : '', valColor: 'sky' })}
              ${card('Date', '1 Mar', { size: 'tall', hi: s === 2 ? 'sage' : '', valColor: 'sage' })}
            </div>`,
            strip: 'Hamburg Bill',
            stripHi: s === 0 ? 'amber' : (s === 1 ? 'sky' : 'sage')
          };
        }
        return {
          kicker: s >= 5 ? 'Ch 3' : 'Due Date',
          kickerColor: s >= 5 ? 'sky' : 'coral',
          html: `<div class="grid-2">
            ${card('1', 'Wait', { size: 'tall', hi: s === 3 ? 'sky' : '', valColor: 'ivory' })}
            ${card('2', 'USD → INR', { size: 'tall', hi: s === 4 ? 'coral' : (s === 5 ? 'amber' : ''), valColor: 'amber' })}
          </div>`,
          strip: s >= 5 ? 'Keep Answer' : 'Unpaid',
          stripHi: s >= 5 ? 'sky' : 'coral'
        };
      }
    },

    // 65.72 - 107.28: 3 Words (Sight / Usance / LC) + EDBP / EBD + Exam years
    {
      start: 65.72, end: 107.28,
      chapter: 'Ch 1 · Discounting',
      kicker: 'Three Terms',
      beats: [69.0, 72.5, 76.5, 81.2, 87.0, 93.1, 97.5, 102.0],
      render: (t, s) => {
        if (s <= 3) {
          return {
            kicker: '3 Terms',
            kickerColor: 'amber',
            html: `<div class="grid-3">
              ${card('Sight', 'Purchased', { size: 'tall', hi: s === 0 || s === 3 ? 'sage' : '', valColor: 'sage' })}
              ${card('Usance', 'Discounted', { size: 'tall', hi: s === 1 || s === 3 ? 'amber' : '', valColor: 'amber' })}
              ${card('LC', 'Negotiated', { size: 'tall', hi: s === 2 || s === 3 ? 'sky' : '', valColor: 'sky' })}
            </div>`,
            strip: 'Sight · Usance · LC',
            stripHi: s === 0 ? 'sage' : (s === 1 ? 'amber' : 'sky')
          };
        }
        if (s <= 5) {
          return {
            kicker: 'Short Forms',
            kickerColor: 'sky',
            html: `<div class="grid-2">
              ${card('Sight', 'EDBP', { size: 'tall', hi: s === 4 ? 'sage' : '', valColor: 'sage', big: true })}
              ${card('Usance', 'EBD', { size: 'tall', hi: s === 5 ? 'amber' : '', valColor: 'amber', big: true })}
            </div>`,
            strip: s === 4 ? 'Purchased' : 'Discounted',
            stripHi: s === 4 ? 'sage' : 'amber'
          };
        }
        return {
          kicker: 'Exam Years',
          kickerColor: 'amber',
          html: `<div class="grid-3">
            ${card('2023', 'Jun · Dec', { size: 'tall', hi: s === 6 ? 'sky' : '', valColor: 'sky' })}
            ${card('2024', 'Jul · 5M', { size: 'tall', hi: s === 7 ? 'amber' : '', valColor: 'amber' })}
            ${card('2025', 'Jun', { size: 'tall', hi: s === 8 ? 'sage' : '', valColor: 'sage' })}
          </div>`,
          strip: 'Cash Now',
          stripHi: s === 7 ? 'amber' : 'sky'
        };
      }
    },

    // 107.28 - 145.58: Recourse + 2 quick checks (holds 124.43-127.43 & 137.37-140.37)
    {
      start: 107.28, end: 145.58,
      chapter: 'Ch 1 · Discounting',
      kicker: 'Recourse',
      beats: [113.0, 119.2, 127.8, 131.6, 140.5, 143.2],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: s === 0 ? 'Cash Flow' : 'Recourse',
            kickerColor: s >= 1 ? 'coral' : 'sage',
            html: svgRoute(s === 0 ? 1 : 3),
            strip: s === 0 ? 'Pays Now' : 'Risk On Exporter',
            stripHi: s === 0 ? 'sage' : 'coral'
          };
        }
        if (s <= 3) {
          const rev = s >= 3;
          return {
            kicker: rev ? 'Answer' : 'Check',
            kickerColor: rev ? 'sage' : 'amber',
            html: `<div class="hero-panel ${rev ? 'hi-sage' : 'hi-amber'}">
              <div class="c-lbl">60d Sight · No LC</div>
              <div class="c-val big ${rev ? 'sage' : 'amber'}">${rev ? 'Discounted' : '?'}</div>
            </div>`,
            strip: rev ? 'Usance' : 'Which Term?',
            stripHi: rev ? 'sage' : 'amber'
          };
        }
        const rev2 = s >= 5;
        return {
          kicker: rev2 ? 'Rate' : 'Counter',
          kickerColor: rev2 ? 'sage' : 'sky',
          html: svgCounter(rev2 ? 'buy' : 'both', rev2 ? 'Bill Buy' : 'Buys $', 'Sell', s >= 6 ? 'Or Forward' : '$ In', '$ Out'),
          strip: rev2 ? (s >= 6 ? 'Or Forward' : 'Bill Buying') : 'Which Rate?',
          stripHi: rev2 ? 'sage' : 'sky'
        };
      }
    },

    // 145.58 - 201.02: Rate derivation (hold 168.56-178.56) & Rupee value (hold 188.64-194.64)
    {
      start: 145.58, end: 201.02,
      chapter: 'Ch 1 · Bill Buying Rate',
      kicker: 'Rate Math',
      beats: [153.2, 157.0, 161.2, 178.7, 186.1, 194.7, 197.8],
      render: (t, s) => {
        if (s <= 4) {
          const rev = s >= 4;
          const act = s === 0 ? 0 : (s <= 2 ? 1 : 2);
          const disp = rev ? '₹85.80' : (s === 0 ? '85.50' : (s <= 2 ? '85.9375' : '× 0.9984'));
          return {
            kicker: rev ? 'Rate' : 'Build Rate',
            kickerColor: rev ? 'sage' : 'amber',
            html: calcScene(
              rev ? 'Exact' : 'Rate',
              [
                ['Spot', '85.50'],
                ['+ 2m', '85.9375'],
                ['− 0.16%', rev ? '85.80' : '?']
              ],
              rev ? 2 : act,
              disp,
              rev ? 'sage' : 'amber'
            ),
            strip: s === 0 ? '60d + 25d = 85d' : (rev ? '₹85.80' : '× 0.9984'),
            stripHi: rev ? 'sage' : 'amber'
          };
        }
        const revVal = s >= 6;
        return {
          kicker: revVal ? 'Value' : 'Your Turn',
          kickerColor: revVal ? 'sage' : 'amber',
          html: `<div class="hero-panel ${revVal ? (s === 7 ? 'hi-amber' : 'hi-sage') : 'hi-sky'}">
            <div class="c-lbl">$100,000 × ₹85.80</div>
            <div class="c-val big ${revVal ? 'sage' : 'amber'}">${revVal ? '₹85,80,000' : '?'}</div>
          </div>`,
          strip: revVal ? 'Advance' : 'Multiply',
          stripHi: revVal ? 'sage' : 'sky'
        };
      }
    },

    // 201.02 - 250.14: Two-way quote rule, sight vs usance, 0.0025 rounding, margin
    {
      start: 201.02, end: 250.14,
      chapter: 'Ch 1 · Rate Rules',
      kicker: 'Quote',
      beats: [207.5, 213.0, 217.5, 222.2, 227.5, 236.2, 242.0, 246.2],
      render: (t, s) => {
        if (s <= 3) {
          return {
            kicker: s === 0 ? 'Quote' : (s === 1 ? 'Two-Way' : 'Buy Side'),
            kickerColor: s >= 2 ? 'sage' : 'sky',
            html: svgCounter(s >= 2 ? 'buy' : (s === 1 ? 'sell' : 'both'), '84.70', '84.80', s >= 3 ? '− Margin' : 'Lower', 'Higher'),
            strip: s >= 2 ? 'Lower − Margin' : '84.70 / 84.80',
            stripHi: s >= 2 ? 'sage' : (s === 1 ? 'amber' : 'sky')
          };
        }
        if (s <= 5) {
          return {
            kicker: 'Rules',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Sight', 'Spot − Mgn', { size: 'tall', hi: s === 4 ? 'sage' : '', valColor: 'sage', })}
              ${card('Usance', '+ Prem − Mgn', { size: 'tall', hi: s === 5 ? 'amber' : '', valColor: 'amber', })}
            </div>`,
            strip: s === 4 ? 'Zero Prem' : 'Add Months',
            stripHi: s === 4 ? 'sage' : 'amber'
          };
        }
        if (s === 6) {
          return {
            kicker: 'Tick',
            kickerColor: 'sky',
            html: `<div class="hero-panel hi-sky">
              <div class="c-lbl">Nearest Tick</div>
              <div class="c-val big sky">0.0025</div>
            </div>`,
            strip: 'Round If Asked',
            stripHi: 'sky'
          };
        }
        return {
          kicker: 'Margin',
          kickerColor: 'amber',
          html: `<div class="hero-panel ${s === 7 ? 'hi-amber' : 'hi-sage'}">
            <div class="c-lbl">Non-LC Hold-Back</div>
            <div class="c-val big amber">${s === 7 ? 'Bank Policy' : 'Here: Nil'}</div>
          </div>`,
          strip: 'Case States It',
          stripHi: s === 7 ? 'amber' : 'sage'
        };
      }
    },

    // 250.14 - 281.80: Two quick drills (holds 258.26-261.26 & 270.57-274.57)
    {
      start: 250.14, end: 281.80,
      chapter: 'Ch 1 · Drills',
      kicker: 'Drill 1',
      beats: [261.6, 265.2, 274.8, 278.0],
      render: (t, s) => {
        if (s <= 1) {
          const rev = s >= 1;
          return {
            kicker: rev ? 'Answer' : 'Drill 1',
            kickerColor: rev ? 'sage' : 'amber',
            html: `<div class="hero-panel ${rev ? 'hi-sage' : 'hi-amber'}">
              <div class="c-lbl">Bill Under LC</div>
              <div class="c-val big ${rev ? 'sage' : 'amber'}">${rev ? 'Negotiated' : '?'}</div>
            </div>`,
            strip: 'Sight · Usance · LC',
            stripHi: rev ? 'sage' : 'amber'
          };
        }
        const rev2 = s >= 3;
        return {
          kicker: rev2 ? 'Answer' : 'Drill 2',
          kickerColor: rev2 ? 'sage' : 'sky',
          html: `<div class="hero-panel ${rev2 ? (s === 4 ? 'hi-amber' : 'hi-sage') : 'hi-sky'}">
            <div class="c-lbl">Forward · ₹86</div>
            <div class="c-val big ${rev2 ? 'sage' : 'amber'}">${rev2 ? '₹86 Contract' : 'Which Rate?'}</div>
          </div>`,
          strip: rev2 ? 'Contract Wins' : 'Hedged',
          stripHi: rev2 ? 'sage' : 'sky'
        };
      }
    }
  );
})();
