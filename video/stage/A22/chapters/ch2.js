/* A22 Chapter 2: From Telex to ISO 20022 & e-Documents */
(function () {
  const UI = window.A22_UI;
  const scenes = window.A22_SCENES;

  // 2.1 SWIFT MT -> ISO 20022 -> India NG-RTGS -> Nov 2025 Coexistence [N012..N017]
  scenes.push({
    chapter: '1 · Messaging & e-Docs',
    kicker: 'Shift',
    start: 117.79,
    end: 167.35,
    beats: [122.98, 135.2, 145.52, 156.72],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Part 1',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Telex/MT', bot: 'Old' },
            { top: '2', mid: 'ISO 20022', bot: 'Structured' },
            { top: '3', mid: 'eUCP', bot: 'Digital' }
          ], 0),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'SWIFT',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('left', 'SWIFT', 'Belgium', '200+ Nations', 'MT', 'Legacy', 'Cramped', '#78bce8', '#8d99a6'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'ISO 20022',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'MT', 'Cramped', 'Old', 'ISO 20022', 'TC 68', 'Open', '#8d99a6', '#62c79b'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'India',
          kickerColor: 'amber',
          html: UI.svgCounterFlow(2, 'Dec 2013', 'First', {
            lTop: 'India', lMid: 'NG-RTGS', lBot: 'LVPS',
            mTop: 'ISO', mBot: '20022',
            rMid: 'World', rBot: 'First'
          }),
          strip: ''
        };
      }
      return {
        kicker: 'CBPR+',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('right', 'Start', 'Mar 2023', 'MT + ISO', 'End', '22 Nov 2025', 'ISO Only', '#78bce8', '#62c79b'),
        strip: ''
      };
    }
  });

  // 2.2 SWIFT gpi, UETR Field 121, Stop & Recall, APIs [N019..N023]
  scenes.push({
    chapter: '1 · Messaging & e-Docs',
    kicker: 'gpi',
    start: 167.35,
    end: 213.19,
    beats: [174.44, 183.48, 192.78, 203.36],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'SWIFT gpi',
          kickerColor: 'sky',
          html: UI.svgCounterFlow(1, 'gpi', 'Tracking', {
            lTop: 'Global', lMid: 'Payments', lBot: 'gpi',
            mTop: 'Live', mBot: 'Track',
            rMid: 'Wires', rBot: 'Fast'
          }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Speed',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Fast', '~60%', '30 Min', 'Full', '~100%', '24 Hrs', '#62c79b', '#78bce8'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'UETR',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('left', 'UETR', '36 Chars', 'ID', 'Where', 'Field 121', 'Msg', '#e8b05c', '#78bce8'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Tracker',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: 'UETR', mid: 'Unaltered', bot: 'Pass', color: '#62c79b', bg: '#173a2c' },
            { top: 'Nov 2020', mid: 'Confirm', bot: 'Credit', color: '#78bce8', bg: '#173347' },
            { top: 'Halt', mid: 'Stop/Recall', bot: 'Wrong', color: '#e67a68', bg: '#3f201b' }
          ], 3),
          strip: ''
        };
      }
      return {
        kicker: 'APIs',
        kickerColor: 'sky',
        html: UI.svgCounterFlow(2, 'API', 'Direct', {
          lTop: 'Corp', lMid: 'Treasury', lBot: 'App',
          mTop: 'Direct', mBot: 'Link',
          rMid: 'Bank', rBot: 'System'
        }),
        strip: ''
      };
    }
  });

  // 2.3 eUCP 2.1, eURC 1.1 & UK ETDA 2023 [N024..N028]
  scenes.push({
    chapter: '1 · Messaging & e-Docs',
    kicker: 'e-Docs',
    start: 213.19,
    end: 261.93,
    beats: [222.04, 229.9, 243.72, 252.04],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'ICC',
          kickerColor: 'sky',
          html: UI.svgCounterFlow(1, 'eUCP 2.1', 'e-LC', {
            lTop: 'Meena', lMid: 'Docs', lBot: 'Digital',
            mTop: 'ICC', mBot: 'Rules',
            rMid: 'e-LC', rBot: 'Bank'
          }),
          strip: ''
        };
      }
      if (inHold || s === 1) {
        return {
          kicker: 'eUCP',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'A', 'Replaces', 'UCP 600?', 'B', 'Supplements', 'UCP 600?', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Trap',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'eUCP 2.1', 'Supplements', 'UCP 600', 'eURC 1.1', 'Supplements', 'URC 522', '#62c79b', '#78bce8'),
          strip: 'Supplements, Never Replaces',
          stripHi: 'sage'
        };
      }
      if (s === 3) {
        return {
          kicker: 'e-BL',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Myth', 'No Law', 'Anywhere?', 'Fact', 'Varies', 'By Nation', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      return {
        kicker: 'UK Law',
        kickerColor: 'sage',
        html: UI.svgCounterFlow(2, 'Sec 3', 'Equal', {
          lTop: 'UK', lMid: 'ETDA 2023', lBot: 'Act',
          mTop: 'e-Docs', mBot: 'Valid',
          rMid: 'Same', rBot: 'Paper'
        }),
        strip: ''
      };
    }
  });

  // 2.4 Chapter 1 Pause Check [N029..N032]
  scenes.push({
    chapter: '1 · Messaging & e-Docs',
    kicker: 'Check',
    start: 261.93,
    end: 310.67,
    beats: [273.12, 276.12, 284.38, 287.4, 295.86, 298.48],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Q1',
          kickerColor: 'amber',
          html: UI.card('Q1', 'MT & ISO Coexistence End Date?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Q1',
          kickerColor: 'sage',
          html: UI.card('Ended', '22 Nov 2025', { hi: 'sage', big: true, valCol: 'sage' }),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Q2',
          kickerColor: 'amber',
          html: UI.card('Q2', 'UETR Length & Rule?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Q2',
          kickerColor: 'sage',
          html: UI.card('UETR', '36 Chars · Unaltered', { hi: 'sage', big: true, valCol: 'sage' }),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Q3',
          kickerColor: 'amber',
          html: UI.card('Q3', 'eUCP 2.1 vs UCP 600?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Q3',
          kickerColor: 'sage',
          html: UI.card('eUCP 2.1', 'Supplements UCP 600', { hi: 'sage', big: true, valCol: 'sage' }),
          strip: ''
        };
      }
      return {
        kicker: 'Anchor',
        kickerColor: 'sage',
        html: UI.svgThreeParty([
          { top: 'ISO', mid: 'Structures', bot: 'Data', color: '#78bce8', bg: '#173347' },
          { top: 'gpi', mid: 'Tracks', bot: 'Field 121', color: '#e8b05c', bg: '#3b2d17' },
          { top: 'eUCP', mid: 'Supplements', bot: 'Rules', color: '#62c79b', bg: '#173a2c' }
        ], 3),
        strip: ''
      };
    }
  });
})();
