/* Chapter 2: Interest Up Front & Transit Period (281.80 - 477.40s) */
(function () {
  'use strict';
  const { card, svgTimeline, calcScene } = window.A12_UI;

  window.A12_SCENES.push(
    // 281.80 - 304.10: Rate recall hold (286.54-289.54) + Upfront interest + 60d sight
    {
      start: 281.80, end: 304.10,
      chapter: 'Ch 2 · Interest Up Front',
      kicker: 'Check',
      beats: [289.7, 293.8, 297.7],
      render: (t, s) => {
        if (s <= 1) {
          const rev = s >= 1;
          return {
            kicker: rev ? 'Bill Buying' : 'Check',
            kickerColor: rev ? 'sage' : 'amber',
            html: `<div class="hero-panel ${rev ? 'hi-sage' : 'hi-amber'}">
              <div class="c-lbl">No Forward</div>
              <div class="c-val big ${rev ? 'sage' : 'amber'}">${rev ? 'Bill Buying' : '?'}</div>
            </div>`,
            strip: rev ? 'Upfront Interest' : 'Which Rate?',
            stripHi: rev ? 'sage' : 'amber'
          };
        }
        return {
          kicker: 'Interest',
          kickerColor: 'sky',
          html: `<div class="grid-2">
            ${card('Pays', '1 Mar', { size: 'tall', hi: s === 2 ? 'sage' : '', valColor: 'sage' })}
            ${card('Usance', '60d Sight', { size: 'tall', hi: s >= 3 ? 'amber' : '', valColor: 'amber' })}
          </div>`,
          strip: s === 2 ? 'Up Front' : 'Reaches Later',
          stripHi: s === 2 ? 'sage' : 'amber'
        };
      }
    },

    // 304.10 - 346.84: 60d + 25d NTP = 85d NDD + Fixed-date rule + RBI 365d cap
    {
      start: 304.10, end: 346.84,
      chapter: 'Ch 2 · Notional Due Date',
      kicker: 'NTP',
      beats: [308.4, 312.8, 317.2, 322.1, 327.0, 331.0, 334.4, 339.2, 342.8],
      render: (t, s) => {
        if (s <= 3) {
          return {
            kicker: s >= 2 ? 'NDD' : 'NTP',
            kickerColor: 'amber',
            html: svgTimeline([
              { top: 'Usance', mid: '60d', bot: 'Sight', color: '#78bce8', bg: '#173347' },
              { top: '+ NTP', mid: '25d', bot: 'FC', color: '#e8b05c', bg: '#3b2d17' },
              { top: 'Total', mid: '85d', bot: 'NDD', color: '#62c79b', bg: '#173a2c' }
            ], s === 0 ? 1 : (s === 1 ? 2 : (s === 2 ? 0 : 2))),
            strip: '60d + 25d = 85d',
            stripHi: s >= 1 ? 'sage' : 'amber'
          };
        }
        if (s <= 6) {
          return {
            kicker: 'Rule',
            kickerColor: 'sage',
            html: `<div class="grid-2">
              ${card('Sight', '+ 25d NTP', { size: 'tall', hi: s === 4 || s === 6 ? 'amber' : '', valColor: 'amber' })}
              ${card('Fixed', 'Skip NTP', { size: 'tall', hi: s === 5 || s === 6 ? 'sage' : '', valColor: 'sage' })}
            </div>`,
            strip: 'Sight Adds · Fixed Skips',
            stripHi: s === 5 ? 'sage' : 'amber'
          };
        }
        return {
          kicker: 'RBI Cap',
          kickerColor: 'coral',
          html: `<div class="hero-panel ${s === 7 ? 'hi-coral' : (s === 8 ? 'hi-amber' : 'hi-sky')}">
            <div class="c-lbl">Post-Shipment Max</div>
            <div class="c-val big coral">365 Days</div>
            <div class="c-sub">Incl. NTP + Grace</div>
          </div>`,
          strip: 'From Shipment',
          stripHi: s === 7 ? 'coral' : 'amber'
        };
      }
    },

    // 346.84 - 390.94: Calculator sum (hold 356.98-368.98) -> ₹1,45,860 -> Net ₹84,34,140
    {
      start: 346.84, end: 390.94,
      chapter: 'Ch 2 · Interest Math',
      kicker: 'Interest',
      beats: [350.5, 369.3, 373.5, 382.9, 386.8],
      render: (t, s) => {
        if (s <= 3) {
          const rev = s >= 3;
          const act = s === 0 ? 0 : (s === 1 ? 1 : 2);
          const disp = s === 0 ? '85,80,000' : (s === 1 ? '7.3% · 85d' : (s === 2 ? '÷ 365' : '₹1,45,860'));
          return {
            kicker: rev ? 'Interest' : 'Calculate',
            kickerColor: rev ? 'sage' : 'amber',
            html: calcScene(
              rev ? 'Result' : '85d',
              [
                ['Advance', '₹85,80,000'],
                ['Rate', '7.3% × 85 ÷ 365'],
                ['Int', rev ? '₹1,45,860' : '?']
              ],
              rev ? 2 : act,
              disp,
              rev ? 'sage' : 'amber'
            ),
            strip: rev ? '₹1,45,860' : '85,80,000 × 0.073 × 85 ÷ 365',
            stripHi: rev ? 'sage' : 'amber'
          };
        }
        return {
          kicker: 'Net Credit',
          kickerColor: 'sage',
          html: `<div class="grid-3">
            ${card('Advance', '₹85,80,000', { size: 'tall', hi: s === 4 ? 'sky' : '', valColor: 'sky' })}
            ${card('Int', '− ₹1,45,860', { size: 'tall', hi: s === 4 ? 'coral' : '', valColor: 'coral' })}
            ${card('Net', '₹84,34,140', { size: 'tall', hi: s === 5 ? 'sage' : 'amber', valColor: 'sage' })}
          </div>`,
          strip: '1 Mar Credit',
          stripHi: s === 5 ? 'sage' : 'amber'
        };
      }
    },

    // 390.94 - 438.88: Sight bill drill ($60,000) (holds 399.05-405.05 & 412.96-422.96)
    {
      start: 390.94, end: 438.88,
      chapter: 'Ch 2 · Sight Drill',
      kicker: 'Sight Drill',
      beats: [405.3, 409.0, 423.0, 427.2, 431.2, 435.0],
      render: (t, s) => {
        if (s <= 2) {
          const rev = s >= 1;
          return {
            kicker: rev ? 'Step 2' : 'Step 1',
            kickerColor: rev ? 'amber' : 'sky',
            html: `<div class="grid-2">
              ${card('Sight', '$60,000 × 85.50', { size: 'tall', hi: s === 0 ? 'sky' : 'sage', valColor: 'ivory' })}
              ${card('Value', rev ? '₹51,30,000' : '?', { size: 'tall', hi: s === 1 ? 'sage' : (s === 2 ? 'amber' : ''), valColor: rev ? 'sage' : 'amber' })}
            </div>`,
            strip: s >= 2 ? '7.3% · Days?' : 'Rupee Value',
            stripHi: s >= 2 ? 'amber' : 'sky'
          };
        }
        if (s <= 4) {
          return {
            kicker: 'Answer',
            kickerColor: 'sage',
            html: `<div class="grid-3">
              ${card('NTP', '25d', { size: 'tall', hi: s === 3 ? 'amber' : '', valColor: 'amber' })}
              ${card('Int', '₹25,650', { size: 'tall', hi: s === 3 ? 'coral' : '', valColor: 'coral' })}
              ${card('Net', '₹51,04,350', { size: 'tall', hi: s === 4 ? 'sage' : '', valColor: 'sage' })}
            </div>`,
            strip: '51,30,000 − 25,650',
            stripHi: s === 4 ? 'sage' : 'amber'
          };
        }
        return {
          kicker: 'Trap',
          kickerColor: 'coral',
          html: `<div class="hero-panel ${s === 5 ? 'hi-coral' : 'hi-amber'}">
            <div class="c-lbl">Sight Bill Needs</div>
            <div class="c-val big amber">25d NTP</div>
          </div>`,
          strip: 'Transit Time',
          stripHi: s === 5 ? 'coral' : 'amber'
        };
      }
    },

    // 438.88 - 477.40: Early payment refund + 2 logic checks (holds 456.46-459.46 & 466.36-469.36)
    {
      start: 438.88, end: 477.40,
      chapter: 'Ch 2 · Refund & Checks',
      kicker: 'Early Pay',
      beats: [444.2, 447.8, 451.3, 459.7, 463.0, 469.6, 473.2],
      render: (t, s) => {
        if (s <= 2) {
          return {
            kicker: 'Refund',
            kickerColor: 'sage',
            html: `<div class="grid-2">
              ${card('10d Early', 'Refund', { size: 'tall', hi: s === 0 ? 'sky' : 'sage', valColor: 'sage' })}
              ${card('Amount', s >= 1 ? '₹17,160' : 'On ₹85.80L', { size: 'tall', hi: s === 1 ? 'amber' : (s === 2 ? 'sage' : ''), valColor: 'amber', big: true })}
            </div>`,
            strip: '85,80,000 × 7.3% × 10 ÷ 365',
            stripHi: s >= 1 ? 'sage' : 'sky'
          };
        }
        if (s <= 4) {
          const rev = s >= 4;
          return {
            kicker: rev ? 'Answer' : 'Check 1',
            kickerColor: rev ? 'sage' : 'amber',
            html: `<div class="hero-panel ${rev ? 'hi-sage' : 'hi-amber'}">
              <div class="c-lbl">Interest Taken?</div>
              <div class="c-val big ${rev ? 'sage' : 'amber'}">${rev ? 'Up Front' : '?'}</div>
            </div>`,
            strip: 'Timing',
            stripHi: rev ? 'sage' : 'amber'
          };
        }
        const rev2 = s >= 6;
        return {
          kicker: rev2 ? 'Answer' : 'Check 2',
          kickerColor: rev2 ? 'sage' : 'sky',
          html: `<div class="hero-panel ${rev2 ? (s === 7 ? 'hi-amber' : 'hi-sage') : 'hi-sky'}">
            <div class="c-lbl">Fixed Date · Add NTP?</div>
            <div class="c-val big ${rev2 ? 'sage' : 'amber'}">${rev2 ? 'No' : '?'}</div>
          </div>`,
          strip: rev2 ? 'Fixed Skips NTP' : '90d Fixed',
          stripHi: rev2 ? 'sage' : 'sky'
        };
      }
    }
  );
})();
