/* Chapter 5: Pune Auto-Parts 5-Mark Branch Case (939.50 - 1075.75s) */
(function () {
  'use strict';
  const { card, svgImportRoute, calcScene } = window.A13_UI;

  window.A13_SCENES.push(
    // 939.50 - 982.33: Case Setup (Pune Auto-Parts: $12M steel 150d + $45M press, Tokyo $ & INR offers)
    {
      start: 939.50, end: 982.33,
      chapter: 'Ch 5 · Branch Case',
      kicker: '5-Mark Case',
      beats: [947.4, 960.8, 971.5],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Jul 2024',
            kickerColor: 'sky',
            html: svgImportRoute(0, 'Tokyo', '4 Checks', 'Pune'),
            strip: '5-Mark Case',
            stripHi: 'sky'
          };
        }
        if (s === 1) {
          return {
            kicker: 'Imports',
            kickerColor: 'amber',
            html: `<div class="grid-2">
              ${card('Steel', '$12M · 150d', { size: 'tall', hi: 'amber', valColor: 'amber' })}
              ${card('Press', '$45M · Cap', { size: 'tall', hi: 'sky', valColor: 'sky' })}
            </div>`,
            strip: '150d Cycle',
            stripHi: 'amber'
          };
        }
        return {
          kicker: 'Offers',
          kickerColor: 'sky',
          html: `<div class="grid-2">
            ${card('USD', '4.5%+3.2%', { size: 'tall', hi: s === 2 ? 'coral' : '', valColor: 'coral', sub: 'LoC' })}
            ${card('INR', '6.8%+2.25%', { size: 'tall', hi: s === 3 ? 'sky' : '', valColor: 'sky', sub: '→$' })}
          </div>`,
          strip: s === 2 ? 'Tokyo LoC' : 'Switch To $',
          stripHi: 'sky'
        };
      }
    },

    // 982.33 - 1004.57: Check 1 — Max Tenure (hold 989.31-994.31)
    {
      start: 982.33, end: 1004.57,
      chapter: 'Ch 5 · Branch Case',
      kicker: 'Check 1',
      beats: [994.4],
      render: (t, s) => {
        const ans = s >= 1;
        return {
          kicker: ans ? 'Answer' : 'Check 1',
          kickerColor: ans ? 'sage' : 'amber',
          html: `<div class="grid-2">
            ${card('Steel', ans ? '150d' : '?', { size: 'tall', hi: ans ? 'sage' : 'amber', valColor: ans ? 'sage' : 'amber', big: true })}
            ${card('Press', ans ? '3 yrs' : '?', { size: 'tall', hi: ans ? 'sage' : '', valColor: ans ? 'sage' : 'amber', big: true })}
          </div>`,
          strip: ans ? 'Cycle · Capital' : 'Max Tenure?',
          stripHi: ans ? 'sage' : 'amber'
        };
      }
    },

    // 1004.57 - 1020.40: Check 2 — Automatic Route Cap (hold 1009.31-1013.31)
    {
      start: 1004.57, end: 1020.40,
      chapter: 'Ch 5 · Branch Case',
      kicker: 'Check 2',
      beats: [1013.4],
      render: (t, s) => {
        const ans = s >= 1;
        return {
          kicker: ans ? 'Answer' : 'Check 2',
          kickerColor: ans ? 'sage' : 'amber',
          html: `<div class="hero-panel ${ans ? 'hi-sage' : 'hi-amber'}">
            <div class="c-lbl">Press · $45M</div>
            <div class="c-val big ${ans ? 'sage' : 'amber'}">${ans ? 'Yes ≤ $50M' : 'Fits ?'}</div>
          </div>`,
          strip: ans ? '$50M General Cap' : 'Automatic Route?',
          stripHi: ans ? 'sage' : 'amber'
        };
      }
    },

    // 1020.40 - 1053.10: Check 3 — All-in-Cost Ceiling (hold 1024.25-1036.25)
    {
      start: 1020.40, end: 1053.10,
      chapter: 'Ch 5 · Branch Case',
      kicker: 'Check 3',
      beats: [1036.55, 1046.0],
      render: (t, s) => {
        if (s === 0) {
          return {
            kicker: 'Check 3',
            kickerColor: 'amber',
            html: calcScene('Caps', [
              ['USD', '4.5+3.2%'],
              ['INR', '6.8+2.25%']
            ], 1, '?', 'amber'),
            strip: 'All-in Ceiling',
            stripHi: 'amber'
          };
        }
        return {
          kicker: s === 1 ? 'USD Fails' : 'INR Fits',
          kickerColor: s === 1 ? 'coral' : 'sage',
          html: `<div class="grid-2">
            ${card('Cap 7.5%', '7.7% ✗', { size: 'tall', hi: 'coral', valColor: 'coral', big: true })}
            ${card('Cap 9.3%', s === 2 ? '9.05% ✓' : '?', { size: 'tall', hi: s === 2 ? 'sage' : '', valColor: s === 2 ? 'sage' : 'amber', big: true })}
          </div>`,
          strip: s === 1 ? 'Breaches Cap' : 'Within Cap',
          stripHi: s === 1 ? 'coral' : 'sage'
        };
      }
    },

    // 1053.10 - 1075.75: Check 4 — LoC & INR->USD Switch (hold 1060.14-1065.14)
    {
      start: 1053.10, end: 1075.75,
      chapter: 'Ch 5 · Branch Case',
      kicker: 'Check 4',
      beats: [1065.5],
      render: (t, s) => {
        const ans = s >= 1;
        return {
          kicker: ans ? 'No · Both' : 'Check 4',
          kickerColor: ans ? 'coral' : 'amber',
          html: `<div class="grid-2">
            ${card('LoC', ans ? 'No ✗' : '?', { size: 'tall', hi: ans ? 'coral' : 'amber', valColor: ans ? 'coral' : 'amber', big: true })}
            ${card('INR→USD', ans ? 'No ✗' : '?', { size: 'tall', hi: ans ? 'coral' : '', valColor: ans ? 'coral' : 'amber', big: true })}
          </div>`,
          strip: ans ? 'BG Only · Barred' : 'Allowed?',
          stripHi: ans ? 'coral' : 'amber'
        };
      }
    }
  );
})();
