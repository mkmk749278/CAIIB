  function renderCalcSum(t, sc) {
    let svg = renderHeading(t, sc);
    const hasCalc = Boolean(sc.calc && t >= sc.calc.t);
    const leftX = hasCalc ? 90 : 140;
    const leftW = hasCalc ? 670 : 1000;

    let yCur = 122;
    if (sc.given && sc.hold && t < sc.hold.end) {
      const keptGiven = (sc.steps || []).some((x) => t >= x.t) ? keptFigures(sc.given, t).slice(-1) : keptFigures(sc.given, t);
      for (const x of keptGiven) {
        svg += `<g data-skip-word-count="1"><rect x="${leftX}" y="${yCur}" width="${leftW}" height="64" rx="14" fill="${P.panelSoft}" stroke="${P.neutralBorder}" stroke-width="2"/><text x="${leftX + leftW / 2}" y="${yCur + 43}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.muted}">${esc(x)}</text></g>`;
        yCur += 74;
      }
    }
    if (sc.given && t >= sc.given.t) {
      const op = fade(t, sc.given.t, 0.20);
      let gText = sc.given.text;
      if (sc.given.text2 && sc.given.text2At && t >= sc.given.text2At) gText = sc.given.text2;
      if (sc.given.text3 && sc.given.text3At && t >= sc.given.text3At) gText = sc.given.text3;
      if (sc.given.text4 && sc.given.text4At && t >= sc.given.text4At) gText = sc.given.text4;
      if (sc.given.stages) gText = pickStage(gText, sc.given.stages, t);
      svg += `<g opacity="${op.toFixed(3)}">
        <rect x="${leftX}" y="${yCur}" width="${leftW}" height="82" rx="14" fill="${P.panelSoft}" stroke="${P.neutralBorder}" stroke-width="2"/>
        ${figOf(sc.given, t) && !(sc.hold && t < sc.hold.end) ? `<g data-skip-word-count="1"><text x="${leftX + leftW / 2}" y="${yCur + 36}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="32" font-weight="700" fill="${P.muted}">${esc(figOf(sc.given, t))}</text></g>` : ""}<text x="${leftX + leftW / 2}" y="${yCur + (figOf(sc.given, t) && !(sc.hold && t < sc.hold.end) ? 72 : 52)}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="${figOf(sc.given, t) && !(sc.hold && t < sc.hold.end) ? 32 : 32}" font-weight="700" fill="${P.muted}">${esc(gText)}</text>
      </g>`;
      yCur += 102;
    }

    if (sc.prompt && t >= sc.prompt.t && (!sc.prompt.until || t < sc.prompt.until)) {
      const op = fade(t, sc.prompt.t, 0.20);
      svg += `<g opacity="${op.toFixed(3)}">
        <rect x="${leftX}" y="${yCur}" width="${leftW}" height="106" rx="14" fill="${P.goldBg}" stroke="${P.goldBorder}" stroke-width="2.5"/>
        <text x="${leftX + leftW / 2}" y="${yCur + 65}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${P.ink}">${esc((sc.prompt.text2 && sc.prompt.text2At && t >= sc.prompt.text2At) ? sc.prompt.text2 : sc.prompt.text)}</text>
      </g>`;
    }

    const steps = sc.steps || [];
    const stepH = steps.length <= 3 ? 114 : steps.length === 4 ? 92 : 76;
    const stepGap = steps.length > 4 ? 10 : 18;
    for (let i = 0; i < steps.length; i++) {
      const s = steps[i];
      if (t < s.t) continue;
      const op = fade(t, s.t, 0.20);
      const isLatest = (i === steps.length - 1) || (steps[i + 1] && t < steps[i + 1].t);
      const tone = s.tone || (isLatest ? 'gold' : 'neutral');
      const st = toneStyle(tone);
      const dimOp = (!isLatest && s.dimAfter !== false) ? op * 0.58 : op;
      const sy = yCur + i * (stepH + stepGap);
      let sText = s.text;
      if (s.text2 && s.text2At && t >= s.text2At) sText = s.text2;
      if (s.text3 && s.text3At && t >= s.text3At) sText = s.text3;
      if (s.stages) sText = pickStage(sText, s.stages, t);
      const fSize = String(sText).length > 32 ? 32 : 36;
      svg += `<g opacity="${dimOp.toFixed(3)}">
        <rect x="${leftX}" y="${sy}" width="${leftW}" height="${stepH}" rx="14" fill="${st.bg}" stroke="${isLatest ? st.fg : st.border}" stroke-width="${isLatest ? 3 : 2}"/>
        ${figOf(s, t) ? `<g data-skip-word-count="1"><text x="${leftX + leftW / 2}" y="${sy + stepH / 2 - 7}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="${String(figOf(s, t)).length > 32 ? 32 : 34}" font-weight="800" fill="${tone === 'neutral' ? P.ink : st.fg}">${esc(figOf(s, t))}</text></g>` : ""}<text x="${leftX + leftW / 2}" y="${sy + stepH / 2 + (figOf(s, t) ? 32 : 12)}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="${figOf(s, t) ? 32 : fSize}" font-weight="800" fill="${tone === 'neutral' ? P.ink : st.fg}">${esc(sText)}</text>
      </g>`;
    }

    if (hasCalc) {
      const cop = fade(t, sc.calc.t, 0.20);
      svg += `<g opacity="${cop.toFixed(3)}">`;
      svg += root.RoomCalculator.svg(t, {
        presses: sc.calc.presses,
        x: 820,
        y: 132,
        scale: 0.92,
        maxDecimals: 4,
      });
      svg += `</g>`;
    }

    if (sc.foot && t >= sc.foot.t) {
      const op = fade(t, sc.foot.t, 0.20);
      let fText = (sc.foot.text2 && sc.foot.text2At && t >= sc.foot.text2At) ? sc.foot.text2 : sc.foot.text;
      if (sc.foot.stages) fText = pickStage(fText, sc.foot.stages, t);
      svg += `<text x="640" y="${steps.filter((x) => t >= x.t).length >= 4 ? 694 : 660}" text-anchor="middle" font-family=${JSON.stringify(FONT)} font-size="34" font-weight="800" fill="${toneStyle(sc.foot.tone || 'coral').fg}" opacity="${op.toFixed(3)}">${esc(fText)}</text>`;
    }

    svg += renderHoldOverlay(t, sc.hold);
    return svg;
  }
