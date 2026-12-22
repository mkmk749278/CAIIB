/* A15b Chapter 3: Duties and Claims (340.8 – 627.2s) */
(function () {
  const UI = window.A15b_UI;
  const scenes = window.A15b_SCENES;

  // Scene 3.1: Recap + Exporter Duties (340.8 – 391.8s) [N032 HOLD 347.22, N033, N034, N035, N036, N037]
  scenes.push({
    chapter: 'Duties & Claims',
    kicker: 'Recap',
    start: 340.8,
    end: 391.8,
    beats: [350.48, 356.88, 365.18, 372.34, 386.0],
    render: (t, s, inHold) => {
      if (s === 0 || inHold) {
        return {
          kicker: 'Ind. PC?',
          html: UI.calcScene('Recall', [
            ['Cover', 'Individual PC'],
            ['Share', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Two-Thirds',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'Ind-PC', '66⅔%', 'Two-Thirds', 'Next', 'Duties', 'Both Sides', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Exporter 1',
          html: UI.svgTwoPanel('left', 'Premium', 'In Advance', 'Deposit', 'No Deposit', 'Not Insured', 'Rule', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Exporter 2',
          html: UI.svgTwoPanel('left', 'Each Buyer', 'Credit Limit', 'From ECGC', 'Commercial', 'Up to Limit', 'Ceiling', '#78bce8', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Exporter 3',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'DP→DA', 'Ask', 'Prior', 'No-OK', 'Uncovered', 'Bill', '#e8b05c', '#e67a68'),
          strip: 'PRIOR OK',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'Monthly',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', '15th', 'Shipments', 'Monthly', '15th', 'Overdue', 'Bills', '#e8b05c', '#78bce8'),
        strip: ''
      };
    }
  });

  // Scene 3.2: Bank Duties & Prior Approval (391.8 – 416.6s) [N038, N039]
  scenes.push({
    chapter: 'Duties & Claims',
    kicker: 'Bank Duties',
    start: 391.8,
    end: 416.6,
    beats: [396.5, 400.82, 408.0],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Ind. Cover',
          html: UI.svgTwoPanel('left', 'Individual', '10th', 'Next-Mo', 'WT', 'Mo-End', 'Next-Mo', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'WT Cover',
          html: UI.svgTwoPanel('right', 'Individual', '10th', 'Premium', 'WT', 'Mo-End', 'Premium', '#78bce8', '#62c79b'),
          strip: ''
        };
      }
      const steps = [
        { top: 'PC>360d', mid: 'Ask', bot: 'Extension', color: '#e8b05c', bg: '#3b2d17' },
        { top: 'Restructure', mid: 'Ask', bot: 'Compromise', color: '#e67a68', bg: '#3f201b' },
        { top: 'ARC', mid: 'Ask', bot: 'Prior', color: '#78bce8', bg: '#173347' }
      ];
      return {
        kicker: 'Approval',
        kickerColor: 'coral',
        html: UI.svgThreeParty(steps, s === 2 ? 1 : 3),
        strip: 'PRIOR OK',
        stripHi: 'coral'
      };
    }
  });

  // Scene 3.3: Bank's Claim Clock (416.6 – 467.6s) [N040 HOLD 423.56, N041, N042, N043 HOLD 454.76, N044]
  scenes.push({
    chapter: 'Duties & Claims',
    kicker: 'Bank Clock',
    start: 416.6,
    end: 467.6,
    beats: [428.1, 434.16, 442.5, 451.74, 458.34],
    render: (t, s, inHold) => {
      const clock = [
        { top: '1·Report', mid: '4m/1m', bot: 'Earlier', color: '#e8b05c', bg: '#3b2d17' },
        { top: '2·Recall', mid: 'Loan', bot: 'First', color: '#78bce8', bg: '#173347' },
        { top: '3·Claim', mid: '6m', bot: 'Claim', color: '#62c79b', bg: '#173a2c' }
      ];
      if (s === 0 || (inHold && t < 428)) {
        return {
          kicker: 'Default Due',
          html: UI.svgBankDesk(2, 'Report By?', '?', 'Bank Clock'),
          strip: ''
        };
      }
      if (s === 1) return { kicker: '4m or 1m', kickerColor: 'amber', html: UI.svgThreeParty(clock, 0), strip: '' };
      if (s === 2) return { kicker: 'Recall', kickerColor: 'sky', html: UI.svgThreeParty(clock, 1), strip: '' };
      if (s === 3) return { kicker: 'Claim in 6m', kickerColor: 'sage', html: UI.svgThreeParty(clock, 3), strip: 'RULE', stripHi: 'sage' };
      if (s === 4 || (inHold && t >= 451)) {
        return {
          kicker: 'Claim First?',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Claim', 'Later', 'Safe?', 'Answer', '?', 'Call'),
          strip: ''
        };
      }
      return {
        kicker: 'Refused',
        kickerColor: 'coral',
        html: UI.svgTwoPanel('right', 'Missed', 'No-Recall', 'Refused', 'Rule', 'Duties', 'First', '#e67a68', '#62c79b'),
        strip: 'RULE',
        stripHi: 'coral'
      };
    }
  });

  // Scene 3.4: Exporter Clock, 4-Month Trap & Subrogation (467.6 – 514.5s) [N045, N046, N046a, N046b, N051]
  scenes.push({
    chapter: 'Duties & Claims',
    kicker: 'Her Clock',
    start: 467.6,
    end: 514.5,
    beats: [475.56, 483.8, 493.12, 502.46],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Non-Payment',
          html: UI.svgTwoPanel('left', 'Buyer Fails', 'Wait 4m', 'Due+4m', 'Exporter', 'Waiting', 'Period', '#e8b05c', '#78bce8'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Faster / War',
          html: UI.svgTwoPanel('both', 'Insolvency', '1 Month', 'Debt Admitted', 'War Event', '4 Months', 'After Event', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Two 4-Months',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'Bank 4m', 'Deadline', 'Report', 'Her 4m', 'Wait', 'First', '#e67a68', '#78bce8'),
          strip: 'EXAM',
          stripHi: 'amber'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Recovery Trap',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('right', 'Trap 1', 'Swap 4m', 'Swap', 'Trap 2', 'Exp.Off', 'First!', '#e67a68', '#e8b05c'),
          strip: 'TRAP',
          stripHi: 'coral'
        };
      }
      const sub = [
        { top: 'Paid', mid: 'Claim', bot: 'Settled', color: '#62c79b', bg: '#173a2c' },
        { top: 'Assign', mid: 'Assigns', bot: 'Bills/Security', color: '#e8b05c', bg: '#3b2d17' },
        { top: 'Principle', mid: 'Subrogation', bot: 'Subrog.', color: '#78bce8', bg: '#173347' }
      ];
      return { kicker: 'Subrogation', kickerColor: 'sky', html: UI.svgThreeParty(sub, 3), strip: '' };
    }
  });

  // Scene 3.5: Recovery Sharing & Bank PC Loss Calc (514.5 – 568.0s) [N047, N047a HOLD 525.68, N048, N049 HOLD 551.76, N050, N050a]
  scenes.push({
    chapter: 'Duties & Claims',
    kicker: 'Recovery',
    start: 514.5,
    end: 568.0,
    beats: [521.38, 530.22, 544.48, 562.54, 563.5],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: '90/10 Claim',
          html: UI.calcScene('Paid', [
            ['Loss', '$80,000'],
            ['ECGC', '$72,000']
          ], 1, '$72,000', 'sky'),
          strip: ''
        };
      }
      if (s === 1 || (inHold && t < 530)) {
        return {
          kicker: '$20k Back',
          html: UI.calcScene('Whose?', [
            ['Recovered', '$20,000'],
            ['Loss / Paid', '$80k / $72k']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Shared 90:10',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('both', 'ECGC', '$18,000', 'Ratio', 'Exporter', '$2,000', 'Net', '#62c79b', '#e8b05c'),
          strip: 'RULE',
          stripHi: 'sage'
        };
      }
      if (s === 3 || (inHold && t >= 544)) {
        return {
          kicker: 'Bank PC Loss',
          html: UI.calcScene('ECGC Pays?', [
            ['PC Loss', '₹30 Lakh'],
            ['Ind-PC', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'Two-Thirds',
          kickerColor: 'sage',
          html: UI.calcScene('Paid', [
            ['₹30L × 2 ÷ 3', '₹20 Lakh'],
            ['Ind-PC', '66⅔%']
          ], 1, '₹20 Lakh', 'sage'),
          strip: ''
        };
      }
      return {
        kicker: '75% Trap',
        kickerColor: 'coral',
        html: UI.svgTwoPanel('left', '₹22.5 Lakh', '75% PS Rate', 'Wrong!', '₹20 Lakh', '66⅔% PC Rate', 'Correct', '#e67a68', '#62c79b'),
        strip: 'TRAP',
        stripHi: 'coral'
      };
    }
  });

  // Scene 3.6: Assignment + Chapter 2 Deadlines Test (568.0 – 627.2s) [N052 HOLD 572.94, N053, N054 HOLD 591.48, N054a HOLD 603.48, N055, N055a]
  scenes.push({
    chapter: 'Duties & Claims',
    kicker: 'Assignment',
    start: 568.0,
    end: 627.2,
    beats: [576.32, 586.26, 594.84, 597.5, 608.92, 615.82],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 576)) {
        return {
          kicker: 'Hand Policy?',
          html: UI.svgTwoPanel('left', 'Her Policy', 'To Bank?', 'Claim Money', 'Allowed?', '?', 'Call'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Assignment',
          kickerColor: 'sage',
          html: UI.svgTwoPanel('right', 'Written', 'OK', 'Assignment', 'Her', 'Policy', 'Not-ECIB', '#62c79b', '#e8b05c'),
          strip: ''
        };
      }
      if (s === 2 || (inHold && t >= 586 && t < 595)) {
        return {
          kicker: 'Q1 · Date?',
          html: UI.calcScene('Exporter', [
            ['Monthly Decl.', 'Shipments'],
            ['Due Date', '?']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '15th',
          kickerColor: 'sage',
          html: UI.calcScene('Exporter', [
            ['Monthly Decl.', 'Every Month'],
            ['Deadline', '15th']
          ], 1, '15th', 'sage'),
          strip: ''
        };
      }
      if (s === 4 || (inHold && t >= 597)) {
        return {
          kicker: 'Q2 · Report?',
          html: UI.calcScene('Report By?', [
            ['Due Date', '1 March'],
            ['Recalled', '10 April']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: '10 May',
          kickerColor: 'sage',
          html: UI.calcScene('Earlier', [
            ['1 Mar + 4m', '1 Jul'],
            ['10 Apr + 1m', '10 May ✓']
          ], 1, '10 May', 'sage'),
          strip: ''
        };
      }
      return {
        kicker: 'Short Rule',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'Clock', '4m/1m·6m', 'Recall', 'Recovery', 'Shared', 'Ratio', '#e8b05c', '#62c79b'),
        strip: 'RULE',
        stripHi: 'amber'
      };
    }
  });
})();
