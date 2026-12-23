/**
 * OfficerOS Room Kit — Drawn Indian Character Family
 * Roles: 'officer' (woman, ~28), 'customer' (man, ~44), 'exporter' (woman, ~38), 'manager' (senior man, ~55)
 * Poses: 'talks' | 'points' | 'hands' | 'thinks' | 'worries' | 'glad'
 * Warm editorial vector style matching OfficerOS rooms. Pure function of time t.
 */
(function (root) {
  const { PALETTE } = root.RoomTokens;

  const PROFILES = {
    officer: {
      skin: '#C68B59',
      skinShade: '#A96F40',
      hair: '#1B1410',
      outfit: '#214E4B',     // deep sea-teal kurta/jacket
      accent: '#E8B05C',     // gold scarf / lanyard
      gender: 'f',
      age: 'young',
      glasses: false,
      bindi: true,
    },
    customer: {
      skin: '#B97A4B',
      skinShade: '#9B6036',
      hair: '#221B17',
      outfit: '#8E4B32',     // warm terracotta shirt
      accent: '#EFE4D0',     // collar
      gender: 'm',
      age: 'mid',
      glasses: true,
      bindi: false,
    },
    exporter: {
      skin: '#D1996B',
      skinShade: '#B47C50',
      hair: '#1A130F',
      outfit: '#7B2D38',     // maroon blazer / saree pallu
      accent: '#E8B05C',     // gold border
      gender: 'f',
      age: 'mid',
      glasses: false,
      bindi: true,
    },
    manager: {
      skin: '#A96E42',
      skinShade: '#8C5630',
      hair: '#5A5550',       // salt-and-pepper senior hair
      outfit: '#2C3545',     // navy suit
      accent: '#D4A24E',     // brass tie
      gender: 'm',
      age: 'senior',
      glasses: true,
      bindi: false,
    },
  };

  /**
   * Render a person SVG group centered horizontally at x, waist/base at y.
   * @param {string} role - 'officer' | 'customer' | 'exporter' | 'manager'
   * @param {Object} opts - { x, y, scale=1, flip=false, pose='talks', t=0, prop='' }
   */
  function svg(role, opts = {}) {
    const p = PROFILES[role] || PROFILES.officer;
    const { x = 150, y = 580, scale = 1, flip = false, pose = 'talks', t = 0 } = opts;

    const breath = Math.sin(t * 2.2) * 2.0;
    const talkOpen = pose === 'talks' ? (3.5 + 3.0 * Math.abs(Math.sin(t * 7.5))) : 0;
    const gesture = Math.sin(t * 3.4) * 5;
    const sx = flip ? -scale : scale;

    // Facial expression by pose
    let mouth = '';
    let browDy = 0;
    if (pose === 'talks') {
      mouth = `<ellipse cx="0" cy="-123" rx="6.5" ry="${talkOpen.toFixed(1)}" fill="#3E1E16"/>`;
    } else if (pose === 'glad') {
      mouth = `<path d="M-9 -125 Q0 -114 9 -125" fill="none" stroke="#3E1E16" stroke-width="3" stroke-linecap="round"/>`;
      browDy = -2;
    } else if (pose === 'worries') {
      mouth = `<path d="M-8 -119 Q0 -126 8 -119" fill="none" stroke="#3E1E16" stroke-width="2.8" stroke-linecap="round"/>`;
      browDy = 3;
    } else if (pose === 'thinks') {
      mouth = `<path d="M-6 -122 L6 -123" fill="none" stroke="#3E1E16" stroke-width="2.6" stroke-linecap="round"/>`;
      browDy = 1;
    } else {
      mouth = `<path d="M-7 -124 Q0 -119 7 -124" fill="none" stroke="#3E1E16" stroke-width="2.6" stroke-linecap="round"/>`;
    }

    // Arms & hand action by pose
    let rightArm = '';
    let leftArm = '';
    if (pose === 'points') {
      const py = -88 + gesture * 0.7;
      rightArm = `
        <path d="M24 -92 Q54 -94 82 ${py.toFixed(1)}" fill="none" stroke="${p.outfit}" stroke-width="18" stroke-linecap="round"/>
        <circle cx="88" cy="${py.toFixed(1)}" r="9" fill="${p.skin}"/>
        <path d="M94 ${py.toFixed(1)} L107 ${(py - 3).toFixed(1)}" stroke="${p.skin}" stroke-width="5" stroke-linecap="round"/>
      `;
      leftArm = `<path d="M-24 -92 Q-42 -58 -32 -28" fill="none" stroke="${p.outfit}" stroke-width="18" stroke-linecap="round"/>`;
    } else if (pose === 'hands') {
      const hy = -68 + gesture * 0.4;
      rightArm = `
        <path d="M24 -90 Q52 -74 74 ${hy.toFixed(1)}" fill="none" stroke="${p.outfit}" stroke-width="18" stroke-linecap="round"/>
        <rect x="70" y="${(hy - 18).toFixed(1)}" width="28" height="20" rx="3" fill="${PALETTE.paper}" stroke="${PALETTE.brassDark}" stroke-width="2" transform="rotate(-8 84 ${hy.toFixed(1)})"/>
        <circle cx="76" cy="${hy.toFixed(1)}" r="8" fill="${p.skin}"/>
      `;
      leftArm = `<path d="M-24 -90 Q-42 -60 -30 -32" fill="none" stroke="${p.outfit}" stroke-width="18" stroke-linecap="round"/>`;
    } else if (pose === 'thinks') {
      rightArm = `
        <path d="M24 -90 Q44 -102 18 -116" fill="none" stroke="${p.outfit}" stroke-width="17" stroke-linecap="round"/>
        <circle cx="14" cy="-118" r="8" fill="${p.skin}"/>
      `;
      leftArm = `<path d="M-24 -90 Q-38 -56 -12 -46" fill="none" stroke="${p.outfit}" stroke-width="17" stroke-linecap="round"/>`;
    } else if (pose === 'worries') {
      rightArm = `
        <path d="M24 -90 Q46 -112 24 -138" fill="none" stroke="${p.outfit}" stroke-width="17" stroke-linecap="round"/>
        <circle cx="22" cy="-142" r="8" fill="${p.skin}"/>
      `;
      leftArm = `<path d="M-24 -90 Q-42 -58 -24 -34" fill="none" stroke="${p.outfit}" stroke-width="17" stroke-linecap="round"/>`;
    } else if (pose === 'glad') {
      const gy = -114 + gesture * 0.6;
      rightArm = `
        <path d="M24 -90 Q54 -102 68 ${gy.toFixed(1)}" fill="none" stroke="${p.outfit}" stroke-width="17" stroke-linecap="round"/>
        <circle cx="72" cy="${gy.toFixed(1)}" r="8.5" fill="${p.skin}"/>
      `;
      leftArm = `
        <path d="M-24 -90 Q-48 -78 -56 -56" fill="none" stroke="${p.outfit}" stroke-width="17" stroke-linecap="round"/>
        <circle cx="-58" cy="-54" r="8" fill="${p.skin}"/>
      `;
    } else {
      // talks
      const ty = -66 + gesture * 0.8;
      rightArm = `
        <path d="M24 -90 Q48 -76 62 ${ty.toFixed(1)}" fill="none" stroke="${p.outfit}" stroke-width="17" stroke-linecap="round"/>
        <circle cx="65" cy="${ty.toFixed(1)}" r="8.5" fill="${p.skin}"/>
      `;
      leftArm = `<path d="M-24 -90 Q-42 -58 -32 -30" fill="none" stroke="${p.outfit}" stroke-width="17" stroke-linecap="round"/>`;
    }

    // Hair silhouette
    const hairBack = p.gender === 'f'
      ? `<circle cx="-22" cy="-136" r="14" fill="${p.hair}"/><path d="M-28 -150 Q0 -184 28 -150 L28 -124 Q0 -116 -28 -124 Z" fill="${p.hair}"/>`
      : `<path d="M-27 -146 Q0 -180 27 -146 L25 -134 Q0 -144 -25 -134 Z" fill="${p.hair}"/>`;

    const hairFront = p.gender === 'f'
      ? `<path d="M-26 -144 Q-6 -166 26 -146 Q12 -156 -26 -144 Z" fill="${p.hair}"/>`
      : `<path d="M-26 -146 Q0 -168 26 -146 Q10 -154 -26 -146 Z" fill="${p.hair}"/>`;

    const glassesSvg = p.glasses
      ? `<g stroke="#1E1712" stroke-width="2.2" fill="rgba(255,255,255,0.12)">
           <rect x="-18" y="-144" width="14" height="10" rx="3"/>
           <rect x="4" y="-144" width="14" height="10" rx="3"/>
           <line x1="-4" y1="-139" x2="4" y2="-139"/>
         </g>`
      : '';

    const bindiSvg = p.bindi
      ? `<circle cx="0" cy="-147" r="2.2" fill="#C93B3B"/>`
      : '';

    const outfitAccent = role === 'officer'
      ? `<path d="M-14 -102 L0 -66 L14 -102" fill="none" stroke="${p.accent}" stroke-width="4"/>
         <rect x="-7" y="-66" width="14" height="18" rx="3" fill="${PALETTE.paper}" stroke="${p.accent}" stroke-width="1.5"/>`
      : role === 'manager'
        ? `<polygon points="-10,-102 10,-102 0,-74" fill="${PALETTE.paper}"/><polygon points="-3,-98 3,-98 5,-64 0,-56 -5,-64" fill="${p.accent}"/>`
        : role === 'exporter'
          ? `<path d="M-28 -102 L22 -14" stroke="${p.accent}" stroke-width="10" opacity="0.85"/>`
          : `<path d="M-12 -102 L0 -88 L12 -102" fill="none" stroke="${p.accent}" stroke-width="3.5"/>`;

    return `
      <g transform="translate(${x},${(y + breath).toFixed(2)}) scale(${sx},${scale})" opacity="0.96">
        <!-- Torso -->
        <path d="M-38 0 L-34 -88 Q-32 -106 0 -106 Q32 -106 34 -88 L38 0 Z" fill="${p.outfit}" stroke="#14100D" stroke-width="2.5"/>
        ${outfitAccent}
        <!-- Arms -->
        ${leftArm}
        ${rightArm}
        <!-- Neck & Head -->
        <rect x="-9" y="-118" width="18" height="18" rx="6" fill="${p.skinShade}"/>
        ${hairBack}
        <ellipse cx="0" cy="-138" rx="24" ry="28" fill="${p.skin}" stroke="#14100D" stroke-width="2.2"/>
        ${hairFront}
        <!-- Eyes & Brows -->
        <line x1="-15" y1="${-146 + browDy}" x2="-6" y2="${-147 - browDy * 0.4}" stroke="#1B1410" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="6" y1="${-147 - browDy * 0.4}" x2="15" y2="${-146 + browDy}" stroke="#1B1410" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="-10" cy="-139" r="2.7" fill="#1B1410"/>
        <circle cx="10" cy="-139" r="2.7" fill="#1B1410"/>
        ${glassesSvg}
        ${bindiSvg}
        <!-- Mouth -->
        ${mouth}
      </g>
    `;
  }

  root.RoomPeople = { PROFILES, svg };
})(window);
