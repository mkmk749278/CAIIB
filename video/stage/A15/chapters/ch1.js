/* A15 Chapter 1: Warm-up & The Frozen $80,000 (0.0 – 78.5s) */
(function () {
  const UI = window.A15_UI;
  const scenes = window.A15_SCENES;

  // Scene 1.1: Opening Hook (0.0 – 14.2s) [N001]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Export',
    start: 0.0,
    end: 14.2,
    beats: [4.8, 8.2, 12.2],
    render: (t, s) => {
      if (s === 0) return { kicker: 'Tiruppur', html: UI.svgExportRoad(0, 'Country Z', 'Dest'), strip: '' };
      if (s === 1) return { kicker: 'Accepted', html: UI.svgExportRoad(1, 'Country Z', 'Bill'), strip: '' };
      if (s === 2) return { kicker: 'Frozen', kickerColor: 'coral', html: UI.svgExportRoad(2, 'Frozen $', 'Govt'), strip: '' };
      return { kicker: 'Question', kickerColor: 'amber', html: UI.svgExportRoad(2, 'Who Pays?', 'Country Z'), strip: '' };
    }
  });

  // Scene 1.2: Last Class Homework (14.2 – 36.9s) [N002, HOLD 24.50+6s, N003]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Homework',
    start: 14.2,
    end: 36.9,
    beats: [19.0, 30.78, 33.2],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: 'Homework',
          html: UI.calcScene('Net?', [
            ['Note 3', '$200,000'],
            ['540d · 6.4%', '?']
          ], s === 0 ? 0 : 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Discount',
          html: UI.calcScene('Discount', [
            ['Note 3', '$200,000'],
            ['Discount', '$19,200']
          ], 1, '$19,200', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Received',
        kickerColor: 'sage',
        html: UI.calcScene('Net', [
          ['Face', '$200,000'],
          ['Discount', '−$19,200']
        ], 1, '$180,800', 'sage'),
        strip: ''
      };
    }
  });

  // Scene 1.3: Tiruppur Case Setup (36.9 – 70.0s) [N004–N007, HOLD 59.86+4s]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Case',
    start: 36.9,
    end: 70.0,
    beats: [47.38, 53.88, 63.86, 66.8],
    render: (t, s, inHold) => {
      if (s === 0) return { kicker: 'D/A 90d', html: UI.svgExportRoad(0, 'D/A 90d', 'Country Z'), strip: '' };
      if (s === 1) return { kicker: 'Day 60', kickerColor: 'coral', html: UI.svgExportRoad(2, 'Frozen $', 'Govt'), strip: '' };
      if (inHold || s === 2) {
        return {
          kicker: 'Call',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Buyer', 'Has Cash', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Tiruppur', 'Who Pays?', { hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Owners',
        kickerColor: 'sage',
        html: `<div class="row-3">` +
          UI.card('1', 'Buyer', { hi: 'sky' }) +
          UI.card('2', 'Exporter', { hi: 'amber' }) +
          UI.card('3', '3rd Name', { hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: 'Keep Answer',
        stripHi: 'sage'
      };
    }
  });

  // Scene 1.4: Exam Weight (70.0 – 78.5s) [N008]
  scenes.push({
    chapter: 'Warm-up',
    kicker: 'Exam',
    start: 70.0,
    end: 78.5,
    beats: [74.0],
    render: (t, s) => ({
      kicker: 'Exam',
      kickerColor: 'amber',
      html: `<div class="row-2">` +
        UI.card('Papers', '4 of 7', { big: true, hi: 'amber', valColor: 'amber' }) +
        UI.card('Topics', 'Grades · ECGC', { hi: s >= 1 ? 'sage' : 'sky' }) +
        `</div>`,
      strip: 'ASKED IN EXAM',
      stripHi: 'amber'
    })
  });
})();
