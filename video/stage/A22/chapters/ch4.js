/* A22 Chapter 4: Meena's LC on a Blockchain */
(function () {
  const UI = window.A22_UI;
  const scenes = window.A22_SCENES;

  // 4.1 Recall + DLT vs Blockchain + Hash + 3 Traits + Permissioned vs Bitcoin + Smart Contract [N060..N068]
  scenes.push({
    chapter: '3 · Blockchain Trade',
    kicker: 'Part 3',
    start: 746.91,
    end: 846.53,
    beats: [753.16, 764.76, 771.36, 784.78, 794.66, 811.4, 823.7, 837.72],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Part 3',
          html: UI.svgCounterFlow(1, 'DLT', 'LC', {
            lTop: 'Meena', lMid: 'Export', lBot: 'LC',
            mTop: 'Shared', mBot: 'Ledger',
            rMid: '6 Steps', rBot: 'Digital'
          }),
          strip: ''
        };
      }
      if (inHold && t < 764.76) {
        return {
          kicker: 'Recall',
          kickerColor: 'amber',
          html: UI.card('Recall', 'Jan 2017 Blockchain Paper?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Recall',
          kickerColor: 'amber',
          html: UI.card('Recall', 'Jan 2017 Blockchain Paper?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Correct',
          kickerColor: 'sage',
          html: UI.card('Jan 2017', 'IDRBT', { hi: 'sage', big: true, valCol: 'sage' }),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'DLT',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'DLT', 'Shared DB', 'Consensus', 'Blockchain', 'Hashed', 'All = DLT', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Hash',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Hash', '1 Edit', 'Breaks', 'Keys', 'Private Signs', 'Public Checks', '#e8b05c', '#78bce8'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: '3 Traits',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Nodes', bot: 'Spread', color: '#78bce8', bg: '#173347' },
            { top: '2', mid: 'Locked', bot: 'No Edit', color: '#62c79b', bg: '#173a2c' },
            { top: '3', mid: 'Crypto', bot: 'Safe', color: '#e8b05c', bg: '#3b2d17' }
          ], 3),
          strip: ''
        };
      }
      if (inHold || s === 6) {
        return {
          kicker: 'Myth',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'True?', 'Bitcoin', 'Public?', 'False?', 'Private', 'Banks?', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'Private',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Bitcoin', 'Public', 'Crypto', 'Banks', 'Permissioned', 'Corda · Fabric', '#e67a68', '#62c79b'),
          strip: 'Permissioned = Private',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Code',
        kickerColor: 'sky',
        html: UI.svgCounterFlow(2, 'Auto', 'Trigger', {
          lTop: 'Smart', lMid: 'Contract', lBot: 'DLT',
          mTop: 'Checks', mBot: 'Rules',
          rMid: 'Runs', rBot: 'Auto'
        }),
        strip: ''
      };
    }
  });

  // 4.2 Meena's 6-Step Blockchain LC [N069..N077a]
  scenes.push({
    chapter: '3 · Blockchain Trade',
    kicker: '6 Steps',
    start: 846.53,
    end: 944.27,
    beats: [852.7, 860.16, 869.48, 879.72, 888.52, 896.76, 905.78, 916.28, 921.26, 929.88],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Relay',
          html: UI.svgTwoPanel('both', 'Old', 'Paper', 'Days', 'New', '6-Step', 'Shared', '#8d99a6', '#62c79b'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Step 1',
          kickerColor: 'sky',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Terms', bot: 'Encoded', color: '#78bce8', bg: '#173347' },
            { top: '2', mid: 'LC', bot: 'Live' },
            { top: '3', mid: 'Docs', bot: 'Hashed' }
          ], 0),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Step 2',
          kickerColor: 'sky',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Terms', bot: 'Encoded' },
            { top: '2', mid: 'Bank', bot: 'Live LC', color: '#78bce8', bg: '#173347' },
            { top: '3', mid: 'Docs', bot: 'Hashed' }
          ], 1),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Step 3',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Terms', bot: 'Encoded' },
            { top: '2', mid: 'Bank', bot: 'Live LC' },
            { top: '3', mid: 'Shipped', bot: 'Signed', color: '#e8b05c', bg: '#3b2d17' }
          ], 2),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Step 4',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: '4', mid: 'Auto-Check', bot: 'Instant', color: '#62c79b', bg: '#173a2c' },
            { top: '5', mid: 'Trigger', bot: 'Pay' },
            { top: '6', mid: 'Settle', bot: 'Money' }
          ], 0),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Step 5',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: '4', mid: 'Auto-Check', bot: 'Instant' },
            { top: '5', mid: 'Matched', bot: 'Triggers', color: '#62c79b', bg: '#173a2c' },
            { top: '6', mid: 'Settle', bot: 'Money' }
          ], 1),
          strip: ''
        };
      }
      if (inHold || s === 6) {
        return {
          kicker: 'Step 6',
          kickerColor: 'amber',
          html: UI.card('Step 6', 'Does Ledger Move Money?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'Rails',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Ledger', 'Signal', 'Only', 'Rails', 'Nostro/RTGS', 'SWIFT', '#78bce8', '#62c79b'),
          strip: 'Rails Settle Money',
          stripHi: 'sage'
        };
      }
      if (s === 8) {
        return {
          kicker: 'Exception',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', '1', 'Tokenised', 'Deposits', '2', 'CBDC', 'On Ledger', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 9) {
        return {
          kicker: 'Settled',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Cuts', 'Delays', 'Docs', 'Keeps', 'Rails', 'Banks', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      return {
        kicker: 'Dec 2025',
        kickerColor: 'amber',
        html: UI.svgThreeParty([
          { top: 'True', mid: 'Trade', bot: 'Docs', color: '#62c79b', bg: '#173a2c' },
          { top: 'True', mid: 'FX', bot: 'Faster', color: '#62c79b', bg: '#173a2c' },
          { top: 'Trap', mid: 'KYC', bot: 'Error', color: '#e67a68', bg: '#3f201b' }
        ], 3),
        strip: ''
      };
    }
  });

  // 4.3 Chapter 3 Pause Check [N078..N081]
  scenes.push({
    chapter: '3 · Blockchain Trade',
    kicker: 'Check',
    start: 944.27,
    end: 987.53,
    beats: [954.7, 956.8, 964.74, 968.18, 976.06, 979.5],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Q1',
          kickerColor: 'amber',
          html: UI.card('Q1', 'DLT vs Blockchain?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Q1',
          kickerColor: 'sage',
          html: UI.card('Rule', 'All Blockchains = DLTs', { hi: 'sage', big: true, valCol: 'sage' }),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Q2',
          kickerColor: 'amber',
          html: UI.card('Q2', 'Why Permissioned DLT?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Q2',
          kickerColor: 'sage',
          html: UI.card('Why', 'Privacy & Access Control', { hi: 'sage', big: true, valCol: 'sage' }),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Q3',
          kickerColor: 'amber',
          html: UI.card('Q3', 'Step After Doc Upload?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Q3',
          kickerColor: 'sage',
          html: UI.card('Step 4', 'Smart Contract Checks LC', { hi: 'sage', big: true, valCol: 'sage' }),
          strip: ''
        };
      }
      return {
        kicker: 'Anchor',
        kickerColor: 'sage',
        html: UI.svgThreeParty([
          { top: '1', mid: 'Private', bot: 'Protect', color: '#78bce8', bg: '#173347' },
          { top: '2', mid: 'Contract', bot: 'Check', color: '#e8b05c', bg: '#3b2d17' },
          { top: '3', mid: 'Rails', bot: 'Settle', color: '#62c79b', bg: '#173a2c' }
        ], 3),
        strip: ''
      };
    }
  });
})();
