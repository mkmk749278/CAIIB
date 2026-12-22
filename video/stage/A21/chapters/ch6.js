/* A21 Chapter 6: Resolution, Mysuru File, Past-Exam Round & Safe-Box Recap (1058.1 – 1358.0s) */
(function () {
  const UI = window.A21_UI;
  const scenes = window.A21_SCENES;

  // 6.1 Mr Ramesh Resolution & Mixed Check (1058.1 – 1102.6s) [N100–N104, HOLD 1081.34..1084.42, HOLD 1091.16..1094.26]
  scenes.push({
    chapter: 'Resolution',
    kicker: 'Ramesh',
    start: 1058.1,
    end: 1102.6,
    beats: [1065.50, 1073.82, 1084.72, 1094.56, 1098.6],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: '2 Legal',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: 'Airport', mid: 'FFMC ✓', bot: 'Legal', color: '#62c79b', bg: '#173a2c' },
            { top: 'Bank', mid: 'Bank ✓', bot: 'Legal', color: '#62c79b', bg: '#173a2c' },
            { top: 'Agent', mid: 'Travel', bot: 'Check', color: '#e8b05c', bg: '#2c2415' }
          ], 1),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Travel Agent',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Airport', mid: 'FFMC ✓', bot: 'Legal', color: '#62c79b', bg: '#173a2c' },
            { top: 'Bank', mid: 'Bank ✓', bot: 'Legal', color: '#62c79b', bg: '#173a2c' },
            { top: 'Agent', mid: 'Appointed?', bot: 'If Not ✗', color: '#e67a68', bg: '#3f201b' }
          ], 2),
          strip: ''
        };
      }
      if (inHold || s === 2 || s === 3) {
        return {
          kicker: inHold ? 'Your Call' : 'Mixed Check',
          kickerColor: 'amber',
          html: UI.svgTwoPanel(s === 2 ? 'left' : 'right', 'Mix 1', '₹30L', 'Allowed?', 'Mix 2', 's. 3(a)', 'Who?', '#e8b05c', '#e8b05c'),
          strip: ''
        };
      }
      return {
        kicker: 'Answers ✓',
        kickerColor: 'sage',
        html: UI.svgTwoPanel(s === 4 ? 'left' : 'both', 'Mix 1 ✓', 'No ✗', 'Cap ₹25L', 'Mix 2 ✓', 'ED', 's. 3(a)', '#e67a68', '#62c79b'),
        strip: ''
      };
    }
  });

  // 6.2 South Bank Mysuru Branch File (1102.6 – 1192.0s) [N104a–N104h, 4 HOLDS]
  scenes.push({
    chapter: 'Branch Case',
    kicker: 'Mysuru File',
    start: 1102.6,
    end: 1192.0,
    beats: [1109.5, 1120.38, 1128.46, 1134.0, 1143.60, 1149.0, 1154.78, 1165.48, 1171.0, 1176.78, 1186.00],
    render: (t, s, inHold) => {
      // Step 1: N104a (1102.64..1116.08) + HOLD (1116.18..1120.08) -> N104b (1120.38..1127.80)
      if (s <= 1 || (inHold && t < 1121)) {
        return {
          kicker: inHold ? 'Your Call' : 'Step 1 · s. 10(5)',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('South Bank', 'Mysuru', { hi: 'sky', valColor: 'sky', sub: 'Customer Refuses' }) +
            UI.card('s. 10(5) Decl.', 'Action?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Step 1',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Refuse', 'In Writing ✓', 'The Deal', 'Suspect', 'Tell RBI ✓', 's. 10(5)', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      // Step 2: N104c (1128.46..1139.10) + HOLD (1139.20..1143.30) -> N104d (1143.60..1154.22)
      if (s <= 4 || (inHold && t < 1144)) {
        return {
          kicker: inHold ? 'Your Call' : 'Step 2 · Audit',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Late-Reporting', '₹1.20 Crore', { big: true, hi: 'sky', valColor: 'sky', sub: 'First Breach' }) +
            UI.card('Who + Level?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 5 || s === 6) {
        return {
          kicker: 'Step 2',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Authority', 'RBI ✓', { hi: 'sage', valColor: 'sage', sub: 'Not s. 3(a)' }) +
            UI.card('Slab Level', 'DGM ✓', { big: true, hi: 'sky', valColor: 'sky', sub: '₹60L – ₹2.5 cr' }) +
            `</div>`,
          strip: ''
        };
      }
      // Step 3: N104e (1154.78..1161.12) + HOLD (1161.22..1165.18) -> N104f (1165.48..1176.26)
      if (s === 7 || (inHold && t < 1166)) {
        return {
          kicker: inHold ? 'Your Call' : 'Step 3 · Fee',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Application Cost?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('Pay Window?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 8 || s === 9) {
        return {
          kicker: 'Step 3',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Fee + 18% GST', '₹11,800 ✓', { big: true, hi: 'sage', valColor: 'sage', sub: '₹10,000 + GST' }) +
            UI.card('Order / Pay', '180d / 15d ✓', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      // Step 4: N104g (1176.78..1182.54) + HOLD (1182.64..1185.70) -> N104h (1186.00..1191.42)
      if (s === 10 || inHold) {
        return {
          kicker: inHold ? 'Your Call' : 'Step 4 · Repeat',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Same Breach', '2 Yrs Later', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Compoundable?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Step 4',
        kickerColor: 'coral',
        html: `<div class="grid-2">` +
          UI.card('Verdict', 'NO ✗', { big: true, hi: 'coral', valColor: 'coral' }) +
          UI.card('Rule', '3-Year Bar', { hi: 'amber', valColor: 'amber', sub: 'Repeat Not Allowed' }) +
          `</div>`,
        strip: ''
      };
    }
  });

  // 6.3 Past-Exam Round Q1–Q4 (1192.0 – 1318.8s) [N104i–N104q, 4 HOLDS]
  scenes.push({
    chapter: 'Past-Exam Round',
    kicker: '4 Questions',
    start: 1192.0,
    end: 1318.8,
    beats: [1196.80, 1204.5, 1211.0, 1221.48, 1226.00, 1235.0, 1250.70, 1256.84, 1265.5, 1277.78, 1287.04, 1296.0, 1303.5, 1315.20],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Exam Round',
          kickerColor: 'sky',
          html: UI.svgFourDrawers(4, ['Q1', 'Q2', 'Q3', 'Q4'], ['AD-I', 'Not Valid', 'AD-II', 'FEDAI']),
          strip: ''
        };
      }
      // Q1: 1196.80..1215.96 + HOLD -> 1221.48..1225.56
      if (s <= 3 || (inHold && t < 1222)) {
        return {
          kicker: inHold ? 'Q1 · Your Call' : 'Q1 · Currency Member',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: '1', mid: '₹500 cr', bot: 'Net Worth?' },
            { top: '2', mid: 'Up to 5%', bot: 'Net NPA?' },
            { top: '3', mid: 'Profit', bot: '3 Years?' }
          ], s === 1 ? 0 : (s === 2 ? 1 : 2)),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Q1',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: '1 ✓', mid: '₹500 cr', bot: 'True', color: '#62c79b', bg: '#173a2c' },
            { top: '2 ✗', mid: 'Not 5%', bot: '3% or Less', color: '#e67a68', bg: '#3f201b' },
            { top: '3 ✓', mid: 'Profit', bot: 'True', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      // Q2: 1226.00..1245.14 + HOLD -> 1250.70..1256.28
      if (s <= 6 || (inHold && t < 1251)) {
        return {
          kicker: inHold ? 'Q2 · Your Call' : 'Q2 · NOT Valid',
          kickerColor: 'amber',
          html: UI.svgFourDrawers(s === 5 ? 1 : -1, ['A', 'B', 'C', 'D'], ['Declaration', 'Refuse + Report', 'Outside Licence', 'File Returns']),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'Q2',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Not Valid', 'Outside Licence', { hi: 'coral', valColor: 'coral', sub: 'Even on Promise' }) +
            UI.card('Barred By', 's. 10(4) ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      // Q3: 1256.84..1273.30 + HOLD -> 1277.78..1286.72
      if (s <= 9 || (inHold && t < 1278)) {
        return {
          kicker: inHold ? 'Q3 · Your Call' : 'Q3 · AD-II 2026',
          kickerColor: 'amber',
          html: UI.svgTwoPanel(s === 8 ? 'left' : 'both', 'Import', '₹22L', 'Allowed?', 'Agency', 'As Agent', 'Allowed?', '#e8b05c', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 10) {
        return {
          kicker: 'Q3',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Import ✓', '₹22L', 'Under ₹25L', 'Agency ✓', 'Allowed', 'AD-II Can Appoint', '#62c79b', '#62c79b'),
          strip: ''
        };
      }
      // Q4: 1287.04..1309.74 + HOLD -> 1315.20..1318.44
      if (s <= 13 || inHold) {
        return {
          kicker: inHold ? 'Q4 · Your Call' : 'Q4 · FEDAI',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Full Form', bot: 'Right?' },
            { top: '2', mid: 'Supervises', bot: 'With RBI?' },
            { top: '3', mid: 'Rates', bot: 'Split Right?' }
          ], s === 11 ? 0 : (s === 12 ? 1 : 2)),
          strip: ''
        };
      }
      return {
        kicker: 'Q4',
        kickerColor: 'sage',
        html: UI.svgThreeParty([
          { top: '1 ✓', mid: 'Full Form', bot: 'True', color: '#62c79b', bg: '#173a2c' },
          { top: '2 ✗', mid: 'RBI Alone', bot: 'Supervises', color: '#e67a68', bg: '#3f201b' },
          { top: '3 ✓', mid: 'Rates', bot: 'True', color: '#62c79b', bg: '#173a2c' }
        ], 3),
        strip: ''
      };
    }
  });

  // 6.4 Blank Map, Homework & Next Class Safe Box (1318.8 – 1358.0s) [N105–N109, HOLD 1323.38..1331.38]
  scenes.push({
    chapter: 'Recap',
    kicker: '5 Referees',
    start: 1318.8,
    end: 1358.0,
    beats: [1331.68, 1340.46, 1348.92, 1353.20],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: inHold ? 'Name All 5' : 'Memory Map',
          kickerColor: 'amber',
          html: UI.svgFourDrawers(-1, ['?', '?', '?', '?'], ['1', '2', '3', '4–5']),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Full Map',
          kickerColor: 'sage',
          html: UI.svgFourDrawers(4, ['RBI · FEMA', 'FEDAI', 'AD Ladder', 'Global'], ['The Law', 'Rules + Rates', 'Who May Deal', '4 Bodies']),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Homework',
          kickerColor: 'amber',
          html: UI.calcScene('Max Penalty?', [
            ['Quantifiable', '₹25L'],
            ['Extra Days', '6 More Days']
          ], 0, '?', 'amber'),
          strip: ''
        };
      }
      // Last 20s safe box (1349.375..1369.375): strictly upper-center x:300..980, y+h <= 360
      if (s === 3) {
        return {
          kicker: 'Next Class',
          kickerColor: 'amber',
          html: `<svg viewBox="0 0 1120 420" width="100%" height="100%" style="max-height:420px;">
            <rect data-card="1" x="260" y="14" width="600" height="186" rx="22" fill="#2c2415" stroke="#e8b05c" stroke-width="2.5"/>
            <text x="560" y="68" text-anchor="middle" fill="#e8b05c" font-size="32" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">NEXT CLASS</text>
            <text x="560" y="124" text-anchor="middle" fill="#f3f4f6" font-size="36" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Paper &amp; Telex → Digital</text>
            <text x="560" y="172" text-anchor="middle" fill="#c9b898" font-size="32" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">Global Messaging Shift</text>
          </svg>`,
          strip: ''
        };
      }
      return {
        kicker: 'Next Class',
        kickerColor: 'sage',
        html: `<svg viewBox="0 0 1120 420" width="100%" height="100%" style="max-height:420px;">
          <rect data-card="1" x="260" y="14" width="600" height="186" rx="22" fill="#16382b" stroke="#62c79b" stroke-width="3"/>
          <text x="560" y="68" text-anchor="middle" fill="#62c79b" font-size="34" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">MODERN RAILS</text>
          <text x="560" y="124" text-anchor="middle" fill="#f3f4f6" font-size="38" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">ISO 20022 &amp; Blockchain</text>
          <text x="560" y="172" text-anchor="middle" fill="#a7d7c2" font-size="32" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">International Banking</text>
        </svg>`,
        strip: ''
      };
    }
  });
})();
