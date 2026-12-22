/* A16b Chapter 3: Capital Account, ODI/OPI & Rupee Loan (222.86 – 484.32s) */
(function () {
  const UI = window.A16b_UI;
  const scenes = window.A16b_SCENES;

  // 3.1 Who Writes Share Rules & Four Capital Routes (222.86 – 261.02s) [N024-N026a]
  scenes.push({
    chapter: 'Capital Uses',
    kicker: 'Who Writes Rules?',
    start: 222.86,
    end: 261.02,
    beats: [233.16, 236.0, 243.02, 250.92],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 234)) {
        return {
          kicker: 'Shares Abroad',
          kickerColor: 'amber',
          html: UI.svgTwoPanel('both', 'A', 'RBI', 'Debt', 'B', 'Govt', 'Shares', '#38bdf8', '#e8b05c'),
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Government ✓',
          kickerColor: 'sage',
          html: UI.card('Shares Rule', 'Government', { big: true, hi: 'sage', valColor: 'sage' }),
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 2 || inHold) {
        return {
          kicker: 'LRS Capital?',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Shares Rule', 'Government', { hi: 'sage', valColor: 'sage' }) +
            UI.card('LRS Capital', '? Routes', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 3) {
        return {
          kicker: '4 Capital Routes',
          kickerColor: 'sage',
          html: UI.svgFourNodes(['Bank A/c', 'Property', 'Investments', 'NRI Loan'], 3),
          strip: '',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Why Capital?',
        kickerColor: 'sky',
        html: UI.svgFourNodes(['Bank A/c', 'Property', 'Investments', 'NRI Loan'], 3),
        strip: '',
        stripHi: 'sky'
      };
    }
  });

  // 3.2 One Jar, No Credit & Exam Traps (261.02 – 297.04s) [N027-N027c]
  scenes.push({
    chapter: 'Capital Uses',
    kicker: 'One Jar',
    start: 261.02,
    end: 297.04,
    beats: [267.54, 275.0, 280.34, 288.30],
    render: (t, s) => {
      if (s === 0) {
        return { kicker: 'Shared Jar', html: UI.svgLrsJar(1.0, '$250k', 'No Bank Credit', 'Own Money Only'), strip: '', stripHi: 'amber' };
      }
      if (s === 1) {
        return {
          kicker: 'Current',
          html: `<div class="row-2">` +
            UI.card('Med/Study', '>$250k ✓', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Capital', 'Hard $250k', { hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: '',
          stripHi: 'coral'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Jul 2024',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Shares', 'Capital ✓', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Bank Credit', 'Barred ✗', { hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: 'EXAM',
          stripHi: 'amber'
        };
      }
      return {
        kicker: 'TRAP',
        kickerColor: 'coral',
        html: `<div class="row-2">` +
          UI.card('Trap 1', 'Bank Loan ✗', { hi: 'coral', valColor: 'coral' }) +
          UI.card('2022 Rules', 'ODI (Not JV)', { hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: 'TRAP',
        stripHi: 'coral'
      };
    }
  });

  // 3.3 OPI vs ODI + Karthik's 20% Stake (297.04 – 348.80s) [N028-N030, HOLD 325.01..328.01, N031]
  scenes.push({
    chapter: 'ODI & OPI',
    kicker: 'Two Kinds',
    start: 297.04,
    end: 348.80,
    beats: [306.12, 312.00, 320.64, 328.24, 338.0],
    render: (t, s, inHold) => {
      if (s === 0) {
        return { kicker: 'Portfolio', html: UI.svgTwoPanel('left', 'OPI', 'Portfolio', 'Listed', 'ODI', 'Direct', 'Stake', '#38bdf8', '#62c79b'), strip: '' };
      }
      if (s === 1) {
        return { kicker: 'Direct', html: UI.svgTwoPanel('right', 'OPI', 'Portfolio', '<10%', 'ODI', 'Direct', 'Stake', '#38bdf8', '#62c79b'), strip: '' };
      }
      if (s === 2) {
        return {
          kicker: 'The Line',
          kickerColor: 'amber',
          html: `<div class="row-3">` +
            UI.card('Unlisted', 'ODI', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Listed', '≥10%', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Control', 'ODI', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 3 || inHold) {
        return {
          kicker: 'Karthik’s Start-up',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Stake', '20% Unlisted', { hi: 'sky', valColor: 'sky' }) +
            UI.card('OPI or ODI?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      return {
        kicker: 'ODI ✓',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('Allowed If', 'Operating Co', { hi: 'sage', valColor: 'sage' }) +
          UI.card('Barred', 'No Fin Services', { hi: 'coral', valColor: 'coral' }) +
          `</div>`,
        strip: s >= 5 ? 'No Subsidiary Layer' : 'Individual ODI ✓',
        stripHi: 'sage'
      };
    }
  });

  // 3.4 Property Business Trap + ODI Compliance (348.80 – 399.66s) [N032-N034b, HOLDs 351.38 & 396.37]
  scenes.push({
    chapter: 'ODI & OPI',
    kicker: 'Property Trap',
    start: 348.80,
    end: 399.66,
    beats: [354.68, 362.74, 370.84, 378.24, 385.90],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 355)) {
        return {
          kicker: 'Property Business?',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('LRS Funds', 'Property Biz', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Allowed?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'No ✗',
          kickerColor: 'coral',
          html: UI.svgTwoPanel('both', '✓', 'Flat', 'Allowed', '✗', 'Realty Biz', 'Gambling', '#62c79b', '#e67a68'),
          strip: '',
          stripHi: 'coral'
        };
      }
      if (s === 2) {
        return {
          kicker: 'Start-up',
          html: `<div class="row-2">` +
            UI.card('Funding', 'Own Money', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Debt', 'No Loan', { hi: 'coral', valColor: 'coral' }) +
            `</div>`,
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Before Remitting',
          html: `<div class="row-2">` +
            UI.card('Step 1', 'Register Co', { hi: 'sky' }) +
            UI.card('Get', 'UIN First', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: 'Unique ID Number',
          stripHi: 'amber'
        };
      }
      if (s === 4) {
        return {
          kicker: 'ODI Timelines',
          html: `<div class="row-3">` +
            UI.card('Proof', '6 Months', { hi: 'sky', valColor: 'sky' }) +
            UI.card('Lock-in', '1 Year', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Proceeds', '90 Days', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '90d (Not 60)',
          stripHi: 'coral'
        };
      }
      return {
        kicker: 'Annual Report',
        kickerColor: 'amber',
        html: `<div class="row-2">` +
          UI.card('APR Due', '31 December', { hi: 'amber', valColor: 'amber' }) +
          UI.card('<10% No Ctrl', 'No APR Needed', { hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: '',
        stripHi: 'amber'
      };
    }
  });

  // 3.5 Rupee Loan to NRI Relative & GIFT IFSC (399.66 – 451.40s) [N038-N041, N036-N036a, HOLD 407.24]
  scenes.push({
    chapter: 'NRI Loan & IFSC',
    kicker: 'Plan 2: Rupee Loan',
    start: 399.66,
    end: 451.40,
    beats: [410.56, 420.34, 424.76, 432.46, 441.86],
    render: (t, s, inHold) => {
      if (s === 0 || inHold) {
        return {
          kicker: 'Loan',
          kickerColor: 'amber',
          html: UI.svgThreeParty('Mom', 'NRO', 'Son', '₹5L', '?'),
          strip: '',
          stripHi: 'amber'
        };
      }
      if (s === 1) {
        return {
          kicker: 'Yes, Under LRS',
          kickerColor: 'sage',
          html: `<div class="row-3">` +
            UI.card('Interest', '0% Free', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Period', '≥ 1 Year', { hi: 'amber', valColor: 'amber' }) +
            UI.card('Credit To', 'NRO A/c', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      if (s === 2) {
        return {
          kicker: 'TRAP',
          kickerColor: 'coral',
          html: `<div class="row-2">` +
            UI.card('Wrong', 'At Most 1 Yr ✗', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Right', 'Minimum 1 Yr ✓', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '1 Year = Minimum',
          stripHi: 'coral'
        };
      }
      if (s === 3) {
        return {
          kicker: 'Where Spent?',
          kickerColor: 'coral',
          html: UI.svgThreeParty('Mother', 'NRO', 'India', '₹5L', 'No FX'),
          strip: '',
          stripHi: 'coral'
        };
      }
      if (s === 4) {
        return {
          kicker: 'GIFT City IFSC',
          html: `<div class="row-2">` +
            UI.card('IFSC', 'LRS Allowed ✓', { hi: 'sage', valColor: 'sage' }) +
            UI.card('Accounts', 'FD & Services', { hi: 'sky', valColor: 'sky' }) +
            `</div>`,
          strip: 'GIFT City Door'
        };
      }
      return {
        kicker: 'Rule Updated',
        kickerColor: 'sage',
        html: `<div class="row-2">` +
          UI.card('Old Rule', '15 Days ✗', { hi: 'coral', valColor: 'coral' }) +
          UI.card('Now', '180 Days ✓', { hi: 'sage', valColor: 'sage' }) +
          `</div>`,
        strip: '',
        stripHi: 'sage'
      };
    }
  });

  // 3.6 Capital Uses Tested (451.40 – 484.32s) [N042, HOLD 458.60, N043, HOLD 468.34, N044-N044a]
  scenes.push({
    chapter: 'Capital Uses',
    kicker: 'Check',
    start: 451.40,
    end: 484.32,
    beats: [461.86, 464.0, 471.54, 479.68],
    render: (t, s, inHold) => {
      if (s === 0 || (inHold && t < 462)) {
        return {
          kicker: 'Check 1',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('Listed Co', '10% Stake', { hi: 'sky' }) +
            UI.card('OPI or ODI?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 1) {
        return {
          kicker: 'Check 1 ✓',
          kickerColor: 'sage',
          html: `<div class="row-2">` +
            UI.card('Listed ≥10%', 'ODI', { big: true, hi: 'sage', valColor: 'sage' }) +
            UI.card('Rule', '10% = ODI', { hi: 'sky' }) +
            `</div>`,
          strip: 'ODI ✓',
          stripHi: 'sage'
        };
      }
      if (s === 2 || inHold) {
        return {
          kicker: 'Check 2',
          kickerColor: 'amber',
          html: `<div class="row-2">` +
            UI.card('₹5L Loan', 'US Rent', { hi: 'coral', valColor: 'coral' }) +
            UI.card('Allowed?', '?', { big: true, hi: 'amber', valColor: 'amber' }) +
            `</div>`,
          strip: ''
        };
      }
      if (s === 3) {
        return {
          kicker: 'No ✗',
          kickerColor: 'coral',
          html: `<div class="row-2">` +
            UI.card('Rupee Loan', 'India Only', { hi: 'coral', valColor: 'coral' }) +
            UI.card('For US Rent', 'Study / Upkeep', { hi: 'sage', valColor: 'sage' }) +
            `</div>`,
          strip: '',
          stripHi: 'sage'
        };
      }
      return {
        kicker: 'Hold Shape',
        kickerColor: 'amber',
        html: `<div class="row-3">` +
          UI.card('Uses', '4 Capital', { hi: 'sky', valColor: 'sky' }) +
          UI.card('Limit', '1 Jar ($250k)', { hi: 'amber', valColor: 'amber' }) +
          UI.card('Credit', 'No Bank Loan', { hi: 'coral', valColor: 'coral' }) +
          `</div>`,
        strip: '',
        stripHi: 'amber'
      };
    }
  });
})();
