// CH 3: How She Gets Paid — Sight, Acceptance, Deferred, Negotiation & Art 6(c) (511.600 - 609.987)
// Strict <= 10 visible words per frame outside header/caption, zero spoilers in holds!
window.A08.renderers[3] = function(t, stage) {
  const A = window.A08;

  // N037 + HOLD (511.600 - 520.700): Quick check — Who must agree to amend? (NO SPOILER)
  if (t < 520.700) {
    const sc = A.camScale(t, 511.600, 520.700, 1.03);
    A.qaCard(stage, sc, 'Recall Check', 'Who must agree to amend an LC?', '', false, 'amber');
    return;
  }

  // N038 (520.700 - 531.160): Answer -> Bill of Exchange / Draft
  if (t < 531.160) {
    const sc = A.camScale(t, 520.700, 531.160, 1.03);
    if (t < 525.0) {
      A.qaCard(stage, sc, 'Amendments', '3 Parties', 'Issuing · Confirming · Beneficiary', true, 'sage');
    } else {
      A.setNote('JAIIB Refresher', 1, '#E8B05C');
      stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
        <div class="card-box hi-amber" style="width:900px;text-align:center;">
          <div class="hero c-ivory">Bill of Exchange (Draft)</div>
          <div class="label c-amber" style="margin-top:8px;">Written order to pay</div>
        </div>
      </div>`;
    }
    return;
  }

  // N038a (531.160 - 540.820): Sight vs Usance -> 4 ways
  if (t < 540.820) {
    const sc = A.camScale(t, 531.160, 540.820, 1.03);
    const four = t >= 537.0;
    A.setNote('Payment Timing', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="keyline c-ivory">${four ? '4 Ways an LC Pays' : 'Sight (Now) · Usance (Maturity)'}</div>
      </div>
    </div>`;
    return;
  }

  // N039 (540.820 - 551.900): 1. Sight · 2. Acceptance
  if (t < 551.900) {
    const sc = A.camScale(t, 540.820, 551.900, 1.03);
    const acc = t >= 544.8;
    A.setNote(acc ? 'Way 2 / 4' : 'Way 1 / 4', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:920px;text-align:center;">
        <div class="hero c-ivory">${acc ? '2. Acceptance' : '1. Sight Payment'}</div>
        <div class="label c-sage" style="margin-top:8px;">${acc ? 'Bank signs draft → Pay at maturity' : 'Paid when docs comply'}</div>
      </div>
    </div>`;
    return;
  }

  // N040 (551.900 - 564.320): 3. Deferred Payment + Hook
  if (t < 564.320) {
    const sc = A.camScale(t, 551.900, 564.320, 1.03);
    const hook = t >= 558.5;
    A.setNote(hook ? 'Core Hook' : 'Way 3 / 4', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:940px;text-align:center;">
        <div class="keyline c-ivory">${hook ? 'Acceptance = Draft · Deferred = None' : '3. Deferred Payment'}</div>
        <div class="label c-amber" style="margin-top:8px;">${hook ? 'Keep on the board' : 'Paid later · No draft'}</div>
      </div>
    </div>`;
    return;
  }

  // N040b (564.320 - 568.580): Honour = first 3
  if (t < 568.580) {
    const sc = A.camScale(t, 564.320, 568.580, 1.03);
    A.setNote('UCP Term', 1, '#62C79B');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-sage" style="width:900px;text-align:center;">
        <div class="hero c-sage">Honour</div>
        <div class="label c-ivory" style="margin-top:8px;">Sight · Acceptance · Deferred</div>
      </div>
    </div>`;
    return;
  }

  // N040a (568.580 - 576.240): Art 6(c) Draft NEVER on applicant
  if (t < 576.240) {
    const sc = A.camScale(t, 568.580, 576.240, 1.03);
    A.setNote('Article 6(c)', 1, '#E67A68');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-coral" style="width:920px;text-align:center;">
        <div class="hero c-coral">Draft NEVER on Applicant</div>
        <div class="label c-ivory" style="margin-top:8px;">Always drawn on a bank</div>
      </div>
    </div>`;
    return;
  }

  // N041 (576.240 - 586.420): 4. Negotiation (Restricted vs Freely Negotiable)
  if (t < 586.420) {
    const sc = A.camScale(t, 576.240, 586.420, 1.03);
    const types = t >= 581.0;
    A.setNote('Way 4 / 4', 1, '#E8B05C');
    stage.innerHTML = `<div class="scene-col" style="transform:scale(${sc});gap:16px;position:relative;z-index:1;">
      <div class="card-box hi-amber" style="width:920px;text-align:center;">
        <div class="hero c-ivory">4. Negotiation</div>
        <div class="label c-amber" style="margin-top:8px;">${types ? 'Restricted (1 bank) · Freely (Any bank)' : 'Bank buys docs · Pays early'}</div>
      </div>
    </div>`;
    return;
  }

  // N041a + HOLD (586.420 - 592.980): Check 1 — Paid later, no draft? (NO SPOILER)
  if (t < 592.980) {
    const sc = A.camScale(t, 586.420, 592.980, 1.03);
    A.qaCard(stage, sc, 'Check 1 / 2', 'Paid later, with NO draft?', '', false, 'amber');
    return;
  }

  // N041b + HOLD (592.980 - 602.720): Deferred -> Check 2 (NO SPOILER in hold)
  if (t < 602.720) {
    const sc = A.camScale(t, 592.980, 602.720, 1.03);
    if (t < 594.8) {
      A.qaCard(stage, sc, 'Check 1', 'No Draft', 'Deferred Payment', true, 'sage');
    } else {
      A.qaCard(stage, sc, 'Check 2 / 2', 'Can an LC draw draft on buyer?', '', false, 'amber');
    }
    return;
  }

  // N041c (602.720 - 609.987): NO · Drafts go on a bank
  const sc = A.camScale(t, 602.720, 609.987, 1.03);
  const hook = t >= 605.8;
  A.qaCard(stage, sc, 'Check 2', hook ? 'Short Rule' : 'Draft on Buyer?', hook ? 'Acceptance = Draft · Deferred = None' : 'NO · Drafts on Bank', true, 'coral');
};
