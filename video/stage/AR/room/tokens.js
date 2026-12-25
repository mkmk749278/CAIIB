/**
 * OfficerOS Room Kit — Design Tokens, Shared Rich SVG Defs, Easing & Deterministic Seeded RNG
 * Plain JS, pure functions of time t, zero CSS animation.
 */
(function (root) {
  const PALETTE = {
    // Brand core (warm midnight editorial)
    bg: '#0F0D0B',
    panel: '#1C1713',
    panelSoft: '#251F19',
    ink: '#FAF5EB',
    inkMuted: '#D6CBB8',
    inkDark: '#1B1510',

    // Semantic accents (never swap roles)
    gold: '#F2B84B',       // Rupee / primary / main side
    goldBright: '#FFDC8C',
    goldDark: '#8C5E18',
    goldDeep: '#4E3610',
    teal: '#4DD0B1',       // Dollar / compared side
    tealBright: '#92F2DA',
    tealDark: '#1F7A63',
    tealDeep: '#103D34',
    coral: '#EC6E5B',      // Myth / trap / warning ONLY
    coralDark: '#8B3426',
    coralDeep: '#4A1C16',
    emerald: '#3FD685',
    emeraldDeep: '#113A24',

    // Hardware & paper
    brass: '#D9A74A',
    brassLight: '#F8D88A',
    brassDark: '#7C5A1E',
    paper: '#F7EFE0',
    paperRule: '#D8C8AE',
    paperShadow: 'rgba(15, 13, 11, 0.42)',

    // Daylight / Evening / Night room skies & walls
    daySkyTop: '#6BA8D9',
    daySkyBot: '#E8F3FA',
    dayWall: '#2E261E',
    dayWallShade: '#1D1712',
    dayWood: '#7D5333',

    eveSkyTop: '#2E2242',
    eveSkyBot: '#D9824C',
    eveWall: '#251D17',
    eveWallShade: '#14100D',
    eveWood: '#5A3821',

    nightSkyTop: '#0B1020',
    nightSkyBot: '#1B263E',
    nightWall: '#1B1612',
    nightWallShade: '#0E0C0A',
    nightWood: '#3A2618',
  };

  // Phone-readable type scale (nothing the student must read under 32 px; calc keys 22 px)
  const TYPE = {
    font: "'DM Sans', 'Noto Sans', 'DejaVu Sans', 'Inter', system-ui, -apple-system, sans-serif",
    mono: "'JetBrains Mono', 'DM Mono', 'DejaVu Sans Mono', ui-monospace, monospace",
    hero: 56,
    title: 44,
    heading: 38,
    body: 34,
    label: 32,
    calcDisplay: 38,
    calcKey: 22,
    caption: 32,
  };

  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const invLerp = (a, b, v) => (b === a ? 1 : clamp((v - a) / (b - a), 0, 1));
  const easeOut = (u) => 1 - Math.pow(1 - clamp(u), 3);
  const easeInOut = (u) => {
    const x = clamp(u);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
  const easeBack = (u) => {
    const x = clamp(u);
    const c1 = 1.55;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  };
  const step = (t, t0, dur = 0.45, ease = easeOut) => ease(invLerp(t0, t0 + dur, t));

  // Deterministic mulberry32 PRNG — never use Math.random()
  function seededRandom(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /**
   * Shared rich SVG <defs> used across all OfficerOS Room props.
   * Include once at the start of every rendered SVG frame.
   */
  function defsSvg() {
    return `
      <defs>
        <!-- Wall & room lighting radial washes -->
        <radialGradient id="rkWallDay" cx="38%" cy="22%" r="78%">
          <stop offset="0%" stop-color="#4A3C2E"/>
          <stop offset="52%" stop-color="#282018"/>
          <stop offset="100%" stop-color="#14100C"/>
        </radialGradient>
        <radialGradient id="rkWallEve" cx="50%" cy="20%" r="74%">
          <stop offset="0%" stop-color="#3A2B20"/>
          <stop offset="52%" stop-color="#1E1713"/>
          <stop offset="100%" stop-color="#0E0B09"/>
        </radialGradient>
        <radialGradient id="rkWallNight" cx="50%" cy="18%" r="70%">
          <stop offset="0%" stop-color="#2E251A"/>
          <stop offset="48%" stop-color="#171411"/>
          <stop offset="100%" stop-color="#0B0A08"/>
        </radialGradient>

        <!-- Volumetric lamp & sun cones -->
        <linearGradient id="rkLampCone" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stop-color="#FFE08E" stop-opacity="0.30"/>
          <stop offset="50%" stop-color="#F2B84B" stop-opacity="0.10"/>
          <stop offset="100%" stop-color="#F2B84B" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="rkSunBeam" x1="0%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stop-color="#FFF2CC" stop-opacity="0.28"/>
          <stop offset="55%" stop-color="#FFE299" stop-opacity="0.09"/>
          <stop offset="100%" stop-color="#FFE299" stop-opacity="0"/>
        </linearGradient>

        <!-- Wood counter & desk surfaces -->
        <linearGradient id="rkWoodDay" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#8A5E3B"/>
          <stop offset="12%" stop-color="#5E3D24"/>
          <stop offset="100%" stop-color="#2C1B10"/>
        </linearGradient>
        <linearGradient id="rkWoodDark" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#3C2B1E"/>
          <stop offset="16%" stop-color="#251B13"/>
          <stop offset="100%" stop-color="#120D0A"/>
        </linearGradient>

        <!-- Specular brass & metallic fills -->
        <linearGradient id="rkBrassBeam" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FCE29C"/>
          <stop offset="45%" stop-color="#D49E3F"/>
          <stop offset="100%" stop-color="#7B5516"/>
        </linearGradient>
        <linearGradient id="rkBrassVert" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#7D5818"/>
          <stop offset="38%" stop-color="#F5D383"/>
          <stop offset="72%" stop-color="#C79234"/>
          <stop offset="100%" stop-color="#6B4A12"/>
        </linearGradient>
        <linearGradient id="rkRupeeFill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFE08C"/>
          <stop offset="55%" stop-color="#EBA938"/>
          <stop offset="100%" stop-color="#B87615"/>
        </linearGradient>
        <linearGradient id="rkDollarFill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#96F5DC"/>
          <stop offset="55%" stop-color="#40C2A2"/>
          <stop offset="100%" stop-color="#1D7A63"/>
        </linearGradient>

        <!-- Strong filled card gradients (r2 signature richness) -->
        <linearGradient id="rkCardGold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#5B3F14"/>
          <stop offset="55%" stop-color="#37260D"/>
          <stop offset="100%" stop-color="#221709"/>
        </linearGradient>
        <linearGradient id="rkCardTeal" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#134D41"/>
          <stop offset="55%" stop-color="#0D342C"/>
          <stop offset="100%" stop-color="#09211C"/>
        </linearGradient>
        <linearGradient id="rkCardCoral" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#522119"/>
          <stop offset="100%" stop-color="#28110E"/>
        </linearGradient>
        <linearGradient id="rkCardDark" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#29221B"/>
          <stop offset="100%" stop-color="#16120F"/>
        </linearGradient>
        <linearGradient id="rkGoldPlate" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFE394"/>
          <stop offset="50%" stop-color="#F2B84B"/>
          <stop offset="100%" stop-color="#D49024"/>
        </linearGradient>
        <linearGradient id="rkVaultDoor" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#484137"/>
          <stop offset="50%" stop-color="#2B2620"/>
          <stop offset="100%" stop-color="#181512"/>
        </linearGradient>
        <linearGradient id="rkPaper" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FBF5E9"/>
          <stop offset="100%" stop-color="#EFE3CC"/>
        </linearGradient>

        <!-- Radial accent glows -->
        <radialGradient id="rkGlowGold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#F2B84B" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#F2B84B" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="rkGlowTeal" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#4DD0B1" stop-opacity="0.30"/>
          <stop offset="100%" stop-color="#4DD0B1" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="rkGlowEmerald" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#3FD685" stop-opacity="0.42"/>
          <stop offset="100%" stop-color="#3FD685" stop-opacity="0"/>
        </radialGradient>

        <!-- Soft architectural drop shadows -->
        <filter id="rkShadow" x="-15%" y="-15%" width="130%" height="135%">
          <feDropShadow dx="0" dy="10" stdDeviation="11" flood-color="#000000" flood-opacity="0.54"/>
        </filter>
        <filter id="rkSmShadow" x="-12%" y="-12%" width="124%" height="128%">
          <feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#000000" flood-opacity="0.46"/>
        </filter>
      </defs>
    `;
  }

  root.RoomTokens = {
    PALETTE,
    TYPE,
    clamp,
    lerp,
    invLerp,
    easeOut,
    easeInOut,
    easeBack,
    step,
    seededRandom,
    defsSvg,
  };
})(window);
