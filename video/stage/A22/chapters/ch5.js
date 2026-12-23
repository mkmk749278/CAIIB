/* A22 Chapter 5: Benefits, Limits, Challenges & Mixed Check */
(function () {
  const UI = window.A22_UI;
  const scenes = window.A22_SCENES;

  // 5.1 Recall + Left Pan + Right Pan (4 Challenges) [N082..N092]
  scenes.push({
    chapter: '4 · Gains & Risks',
    kicker: 'Scale',
    start: 987.53,
    end: 1104.09,
    beats: [993.98, 1003.32, 1007.94, 1017.34, 1027.2, 1037.82, 1045.64, 1064.12, 1076.24, 1085.56, 1092.92],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Part 4',
          html: UI.svgTwoPanel('both', 'Left', 'Gains', 'Speed', 'Right', 'Risks', 'Limits', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      if (inHold && t < 1003.32) {
        return {
          kicker: 'Recall',
          kickerColor: 'amber',
          html: UI.card('Recall', 'Self-Executing DLT Code?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Recall',
          kickerColor: 'amber',
          html: UI.card('Recall', 'Self-Executing DLT Code?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Correct',
          kickerColor: 'sage',
          html: UI.card('Code', 'Smart Contract', { hi: 'sage', big: true, valCol: 'sage' }),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Frictions',
          kickerColor: 'coral',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Chains', bot: 'Banks', color: '#e67a68', bg: '#3f201b' },
            { top: '2', mid: 'AML', bot: 'Checks', color: '#e8b05c', bg: '#3b2d17' },
            { top: '3', mid: 'FX', bot: 'Zones', color: '#78bce8', bg: '#173347' }
          ], 3),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Gains',
          kickerColor: 'sage',
          html: UI.svgFourDrawers(4, ['Speed', 'Cost', 'MIS', 'Trail'], ['Fast', 'Lower', 'Better', 'Safe']),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Ledger',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'B/L', 'No Double', 'Finance', 'RBI', 'Real-Time', 'View', '#62c79b', '#78bce8'),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Limits',
          kickerColor: 'coral',
          html: UI.svgFourDrawers(4, ['Capex', 'Glitches', 'Training', 'Fraud'], ['Cost', 'Tech', 'Users', 'Cyber']),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'Cyber',
          kickerColor: 'coral',
          html: UI.svgThreeParty([
            { top: 'SWIFT', mid: 'CSP', bot: 'Audits', color: '#78bce8', bg: '#173347' },
            { top: 'RBI', mid: 'ReBIT', bot: 'Watch', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'BIS', mid: 'Leap', bot: 'Quantum', color: '#e67a68', bg: '#3f201b' }
          ], 3),
          strip: ''
        };
      }
      if (s === 8) {
        return {
          kicker: 'Legal',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Law', 'Gaps', 'e-Docs', 'Chains', 'Islands', 'Isolated', '#e8b05c', '#e67a68'),
          strip: ''
        };
      }
      if (s === 9) {
        return {
          kicker: 'Data',
          kickerColor: 'amber',
          html: UI.svgCounterFlow(1, 'Apr 2018', 'India', {
            lTop: 'RBI', lMid: 'Data', lBot: 'Local',
            mTop: 'Rule', mBot: 'Strict',
            rMid: 'Only', rBot: 'India'
          }),
          strip: ''
        };
      }
      if (s === 10) {
        return {
          kicker: 'Hurdles',
          kickerColor: 'coral',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Caution', bot: 'RBI' },
            { top: '2', mid: 'Cost', bot: 'High' },
            { top: '3', mid: 'Humans', bot: 'Desk' }
          ], 3),
          strip: ''
        };
      }
      return {
        kicker: 'Stablecoins',
        kickerColor: 'coral',
        html: UI.svgThreeParty([
          { top: 'Fails 1', mid: 'Singleness', bot: 'Money', color: '#e67a68', bg: '#3f201b' },
          { top: 'Fails 2', mid: 'Elasticity', bot: 'Supply', color: '#e67a68', bg: '#3f201b' },
          { top: 'Fails 3', mid: 'Integrity', bot: 'Trust', color: '#e67a68', bg: '#3f201b' }
        ], 3),
        strip: ''
      };
    }
  });

  // 5.2 Chapter 4 Pause Check [N093..N096]
  scenes.push({
    chapter: '4 · Gains & Risks',
    kicker: 'Check',
    start: 1104.09,
    end: 1154.91,
    beats: [1115.88, 1122.04, 1129.9, 1134.84, 1143.0, 1146.76],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Q1',
          kickerColor: 'amber',
          html: UI.card('Q1', '2 Correspondent Frictions?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Q1',
          kickerColor: 'sage',
          html: UI.card('Frictions', 'Chains · AML · FX Zones', { hi: 'sage', valCol: 'sage' }),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Q2',
          kickerColor: 'amber',
          html: UI.card('Q2', 'Where Must Payment Data Stay?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Q2',
          kickerColor: 'sage',
          html: UI.card('Storage', 'Only in India', { hi: 'sage', big: true, valCol: 'sage' }),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Q3',
          kickerColor: 'amber',
          html: UI.card('Q3', '3 Tests Stablecoins Fail?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Q3',
          kickerColor: 'sage',
          html: UI.card('Failed Tests', 'Singleness · Elasticity · Integrity', { hi: 'sage', valCol: 'sage' }),
          strip: ''
        };
      }
      return {
        kicker: 'Anchor',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Gains', 'Speed', 'Trails', 'Risks', 'Cyber', 'Coins', '#62c79b', '#e67a68'),
        strip: ''
      };
    }
  });

  // 5.3 Mixed Check Across All 4 Parts [N097..N100]
  scenes.push({
    chapter: 'Mixed Check',
    kicker: 'Mixed',
    start: 1154.91,
    end: 1192.85,
    beats: [1164.76, 1168.36, 1177.34, 1178.46, 1186.94],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Q1',
          kickerColor: 'amber',
          html: UI.card('Q1', 'SFMS Builder & Operator?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Q1',
          kickerColor: 'sage',
          html: UI.card('SFMS', 'IDRBT Built · IFTAS Runs', { hi: 'sage', big: true, valCol: 'sage' }),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Q2',
          kickerColor: 'amber',
          html: UI.card('Q2', 'eUCP 2.1 vs UCP 600?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Q2',
          kickerColor: 'sage',
          html: UI.card('eUCP 2.1', 'Supplement', { hi: 'sage', big: true, valCol: 'sage' }),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Q3',
          kickerColor: 'amber',
          html: UI.card('Q3', 'Crypto in RBI Sandbox?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      return {
        kicker: 'Q3',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('right', 'Crypto', 'Excluded', 'Negative', 'DLT', 'Eligible', 'Permissioned', '#e67a68', '#62c79b'),
        strip: ''
      };
    }
  });
})();
