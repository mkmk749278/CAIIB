/* A19 Chapter 5: Second Lane — ADR, GDR, FCCB, IDR & Masala Bonds (780.0 – 1077.8s) */
(function () {
  const UI = window.A19_UI;
  const scenes = window.A19_SCENES;

  // Scene 5.1: Recall & ADR/GDR Flow (780.0 – 850.2s) [N053, HOLD 790.33, N054, N055, N055a, N056]
  scenes.push({
    chapter: 'DRs & Bonds',
    kicker: 'Second Lane',
    start: 780.0,
    end: 850.2,
    beats: [793.56, 797.5, 805.76, 816.54, 836.62],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t >= 790.1 && t < 793.5)) {
        return {
          kicker: 'Fee Recall',
          html: UI.calcScene('Flat LSF?', [
            ['Delayed Return', 'Form ECB-1'],
            ['Flat Fee', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Verified',
          kickerColor: 'sage',
          html: UI.calcScene('ECB-1 LSF', [
            ['Flat Fee', '₹7,500'],
            ['Status', 'Verified ✓']
          ], 1, '₹7,500 ✓', 'sage'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'ADR·GDR',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'ADR', 'US', 'DR 2014', 'GDR', 'Global', 'DR 2014', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Chain',
          html: UI.svgThreeParty([
            { top: 'Issuer', mid: 'Deposits', bot: 'Shares', color: '#78bce8', bg: '#173347' },
            { top: 'India', mid: 'Custodian', bot: 'Holds', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'Abroad', mid: 'Depository', bot: 'DRs', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'GDR',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Raises FX', 'USD/EUR', 'Indirect', 'Exam', 'Jun 23·26', 'High', '#62c79b', '#e8b05c'),
          strip: 'EXAM',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'DRR',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Custodian', 'Form DRR', '30 Days', 'Fungible', 'Two-Way ✓', 'Cap', '#e8b05c', '#62c79b'),
        strip: 'RULE',
        stripHi: 'sage'
      };
    }
  });

  // Scene 5.2: FCCB & IDR (850.2 – 938.3s) [N057, N058, N059, N060, N061, N062, HOLD 935.19]
  scenes.push({
    chapter: 'DRs & Bonds',
    kicker: 'FCCB & IDR',
    start: 850.2,
    end: 938.3,
    beats: [862.86, 874.86, 886.52, 897.74, 913.90],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'FCCB',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'Hybrid', '1993', 'Option', 'Pre-Conv', 'ECB', 'Rules', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'FCCB',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Pre-Conv', 'Outside', 'FDI Cap', 'On Conv', 'Exempt ✓', 'MAMP', '#78bce8', '#62c79b'),
          strip: 'RULE',
          stripHi: 'sage'
        };
      }
      if (s === 2) {
        return {
          kicker: 'IDR',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'USD? ✗', 'WRONG', 'Trap', 'IDR ✓', 'INR ONLY', 'India', '#e67a68', '#62c79b'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      if (s === 3) {
        return {
          kicker: 'IDR',
          html: UI.svgThreeParty([
            { top: 'Foreign', mid: 'IDR', bot: 'India', color: '#78bce8', bg: '#173347' },
            { top: 'Domestic', mid: 'Depository', bot: 'INR', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'Proceeds', mid: 'Abroad', bot: '$5B', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'IDR',
          html: UI.svgShelf([
            { top: 'Buyers', mid: 'Res·FPI·NRI', bot: 'OK', col: '#78bce8', bg: '#173347' },
            { top: 'Lock', mid: '1 Year', bot: 'Redeem', col: '#e8b05c', bg: '#3b2d17' },
            { top: 'Fungible', mid: '25%/Yr', bot: 'Partial', col: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      return {
        kicker: 'DRs',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'ADR/GDR', '30d DRR', 'Two-Way', 'IDR', '1y Lock', '30d Sale', '#78bce8', '#e8b05c'),
        strip: 'RULE',
        stripHi: 'amber'
      };
    }
  });

  // Scene 5.3: Masala Bonds (RDBs) & Oct 2025 AT1 Cap (938.3 – 1026.8s) [N063, HOLD 949.94, N064, N065, N066, N067, HOLD 1009.29, N068]
  scenes.push({
    chapter: 'Masala Bonds',
    kicker: 'RDBs',
    start: 938.3,
    end: 1026.8,
    beats: [953.18, 962.48, 974.86, 998.62, 1014.56],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t >= 949.8 && t < 953.0)) {
        return {
          kicker: 'Masala',
          html: UI.calcScene('FX?', [
            ['Payout', 'INR'],
            ['Risk', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Masala',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Issuer', 'No FX ✓', 'INR', 'Buyer', 'FX Risk', 'Abroad', '#62c79b', '#e8b05c'),
          strip: 'RULE',
          stripHi: 'sage'
        };
      }
      if (s === 2) {
        return {
          kicker: 'RDBs',
          html: UI.svgShelf([
            { top: '1', mid: 'AT1', bot: 'PDIs', col: '#78bce8', bg: '#173347' },
            { top: '2', mid: 'Tier 2', bot: 'Capital', col: '#e8b05c', bg: '#3b2d17' },
            { top: '3', mid: 'Infra', bot: 'Housing', col: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Oct 2025',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('right', 'Old ✗', '49%', 'Gone', 'AT1 ✓', '1.5% RWA', 'PDI', '#e67a68', '#62c79b'),
          strip: 'RULE',
          stripHi: 'amber'
        };
      }
      if (s === 4 || (inHold && t >= 1009.1 && t < 1014.4)) {
        return {
          kicker: 'Check',
          html: UI.svgTwoPanel('neutral', '1·IDR?', 'USD/INR?', 'Currency', '2·AT1?', 'Cap?', 'RWA%'),
          strip: ''
        };
      }
      return {
        kicker: 'Answers',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', '1·INR ✓', 'IDR', 'India', '2·1.5% ✓', 'RWA', 'AT1', '#62c79b', '#62c79b'),
        strip: 'RULE',
        stripHi: 'sage'
      };
    }
  });

  // Scene 5.4: Deccan Verdict & Mixed Check (1026.8 – 1077.8s) [N069, N070, HOLD 1046.54, N071, HOLD 1056.47, N072, HOLD 1070.24, N073]
  scenes.push({
    chapter: 'Mixed Check',
    kicker: 'Deccan Verdict',
    start: 1026.8,
    end: 1077.8,
    beats: [1038.32, 1049.84, 1052.5, 1059.66, 1063.5, 1073.42],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Deccan Solved',
          kickerColor: 'sage',
          html: UI.svgBridgeStory(3, 'Verdict', '$20M Fits ✓', 'SBLC Barred ✗'),
          strip: 'RULE',
          stripHi: 'sage'
        };
      }
      if (s === 1 || (inHold && t >= 1046.3 && t < 1049.7)) {
        return {
          kicker: 'Check 1',
          html: UI.calcScene('Allowed?', [
            ['2026 ECB', 'INR → USD'],
            ['Conversion', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Check 1 ✓',
          kickerColor: 'sage',
          html: UI.calcScene('YES ✓', [
            ['2026 Rule', 'Two-Way FX'],
            ['INR ↔ USD', 'Permitted ✓']
          ], 1, 'YES ✓', 'sage'),
          strip: ''
        };
      }
      if (s === 3 || (inHold && t >= 1056.3 && t < 1059.6)) {
        return {
          kicker: 'Check 2',
          html: UI.calcScene('Form DRR?', [
            ['Who Files?', '?'],
            ['Deadline?', '? Days']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Check 2 ✓',
          kickerColor: 'sage',
          html: UI.calcScene('Form DRR', [
            ['Filer', 'Custodian'],
            ['Deadline', '30 Days ✓']
          ], 1, '30 Days ✓', 'sage'),
          strip: ''
        };
      }
      if (s === 5 || (inHold && t >= 1070.1 && t < 1073.3)) {
        return {
          kicker: 'Check 3',
          html: UI.calcScene('In FDI Cap?', [
            ['FCCB', 'Before Conv'],
            ['In Cap?', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Check 3 ✓',
        kickerColor: 'sage',
        html: UI.calcScene('NO ✓', [
          ['Pre-Conv', 'Outside Cap'],
          ['Counts Only', 'On Conversion']
        ], 1, 'NO ✓', 'sage'),
        strip: ''
      };
    }
  });
})();
