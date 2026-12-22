/* A15b Chapter 6: Exam Drill, Board Map & Close (1110.6 – 1436.778s) */
(function () {
  const UI = window.A15b_UI;
  const scenes = window.A15b_SCENES;

  // Scene 6.1: Bank Manager Answer + Quick Mix 1–3 (1110.6 – 1163.4s) [N073..N077a]
  scenes.push({
    chapter: 'Exam Drill',
    kicker: 'Manager Q',
    start: 1110.6,
    end: 1163.4,
    beats: [1119.7, 1127.81, 1137.61, 1140.0, 1147.05, 1150.0, 1157.13],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 1120)) {
        return { kicker: 'Who Covers?', html: UI.svgBankDesk(2, 'PC Unpaid', '?', 'Bank Loan'), strip: '' };
      }
      if (s === 1) {
        return { kicker: 'ECIB · 2/3', kickerColor: 'sage', html: UI.svgBankDesk(3, 'ECIB Cover', '2/3', 'Bank'), strip: '' };
      }
      if (s === 2 || (inHold && t >= 1127 && t < 1138)) {
        return { kicker: 'Mix 1', html: UI.svgTwoPanel('left', 'Perf. Bond', 'Guarantee', 'Which ECIB?', 'Cover', '?', 'Call'), strip: '' };
      }
      if (s === 3) {
        return { kicker: 'Surety', kickerColor: 'sage', html: UI.svgTwoPanel('right', 'Perf. Bond', 'Guarantee', 'ECIB', 'Answer', 'Surety', 'Cover'), strip: '' };
      }
      if (s === 4 || (inHold && t >= 1140 && t < 1147)) {
        return { kicker: 'Mix 2', html: UI.svgTwoPanel('left', 'Her Policy', 'Buyer Default', 'Payable When?', 'Wait', '?', 'Call'), strip: '' };
      }
      if (s === 5) {
        return { kicker: '4 Months', kickerColor: 'sage', html: UI.svgTwoPanel('right', 'Her Policy', 'Non-Payment', 'After Due', 'Payable', '4 Months', 'Waiting'), strip: '' };
      }
      if (s === 6 || (inHold && t >= 1150)) {
        return { kicker: 'Mix 3', html: UI.svgTwoPanel('both', 'LOC', 'ECGC?', 'Who?', 'LOC', 'EXIM Bank?', 'Who?', '#78bce8', '#e8b05c'), strip: '' };
      }
      return { kicker: 'EXIM', kickerColor: 'sage', html: UI.svgTwoPanel('right', 'LOC', 'Lending', 'Not ECGC', 'Answer', 'EXIM', 'Next: 6 Qs'), strip: '' };
    }
  });

  // Scene 6.2: Past-Exam Round Q1–Q3 (1163.4 – 1245.9s) [N077b..N077g]
  scenes.push({
    chapter: 'Exam Drill',
    kicker: 'Past Q1',
    start: 1163.4,
    end: 1245.9,
    beats: [1174.67, 1183.19, 1205.61, 1209.93, 1239.73],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 1175)) {
        return { kicker: 'Q1·EMF', html: UI.svgTwoPanel('left', 'WB', 'EMF', 'Export Mktg', 'Institution?', '?', 'Call'), strip: '' };
      }
      if (s === 1) {
        return { kicker: 'EXIM', kickerColor: 'sage', html: UI.svgTwoPanel('right', 'Jun26', 'EXIM', 'EMF', 'Note', '≠EDF', 'Separate'), strip: 'EXAM', stripHi: 'amber' };
      }
      if (s === 2 || (inHold && t >= 1183 && t < 1206)) {
        const st = [
          { top: 'Stmt 1', mid: 'LOC', bot: 'True?', col: '#78bce8', bg: '#173347' },
          { top: 'Stmt 2', mid: 'Advisory', bot: 'True?', col: '#e8b05c', bg: '#3b2d17' },
          { top: 'Stmt 3', mid: 'Policy', bot: 'True?', col: '#e67a68', bg: '#3f201b' }
        ];
        return { kicker: 'Q2·EXIM', html: UI.svgCoverShelf(st, 3), strip: '' };
      }
      if (s === 3) {
        return { kicker: '1&2', kickerColor: 'sage', html: UI.svgTwoPanel('left', 'True', '1&2', 'True', 'False', 'Stmt 3', 'ECGC', '#62c79b', '#e67a68'), strip: '' };
      }
      if (s === 4 || (inHold && t >= 1209)) {
        return { kicker: 'Q3·False?', html: UI.svgFourOptions([['A·ECGC', 'Commerce·IRDAI'], ['B·EXIM', '1981·RBI'], ['C·EXIM', 'SB+6m Deposits'], ['D·ECGC', 'Since 1957']], t >= 1229.19 ? 4 : t >= 1223.83 ? 3 : t >= 1218.83 ? 2 : t >= 1213.51 ? 1 : 0), strip: '' };
      }
      return { kicker: 'Opt-C', kickerColor: 'coral', html: UI.svgTwoPanel('right', 'Opt-C', 'False!', 'No-SB/CA', 'Act', '≥12m', 'Deposits', '#e67a68', '#62c79b'), strip: 'RULE', stripHi: 'coral' };
    }
  });

  // Scene 6.3: Past-Exam Round Q4–Q6 (1245.9 – 1329.8s) [N077h..N077m]
  scenes.push({
    chapter: 'Exam Drill',
    kicker: 'Past Q4',
    start: 1245.9,
    end: 1329.8,
    beats: [1260.59, 1269.87, 1293.82, 1304.77, 1322.59],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 1261)) {
        return { kicker: 'Q4·Who?', html: UI.svgTwoPanel('both', "Supplier's Cr.", '2yr', 'Pump', 'To/By?', '?', 'Call', '#e8b05c', '#78bce8'), strip: '' };
      }
      if (s === 1) {
        return { kicker: 'Dec25', kickerColor: 'sage', html: UI.svgTwoPanel('both', 'To', 'Kenyan', 'Buyer', 'By', 'Supplier', 'Extends', '#62c79b', '#e8b05c'), strip: 'EXAM', stripHi: 'amber' };
      }
      if (s === 2 || (inHold && t >= 1269 && t < 1294)) {
        return {
          kicker: 'Q5·Recov',
          html: UI.calcScene('ECGC Share?', [
            ['Ind-PS+WT', 'Recovered ₹8L'],
            ['Expenses', 'Zero']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '₹6 Lakh',
          kickerColor: 'sage',
          html: UI.calcScene('75% Share', [
            ['Ind-PS+WT', '75%'],
            ['8L×75%', '₹6 Lakh']
          ], 1, '₹6 Lakh', 'sage'),
          strip: ''
        };
      }
      if (s === 4 || (inHold && t >= 1304)) {
        return {
          kicker: 'Q6·Date?',
          html: UI.calcScene('Last Date?', [
            ['Due Date', '10 June'],
            ['Recalled', '20 August']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: '20 Sep',
        kickerColor: 'sage',
        html: UI.calcScene('Earlier', [
          ['10Jun+4m', '10Oct'],
          ['20Aug+1m', '20Sep✓']
        ], 1, '20 Sep', 'sage'),
        strip: ''
      };
    }
  });

  // Scene 6.4: 4-Node Board Map, Homework & Next Class (1329.8 – 1416.8s) [N078..N084]
  scenes.push({
    chapter: 'Close',
    kicker: 'Map',
    start: 1329.8,
    end: 1416.8,
    beats: [1339.03, 1355.95, 1367.91, 1385.43, 1398.93, 1405.19],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 1339)) return { kicker: 'Node 1?', html: UI.svgFourNodes(0), strip: '' };
      if (s === 1 || (inHold && t >= 1339 && t < 1356)) return { kicker: 'Node 2?', html: UI.svgFourNodes(1), strip: '' };
      if (s === 2 || (inHold && t >= 1356 && t < 1368)) return { kicker: 'Node 3?', html: UI.svgFourNodes(2), strip: '' };
      if (s === 3 || (inHold && t >= 1368 && t < 1385)) return { kicker: 'Node 4?', html: UI.svgFourNodes(3), strip: '' };
      if (s === 4) return { kicker: 'Full Map', kickerColor: 'sage', html: UI.svgFourNodes(4), strip: 'RULE', stripHi: 'sage' };
      if (s === 5) return { kicker: 'Locked In', kickerColor: 'amber', html: UI.svgFourNodes(4), strip: '' };
      return {
        kicker: 'Homework',
        kickerColor: 'amber',
        html: UI.calcScene('ECGC Share?', [
          ['90% Paid', '$40k Loss'],
          ['Recovered', '$10,000']
        ], 1, '?', 'amber'),
        strip: 'NEXT'
      };
    }
  });
})();
