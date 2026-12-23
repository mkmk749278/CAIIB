/**
 * OfficerOS Room Kit — Design Tokens, Easing & Deterministic Seeded RNG
 * Plain JS, pure functions of time t, zero CSS animation.
 */
(function (root) {
  const PALETTE = {
    // Brand core (warm midnight)
    bg: '#0F0D0B',
    panel: '#1C1713',
    panelSoft: '#251F19',
    ink: '#F6F1E7',
    inkMuted: '#D6CBB8',
    inkDark: '#1E1712',

    // Semantic accents (never swap roles)
    gold: '#E8B05C',       // Rupee / primary / main side
    goldBright: '#F6C979',
    goldDark: '#8C6226',
    teal: '#62C79B',       // Dollar / compared side
    tealBright: '#88E0B9',
    tealDark: '#266E51',
    coral: '#E67A68',      // Myth / trap / warning ONLY
    coralDark: '#8B3426',

    // Hardware & paper
    brass: '#D4A24E',
    brassLight: '#F3D28B',
    brassDark: '#7C581E',
    paper: '#F7EFE0',
    paperRule: '#D8C8AE',
    paperShadow: 'rgba(15, 13, 11, 0.35)',

    // Daylight / Evening / Night room skies & walls
    daySkyTop: '#8FC4E8',
    daySkyBot: '#E8F3FA',
    dayWall: '#EFE4D0',
    dayWallShade: '#DFCFB3',
    dayWood: '#8B5E3C',

    eveSkyTop: '#4A3656',
    eveSkyBot: '#E0925A',
    eveWall: '#3A2E26',
    eveWallShade: '#2A201A',
    eveWood: '#5E3D26',

    nightSkyTop: '#0B1020',
    nightSkyBot: '#1B253C',
    nightWall: '#1C1713',
    nightWallShade: '#130F0C',
    nightWood: '#462D1D',
  };

  // Phone-readable type scale (nothing the student must read under 32 px; calc keys 22 px)
  const TYPE = {
    font: "'DM Sans', 'Inter', system-ui, -apple-system, sans-serif",
    mono: "'JetBrains Mono', 'DM Mono', ui-monospace, monospace",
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
    const c1 = 1.70158;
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
  };
})(window);
