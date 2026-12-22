/* A20 Chapter 6: Branch File Case, Past-Exam Round, Recap & Homework (1007.08 – 1302.26s) */
(function () {
  const UI = window.A20_UI;
  const scenes = window.A20_SCENES;

  // 6.1 Branch File Case Steps 1–4 (1007.08 – 1125.60s) [N099a–N099i]
  scenes.push({
    chapter: 'Branch Case',
    kicker: 'Deccan IBU',
    start: 1007.08,
    end: 1125.60,
    beats: [1025.92, 1037.82, 1049.12, 1065.85, 1071.34, 1091.42, 1109.04, 1118.48],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Closing File',
          html: UI.svgFourDrawers(4, ['Corp $18M', 'IB $7M', 'NRI $8.4M', 'LRS $3.6M'], ['Exempt', 'Exempt', 'Indiv', 'Indiv']),
          strip: ''
        };
      }
      if (s === 1 || (inHold && t < 1037.82)) {
        return {
          kicker: 'Step 1',
          kickerColor: 'amber',
          html: UI.calcScene('3% RDRR?', [
            ['NRI + LRS', '8.4 + 3.6'],
            ['Corp & IB', 'Exempt?']
          ], 0, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Step 1 ✓',
          kickerColor: 'sage',
          html: UI.calcScene('Indiv Only', [
            ['8.4 + 3.6', '$12M'],
            ['12M × 3%', '$360,000 ✓']
          ], 1, '$360,000 ✓', 'sage'),
          strip: '$360k'
        };
      }
      if (s === 3 || (inHold && t < 1065.85)) {
        return {
          kicker: 'Step 2',
          kickerColor: 'amber',
          html: UI.calcScene('Shortfall?', [
            ['Need', '$360,000'],
            ['Held', '$295,000']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Step 2 ✓',
          kickerColor: 'sage',
          html: UI.calcScene('Add Today', [
            ['360k − 295k', '$65,000'],
            ['Action', 'Top Up ✓']
          ], 0, '$65,000 ✓', 'sage'),
          strip: '$65k'
        };
      }
      if (s === 5 || (inHold && t < 1091.42)) {
        return {
          kicker: 'Step 3',
          kickerColor: 'amber',
          html: UI.calcScene('IBC Move?', [
            ['Have', '$24M'],
            ['Need / Res?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Step 3 ✓',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Capital', '+$26M ✓', '50M − 24M', 'Reserves', 'CRR + SLR', 'Apply Now', '#62c79b', '#e8b05c'),
          strip: '+$26M'
        };
      }
      if (s === 7 || (inHold && t < 1118.48)) {
        return {
          kicker: 'Step 4',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Exporter Co', 'Savings A/c?', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Allowed?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Step 4 · No',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Entities', 'CA + TD', 'No SB ✗', 'Indiv', 'CA·SB·TD', 'Allowed ✓', '#e67a68', '#62c79b'),
        strip: ''
      };
    }
  });

  // 6.2 Past-Exam Round Q1–Q2 (1125.60 – 1188.30s) [N099j–N099n, HOLD 1147.67..1152.67, HOLD 1176.61..1181.61]
  scenes.push({
    chapter: 'Exam Round',
    kicker: 'Q1 & Q2',
    start: 1125.60,
    end: 1188.30,
    beats: [1130.14, 1152.92, 1159.56, 1181.90],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: '4 Questions',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Past Exam', '4 Drills', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('Format', 'Live Style', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1 || (inHold && t < 1152.92)) {
        return {
          kicker: 'Q1 · Pick',
          kickerColor: 'amber',
          html: UI.svgThreeOptions([
            { top: '1', mid: 'SEZ s.18', bot: 'IFSC' },
            { top: '2', mid: 'No Pvt', bot: 'IBU?' },
            { top: '3', mid: '1 IBU Cap', bot: 'Still?' }
          ], -1),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Q1 · Only 1',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: '1 ✓', mid: 'SEZ s.18', bot: 'True', color: '#62c79b', bg: '#173a2c' },
            { top: '2 ✗', mid: 'Pvt OK', bot: 'False', color: '#e67a68', bg: '#3f201b' },
            { top: '3 ✗', mid: 'Gone 23', bot: 'False', color: '#e67a68', bg: '#3f201b' }
          ], 3),
          strip: ''
        };
      }
      if (s === 3 || (inHold && t < 1181.90)) {
        return {
          kicker: 'Q2 · Not OK?',
          kickerColor: 'amber',
          html: UI.svgFourDrawers(-1, ['Masala', 'Ind SB', 'RTGS', 'SNRRA'], ['Bonds?', 'A/c?', 'Join?', 'Admin?']),
          strip: ''
        };
      }
      return {
        kicker: 'Q2 · RTGS ✗',
        kickerColor: 'sage',
        html: UI.svgFourDrawers(2, ['Masala ✓', 'Ind SB ✓', 'RTGS ✗', 'SNRRA ✓'], ['OK', 'OK', 'Barred', 'OK']),
        strip: 'No RTGS'
      };
    }
  });

  // 6.3 Past-Exam Round Q3–Q4 (1188.30 – 1254.58s) [N099o–N099r, HOLD 1203.76..1207.76, HOLD 1242.64..1247.64]
  scenes.push({
    chapter: 'Exam Round',
    kicker: 'Q3 & Q4',
    start: 1188.30,
    end: 1254.58,
    beats: [1208.04, 1219.62, 1247.92],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 1208.04)) {
        const ask = t >= 1202.20;
        return {
          kicker: ask ? 'How Many?' : 'Q3 · Claims',
          kickerColor: ask ? 'amber' : 'sky',
          html: UI.svgThreeOptions([
            { top: '1', mid: 'RBI', bot: 'Licence?' },
            { top: '2', mid: 'RBI', bot: 'LOLR?' },
            { top: '3', mid: 'DICGC', bot: '₹5 Lakh?' }
          ], ask ? 3 : -1),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Q3 · None ✓',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: '1 ✗', mid: 'IFSCA', bot: 'Licenses', color: '#e67a68', bg: '#3f201b' },
            { top: '2 ✗', mid: 'No LOLR', bot: 'Parent', color: '#e67a68', bg: '#3f201b' },
            { top: '3 ✗', mid: 'DICGC', bot: 'No Assume', color: '#e67a68', bg: '#3f201b' }
          ], 3),
          strip: 'None'
        };
      }
      if (s === 2 || (inHold && t < 1247.92)) {
        return {
          kicker: 'Q4 · Pick',
          kickerColor: 'amber',
          html: UI.svgThreeOptions([
            { top: '1', mid: '20 / 25', bot: 'Tax-Free?' },
            { top: '2', mid: 'Corp', bot: 'CRR/SLR?' },
            { top: '3', mid: 'FX Trade', bot: '0% STT?' }
          ], -1),
          strip: ''
        };
      }
      return {
        kicker: 'Q4 · 1 & 3',
        kickerColor: 'sage',
        html: UI.svgThreeParty([
          { top: '1 ✓', mid: '20 / 25', bot: 'True', color: '#62c79b', bg: '#173a2c' },
          { top: '2 ✗', mid: 'Exempt', bot: '3% RDRR', color: '#e67a68', bg: '#3f201b' },
          { top: '3 ✓', mid: '0% STT', bot: 'True', color: '#62c79b', bg: '#173a2c' }
        ], 3),
        strip: '1 & 3'
      };
    }
  });

  // 6.4 Blank-Map Recall, Homework & Next Class (1254.58 – 1302.26s) [N100–N104, HOLD 1258.31..1263.31]
  scenes.push({
    chapter: 'Recap',
    kicker: 'Memory',
    start: 1254.58,
    end: 1303.00,
    beats: [1263.40, 1283.58, 1292.36, 1297.50],
    render: (t, s, inHold) => {
      if (inHold || s === 0) {
        return {
          kicker: '4 Topics',
          html: UI.svgFourDrawers(-1, ['?', '?', '?', '?'], ['Topic 1', 'Topic 2', 'Topic 3', 'Topic 4']),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Recap',
          kickerColor: 'sage',
          html: UI.svgFourDrawers(4, ['IFSC', 'IFSCA', 'IBU $20M', 'FPIs'], ['GIFT', '4 → 1', '3% RDRR', '100% Cap']),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Homework',
          kickerColor: 'amber',
          html: UI.calcScene('RDRR?', [
            ['Indiv Dep', '$6.2M'],
            ['Rate', '3% Daily']
          ], 0, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Next Class',
          kickerColor: 'amber',
          html: `<svg viewBox="0 0 1120 420" width="100%" height="100%" style="max-height:420px;">
            <rect data-card="1" x="260" y="14" width="600" height="186" rx="22" fill="#2c2415" stroke="#e8b05c" stroke-width="2.5"/>
            <text x="560" y="68" text-anchor="middle" fill="#e8b05c" font-size="32" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">BACK ONSHORE</text>
            <text x="560" y="124" text-anchor="middle" fill="#f3f4f6" font-size="36" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">Airport · Bank · Agent</text>
            <text x="560" y="172" text-anchor="middle" fill="#c9b898" font-size="32" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">All Three Sell Dollars</text>
          </svg>`,
          strip: ''
        };
      }
      return {
        kicker: 'Next Class',
        kickerColor: 'sage',
        html: `<svg viewBox="0 0 1120 420" width="100%" height="100%" style="max-height:420px;">
          <rect data-card="1" x="260" y="14" width="600" height="186" rx="22" fill="#16382b" stroke="#62c79b" stroke-width="3"/>
          <text x="560" y="68" text-anchor="middle" fill="#62c79b" font-size="34" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">WHO LICENSED EACH?</text>
          <text x="560" y="124" text-anchor="middle" fill="#f3f4f6" font-size="40" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">AD Categories</text>
          <text x="560" y="172" text-anchor="middle" fill="#a7d7c2" font-size="32" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">AD-I · AD-II · FFMC</text>
        </svg>`,
        strip: ''
      };
    }
  });
})();
