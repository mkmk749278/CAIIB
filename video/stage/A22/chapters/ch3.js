/* A22 Chapter 3: Platforms, FinTech & Delivery Channels */
(function () {
  const UI = window.A22_UI;
  const scenes = window.A22_SCENES;

  // 3.1 Recall + Portals + EDPMS/IDPMS/FIRMS/FETERS + Oct 2026 Services [N033..N035d]
  scenes.push({
    chapter: '2 · Platforms & FinTech',
    kicker: 'Part 2',
    start: 310.67,
    end: 383.17,
    beats: [316.84, 325.7, 332.0, 340.12, 348.98, 366.08],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Part 2',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Platforms', bot: 'India' },
            { top: '2', mid: 'FinTech', bot: 'Sandbox' },
            { top: '3', mid: 'Channels', bot: 'UPI' }
          ], 0),
          strip: ''
        };
      }
      if (inHold || s === 1) {
        return {
          kicker: 'Recall',
          kickerColor: 'amber',
          html: UI.card('SWIFT gpi', 'Feature to Halt Wrong Wire?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Correct',
          kickerColor: 'sage',
          html: UI.card('gpi Halt', 'Stop and Recall', { hi: 'sage', big: true, valCol: 'sage' }),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Portals',
          kickerColor: 'sky',
          html: UI.svgThreeParty([
            { top: '1', mid: 'Remit', bot: 'Online' },
            { top: '2', mid: 'Trade', bot: 'Finance' },
            { top: '3', mid: 'Forex', bot: 'Live' }
          ], 3),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'RBI',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Export', mid: 'EDPMS', bot: 'RBI', color: '#62c79b', bg: '#173a2c' },
            { top: 'Import', mid: 'IDPMS', bot: 'RBI', color: '#78bce8', bg: '#173347' },
            { top: 'FDI', mid: 'FIRMS', bot: 'RBI', color: '#e8b05c', bg: '#3b2d17' }
          ], 3),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Jun 2023',
          kickerColor: 'amber',
          html: UI.svgCounterFlow(1, '14 Days', 'BoP', {
            lTop: 'Banks', lMid: 'FETERS', lBot: 'FX',
            mTop: 'Return', mBot: 'RBI',
            rMid: 'Data', rBot: 'BoP'
          }),
          strip: ''
        };
      }
      return {
        kicker: 'Trap',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('right', 'EDPMS', 'Goods', '+ Services', 'IDPMS', 'Services', '> ₹10L (Oct 26)', '#62c79b', '#e8b05c'),
        strip: ''
      };
    }
  });

  // 3.2 SFMS, IDRBT vs IFTAS, IDRBT Blockchain & IBBIC [N036..N039a]
  scenes.push({
    chapter: '2 · Platforms & FinTech',
    kicker: 'SFMS',
    start: 383.17,
    end: 451.81,
    beats: [397.04, 404.22, 421.86, 432.58],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'SFMS',
          kickerColor: 'sky',
          html: UI.svgCounterFlow(1, 'INFINET', 'RTGS', {
            lTop: 'SFMS', lMid: '4-Tier', lBot: 'Msg',
            mTop: 'Runs', mBot: 'On',
            rMid: 'RTGS', rBot: 'NEFT'
          }),
          strip: ''
        };
      }
      if (inHold || s === 1) {
        return {
          kicker: 'Check',
          kickerColor: 'amber',
          html: UI.card('SFMS', 'Does IDRBT Run SFMS Today?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Split',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Built', 'IDRBT', '1996', 'Runs', 'IFTAS', 'RBI Sub', '#78bce8', '#62c79b'),
          strip: 'IDRBT Built · IFTAS Runs',
          stripHi: 'sage'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Jan 2017',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('left', 'IDRBT', 'White Paper', 'Jan 2017', 'PoC', 'Sight LC', 'Domestic', '#e8b05c', '#78bce8'),
          strip: ''
        };
      }
      return {
        kicker: 'Jun 2026',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('right', 'Research', 'IDRBT', 'Started', 'Practice', 'IBBIC', 'Inland LCs', '#78bce8', '#62c79b'),
        strip: '',
        stripHi: 'amber'
      };
    }
  });

  // 3.3 TReDS, GIFT City ITFS, FX-Retail [N041..N045]
  scenes.push({
    chapter: '2 · Platforms & FinTech',
    kicker: 'TReDS',
    start: 451.81,
    end: 523.25,
    beats: [462.8, 475.76, 491.8, 504.4],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'TReDS',
          kickerColor: 'sky',
          html: UI.svgCounterFlow(1, 'TReDS', 'Cash', {
            lTop: 'MSME', lMid: 'Invoices', lBot: 'Sellers',
            mTop: 'RBI', mBot: 'PSS Act',
            rMid: 'Banks', rBot: 'Discount'
          }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Jun 2026',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Net Worth', '₹25 Crore', 'Min', 'Members', '5 Groups', 'Insurers + Trust', '#e8b05c', '#78bce8'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Rule',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('left', 'MSME', 'No Recourse', 'Protected', 'Filing', 'CERSAI', 'Registry', '#62c79b', '#78bce8'),
          strip: 'Without Recourse to Seller',
          stripHi: 'sage'
        };
      }
      if (s === 3) {
        return {
          kicker: 'GIFT City',
          kickerColor: 'sky',
          html: UI.svgCounterFlow(2, 'IFSCA', 'ITFS', {
            lTop: 'Global', lMid: 'Trade', lBot: 'Bills',
            mTop: 'Dec', mBot: '2024',
            rMid: 'ITFS', rBot: 'GIFT'
          }),
          strip: ''
        };
      }
      return {
        kicker: 'FX-Retail',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('right', 'FX-Retail', 'CCIL', 'Aug 2019', 'Free', '$50k/Day', 'Live FX', '#78bce8', '#62c79b'),
        strip: '',
        stripHi: 'sage'
      };
    }
  });

  // 3.4 FinTech 5 Areas, 3 Waves & RBI Regulatory Sandbox [N046..N050a]
  scenes.push({
    chapter: '2 · Platforms & FinTech',
    kicker: 'FinTech',
    start: 523.25,
    end: 605.59,
    beats: [535.7, 544.64, 551.22, 559.04, 569.74, 577.92, 593.0],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: '5 Areas',
          kickerColor: 'sky',
          html: UI.svgFourDrawers(4, ['Payments', 'Lending', 'Markets', 'Inv/Data'], ['Stack', 'Credit', 'Infra', 'Analytics']),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Wave 1',
          html: UI.svgThreeParty([
            { top: '1866', mid: 'Telegraph', bot: 'Cable', color: '#e8b05c', bg: '#3b2d17' },
            { top: '1967', mid: 'ATM', bot: 'SWIFT 73' },
            { top: '2008+', mid: 'Mobile', bot: 'India' }
          ], 0),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Wave 2',
          kickerColor: 'sky',
          html: UI.svgThreeParty([
            { top: '1866', mid: 'Telegraph', bot: 'Cable' },
            { top: '1967', mid: 'ATM', bot: 'SWIFT 73', color: '#78bce8', bg: '#173347' },
            { top: '2008+', mid: 'Mobile', bot: 'India' }
          ], 1),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Wave 3',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: '1866', mid: 'Telegraph', bot: 'Cable' },
            { top: '1967', mid: 'ATM', bot: 'SWIFT 73' },
            { top: '2008+', mid: 'Mobile', bot: 'Leapt', color: '#62c79b', bg: '#173a2c' }
          ], 2),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Sandbox',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Launch', 'Aug 2019', 'Feb 2024', 'Cohort', '9 Months', 'RBI', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (inHold || s === 5) {
        return {
          kicker: 'Sandbox',
          kickerColor: 'amber',
          html: UI.card('RBI Sandbox', 'Grants Any Legal Waiver?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'No Waiver',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Excluded', 'Crypto', 'No Waiver', 'Mandatory', 'KYC/AML', 'DPDP 2023', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      return {
        kicker: 'Figures',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'Net Worth', '₹10 Lakh', 'Cut from 25L', 'Cohort 2', 'On Tap', 'Sep 2022', '#e8b05c', '#62c79b'),
        strip: ''
      };
    }
  });

  // 3.5 PA-CB, Delivery Channels, 4 Engines, RPA vs AI, UPI Global & Nexus [N051..N054]
  scenes.push({
    chapter: '2 · Platforms & FinTech',
    kicker: 'Channels',
    start: 605.59,
    end: 702.21,
    beats: [618.44, 630.78, 640.0, 648.08, 654.74, 662.6, 669.56, 682.58, 693.1],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'PA-CB',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Net Worth', '₹15→25cr', 'Sep 2025', 'Txn Cap', '₹25 Lakh', 'Cross-Border', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Channels',
          kickerColor: 'sky',
          html: UI.svgFourDrawers(4, ['Mobile', 'UPI Apps', 'QR', 'BBPS'], ['Web', 'APIs', 'Interop', 'Cross-Border']),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: '4 Engines',
          kickerColor: 'amber',
          html: UI.svgFourDrawers(4, ['AI', 'Big Data', 'RPA', 'DLT'], ['Learns', 'Patterns', 'Robots', 'Ledger']),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'AI',
          kickerColor: 'sky',
          html: UI.svgFourDrawers(0, ['AI', 'Big Data', 'RPA', 'DLT'], ['Fraud', 'Patterns', 'Robots', 'Ledger']),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Big Data',
          kickerColor: 'sage',
          html: UI.svgFourDrawers(1, ['AI', 'Big Data', 'RPA', 'DLT'], ['Fraud', 'FX Risk', 'Robots', 'Ledger']),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'RPA',
          kickerColor: 'amber',
          html: UI.svgFourDrawers(2, ['AI', 'Big Data', 'RPA', 'DLT'], ['Fraud', 'FX Risk', 'Repetitive', 'Ledger']),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Sandbox',
          kickerColor: 'sky',
          html: UI.svgThreeParty([
            { top: '1', mid: 'AI', bot: 'Eligible', color: '#78bce8', bg: '#173347' },
            { top: '2', mid: 'ML', bot: 'Eligible', color: '#62c79b', bg: '#173a2c' },
            { top: '3', mid: 'Data', bot: 'Eligible', color: '#e8b05c', bg: '#3b2d17' }
          ], 3),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'RPA vs AI',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'RPA', 'Fixed Rules', 'No Judgment', 'AI', 'Learns', 'Patterns', '#e8b05c', '#62c79b'),
          strip: ''
        };
      }
      if (s === 8) {
        return {
          kicker: 'UPI',
          kickerColor: 'sage',
          html: UI.svgCounterFlow(2, 'Feb 2023', '10+ Nations', {
            lTop: 'NPCI', lMid: 'UPI', lBot: 'India',
            mTop: 'Link', mBot: 'PayNow',
            rMid: 'SG', rBot: 'Global'
          }),
          strip: ''
        };
      }
      return {
        kicker: 'Nexus',
        kickerColor: 'sky',
        html: UI.svgCounterFlow(2, 'Jun 2024', '4 ASEAN', {
          lTop: 'RBI', lMid: 'UPI', lBot: 'India',
          mTop: 'BIS', mBot: 'Nexus',
          rMid: 'ASEAN', rBot: 'Fast'
        }),
        strip: ''
      };
    }
  });

  // 3.6 Chapter 2 Pause Check [N056..N059]
  scenes.push({
    chapter: '2 · Platforms & FinTech',
    kicker: 'Check',
    start: 702.21,
    end: 746.91,
    beats: [712.56, 713.88, 722.96, 725.02, 733.4, 735.54],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Q1',
          kickerColor: 'amber',
          html: UI.card('Q1', 'Who Runs SFMS 24×7?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Q1',
          kickerColor: 'sage',
          html: UI.card('Operator', 'IFTAS', { hi: 'sage', big: true, valCol: 'sage' }),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Q2',
          kickerColor: 'amber',
          html: UI.card('Q2', 'TReDS Recourse Rule?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Q2',
          kickerColor: 'sage',
          html: UI.card('TReDS', 'Without Recourse', { hi: 'sage', big: true, valCol: 'sage' }),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Q3',
          kickerColor: 'amber',
          html: UI.card('Q3', 'Repetitive Work Engine?', { hi: 'amber', sub: '?' }),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Q3',
          kickerColor: 'sage',
          html: UI.card('Engine', 'RPA', { hi: 'sage', big: true, valCol: 'sage' }),
          strip: ''
        };
      }
      return {
        kicker: 'Anchor',
        kickerColor: 'sage',
        html: UI.svgFourDrawers(4, ['IDRBT', 'IFTAS', 'TReDS', 'Sandbox'], ['Built', 'Runs', 'No Recourse', 'No Waivers']),
        strip: ''
      };
    }
  });
})();
