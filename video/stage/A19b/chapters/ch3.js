/* A19b Chapter 3: Eligible Investors, Entities & Downstream (443.10 – 780.61s) */
(function () {
  const UI = window.A19b_UI;
  const scenes = window.A19b_SCENES;

  // Scene 3.1: Recap + 5 Investor Rules (443.10 – 576.52s) [N045..N059]
  scenes.push({
    chapter: 'Investors & Entities',
    kicker: 'Booth 1',
    start: 443.10,
    end: 576.52,
    beats: [455.20, 464.08, 469.96, 491.88, 497.52, 515.12, 522.66, 530.54, 545.80, 553.06],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 455.1)) {
        return { kicker: 'Recap', html: UI.calcScene('Days?', [['Valuation', 'Unlisted'], ['Valid for', '?']], 1, '?', 'amber'), strip: '' };
      }
      if (s === 1 || (inHold && t >= 460.6 && t < 464.0)) {
        return { kicker: '90 Days', kickerColor: 'sage', html: UI.calcScene('Who?', [['Valuation', '90 days'], ['Next', 'Investors']], 1, 'Who?', 'amber'), strip: '' };
      }
      if (s === 2) {
        return {
          kicker: 'Schedule 1',
          html: UI.svgTwoPanel('both', 'General', 'PROI', 'Schedule 1', 'Limits', '5', 'Rules', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'PN3',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Border', 'Govt', 'PMLA-BO', 'Meridian', 'Check', 'BO', '#e67a68', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'May-26',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'PN3', 'Border', 'Govt', 'Exempt', 'MDBs', 'India', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Bars',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'Pakistan', 'No defence', 'or atomic', 'Pak & Bang', 'No LLP', 'or notes', '#e67a68', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 6) {
        return {
          kicker: 'Free-FX',
          html: UI.svgTwoPanel('both', 'Nepal', 'Free-FX', 'Repat', 'Bhutan', 'Free-FX', 'NRIs', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      if (s === 7) {
        return {
          kicker: 'OCBs',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'OCBs', 'Sep-03', 'Off', 'Cleared', 'Foreign', 'Co.', '#e67a68', '#78bce8'),
          strip: ''
        };
      }
      if (s === 8) {
        return {
          kicker: 'Schedule 3',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Jun-26', 'All', 'PROIs', 'Listed', '<10%', '24%-All', '#e8b05c', '#62c79b'),
          strip: ''
        };
      }
      if (s === 9) {
        return {
          kicker: 'Schedule 4',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'NRI / OCI', 'Non-repat', 'No cap', 'Status', 'Deemed', 'Domestic', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      return {
        kicker: 'Institutions',
        html: UI.svgTwoPanel('both', 'FPIs', 'SEBI 2019', 'Not 2014', 'FVCIs', '10 sectors', 'Startups', '#78bce8', '#e8b05c'),
        strip: ''
      };
    }
  });

  // Scene 3.2: Toll Booth 2 — Eligible Investees & 2026 Startup Cap (576.52 – 635.56s) [N060..N065]
  scenes.push({
    chapter: 'Investors & Entities',
    kicker: 'Booth 2',
    start: 576.52,
    end: 635.56,
    beats: [586.82, 593.90, 603.24, 611.82, 626.08],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Entities',
          html: UI.svgFourNodes([
            { n: '1 · Co', v: 'Company', col: '#62c79b', bg: '#173a2c' },
            { n: '2 · LLP', v: 'Automatic', col: '#e8b05c', bg: '#3b2d17' },
            { n: '3 · Startup', v: 'DPIIT', col: '#78bce8', bg: '#173347' },
            { n: '4 · Vehicle', v: 'SEBI', col: '#e67a68', bg: '#3f201b' }
          ], 4),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Firms',
          html: UI.svgTwoPanel('left', 'Firms', 'NRI / OCI', 'Only', 'Basis', 'Non-repat', 'Only', '#e8b05c', '#78bce8'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'LLPs',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'LLP', '100%', 'Auto', 'Barred', 'No-FPI', 'No-FVCI', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Vehicles',
          html: UI.svgTwoPanel('both', 'Allow', 'REIT/AIF', 'InvIT', 'Barred', '1996', 'VCFs', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Startup',
          html: UI.svgTwoPanel('both', 'Startup', 'Private Co', 'DPIIT', 'Update', 'Feb 2026', 'Caps', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      return {
        kicker: 'Feb-26',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('both', 'Regular', '₹200cr', '10-Yr', 'DeepTech', '₹300cr', '20-Yr', '#62c79b', '#e8b05c'),
        strip: ''
      };
    }
  });

  // Scene 3.3: Downstream Investment & Foreign Tech Collab (635.56 – 732.81s) [N066..N069]
  scenes.push({
    chapter: 'Investors & Entities',
    kicker: 'Downstream',
    start: 635.56,
    end: 732.81,
    beats: [656.70, 663.22, 677.65, 701.93, 710.39, 722.09],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Flow',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Abroad', mid: 'Foreign', bot: 'Capital', color: '#78bce8', bg: '#173347' },
            { top: 'Indian', mid: 'FOCC', bot: 'Entity', color: '#e8b05c', bg: '#3b2d17' },
            { top: 'Indian', mid: 'Target', bot: 'Entity', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'FOCC',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', 'FOCC', 'Indirect', 'foreign', 'Funds', 'No domestic', 'loans', '#e8b05c', '#e67a68'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Test',
          html: UI.svgTwoPanel('both', 'Owned', '>50%', 'Eq/LLP', 'Control', 'Board', 'Policy', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Rules',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Vehicle', 'FOCC', 'Manager', 'Schedule 4', 'NRI', 'Exempt', '#e8b05c', '#62c79b'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Banks',
          html: UI.svgTwoPanel('right', 'Exempt', 'CDR', 'Defaults', 'Counts', 'Subs', 'JVs', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Exam',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Format', '3-Stmt', '1-Trap', 'Check', 'Word', 'By-Word', '#e8b05c', '#78bce8'),
          strip: ''
        };
      }
      return {
        kicker: 'Tech',
        html: UI.svgShelf([
          { top: 'Tech', mid: 'Transfer', bot: 'Foreign', col: '#78bce8', bg: '#173347' },
          { top: 'IP', mid: 'Franchise', bot: 'Mark', col: '#e8b05c', bg: '#3b2d17' },
          { top: 'Ops', mid: 'Brand', bot: 'Mgmt', col: '#62c79b', bg: '#173a2c' }
        ], 3),
        strip: ''
      };
    }
  });

  // Scene 3.4: Booth 2 Checks (732.81 – 780.61s) [N070..N073]
  scenes.push({
    chapter: 'Investors & Entities',
    kicker: 'Check',
    start: 732.81,
    end: 780.61,
    beats: [745.25, 749.0, 756.05, 759.8, 766.81, 772.0],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 745.1)) {
        return { kicker: 'Q1', html: UI.calcScene('OK?', [['FPI→LLP', 'Auto'], ['Allow', '?']], 1, '?', 'amber'), strip: '' };
      }
      if (s === 1) {
        return { kicker: 'Q1', kickerColor: 'coral', html: UI.calcScene('No', [['FPI→LLP', 'Barred'], ['Rule', 'No-FPI']], 1, 'No', 'coral'), strip: '' };
      }
      if (s === 2 || (inHold && t >= 752.6 && t < 756.0)) {
        return { kicker: 'Q2', html: UI.calcScene('Cap?', [['Startup', '2026'], ['Limit', '?']], 1, '?', 'amber'), strip: '' };
      }
      if (s === 3) {
        return { kicker: 'Q2', kickerColor: 'sage', html: UI.calcScene('₹200cr', [['Regular', '₹200cr'], ['Deep', '₹300cr']], 1, '₹200cr', 'sage'), strip: '' };
      }
      if (s === 4 || (inHold && t >= 763.3 && t < 766.7)) {
        return { kicker: 'Q3', html: UI.calcScene('Loan?', [['FOCC', 'Downstream'], ['Domestic', '?']], 1, '?', 'amber'), strip: '' };
      }
      if (s === 5) {
        return { kicker: 'Q3', kickerColor: 'coral', html: UI.calcScene('No', [['Funds', 'Abroad'], ['Or', 'Accrual']], 1, 'No', 'coral'), strip: '' };
      }
      return {
        kicker: 'Anchor',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'First', 'Owner', 'Sector', 'FOCC', 'No domestic', 'loans', '#e8b05c', '#e67a68'),
        strip: ''
      };
    }
  });
})();
