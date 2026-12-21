/* Chapter 2: Retiring the Bill & Crystallisation (237.75 - 549.95s) */
(function () {
  'use strict';
  const { card, svgImportRoute, svgCounter, svgTimeline, calcScene } = window.A13_UI;

  window.A13_SCENES.push(
    // 237.75 - 264.02: Sri Lanka ACU Check (hold 244.16-247.16) + $50k Sight LC Spare Coils
    {
      start: 237.75, end: 264.02,
      chapter: 'Ch 2 · Import Bill',
      kicker: 'Route',
      beats: [247.4, 250.5, 257.5],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: 'Sri Lanka',
            kickerColor: s === 1 ? 'sage' : 'amber',
            html: `<div class="hero-panel ${s === 1 ? 'hi-sage' : 'hi-amber'}">
              <div class="c-lbl">Route</div>
              <div class="c-val big ${s === 1 ? 'sage' : 'amber'}">${s === 1 ? 'ACU' : '?'}</div>
            </div>`,
            strip: s === 1 ? 'Clearing Union' : 'Which Route?',
            stripHi: s === 1 ? 'sage' : 'amber'
          };
        }
        return {
          kicker: s === 3 ? 'Retiring' : 'Coils',
          kickerColor: s === 3 ? 'coral' : 'sky',
          html: svgImportRoute(s === 3 ? 1 : 0, 'Sight LC', '$50k', 'Coils'),
          strip: s === 3 ? 'Pay For Docs' : 'Sight LC · $50k',
          stripHi: s === 3 ? 'coral' : 'sky'
        };
      }
    },

    // 264.02 - 280.64: Which Rate? (hold 269.42-273.42)
    {
      start: 264.02, end: 280.64,
      chapter: 'Ch 2 · Import Bill',
      kicker: 'Rate',
      beats: [273.5],
      render: (t, s) => ({
        kicker: s === 0 ? 'Rate?' : 'Bill Sell',
        kickerColor: s === 0 ? 'amber' : 'coral',
        html: svgCounter(s === 0 ? 'both' : 'sell', 'Buy', s === 0 ? '?' : 'Bill Sell', 'Export', 'Import'),
        strip: s === 0 ? 'Sells $' : 'Or Forward',
        stripHi: s === 0 ? 'amber' : 'coral'
      })
    },

    // 280.64 - 352.98: Two-Step Bill Selling Calc (holds 293.08-305.08, 316.47-324.47, 343.27-349.27)
    {
      start: 280.64, end: 352.98,
      chapter: 'Ch 2 · Bill Selling',
      kicker: 'Rate Build',
      beats: [305.4, 324.55, 329.0, 338.7, 349.35],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Step 1',
            kickerColor: 'amber',
            html: calcScene('TT Sell', [
              ['Quote', '85.80/85.82'],
              ['+0.12%', '85.82×1.0012']
            ], 1, '?', 'amber'),
            strip: 'Higher Side',
            stripHi: 'amber'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Step 2',
            kickerColor: 'amber',
            html: calcScene('Bill Sell', [
              ['TT Sell', '85.82×1.0012'],
              ['+0.15%', '× 1.0015']
            ], 1, '?', 'amber'),
            strip: 'Two Steps',
            stripHi: 'amber'
          };
        }
        if (s === 2) {
          return {
            kicker: 'Rate',
            kickerColor: 'sage',
            html: calcScene('Bill Sell', [
              ['Step 1', '85.82×1.0012'],
              ['Step 2', '× 1.0015']
            ], 1, '86.0519', 'sage'),
            strip: '86.0519 Exact',
            stripHi: 'sage'
          };
        }
        if (s === 3) {
          return {
            kicker: 'Trap',
            kickerColor: 'coral',
            html: `<div class="grid-2">
              ${card('+0.27%', '86.0517 ✗', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
              ${card('2 Steps', '86.0519 ✓', { size: 'tall', hi: 'sage', valColor: 'sage', big: true })}
            </div>`,
            strip: 'Multiply Twice',
            stripHi: 'coral'
          };
        }
        const done = s >= 5;
        return {
          kicker: done ? 'Rupees' : 'Compute',
          kickerColor: done ? 'sage' : 'amber',
          html: calcScene('Total ₹', [
            ['Bill', '$50,000'],
            ['Rate', '×86.0519']
          ], 1, done ? '₹43,02,595' : '?', done ? 'sage' : 'amber'),
          strip: done ? '₹43,02,595' : '$50k × 86.0519',
          stripHi: done ? 'sage' : 'amber'
        };
      }
    },

    // 352.98 - 397.40: Your Turn $20k (hold 363.42-375.42) + June 2026 Exam Trap
    {
      start: 352.98, end: 397.40,
      chapter: 'Ch 2 · Bill Selling',
      kicker: 'Drill',
      beats: [375.5, 381.7, 389.8],
      render: (t, s) => {
        if (s <= 1) {
          const ans = s === 1;
          return {
            kicker: ans ? 'Answer' : '$20k Drill',
            kickerColor: ans ? 'sage' : 'amber',
            html: `<div class="grid-2">
              ${card('Rate', ans ? '86.1521' : '85.92×?', { size: 'tall', hi: ans ? 'sage' : 'amber', valColor: ans ? 'sage' : 'amber', big: true })}
              ${card('Rupees', ans ? '₹17,23,042' : '?', { size: 'tall', hi: ans ? 'sage' : '', valColor: ans ? 'sage' : 'amber', big: true })}
            </div>`,
            strip: ans ? '₹17,23,042' : '85.90/85.92',
            stripHi: ans ? 'sage' : 'amber'
          };
        }
        return {
          kicker: s === 2 ? 'Jun 2026' : 'Trap',
          kickerColor: s === 2 ? 'sky' : 'coral',
          html: svgCounter(s === 2 ? 'both' : 'sell', '85.90 ✗', '85.92 ✓', 'Buy', 'Sell'),
          strip: s === 2 ? 'No Options' : 'Higher Side',
          stripHi: s === 2 ? 'sky' : 'coral'
        };
      }
    },

    // 397.40 - 455.74: Unpaid & Crystallisation (holds 404.80-408.80, 430.47-434.47)
    {
      start: 397.40, end: 455.74,
      chapter: 'Ch 2 · Crystallisation',
      kicker: 'Unpaid',
      beats: [409.1, 417.2, 425.2, 434.8, 446.9],
      render: (t, s) => {
        if (s <= 2) {
          return {
            kicker: s === 0 ? 'Unpaid' : (s === 1 ? 'Crystallise' : 'Day'),
            kickerColor: s === 0 ? 'amber' : (s === 1 ? 'coral' : 'sky'),
            html: `<div class="grid-2">
              ${card('Action', s >= 1 ? 'Crystallise' : '?', { size: 'tall', hi: s >= 1 ? 'coral' : 'amber', valColor: s >= 1 ? 'coral' : 'amber', big: true })}
              ${card('Day', s === 2 ? 'Old 10th' : (s === 1 ? 'Policy' : '?'), { size: 'tall', hi: s === 1 ? 'sage' : (s === 2 ? 'sky' : ''), valColor: s === 1 ? 'sage' : 'sky', big: true })}
            </div>`,
            strip: s === 0 ? '5 Apr Paid' : (s === 1 ? '$ → ₹ Debt' : 'Case Gives Day'),
            stripHi: s === 0 ? 'amber' : 'coral'
          };
        }
        if (s === 3) {
          return {
            kicker: 'Rate?',
            kickerColor: 'amber',
            html: svgCounter('both', 'Export', 'Import', 'Flips', '?'),
            strip: 'Flip Or Same?',
            stripHi: 'amber'
          };
        }
        if (s === 4) {
          return {
            kicker: 'No Flip',
            kickerColor: 'sage',
            html: `<div class="grid-3">
              ${card('Retire', 'Bill Sell', { size: 'tall', hi: 'coral', valColor: 'coral' })}
              ${card('Crystallise', 'Bill Sell', { size: 'tall', hi: 'coral', valColor: 'coral' })}
              ${card('Hedged', 'Forward', { size: 'tall', hi: 'sage', valColor: 'sage' })}
            </div>`,
            strip: 'Never Flips',
            stripHi: 'sage'
          };
        }
        return {
          kicker: 'Forward',
          kickerColor: 'sky',
          html: `<div class="hero-panel hi-sky">
            <div class="c-lbl">Delivery</div>
            <div class="c-val big sky">Earlier Date</div>
          </div>`,
          strip: 'Retire Or Crystallise',
          stripHi: 'sky'
        };
      }
    },

    // 455.74 - 510.06: Timeline & 30d Interest Calc (hold 489.86-501.86)
    {
      start: 455.74, end: 510.06,
      chapter: 'Ch 2 · Interest',
      kicker: 'Timeline',
      beats: [465.4, 472.7, 501.95],
      render: (t, s) => {
        if (s <= 1) {
          return {
            kicker: s === 0 ? '15 Apr' : 'Interest',
            kickerColor: s === 0 ? 'amber' : 'coral',
            html: svgTimeline([
              { top: '5 Apr', mid: 'Paid', bot: 'Start', color: '#e67a68', bg: '#3f201b' },
              { top: '15 Apr', mid: '₹43.03L', bot: 'Cryst.', color: '#e8b05c', bg: '#3b2d17' },
              { top: '5 May', mid: '30d', bot: '10.95%', color: '#78bce8', bg: '#173347' }
            ], s === 0 ? 1 : 0),
            strip: s === 0 ? '₹43,02,595' : 'From 5 Apr',
            stripHi: s === 0 ? 'amber' : 'coral'
          };
        }
        const ans = s >= 3;
        return {
          kicker: ans ? 'Total' : '30d Int',
          kickerColor: ans ? 'sage' : 'amber',
          html: calcScene(ans ? 'Total' : 'Interest', [
            ['Rate', '43,02,595×10.95%'],
            ['30/365', ans ? '₹38,723.36' : '×30/365']
          ], 1, ans ? '₹43,41,318.36' : '?', ans ? 'sage' : 'amber'),
          strip: ans ? 'Int ₹38,723.36' : 'Calculate',
          stripHi: ans ? 'sage' : 'amber'
        };
      }
    },

    // 510.06 - 549.95: Pledge vs Hypothecation + Rate Checks (holds 525.38-528.38, 536.73-539.73)
    {
      start: 510.06, end: 549.95,
      chapter: 'Ch 2 · Security',
      kicker: 'Security',
      beats: [519.6, 528.7, 532.0, 540.0],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Security',
            kickerColor: 'sky',
            html: `<div class="grid-2">
              ${card('Pledge', 'Bank Holds', { size: 'tall', hi: 'amber', valColor: 'amber', big: true })}
              ${card('Hypoth.', 'Buyer Keeps', { size: 'tall', hi: 'sky', valColor: 'sky', big: true })}
            </div>`,
            strip: 'Charge On Coils',
            stripHi: 'sky'
          };
        }
        if (s <= 2) {
          const ans = s === 2;
          return {
            kicker: 'Check 1',
            kickerColor: ans ? 'sage' : 'amber',
            html: `<div class="hero-panel ${ans ? 'hi-sage' : 'hi-amber'}">
              <div class="c-lbl">Retire · Unhedged</div>
              <div class="c-val big ${ans ? 'sage' : 'amber'}">${ans ? 'Bill Sell' : '?'}</div>
            </div>`,
            strip: ans ? 'Sells + Docs' : 'Which Rate?',
            stripHi: ans ? 'sage' : 'amber'
          };
        }
        const ans = s === 4;
        return {
          kicker: 'Check 2',
          kickerColor: ans ? 'sage' : 'amber',
          html: `<div class="hero-panel ${ans ? 'hi-sage' : 'hi-amber'}">
            <div class="c-lbl">Hedged · Cryst.</div>
            <div class="c-val big ${ans ? 'sage' : 'amber'}">${ans ? 'Forward' : '?'}</div>
          </div>`,
          strip: ans ? 'Earlier Date' : 'Forward Held',
          stripHi: ans ? 'sage' : 'amber'
        };
      }
    }
  );
})();
