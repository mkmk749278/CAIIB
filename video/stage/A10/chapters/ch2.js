// CH 2: Five Questions (317.450 - 572.160)
window.A10.renderers[2] = function(t, stage) {
  const A = window.A10;

  // N020 + HOLD (317.45 - 324.30): Chapter 2 — First item on checklist? (NO SPOILER)
  if (t < 324.30) {
    const sc = A.camScale(t, 317.45, 324.30, 1.025);
    A.qaCard(stage, sc, 'Chapter 2', 'First item on checklist?', '', false, 'amber');
    return;
  }

  // N021 (324.30 - 332.00): Subject to UCP 600 ✓
  if (t < 332.00) {
    const sc = A.camScale(t, 324.30, 332.00, 1.025);
    A.qaCard(stage, sc, 'Item 1', 'Subject to UCP 600?', 'Yes · UCP 600 ✓', true, 'sage');
    return;
  }

  // N022 + HOLD (332.00 - 341.96): Q1 — Cheaper lathe, must Chennai stop payment? (NO SPOILER)
  if (t < 341.96) {
    const sc = A.camScale(t, 332.00, 341.96, 1.025);
    A.qaCard(stage, sc, 'Q1 / 5', 'Cheaper lathe — stop payment?', '', false, 'amber');
    return;
  }

  // N023 (341.96 - 351.16): Q1 Answer — No! Art. 4 credit != contract, Art. 5 docs not goods
  if (t < 351.16) {
    const sc = A.camScale(t, 341.96, 351.16, 1.025);
    A.setNote('Q1 Answer', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">No · Docs Only</div>
        <div class="label c-ivory" style="margin-top:8px;">Art. 4 & 5: docs, not goods</div>
      </div>
    </div>`;
    return;
  }

  // N024 (351.16 - 360.14): Fraud? Only court order for established fraud
  if (t < 360.14) {
    const sc = A.camScale(t, 351.16, 360.14, 1.025);
    A.setNote('Fraud Rule', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">Court Order Only</div>
        <div class="label c-ivory" style="margin-top:8px;">Established fraud only</div>
      </div>
    </div>`;
    return;
  }

  // N024a (360.14 - 364.24): Remedy under sale contract
  if (t < 364.24) {
    const sc = A.camScale(t, 360.14, 364.24, 1.025);
    A.setNote('Remedy', 1, '#69B3E7');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="keyline c-amber">Sale Contract</div>
        <div class="label c-ivory" style="margin-top:8px;">Claim against Mei</div>
      </div>
    </div>`;
    return;
  }

  // N025 + HOLD (364.24 - 378.56): Q2 — Reached Chennai Thu 3 Jun, by when decide? (NO SPOILER)
  if (t < 378.56) {
    const sc = A.camScale(t, 364.24, 378.56, 1.025);
    A.setNote('Q2 / 5', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.clock5SVG({ filled: 0, tone: 'amber', title: 'Arrived Thu 3 Jun', sub: 'Day 5?' })}
    </div>`;
    return;
  }

  // N026 (378.56 - 385.54): Fri 4, Mon 7, Tue 8, Wed 9, Thu 10 Jun — fills word by word!
  if (t < 385.54) {
    const sc = A.camScale(t, 378.56, 385.54, 1.025);
    const filled = t >= 382.6 ? 5 : t >= 381.7 ? 4 : t >= 381.0 ? 3 : t >= 380.3 ? 2 : 1;
    A.setNote('Q2 Answer', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.clock5SVG({
        filled,
        tone: 'sage',
        title: filled === 5 ? 'Thu 10 Jun ✓' : 'Counting Days',
        sub: '4 · 7 · 8 · 9 · 10 Jun'
      })}
    </div>`;
    return;
  }

  // N027 + HOLD (385.54 - 392.82): Q3 — Is insurance date a real discrepancy? (NO SPOILER)
  if (t < 392.82) {
    const sc = A.camScale(t, 385.54, 392.82, 1.025);
    A.qaCard(stage, sc, 'Q3 / 5', 'Ship 12 May · Ins 13 May — discrepant?', '', false, 'amber');
    return;
  }

  // N028 (392.82 - 403.24): Q3 Answer — Yes, Art. 28(e) dated <= shipment
  if (t < 403.24) {
    const sc = A.camScale(t, 392.82, 403.24, 1.025);
    A.setNote('Art. 28(e)', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">Yes · Discrepant</div>
        <div class="label c-ivory" style="margin-top:8px;">Dated ≤ shipment</div>
      </div>
    </div>`;
    return;
  }

  // N028a (403.24 - 410.96): Goods ✗ · Paper ✓
  if (t < 410.96) {
    const sc = A.camScale(t, 403.24, 410.96, 1.025);
    A.setNote('The Turn', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-ivory">Goods ✗ · Paper ✓</div>
        <div class="label c-sage" style="margin-top:8px;">Document reason found</div>
      </div>
    </div>`;
    return;
  }

  // N029 + HOLD (410.96 - 423.88): Q4 — Asks Anand to waive; does clock stop? (NO SPOILER)
  if (t < 423.88) {
    const sc = A.camScale(t, 410.96, 423.88, 1.025);
    A.qaCard(stage, sc, 'Q4 / 5', 'Waiver requested — does clock stop?', '', false, 'amber');
    return;
  }

  // N030 (423.88 - 432.06): Q4 Answer — No! Art. 16(b) clock keeps running
  if (t < 432.06) {
    const sc = A.camScale(t, 423.88, 432.06, 1.025);
    A.setNote('Art. 16(b)', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">No · Clock Runs</div>
        <div class="label c-ivory" style="margin-top:8px;">Bank's own judgement</div>
      </div>
    </div>`;
    return;
  }

  // N031 (432.06 - 441.54): One notice by Thu 10 Jun — refused, discrepancy, held pending waiver
  if (t < 441.54) {
    const sc = A.camScale(t, 432.06, 441.54, 1.025);
    A.setNote('Refusal Notice', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;text-align:center;">
        <div class="keyline c-amber">One Notice by Day 5</div>
        <div class="label c-ivory" style="margin-top:8px;">Refused · held pending waiver</div>
      </div>
    </div>`;
    return;
  }

  // N031a (441.54 - 447.56): Held pending waiver explained
  if (t < 447.56) {
    const sc = A.camScale(t, 441.54, 447.56, 1.025);
    A.setNote('Pending Waiver', 1, '#69B3E7');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">Papers Kept</div>
        <div class="label c-sage" style="margin-top:8px;">May pay if waived</div>
      </div>
    </div>`;
    return;
  }

  // N031b (447.56 - 453.38): Misses Thursday -> precluded -> must pay
  if (t < 453.38) {
    const sc = A.camScale(t, 447.56, 453.38, 1.025);
    A.setNote('Late Notice', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">Precluded</div>
        <div class="label c-ivory" style="margin-top:8px;">Miss Day 5 → must pay</div>
      </div>
    </div>`;
    return;
  }

  // N032 (453.38 - 461.86): Can Mei re-present? No, 21 days ended 2 Jun
  if (t < 461.86) {
    const sc = A.camScale(t, 453.38, 461.86, 1.025);
    A.setNote('Re-Present?', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="hero c-coral">Re-Present ✗</div>
        <div class="label c-ivory" style="margin-top:8px;">21 days ended 2 Jun</div>
      </div>
    </div>`;
    return;
  }

  // N033 + HOLD (461.86 - 473.86): Q5 — Singapore already paid Mei; who bears loss? (NO SPOILER)
  if (t < 473.86) {
    const sc = A.camScale(t, 461.86, 473.86, 1.025);
    A.qaCard(stage, sc, 'Q5 / 5', 'Singapore paid · Chennai refuses — who pays?', '', false, 'amber');
    return;
  }

  // N034 (473.86 - 487.94): Q5 Answer — Singapore! Pay on bad paper, carry the loss
  if (t < 487.94) {
    const sc = A.camScale(t, 473.86, 487.94, 1.025);
    const rule = t >= 477.0;
    A.setNote('Art. 7(c), 8', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      ${A.relaySVG({
        active: 3,
        broken: true,
        title: rule ? 'Bad Paper → Loss' : 'Singapore Bears Loss',
        sub: 'Complying docs only'
      })}
    </div>`;
    return;
  }

  // N035 (487.94 - 501.36): Recover from Mei? Only with recourse / under reserve / indemnity
  if (t < 501.36) {
    const sc = A.camScale(t, 487.94, 501.36, 1.025);
    A.setNote('Recovery', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;text-align:center;">
        <div class="keyline c-amber">Recover from Seller?</div>
        <div class="label c-ivory" style="margin-top:8px;">Recourse · reserve · indemnity</div>
      </div>
    </div>`;
    return;
  }

  // N035a (501.36 - 509.28): Nominated (not confirming) keeps recourse -> loss back to seller
  if (t < 509.28) {
    const sc = A.camScale(t, 501.36, 509.28, 1.025);
    A.setNote('Unconfirmed', 1, '#69B3E7');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;text-align:center;">
        <div class="keyline c-ivory">Negotiating Only</div>
        <div class="label c-amber" style="margin-top:8px;">Keeps recourse → seller</div>
      </div>
    </div>`;
    return;
  }

  // N036 + HOLD (509.28 - 519.92): Flip one fact — insurance fine, Anand says don't pay? (NO SPOILER)
  if (t < 519.92) {
    const sc = A.camScale(t, 509.28, 519.92, 1.025);
    A.qaCard(stage, sc, 'Flip Fact', 'Insurance clean ✓ · buyer says stop?', '', false, 'amber');
    return;
  }

  // N037 (519.92 - 528.92): Must honour (Art. 15), reimburse Singapore (Art. 7c)
  if (t < 528.92) {
    const sc = A.camScale(t, 519.92, 528.92, 1.025);
    A.setNote('Art. 15', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:940px;text-align:center;">
        <div class="hero c-sage">Must Honour ✓</div>
        <div class="label c-ivory" style="margin-top:8px;">Reimburse Singapore (Art. 7c)</div>
      </div>
    </div>`;
    return;
  }

  // N037a (528.92 - 538.58): Issuing bank safeguards — limit, margin, B/L to order
  if (t < 538.58) {
    const sc = A.camScale(t, 528.92, 538.58, 1.025);
    A.setNote('Safeguards', 1, '#69B3E7');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:960px;text-align:center;">
        <div class="keyline c-amber">Bank Safeguards</div>
        <div class="label c-ivory" style="margin-top:8px;">Limit · margin · B/L to order</div>
      </div>
    </div>`;
    return;
  }

  // N037b (538.58 - 547.30): Legal risk — local law / court order / sanctions over UCP
  if (t < 547.30) {
    const sc = A.camScale(t, 538.58, 547.30, 1.025);
    A.setNote('Legal Risk', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:940px;text-align:center;">
        <div class="keyline c-coral">Local Law & Courts</div>
        <div class="label c-ivory" style="margin-top:8px;">Overrides UCP contract</div>
      </div>
    </div>`;
    return;
  }

  // N038 + HOLD (547.30 - 555.32): Drill 1 — Quality dispute: stop payment? (NO SPOILER)
  if (t < 555.32) {
    const sc = A.camScale(t, 547.30, 555.32, 1.025);
    A.qaCard(stage, sc, 'Drill 1', 'Quality dispute — stop payment?', '', false, 'amber');
    return;
  }

  // N039 + HOLD (555.32 - 565.78): No ✓; Drill 2 — Who decides waiver? (NO SPOILER)
  if (t < 565.78) {
    const sc = A.camScale(t, 555.32, 565.78, 1.025);
    if (t < 557.2) {
      A.qaCard(stage, sc, 'Drill 1', 'Quality Dispute', 'No ✓', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Drill 2', 'Who decides to accept waiver?', '', false, 'amber');
    }
    return;
  }

  // N040 (565.78 - 572.16): His bank — bank decides paper, buyer argues goods
  const sc = A.camScale(t, 565.78, 572.16, 1.03);
  A.setNote('Clean Split', 1, '#62C79B');
  stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:18px;position:relative;z-index:1;">
    <div class="card-box hi-sage" style="width:960px;text-align:center;">
      <div class="hero c-sage">Issuing Bank ✓</div>
      <div class="label c-ivory" style="margin-top:8px;">Bank: paper · buyer: goods</div>
    </div>
  </div>`;
};
