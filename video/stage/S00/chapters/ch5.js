// Chapter 5 (440.77–497.67s): N027–N030 · One Habit Story + OfficerOS End-Screen-Safe Close (last 20s y:120-350 x:320-960)
window.S00.renderers[5] = function(t, stage) {
  const { tw, clamp, camScale, draw, strikeSVG, underlineSVG, setNote, setDock } = window.S00;

  if (t < 452.19) {
    // 440.77–452.19s BOARD: Smooth tonight (struck) -> Remembered in exam
    const p1 = tw(t, 441.64, 0.6);
    const pSm = tw(t, 447.49, 0.6);
    const pRem = tw(t, 450.09, 0.65);
    const sc = camScale(t, 440.77, 452.19, 1.03);

    setNote('One simple habit', p1, '#E8B05C');
    if (t < 447.24) {
      const pLine = tw(t, 443.04, 2.2);
      stage.innerHTML = `
        <div class="scene-col" style="gap:24px;transform:scale(${sc});">
          <div class="hero c-amber" style="opacity:${p1.toFixed(3)};">First-attempt pass</div>
          <div style="opacity:${pLine.toFixed(3)};">${underlineSVG(pLine, '#E8B05C', 480)}</div>
        </div>
      `;
    } else {
      stage.innerHTML = `
        <div class="scene-col" style="gap:28px;transform:scale(${sc});">
          <div class="strike-wrap" style="opacity:${pSm.toFixed(3)};">
            <span class="keyline c-slate">Smooth tonight</span>
            ${strikeSVG(pRem)}
          </div>
          <div class="hero c-sage" style="opacity:${pRem.toFixed(3)};">Remembered in exam</div>
          <div style="opacity:${pRem.toFixed(3)};">${underlineSVG(pRem, '#62C79B', 500)}</div>
        </div>
      `;
    }
  } else if (t < 475.15) {
    // 452.19–475.15s STORY: Evening Study Desk (Notebook + 12-Digit Calculator + Active Pause Ring)
    const pDesk  = tw(t, 453.04, 0.65);
    const pPause = tw(t, 457.14, 0.65);
    const pPast  = tw(t, 466.64, 0.65);
    const pHome  = tw(t, 471.04, 0.65);
    const sc = camScale(t, 452.19, 475.15, 1.03);
    const ringProg = clamp((t - 457.14) / 8.5, 0, 1);

    let dockText = 'PAUSE & PUNCH';
    if (t >= 471.04) dockText = 'TAKE-HOME SUM';
    else if (t >= 466.64) dockText = 'PAST-EXAM ROUND';

    setNote('Active recall', pPause, '#62C79B');
    setDock([{ text: dockText, tone: 'amber', op: pPause }]);

    stage.innerHTML = `
      <div class="scene-wrap" style="transform:scale(${sc});">
        <svg width="1060" height="360" viewBox="0 0 1060 360" style="display:block;">
          <!-- Left: Open Notebook (highlights sage on past-exam round at 466.64s) -->
          <g opacity="${pDesk.toFixed(3)}">
            <rect x="30" y="64" width="310" height="226" rx="16" fill="#F5F0E6" stroke="${pPast > 0.5 ? '#62C79B' : '#E8B05C'}" stroke-width="${pPast > 0.5 ? '6' : '4'}"/>
            <line x1="185" y1="64" x2="185" y2="290" stroke="#8D99A6" stroke-width="3"/>
            <line x1="56" y1="114" x2="162" y2="114" stroke="#2F3E4D" stroke-width="4" stroke-linecap="round"/>
            <line x1="56" y1="150" x2="152" y2="150" stroke="#62C79B" stroke-width="4" stroke-linecap="round"/>
            <line x1="210" y1="114" x2="314" y2="114" stroke="#2F3E4D" stroke-width="4" stroke-linecap="round"/>
            <line x1="210" y1="150" x2="298" y2="150" stroke="#E8B05C" stroke-width="4" stroke-linecap="round"/>
            <text x="185" y="236" text-anchor="middle" font-family="DMSans" font-size="34" font-weight="800" fill="#1C252E" opacity="${pPast.toFixed(3)}">EXAM ✓</text>
            <text x="185" y="338" text-anchor="middle" font-family="DMSans" font-size="37" font-weight="700" fill="#F5F0E6">NOTEBOOK</text>
          </g>

          <!-- Center: Pause Ring -->
          <g transform="translate(530, 174)" opacity="${pPause.toFixed(3)}">
            <circle cx="0" cy="0" r="88" fill="#18212A" stroke="#2F3E4D" stroke-width="10"/>
            <circle cx="0" cy="0" r="88" fill="none" stroke="#62C79B" stroke-width="10" stroke-linecap="round"
              pathLength="1" stroke-dasharray="1" stroke-dashoffset="${draw(ringProg)}" transform="rotate(-90)"/>
            <rect x="-24" y="-32" width="16" height="64" rx="4" fill="#E8B05C"/>
            <rect x="8" y="-32" width="16" height="64" rx="4" fill="#E8B05C"/>
          </g>

          <!-- Right: Basic 12-Digit Calculator (shows SUM ✓ on LCD at 471.04s) -->
          <g opacity="${pDesk.toFixed(3)}">
            <rect x="740" y="42" width="260" height="248" rx="20" fill="#18212A" stroke="${pHome > 0.5 ? '#E8B05C' : '#62C79B'}" stroke-width="4"/>
            <rect x="764" y="66" width="212" height="54" rx="8" fill="#101820" stroke="#E8B05C" stroke-width="2.5"/>
            <text x="960" y="105" text-anchor="end" font-family="DMSans" font-size="32" font-weight="800" fill="#62C79B" opacity="${pHome.toFixed(3)}">SUM ✓</text>
            <rect x="764" y="138" width="58" height="40" rx="8" fill="#23303D"/>
            <rect x="841" y="138" width="58" height="40" rx="8" fill="#23303D"/>
            <rect x="918" y="138" width="58" height="40" rx="8" fill="#E8B05C"/>
            <rect x="764" y="196" width="58" height="40" rx="8" fill="#23303D"/>
            <rect x="841" y="196" width="58" height="40" rx="8" fill="#23303D"/>
            <rect x="918" y="196" width="58" height="40" rx="8" fill="#62C79B"/>
            <text x="870" y="338" text-anchor="middle" font-family="DMSans" font-size="37" font-weight="700" fill="#62C79B">CALCULATOR</text>
          </g>
        </svg>
      </div>
    `;
  } else if (t < 490.20) {
    // 475.15–490.20s BRAND MOMENT #2 + END-SCREEN SAFE (y 120–350, x 320–960, lower right clear!)
    const pEmblem = tw(t, 475.37, 0.55);
    const pSub    = tw(t, 477.69, 0.50);
    const pBrand  = tw(t, 478.25, 0.45);
    const pBook   = tw(t, 480.33, 0.50);
    const pShr    = tw(t, 482.13, 0.50);
    const sc = camScale(t, 475.15, 490.20, 1.022);

    const active = t >= 482.13 ? 3 : t >= 480.33 ? 2 : 1;
    const item = (lbl, p, idx) => {
      const dim = active > idx ? 0.55 : 1;
      const col = active === idx ? 'c-amber' : 'c-ivory';
      return `<div class="${col}" style="font-family:var(--sans);font-size:33px;font-weight:700;line-height:1.12;opacity:${(p * dim).toFixed(3)};">${lbl}</div>`;
    };

    stage.innerHTML = `
      <div class="endscreen-safe" style="padding:12px 24px;gap:6px;transform:scale(${sc});">
        <div style="display:flex;align-items:center;justify-content:center;gap:12px;opacity:${pEmblem.toFixed(3)};">
          <img src="./assets/officeros_mark.png" width="44" height="44" alt="OfficerOS"
            style="width:44px;height:44px;object-fit:contain;display:block;flex-shrink:0;"/>
          <span style="font-family:var(--sans);font-size:36px;font-weight:800;line-height:1.05;color:#F5F0E6;opacity:${pBrand.toFixed(3)};">OfficerOS</span>
        </div>
        <div style="width:${(220 * pBrand).toFixed(1)}px;height:3px;background:#E8B05C;border-radius:2px;margin-bottom:2px;opacity:${pBrand.toFixed(3)};"></div>
        ${item('1. Subscribe', pSub, 1)}
        ${item('2. Bookmark', pBook, 2)}
        ${item('3. Share', pShr, 3)}
      </div>
    `;
  } else {
    // 490.20–497.67s END-SCREEN SAFE CLOSING CARD (y 120–350, x 320–960, lower right clear!)
    const p1 = tw(t, 490.85, 0.60);
    const p2 = tw(t, 495.95, 0.65);
    const sc = camScale(t, 490.20, 497.67, 1.022);

    stage.innerHTML = `
      <div class="endscreen-safe" style="padding:12px 24px;gap:8px;transform:scale(${sc});border-color:#62C79B;">
        <div style="display:flex;align-items:center;justify-content:center;gap:10px;opacity:0.95;">
          <img src="./assets/officeros_mark.png" width="40" height="40" alt="OfficerOS"
            style="width:40px;height:40px;object-fit:contain;display:block;flex-shrink:0;"/>
          <span style="font-family:var(--sans);font-size:32px;font-weight:800;line-height:1.05;color:#F5F0E6;">OfficerOS</span>
        </div>
        <div class="hand-56 c-amber" style="opacity:${p1.toFixed(3)};">See you in</div>
        <div style="font-family:var(--sans);font-size:40px;font-weight:700;line-height:1.12;color:#62C79B;text-align:center;opacity:${p2.toFixed(3)};">the first class of Module A</div>
      </div>
    `;
  }
};
