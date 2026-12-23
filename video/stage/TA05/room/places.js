/**
 * OfficerOS Room Kit — Six Architectural Places with Day, Evening, and Night Light
 * Places: 'branch_counter' | 'managers_cabin' | 'treasury_room' | 'factory_yard' | 'port' | 'home_table'
 * Lighting: 'day' | 'evening' | 'night'
 * Calm, low-clutter backgrounds so foreground teaching visuals always win.
 * Any decorative lettering carries data-scenery="true". Pure function of time t.
 */
(function (root) {
  const { PALETTE } = root.RoomTokens;

  function theme(light) {
    if (light === 'day') {
      return {
        skyTop: '#6FAAD8',
        skyBot: '#DCEEF8',
        wall: '#2C2621',
        wallLit: '#3D342B',
        panel: '#231D18',
        wood: '#7A5132',
        woodDark: '#52341E',
        glow: 'rgba(255, 224, 150, 0.22)',
        sunColor: '#FFE599',
        isNight: false,
        isDay: true,
      };
    }
    if (light === 'evening') {
      return {
        skyTop: '#3E2C4F',
        skyBot: '#D6844E',
        wall: '#231C18',
        wallLit: '#332720',
        panel: '#1A1411',
        wood: '#5E3B23',
        woodDark: '#3E2516',
        glow: 'rgba(232, 160, 88, 0.20)',
        sunColor: '#F4A261',
        isNight: false,
        isDay: false,
      };
    }
    return {
      skyTop: '#0B1020',
      skyBot: '#1A243A',
      wall: '#14110E',
      wallLit: '#1F1A15',
      panel: '#0F0D0B',
      wood: '#3E2819',
      woodDark: '#26180F',
      glow: 'rgba(232, 176, 92, 0.16)',
      sunColor: '#F5E6C4',
      isNight: true,
      isDay: false,
    };
  }

  function skyWash(th, t, x, y, w, h) {
    const drift = (t * 6) % (w + 120);
    const id = `sky_${x}_${y}`;
    const orbY = th.isDay ? y + h * 0.26 : th.isNight ? y + h * 0.22 : y + h * 0.68;
    const stars = th.isNight
      ? `<circle cx="${x + 40}" cy="${y + 32}" r="1.6" fill="#F6F1E7" opacity="0.6"/>
         <circle cx="${x + 115}" cy="${y + 52}" r="1.4" fill="#F6F1E7" opacity="0.5"/>
         <circle cx="${x + w - 55}" cy="${y + 42}" r="1.8" fill="#F6F1E7" opacity="0.65"/>`
      : `<ellipse cx="${x + ((drift) % (w + 80)) - 40}" cy="${y + h * 0.34}" rx="56" ry="16" fill="#FFFFFF" opacity="${th.isDay ? 0.35 : 0.18}"/>`;
    return `
      <defs>
        <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${th.skyTop}"/>
          <stop offset="100%" stop-color="${th.skyBot}"/>
        </linearGradient>
      </defs>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>
      <circle cx="${x + w * 0.78}" cy="${orbY.toFixed(1)}" r="${th.isNight ? 18 : 26}" fill="${th.sunColor}" opacity="${th.isNight ? 0.85 : 0.75}"/>
      ${stars}
    `;
  }

  function svg(place, light = 'day', t = 0) {
    const th = theme(light);
    const breathe = 0.92 + 0.08 * Math.sin(t * 1.4);

    if (place === 'branch_counter') {
      return `
        <g>
          <rect width="1280" height="720" fill="${th.wall}"/>
          <rect x="0" y="0" width="1280" height="515" fill="${th.wallLit}" opacity="0.45"/>
          <!-- Large morning/day/night branch window -->
          ${skyWash(th, t, 52, 44, 340, 290)}
          <rect x="52" y="44" width="340" height="290" fill="none" stroke="${PALETTE.brassDark}" stroke-width="6"/>
          <line x1="222" y1="44" x2="222" y2="334" stroke="${PALETTE.brassDark}" stroke-width="4"/>
          <line x1="52" y1="189" x2="392" y2="189" stroke="${PALETTE.brassDark}" stroke-width="4"/>
          <!-- Right subtle glass teller partition -->
          <rect x="920" y="56" width="310" height="280" rx="8" fill="${th.panel}" stroke="${PALETTE.brassDark}" stroke-width="2.5" opacity="0.55"/>
          <text x="1075" y="96" text-anchor="middle" data-scenery="true"
            font-family="system-ui,sans-serif" font-size="18" font-weight="700" fill="${PALETTE.brass}" opacity="0.55">FOREX DESK</text>
          <!-- Warm teak bank counter -->
          <rect x="0" y="515" width="1280" height="24" fill="${th.wood}"/>
          <rect x="0" y="539" width="1280" height="181" fill="${th.woodDark}"/>
          <line x1="0" y1="515" x2="1280" y2="515" stroke="${PALETTE.brass}" stroke-width="2" opacity="0.5"/>
          <ellipse cx="640" cy="300" rx="540" ry="260" fill="${th.glow}" opacity="${breathe.toFixed(3)}"/>
        </g>
      `;
    }

    if (place === 'managers_cabin') {
      return `
        <g>
          <rect width="1280" height="720" fill="${th.wall}"/>
          <!-- Wide cabin window with Venetian blinds -->
          ${skyWash(th, t, 830, 56, 390, 310)}
          ${[0, 1, 2, 3, 4, 5].map(i => `<line x1="830" y1="${84 + i * 48}" x2="1220" y2="${84 + i * 48}" stroke="${th.wall}" stroke-width="3" opacity="0.45"/>`).join('')}
          <rect x="830" y="56" width="390" height="310" fill="none" stroke="${th.wood}" stroke-width="8"/>
          <!-- Left wooden bookshelf silhouette -->
          <rect x="46" y="68" width="230" height="420" rx="6" fill="${th.panel}" stroke="${th.wood}" stroke-width="4"/>
          ${[160, 260, 360].map(y => `<rect x="54" y="${y}" width="214" height="10" fill="${th.wood}"/>`).join('')}
          <!-- Cabin desk -->
          <rect x="0" y="530" width="1280" height="22" fill="${th.wood}"/>
          <rect x="0" y="552" width="1280" height="168" fill="${th.woodDark}"/>
          <ellipse cx="640" cy="290" rx="520" ry="250" fill="${th.glow}" opacity="${breathe.toFixed(3)}"/>
        </g>
      `;
    }

    if (place === 'treasury_room') {
      return `
        <g>
          <rect width="1280" height="720" fill="${th.wall}"/>
          <!-- Twin arched treasury windows -->
          ${skyWash(th, t, 90, 74, 240, 340)}
          ${skyWash(th, t, 950, 74, 240, 340)}
          <rect x="90" y="74" width="240" height="340" rx="120" fill="none" stroke="${PALETTE.brassDark}" stroke-width="7"/>
          <rect x="950" y="74" width="240" height="340" rx="120" fill="none" stroke="${PALETTE.brassDark}" stroke-width="7"/>
          <!-- Overhead brass pendant lamp -->
          <line x1="640" y1="0" x2="640" y2="52" stroke="${PALETTE.brass}" stroke-width="3"/>
          <path d="M585 74 Q640 44 695 74 Z" fill="${PALETTE.brassDark}" stroke="${PALETTE.brass}" stroke-width="2"/>
          <polygon points="590,74 690,74 920,560 360,560" fill="${th.glow}" opacity="${(0.65 * breathe).toFixed(3)}"/>
          <!-- Treasury wainscot & floor -->
          <rect x="0" y="540" width="1280" height="180" fill="${th.panel}"/>
          <line x1="0" y1="540" x2="1280" y2="540" stroke="${PALETTE.brassDark}" stroke-width="3"/>
        </g>
      `;
    }

    if (place === 'factory_yard') {
      return `
        <g>
          ${skyWash(th, t, 0, 0, 1280, 420)}
          <!-- Sawtooth factory silhouette -->
          <polygon points="0,420 0,250 160,180 160,250 320,180 320,250 480,180 480,420" fill="${th.panel}" opacity="0.88"/>
          <polygon points="820,420 820,230 1000,170 1000,230 1280,170 1280,420" fill="${th.panel}" opacity="0.88"/>
          <!-- Calm dark veil so foreground cards pop cleanly -->
          <rect x="0" y="0" width="1280" height="720" fill="#0F0D0B" opacity="${th.isDay ? 0.48 : 0.62}"/>
          <!-- Yard concrete apron -->
          <rect x="0" y="510" width="1280" height="210" fill="${th.wall}"/>
          <line x1="0" y1="510" x2="1280" y2="510" stroke="${PALETTE.brassDark}" stroke-width="3" opacity="0.6"/>
        </g>
      `;
    }

    if (place === 'port') {
      const wave = Math.sin(t * 2.0) * 6;
      return `
        <g>
          ${skyWash(th, t, 0, 0, 1280, 430)}
          <!-- Harbour cranes (left & right edges, leaving middle wide open) -->
          <g stroke="${th.panel}" stroke-width="7" fill="none" opacity="0.85">
            <line x1="120" y1="430" x2="140" y2="140"/>
            <line x1="140" y1="140" x2="290" y2="180"/>
            <line x1="1140" y1="430" x2="1120" y2="150"/>
            <line x1="1120" y1="150" x2="970" y2="190"/>
          </g>
          <!-- Calm veil for high readability -->
          <rect x="0" y="0" width="1280" height="720" fill="#0F0D0B" opacity="${th.isDay ? 0.45 : 0.56}"/>
          <!-- Harbour water + quay -->
          <rect x="0" y="445" width="1280" height="90" fill="#182C38"/>
          <line x1="${180 + wave}" y1="480" x2="${360 + wave}" y2="480" stroke="${th.sunColor}" stroke-width="2" opacity="0.4"/>
          <line x1="${880 - wave}" y1="495" x2="${1080 - wave}" y2="495" stroke="${th.sunColor}" stroke-width="2" opacity="0.35"/>
          <rect x="0" y="535" width="1280" height="185" fill="${th.wall}"/>
        </g>
      `;
    }

    // Default: 'home_table'
    const steam = Math.sin(t * 3.0) * 5;
    return `
      <g>
        <rect width="1280" height="720" fill="${th.wall}"/>
        ${skyWash(th, t, 64, 52, 260, 270)}
        <rect x="64" y="52" width="260" height="270" fill="none" stroke="${th.wood}" stroke-width="7"/>
        <line x1="194" y1="52" x2="194" y2="322" stroke="${th.wood}" stroke-width="4"/>
        <!-- Glowing green/brass banker's lamp on left edge -->
        <rect x="58" y="510" width="64" height="12" rx="4" fill="${PALETTE.brassDark}"/>
        <line x1="90" y1="510" x2="90" y2="420" stroke="${PALETTE.brass}" stroke-width="5"/>
        <path d="M56 420 Q90 392 124 420 Z" fill="#2B6B53" stroke="${PALETTE.brass}" stroke-width="2"/>
        <ellipse cx="140" cy="460" rx="180" ry="120" fill="${th.glow}" opacity="${breathe.toFixed(3)}"/>
        <!-- Study desk surface -->
        <rect x="0" y="522" width="1280" height="20" fill="${th.wood}"/>
        <rect x="0" y="542" width="1280" height="178" fill="${th.woodDark}"/>
        <!-- Steaming chai cup on right edge -->
        <g transform="translate(1176, 488)">
          <rect x="0" y="8" width="38" height="28" rx="6" fill="${PALETTE.paper}" stroke="${PALETTE.brassDark}" stroke-width="2"/>
          <path d="M38 14 Q48 14 48 22 Q48 30 38 30" fill="none" stroke="${PALETTE.paper}" stroke-width="4"/>
          <path d="M12 2 Q${12 + steam} -12 14 -24" fill="none" stroke="${PALETTE.ink}" stroke-width="2.2" opacity="0.45"/>
          <path d="M24 2 Q${24 - steam} -14 22 -26" fill="none" stroke="${PALETTE.ink}" stroke-width="2.2" opacity="0.40"/>
        </g>
      </g>
    `;
  }

  root.RoomPlaces = {
    PLACES: ['branch_counter', 'managers_cabin', 'treasury_room', 'factory_yard', 'port', 'home_table'],
    LIGHTS: ['day', 'evening', 'night'],
    svg,
  };
})(window);
