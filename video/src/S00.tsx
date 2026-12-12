// 00 · "CAIIB BFM syllabus: what IIBF really asks, and how to pass in one attempt" (script y4, cue sheet in
// course/bfm/00_start/script_class.md). The first YouTube upload. Built on the shared kit like A00 (PLAYBOOK §5e):
// notebook page, one picture per idea, a beat per sentence, notes in the top band, crossfades only.
import React from 'react';
import {AbsoluteFill, Audio, getInputProps, staticFile, useCurrentFrame} from 'remotion';
import tl from './s00_lines.json';
import {tw} from './theme';
import {Page, P, FT, PauseCard, TrapNote} from './kit/look';
import {makeFlow, XF, Timeline} from './kit/flow';
import {Pop, Tag2, Hand, Fig, Cross, InfoCard} from './kit/forex';

const CAP: [RegExp, string][] = [
	[/forty-six/g, '46'], [/fifty out of a hundred/g, '50 out of 100'], [/forty-five/g, '45'], [/forty-seven/g, '47'],
	[/twenty twenty-seven/g, '2027'], [/twenty twenty-six/g, '2026'], [/twenty twenty-five/g, '2025'], [/twenty twenty-three/g, '2023'],
	[/thirty-first of December/g, '31st of December'], [/thirtieth of June/g, '30th of June'],
	[/four hundred and fifty-three/g, '453'], [/one hundred and ninety-five/g, '195'], [/thirty-one units/g, '31 units'],
	[/twenty-seven/g, '27'], [/sixty to seventy per cent/g, '60–70%'], [/thirty to forty per cent/g, '30–40%'],
	[/one point zero five/g, '1.05'], [/one point two one five five/g, '1.2155'], [/zero point one per cent/g, '0.1%'],
	[/one point zero zero one/g, '1.001'], [/five per cent/g, '5%'], [/One hundred questions, one hundred marks/g, '100 questions, 100 marks'],
];
const FL = makeFlow(tl as unknown as Timeline, CAP, {pen: true});
const {TOTAL, by, S, E, at, sk, ap, glowOf, B, W, Notes, ChapterStrip, Captions, Scene} = FL;

// ---- the four modules: four views of one bank (neutral family inks, each with its own shape) ----
const MODS = [
	{k: 'A', t: 'International Banking', s: 'the counter', pct: 39, col: P.E, fg: '#fff'},
	{k: 'B', t: 'Risk Management', s: 'what can go wrong', pct: 35, col: P.F, fg: P.ink},
	{k: 'C', t: 'Treasury Management', s: 'the desk', pct: 16, col: P.Cc, fg: P.ink},
	{k: 'D', t: 'Balance Sheet Mgmt', s: 'where it all lands', pct: 11, col: P.D, fg: '#fff'},
];
const POS: [number, number][] = [[470, 300], [1450, 300], [1450, 700], [470, 700]]; // A top-left, B top-right, C bottom-right, D bottom-left
const CX = 960, CY = 500;

const Badge: React.FC<{i: number; size?: number}> = ({i, size = 84}) => (
	<div style={{width: size, height: size, borderRadius: i === 2 ? '50%' : i === 3 ? 10 : 14, transform: i === 3 ? 'rotate(45deg) scale(0.82)' : undefined, background: MODS[i].col, border: `4px solid ${P.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none'}}>
		<span style={{transform: i === 3 ? 'rotate(-45deg)' : undefined, fontFamily: FT.sans, fontWeight: 700, fontSize: size * 0.55, color: MODS[i].fg}}>{MODS[i].k}</span>
	</div>
);

/** The four-module map: centre "BFM", four pills; o[i] = how far branch i is drawn; lit = the one in focus. */
const FourMap: React.FC<{o: number[]; lit?: number; glow?: number[]; sub?: (string | null)[]; centre?: number}> = ({o, lit, glow = [], sub = [], centre = 1}) => (
	<AbsoluteFill>
		<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
			{POS.map(([x, y], i) => (
				<path key={i} d={`M${CX} ${CY} Q ${(CX + x) / 2} ${(CY + y) / 2 + 60} ${x} ${y}`} stroke={lit === i ? P.ink : P.branch} strokeWidth={12} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, (o[i] ?? 0) * 1.5)} opacity={lit !== undefined && lit !== i ? 0.5 : 1} />
			))}
			<ellipse cx={CX} cy={CY} rx={190} ry={100} fill="#fff" stroke={P.ink} strokeWidth={6} opacity={centre} />
			<text x={CX} y={CY + 6} textAnchor="middle" fontFamily={FT.sans} fontWeight={700} fontSize={64} fill={P.ink} opacity={centre}>BFM</text>
			<text x={CX} y={CY + 56} textAnchor="middle" fontFamily={FT.hand} fontWeight={700} fontSize={40} fill={P.soft} opacity={centre}>one bank, four views</text>
		</svg>
		{POS.map(([x, y], i) => {
			const q = Math.max(0, Math.min(1, (o[i] ?? 0) * 2 - 0.6));
			if (q <= 0) return null;
			const g = glow[i] ?? 0;
			return (
				<div key={i} style={{position: 'absolute', left: x - 290, top: y - 70, width: 580, opacity: q * (lit !== undefined && lit !== i ? 0.55 : 1), transform: `scale(${0.95 + 0.05 * q})`}}>
					<div style={{display: 'flex', alignItems: 'center', gap: 18, background: lit === i ? P.ink : '#fff', border: `4px solid ${P.ink}`, borderRadius: 26, padding: '14px 22px', boxShadow: `6px 6px 0 rgba(31,42,55,0.15), 0 0 0 ${12 * g}px rgba(242,179,61,${0.8 * g})`}}>
						<Badge i={i} size={78} />
						<div>
							<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 38, color: lit === i ? '#fff' : P.ink, lineHeight: 1.1}}>{MODS[i].t}</div>
							<div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 40, color: lit === i ? '#E4D8BD' : P.soft, lineHeight: 1.1}}>{MODS[i].s}</div>
						</div>
					</div>
					{sub[i] ? <div style={{marginTop: 10, textAlign: 'center', fontFamily: FT.hand, fontWeight: 700, fontSize: 54, color: P.ink}}>{sub[i]}</div> : null}
				</div>
			);
		})}
	</AbsoluteFill>
);

/** A module page: badge + title on the left, a small picture, topics written in on the right as they are spoken. */
const ModulePage: React.FC<{i: number; o: number; pic: React.ReactNode; items: {t: string; p: number; g?: number}[]}> = ({i, o, pic, items}) => (
	<AbsoluteFill style={{opacity: o}}>
		<div style={{position: 'absolute', left: 150, top: 170, display: 'flex', alignItems: 'center', gap: 22}}>
			<Badge i={i} size={110} />
			<div>
				<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: P.soft}}>MODULE {MODS[i].k}</div>
				<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 52, color: P.ink, lineHeight: 1.05}}>{MODS[i].t}</div>
				<div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 50, color: P.soft}}>{MODS[i].s}</div>
			</div>
		</div>
		<div style={{position: 'absolute', left: 170, top: 420, width: 640, height: 420}}>{pic}</div>
		<div style={{position: 'absolute', left: 900, top: items.length > 9 ? 160 : 190, width: 900}}>
			{items.map((it, k) => it.p <= 0 ? null : (
				<div key={k} style={{opacity: it.p, transform: `translateX(${(1 - it.p) * 30}px)`, display: 'flex', alignItems: 'flex-start', gap: 18, marginBottom: items.length > 9 ? 10 : 20}}>
					<div style={{width: 20, height: 20, marginTop: 18, borderRadius: 4, background: MODS[i].col, border: `3px solid ${P.ink}`, flex: 'none'}} />
					<div style={{fontFamily: FT.sans, fontWeight: 600, fontSize: items.length > 9 ? 38 : 42, lineHeight: 1.2, color: P.ink, background: (it.g ?? 0) > 0 ? `rgba(242,179,61,${0.6 * (it.g ?? 0)})` : undefined, borderRadius: 8, padding: '0 6px'}}>{it.t}</div>
				</div>
			))}
		</div>
	</AbsoluteFill>
);

// small ink pictures for the module pages
const INK = {stroke: P.ink, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const ShipPic: React.FC<{p: number}> = ({p}) => (
	<svg width={640} height={420} viewBox="0 0 640 420">
		<path d="M0 330 C 80 315, 160 345, 240 330 S 400 315, 480 330 S 600 345, 640 330 V420 H0 Z" fill={P.sea} opacity={0.7} />
		<g transform={`translate(${-60 + 160 * p}, 0)`}>
			<path d="M120 300 H460 L420 350 H160 Z" fill="#fff" {...INK} />
			{[0, 1, 2, 3].map((k) => <rect key={k} x={170 + k * 68} y={240} width={60} height={56} fill={[P.box, '#C8B48E', P.box, '#A88B62'][k]} {...INK} strokeWidth={4} />)}
			<rect x={410} y={200} width={36} height={100} fill="#fff" {...INK} />
		</g>
		<text x={320} y={60} textAnchor="middle" fontFamily={FT.hand} fontWeight={700} fontSize={50} fill={P.soft}>India → the world → back</text>
	</svg>
);
const ShieldPic: React.FC = () => (
	<svg width={640} height={420} viewBox="0 0 640 420">
		<path d="M320 40 L500 100 V210 C 500 300, 420 360, 320 395 C 220 360, 140 300, 140 210 V100 Z" fill="#fff" {...INK} />
		<path d="M320 80 L460 126 V210 C 460 280, 400 328, 320 356 Z" fill={P.F} opacity={0.6} />
		<text x={320} y={250} textAnchor="middle" fontFamily={FT.sans} fontWeight={700} fontSize={64} fill={P.ink}>capital</text>
	</svg>
);
const DeskPic: React.FC = () => (
	<svg width={640} height={420} viewBox="0 0 640 420">
		<rect x={80} y={250} width={480} height={30} rx={6} fill={P.box} {...INK} />
		<path d="M110 280 V380 M530 280 V380" {...INK} strokeWidth={8} />
		{[0, 1].map((k) => <g key={k}><rect x={150 + k * 190} y={110} width={160} height={110} rx={10} fill="#3A4656" {...INK} /><path d={`M${165 + k * 190} ${190} L${200 + k * 190} 160 L${235 + k * 190} 175 L${290 + k * 190} 130`} stroke="#9FE2A7" strokeWidth={6} fill="none" /><path d={`M${230 + k * 190} 220 V250`} {...INK} /></g>)}
		<text x={520} y={80} textAnchor="middle" fontFamily={FT.hand} fontWeight={700} fontSize={50} fill={P.soft}>invest · borrow</text>
	</svg>
);
const ShelvesPic: React.FC = () => (
	<svg width={640} height={420} viewBox="0 0 640 420">
		<path d="M320 40 V380" {...INK} strokeWidth={6} />
		{[0, 1].map((k) => <g key={k}>{[0, 1, 2].map((r) => <rect key={r} x={k ? 350 : 70} y={110 + r * 90} width={220} height={60} rx={8} fill={k ? '#E9D9C0' : '#D9E2D0'} {...INK} strokeWidth={4} />)}</g>)}
		<text x={180} y={80} textAnchor="middle" fontFamily={FT.sans} fontWeight={700} fontSize={40} fill={P.ink}>owns</text>
		<text x={460} y={80} textAnchor="middle" fontFamily={FT.sans} fontWeight={700} fontSize={40} fill={P.ink}>owes</text>
	</svg>
);

/** A basic calculator with a live screen. */
const Calc: React.FC<{screen: string; press?: string; s?: number}> = ({screen, press, s = 1}) => {
	const keys = ['Tax+', 'Tax−', '√', '%', '7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'];
	return (
		<svg width={420 * s} height={620 * s} viewBox="0 0 420 620">
			<rect x={6} y={6} width={408} height={608} rx={36} fill="#3A4656" stroke={P.ink} strokeWidth={6} />
			<rect x={36} y={40} width={348} height={110} rx={10} fill="#CFE0C3" stroke={P.ink} strokeWidth={4} />
			<text x={370} y={118} textAnchor="end" fontFamily={FT.mono} fontWeight={700} fontSize={screen.length > 10 ? 40 : 56} fill={P.ink}>{screen}</text>
			{keys.map((k, i) => {
				const x = 36 + (i % 4) * 88, y = 180 + Math.floor(i / 4) * 84;
				const on = press === k;
				return (
					<g key={k}>
						<rect x={x} y={y} width={76} height={66} rx={12} fill={on ? P.gold : '#E4D8BD'} stroke={P.ink} strokeWidth={3} />
						<text x={x + 38} y={y + 44} textAnchor="middle" fontFamily={FT.sans} fontWeight={700} fontSize={k.length > 2 ? 22 : 32} fill={P.ink}>{k}</text>
					</g>
				);
			})}
		</svg>
	);
};

// ---- teacher's notes: one per sentence the scene does not already answer (top band y ≈ 90–150) ----
const c = {center: true};
const T = 96;
B('N003', 1, 'made up, but familiar', 960, 800, c);
B('N007', 1, 'real effort', 1250, T); B('N007', 2, 'but the aim was off', 1250, T);
B('N008', 0, 'fix the aim first', 960, T, c);
W('N001', 'if', 1, 'BFM paper coming up?', 960, 640, c);
W('N034', 'everything', 1, 'everything that can go wrong', 170, 340, {size: 56});
W('N038', 'three', 1, 'three big risks', 170, 340, {size: 56});
W('N043', 'products', 1, 'its products', 170, 340, {size: 56});
W('N032', 'accounts', 1, 'NRI = Non-Resident Indian', 170, 340, {size: 56});
B('N089', 0, 'each builds on the last', 960, 470, {...c, size: 64});
B('N103', 1, 'well done ✓', 960, T, {...c, color: P.ok, size: 80});
W('N014', 'good', 1, 'good news', 960, T, c);
W('N014', 'wrong', 1, 'wrong answer = 0, never minus', 960, T, c);
B('N014', 2, 'never leave a blank', 960, T, {...c, size: 66});
B('N018', 0, 'either way: 50 passes', 960, T, c);
B('N041', 0, 'two Basel tests', 170, 340, {size: 56});
B('N012', 0, 'case study = one story, 3–5 questions', 960, T, {...c, size: 52});
B('N013', 0, 'not always choices', 960, T, c); B('N013', 1, 'type the exact number', 960, T, c);
B('N016', 0, 'a second route', 1180, T);
B('N019', 0, 'one more rule', 960, T, c); B('N019', 1, 'which rules count?', 960, T, c);
B('N025', 0, 'four views of one bank', 960, T, c);
B('N028', 0, 'an exporter ships goods', 170, 340, {size: 56});
B('N035', 0, 'the heart: capital', 170, 340, {size: 56});
B('N040', 0, 'cash on the day?', 170, 340, {size: 56});
B('N044', 0, 'RBI: reserves + daily window', 170, 340, {size: 56});
B('N049', 0, 'capital, liquidity, rates: again', 170, 340, {size: 56});
B('N055', 1, 'we did not guess', 960, T, c);
B('N060', 0, 'careful', 960, T, {...c, color: P.risk}); B('N060', 2, 'sums & odd facts stick; theory fades', 960, T, {...c, size: 50});
B('N065', 1, 'start there', 1250, T);
B('N074', 0, 'a third of the paper = sums', 960, T, c);
B('N079', 0, 'practise on your exam calculator', 960, T, c);
B('N080', 0, 'two habits for the sums', 960, T, c);
B('N082', 0, 'shortcut: × then = = =', 1200, T);
B('N084', 0, 'margins', 1200, T);
B('N086', 1, 'same on every calculator ✓', 1200, T, {color: P.ok});
B('N088', 0, 'first time: in order', 960, T, c);
B('N098', 1, 'aim beats effort', 960, T, {...c, size: 70});
B('N102', 0, 'subscribe', 960, T, c);

export const S00: React.FC = () => {
	const f = useCurrentFrame();
	const layer = (getInputProps() as {layer?: string}).layer;
	const Root: React.FC<{children: React.ReactNode}> = layer ? ({children}) => <AbsoluteFill style={{background: '#fff'}}>{children}</AbsoluteFill> : Page;
	const p = (id: string, k = 0, n = 16) => ap(f, sk(id, k), n);
	// a just-written item glows gold for about a second
	const fr = (t0: number) => tw(f, t0 - 4, t0 + 6) * (1 - tw(f, t0 + 30, t0 + 50));
	const out = (t: number) => 1 - tw(f, t - 2, t + XF);
	const hold = (id: string) => by[id].hold;
	// a quick-check card with its answer (question line q, answer line a)
	const Check: React.FC<{q: string; a: string; ask: string; ask2?: [string, string]; ans: string; ans2?: [string, string]; y?: number}> = ({q, a, ask, ask2, ans, ans2, y = 380}) => (
		<>
			<Pop x={960} y={y} p={p(q, q === 'N096' ? 1 : q === 'N092' ? 1 : 0)} center><InfoCard title="QUICK CHECK" w={1300} size={58}>{ask}{ask2 ? <span style={{opacity: tw(f, at(q, ask2[0]) - 8, at(q, ask2[0]) + 12)}}>{ask2[1]}</span> : null}</InfoCard></Pop>
			{f >= E(q) - 10 && f < S(a) + 10 ? <PauseCard f={f} a={E(q)} n={hold(q)} text="Pause. Answer first." /> : null}
			<Pop x={960} y={y + 260} p={p(a, 0)} center><div style={{display: 'flex', alignItems: 'center', gap: 20}}><Tag2 size={54} border={P.ok}>{ans}{ans2 ? <span style={{opacity: tw(f, at(a, ans2[0]) - 8, at(a, ans2[0]) + 12)}}>{ans2[1]}</span> : null}</Tag2><span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 80, color: P.ok, opacity: p(a, 0, 24)}}>✓</span></div></Pop>
		</>
	);
	const mods4 = (v: number) => [v, v, v, v];
	return (
		<Root>
			{!layer || layer === 'scene' ? <AbsoluteFill>
				{/* ---------------- Warm-up: title, three boxes, Kiran ---------------- */}
				<Scene a={0} b={S('N004')}>
					{(f) => {
						const up = tw(f, sk('N002', 0) - 10, sk('N002', 0) + 26);
						return (
							<>
								<AbsoluteFill style={{transform: `translateY(${-120 * up}px) scale(${1 - 0.25 * up})`, transformOrigin: '50% 0'}}>
									<div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: P.soft, opacity: tw(f, 0, 20)}}>CAIIB · BANK FINANCIAL MANAGEMENT · 00</div>
									<div style={{position: 'absolute', top: 205, width: '100%', textAlign: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 104, color: P.ink, opacity: tw(f, 5, 25)}}>The whole paper on one page</div>
									<div style={{position: 'absolute', top: 350, width: '100%', textAlign: 'center', fontFamily: FT.hand, fontWeight: 700, fontSize: 72, color: P.soft, opacity: tw(f, 15, 35)}}>what IIBF really asks · how to pass in one attempt</div>
									<div style={{position: 'absolute', top: 480, left: 360, width: 1200, textAlign: 'center', background: '#fff', border: `3px solid ${P.ink}`, borderRadius: 18, padding: '16px 24px', fontFamily: FT.sans, fontWeight: 500, fontSize: 32, color: P.ink, opacity: tw(f, 20, 40) * (1 - up)}}>
										IIBF CAIIB Rules &amp; Syllabus 2026 · rules taught as at 31 December 2026 (for the May/June 2027 exam)
									</div>
								</AbsoluteFill>
								{['What it covers', 'Where the marks are', 'How to pass'].map((t, i) => (
									<Pop key={t} x={250 + i * 500} y={560} p={tw(f, at('N002', ['covers', 'marks', 'pass'][i]) - 8, at('N002', ['covers', 'marks', 'pass'][i]) + 12)} q={out(S('N003'))}>
										<div style={{width: 420, height: 200, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 46, color: P.ink, boxShadow: '7px 7px 0 rgba(31,42,55,0.15)'}}><span><span style={{color: P.soft}}>{i + 1}. </span>{t}</span></div>
									</Pop>
								))}
								<Pop x={960} y={600} p={p('N003', 0)} center><Hand size={90} color={P.soft}>a story first…</Hand></Pop>
							</>
						);
					}}
				</Scene>
				<Scene a={S('N004')} b={S('N008')}>
					{(f) => {
						const ticks = tw(f, at('N005', 'read', 0.4), E('N005') - 10, (x) => x);
						return (
							<>
								{/* Kiran at a desk */}
								<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
									<rect x={180} y={640} width={640} height={26} rx={6} fill={P.box} {...INK} opacity={p('N004', 0)} />
									<path d="M220 666 V820 M780 666 V820" {...INK} strokeWidth={8} opacity={p('N004', 0)} />
								</svg>
								<Fig x={360} y={440} s={1.2} color="#B8A27A" o={p('N004', 0)} />
								<Pop x={180} y={860} p={p('N004', 0)}><Tag2 size={34} color={P.soft} border={P.soft}>Kiran · scale II · Madurai · made-up example</Tag2></Pop>
								{/* three months of evenings: calendar months, the book's chapters ticked evenly */}
								<Pop x={980} y={220} p={p('N005', 0)} q={out(sk('N006', 0))}>
									<div style={{display: 'flex', gap: 22}}>
										{['Month 1', 'Month 2', 'Month 3'].map((m, i) => (
											<div key={m} style={{width: 220, height: 170, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 14, opacity: tw(f, sk('N005', 0) + i * 14, sk('N005', 0) + 14 + i * 14)}}>
												<div style={{background: P.soft, color: '#fff', fontFamily: FT.sans, fontWeight: 700, fontSize: 30, textAlign: 'center', padding: 6, borderRadius: '10px 10px 0 0'}}>{m}</div>
												<div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 40, textAlign: 'center', marginTop: 20, color: P.ink}}>evenings ✓</div>
											</div>
										))}
									</div>
								</Pop>
								<Pop x={980} y={450} p={p('N005', 1)} q={out(sk('N006', 0))}>
									<div style={{width: 700, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 14, padding: '14px 24px'}}>
										{[...Array(6)].map((_, k) => (
											<div key={k} style={{display: 'flex', alignItems: 'center', gap: 16, fontFamily: FT.sans, fontWeight: 600, fontSize: 34, color: P.ink, lineHeight: '52px'}}>
												<span style={{width: 34, color: P.ok, opacity: ticks * 6 > k ? 1 : 0}}>✓</span>
												<span>Chapter {k + 1}</span>
												<div style={{marginLeft: 'auto', width: 220, height: 16, background: P.grid, borderRadius: 8}}><div style={{width: ticks * 6 > k ? 220 : 0, height: 16, background: P.soft, borderRadius: 8}} /></div>
											</div>
										))}
										<div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 40, color: P.soft, textAlign: 'right'}}>same time for each</div>
									</div>
								</Pop>
								{/* the result */}
								<Pop x={1000} y={360} p={p('N006', 0)}>
									<div style={{width: 640, background: '#fff', border: `5px solid ${P.ink}`, borderRadius: 22, padding: '26px 30px', textAlign: 'center', boxShadow: '8px 8px 0 rgba(31,42,55,0.15)'}}>
										<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: P.soft}}>RESULT · BFM</div>
										<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 150, color: P.ink, lineHeight: 1.1}}>46<span style={{fontSize: 70, color: P.soft}}> / 100</span></div>
										 <div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 76, color: P.risk, opacity: tw(f, at('N006', 'four') - 8, at('N006', 'four') + 12)}}>pass mark 50: four short</div>
									</div>
								</Pop>
								<Pop x={1050} y={790} p={p('N006', 1)}>
									<div style={{display: 'flex', gap: 30, alignItems: 'center'}}>
										<Tag2 size={56} glow={glowOf(f, ['effort'], S('N006'), E('N007'))}>effort?</Tag2>
										<Hand size={60} color={P.soft}>or</Hand>
										<Tag2 size={56} glow={glowOf(f, ['aim'], S('N006'), E('N007'))}>aim?</Tag2>
									</div>
								</Pop>
								<Cross x={1050} y={790} w={250} h={90} p={p('N007', 1, 20)} />
								<Pop x={150} y={150} p={p('N007', 2)}>
									<div style={{display: 'flex', gap: 40, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 18, padding: '14px 22px'}}>
										{[['what IIBF asks', [90, 30, 120, 50, 20, 70]], ['Kiran\'s time', [60, 60, 60, 60, 60, 60]]].map(([t, h], j) => (
											<div key={j} style={{opacity: j ? tw(f, at('N007', 'kiran') - 8, at('N007', 'kiran') + 12) : 1}}>
												<div style={{display: 'flex', alignItems: 'flex-end', gap: 8, height: 130}}>{(h as number[]).map((v, k) => <div key={k} style={{width: 34, height: v, background: j ? P.soft : P.Cc, border: `2px solid ${P.ink}`, borderRadius: 4}} />)}</div>
												<div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 40, textAlign: 'center'}}>{t as string}</div>
											</div>
										))}
									</div>
								</Pop>
								<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
									<path d="M1400 895 C 1460 905, 1540 890, 1600 900" stroke={P.gold} strokeWidth={10} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p('N007', 0, 24)} />
								</svg>
								{f >= E('N006') - 10 && f < S('N007') + 10 ? <PauseCard f={f} a={E('N006')} n={hold('N006')} text="Effort, or aim?" /> : null}
							</>
						);
					}}
				</Scene>
				<Scene a={S('N008')} b={S('N009')}>
					{(f) => <><FourMap o={[0, 0, 0, 0]} centre={p('N008', 0, 24)} /><Pop x={960} y={720} p={tw(f, at('N008', 'before') - 8, at('N008', 'before') + 12)} center><Hand size={70} color={P.soft}>aim first · then the topics</Hand></Pop></>}
				</Scene>

				{/* ---------------- Chapter 1 · The paper ---------------- */}
				<Scene a={S('N009')} b={S('N015')}>
					{(f) => (
						<>
							<Pop x={960} y={190} p={p('N009', 1)} center>
								<div style={{display: 'flex', gap: 18, alignItems: 'flex-end'}}>
									{['BFM', 'ABM', 'ABFM', 'BRBL', 'Elective'].map((t, i) => {
										const bfm = i === 0 && f >= sk('N010', 0) - 6;
										return (
											<div key={t} style={{width: 230, height: i === 4 ? 150 : 170, background: bfm ? P.ink : i === 4 ? '#FFF4C9' : '#fff', border: `4px ${i === 4 ? 'dashed' : 'solid'} ${P.ink}`, borderRadius: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: tw(f, sk('N009', 1) + i * 8, sk('N009', 1) + 16 + i * 8), boxShadow: `0 0 0 ${12 * glowOf(f, ['bank', 'bfm'], S('N010'), E('N010'))}px rgba(242,179,61,${bfm ? 0.8 : 0})`}}>
												<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 46, color: bfm ? '#fff' : P.ink}}>{i === 4 ? 'Elective' : `Paper ${i + 1}`}</div>
												<div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 36, color: bfm ? '#E4D8BD' : P.soft}}>{i === 4 ? 'your choice' : 'compulsory'}</div>
											</div>
										);
									})}
								</div>
							</Pop>
							<Pop x={960} y={420} p={p('N010', 0)} center><Tag2 size={46} bg={P.ink} color="#fff">BFM = Bank Financial Management · compulsory</Tag2></Pop>
							<Pop x={960} y={540} p={p('N011', 0)} center>
								<div style={{display: 'flex', gap: 22}}>
									{[['100', 'questions'], ['100', 'marks'], ['2 h', 'time'], ['online', 'objective']].map(([a, b], i) => (
										<div key={b} style={{width: 270, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 18, padding: '14px 10px', textAlign: 'center', opacity: tw(f, sk('N011', 0) + i * 12, sk('N011', 0) + 14 + i * 12)}}>
											<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 64, color: P.ink}}>{a}</div>
											<div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 40, color: P.soft}}>{b}</div>
										</div>
									))}
								</div>
							</Pop>
							<Pop x={150} y={760} p={p('N012', 0)}><InfoCard w={520} size={38} title="CASE STUDY">one story · a bank's figures → 3–5 questions</InfoCard></Pop>
							<Pop x={700} y={760} p={p('N013', 1)}><InfoCard w={520} size={38} title="NO OPTIONS"><span style={{opacity: tw(f, at('N013', 'type') - 8, at('N013', 'type') + 12)}}>type the exact number</span></InfoCard></Pop>
							<Pop x={1250} y={760} p={tw(f, at('N014', 'negative') - 8, at('N014', 'negative') + 12)}><InfoCard w={520} size={38} tone="ok" title="NO NEGATIVE MARKING"><div style={{opacity: p('N014', 1)}}>wrong answer costs 0</div><div style={{opacity: p('N014', 2)}}>never leave a blank</div></InfoCard></Pop>
						</>
					)}
				</Scene>
				<Scene a={S('N015')} b={S('N019')}>
					{(f) => (
						<>
							<Pop x={200} y={230} p={p('N015', 0)}>
								<div style={{width: 680, background: '#fff', border: `5px solid ${P.ink}`, borderRadius: 24, padding: '24px 30px'}}>
									<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: P.soft}}>ROUTE 1 · ANY ATTEMPT</div>
									<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 96, color: P.ink}}>50 <span style={{fontSize: 50, color: P.soft}}>/ 100</span></div>
									<div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 48, color: P.soft}}>in this paper</div>
								</div>
							</Pop>
							<Pop x={1000} y={230} p={p('N016', 0)}>
								<div style={{width: 720, background: '#fff', border: `5px solid ${P.ink}`, borderRadius: 24, padding: '24px 30px'}}>
									<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: P.soft}}>ROUTE 2 · ALL 5 PAPERS, ONE ATTEMPT</div>
									<div style={{display: 'flex', gap: 10, margin: '12px 0', opacity: p('N016', 1)}}>{[...Array(5)].map((_, i) => <div key={i} style={{width: 100, height: 60, borderRadius: 10, border: `3px solid ${P.ink}`, background: i === 4 ? '#FFF4C9' : '#fff', fontFamily: FT.sans, fontWeight: 700, fontSize: 26, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i === 4 ? 'elect.' : `P${i + 1}`}</div>)}</div>
									<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 56, color: P.ink, opacity: p('N017', 0)}}>≥ 45 in each</div>
									<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 44, color: P.ink, opacity: tw(f, at('N017', 'average') - 6, at('N017', 'average') + 12)}}>+ 50 % average across all 5</div>
								</div>
							</Pop>
														<Pop x={960} y={790} p={p('N018', 1)} center>
								<div style={{border: `6px solid ${P.ink}`, borderRadius: 18, padding: '10px 40px', fontFamily: FT.sans, fontWeight: 700, fontSize: 80, color: P.ink, background: '#fff', boxShadow: `8px 8px 0 ${P.gold}`}}>Target 60</div>
							</Pop>
						</>
					)}
				</Scene>
				<Scene a={S('N019')} b={S('N024')}>
					{(f) => {
						const pile = tw(f, sk('N019', 1) - 10, E('N019'), (x) => x);
						return (
							<>
								{/* circulars piling up, then the cut-off timeline */}
								<div style={{opacity: 1 - tw(f, sk('N020', 1) - 6, sk('N020', 1) + 20)}}>
									{[...Array(7)].map((_, i) => (
										<Pop key={i} x={760 + i * 34} y={330 - i * 22} p={tw(pile * 7, i, i + 1)} rot={-6 + i * 2}>
											<div style={{width: 330, height: 210, background: '#fff', border: `3px solid ${P.ink}`, borderRadius: 8, padding: 18, boxShadow: '5px 5px 0 rgba(31,42,55,0.12)'}}>
												<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 28, color: P.soft}}>RBI circular</div>
												{[0, 1, 2].map((k) => <div key={k} style={{height: 12, background: P.grid, borderRadius: 6, margin: '16px 0', width: `${90 - k * 20}%`}} />)}
											</div>
										</Pop>
									))}
								</div>
								<Pop x={150} y={260} p={p('N020', 1)} w={1620}>
									<svg width={1620} height={300} viewBox="0 0 1620 300">
										<path d="M40 150 H1580" {...INK} strokeWidth={6} />
										{['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((m, i) => (
											<g key={m}><path d={`M${90 + i * 130} 135 V165`} {...INK} /><text x={90 + i * 130} y={205} textAnchor="middle" fontFamily={FT.sans} fontWeight={600} fontSize={30} fill={P.soft}>{m}</text></g>
										))}
										{/* cut-off 31 Dec, exams Mar–Aug */}
										<path d="M745 60 V240" stroke={P.ink} strokeWidth={8} />
										<text x={745} y={45} textAnchor="middle" fontFamily={FT.sans} fontWeight={700} fontSize={34} fill={P.ink}>31 Dec: cut-off</text>
										<rect x={1130} y={95} width={440} height={40} rx={10} fill={P.F} opacity={0.7 * p('N020', 1, 30)} />
										<text x={1350} y={124} textAnchor="middle" fontFamily={FT.sans} fontWeight={700} fontSize={28} fill={P.ink} opacity={p('N020', 1, 30)}>exams Mar–Aug</text>
										<path d={`M1130 ${270} C 1000 290, 850 290, 760 255`} stroke={P.ink} strokeWidth={4} fill="none" strokeDasharray="10 10" opacity={p('N020', 1, 40)} />
									</svg>
								</Pop>
								<Pop x={200} y={600} p={p('N021', 0)}><InfoCard w={720} size={40}>Sep–Feb exam → rules up to <b>30 June</b></InfoCard></Pop>
								<Pop x={1000} y={600} p={p('N022', 0)}><InfoCard tone="ink" w={720} size={40}>May/June 2027 exam<span style={{opacity: tw(f, at('N022', 'stood') - 8, at('N022', 'stood') + 12)}}> → rules as at <b>31 Dec 2026</b></span></InfoCard></Pop>
								<Pop x={1000} y={800} p={p('N023', 0)}><Tag2 size={38} bg="#FFF4C9">announced before, starts later → "issued, coming"</Tag2></Pop>
							</>
						);
					}}
				</Scene>

				{/* ---------------- Chapter 2 · What the syllabus covers ---------------- */}
				<Scene a={S('N024')} b={S('N027')}>
					{(f) => {
						const mapIn = tw(f, sk('N025', 0) - 6, sk('N025', 0) + 20);
						return (
							<>
								<div style={{opacity: 1 - mapIn}}>
									<Pop x={960} y={380} p={p('N024', 1)} center>
										<div style={{display: 'flex', alignItems: 'center', gap: 26}}>
											{[['4', 'modules'], ['units', 'like chapters'], ['topics', 'in each unit']].map(([a, b], i) => (
												<React.Fragment key={a}>
													{i ? <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 70, color: P.soft, opacity: tw(f, sk('N024', 2) + i * 20, sk('N024', 2) + 16 + i * 20)}}>→</div> : null}
													<div style={{width: 330, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 20, padding: '20px 10px', textAlign: 'center', opacity: tw(f, sk('N024', i ? 2 : 1) + i * 20, sk('N024', i ? 2 : 1) + 16 + i * 20)}}>
														<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 60, color: P.ink}}>{a}</div>
														<div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 42, color: P.soft}}>{b}</div>
													</div>
												</React.Fragment>
											))}
										</div>
									</Pop>
								</div>
								<div style={{opacity: mapIn}}>
									<FourMap o={[tw(f, at('N025', 'counter') - 20, at('N025', 'counter') + 10), tw(f, at('N026', 'dangers') - 14, at('N026', 'dangers') + 14), tw(f, at('N026', 'treasury') - 14, at('N026', 'treasury') + 14), tw(f, at('N026', 'balance') - 14, at('N026', 'balance') + 14)]}
										glow={[glowOf(f, ['counter'], S('N025')), glowOf(f, ['dangers'], S('N026')), glowOf(f, ['treasury'], S('N026')), glowOf(f, ['balance'], S('N026'))]} />
								</div>
							</>
						);
					}}
				</Scene>
				<Scene a={S('N027')} b={S('N034')}>
					{(f) => <ModulePage i={0} o={1} pic={<div style={{opacity: tw(f, at('N027', 'money') - 8, at('N027', 'money') + 12)}}><ShipPic p={tw(f, S('N028'), E('N029'))} /></div>} items={[
						{t: 'Exchange rates & forex sums', p: tw(f, at('N029', 'exchange') - 8, at('N029', 'exchange') + 12)},
						{t: 'Export & import finance', p: tw(f, at('N029', 'finances') - 8, at('N029', 'finances') + 12)},
						{t: 'Letters of credit (a bank’s promise to pay)', p: p('N030', 0)},
						{t: 'ECGC: cover if a foreign buyer never pays', p: tw(f, at('N030', 'insurance') - 8, at('N030', 'insurance') + 12)},
						{t: 'Money residents send abroad: a yearly limit', p: p('N031', 0), g: fr(sk('N031', 0))},
						{t: '= LRS, the Liberalised Remittance Scheme', p: tw(f, at('N031', 'called') - 8, at('N031', 'called') + 12), g: fr(at('N031', 'called'))},
						{t: 'NRI accounts', p: p('N032', 0), g: fr(sk('N032', 0))},
						{t: 'Correspondent banks: links with banks abroad', p: tw(f, at('N032', 'links') - 8, at('N032', 'links') + 12), g: fr(at('N032', 'links'))},
						{t: 'smaller units:', p: p('N033', 0)},
						{t: 'ECB, foreign investment, regulators, GIFT City, technology', p: tw(f, at('N033', 'foreign') - 8, at('N033', 'foreign') + 12)},
					]} />}
				</Scene>
				<Scene a={S('N034')} b={S('N042')}>
					{(f) => <ModulePage i={1} o={1} pic={<div style={{opacity: p('N035', 0)}}><ShieldPic /></div>} items={[
						{t: 'Basel rules: own money kept against risks', p: p('N036', 0)},
						{t: 'Capital adequacy: is it enough?', p: p('N037', 0)},
						{t: '→ those sums come in every exam', p: p('N037', 1), g: glowOf(f, ['every'], S('N037'), E('N037'))},
						{t: 'Market risk: prices that move', p: p('N038', 1), g: fr(sk('N038', 1))},
						{t: 'Credit risk: borrowers who don’t pay', p: p('N038', 2), g: fr(sk('N038', 2))},
						{t: 'Operational risk: failed processes, people', p: p('N039', 0)},
						{t: '· systems, events outside the bank', p: tw(f, at('N039', 'systems') - 8, at('N039', 'systems') + 12)},
						{t: 'Liquidity', p: p('N040', 0)},
						{t: '→ cash on the day it needs it?', p: tw(f, at('N040', 'will') - 8, at('N040', 'will') + 12)},
						{t: 'Basel tests: LCR (30 days)', p: tw(f, at('N041', 'next') - 8, at('N041', 'next') + 12), g: fr(at('N041', 'next'))},
						{t: '· NSFR (the coming year)', p: tw(f, at('N041', 'coming') - 8, at('N041', 'coming') + 12), g: fr(at('N041', 'coming'))},
					]} />}
				</Scene>
				<Scene a={S('N042')} b={S('N047')}>
					{(f) => <ModulePage i={2} o={1} pic={<div style={{opacity: tw(f, at('N042', 'desk') - 8, at('N042', 'desk') + 12)}}><DeskPic /></div>} items={[
						{t: 'T-Bills · government bonds (G-secs)', p: tw(f, at('N043', 'treasury') - 8, at('N043', 'treasury') + 12), g: fr(at('N043', 'treasury'))},
						{t: 'Money market: short loans between banks', p: tw(f, at('N043', 'short') - 8, at('N043', 'short') + 12), g: fr(at('N043', 'short'))},
						{t: 'Raising money abroad: shares or loans', p: tw(f, at('N043', 'abroad') - 8, at('N043', 'abroad') + 12), g: fr(at('N043', 'abroad'))},
						{t: 'CRR, SLR: reserves kept with RBI', p: p('N044', 0)},
						{t: 'RBI’s daily window (LAF): borrow or park', p: tw(f, at('N044', 'daily') - 8, at('N044', 'daily') + 12)},
						{t: 'Payment systems', p: p('N045', 0)},
						{t: 'Bond risk: prices fall when rates rise', p: p('N046', 0)},
						{t: 'Derivatives: lock a price in advance', p: tw(f, at('N046', 'derivatives') - 8, at('N046', 'derivatives') + 12)},
					]} />}
				</Scene>
				<Scene a={S('N047')} b={S('N052')}>
					{(f) => <ModulePage i={3} o={1} pic={<ShelvesPic />} items={[
						{t: 'NPA and provisioning: the biggest topic', p: p('N048', 0), g: glowOf(f, ['bad', 'performing'], S('N048'), E('N048'))},
						{t: 'Capital · liquidity · interest-rate risk, again', p: p('N049', 0)},
						{t: 'B asked: what can go wrong?', p: p('N050', 0)},
						{t: 'D asks: how does the balance sheet handle it?', p: tw(f, at('N050', 'asks') - 8, at('N050', 'asks') + 12)},
						{t: 'RAROC and profit planning', p: p('N051', 0)},
						{t: '→ return earned for the risk taken', p: tw(f, at('N051', 'how') - 8, at('N051', 'how') + 12)},
					]} />}
				</Scene>
				<Scene a={S('N052')} b={S('N055')}>
					{(f) => {
						const chk = tw(f, S('N053') - 6, S('N053') + 18);
						return (
							<>
								<div style={{opacity: 1 - 0.85 * chk * (1 - tw(f, S('N054') - 6, S('N054') + 18))}}>
									<FourMap o={mods4(1)} glow={[glowOf(f, ['module'], S('N054'), E('N054') + 30), 0, 0, 0]} lit={f >= S('N054') - 6 ? 0 : undefined} />
								</div>
								<Pop x={960} y={870} p={p('N052', 0)} q={out(S('N053'))} center><Tag2 size={46} bg={P.ink} color="#fff">4 modules<span style={{opacity: tw(f, at('N052', 'units') - 8, at('N052', 'units') + 12)}}> · 31 units</span><span style={{opacity: tw(f, at('N052', 'topics') - 8, at('N052', 'topics') + 12)}}> · 195 topics</span></Tag2></Pop>
								<Pop x={960} y={140} p={p('N052', 1)} q={out(S('N053'))} center><Hand size={84} color={P.ok}>every one taught in this course ✓</Hand></Pop>
								<Pop x={960} y={380} p={p('N053', 1)} q={out(S('N054'))} center><InfoCard title="QUICK CHECK" w={1300} size={56}>A loan to buy raw material<span style={{opacity: tw(f, at('N053', 'pack') - 8, at('N053', 'pack') + 12)}}> and pack goods before shipping</span><span style={{opacity: tw(f, at('N053', 'which') - 8, at('N053', 'which') + 12)}}>: which module?</span></InfoCard></Pop>
								{f >= E('N053') - 10 && f < S('N054') + 10 ? <PauseCard f={f} a={E('N053')} n={hold('N053')} text="Pause. Answer first." /> : null}
								<Pop x={960} y={870} p={p('N054', 0)} center><Tag2 size={46} border={P.ok}>Module A ✓ · export finance</Tag2></Pop>
								<Pop x={960} y={140} p={tw(f, at('N054', 'later') - 8, at('N054', 'later') + 12)} center><Hand size={84}>later lesson: "packing credit"</Hand></Pop>
							</>
						);
					}}
				</Scene>

				{/* ---------------- Chapter 3 · Where the marks are ---------------- */}
				<Scene a={S('N055')} b={S('N060')}>
					{(f) => {
						const exams = ['Jun 23', 'Dec 23', 'Jun 24', 'Dec 24', 'Jun 25', 'Dec 25', 'Jun 26'];
						const barsA = tw(f, sk('N058', 0) - 6, sk('N058', 0) + 30), barsC = tw(f, sk('N059', 0) - 6, sk('N059', 0) + 30);
						return (
							<>
								<Pop x={160} y={200} p={p('N056', 1)}>
									<div style={{display: 'flex', gap: 14}}>
										{exams.map((e, i) => (
											<div key={e} style={{width: 110, textAlign: 'center', opacity: tw(f, sk('N056', 1) + i * 6, sk('N056', 1) + 12 + i * 6)}}>
												<svg width={110} height={130} viewBox="0 0 110 130"><rect x={14} y={6} width={82} height={110} rx={8} fill="#fff" {...INK} strokeWidth={4} />{[0, 1, 2, 3].map((k) => <rect key={k} x={26} y={24 + k * 22} width={58 - k * 8} height={9} rx={4} fill={P.grid} />)}</svg>
												<div style={{fontFamily: FT.sans, fontWeight: 600, fontSize: 26, color: P.soft}}>{e}</div>
											</div>
										))}
									</div>
								</Pop>
								<Pop x={160} y={430} p={p('N057', 0)}>
									<div style={{width: 820, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 20, padding: '20px 28px'}}>
										<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 100, color: P.ink, lineHeight: 1}}>453</div>
										<div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 48, color: P.soft}}>recalled questions</div>
									</div>
								</Pop>
								{/* recalled share per module */}
								<Pop x={1100} y={190} p={tw(f, sk('N058', 0) - 10, sk('N058', 0) + 10)}>
									<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 28, letterSpacing: 3, color: P.soft, marginBottom: 14}}>SHARE OF WHAT PEOPLE REMEMBERED</div>
									{MODS.map((m, i) => {
										const g = i < 2 ? barsA : barsC;
										return (
											<div key={m.k} style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 26, opacity: Math.max(0.15, g)}}>
												<Badge i={i} size={64} />
												<div style={{width: 520 * (m.pct / 40) * g, height: 56, background: m.col, border: `3px solid ${P.ink}`, borderRadius: 10}} />
												<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 44, color: P.ink}}>{Math.round(m.pct * g)}%</div>
											</div>
										);
									})}
								</Pop>
								<Pop x={160} y={680} p={p('N057', 1)} q={out(S('N058'))}><Hand size={70} color={P.ok}>each matched to the syllabus ✓</Hand></Pop>
								<Pop x={1080} y={232} p={tw(f, at('N058', 'together') - 6, at('N058', 'together') + 14)} q={out(S('N059'))}><div style={{width: 760, height: 190, border: `6px solid ${P.gold}`, borderRadius: 20}} /></Pop>
								<Pop x={1100} y={720} p={tw(f, at('N058', 'together') - 6, at('N058', 'together') + 14)} q={out(S('N059'))}><Hand size={70}>A + B ≈ three quarters</Hand></Pop>
								<Pop x={1080} y={410} p={tw(f, at('N059', 'with') - 6, at('N059', 'with') + 14)}><div style={{width: 760, height: 100, border: `6px solid ${P.gold}`, borderRadius: 20}} /></Pop>
								<Pop x={1100} y={720} p={tw(f, at('N059', 'with') - 6, at('N059', 'with') + 14)}><Hand size={70}>Treasury ≈ one sixth</Hand></Pop>
							</>
						);
					}}
				</Scene>
				<Scene a={S('N060')} b={S('N064')}>
					{(f) => {
						const fill = tw(f, sk('N062', 0), sk('N062', 0) + 50, (x) => x);
						return (
							<>
								<TrapNote x={160} y={170} w={760} p={p('N060', 1)} title="CAREFUL">Remembered share <span style={{opacity: tw(f, at('N060', 'not') - 8, at('N060', 'not') + 12), color: P.risk, fontSize: 72}}>≠ marks</span></TrapNote>
								<Pop x={1150} y={330} p={tw(f, at('N060', 'not') - 8, at('N060', 'not') + 12)} q={out(S('N061'))}><Hand size={110} color={P.risk}>memory ≠ marks</Hand></Pop>
								<Pop x={160} y={460} p={p('N061', 0)}><InfoCard w={760} size={38} title="CROSS-CHECK">one full paper, rebuilt from memories of the Dec 2025 exam · 100 questions</InfoCard></Pop>
								<Pop x={1060} y={180} p={tw(f, at('N061', 'rebuilt') - 8, at('N061', 'rebuilt') + 12)}>
									<div style={{display: 'grid', gridTemplateColumns: 'repeat(10, 58px)', gap: 8}}>
										{[...Array(100)].map((_, i) => <div key={i} style={{width: 58, height: 58, borderRadius: 8, border: `2px solid ${P.ink}`, background: i < Math.round(27 * fill) ? P.Cc : '#fff'}} />)}
									</div>
								</Pop>
								<Pop x={1060} y={860} p={p('N062', 0)}><Tag2 size={44}>Treasury: <b>27 / 100</b> · memory said ≈ 16%</Tag2></Pop>
								<Pop x={160} y={640} p={tw(f, at('N062', 'most') - 8, at('N062', 'most') + 12)} q={out(sk('N062', 2))}><Hand size={60}>most of them plain theory</Hand></Pop>
								<Pop x={160} y={700} p={p('N062', 2)}><Hand size={60}>more than a quarter, not one sixth</Hand></Pop>
								<Pop x={300} y={790} p={p('N063', 0)}>
									<div style={{display: 'flex', alignItems: 'center', gap: 24}}>
										<div style={{borderRadius: '50%', boxShadow: `0 0 0 8px ${P.risk}`, padding: 8}}><Badge i={2} size={110} /></div>
										<Hand size={64} color={P.risk}>don't skip it</Hand>
									</div>
								</Pop>
							</>
						);
					}}
				</Scene>
				<Scene a={S('N064')} b={S('N071')}>
					{(f) => {
						const groups: [number, string[], string, number][] = [
							[0, ['forex sums', 'letters of credit', 'export/import finance', 'NRI accounts', 'LRS'], 'N066', at('N066', 'forex')],
							[1, ['capital adequacy sums', 'kinds of risk', 'Basel', 'credit risk'], 'N067', at('N067', 'capital')],
							[2, ['bond risk sums', 'treasury products'], 'N068', at('N068', 'bond')],
							[3, ['NPA & provisioning'], 'N068', at('N068', 'bad')],
						];
						const WD: Record<string, [string, string]> = {'letters of credit': ['N066', 'letters'], 'export/import finance': ['N066', 'export'], 'NRI accounts': ['N066', 'accounts'], 'LRS': ['N066', 'remittance'], 'kinds of risk': ['N067', 'kinds'], 'Basel': ['N067', 'basel'], 'credit risk': ['N067', 'credit'], 'treasury products': ['N068', 'treasury']};
						const chipAt = (t: string, t0: number) => WD[t] ? at(WD[t][0], WD[t][1]) : t0;
						const sums = ['forex sums', 'capital adequacy sums', 'bond risk sums'];
						const star = ['forex sums', 'capital adequacy sums'];
						const sumG = tw(f, sk('N069', 0) - 6, sk('N069', 0) + 16), starG = tw(f, at('N069', 'forex') - 6, at('N069', 'forex') + 16);
						const shelfDim = tw(f, S('N065') - 6, S('N065') + 18);
						return (
							<>
								<div style={{position: 'absolute', left: 150, top: 170, display: 'flex', gap: 20}}>
									{['Must master', 'Know well', 'Know the basics'].map((t, i) => (
										<div key={t} style={{width: 330, padding: '12px 0', textAlign: 'center', background: i === 0 ? P.ink : '#fff', color: i === 0 ? '#fff' : P.ink, border: `4px solid ${P.ink}`, borderRadius: 16, fontFamily: FT.sans, fontWeight: 700, fontSize: 40, opacity: tw(f, at('N064', ['must', 'well', 'basics'][i]) - 8, at('N064', ['must', 'well', 'basics'][i]) + 10) * (i === 0 ? 1 : 1 - 0.6 * shelfDim)}}>{t}</div>
									))}
								</div>
								<Pop x={1250} y={170} p={p('N065', 0)}><Tag2 size={46} bg={P.ink} color="#fff">12 topics · almost every exam</Tag2></Pop>
								{groups.map(([i, items, id, t0], g) => (
									<div key={g} style={{position: 'absolute', left: 150, top: 300 + g * 135, display: 'flex', alignItems: 'center', gap: 16, opacity: g === 3 ? tw(f, at('N068', 'module', 0.6, 2) - 6, at('N068', 'module', 0.6, 2) + 12) : p(id, 0)}}>
										<Badge i={i} size={70} />
										<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 52, color: '#fff', background: P.ink, width: 76, height: 76, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{items.length}</div>
										{items.map((t, k) => {
											const isSum = sums.includes(t), isStar = star.includes(t);
											const ca = chipAt(t, t0); const fresh = tw(f, ca - 4, ca + 6) * (1 - tw(f, ca + 30, ca + 50));
											const hi = Math.max(isStar ? starG : isSum ? sumG * (1 - 0.5 * starG) : 0, fresh);
											return (
												<div key={t} style={{fontFamily: FT.sans, fontWeight: 600, fontSize: 38, color: P.ink, background: fresh > 0.3 ? '#FFF4D6' : '#fff', border: `3px solid ${P.ink}`, borderRadius: 12, padding: '10px 18px', boxShadow: `0 0 0 ${14 * hi}px rgba(242,179,61,${0.85 * hi})`, opacity: tw(f, chipAt(t, t0) - 8, chipAt(t, t0) + 10) * (f > S('N069') - 6 && !isSum ? 0.45 : 1)}}>
													{t}{isStar && starG > 0.5 ? <span style={{marginLeft: 10, fontWeight: 700}}>7/7</span> : null}
												</div>
											);
										})}
									</div>
								))}
								<Pop x={1500} y={560} p={p('N069', 1)} q={out(S('N070'))} center><div style={{border: `6px solid ${P.gold}`, borderRadius: 20, padding: '10px 30px', background: '#fff', fontFamily: FT.sans, fontWeight: 700, fontSize: 70}}>7 / 7 exams</div></Pop>
								<Pop x={960} y={870} p={p('N070', 0)} center><Tag2 size={44} bg="#FFF4C9">sums seen in 7 of 7 exams: forex · capital adequacy</Tag2></Pop>
							</>
						);
					}}
				</Scene>
				<Scene a={S('N071')} b={S('N074')}>
					{(f) => {
						const g = tw(f, sk('N071', 1) - 6, sk('N071', 1) + 40);
						return (
							<>
								<Pop x={960} y={250} p={p('N071', 1)} center>
									<div style={{width: 1500}}>
										<div style={{display: 'flex', height: 130, border: `5px solid ${P.ink}`, borderRadius: 18, overflow: 'hidden'}}>
											<div style={{width: `${65 * g}%`, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 52, color: P.ink, borderRight: `5px solid ${P.ink}`}}>theory ≈ 60–70%</div>
											<div style={{flex: 1, background: P.Cc, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 52, color: P.ink, opacity: g}}>sums ≈ 30–40%</div>
										</div>
										<div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 44, color: P.soft, marginTop: 10}}>as candidates report it</div>
									</div>
								</Pop>
								<Pop x={960} y={500} p={p('N072', 0)} center><Hand size={64}>some sittings: close to half were sums or cases</Hand></Pop>
								<Pop x={400} y={580} p={p('N073', 0)}><Hand size={80}>theory alone ✗</Hand></Pop>
								<Pop x={1080} y={580} p={tw(f, at('N073', 'sums') - 8, at('N073', 'sums') + 12)}><Hand size={80}>sums alone ✗</Hand></Pop>
								<Pop x={960} y={720} p={tw(f, at('N073', 'sums') - 8, at('N073', 'sums') + 12)} center>
									<div style={{border: `6px solid ${P.ink}`, borderRadius: 18, padding: '12px 46px', fontFamily: FT.sans, fontWeight: 700, fontSize: 78, color: P.ink, background: '#fff', boxShadow: `8px 8px 0 ${P.gold}`}}>Theory + sums</div>
								</Pop>
							</>
						);
					}}
				</Scene>

				{/* ---------------- Chapter 4 · Your calculator ---------------- */}
				<Scene a={S('N074')} b={S('N080')}>
					{(f) => (
						<>
							<Pop x={180} y={200} p={p('N074', 0)}><Calc screen="0." s={1.05} /></Pop>
							<Pop x={720} y={200} p={p('N075', 0)} q={out(S('N079'))}><InfoCard w={1000} size={42} title="IIBF ALLOWS">a basic battery calculator · up to 8 functions · 12 digits at most</InfoCard></Pop>
							<Pop x={720} y={420} p={p('N076', 0)} q={out(S('N079'))}>
								<div style={{display: 'flex', gap: 14}}>
									{['+', '−', '×', '÷', '%', '√', 'Tax+', 'Tax−'].map((k, i) => (
										<div key={k} style={{width: 108, height: 84, background: '#E4D8BD', border: `3px solid ${P.ink}`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: k.length > 2 ? 28 : 44, opacity: tw(f, sk('N076', 0) + i * 6, sk('N076', 0) + 10 + i * 6)}}>{k}</div>
									))}
								</div>
							</Pop>
							<TrapNote x={720} y={560} w={1000} p={Math.min(p('N077', 0), out(S('N079')))} title="UNFAIR MEANS">Scientific calculator ✗ <span style={{opacity: tw(f, at('N077', 'even') - 8, at('N077', 'even') + 12)}}>even for basic keys</span></TrapNote>
							<TrapNote x={740} y={760} w={1000} p={Math.min(p('N078', 0), out(S('N079')))} title="UNFAIR MEANS">Phone in the hall ✗ <span style={{opacity: p('N078', 1)}}>even switched off</span></TrapNote>
							<Pop x={760} y={360} p={p('N079', 0)}>
								<div style={{display: 'flex', alignItems: 'center', gap: 40, background: '#fff', padding: '24px 40px', borderRadius: 20, border: `4px solid ${P.ink}`}}>
									<div style={{textAlign: 'center'}}><div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 44}}>practise on</div><div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 52, color: P.ok}}>your exam calculator ✓</div></div>
									<div style={{position: 'relative'}}>
										<svg width={140} height={240} viewBox="0 0 140 240"><rect x={6} y={6} width={128} height={228} rx={20} fill="#fff" {...INK} /><rect x={20} y={30} width={100} height={170} rx={6} fill="#C9D6E0" /></svg>
										<svg width={140} height={240} style={{position: 'absolute', left: 0, top: 0}}><path d="M10 20 L130 220 M130 20 L10 220" stroke={P.risk} strokeWidth={12} strokeLinecap="round" /></svg>
									</div>
								</div>
							</Pop>
						</>
					)}
				</Scene>
				<Scene a={S('N080')} b={S('N087')}>
					{(f) => {
						// the screen follows the keys as the voice says them
						const pw = [sk('N081', 0), at('N081', 'multiplied'), at('N081', 'four', 0.7), at('N081', 'over', 0.9)];
						const vals = ['1.05', '1.1025', '1.157625', '1.21550625'];
						let screen = '1.05';
						let press: string | undefined;
						if (f < S('N084')) {
							pw.forEach((t, i) => { if (f >= t) screen = vals[i]; });
							const sc = [sk('N082', 0), at('N082', 'multiply'), at('N082', 'equals'), at('N082', 'three'), at('N082', 'since')];
							if (f >= sc[0]) screen = '1.05';
							if (f >= sc[1]) press = '×';
							if (f >= sc[2]) { press = '='; screen = '1.1025'; }
							if (f >= sc[2] + 12) screen = '1.157625';
							if (f >= sc[2] + 24) screen = '1.21550625';
							if (f >= sc[4]) press = undefined;
							if (f >= sk('N083', 0)) screen = '1.21550625';
						} else {
							screen = '85.20';
							if (f >= at('N085', 'multiplier') - 4) press = '×';
							if (f >= sk('N086', 0) + 30) { press = '='; screen = '85.2852'; }
						}
						const second = tw(f, S('N084') - 6, S('N084') + 18);
						return (
							<>
								<Pop x={180} y={200} p={p('N080', 0)}><Calc screen={screen} press={press} s={1.05} /></Pop>
								<div style={{opacity: 1 - second}}>
									<Pop x={720} y={220} p={p('N080', 1)}><div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 40, letterSpacing: 3, color: P.soft}}>HABIT 1 · POWERS</div><div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 110, color: P.ink, opacity: tw(f, at('N080', 'interest') - 8, at('N080', 'interest') + 12)}}>1.05<sup style={{fontSize: 60}}>4</sup> = ?</div><div style={{opacity: tw(f, at('N080', 'interest') - 8, at('N080', 'interest') + 12)}}><Hand size={50} color={P.soft}>interest: 4 years at 5%</Hand></div></Pop>
									<Pop x={720} y={540} p={p('N081', 0)}><div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 46, color: P.ink}}>1.05 × 1.05 × 1.05 × 1.05</div></Pop>
									<Pop x={720} y={640} p={tw(f, at('N082', 'multiply') - 24, at('N082', 'multiply') - 4)}><div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 64, color: P.ink}}>1.05 × = = =</div></Pop>
									<Pop x={720} y={730} p={tw(f, at('N082', 'since') - 8, at('N082', 'since') + 12)} q={out(S('N083'))}><Hand size={64} color={P.soft}>the first 1.05 is already typed</Hand></Pop>
									<Pop x={720} y={760} p={p('N083', 0)}><Tag2 size={46} border={P.ok}>1.21550625 → your calculator has the shortcut ✓</Tag2></Pop>
								</div>
								<div style={{opacity: second}}>
									<Pop x={720} y={220} p={p('N084', 0)}><div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 40, letterSpacing: 3, color: P.soft}}>HABIT 2 · MARGINS</div><div style={{opacity: tw(f, at('N084', 'bank') - 8, at('N084', 'bank') + 12)}}><Hand size={60}>a bank adds its small charge to a rate</Hand></div></Pop>
									<Pop x={720} y={430} p={p('N085', 0)}><TrapNote x={0} y={0} w={1000} title="CAREFUL">the % key differs between calculators</TrapNote></Pop>
									<Pop x={720} y={650} p={p('N086', 0)}><div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 50, color: P.ink}}>+0.1% → × 1.001</div><div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 40, color: P.soft, marginTop: 8}}>85.20 × 1.001 = 85.2852</div></Pop>
								</div>
							</>
						);
					}}
				</Scene>

				{/* ---------------- Chapter 5 · How to use this course ---------------- */}
				<Scene a={S('N087')} b={S('N092')}>
					{(f) => {
						const top = tw(f, S('N090') - 6, S('N090') + 20);
						return (
							<>
								<div style={{position: 'absolute', left: 0, top: 0, width: 1920, transform: `translateY(${-60 * top}px) scale(${1 - 0.2 * top})`, transformOrigin: '50% 20%'}}>
									{MODS.map((m, i) => (
										<Pop key={m.k} x={170 + i * 420} y={240} p={tw(f, sk('N087', 2) + i * 8, sk('N087', 2) + 20 + i * 8)}>
											<div style={{width: 330, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 18, padding: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, boxShadow: `0 0 0 ${10 * glowOf(f, [m.k.toLowerCase()], S('N088'), E('N088'))}px rgba(242,179,61,0.8)`}}>
												<svg width={200} height={110} viewBox="0 0 200 110"><rect x={4} y={4} width={192} height={102} rx={14} fill="#3A4656" stroke={P.ink} strokeWidth={4} /><path d="M86 34 L122 55 L86 76 Z" fill="#fff" /></svg>
												<div style={{display: 'flex', alignItems: 'center', gap: 12}}><Badge i={i} size={52} /><span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 32}}>playlist</span></div>
											</div>
										</Pop>
									))}
									<svg width={1920} height={600} style={{position: 'absolute', left: 0, top: 0}}>
										{[0, 1, 2].map((i) => <path key={i} d={`M${510 + i * 420} 330 H${580 + i * 420}`} stroke={P.ink} strokeWidth={8} markerEnd="url(#ar)" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tw(f, sk('N088', 1) + i * 12, sk('N088', 1) + 20 + i * 12)} />)}
										<defs><marker id="ar" markerWidth={8} markerHeight={8} refX={4} refY={4} orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill={P.ink} /></marker></defs>
									</svg>
									<Pop x={1440} y={500} p={tw(f, at('N089', 'brings') - 8, at('N089', 'brings') + 12)}><Hand size={52}>D brings it all together</Hand></Pop>
								</div>
								<Pop x={960} y={560} p={p('N090', 0)} center>
									<div style={{display: 'flex', gap: 30, alignItems: 'center'}}>
										{['a real situation at a bank', 'the rule as the answer', 'every sum, with the keys'].map((t, i) => (
											<React.Fragment key={t}>
												{i ? <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 60, color: P.soft}}>→</span> : null}
												<div style={{width: 420, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 18, padding: '18px 14px', textAlign: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 38, opacity: tw(f, at('N090', ['situation', 'rule', 'works'][i]) - 8, at('N090', ['situation', 'rule', 'works'][i]) + 12)}}>{t}</div>
											</React.Fragment>
										))}
									</div>
								</Pop>
								<Pop x={960} y={720} p={p('N091', 0)} center style={{whiteSpace: 'nowrap'}}>
									<div style={{textAlign: 'center'}}>
										<Hand size={58} color={P.soft}>pause · answer first<span style={{opacity: tw(f, at('N091', 'loud') - 8, at('N091', 'loud') + 12)}}> · out loud</span></Hand>
										<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 64, color: P.ink, marginTop: 6}}><span style={{opacity: p('N091', 1)}}>Watching is not studying. </span><span style={{background: `linear-gradient(transparent 60%, rgba(242,179,61,${0.7 * p('N091', 2)}) 60%)`}}>Answering is.</span></div>
									</div>
								</Pop>
							</>
						);
					}}
				</Scene>
				<Scene a={S('N092')} b={S('N094')}>{() => <Check q="N092" a="N093" ask="Exam in June 2027" ask2={['up', ' → rules up to which date?']} ans="31 December 2026" />}</Scene>
				<Scene a={S('N094')} b={S('N096')}>{() => <Check q="N094" a="N095" ask="All 5 papers in one attempt" ask2={['score', ' · 47 in BFM → pass?']} ans="Yes: ≥ 45 here" ans2={['long', ' + 50% average across all 5']} />}</Scene>
				<Scene a={S('N096')} b={S('N098')}>{() => <Check q="N096" a="N097" ask="Which two sums came in all 7 exams?" ans="Forex sums · capital adequacy sums" />}</Scene>

				{/* ---------------- Close ---------------- */}
				<Scene a={S('N098')} b={TOTAL}>
					{(f) => {
						const mapIn = tw(f, S('N103') - 6, S('N103') + 30);
						return (
							<>
								<div style={{opacity: 1 - mapIn}}>
									<Fig x={250} y={420} s={1.1} color="#B8A27A" o={p('N098', 0) * out(S('N100'))} label="Kiran" />
									<Pop x={620} y={250} p={p('N099', 0)} q={out(S('N100'))}>
										<InfoCard w={1100} size={48} title="YOUR PLAN">
											<div>1 · the 12 must-master topics first</div>
											<div style={{opacity: tw(f, at('N099', 'treasury') - 6, at('N099', 'treasury') + 12)}}>2 · give Treasury its due</div>
											<div style={{opacity: tw(f, at('N099', 'practise') - 6, at('N099', 'practise') + 12)}}>3 · theory and sums together</div>
										</InfoCard>
									</Pop>
									<Pop x={360} y={230} p={p('N100', 0)} q={out(S('N101'))}><Calc screen="0." s={0.9} /></Pop>
									<Pop x={900} y={300} p={p('N100', 0)} q={out(S('N101'))}><InfoCard title="BEFORE NEXT CLASS" w={860} size={52}>Find the basic calculator you will carry to the exam.<span style={{opacity: tw(f, at('N100', 'use') - 8, at('N100', 'use') + 12)}}> Use it for every sum.</span></InfoCard></Pop>
									<Pop x={960} y={300} p={p('N101', 0)} q={out(S('N102'))} center><InfoCard tone="ink" title="NEXT CLASS · MODULE A" w={1200} size={56}>The forex market<span style={{opacity: tw(f, at('N101', 'who') - 8, at('N101', 'who') + 12)}}>: who trades in it, and why a rate moves at all</span></InfoCard></Pop>
									<Pop x={960} y={360} p={p('N102', 0)} q={out(S('N103'))} center>
										<div style={{background: '#C4302B', color: '#fff', borderRadius: 18, padding: '22px 60px', fontFamily: FT.sans, fontWeight: 700, fontSize: 72, boxShadow: '8px 8px 0 rgba(31,42,55,0.2)'}}>SUBSCRIBE</div>
									</Pop>
								</div>
								<div style={{opacity: mapIn}}>
									<FourMap o={mods4(1)} glow={mods4(0.6 * mapIn)} sub={['A · 39% recalled', 'B · 35%', 'C · 27/100 in a full paper', 'D · NPA first']} />
								</div>
							</>
						);
					}}
				</Scene>
			</AbsoluteFill> : null}
			{!layer || layer === 'notes' ? <Notes f={f} /> : null}
			{!layer || layer === 'notes' ? (
				<>
					<ChapterStrip f={f} from={sk('N009', 0)} n={1} title="The paper" />
					<ChapterStrip f={f} from={sk('N024', 0)} n={2} title="What the syllabus covers" />
					<ChapterStrip f={f} from={sk('N055', 0)} n={3} title="Where the marks are" />
					<ChapterStrip f={f} from={sk('N074', 0)} n={4} title="Your calculator" />
					<ChapterStrip f={f} from={sk('N087', 0)} n={5} title="How to use this course" />
				</>
			) : null}
			{!layer || layer === 'caption' ? <Captions f={f} /> : null}
			{!layer ? <Audio src={staticFile((tl as unknown as {voice: string}).voice)} /> : null}
		</Root>
	);
};
