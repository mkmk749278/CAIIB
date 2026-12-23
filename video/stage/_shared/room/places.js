/**
 * OfficerOS Room Kit — Six Architectural Places with Rich Light, Depth, Foreground & Background
 * Places: 'branch_counter' | 'managers_cabin' | 'treasury_room' | 'factory_yard' | 'port' | 'home_table'
 * Lighting: 'day' | 'evening' | 'night'
 * Pure SVG functions of time t. Uses shared gradients from RoomTokens.defsSvg().
 */
(function (root) {
  const { PALETTE } = root.RoomTokens;

  function theme(light) {
    if (light === 'day') {
      return {
        skyTop: '#5E9ED4',
        skyMid: '#9CCAE8',
        skyBot: '#F2E5C8',
        wallGrad: 'url(#rkWallDay)',
        woodGrad: 'url(#rkWoodDay)',
        woodEdge: '#9C6D46',
        panel: '#231C16',
        sunColor: '#FFF0B8',
        isNight: false,
        isDay: true,
        isEve: false,
      };
    }
    if (light === 'evening') {
      return {
        skyTop: '#241B38',
        skyMid: '#6E3B4E',
        skyBot: '#E28C4E',
        wallGrad: 'url(#rkWallEve)',
        woodGrad: 'url(#rkWoodDark)',
        woodEdge: '#6E4A2D',
        panel: '#181310',
        sunColor: '#F9B46B',
        isNight: false,
        isDay: false,
        isEve: true,
      };
    }
    return {
      skyTop: '#080C18',
      skyMid: '#121B2E',
      skyBot: '#1E2A40',
      wallGrad: 'url(#rkWallNight)',
      woodGrad: 'url(#rkWoodDark)',
      woodEdge: '#4D3725',
      panel: '#120F0C',
      sunColor: '#F5E6C4',
      isNight: true,
      isDay: false,
      isEve: false,
    };
  }

  function skyPane(th, t, x, y, w, h, idSuffix) {
    const id = `rkSky_${idSuffix}`;
    const drift = (t * 8) % (w + 140);
    const orbY = th.isDay ? y + h * 0.24 : th.isNight ? y + h * 0.22 : y + h * 0.72;
    const orbX = x + w * 0.76;
    const detail = th.isNight
      ? `<circle cx="${x + w * 0.20}" cy="${y + h * 0.25}" r="1.8" fill="#FAF5EB" opacity="0.7"/>
         <circle cx="${x + w * 0.44}" cy="${y + h * 0.16}" r="1.4" fill="#FAF5EB" opacity="0.55"/>
         <circle cx="${x + w * 0.62}" cy="${y + h * 0.34}" r="1.6" fill="#FAF5EB" opacity="0.6"/>
         <circle cx="${x + w * 0.32}" cy="${y + h * 0.74}" r="16" fill="#F2B84B" opacity="0.14"/>
         <circle cx="${x + w * 0.68}" cy="${y + h * 0.78}" r="22" fill="#4DD0B1" opacity="0.12"/>`
      : `<ellipse cx="${x + ((drift) % (w + 90)) - 45}" cy="${y + h * 0.32}" rx="64" ry="18" fill="#FFFDF6" opacity="${th.isDay ? 0.36 : 0.18}"/>
         <ellipse cx="${x + ((drift + w * 0.55) % (w + 90)) - 45}" cy="${y + h * 0.48}" rx="48" ry="13" fill="#FFFDF6" opacity="${th.isDay ? 0.24 : 0.12}"/>`;

    return `
      <defs>
        <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${th.skyTop}"/>
          <stop offset="56%" stop-color="${th.skyMid}"/>
          <stop offset="100%" stop-color="${th.skyBot}"/>
        </linearGradient>
      </defs>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>
      <circle cx="${orbX.toFixed(1)}" cy="${orbY.toFixed(1)}" r="${th.isNight ? 18 : 34}" fill="${th.sunColor}" opacity="${th.isNight ? 0.85 : 0.35}"/>
      <circle cx="${orbX.toFixed(1)}" cy="${orbY.toFixed(1)}" r="${th.isNight ? 14 : 20}" fill="${th.sunColor}" opacity="${th.isNight ? 0.92 : 0.78}"/>
      ${detail}
      <!-- Subtle glass sheen diagonal -->
      <polygon points="${x},${y} ${x + w * 0.38},${y} ${x},${y + h * 0.55}" fill="#FFFFFF" opacity="0.06"/>
    `;
  }

  function svg(place, light = 'day', t = 0) {
    const th = theme(light);
    const breathe = 0.88 + 0.12 * Math.sin(t * 1.6);

    if (place === 'branch_counter') {
      return `
        <g>
          <rect width="1280" height="720" fill="${th.wallGrad}"/>
          <!-- Warm wood-paneled interior wall -->
          <g stroke="#4E3D2E" stroke-width="1.5" opacity="0.28">
            <line x1="460" y1="0" x2="460" y2="565"/>
            <line x1="640" y1="0" x2="640" y2="565"/>
            <line x1="820" y1="0" x2="820" y2="565"/>
          </g>
          <!-- Large sunlit branch window (left) with depth frame & mullion shadows -->
          <g filter="url(#rkSmShadow)">
            ${skyPane(th, t, 44, 34, 348, 310, 'bc')}
            <rect x="44" y="34" width="348" height="310" rx="6" fill="none" stroke="url(#rkBrassBeam)" stroke-width="6"/>
            <line x1="218" y1="34" x2="218" y2="344" stroke="${PALETTE.brassDark}" stroke-width="4"/>
            <line x1="44" y1="189" x2="392" y2="189" stroke="${PALETTE.brassDark}" stroke-width="4"/>
          </g>
          <!-- Volumetric morning sunbeam shaft streaming across room -->
          <polygon points="44,34 392,34 860,575 180,575" fill="url(#rkSunBeam)" opacity="${(0.85 * breathe).toFixed(3)}"/>

          <!-- Right frosted brass-trimmed teller glass -->
          <rect x="896" y="42" width="340" height="300" rx="10" fill="#171E21" opacity="0.58" stroke="url(#rkBrassBeam)" stroke-width="3.5"/>
          <line x1="896" y1="108" x2="1236" y2="108" stroke="${PALETTE.brass}" stroke-width="2" opacity="0.5"/>
          <line x1="940" y1="84" x2="1192" y2="84" stroke="${PALETTE.brassLight}" stroke-width="2" opacity="0.28"/>

          <!-- Warm banker's lamp on right edge -->
          <g opacity="${breathe.toFixed(3)}">
            <polygon points="1208,390 1110,585 1275,585 1244,390" fill="url(#rkLampCone)"/>
          </g>
          <g>
            <rect x="1216" y="394" width="8" height="44" rx="3" fill="url(#rkBrassVert)"/>
            <path d="M1190 398 Q1220 370 1250 398 Z" fill="#1E6A52" stroke="${PALETTE.brassLight}" stroke-width="2"/>
            <rect x="1198" y="436" width="44" height="9" rx="4" fill="url(#rkBrassBeam)"/>
          </g>

          <!-- Foreground polished mahogany bank counter -->
          <rect x="0" y="566" width="1280" height="154" fill="${th.woodGrad}"/>
          <rect x="0" y="562" width="1280" height="6" fill="${th.woodEdge}"/>
          <line x1="0" y1="569" x2="1280" y2="569" stroke="${PALETTE.brassLight}" stroke-width="1.5" opacity="0.48"/>
        </g>
      `;
    }

    if (place === 'managers_cabin') {
      return `
        <g>
          <rect width="1280" height="720" fill="${th.wallGrad}"/>
          <!-- Left rich walnut bookshelf -->
          <g filter="url(#rkSmShadow)">
            <rect x="42" y="54" width="236" height="475" rx="8" fill="#1C1510" stroke="${th.woodEdge}" stroke-width="4"/>
            ${[152, 258, 364, 464].map((y, idx) => `
              <rect x="50" y="${y}" width="220" height="10" fill="${th.woodEdge}"/>
              <rect x="64" y="${y - 46}" width="18" height="46" rx="2" fill="${idx % 2 ? '#5A3222' : '#1E463C'}" opacity="0.85"/>
              <rect x="86" y="${y - 54}" width="22" height="54" rx="2" fill="#6D4F1E" opacity="0.82"/>
              <rect x="112" y="${y - 42}" width="16" height="42" rx="2" fill="#3B2E24" opacity="0.85"/>
              <rect x="148" y="${y - 50}" width="20" height="50" rx="2" fill="#2A4454" opacity="0.78"/>
            `).join('')}
          </g>
          <!-- Right sunlit cabin window with slatted blinds -->
          <g filter="url(#rkSmShadow)">
            ${skyPane(th, t, 886, 52, 350, 326, 'mc')}
            ${[0, 1, 2, 3, 4, 5].map(i => `<line x1="886" y1="${84 + i * 50}" x2="1236" y2="${84 + i * 50}" stroke="#1E1712" stroke-width="3.5" opacity="0.42"/>`).join('')}
            <rect x="886" y="52" width="350" height="326" rx="6" fill="#0F0D0B" opacity="0.28" stroke="url(#rkBrassBeam)" stroke-width="6"/>
          </g>
          <!-- Overhead brass pendant & volumetric warm spotlight onto the balance -->
          <line x1="640" y1="0" x2="640" y2="24" stroke="${PALETTE.brassDark}" stroke-width="3"/>
          <path d="M592 26 Q640 8 688 26 L674 36 L606 36 Z" fill="url(#rkBrassBeam)"/>
          <polygon points="606,36 280,562 1000,562 674,36" fill="url(#rkLampCone)" opacity="${breathe.toFixed(3)}"/>
          <!-- Foreground executive desk -->
          <rect x="0" y="556" width="1280" height="164" fill="${th.woodGrad}"/>
          <rect x="0" y="552" width="1280" height="6" fill="${th.woodEdge}"/>
          <line x1="0" y1="559" x2="1280" y2="559" stroke="${PALETTE.brassLight}" stroke-width="1.5" opacity="0.42"/>
        </g>
      `;
    }

    if (place === 'treasury_room') {
      return `
        <g>
          <rect width="1280" height="720" fill="${th.wallGrad}"/>
          <!-- Twin arched treasury windows (Mumbai amber left, New York teal right) -->
          <g>
            <path d="M76 530 L76 190 A115 115 0 0 1 306 190 L306 530 Z" fill="#13151A" stroke="url(#rkBrassBeam)" stroke-width="5"/>
            <circle cx="145" cy="300" r="26" fill="#F2B84B" opacity="${th.isNight ? 0.14 : 0.22}"/>
            <circle cx="222" cy="248" r="18" fill="#F2B84B" opacity="${th.isNight ? 0.16 : 0.24}"/>
            <circle cx="255" cy="370" r="22" fill="#F2B84B" opacity="0.11"/>
            <line x1="191" y1="75" x2="191" y2="530" stroke="#2D251C" stroke-width="3.5"/>
            <line x1="76" y1="290" x2="306" y2="290" stroke="#2D251C" stroke-width="3.5"/>
          </g>
          <g>
            <path d="M974 530 L974 190 A115 115 0 0 1 1204 190 L1204 530 Z" fill="#0F181D" stroke="url(#rkBrassBeam)" stroke-width="5"/>
            <circle cx="1044" cy="272" r="22" fill="#4DD0B1" opacity="${th.isNight ? 0.14 : 0.20}"/>
            <circle cx="1122" cy="336" r="28" fill="#4DD0B1" opacity="0.11"/>
            <circle cx="1148" cy="224" r="16" fill="#F2B84B" opacity="0.12"/>
            <line x1="1089" y1="75" x2="1089" y2="530" stroke="#2D251C" stroke-width="3.5"/>
            <line x1="974" y1="290" x2="1204" y2="290" stroke="#2D251C" stroke-width="3.5"/>
          </g>
          <!-- Overhead brass pendant & warm volumetric cone -->
          <line x1="640" y1="0" x2="640" y2="22" stroke="${PALETTE.brassDark}" stroke-width="3"/>
          <path d="M590 24 Q640 8 690 24 L676 34 L604 34 Z" fill="url(#rkBrassBeam)"/>
          <polygon points="604,34 260,564 1020,564 676,34" fill="url(#rkLampCone)" opacity="${breathe.toFixed(3)}"/>
          <!-- Polished walnut treasury desk -->
          <rect x="0" y="556" width="1280" height="164" fill="url(#rkWoodDark)"/>
          <rect x="0" y="552" width="1280" height="6" fill="${th.woodEdge}"/>
          <line x1="0" y1="559" x2="1280" y2="559" stroke="${PALETTE.brassLight}" stroke-width="1.4" opacity="0.40"/>
        </g>
      `;
    }

    if (place === 'factory_yard') {
      return `
        <g>
          ${skyPane(th, t, 0, 0, 1280, 445, 'fy')}
          <!-- Background distant industrial skyline & sawtooth roofs -->
          <polygon points="0,445 0,260 150,192 150,260 300,192 300,260 450,192 450,445" fill="#1D1916" opacity="0.88"/>
          <polygon points="830,445 830,240 1000,178 1000,240 1280,178 1280,445" fill="#1D1916" opacity="0.88"/>
          <!-- Warm golden-hour atmospheric veil so center cards shine -->
          <rect x="0" y="0" width="1280" height="720" fill="#120E0B" opacity="${th.isDay ? 0.50 : 0.62}"/>
          <polygon points="180,0 1100,0 980,530 300,530" fill="url(#rkLampCone)" opacity="0.55"/>
          <!-- Foreground concrete yard apron with brass safety curb -->
          <rect x="0" y="520" width="1280" height="200" fill="url(#rkWoodDark)"/>
          <rect x="0" y="516" width="1280" height="6" fill="url(#rkBrassBeam)" opacity="0.65"/>
        </g>
      `;
    }

    if (place === 'port') {
      const wave = Math.sin(t * 2.1) * 8;
      return `
        <g>
          ${skyPane(th, t, 0, 0, 1280, 440, 'pt')}
          <!-- Left & right silhouetted port gantry cranes (framing center) -->
          <g stroke="#171311" stroke-width="7" fill="none" opacity="0.90">
            <line x1="92" y1="440" x2="118" y2="128"/>
            <line x1="118" y1="128" x2="292" y2="174"/>
            <line x1="118" y1="220" x2="205" y2="152" stroke-width="4"/>
            <line x1="1188" y1="440" x2="1162" y2="138"/>
            <line x1="1162" y1="138" x2="988" y2="182"/>
            <line x1="1162" y1="225" x2="1075" y2="160" stroke-width="4"/>
          </g>
          <!-- Deep atmospheric veil so gold/teal cards and vault door pop -->
          <rect x="0" y="0" width="1280" height="720" fill="#100D0B" opacity="0.56"/>
          <!-- Shimmering evening harbour water -->
          <rect x="0" y="446" width="1280" height="96" fill="#132632"/>
          <line x1="${160 + wave}" y1="476" x2="${370 + wave}" y2="476" stroke="${th.sunColor}" stroke-width="2.5" opacity="0.45"/>
          <line x1="${520 - wave * 0.7}" y1="494" x2="${740 - wave * 0.7}" y2="494" stroke="${th.sunColor}" stroke-width="2" opacity="0.32"/>
          <line x1="${880 - wave}" y1="484" x2="${1100 - wave}" y2="484" stroke="${th.sunColor}" stroke-width="2.5" opacity="0.40"/>
          <!-- Foreground stone quay -->
          <rect x="0" y="542" width="1280" height="178" fill="url(#rkWoodDark)"/>
          <rect x="0" y="538" width="1280" height="5" fill="${th.woodEdge}"/>
          <line x1="0" y1="544" x2="1280" y2="544" stroke="${PALETTE.brass}" stroke-width="1.2" opacity="0.35"/>
        </g>
      `;
    }

    // Default: 'home_table'
    const steam = Math.sin(t * 2.8) * 5;
    return `
      <g>
        <rect width="1280" height="720" fill="${th.wallGrad}"/>
        <!-- Warm study window on far left -->
        <g filter="url(#rkSmShadow)">
          ${skyPane(th, t, 36, 38, 224, 240, 'ht')}
          <rect x="36" y="38" width="224" height="240" rx="6" fill="none" stroke="url(#rkBrassBeam)" stroke-width="5"/>
          <line x1="148" y1="38" x2="148" y2="278" stroke="${PALETTE.brassDark}" stroke-width="3"/>
        </g>
        <!-- Overhead warm study lamp glow -->
        <polygon points="480,0 800,0 1120,565 140,565" fill="url(#rkLampCone)" opacity="${(0.85 * breathe).toFixed(3)}"/>
        <!-- Foreground study table -->
        <rect x="0" y="556" width="1280" height="164" fill="url(#rkWoodDark)"/>
        <rect x="0" y="552" width="1280" height="6" fill="${th.woodEdge}"/>
        <line x1="0" y1="559" x2="1280" y2="559" stroke="${PALETTE.brassLight}" stroke-width="1.3" opacity="0.38"/>
        <!-- Steaming chai cup on far right desk corner -->
        <g transform="translate(1216, 514)" opacity="0.88">
          <rect x="0" y="8" width="36" height="28" rx="6" fill="${PALETTE.paper}" stroke="${PALETTE.brassDark}" stroke-width="2"/>
          <path d="M36 14 Q46 14 46 22 Q46 30 36 30" fill="none" stroke="${PALETTE.paper}" stroke-width="4"/>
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
