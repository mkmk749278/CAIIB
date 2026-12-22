/* A21 Chapter 4: Authorised Persons 2026, Franchisees & 3 Sums (437.8 – 742.7s) */
(function () {
  const UI = window.A21_UI;
  const scenes = window.A21_SCENES;

  // 4.1 May 2026 AP Overhaul (437.8 – 483.4s) [N052–N056, HOLD 444.56..447.54]
  scenes.push({
    chapter: 'Authorised Persons',
    kicker: 'Licensing',
    start: 437.8,
    end: 483.4,
    beats: [441.2, 447.84, 456.06, 465.56, 474.44],
    render: (t, s, inHold) => {
      if (inHold || s < 2) {
        return {
          kicker: inHold ? 'Your Call' : 'Quick Recall',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('RBI Power', 'License APs', { hi: 'sky', valColor: 'sky' }) +
            UI.card('FEMA Section?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 's. 10(1)',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Licensing Power', 'Section 10(1) ✓', { hi: 'sage', valColor: 'sage' }) +
            UI.card('New Regs', '6 May 2026', { hi: 'sky', valColor: 'sky', sub: 'Authorised Persons' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Old Books',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('left', 'Old AD Two', 'No Trade', 'Short Licence', 'May 2026', 'New Rules', 'Old Gone', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: '6 May',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Fresh Lanes', '3 Categories', { big: true, hi: 'sky', valColor: 'sky', sub: 'Via PRAVAAH' }) +
            UI.card('Validity', 'Perpetual ✓', { big: true, hi: 'sage', valColor: 'sage', sub: 'Until Revoked' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'FFMCs',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('both', 'New FFMC', 'Stopped', 'No Fresh Licence', 'Existing', 'Category 4', 'Can Renew ✓', '#e67a68', '#e8b05c'),
        strip: ''
      };
    }
  });

  // 4.2 AD-I & Exchange Currency Member Criteria (483.4 – 525.9s) [N057–N057b]
  scenes.push({
    chapter: 'Authorised Persons',
    kicker: 'AD Category-I',
    start: 483.4,
    end: 525.9,
    beats: [492.94, 499.0, 505.74, 512.0, 518.5],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'Category 1',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('AD Category-I', 'RBI Bank', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Scope', 'All FX', { hi: 'sky', valColor: 'sky', sub: 'Current + Capital' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1 || s === 2) {
        return {
          kicker: 'Past Exams',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'AD-I Bank', 'Join How?', 'Four Conditions', 'Exchange', 'Trading +', 'Clearing Member', '#e8b05c', '#78bce8'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: '4 Criteria',
          kickerColor: 'sky',
          html: UI.svgFourDrawers(1, ['₹500 cr', 'Capital', '3% or Less', 'Profit'], ['Net Worth', 'Prescribed Min', 'Net NPA', 'Last 3 Years']),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: '4 Criteria',
          kickerColor: 'sage',
          html: UI.svgFourDrawers(4, ['₹500 cr', 'Capital', '3% or Less', 'Profit'], ['Net Worth', 'With Buffer', 'Net NPA', 'Last 3 Years']),
          strip: ''
        };
      }
      return {
        kicker: 'Updated Rule',
        kickerColor: 'amber',
        html: UI.svgTwoPanel('right', 'Older Lists', 'CRAR 10%', 'Outdated', 'Today', 'Prescribed Min', 'With Buffer', '#e67a68', '#62c79b'),
        strip: ''
      };
    }
  });

  // 4.3 AD-II, AD-III & Existing FFMCs (525.9 – 574.3s) [N058–N063]
  scenes.push({
    chapter: 'Authorised Persons',
    kicker: 'AD-II',
    start: 525.9,
    end: 574.3,
    beats: [535.72, 540.26, 549.22, 557.66, 565.64],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: 'AD Category-II',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('Eligible', 'Banks/NBFCs', { hi: 'sky', valColor: 'sky', sub: '2-yr FFMC/FxC' }) +
            UI.card('Turnover', '₹50 cr', { big: true, hi: 'amber', valColor: 'amber', sub: 'Annual' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Net Worth',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('Positive NW', '₹10cr', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Avg Turnover', '₹50 Crore', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: '2026 Exam',
          kickerColor: 'amber',
          html: `<div class="grid-2">` +
            UI.card('AD-II Trade', 'Up to ₹25L ✓', { big: true, hi: 'amber', valColor: 'amber', sub: 'Per Transaction' }) +
            UI.card('Effective', '6 May 2026', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Current',
          kickerColor: 'sky',
          html: UI.svgTwoPanel('both', 'AD-II', 'Current', 'Non-Trade', 'Excluded', 'Gifts', 'Donations', '#62c79b', '#e67a68'),
          strip: ''
        };
      }
      if (s === 4) {
        return {
          kicker: 'AD Category-III',
          kickerColor: 'sky',
          html: `<div class="grid-2">` +
            UI.card('Min Net Worth', '₹2 Crore', { big: true, hi: 'sky', valColor: 'sky' }) +
            UI.card('Scope', 'Incidental', { hi: 'sage', valColor: 'sage', sub: 'Innovative FX' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Existing FFMCs',
        kickerColor: 'amber',
        html: UI.svgThreeParty([
          { top: '1 Branch', mid: '₹25L', bot: 'Net Worth', color: '#78bce8', bg: '#183044' },
          { top: 'Many', mid: '₹50L', bot: 'Net Worth', color: '#62c79b', bg: '#173a2c' },
          { top: 'Turnover', mid: '₹10 cr', bot: 'Yearly', color: '#e8b05c', bg: '#2c2415' }
        ], 3),
        strip: ''
      };
    }
  });

  // 4.4 Franchisees → Forex Correspondents (574.3 – 609.0s) [N064–N067, HOLD 605.84..608.94]
  scenes.push({
    chapter: 'Forex Correspondents',
    kicker: 'Franchisees',
    start: 574.3,
    end: 609.0,
    beats: [581.58, 589.88, 598.04],
    render: (t, s) => {
      if (s === 0) {
        return {
          kicker: '6 May',
          kickerColor: 'coral',
          html: `<div class="grid-2">` +
            UI.card('Franchisees', 'No Fresh', { big: true, hi: 'coral', valColor: 'coral' }) +
            UI.card('Effective', '6 May 2026', { hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Wind-Down',
          kickerColor: 'amber',
          html: UI.svgCounterFlow(2, '2 Years', 'FxC', {
            lTop: 'Existing', lMid: 'Franchisees', lBot: 'Sunset',
            mTop: 'Deadline', mBot: 'May 2028',
            rMid: 'Forex', rBot: 'Correspondents'
          }),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Principals',
          kickerColor: 'sage',
          html: `<div class="grid-2">` +
            UI.card('Principals', 'AD-I / II', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Role', 'Buy & Sell', { hi: 'sky', valColor: 'sky', sub: 'Travel FX' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'Upgrade',
        kickerColor: 'sage',
        html: UI.svgTwoPanel('right', 'Old', 'Buy Only', 'Franchisee', 'New', 'Buy + Sell', 'Correspondent', '#e67a68', '#62c79b'),
        strip: ''
      };
    }
  });

  // 4.5 Three Calculator Sums (609.0 – 702.0s) [N068–N075, HOLD 650.40..658.60, HOLD 676.50..691.50]
  scenes.push({
    chapter: 'Calculator Drill',
    kicker: 'Sum 1',
    start: 609.0,
    end: 702.0,
    beats: [617.06, 625.06, 633.42, 640.54, 658.90, 667.12, 691.80, 696.5],
    render: (t, s, inHold) => {
      if (s === 0) {
        return {
          kicker: 'Sum 1',
          kickerColor: 'sky',
          html: UI.calcScene('FEMA Breach', [
            ['Sum Involved', '₹40 Lakh'],
            ['Extra Days', '10 Days']
          ], 0, '₹40,00,000', 'sky'),
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Step 1',
          kickerColor: 'sky',
          html: UI.calcScene('3× Quantifiable', [
            ['₹40L × 3', '₹1,20,00,000'],
            ['10d × ₹5k', 'Next...']
          ], 0, '₹1.20 cr', 'sky'),
          strip: ''
        };
      }
      if (s === 2) {
        return {
          kicker: 'Sum 1',
          kickerColor: 'sage',
          html: UI.calcScene('Max Penalty', [
            ['10 × ₹5,000', '+ ₹50,000'],
            ['Total Max', '₹1,20,50,000']
          ], 1, '₹1,20,50,000 ✓', 'sage'),
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'Common Mistake',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('right', 'Wrong Cap', '₹2 Lakh ✗', 'Amount Known', 'Correct Rule', '3× Sum ✓', '₹40L', '#e67a68', '#62c79b'),
          strip: ''
        };
      }
      if (s === 4 || (inHold && t < 660)) {
        return {
          kicker: inHold ? 'Your Call' : 'Sum 2 · s. 11(3)',
          kickerColor: 'amber',
          html: UI.calcScene('s. 11(3) Max?', [
            ['Fixed Fine', '₹10,000'],
            ['15 Extra Days', '× ₹2,000/day']
          ], 1, '?', 'amber'),
          strip: ''
        };
      }
      if (s === 5) {
        return {
          kicker: 'Sum 2',
          kickerColor: 'sage',
          html: UI.calcScene('s. 11(3) Max', [
            ['15 × ₹2,000', '₹30,000'],
            ['+ ₹10,000 Fix', '₹40,000']
          ], 1, '₹40,000 ✓', 'sage'),
          strip: ''
        };
      }
      if (s === 6 || inHold) {
        return {
          kicker: inHold ? 'Your Turn · 15s' : 'Sum 3 · AD-II?',
          kickerColor: 'amber',
          html: UI.calcScene('Upgrade?', [
            ['3-Yr FFMC', '₹44 cr + ₹58 cr'],
            ['Floor', '≥ ₹50 cr Avg']
          ], 0, '?', 'amber'),
          strip: ''
        };
      }
      return {
        kicker: 'Sum 3',
        kickerColor: 'sage',
        html: UI.calcScene('AD-II Eligible', [
          ['(44 + 58) / 2', '₹51 cr ≥ ₹50 cr'],
          ['Condition', 'NW ≥ ₹10 cr']
        ], s === 7 ? 0 : 1, 'YES ✓', 'sage'),
        strip: ''
      };
    }
  });

  // 4.6 Pause Check 2 & Ch 2 Takeaway (702.0 – 742.7s) [N076–N079, HOLD 708.66..711.72, HOLD 719.72..723.74]
  scenes.push({
    chapter: 'Chapter 2 Check',
    kicker: 'Pause Check',
    start: 702.0,
    end: 742.7,
    beats: [712.02, 716.0, 724.04, 727.8, 731.72, 736.8],
    render: (t, s, inHold) => {
      if (inHold || s < 3) {
        return {
          kicker: 'Quiz',
          kickerColor: 'amber',
          html: UI.svgThreeParty([
            { top: 'Q1', mid: 'AD-II', bot: 'Cap?' },
            { top: 'Q2', mid: 'FFMC', bot: 'Appoints?' },
            { top: 'Q3', mid: 'Franchisee', bot: 'Till When?' }
          ], s < 1 ? 0 : (s === 1 ? 1 : 2)),
          strip: ''
        };
      }
      if (s === 3 || s === 4) {
        return {
          kicker: 'Answers ✓',
          kickerColor: 'sage',
          html: UI.svgThreeParty([
            { top: 'Q1 ✓', mid: '₹25L', bot: 'Trade', color: '#62c79b', bg: '#173a2c' },
            { top: 'Q2 ✓', mid: 'No', bot: 'Only AD-I, II', color: '#62c79b', bg: '#173a2c' },
            { top: 'Q3 ✓', mid: 'May 2028', bot: 'Last Date', color: '#62c79b', bg: '#173a2c' }
          ], 3),
          strip: ''
        };
      }
      return {
        kicker: 'What Changed',
        kickerColor: 'sage',
        html: UI.svgThreeParty([
          { top: 'Licences', mid: 'Perpetual', bot: '3 Lanes', color: '#78bce8', bg: '#183044' },
          { top: 'AD-II', mid: '₹25L', bot: 'Trade', color: '#e8b05c', bg: '#2c2415' },
          { top: 'Agents', mid: 'New', bot: 'Correspondent', color: '#62c79b', bg: '#173a2c' }
        ], s === 5 ? 1 : 3),
        strip: ''
      };
    }
  });
})();
