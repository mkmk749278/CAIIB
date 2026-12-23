/**
 * OfficerOS Room Kit — Drawn Indian Character Family (Big & Small, Acting Poses)
 * Roles: 'officer' (woman, ~28), 'customer' (man, ~44), 'exporter' (trader/man or woman, ~38), 'manager' (senior man, ~55)
 * Sizes: 'big' (~350px tall, half screen height when acting) | 'small' (~200px tall)
 * Poses: 'asks' | 'shakes' | 'runs' | 'blocked' | 'talks' | 'points' | 'hands' | 'thinks' | 'worries' | 'glad'
 * Detailed faces (nose, ears, iris catchlights, hair sheen), articulated hands with fingers,
 * clothing folds, and warm directional rim light. Pure function of time t.
 */
(function (root) {
  const { PALETTE } = root.RoomTokens;

  const PROFILES = {
    officer: {
      skin: '#CB905D',
      skinLight: '#DDA573',
      skinShade: '#A2673A',
      hair: '#1A130F',
      hairSheen: '#3B2C22',
      outfit: '#1E5450',      // deep sea-teal kurta/blazer
      outfitLight: '#2A706B',
      outfitShade: '#123633',
      accent: '#F2B84B',      // gold dupatta / lanyard
      accentLight: '#FFE08C',
      gender: 'f',
      glasses: false,
      bindi: true,
    },
    customer: {
      skin: '#BE7E4E',
      skinLight: '#D09362',
      skinShade: '#965D34',
      hair: '#221B17',
      hairSheen: '#45382F',
      outfit: '#8E4930',      // warm terracotta cotton shirt
      outfitLight: '#B05D3F',
      outfitShade: '#622F1E',
      accent: '#F2E7D3',      // crisp collar
      accentLight: '#FFFFFF',
      gender: 'm',
      glasses: true,
      bindi: false,
    },
    exporter: {
      skin: '#C78B59',
      skinLight: '#DA9F6D',
      skinShade: '#9F663A',
      hair: '#1D1612',
      hairSheen: '#3D3027',
      outfit: '#7E2E3A',      // maroon blazer / vest
      outfitLight: '#A23E4D',
      outfitShade: '#541C25',
      accent: '#F2B84B',      // gold trim
      accentLight: '#FFE08C',
      gender: 'm',
      glasses: false,
      bindi: false,
    },
    manager: {
      skin: '#AE7246',
      skinLight: '#C2865A',
      skinShade: '#87532E',
      hair: '#68625C',        // salt-and-pepper senior hair
      hairSheen: '#9E968E',
      outfit: '#293548',      // tailored navy suit
      outfitLight: '#3B4C66',
      outfitShade: '#19212E',
      accent: '#D9A74A',      // brass tie
      accentLight: '#F8D88A',
      gender: 'm',
      glasses: true,
      bindi: false,
    },
  };

  function handSvg(cx, cy, skin, shade, open = true, rot = 0) {
    if (open) {
      return `
        <g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${rot.toFixed(1)})">
          <ellipse cx="0" cy="0" rx="8.5" ry="7" fill="${skin}" stroke="${shade}" stroke-width="1.3"/>
          <path d="M5 -5 L13 -9 M6 -1 L15 -2 M5 3 L13 4 M2 6 L8 9" stroke="${skin}" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M-2 -6 L2 -13" stroke="${skin}" stroke-width="3.2" stroke-linecap="round"/>
        </g>
      `;
    }
    return `
      <g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${rot.toFixed(1)})">
        <ellipse cx="0" cy="0" rx="8" ry="6.5" fill="${skin}" stroke="${shade}" stroke-width="1.3"/>
        <path d="M5 -1 L16 -4" stroke="${skin}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M2 3 L7 5 M0 5 L5 7" stroke="${shade}" stroke-width="1.5" stroke-linecap="round"/>
      </g>
    `;
  }

  /**
   * Render a detailed Indian character centered horizontally at x, base at y.
   * Base model height is ~185px: size='big' uses scale 1.85 (~342px, half-screen height),
   * size='small' uses scale 1.08 (~200px). Explicit opts.scale overrides size.
   */
  function svg(role, opts = {}) {
    const p = PROFILES[role] || PROFILES.officer;
    const {
      x = 160, y = 605,
      size = 'big',
      scale = size === 'big' ? 1.82 : 1.08,
      flip = false,
      pose = 'talks',
      t = 0,
    } = opts;

    const breath = Math.sin(t * 2.2) * 1.6;
    const talkOpen = (pose === 'talks' || pose === 'asks') ? (2.8 + 2.8 * Math.abs(Math.sin(t * 7.2))) : 0;
    const gesture = Math.sin(t * 3.8) * 5;
    const headShakeX = pose === 'shakes' ? Math.sin(t * 15.0) * 6.5 : 0;
    const headTilt = pose === 'asks' ? 5 : pose === 'shakes' ? Math.sin(t * 15.0) * 6 : pose === 'blocked' ? -7 : 0;
    const bodyLean = pose === 'runs' ? 12 : pose === 'asks' ? 4 : pose === 'blocked' ? -9 : 0;
    const runBounce = pose === 'runs' ? Math.abs(Math.sin(t * 13.0)) * -7 : 0;
    const sx = flip ? -scale : scale;

    // Facial expression
    let mouth = '';
    let browDy = 0;
    if (pose === 'talks' || pose === 'asks') {
      mouth = `<ellipse cx="0" cy="-124" rx="6.2" ry="${talkOpen.toFixed(1)}" fill="#4A1E17"/>
               <path d="M-5 -126 Q0 -124 5 -126" fill="none" stroke="#F6F1E7" stroke-width="1.2" opacity="0.7"/>`;
      browDy = pose === 'asks' ? -3 : 0;
    } else if (pose === 'shakes') {
      mouth = `<path d="M-7 -123 Q0 -120 7 -124" fill="none" stroke="#3E1A14" stroke-width="2.6" stroke-linecap="round"/>`;
      browDy = -1;
    } else if (pose === 'glad') {
      mouth = `<path d="M-9 -126 Q0 -115 9 -126" fill="none" stroke="#3E1A14" stroke-width="3" stroke-linecap="round"/>`;
      browDy = -2.5;
    } else if (pose === 'worries' || pose === 'blocked') {
      mouth = pose === 'blocked'
        ? `<ellipse cx="0" cy="-123" rx="5.5" ry="6.2" fill="#3E1A14"/>`
        : `<path d="M-8 -120 Q0 -127 8 -120" fill="none" stroke="#3E1A14" stroke-width="2.6" stroke-linecap="round"/>`;
      browDy = 3.2;
    } else if (pose === 'runs') {
      mouth = `<path d="M-7 -124 Q0 -118 7 -124" fill="none" stroke="#3E1A14" stroke-width="2.6" stroke-linecap="round"/>`;
      browDy = -1.5;
    } else if (pose === 'thinks') {
      mouth = `<path d="M-6 -123 L6 -124" fill="none" stroke="#3E1A14" stroke-width="2.5" stroke-linecap="round"/>`;
      browDy = 1.2;
    } else {
      mouth = `<path d="M-7 -125 Q0 -119 7 -125" fill="none" stroke="#3E1A14" stroke-width="2.5" stroke-linecap="round"/>`;
    }

    // Arms & articulated hands by pose
    let rightArm = '';
    let leftArm = '';
    if (pose === 'asks') {
      const ay = -78 + gesture * 0.7;
      rightArm = `
        <path d="M24 -94 Q52 -88 74 ${ay.toFixed(1)}" fill="none" stroke="${p.outfit}" stroke-width="17" stroke-linecap="round"/>
        <path d="M24 -97 Q52 -92 72 ${(ay - 3).toFixed(1)}" fill="none" stroke="${p.outfitLight}" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
        ${handSvg(80, ay, p.skin, p.skinShade, true, -24)}
      `;
      leftArm = `
        <path d="M-24 -94 Q-42 -66 -32 -34" fill="none" stroke="${p.outfitShade}" stroke-width="17" stroke-linecap="round"/>
        ${handSvg(-30, -28, p.skin, p.skinShade, true, 40)}
      `;
    } else if (pose === 'shakes') {
      const waveX = 72 + Math.sin(t * 14.0) * 10;
      rightArm = `
        <path d="M24 -94 Q50 -96 ${waveX.toFixed(1)} -98" fill="none" stroke="${p.outfit}" stroke-width="17" stroke-linecap="round"/>
        <path d="M24 -97 Q50 -100 ${waveX.toFixed(1)} -102" fill="none" stroke="${p.outfitLight}" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
        ${handSvg(waveX + 5, -102, p.skin, p.skinShade, true, -65)}
      `;
      leftArm = `<path d="M-24 -94 Q-40 -62 -28 -30" fill="none" stroke="${p.outfitShade}" stroke-width="17" stroke-linecap="round"/>`;
    } else if (pose === 'runs') {
      const swing = Math.sin(t * 13.0) * 26;
      rightArm = `
        <path d="M22 -94 Q${(44 + swing * 0.4).toFixed(1)} -72 ${(58 + swing).toFixed(1)} ${(-92 - swing * 0.4).toFixed(1)}" fill="none" stroke="${p.outfit}" stroke-width="16" stroke-linecap="round"/>
        ${handSvg(62 + swing, -95 - swing * 0.4, p.skin, p.skinShade, false, -30)}
      `;
      leftArm = `
        <path d="M-22 -94 Q${(-44 - swing * 0.4).toFixed(1)} -70 ${(-54 - swing).toFixed(1)} ${(-78 + swing * 0.4).toFixed(1)}" fill="none" stroke="${p.outfitShade}" stroke-width="16" stroke-linecap="round"/>
      `;
    } else if (pose === 'blocked') {
      rightArm = `
        <path d="M24 -94 Q50 -108 62 -128" fill="none" stroke="${p.outfit}" stroke-width="16" stroke-linecap="round"/>
        ${handSvg(66, -134, p.skin, p.skinShade, true, -55)}
      `;
      leftArm = `
        <path d="M-24 -94 Q-46 -108 -52 -124" fill="none" stroke="${p.outfitShade}" stroke-width="16" stroke-linecap="round"/>
        ${handSvg(-56, -130, p.skin, p.skinShade, true, -125)}
      `;
    } else if (pose === 'points') {
      const py = -88 + gesture * 0.6;
      rightArm = `
        <path d="M24 -94 Q54 -96 82 ${py.toFixed(1)}" fill="none" stroke="${p.outfit}" stroke-width="17" stroke-linecap="round"/>
        <path d="M24 -97 Q54 -100 80 ${(py - 3).toFixed(1)}" fill="none" stroke="${p.outfitLight}" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
        ${handSvg(88, py, p.skin, p.skinShade, false, -6)}
      `;
      leftArm = `<path d="M-24 -94 Q-42 -60 -32 -28" fill="none" stroke="${p.outfitShade}" stroke-width="17" stroke-linecap="round"/>`;
    } else if (pose === 'hands') {
      const hy = -70 + gesture * 0.4;
      rightArm = `
        <path d="M24 -92 Q52 -76 74 ${hy.toFixed(1)}" fill="none" stroke="${p.outfit}" stroke-width="17" stroke-linecap="round"/>
        <rect x="68" y="${(hy - 20).toFixed(1)}" width="30" height="22" rx="3" fill="${PALETTE.paper}" stroke="${PALETTE.brassDark}" stroke-width="2" transform="rotate(-8 83 ${hy.toFixed(1)})"/>
        ${handSvg(76, hy, p.skin, p.skinShade, false, -10)}
      `;
      leftArm = `<path d="M-24 -92 Q-42 -60 -30 -32" fill="none" stroke="${p.outfitShade}" stroke-width="17" stroke-linecap="round"/>`;
    } else if (pose === 'thinks') {
      rightArm = `
        <path d="M24 -92 Q46 -104 20 -116" fill="none" stroke="${p.outfit}" stroke-width="16" stroke-linecap="round"/>
        ${handSvg(16, -118, p.skin, p.skinShade, false, -160)}
      `;
      leftArm = `<path d="M-24 -92 Q-38 -56 -12 -46" fill="none" stroke="${p.outfitShade}" stroke-width="16" stroke-linecap="round"/>`;
    } else if (pose === 'worries') {
      rightArm = `
        <path d="M24 -92 Q48 -112 28 -136" fill="none" stroke="${p.outfit}" stroke-width="16" stroke-linecap="round"/>
        ${handSvg(24, -140, p.skin, p.skinShade, true, -145)}
      `;
      leftArm = `<path d="M-24 -92 Q-42 -58 -24 -34" fill="none" stroke="${p.outfitShade}" stroke-width="16" stroke-linecap="round"/>`;
    } else if (pose === 'glad') {
      const gy = -114 + gesture * 0.5;
      rightArm = `
        <path d="M24 -92 Q54 -102 68 ${gy.toFixed(1)}" fill="none" stroke="${p.outfit}" stroke-width="16" stroke-linecap="round"/>
        ${handSvg(72, gy, p.skin, p.skinShade, true, -40)}
      `;
      leftArm = `
        <path d="M-24 -92 Q-48 -78 -54 -56" fill="none" stroke="${p.outfitShade}" stroke-width="16" stroke-linecap="round"/>
        ${handSvg(-58, -52, p.skin, p.skinShade, true, 140)}
      `;
    } else {
      const ty = -68 + gesture * 0.7;
      rightArm = `
        <path d="M24 -92 Q48 -78 64 ${ty.toFixed(1)}" fill="none" stroke="${p.outfit}" stroke-width="16" stroke-linecap="round"/>
        <path d="M24 -95 Q48 -82 62 ${(ty - 3).toFixed(1)}" fill="none" stroke="${p.outfitLight}" stroke-width="3.8" stroke-linecap="round" opacity="0.6"/>
        ${handSvg(68, ty, p.skin, p.skinShade, true, -18)}
      `;
      leftArm = `<path d="M-24 -92 Q-42 -58 -32 -30" fill="none" stroke="${p.outfitShade}" stroke-width="16" stroke-linecap="round"/>`;
    }

    // Hair with volume & subtle rim sheen
    const hairBack = p.gender === 'f'
      ? `<path d="M-29 -150 Q-31 -180 0 -181 Q31 -180 29 -150 L28 -118 Q18 -108 14 -112 L-14 -112 Q-18 -108 -28 -118 Z" fill="${p.hair}"/>
         <circle cx="0" cy="-184" r="11" fill="${p.hair}"/>
         <path d="M-7 -188 Q0 -194 7 -188" fill="none" stroke="${p.hairSheen}" stroke-width="2" stroke-linecap="round"/>`
      : `<path d="M-27 -134 L-28 -150 Q-29 -176 0 -177 Q29 -176 28 -150 L27 -134 Z" fill="${p.hair}"/>`;

    // The cap of hair lies over the top of the face, so nobody looks bald.
    const hairFront = p.gender === 'f'
      ? `<path d="M-27 -130 Q-32 -178 0 -179 Q32 -178 27 -130 Q25 -152 2 -165 Q-22 -154 -27 -130 Z" fill="${p.hair}"/>
         <path d="M2 -165 L1 -178" stroke="${p.hairSheen}" stroke-width="1.6"/>
         <path d="M-19 -164 Q-12 -173 -4 -174 M10 -173 Q18 -170 22 -160" fill="none" stroke="${p.hairSheen}" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>`
      : `<path d="M-27 -138 Q-32 -176 0 -177 Q32 -176 27 -138 L23 -140 Q24 -154 12 -158 Q-6 -153 -20 -158 Q-23 -150 -23 -140 Z" fill="${p.hair}"/>
         <path d="M-14 -169 Q2 -175 17 -166" fill="none" stroke="${p.hairSheen}" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>`;

    const glassesSvg = p.glasses
      ? `<g stroke="#241C16" stroke-width="2.1" fill="rgba(255,255,255,0.14)">
           <rect x="-18.5" y="-145" width="14.5" height="10.5" rx="3.2"/>
           <rect x="4" y="-145" width="14.5" height="10.5" rx="3.2"/>
           <line x1="-4" y1="-139.5" x2="4" y2="-139.5"/>
         </g>`
      : '';

    const bindiSvg = p.bindi
      ? `<circle cx="0" cy="-150" r="2.2" fill="#D43F3F"/>`
      : '';

    // Clothing folds & structured collar / dupatta / tie
    const outfitDetails = role === 'officer'
      ? `<path d="M-34 -90 Q-31 -106 -14 -107 Q-20 -60 -16 -2 L-35 -2 Q-37 -50 -34 -90 Z" fill="${p.accent}" opacity="0.92"/>
         <path d="M-26 -103 Q-29 -56 -26 -3 M-20 -105 Q-24 -56 -21 -3" fill="none" stroke="#B98228" stroke-width="1.5" opacity="0.7"/>
         <path d="M-12 -103 L0 -70 L12 -103" fill="none" stroke="${p.accentLight}" stroke-width="2.6"/>
         <rect x="-6.5" y="-70" width="13" height="16" rx="2.5" fill="${PALETTE.paper}" stroke="${p.accent}" stroke-width="1.5"/>`
      : role === 'manager'
        ? `<polygon points="-12,-104 12,-104 0,-70" fill="${PALETTE.paper}"/>
           <polygon points="-3.2,-98 3.2,-98 5.2,-62 0,-54 -5.2,-62" fill="${p.accent}"/>
           <path d="M-22 -96 L-10 -62 M22 -96 L10 -62" stroke="${p.outfitLight}" stroke-width="2.2" opacity="0.7"/>`
        : role === 'exporter'
          ? `<polygon points="-11,-104 11,-104 0,-76" fill="${PALETTE.paper}"/>
             <path d="M-20 -98 L-8 -58 M20 -98 L8 -58" stroke="${p.accent}" stroke-width="2.4" opacity="0.8"/>`
          : `<path d="M-12 -104 L0 -88 L12 -104" fill="none" stroke="${p.accent}" stroke-width="3.6" stroke-linecap="round"/>
             <line x1="0" y1="-88" x2="0" y2="-12" stroke="${p.outfitShade}" stroke-width="2" opacity="0.55"/>
             <circle cx="0" cy="-72" r="1.8" fill="${p.accent}"/>
             <circle cx="0" cy="-54" r="1.8" fill="${p.accent}"/>`;

    return `
      <g transform="translate(${x.toFixed(1)},${(y + breath + runBounce).toFixed(1)}) scale(${sx.toFixed(3)},${scale.toFixed(3)})" filter="url(#rkSmShadow)">
        <g transform="rotate(${bodyLean.toFixed(1)} 0 -50)">
          <!-- Torso with warm rim highlight & fabric folds -->
          <path d="M-38 0 L-34 -88 Q-32 -108 0 -108 Q32 -108 34 -88 L38 0 Z" fill="${p.outfit}" stroke="#120E0B" stroke-width="2.2"/>
          <!-- Lit side & shaded side for volume -->
          <path d="M0 -108 Q32 -108 34 -88 L38 0 L8 0 L4 -108 Z" fill="${p.outfitLight}" opacity="0.34"/>
          <path d="M-38 0 L-34 -88 Q-32 -108 -10 -108 L-16 0 Z" fill="${p.outfitShade}" opacity="0.45"/>
          <!-- Fabric fold creases -->
          <path d="M-18 -46 Q-8 -38 -20 -18 M16 -52 Q24 -36 14 -16" fill="none" stroke="${p.outfitShade}" stroke-width="1.8" opacity="0.55" stroke-linecap="round"/>
          <!-- Warm directional shoulder rim light -->
          <path d="M-26 -104 Q0 -110 28 -102" fill="none" stroke="${PALETTE.brassLight}" stroke-width="2" opacity="0.48" stroke-linecap="round"/>
          ${outfitDetails}

          <!-- Arms -->
          ${leftArm}
          ${rightArm}

          <!-- Neck -->
          <rect x="-9" y="-120" width="18" height="19" rx="6" fill="${p.skinShade}"/>

          <!-- Head group (supports head-shake & tilt!) -->
          <g transform="translate(${headShakeX.toFixed(1)},0) rotate(${headTilt.toFixed(1)} 0 -132)">
            ${hairBack}
            <!-- Ears -->
            <ellipse cx="-24" cy="-138" rx="4.2" ry="6.5" fill="${p.skinShade}"/>
            <ellipse cx="24" cy="-138" rx="4.2" ry="6.5" fill="${p.skin}"/>
            <!-- Face oval with jaw contour & warm highlight -->
            <ellipse cx="0" cy="-139" rx="23.5" ry="28" fill="${p.skin}" stroke="#1A120D" stroke-width="2"/>
            <path d="M-21 -144 A22 26 0 0 0 0 -112 A22 26 0 0 1 -16 -144 Z" fill="${p.skinShade}" opacity="0.36"/>
            <ellipse cx="8" cy="-135" rx="7" ry="11" fill="${p.skinLight}" opacity="0.28"/>
            ${hairFront}

            <!-- Eyebrows -->
            <path d="M-16 ${(-147 + browDy).toFixed(1)} Q-11 ${(-150 + browDy * 0.4).toFixed(1)} -5 ${(-147 + (browDy < 0 ? browDy : -browDy * 0.3)).toFixed(1)}" fill="none" stroke="#1B1410" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M5 ${(-147 + (browDy < 0 ? browDy : -browDy * 0.3)).toFixed(1)} Q11 ${(-150 + browDy * 0.4).toFixed(1)} 16 ${(-147 + browDy).toFixed(1)}" fill="none" stroke="#1B1410" stroke-width="2.5" stroke-linecap="round"/>

            <!-- Eyes with sclera, iris & white catchlight -->
            <ellipse cx="-10" cy="-139.5" rx="4.2" ry="3.2" fill="#FAF5EB"/>
            <circle cx="-9.5" cy="-139.5" r="2.3" fill="#1A130E"/>
            <circle cx="-8.6" cy="-140.4" r="0.9" fill="#FFFFFF"/>

            <ellipse cx="10" cy="-139.5" rx="4.2" ry="3.2" fill="#FAF5EB"/>
            <circle cx="10.5" cy="-139.5" r="2.3" fill="#1A130E"/>
            <circle cx="11.4" cy="-140.4" r="0.9" fill="#FFFFFF"/>

            <!-- Subtle nose bridge -->
            <path d="M0 -140 L2 -131 Q0 -129 -2 -131" fill="none" stroke="${p.skinShade}" stroke-width="1.8" stroke-linecap="round"/>
            ${glassesSvg}
            ${bindiSvg}
            ${mouth}
          </g>
        </g>
      </g>
    `;
  }

  root.RoomPeople = { PROFILES, svg };
})(window);
