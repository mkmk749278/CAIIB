/* A20 Chapter 4: IBUs, Prudential Ratios, RDRR Sums & Can/Cannot (489.10 – 842.95s) */
(function () {
  const UI = window.A20_UI;
  const scenes = window.A20_SCENES;

  // 4.1 Recall & Eligibility / SWIT (489.10 – 539.74s) [N052–N054b, HOLD 496.52..499.52]
  scenes.push({
    chapter: 'IBUs',
    kicker: 'Recall',
    start: 489.10,
    end: 539.74,
    beats: [499.76, 507.00, 517.98, 531.30],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 499.76)) {
        return {
          kicker: 'Recall',
          html: `<div class="grid-2">` +
            UI.card('IBU Follows', 'Only IFSCA?', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Answer', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Both ✓',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'IFSCA', 'Norms ✓', 'Primary', 'Home Reg', 'Norms ✓', 'Unless Set', '#62c79b', '#78bce8'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'SWIT Portal',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'Apply Via', 'SWIT', 'Single Window', 'Excluded', 'Co-op ✗', 'Banks', '#78bce8', '#e67a68'),
          strip: 'SWIT'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Eligible',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: 'PSU', mid: 'Yes ✓', bot: 'AD FX', color: '#62c79b', bg: '#173a2c' },
            { top: 'Private', mid: 'Yes ✓', bot: 'AD FX', color: '#62c79b', bg: '#173a2c' },
            { top: 'Foreign', mid: 'Yes ✓', bot: 'Banks', color: '#78bce8', bg: '#173347' }
          ], 3),
          strip: ''
        };
      }
      return {
        kicker: 'Full Form',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('right', 'Trap ✗', 'Int Bus', 'Wrong', 'Exact ✓', 'IFSC Bank', 'Unit (IBU)', '#e67a68', '#62c79b'),
        strip: 'IBU'
      };
    }
  });

  // 4.2 IBU vs IBC, Capital & NOC/Comfort (539.74 – 605.50s) [N055–N058a]
  scenes.push({
    chapter: 'IBUs',
    kicker: 'Capital',
    start: 539.74,
    end: 605.50,
    beats: [548.76, 557.20, 567.98, 583.64, 591.50],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Jul 2023',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'Branch', 'IBU', 'Unit', 'Subsidiary', 'IBC', 'Company', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1 || s === 2) {
        return {
          kicker: 'Min Capital',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'IBU Branch', '$20M', 'Parent Level', 'IBC Sub', '$50M', 'Subsidiary', '#62c79b', '#e8b05c'),
          strip: '$20M / $50M'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Limit Gone',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Old Rule', '1 IBU / Bank', 'Pre-Jul 23', 'Today', 'Omitted ✓', 'No 1-Cap', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Parent Docs',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'Home Reg', 'NOC', 'No Objection', 'Parent', 'Comfort', 'Liquidity', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      return {
        kicker: 'Licence vs NOC',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'IFSCA', 'Licence ✓', 'Grants', 'RBI (Home)', 'NOC Only', 'Not Permit', '#62c79b', '#e8b05c'),
        strip: ''
      };
    }
  });

  // 4.3 Reserves, LCR/NSFR & Exposure (605.50 – 657.90s) [N059–N063a]
  scenes.push({
    chapter: 'IBUs',
    kicker: 'Reserves',
    start: 605.50,
    end: 657.90,
    beats: [611.10, 618.78, 629.00, 640.36],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'IBU Exempt',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Non-Ind', 'No CRR ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Non-Ind', 'No SLR ✓', { big: true, hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'IBC',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('right', 'IBU', 'Exempt', 'Branch', 'IBC', 'CRR+SLR', 'Sub', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'RDRR · 3%',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('Individuals', '3% Daily', { big: true, hi: 'amber', valColor: 'amber' }) +
            UI.card('Base', 'Prev Day', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: '3% RDRR'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Liquidity',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('Ratios', 'LCR · NSFR', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Parent Level', 'With OK', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Exposure',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'Old Books', '5% / 10%', 'Parent T1', 'Today', 'IFSCA +', 'Home Rules', '#e8b05c', '#62c79b'),
        strip: ''
      };
    }
  });

  // 4.4 RDRR Worked, Faded & Your Turn (657.90 – 731.78s) [N064–N069, HOLD 688.60..693.60, HOLD 707.37..722.37, HOLD 728.78..731.78]
  scenes.push({
    chapter: 'IBUs',
    kicker: 'RDRR Sums',
    start: 657.90,
    end: 731.78,
    beats: [669.46, 681.18, 693.60, 697.46, 722.58],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Worked Sum',
          html: UI.calcScene('RDRR?', [
            ['Corp', '$12M (Exempt)'],
            ['Indiv', '$4.5M']
          ], 1, '$4.5M', 'sky'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: UI.calcScene('3% RDRR', [
            ['4.5M × 0.03', '$135,000'],
            ['Corp $12M', 'Exempt ✓']
          ], 0, '$135,000 ✓', 'sage'),
          strip: '$135k'
        };
      }
      if (s === 2 || (inHold && t < 693.60)) {
        return {
          kicker: 'Faded Sum',
          kickerColor: 'amber',
          html: UI.calcScene('RDRR?', [
            ['Res Ind', '$2.5M'],
            ['NRI Ind', '+ $1.5M']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Solved',
          kickerColor: 'sage',
          html: UI.calcScene('3% of $4M', [
            ['Total Ind', '$4.0M'],
            ['× 0.03', '$120,000 ✓']
          ], 1, '$120,000 ✓', 'sage'),
          strip: '$120k'
        };
      }
      if (s === 4 || (inHold && t < 722.58)) {
        const ask = t >= 705.20;
        return {
          kicker: ask ? 'Find RDRR' : 'Your Turn',
          kickerColor: 'amber',
          html: UI.calcScene(ask ? '3% × ?' : 'RDRR?', [
            ['Indiv', '$8M'],
            ['Corp', '$20M']
          ], ask ? 1 : 0, '?', ask ? 'sky' : 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Solved',
        kickerColor: 'sage',
        html: UI.calcScene('3% of $8M', [
          ['Corp $20M', 'Exempt ✓'],
          ['8M × 0.03', '$240,000 ✓']
        ], 1, '$240,000 ✓', 'sage'),
        strip: '$240k'
      };
    }
  });

  // 4.5 IBU Can & Cannot Table (731.78 – 801.05s) [N070–N076]
  scenes.push({
    chapter: 'IBUs',
    kicker: 'Can & Cannot',
    start: 731.78,
    end: 801.05,
    beats: [742.42, 749.06, 759.00, 768.12, 785.66],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: '15 Currencies',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('right', 'Old', '11 FX', 'Pre-Jul 24', 'Now', '15 FX ✓', 'Jul 2024', '#e8b05c', '#62c79b'),
          strip: '15 FX'
        };
      }
      if (s === 1) {
        return {
          kicker: 'No Cash',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'Cash', 'Banned ✗', 'Cashless', 'Entities', 'CA + TD', 'No Savings', '#e67a68', '#78bce8'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Individuals',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Old Books', 'No SB ✗', 'Outdated', 'Today', 'CA·SB·TD', 'Allowed ✓', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Accounts',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'FX', 'Nostro', 'Separate', 'INR', '1 SNRRA', 'Admin Only', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Ring-Fenced',
          kickerColor: 'coral',
          html: UI.svgThreeParty([
            { top: 'Call', mid: 'No ✗', bot: 'Money', color: '#e67a68', bg: '#3f201b' },
            { top: 'Domestic', mid: 'No ✗', bot: 'FX', color: '#e67a68', bg: '#3f201b' },
            { top: 'RTGS', mid: 'No ✗', bot: 'NEFT', color: '#e67a68', bg: '#3f201b' }
          ], 3),
          strip: ''
        };
      }
      return {
        kicker: 'Permitted',
        kickerColor: 'sage',
        html: UI.svgFourDrawers(4, ['ECB', 'Trade', 'Leasing', 'Bonds'], ['Loans', 'Factoring', 'Aircraft', 'Masala/Der']),
        strip: ''
      };
    }
  });

  // 4.6 Chapter 3 Checks & Anchor (801.05 – 842.95s) [N077–N081, HOLD 807.88..810.88, HOLD 823.52..826.52]
  scenes.push({
    chapter: 'IBUs',
    kicker: 'Check 3',
    start: 801.05,
    end: 842.95,
    beats: [811.12, 816.64, 826.78, 832.32],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 811.12)) {
        if (t < 802.00) {
          return {
            kicker: 'Check 3',
            kickerColor: 'sky',
            html: `<div class="grid-2">` +
              UI.card('Chapter 3', 'IBUs', { hi: 'sky', valColor: 'sky' }) +
              UI.card('Status', 'Tested', { hi: 'amber', valColor: 'amber' }) +
              `</div>`,
            strip: ''
          };
        }
        return {
          kicker: 'Check Q1',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'IBU', '?', 'Min Cap', 'IBC', '?', 'Min Cap', '#e8b05c', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: '$20M / $50M',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'IBU ✓', '$20M', 'Parent', 'IBC ✓', '$50M', 'Subsidiary', '#62c79b', '#62c79b'),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t < 826.78)) {
        return {
          kicker: 'Check Q2',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Cash', 'Take?', 'Meera', 'Call Mkt', 'Lend?', 'Mumbai', '#e8b05c', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Neither ✓',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Cash', 'No ✗', 'Banned', 'Call Mkt', 'No ✗', 'Ring-Fence', '#e67a68', '#e67a68'),
          strip: ''
        };
      }
      return {
        kicker: 'Anchor',
        kickerColor: 'sage',
        html: UI.svgFourDrawers(4, ['$20M', '$50M', '3% RDRR', 'Cashless'], ['IBU', 'IBC', 'Indiv', 'Ring-Fence']),
        strip: ''
      };
    }
  });
})();
