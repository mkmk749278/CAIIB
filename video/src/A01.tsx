// A01 · "Which side of the counter?" · Class Edition (script c9.2 + pq1, LOCKED).
// Theme 5 (Midnight Navy & Gold) + Theme 7 (Blueprint for working sums & closing map),
// strictly >= 48 px typography (>= 80 px Caveat <= 4 words), zero oscillating sway,
// pure frame-deterministic motion, PauseCard on all 44 holds, ChapterStrip on all 3 chapters.
import React from 'react';
import {AbsoluteFill, Audio, getInputProps, interpolate, staticFile, useCurrentFrame} from 'remotion';
import tl from './a01_lines.json';
import {tw} from './theme';
import {FT} from './kit/look';
import {Branch} from './kit/mindmap';
import {makeFlow, XF, Timeline} from './kit/flow';

const CAP: [RegExp, string][] = [
	[/thirty-first of December/gi, '31 December'],
	[/June twenty twenty-six/gi, 'June 2026'],
	[/June twenty twenty-three/gi, 'June 2023'],
	[/twenty Aug twenty twenty-six/gi, '20 Aug 2026'],
	[/eighteen thousand dollars/gi, '$18,000'],
	[/eighteen thousand dollar/gi, '$18,000'],
	[/eighteen thousand/gi, '18,000'],
	[/forty thousand dollar/gi, '$40,000'],
	[/forty thousand dollars/gi, '$40,000'],
	[/two thousand five hundred dollars/gi, '$2,500'],
	[/five thousand dollars/gi, '$5,000'],
	[/twenty-five thousand US dollars/gi, '$25,000'],
	[/twenty-five thousand dollars/gi, '$25,000'],
	[/ten thousand dollars/gi, '$10,000'],
	[/ten thousand/gi, '10,000'],
	[/eighty-five point five zero five four two/gi, '85.50542'],
	[/eighty-five point five zero five four/gi, '85.5054'],
	[/eighty-five point three five seven three/gi, '85.3573'],
	[/eighty-five point two seven one nine/gi, '85.2719'],
	[/eighty-five point six three three seven/gi, '85.6337'],
	[/eighty-five point five four eight one/gi, '85.5481'],
	[/eighty-five point four two/gi, '85.42'],
	[/eighty-five point four zero/gi, '85.40'],
	[/eighty-five forty-two/gi, '85.42'],
	[/eighty-five forty/gi, '85.40'],
	[/eighty-five thirty/gi, '85.30'],
	[/eighty-four point seven six six nine six/gi, '84.76696'],
	[/eighty-four point nine three six five/gi, '84.9365'],
	[/eighty-four point eight zero nine three/gi, '84.8093'],
	[/eighty-four point five five seven seven/gi, '84.5577'],
	[/eighty-four point six zero/gi, '84.60'],
	[/eighty-four point six four/gi, '84.64'],
	[/one point zero zero one five/gi, '1.0015'],
	[/one point zero zero one/gi, '1.001'],
	[/one point zero zero two/gi, '1.002'],
	[/point nine nine nine five/gi, '0.9995'],
	[/point nine nine eight five/gi, '0.9985'],
	[/point zero five per ?cent/gi, '0.05%'],
	[/point one five per ?cent/gi, '0.15%'],
	[/point two zero per ?cent/gi, '0.20%'],
	[/point one per ?cent/gi, '0.1%'],
	[/Fifteen lakh, thirty-nine thousand, ninety-seven rupees, twenty paise/gi, '₹15,39,097.20'],
	[/Thirty-four lakh, ten thousand, eight hundred seventy-six rupees/gi, '₹34,10,876'],
	[/Twenty-one lakh, twenty-three thousand, four hundred twelve rupees and fifty paise/gi, '₹21,23,412.50'],
	[/Eight lakh, forty-five thousand, five hundred seventy-seven rupees/gi, '₹8,45,577'],
	[/\bT-T\b/g, 'TT'],
];

const FL = makeFlow(tl as unknown as Timeline, CAP, {pen: true});
const {TOTAL, by, S, E, H, at, W0, sk, ap, glowOf, Scene, SENT} = FL;

const P = {
	bg: '#0E1A33',
	ink: '#F8F4E9',
	soft: '#B9C3D6',
	card: '#16264A',
	cardEdge: '#D4AF37',
	inr: '#2DD4BF',
	usd: '#7DB3FF',
	time: '#7C3AED',
	q: '#D4AF37',
	qInk: '#0E1A33',
	exam: '#F59E0B',
	trap: '#EF4444',
	ok: '#4ADE80',
	board: '#050A16',
	boardInk: '#F5C542',
	cap: '#07101F',
	capInk: '#F8F4E9',
	gold: '#D4AF37',
	grid: '#1A4B80',
	desk: '#1E335A',
};

const BLUE = {
	bg: '#0F3D6E',
	grid: '#1A4B80',
	ink: '#F0F7FF',
	soft: '#BFD7F0',
	card: '#134A85',
	cardEdge: '#F0F7FF',
	cap: '#082A4D',
};

const envLocal = (f: number, a: number, b: number, fade = 14) =>
	Math.min(tw(f, a, a + fade), 1 - tw(f, b - fade, b));

const blueMixAt = (f: number, ranges: [number, number][]): number => {
	let m = 0;
	for (const [a, b] of ranges) {
		const v = Math.min(tw(f, a - 10, a + 20), 1 - tw(f, b - 10, b + 20));
		if (v > m) m = v;
	}
	return m;
};

const formatCaptionText = (raw: string): string => {
	let out = raw;
	for (const [rx, rep] of CAP) out = out.replace(rx, rep);
	return out.replace(/\b([A-Z])-(?=[A-Z]\b)/g, '$1');
};

const wordCount = (s: string) => s.trim().split(/\s+/).filter((w) => /[A-Za-z0-9₹$£€%]/.test(w)).length;

const ThemePage: React.FC<{f: number; blueRanges: [number, number][]; children: React.ReactNode}> = ({f, blueRanges, children}) => {
	const bm = blueMixAt(f, blueRanges);
	return (
		<AbsoluteFill style={{background: P.bg, color: P.ink, fontFamily: FT.sans, overflow: 'hidden'}}>
			<div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 35%, rgba(212,175,55,0.08), transparent 68%)', pointerEvents: 'none'}} />
			{bm > 0.001 ? (
				<div style={{
					position: 'absolute', inset: 0, opacity: bm, pointerEvents: 'none',
					backgroundColor: BLUE.bg,
					backgroundImage: `linear-gradient(${BLUE.grid} 2px, transparent 2px), linear-gradient(90deg, ${BLUE.grid} 2px, transparent 2px)`,
					backgroundSize: '64px 64px',
				}} />
			) : null}
			{children}
		</AbsoluteFill>
	);
};

// Monotonic one-way camera push-in (scale >= 1.0, never shrinks text)
const Camera: React.FC<{f: number; a: number; b: number; zoom?: number; ox?: string; oy?: string; children: React.ReactNode}> = ({f, a, b, zoom = 1.05, ox = '50%', oy = '48%', children}) => {
	const sc = 1 + (Math.max(1, zoom) - 1) * tw(f, a, b);
	return <div style={{position: 'absolute', inset: 0, transform: `scale(${sc.toFixed(4)})`, transformOrigin: `${ox} ${oy}`}}>{children}</div>;
};

const Pop: React.FC<{x: number; y: number; p: number; q?: number; w?: number; center?: boolean; rot?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({x, y, p, q = 1, w, center, rot = 0, children, style}) => {
	const o = Math.min(p, q);
	if (o <= 0.005) return null;
	const sc = 1 + 0.03 * (1 - p);
	return (
		<div style={{position: 'absolute', left: x, top: y + 16 * (1 - p), width: w, opacity: o, transform: `${center ? 'translateX(-50%) ' : ''}rotate(${rot}deg) scale(${sc.toFixed(4)})`, ...style}}>
			{children}
		</div>
	);
};

const Captions: React.FC<{f: number; blueRanges: [number, number][]}> = ({f, blueRanges}) => {
	const lines = (tl as unknown as {lines: {id: string; text: string; start: number; dur: number}[]}).lines;
	const active = lines.find((ln) => f >= ln.start && f <= ln.start + ln.dur + 8);
	if (!active) return null;
	const fade = Math.min(tw(f, active.start, active.start + 6), 1 - tw(f, active.start + active.dur, active.start + active.dur + 8));
	if (fade <= 0.01) return null;
	const full = formatCaptionText(active.text);
	const words = full.split(/\s+/);
	const prog = interpolate(f, [active.start, active.start + Math.max(1, active.dur)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const wIdx = Math.min(words.length - 1, Math.floor(prog * words.length));
	const chunkSize = 9;
	const cStart = Math.floor(wIdx / chunkSize) * chunkSize;
	const visible = words.slice(cStart, cStart + chunkSize);
	const bm = blueMixAt(f, blueRanges);
	return (
		<div style={{
			position: 'absolute', left: 100, right: 100, bottom: 32, opacity: fade,
			background: bm > 0.5 ? BLUE.cap : P.cap,
			border: `3px solid ${bm > 0.5 ? BLUE.cardEdge : P.cardEdge}`,
			borderRadius: 20, padding: '12px 32px', textAlign: 'center',
			boxShadow: '0 8px 24px rgba(0,0,0,0.45)', pointerEvents: 'none', zIndex: 40,
		}}>
			<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 56, lineHeight: 1.18, color: P.capInk}}>
				{visible.map((w, i) => {
					const absI = cStart + i;
					return (
						<span key={absI} style={{color: absI === wIdx ? P.boardInk : P.capInk}}>
							{i > 0 ? ' ' : ''}{w}
						</span>
					);
				})}
			</div>
		</div>
	);
};

const ClassBar: React.FC<{f: number; starts: number[]}> = ({f, starts}) => {
	const cur = starts.reduce((acc, s, i) => (f >= s ? i + 1 : acc), 0);
	return (
		<div style={{position: 'absolute', left: 56, top: 18, display: 'flex', alignItems: 'center', gap: 18, zIndex: 10}}>
			<span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, letterSpacing: 1, color: P.gold}}>MODULE A · CLASS 2</span>
			<div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
				{starts.map((_, i) => (
					<div key={i} style={{
						width: 24, height: 24, borderRadius: 12,
						background: i + 1 === cur ? P.gold : i + 1 < cur ? P.ok : 'transparent',
						border: `4px solid ${i + 1 === cur ? P.gold : P.ink}`,
					}} />
				))}
			</div>
		</div>
	);
};

const ChapterStrip: React.FC<{f: number; from: number; n: number; title: string}> = ({f, from, n, title}) => {
	const o = envLocal(f, from - 6, from + 108, 16);
	if (o <= 0.01) return null;
	return (
		<div style={{position: 'absolute', left: 100, right: 100, top: 82, opacity: o, display: 'flex', justifyContent: 'center', pointerEvents: 'none', zIndex: 25}}>
			<div style={{
				display: 'inline-flex', alignItems: 'center', gap: 24, background: P.q, color: P.qInk,
				borderRadius: 999, padding: '14px 44px 14px 20px', boxShadow: '0 10px 28px rgba(0,0,0,0.45)',
			}}>
				<div style={{
					width: 76, height: 76, borderRadius: 38, background: P.qInk, color: P.q,
					fontFamily: FT.sans, fontWeight: 700, fontSize: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
				}}>
					{n}
				</div>
				<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 58, lineHeight: 1.1}}>{title}</div>
			</div>
		</div>
	);
};

const PauseCard: React.FC<{f: number; from: number; to: number; q: string; timerFrom: number; timerFrames: number}> = ({f, from, to, q, timerFrom, timerFrames}) => {
	const o = envLocal(f, from, to, 8);
	if (o <= 0.01) return null;
	const prog = interpolate(f, [timerFrom, timerFrom + Math.max(1, timerFrames)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const R = 44, L = 2 * Math.PI * R;
	return (
		<div style={{
			position: 'absolute', left: 100, right: 100, top: 82, minHeight: 152, opacity: o,
			transform: `translateY(${(1 - tw(f, from, from + 10)) * 22}px)`,
			background: P.q, color: P.qInk, border: `5px solid ${P.ink}`, borderRadius: 999,
			boxShadow: '0 12px 32px rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center',
			padding: '14px 42px 14px 24px', gap: 28, zIndex: 30,
		}}>
			<svg width={108} height={108} viewBox="0 0 110 110" style={{flexShrink: 0}}>
				<circle cx={55} cy={55} r={50} fill={P.qInk} />
				<circle cx={55} cy={55} r={R} fill="none" stroke="rgba(212,175,55,0.28)" strokeWidth={9} />
				<circle cx={55} cy={55} r={R} fill="none" stroke={P.q} strokeWidth={9} strokeDasharray={L} strokeDashoffset={L * prog} transform="rotate(-90 55 55)" strokeLinecap="round" />
				<text x={55} y={72} textAnchor="middle" fill={P.q} fontSize={54} fontWeight={700} fontFamily={FT.sans}>?</text>
			</svg>
			<div style={{flex: 1}}>
				<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, letterSpacing: 1, color: P.qInk, opacity: 0.85}}>PAUSE · YOUR ANSWER</div>
				<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 58, color: P.qInk, lineHeight: 1.12}}>{q}</div>
			</div>
		</div>
	);
};

const InfoCard: React.FC<{title?: string; tone?: 'plain' | 'ink' | 'trap' | 'ok'; w?: number; children: React.ReactNode; size?: number; glow?: number; style?: React.CSSProperties}> = ({title, tone = 'plain', w = 720, children, size = 56, glow = 0, style}) => {
	const bg = tone === 'ink' ? P.board : tone === 'trap' ? '#3B1117' : tone === 'ok' ? '#0E3326' : P.card;
	const edge = tone === 'trap' ? P.trap : tone === 'ok' ? P.ok : P.cardEdge;
	const titleBg = tone === 'trap' ? P.trap : tone === 'ok' ? P.ok : P.q;
	const titleColor = tone === 'trap' ? '#FFFFFF' : P.qInk;
	return (
		<div style={{
			width: w, background: bg, border: `5px solid ${edge}`, borderRadius: 24,
			padding: '18px 28px', color: P.ink,
			boxShadow: `0 12px 28px rgba(0,0,0,0.45), 0 0 0 ${12 * glow}px rgba(212,175,55,${0.75 * glow})`,
			...style,
		}}>
			{title ? (
				<div style={{marginBottom: 12, display: 'inline-flex', alignItems: 'center'}}>
					<span style={{background: titleBg, color: titleColor, borderRadius: 12, padding: '4px 18px', fontFamily: FT.sans, fontWeight: 700, fontSize: 48}}>
						{tone === 'trap' ? `TRAP · ${title}` : tone === 'ok' ? `✓ ${title}` : title}
					</span>
				</div>
			) : null}
			<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: Math.max(48, size), color: P.ink, lineHeight: 1.22}}>
				{children}
			</div>
		</div>
	);
};

const Tag2: React.FC<{bg?: string; border?: string; color?: string; size?: number; glow?: number; pad?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({bg = P.card, border = P.cardEdge, color, size = 48, glow = 0, pad = '10px 22px', style, children}) => {
	const isLightBg = bg === P.q || bg === P.gold || bg === P.ok;
	const textColor = color ?? (isLightBg ? P.qInk : P.ink);
	return (
		<div style={{
			display: 'inline-block', background: bg, color: textColor, border: `4px solid ${border}`, borderRadius: 16,
			padding: pad, fontFamily: FT.sans, fontWeight: 700, fontSize: Math.max(48, size), lineHeight: 1.15,
			boxShadow: glow > 0 ? `0 0 28px rgba(212,175,55,${0.6 * glow})` : '0 8px 20px rgba(0,0,0,0.35)',
			...style,
		}}>
			{children}
		</div>
	);
};

const ExamStamp: React.FC<{p: number; label: string; x: number; y: number; rot?: number}> = ({p, label, x, y, rot = -6}) => {
	if (p <= 0.01) return null;
	const sc = 1 + 0.14 * (1 - p);
	return (
		<div style={{
			position: 'absolute', left: x, top: y, opacity: p,
			transform: `rotate(${rot}deg) scale(${sc.toFixed(4)})`,
			border: `6px solid ${P.exam}`, background: 'rgba(14,26,51,0.94)', color: P.exam,
			borderRadius: 16, padding: '8px 26px', fontFamily: FT.sans, fontWeight: 800, fontSize: 48,
			letterSpacing: 1, textAlign: 'center', boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
		}}>
			ASKED IN EXAM · {label}
		</div>
	);
};

const CalcKeys: React.FC<{keys: string[]; result?: string; p: number; stepP?: number; resP?: number; x: number; y: number; w?: number}> = ({keys, result, p, stepP = 1, resP = 1, x, y, w = 1520}) => {
	if (p <= 0.01) return null;
	return (
		<div style={{
			position: 'absolute', left: x, top: y, width: w, opacity: p,
			background: P.board, border: `5px solid ${P.gold}`, borderRadius: 24, padding: '18px 28px',
			display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 16, boxShadow: '0 12px 30px rgba(0,0,0,0.5)',
		}}>
			{keys.map((k, i) => (
				<div key={i} style={{
					opacity: i >= 2 ? stepP : 1,
					background: '#16264A', border: `3px solid ${P.usd}`, borderRadius: 14,
					padding: '10px 22px', fontFamily: FT.mono, fontWeight: 700, fontSize: 56, color: P.ink,
				}}>
					{k}
				</div>
			))}
			{result && resP > 0.01 ? (
				<div style={{
					opacity: resP, marginLeft: 'auto', background: P.q, color: P.qInk,
					borderRadius: 14, padding: '10px 26px', fontFamily: FT.mono, fontWeight: 800, fontSize: 58,
				}}>
					{result}
				</div>
			) : null}
		</div>
	);
};

const Fig: React.FC<{x?: number; y?: number; s?: number; role?: 'officer' | 'customer'; mood?: 'calm' | 'smile' | 'question'; label?: string; o?: number}> = ({x = 0, y = 0, s = 2.1, role = 'customer', mood = 'calm', label, o = 1}) => {
	if (o <= 0.01) return null;
	const sc = Math.max(1, s);
	const w = Math.round(95 * sc), h = Math.round(115 * sc);
	const coat = role === 'officer' ? '#1E3A5F' : '#26453E';
	const mouth = mood === 'smile' ? 'M 40 50 Q 50 60 60 50' : mood === 'question' ? 'M 42 53 Q 50 48 58 53' : 'M 42 52 Q 50 56 58 52';
	const brow = mood === 'question' ? 32 : 35;
	return (
		<div style={{position: 'absolute', left: x, top: y, opacity: o, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
			<svg width={w} height={h} viewBox="0 0 100 130" style={{overflow: 'visible'}}>
				<circle cx={50} cy={42} r={24} fill="#E6C29F" stroke={P.ink} strokeWidth={3.5} />
				<path d={`M 38 ${brow} Q 43 ${brow - 3} 47 ${brow}`} fill="none" stroke="#1E293B" strokeWidth={3} strokeLinecap="round" />
				<path d={`M 53 ${brow} Q 57 ${brow - 3} 62 ${brow}`} fill="none" stroke="#1E293B" strokeWidth={3} strokeLinecap="round" />
				<circle cx={42} cy={42} r={3} fill="#1E293B" />
				<circle cx={58} cy={42} r={3} fill="#1E293B" />
				<path d={mouth} fill="none" stroke="#1E293B" strokeWidth={3.2} strokeLinecap="round" />
				<path d="M 10 124 C 10 72, 90 72, 90 124 Z" fill={coat} stroke={P.ink} strokeWidth={3.5} />
				{role === 'officer' ? <path d="M 50 78 L 43 106 L 50 120 L 57 106 Z" fill={P.gold} /> : null}
			</svg>
			{label ? (
				<div style={{marginTop: 6, fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, background: 'rgba(14,26,51,0.94)', border: `3px solid ${P.gold}`, borderRadius: 14, padding: '4px 18px', whiteSpace: 'nowrap'}}>
					{label}
				</div>
			) : null}
		</div>
	);
};

type RungSpec = {id: string; name: string; val: string; side: 'sell' | 'mid' | 'buy'; p?: number; glow?: number; hideLabel?: boolean};
const RateLadder: React.FC<{x: number; y: number; w?: number; rungs: RungSpec[]; p?: number}> = ({x, y, w = 680, rungs, p = 1}) => {
	if (p <= 0.01) return null;
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, opacity: p, display: 'flex', flexDirection: 'column', gap: 14}}>
			{rungs.map((r) => {
				const rp = r.p ?? 1;
				if (rp <= 0.01) return null;
				const isMid = r.side === 'mid';
				const edge = isMid ? P.gold : r.side === 'sell' ? P.trap : P.ok;
				const bg = isMid ? P.board : P.card;
				const g = r.glow ?? 0;
				return (
					<div key={r.id} style={{
						opacity: rp, background: bg, border: `4px solid ${edge}`, borderRadius: 18,
						padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
						boxShadow: g > 0 ? `0 0 26px rgba(212,175,55,${0.8 * g})` : '0 6px 16px rgba(0,0,0,0.35)',
					}}>
						<span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: isMid ? P.gold : P.ink}}>
							{r.hideLabel ? '????' : r.name}
						</span>
						<span style={{fontFamily: FT.mono, fontWeight: 800, fontSize: 52, color: isMid ? P.boardInk : edge}}>
							{r.val}
						</span>
					</div>
				);
			})}
		</div>
	);
};

// ---- Top-Band Beats (keep screen responsive on every sentence, suppressed during holds & chapter strips) ----
type NoteBeat = {at: [string, number]; word?: [string, number]; text: string; x: number; y: number; center?: boolean; size?: number; color?: string; until?: [string, number]};
const NOTE_BEATS: NoteBeat[] = [];
const B = (id: string, k: number, text: string, x: number, y: number, o: Partial<NoteBeat> = {}) => { NOTE_BEATS.push({at: [id, k], text, x, y, ...o}); };

const T = 92;
const c = {center: true};
B('N001', 1, 'remember last class?', 960, T, c);
B('N002', 0, 'keep your answer', 960, T, c);
B('N002', 1, 'never miss again', 960, T, c);
B('N003', 1, '4 rates on board', 960, T, c);
B('N004a', 1, 'exporter bill', 960, T, c);
B('N004a', 2, 'in or out?', 960, T, c);
B('N004b', 2, 'keep word: IN', 960, T, c);
B('N004b', 3, 'now the harder one', 960, T, c);
B('N005', 1, 'make your choice', 960, T, c);
B('N007', 0, 'sounds logical…', 960, T, c);
B('N007', 2, 'here is why', 960, T, c);
B('N008', 1, 'bank sets price', 960, T, c);
B('N008', 2, 'always bank side', 960, T, c);
B('N009', 1, 'coming in or out?', 960, T, c);
B('N010', 2, 'IN = buy', 960, T, {...c, color: P.ok});
B('N010', 3, 'OUT = sell', 960, T, {...c, color: P.trap});
B('N011', 1, 'buy low · sell high', 960, T, c);
B('N011', 2, 'keeps the spread', 960, T, c);
B('N011', 3, 'same for banks', 960, T, c);
B('N011', 4, 'small spread set', 960, T, c);
B('N012', 1, 'buy → fewer ₹', 960, T, c);
B('N012', 2, 'sell → more ₹', 960, T, c);
B('N012', 3, 'buy = lower ₹', 960, T, {...c, color: P.ok});
B('N013', 1, 'leaving India', 960, T, c);
B('N013', 2, 'OUT', 960, T, {...c, color: P.trap});
B('N013', 3, 'bank sells', 960, T, c);
B('N013', 4, 'higher rate', 960, T, {...c, color: P.trap});
B('N014', 1, 'bill brings $ in', 960, T, c);
B('N014', 2, 'IN', 960, T, {...c, color: P.ok});
B('N014', 3, 'bank buys', 960, T, c);
B('N014', 4, 'lower rate', 960, T, {...c, color: P.ok});
B('N015', 1, 'stand on bank side', 960, T, c);
B('N016', 2, 'check 1', 960, T, c);
B('N016', 3, '$2,500 sent home', 960, T, c);
B('N016', 4, 'buy or sell?', 960, T, c);
B('N017', 2, 'check 2', 960, T, c);
B('N017', 3, '$5,000 sent abroad', 960, T, c);
B('N017', 4, 'buy or sell?', 960, T, c);
B('N018', 2, 'check 3', 960, T, c);
B('N018', 3, 'importer pays supplier', 960, T, c);
B('N018', 4, 'buy or sell?', 960, T, c);
B('N019', 1, 'never customer side', 960, T, {...c, color: P.trap});
B('N019', 2, 'take bank side', 960, T, c);
B('N020', 1, 'IN = buy · OUT = sell', 960, T, c);
B('N020', 2, 'buy = lower ₹', 960, T, c);
B('N021', 1, '2 buy, 2 sell', 960, T, c);
B('N021', 2, 'which buying rate?', 960, T, c);
B('N021', 3, 'where rates begin', 960, T, c);
B('N023', 1, '85.40 / 85.42', 960, T, c);
B('N023', 2, 'which is buy?', 960, T, c);
B('N024', 1, 'bid = bank buys', 960, T, {...c, color: P.ok});
B('N024', 2, 'ask = bank sells', 960, T, {...c, color: P.trap});
B('N025', 1, '2 paise spread', 960, T, c);
B('N026', 1, 'merchant = customer', 960, T, c);
B('N026', 2, 'sell up · buy down', 960, T, c);
B('N026', 3, '5-rung ladder', 960, T, c);
B('N027', 1, 'bank sets margin', 960, T, c);
B('N027', 2, 'FEDAI fixes none', 960, T, c);
B('N027', 3, 'given in exam', 960, T, c);
B('N028', 1, 'depends on timing', 960, T, c);
B('N028', 2, '₹ counter vs $ Nostro', 960, T, c);
B('N029', 1, 'TT rates', 960, T, c);
B('N029', 2, 'electronic, at once', 960, T, c);
B('N029a', 1, 'TT sell above ask', 960, T, c);
B('N031', 1, 'import docs + pay', 960, T, c);
B('N031', 2, 'interest separate (A12)', 960, T, c);
B('N032', 5, '4 on customer board', 960, T, c);
B('N032', 6, '5 rungs total', 960, T, c);
B('N032', 7, 'middle hidden', 960, T, c);
B('N033', 1, 'highest rate?', 960, T, c);
B('N034', 1, 'bottom: bill buying', 960, T, c);
B('N034', 2, 'bank pays first', 960, T, c);
B('N034', 3, 'furthest buying rung', 960, T, c);
B('N035', 1, 'calculators out', 960, T, c);
B('N035', 2, 'TT sell +0.1%', 960, T, c);
B('N035', 3, 'TT buy −0.05%', 960, T, c);
B('N035', 4, 'both bills 0.15%', 960, T, c);
B('N035', 5, 'pause to note', 960, T, c);
B('N035', 6, 'use multipliers', 960, T, c);
B('N035', 7, 'add or subtract from 1', 960, T, c);
B('N035', 8, 'works on basic calc', 960, T, c);
B('N036', 1, 'ask + 0.1%', 960, T, c);
B('N036', 2, '× 1.001', 960, T, c);
B('N036', 3, '85.42 × 1.001 =', 960, T, c);
B('N037', 1, 'keep 85.50542', 960, T, c);
B('N037', 2, 'board: 85.5054', 960, T, c);
B('N038', 1, 'bid − 0.05%', 960, T, c);
B('N038', 2, '× 0.9995', 960, T, c);
B('N038', 3, '85.40 × 0.9995 =', 960, T, c);
B('N039', 1, 'bid − 0.15%', 960, T, c);
B('N039', 2, 'which multiplier?', 960, T, c);
B('N039', 3, 'press & return', 960, T, c);
B('N040', 1, '85.2719 ✓', 960, T, {...c, color: P.ok});
B('N041', 1, 'buy off bid', 960, T, c);
B('N041', 2, 'sell builds on TT sell', 960, T, c);
B('N041', 3, 'bill sell = TT sell + 0.15%', 960, T, c);
B('N042', 1, 'press it', 960, T, c);
B('N042a', 2, 'follow exam question', 960, T, c);
B('N042b', 1, 'TT sell then bill margin', 960, T, c);
B('N043', 1, 'all 4 match', 960, T, {...c, color: P.ok});
B('N044', 1, 'check 1', 960, T, c);
B('N044', 2, 'TT or bill closer?', 960, T, c);
B('N045', 2, 'check 2', 960, T, c);
B('N045', 3, 'who sets margin?', 960, T, c);
B('N046', 1, 'FEDAI picks which rate', 960, T, c);
B('N046', 2, 'never margin size', 960, T, c);
B('N049', 1, 'bill selling base?', 960, T, c);
B('N049a', 1, 'real counter deals', 960, T, c);
B('N049a', 2, 'FEDAI rules decide', 960, T, c);
B('N049a', 3, 'answer before me', 960, T, c);
B('N051', 1, 'remittance from abroad', 960, T, c);
B('N052', 1, 'already in Nostro', 960, T, c);
B('N053', 1, 'outward remittance', 960, T, c);
B('N055', 1, 'bank pays now', 960, T, c);
B('N055', 2, 'discount / negotiate', 960, T, c);
B('N056', 1, 'pays now, waits', 960, T, c);
B('N057', 1, 'bill on collection', 960, T, c);
B('N057', 2, 'pays after Nostro credit', 960, T, c);
B('N058', 1, 'waits for nothing', 960, T, c);
B('N059', 1, 'retiring import bill', 960, T, c);
B('N059', 2, 'called retiring', 960, T, c);
B('N059', 3, 'no forward contract', 960, T, c);
B('N061', 1, 'booked in advance', 960, T, c);
B('N061', 2, 'contract beats board', 960, T, c);
B('N061', 3, 'full sums later', 960, T, c);
B('N061', 4, 'cancelling rule next', 960, T, c);
B('N062', 1, 'paid rupees already', 960, T, c);
B('N062', 2, 'foreign buyer defaults', 960, T, c);
B('N062', 3, 'converted to rupee debt', 960, T, c);
B('N062', 4, 'which rate?', 960, T, c);
B('N063', 1, 'neither bill rate', 960, T, {...c, color: P.trap});
B('N063', 2, 'neither', 960, T, c);
B('N063', 3, 'TT selling', 960, T, {...c, color: P.ok});
B('N064', 1, 'dollars never came', 960, T, c);
B('N064', 2, 'exporter owes $', 960, T, c);
B('N064', 3, 'bank sells $', 960, T, c);
B('N065', 2, 'called crystallisation', 960, T, c);
B('N065', 3, 'case gives the day', 960, T, c);
B('N066', 1, 'in Nostro → TT buy', 960, T, c);
B('N067', 1, 'exporter forward', 960, T, c);
B('N067', 3, 'cancelled on/after date', 960, T, c);
B('N067', 4, 'undoes purchase: sells', 960, T, c);
B('N067a', 2, 'undoes sale: buys', 960, T, c);
B('N067a', 3, 'before date: forward rate', 960, T, c);
B('N069', 1, 'paid under LC', 960, T, c);
B('N069', 2, 'importer late', 960, T, c);
B('N069', 3, 'does side flip?', 960, T, c);
B('N070', 1, 'compare both', 960, T, c);
B('N070', 3, 'already sold $', 960, T, c);
B('N070', 4, 'sale stands', 960, T, c);
B('N070', 5, 'bill selling stands', 960, T, c);
B('N071', 1, 'case 1', 960, T, c);
B('N071', 2, 'advance abroad', 960, T, c);
B('N071', 3, 'which rate?', 960, T, c);
B('N072', 2, 'case 2', 960, T, c);
B('N072', 3, 'crystallised bill', 960, T, c);
B('N072', 4, 'dollars arrive later', 960, T, c);
B('N072', 5, 'which rate?', 960, T, c);
B('N073', 2, 'case 3', 960, T, c);
B('N073', 3, 'forward 85.30', 960, T, c);
B('N073', 4, 'bill bought today', 960, T, c);
B('N073', 5, 'which rate?', 960, T, c);
B('N073a', 1, 'contract beats board', 960, T, c);
B('N074', 1, 'import bill: no flip', 960, T, c);
B('N075', 1, '$18,000 goes out', 960, T, c);
B('N075', 2, 'which rate?', 960, T, c);
B('N075a', 1, 'board: 85.5054', 960, T, c);
B('N075a', 2, '18,000 × 85.5054', 960, T, c);
B('N075a', 3, 'calculators ready', 960, T, c);
B('N076', 1, 'which rate?', 960, T, c);
B('N076a', 1, 'board: 85.2719', 960, T, c);
B('N076a', 2, 'how many rupees?', 960, T, c);
B('N076c', 1, 'build middle rates', 960, T, c);
B('N076c', 2, 'calculators out', 960, T, c);
B('N076d', 1, 'no forward contract', 960, T, c);
B('N076d', 5, 'TT buy distractor', 960, T, c);
B('N076e', 1, 'side and rung?', 960, T, c);
B('N076f', 1, 'import bill → bill sell', 960, T, c);
B('N076f', 2, 'TT buy margin?', 960, T, c);
B('N076f', 3, 'not needed', 960, T, {...c, color: P.trap});
B('N076f', 4, 'examiner distractor', 960, T, c);
B('N076g', 1, 'ask + 0.15%', 960, T, c);
B('N076g', 2, '84.64 × 1.0015 =', 960, T, c);
B('N076h', 1, 'keep full display', 960, T, c);
B('N076i', 1, 'bill margin +0.20%', 960, T, c);
B('N076i', 2, '× 1.002, round 4 dec', 960, T, c);
B('N076k', 1, '25,000 dollars in ₹', 960, T, c);
B('N076k', 2, '25000 × 84.9365 =', 960, T, c);
B('N076l', 2, 'today exam case style', 960, T, c);
B('N076m', 1, 'answer in pause', 960, T, c);
B('N076n', 1, 'watch the word NOT', 960, T, {...c, color: P.trap});
B('N076p', 4, 'which statements?', 960, T, c);
B('N076r', 1, 'exporter forward', 960, T, c);
B('N076r', 2, 'cancelled on due date', 960, T, c);
B('N076r', 3, 'which undo rate?', 960, T, c);
B('N076s', 1, 'bank sells: TT selling', 960, T, c);
B('N076t', 1, '84.60 / 84.64 · −0.05%', 960, T, c);
B('N076t', 2, 'remittance $10,000 in', 960, T, c);
B('N076t', 3, 'how many rupees?', 960, T, c);
B('N076u', 1, '84.60 × 0.9995 × 10000', 960, T, c);
B('N076v', 1, 'negotiated today, $ later', 960, T, c);
B('N076v', 2, 'which rate?', 960, T, c);
B('N076w', 1, 'pays now and waits', 960, T, c);
B('N076x', 1, 'bill margin 0.20%', 960, T, c);
B('N076x', 2, 'multiply TT selling by?', 960, T, c);
B('N076y', 1, '1 + 0.002 = 1.002', 960, T, c);
B('N077', 1, 'say before I show', 960, T, c);
B('N077', 2, 'step 1', 960, T, c);
B('N077', 3, 'ask first at counter?', 960, T, c);
B('N078', 1, 'IN = bank buys', 960, T, c);
B('N078', 2, 'OUT = bank sells', 960, T, c);
B('N078', 3, 'step 2', 960, T, c);
B('N078', 4, 'TT vs bill?', 960, T, c);
B('N079', 1, 'wait / docs = bill', 960, T, c);
B('N079', 2, 'step 3', 960, T, c);
B('N079', 3, 'deal undone?', 960, T, c);
B('N079', 4, 'importer cancels?', 960, T, c);
B('N080', 1, 'LC import: no flip', 960, T, c);
B('N080', 2, 'whole lesson mapped', 960, T, c);
B('N080a', 1, 'review any tricky part', 960, T, c);
B('N081', 1, '5 rungs top to bottom', 960, T, c);
B('N081', 2, 'two minutes tonight', 960, T, c);
B('N082', 1, 'what happens in Nostro?', 960, T, c);
B('N083', 1, 'keep counter in head', 960, T, c);
B('N083', 2, 'see you soon', 960, T, c);

const CleanNotes: React.FC<{f: number; suppressRanges: [number, number][]}> = ({f, suppressRanges}) => {
	if (suppressRanges.some(([a, b]) => f >= a - 8 && f <= b + 8)) return null;
	const list = NOTE_BEATS.map((b) => ({...b, t0: b.word ? at(b.at[0], b.word[0], 0.5, b.word[1]) : sk(b.at[0], b.at[1])})).sort((a, b) => a.t0 - b.t0);
	const fadeOut = 10;
	return (
		<>
			{list.map((b, i) => {
				const next = list.slice(i + 1)[0];
				const ln = by[b.at[0]];
				const lineEnd = ln.hold > 0 ? ln.start + ln.dur - 8 : ln.start + ln.dur + 10;
				const nextClear = next ? next.t0 - 8 : 1e9;
				const untilClear = b.until ? sk(b.until[0], b.until[1]) - 8 : 1e9;
				const vanishBy = Math.min(untilClear, nextClear, lineEnd, b.t0 + 260);
				const fadeStart = vanishBy - fadeOut;
				if (fadeStart <= b.t0 - 2 || f < b.t0 - 6 || f >= vanishBy) return null;
				const ks = SENT[b.at[0]];
				const sEnd = b.word ? Math.min(ln.start + ln.dur, b.t0 + 70) : b.at[1] + 1 < ks.length ? ks[b.at[1] + 1] : ln.start + ln.dur;
				const maxWrite = Math.max(8, fadeStart - b.t0 - 2);
				const spoken = Math.min(maxWrite, Math.max(12, Math.min(60, 0.8 * (sEnd - b.t0), b.text.length * 2.2)));
				const p = tw(f, b.t0 - 4, b.t0 + spoken, (x) => x);
				const o = Math.min(tw(f, b.t0 - 6, b.t0 + 6), 1 - tw(f, fadeStart, vanishBy));
				if (o <= 0.01) return null;
				const isHand = wordCount(b.text) <= 4;
				return (
					<div key={i} style={{
						position: 'absolute', left: b.x, top: b.y, opacity: o,
						transform: b.center ? 'translateX(-50%)' : undefined,
						fontFamily: isHand ? FT.hand : FT.sans, fontWeight: 700,
						fontSize: isHand ? Math.max(84, b.size ?? 84) : Math.max(52, b.size ?? 52),
						color: b.color ?? P.gold, whiteSpace: 'nowrap', maxWidth: 1680, overflow: 'hidden', textOverflow: 'ellipsis', zIndex: 20,
					}}>
						<div style={{clipPath: `inset(-20px ${(1 - p) * 100}% -20px -10px)`, padding: '0 10px'}}>{b.text}</div>
					</div>
				);
			})}
		</>
	);
};

const MAP_SPEC: {centre: [string, string]; branches: Branch[]} = {
	centre: ['Rates', 'bank side first'],
	branches: [
		{title: '1. Which side?', leaves: ['in = bank buys', 'out = bank sells']},
		{title: '2. TT or Bill?', leaves: ['together → TT', 'wait / docs → bill']},
		{title: '3. Undo & LC', leaves: ['undo → flip (TT)', 'LC import: no flip']},
		{title: '4. The ladder', leaves: ['bill sell · TT sell', 'TT buy · bill buy']},
		{title: '5. Booked cover', leaves: ['contract rate wins', 'beats board rate']},
	],
};

const MapBoard: React.FC<{filled: number; lit?: number; p?: number}> = ({filled, lit = 0, p = 1}) => {
	if (p <= 0.01) return null;
	const box = (idx: number, b: Branch, showText: boolean) => {
		const isLit = lit === idx + 1;
		return (
			<div key={idx} style={{
				flex: 1, background: isLit ? P.q : BLUE.card, color: isLit ? P.qInk : BLUE.ink,
				border: `5px solid ${isLit ? P.ink : BLUE.cardEdge}`, borderRadius: 22, padding: '16px 24px',
			}}>
				<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 50, color: isLit ? P.qInk : P.gold, lineHeight: 1.1}}>{b.title}</div>
				<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, marginTop: 6, lineHeight: 1.15}}>
					{showText ? b.leaves.join(' · ') : '_____ · _____'}
				</div>
			</div>
		);
	};
	return (
		<div style={{position: 'absolute', left: 80, right: 80, top: 265, bottom: 185, opacity: p, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18}}>
			<div style={{display: 'flex', gap: 24}}>
				{box(0, MAP_SPEC.branches[0], filled >= 1)}
				{box(1, MAP_SPEC.branches[1], filled >= 2)}
			</div>
			<div style={{display: 'flex', gap: 24, alignItems: 'center'}}>
				<div style={{flex: 1, background: P.board, border: `6px solid ${P.gold}`, borderRadius: 999, padding: '20px 32px', textAlign: 'center'}}>
					<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 56, color: P.gold}}>{MAP_SPEC.centre[0]} · {MAP_SPEC.centre[1]}</div>
				</div>
				{box(2, MAP_SPEC.branches[2], filled >= 3)}
			</div>
			<div style={{display: 'flex', gap: 24}}>
				{box(3, MAP_SPEC.branches[3], filled >= 4)}
				{box(4, MAP_SPEC.branches[4], filled >= 5)}
			</div>
		</div>
	);
};

export const A01: React.FC = () => {
	const f = useCurrentFrame();
	const layer = (getInputProps() as {layer?: string}).layer;
	const voice = (tl as unknown as {voice?: string | null}).voice;

	const blueRanges: [number, number][] = [
		[S('N035'), S('N043')],
		[S('N075'), S('N076m')],
		[S('N077'), S('N081')],
	];
	const chapterStarts = [W0('N006'), W0('N021'), W0('N049')];
	const suppressNotes: [number, number][] = [
		[W0('N006'), W0('N006') + 110],
		[W0('N021'), W0('N021') + 110],
		[W0('N049'), W0('N049') + 110],
	];

	const p = (id: string, k = 0, n = 16) => ap(f, sk(id, k), n);
	const out = (t: number) => 1 - tw(f, t - 2, t + XF);

	const Root: React.FC<{children: React.ReactNode}> = layer
		? ({children}) => <AbsoluteFill style={{background: P.bg}}>{children}</AbsoluteFill>
		: ({children}) => <ThemePage f={f} blueRanges={blueRanges}>{children}</ThemePage>;

	return (
		<Root>
			{!layer || layer === 'scene' ? (
				<AbsoluteFill>
					<ClassBar f={f} starts={chapterStarts} />

					{/* ================ SCENE 1: Warm-up (N001–N002) ================ */}
					<Scene a={0} b={S('N003')}>
						{(sf) => {
							const qShift = tw(sf, S('N001') + 40, S('N002'));
							return (
								<Camera f={sf} a={0} b={S('N003')} zoom={1.04}>
									<div style={{position: 'absolute', left: 100, right: 100, top: 140 - 24 * qShift, textAlign: 'center'}}>
										<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, letterSpacing: 2, color: P.gold, opacity: tw(sf, 0, 15)}}>
											CAIIB · BFM · MODULE A · A01
										</div>
										<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 102, color: P.ink, lineHeight: 1.08, marginTop: 8, opacity: tw(sf, 6, 24)}}>
											Which side of the counter?
										</div>
										<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 52, color: P.soft, marginTop: 8, opacity: tw(sf, 14, 34)}}>
											Merchant rates · FEDAI rules
										</div>
										<div style={{
											margin: '20px auto 0', maxWidth: 1620, background: P.card, border: `4px solid ${P.gold}`,
											borderRadius: 20, padding: '14px 32px', fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink,
											opacity: tw(sf, 18, 38),
										}}>
											FEDAI Rules, 10th edition (updated to 20 Aug 2026), as at 31 December 2026
										</div>
										<div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.soft, marginTop: 12, opacity: tw(sf, 24, 44)}}>
											Names and numbers are illustrative
										</div>
									</div>
									<Pop x={960} y={620} p={p('N001', 2)} center>
										<div style={{
											background: P.q, color: P.qInk, borderRadius: 999, padding: '14px 44px',
											fontFamily: FT.sans, fontWeight: 800, fontSize: 56,
											boxShadow: `0 0 ${28 * glowOf(sf, ['bank', 'buying', 'selling'], S('N002'), E('N002'))}px ${P.gold}`,
										}}>
											? Bank: buying or selling?
										</div>
									</Pop>
									<ExamStamp p={p('N002', 2)} label="7 recent cycles" x={1120} y={735} rot={-5} />
								</Camera>
							);
						}}
					</Scene>

					{/* ================ SCENE 2: Opening Counter & Two Customers (N003–N005) ================ */}
					<Scene a={S('N003')} b={S('N006')}>
						{(sf) => {
							const circ = p('N005', 0);
							return (
								<Camera f={sf} a={S('N003')} b={S('N006')} zoom={1.05}>
									<Pop x={100} y={265} p={p('N003', 0)} w={580}>
										<InfoCard title="ILLUSTRATIVE BOARD" tone="ink" w={580} size={52}>
											<div style={{fontFamily: FT.mono, fontSize: 60, color: P.boardInk, lineHeight: 1.25}}>
												<div>85.6337</div>
												<div>85.5054</div>
												<div style={{borderTop: `3px dashed ${P.gold}`, margin: '10px 0'}} />
												<div>85.3573</div>
												<div>85.2719</div>
											</div>
										</InfoCard>
										<svg width={580} height={470} viewBox="0 0 580 470" style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
											<ellipse cx={290} cy={175} rx={220} ry={82} fill="none" stroke={P.gold} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - circ} />
											<ellipse cx={290} cy={355} rx={220} ry={82} fill="none" stroke={P.gold} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - circ} />
										</svg>
									</Pop>
									<Pop x={740} y={280} p={p('N004', 1)} w={500}>
										<InfoCard title="FATHER" w={500} size={54}>
											<div>College fees abroad</div>
											<div style={{color: P.usd, fontFamily: FT.mono, fontSize: 68, marginTop: 12}}>$18,000</div>
										</InfoCard>
									</Pop>
									<Pop x={1290} y={280} p={p('N004', 2)} w={530}>
										<InfoCard title="EXPORTER" w={530} size={54} glow={glowOf(sf, ['exporter'], S('N004a'), E('N004a'))}>
											<div>Foreign buyer bill</div>
											<div style={{color: P.usd, fontFamily: FT.mono, fontSize: 68, marginTop: 12}}>$40,000</div>
										</InfoCard>
									</Pop>
									<Pop x={1350} y={655} p={p('N004b', 0)}>
										<Tag2 bg={P.ok} border={P.ok} size={60}>IN ✓</Tag2>
									</Pop>
									<PauseCard f={sf} from={E('N004a') - 4} to={H('N004a') + 4} q="Exporter's $40,000: IN or OUT?" timerFrom={E('N004a')} timerFrames={by['N004a'].hold} />
									<PauseCard f={sf} from={E('N005') - 4} to={H('N005') + 4} q="Father ($18,000): higher or lower rate?" timerFrom={E('N005')} timerFrames={by['N005'].hold} />
								</Camera>
							);
						}}
					</Scene>

					{/* ================ SCENE 3: Ch 1 — Bank's Side, IN/OUT & Direct Quote (N006–N015) ================ */}
					<Scene a={S('N006')} b={S('N016')}>
						{(sf) => {
							const walkX = interpolate(sf, [S('N015'), E('N015')], [1340, 290], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
							const showCounter = p('N009', 0);
							return (
								<Camera f={sf} a={S('N006')} b={S('N016')} zoom={1.04}>
									<ChapterStrip f={sf} from={W0('N006')} n={1} title="Which side of the counter?" />

									{/* N006–N008: cleanly fade out BEFORE N009 counter enters */}
									<Pop x={120} y={280} p={p('N006', 0)} q={out(S('N009'))} w={800}>
										<InfoCard title="FIRST THOUGHT" tone="trap" w={800} size={56}>
											Father buys $ → buying rate?
										</InfoCard>
										<svg width={800} height={220} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
											<line x1={30} y1={180} x2={770} y2={40} stroke={P.trap} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p('N007', 1)} />
										</svg>
									</Pop>
									<Pop x={980} y={280} p={p('N008', 0)} q={out(S('N009'))} w={820}>
										<InfoCard title="THE RULE" tone="ok" w={820} size={56}>
											The rate = the BANK&apos;s price
										</InfoCard>
									</Pop>

									{/* N009–N015: Wide counter (no overlap with BANK / CUSTOMER figures) */}
									<Pop x={100} y={230} p={showCounter} w={1720}>
										<div style={{position: 'relative', width: 1720, height: 320}}>
											<Fig x={120} y={5} s={1.95} role="officer" mood="smile" label="BANK" />
											<div style={{position: 'absolute', left: 430, top: 15, width: 820, height: 270, background: P.desk, border: `6px solid ${P.gold}`, borderRadius: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-around', alignItems: 'center', padding: '14px 28px'}}>
												<div style={{opacity: p('N010', 0), color: P.ok, fontFamily: FT.sans, fontWeight: 800, fontSize: 56}}>← IN = BANK BUYS</div>
												<div style={{opacity: p('N010', 1), color: P.trap, fontFamily: FT.sans, fontWeight: 800, fontSize: 56}}>OUT = BANK SELLS →</div>
											</div>
											<Fig x={walkX} y={10} s={1.9} role="customer" mood={sf >= S('N015') ? 'smile' : 'question'} label={sf >= S('N015') ? 'BANK SIDE ✓' : 'CUSTOMER'} />
										</div>
									</Pop>

									<Pop x={100} y={565} p={p('N012', 0)} q={out(S('N015'))} w={830}>
										<InfoCard title="DIRECT QUOTE" w={830} size={48}>
											<div>₹ per 1 unit (100 for yen)</div>
											<div style={{marginTop: 6}}>Buy lower ₹ · Sell higher ₹</div>
										</InfoCard>
									</Pop>
									<Pop x={980} y={565} p={p('N013', 0)} q={out(S('N015'))} w={840}>
										<InfoCard title="BOTH CUSTOMERS" w={840} size={48}>
											<div style={{color: P.trap}}>Father OUT → sells (85.5054)</div>
											<div style={{color: P.ok, opacity: p('N014', 0), marginTop: 6}}>Exporter IN → buys (85.2719)</div>
										</InfoCard>
									</Pop>
								</Camera>
							);
						}}
					</Scene>

					{/* ================ SCENE 4: Ch 1 — Three Quick Checks (N016–N020) ================ */}
					<Scene a={S('N016')} b={S('N021')}>
						{(sf) => (
							<Camera f={sf} a={S('N016')} b={S('N021')} zoom={1.04}>
								<Pop x={120} y={275} p={p('N016', 1)} w={1680}>
									<div style={{display: 'flex', flexDirection: 'column', gap: 22}}>
										<div style={{background: P.card, border: `4px solid ${P.gold}`, borderRadius: 20, padding: '18px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
											<span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 52}}>1. Son abroad → mother · <span style={{color: P.usd}}>$2,500</span></span>
											<span style={{opacity: p('N017', 0), fontFamily: FT.sans, fontWeight: 800, fontSize: 52, color: P.ok}}>IN → BUYS ✓</span>
										</div>
										<div style={{opacity: p('N017', 1), background: P.card, border: `4px solid ${P.gold}`, borderRadius: 20, padding: '18px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
											<span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 52}}>2. Sister medical · <span style={{color: P.usd}}>$5,000</span> abroad</span>
											<span style={{opacity: p('N018', 0), fontFamily: FT.sans, fontWeight: 800, fontSize: 52, color: P.trap}}>OUT → SELLS ✓</span>
										</div>
										<div style={{opacity: p('N018', 1), background: P.card, border: `4px solid ${P.gold}`, borderRadius: 20, padding: '18px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
											<span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 52}}>3. Importer pays supplier abroad</span>
											<span style={{opacity: p('N019', 0), fontFamily: FT.sans, fontWeight: 800, fontSize: 52, color: P.trap}}>OUT → SELLS ✓</span>
										</div>
									</div>
								</Pop>
								<Pop x={960} y={710} p={p('N020', 0)} center w={1500}>
									<InfoCard title="CHAPTER 1 KEY" tone="ok" w={1500} size={56}>
										IN = bank buys (lower ₹) · OUT = bank sells (higher ₹)
									</InfoCard>
								</Pop>
								<PauseCard f={sf} from={E('N016') - 4} to={H('N016') + 4} q="$2,500 sent home: bank buying or selling?" timerFrom={E('N016')} timerFrames={by['N016'].hold} />
								<PauseCard f={sf} from={E('N017') - 4} to={H('N017') + 4} q="$5,000 abroad: bank buying or selling?" timerFrom={E('N017')} timerFrames={by['N017'].hold} />
								<PauseCard f={sf} from={E('N018') - 4} to={H('N018') + 4} q="Importer pays supplier: buying or selling?" timerFrom={E('N018')} timerFrames={by['N018'].hold} />
							</Camera>
						)}
					</Scene>

					{/* ================ SCENE 5: Ch 2 — Interbank & 5-Rung Ladder (N021–N034) ================ */}
					<Scene a={S('N021')} b={S('N035')}>
						{(sf) => {
							const hide = sf >= S('N033') && sf < S('N034');
							const clocksOut = out(S('N032'));
							return (
								<Camera f={sf} a={S('N021')} b={S('N035')} zoom={1.04}>
									<ChapterStrip f={sf} from={W0('N021')} n={2} title="The rate ladder" />

									<Pop x={100} y={270} p={p('N023', 0)} q={out(S('N028'))} w={820}>
										<InfoCard title="INTERBANK MARKET (ILLUSTRATIVE)" tone="ink" w={820} size={52}>
											<div style={{fontFamily: FT.mono, fontSize: 68, color: P.boardInk}}>
												<span style={{color: P.usd}}>USD</span>/<span style={{color: P.inr}}>INR</span> 85.40 / 85.42
											</div>
											<div style={{display: 'flex', gap: 36, marginTop: 14, opacity: p('N024', 0)}}>
												<span style={{color: P.ok}}>85.40 bid (buys)</span>
												<span style={{color: P.trap}}>85.42 ask (sells)</span>
											</div>
											<div style={{opacity: p('N025', 0), marginTop: 14, color: P.gold}}>
												Spread = 85.42 − 85.40 = 0.02
											</div>
										</InfoCard>
									</Pop>
									<ExamStamp p={Math.min(p('N025a', 1), out(S('N028')))} label="Jun 2023" x={120} y={690} rot={-4} />

									<Pop x={100} y={270} p={p('N028', 0)} q={clocksOut} w={820}>
										<InfoCard title="TIMING DECIDES THE RUNG" w={820} size={50}>
											<div>1. <span style={{color: P.inr}}>₹</span> at counter vs <span style={{color: P.usd}}>$</span> in Nostro</div>
											<div style={{opacity: p('N029', 0), marginTop: 14}}>
												<span style={{background: P.time, color: '#fff', padding: '2px 14px', borderRadius: 10}}>SAME TIME</span> TT = telegraphic transfer
											</div>
											<div style={{opacity: p('N030', 0), marginTop: 14}}>
												<span style={{background: P.trap, color: '#fff', padding: '2px 14px', borderRadius: 10}}>BANK WAITS / DOCS</span> Bill rates
											</div>
											<div style={{opacity: p('N031', 0), marginTop: 14, color: P.soft}}>
												Export bill: ₹ today, $ weeks later
											</div>
										</InfoCard>
									</Pop>
									<Pop x={100} y={690} p={p('N027', 0)} q={clocksOut} w={820}>
										<Tag2 bg={P.card} border={P.gold} size={48}>
											Margins: bank&apos;s own (FEDAI fixes none) · given in sum
										</Tag2>
									</Pop>

									{/* Balanced left card during N032–N034 ladder walk & recall */}
									<Pop x={100} y={285} p={p('N032', 0)} w={820}>
										<InfoCard title="5 RUNGS · 4 ON BOARD" w={820} size={50}>
											<div>1. Bill selling (highest)</div>
											<div style={{opacity: p('N032', 2), marginTop: 10}}>2. TT selling</div>
											<div style={{opacity: p('N032', 3), color: P.gold, marginTop: 10}}>3. Interbank (hidden middle)</div>
											<div style={{opacity: p('N032', 4), marginTop: 10}}>4. TT buying</div>
											<div style={{opacity: p('N034', 0), color: P.ok, marginTop: 10}}>5. Bill buying (furthest out) ✓</div>
										</InfoCard>
									</Pop>

									<RateLadder
										x={980} y={270} w={840} p={p('N026', 0)}
										rungs={[
											{id: 'bs', name: 'Bill selling', val: 'highest', side: 'sell', p: p('N030', 1), glow: glowOf(sf, ['highest', 'bill'], S('N032'), E('N034')), hideLabel: hide},
											{id: 'ts', name: 'TT selling', val: 'ask + margin', side: 'sell', p: p('N029a', 0), glow: glowOf(sf, ['tt', 'selling'], S('N032'), E('N032')), hideLabel: hide},
											{id: 'ib', name: 'Interbank (bid / ask)', val: '85.40 / 85.42', side: 'mid', p: p('N026', 1), glow: glowOf(sf, ['market', 'middle'], S('N032'), E('N032')), hideLabel: hide},
											{id: 'tb', name: 'TT buying', val: 'bid − margin', side: 'buy', p: p('N029a', 0), glow: glowOf(sf, ['tt', 'buying'], S('N032'), E('N032')), hideLabel: hide},
											{id: 'bb', name: 'Bill buying', val: 'lowest', side: 'buy', p: p('N030', 1), glow: glowOf(sf, ['bottom', 'bill'], S('N032'), E('N034')), hideLabel: hide},
										]}
									/>

									<PauseCard f={sf} from={E('N023') - 4} to={H('N023') + 4} q="85.40 / 85.42: which is bank's buying price?" timerFrom={E('N023')} timerFrames={by['N023'].hold} />
									<PauseCard f={sf} from={E('N032') - 4} to={H('N032') + 4} q="Notice the 5 rungs: 4 on customer board" timerFrom={E('N032')} timerFrames={by['N032'].hold} />
									<PauseCard f={sf} from={E('N033') - 4} to={H('N033') + 4} q="Name 5 rungs top to bottom — which is highest?" timerFrom={E('N033')} timerFrames={by['N033'].hold} />
								</Camera>
							);
						}}
					</Scene>

					{/* ================ SCENE 6: Ch 2 Blueprint — Build 4 Board Rates (N035–N042b) ================ */}
					<Scene a={S('N035')} b={S('N043')}>
						{(sf) => (
							<Camera f={sf} a={S('N035')} b={S('N043')} zoom={1.04}>
								<Pop x={90} y={265} p={p('N035', 0)} q={out(S('N041'))} w={920}>
									<InfoCard title="MARGINS & MULTIPLIERS" w={920} size={50}>
										<div>TT sell +0.1% → ×1.001 · TT buy −0.05% → ×0.9995</div>
										<div style={{marginTop: 10}}>Both bill rates: 0.15% (use multipliers, not %)</div>
									</InfoCard>
								</Pop>

								<Pop x={90} y={265} p={p('N041', 0)} w={920}>
									<InfoCard title="EXAM CONVENTION" tone="trap" w={920} size={48}>
										exam convention: bill selling = TT selling + 0.15% (not ask + margin), unless the question says otherwise
									</InfoCard>
								</Pop>
								<Pop x={90} y={530} p={Math.min(p('N042a', 1), out(S('N042b')))} w={920}>
									<Tag2 bg="#3B1117" border={P.trap} size={48}>
										85.5481? → margin put on ask ✗
									</Tag2>
								</Pop>
								<Pop x={90} y={525} p={p('N042b', 0)} w={920}>
									<InfoCard title="ASKED IN EXAM · Jun 2026" tone="ok" w={920} size={48}>
										ask + margin → ₹ total · ~8 such sums, Jun 2026
									</InfoCard>
								</Pop>

								<CalcKeys x={90} y={690} w={920} p={Math.min(p('N036', 0), out(S('N038')))} stepP={p('N036', 3)} keys={['85.42', '×', '1.001', '=']} result="85.50542" resP={p('N037', 0)} />
								<CalcKeys x={90} y={690} w={920} p={Math.min(p('N038', 0), out(S('N039')))} stepP={p('N038', 3)} keys={['85.40', '×', '0.9995', '=']} result="85.3573" resP={p('N038a', 0)} />
								<CalcKeys x={90} y={690} w={920} p={Math.min(p('N039', 0), out(S('N041')))} stepP={p('N039', 2)} keys={['85.40', '×', sf >= S('N040') ? '0.9985' : '?', '=']} result="85.2719" resP={p('N040', 0)} />
								<CalcKeys x={90} y={695} w={920} p={p('N042', 0)} stepP={p('N042', 1)} keys={['85.50542', '×', '1.0015', '=']} result="85.6337 ✓" resP={p('N042a', 0)} />

								<RateLadder
									x={1060} y={265} w={770} p={p('N035', 0)}
									rungs={[
										{id: 'bs', name: 'Bill selling', val: sf >= S('N042a') ? '85.6337' : 'TT sell +0.15%', side: 'sell', glow: glowOf(sf, ['85.6337', 'bill'], S('N042a'), E('N042b'))},
										{id: 'ts', name: 'TT selling', val: sf >= S('N037') ? '85.5054' : 'ask +0.10%', side: 'sell', glow: glowOf(sf, ['85.5054', 'selling'], S('N037'), E('N037'))},
										{id: 'ib', name: 'Interbank', val: '85.40 / 85.42', side: 'mid'},
										{id: 'tb', name: 'TT buying', val: sf >= S('N038a') ? '85.3573' : 'bid −0.05%', side: 'buy', glow: glowOf(sf, ['85.3573', 'buying'], S('N038a'), E('N038a'))},
										{id: 'bb', name: 'Bill buying', val: sf >= S('N040') ? '85.2719' : 'bid −0.15%', side: 'buy', glow: glowOf(sf, ['85.2719', 'buying'], S('N040'), E('N040'))},
									]}
								/>

								<PauseCard f={sf} from={E('N035') - 4} to={H('N035') + 4} q="Note the margins & get your calculator" timerFrom={E('N035')} timerFrames={by['N035'].hold} />
								<PauseCard f={sf} from={E('N036') - 4} to={H('N036') + 4} q="Press: 85.42 × 1.001 =" timerFrom={E('N036')} timerFrames={by['N036'].hold} />
								<PauseCard f={sf} from={E('N038') - 4} to={H('N038') + 4} q="Press: 85.40 × 0.9995 =" timerFrom={E('N038')} timerFrames={by['N038'].hold} />
								<PauseCard f={sf} from={E('N039') - 4} to={H('N039') + 4} q="Bill buying = 85.40 × ? (15s)" timerFrom={E('N039')} timerFrames={by['N039'].hold} />
								<PauseCard f={sf} from={E('N042') - 4} to={H('N042') + 4} q="Press: 85.50542 × 1.0015 =" timerFrom={E('N042')} timerFrames={by['N042'].hold} />
							</Camera>
						)}
					</Scene>

					{/* ================ SCENE 7: Ch 2 — Board Match & Quick Checks (N043–N048) ================ */}
					<Scene a={S('N043')} b={S('N049')}>
						{(sf) => (
							<Camera f={sf} a={S('N043')} b={S('N049')} zoom={1.04}>
								<RateLadder
									x={100} y={275} w={760} p={p('N043', 0)}
									rungs={[
										{id: 'bs', name: 'Bill selling', val: '85.6337', side: 'sell'},
										{id: 'ts', name: 'TT selling', val: '85.5054', side: 'sell', glow: glowOf(sf, ['tt', 'closer'], S('N045'), E('N048'))},
										{id: 'ib', name: 'Interbank', val: '85.40 / 85.42', side: 'mid'},
										{id: 'tb', name: 'TT buying', val: '85.3573', side: 'buy', glow: glowOf(sf, ['tt', 'closer'], S('N045'), E('N048'))},
										{id: 'bb', name: 'Bill buying', val: '85.2719', side: 'buy'},
									]}
								/>
								<Pop x={920} y={275} p={p('N043', 0)} w={900}>
									<div style={{display: 'flex', flexDirection: 'column', gap: 22}}>
										<InfoCard title="MONDAY BOARD MATCH" tone="ok" w={900} size={50}>
											All 4 board rates derived from 85.40 / 85.42 ✓
										</InfoCard>
										<div style={{opacity: p('N044', 0), background: P.card, border: `4px solid ${P.gold}`, borderRadius: 20, padding: '18px 26px', fontFamily: FT.sans, fontWeight: 700, fontSize: 50}}>
											1. Closer to market: <span style={{opacity: p('N045', 0), color: P.ok}}>TT rates ✓</span>
										</div>
										<div style={{opacity: p('N045', 1), background: P.card, border: `4px solid ${P.gold}`, borderRadius: 20, padding: '18px 26px', fontFamily: FT.sans, fontWeight: 700, fontSize: 50}}>
											2. Who sets margin? <span style={{opacity: p('N046', 0), color: P.ok}}>The bank ✓ (FEDAI sets rule)</span>
										</div>
									</div>
								</Pop>
								<PauseCard f={sf} from={E('N044') - 4} to={H('N044') + 4} q="TT or bill: which sits closer to market?" timerFrom={E('N044')} timerFrames={by['N044'].hold} />
								<PauseCard f={sf} from={E('N045') - 4} to={H('N045') + 4} q="Who fixes the margin: FEDAI, RBI, or bank?" timerFrom={E('N045')} timerFrames={by['N045'].hold} />
							</Camera>
						)}
					</Scene>

					{/* ================ SCENE 8: Ch 3 — Five Counter Deals + Forward Rule (N049–N061) ================ */}
					<Scene a={S('N049')} b={S('N062')}>
						{(sf) => {
							const deals = [
								{id: 'N051', ans: 'N052', d: '1. Inward remittance', r: 'TT buying'},
								{id: 'N053', ans: 'N054', d: '2. Outward remittance (living)', r: 'TT selling'},
								{id: 'N055', ans: 'N056', d: '3. Export bill bought / disc.', r: 'Bill buying'},
								{id: 'N057', ans: 'N058', d: '4. Export bill on collection', r: 'TT buying (trap!)'},
								{id: 'N059', ans: 'N060', d: '5. Import bill retired', r: 'Bill selling'},
							];
							return (
								<Camera f={sf} a={S('N049')} b={S('N062')} zoom={1.03}>
									<ChapterStrip f={sf} from={W0('N049')} n={3} title="Which rate for which deal" />

									<Pop x={100} y={275} p={p('N049', 0)} q={out(S('N051'))} w={1720}>
										<InfoCard title="RECALL CHECK" w={1720} size={56}>
											<div>Bill selling: ask + margin, or TT selling + margin?</div>
											<div style={{opacity: p('N049a', 0), color: P.ok, marginTop: 14}}>TT selling + margin ✓</div>
										</InfoCard>
									</Pop>

									<RateLadder
										x={90} y={275} w={640} p={p('N051', 0)}
										rungs={[
											{id: 'bs', name: 'Bill selling', val: '85.6337', side: 'sell', glow: glowOf(sf, ['bill', 'selling'], S('N060'), E('N060'))},
											{id: 'ts', name: 'TT selling', val: '85.5054', side: 'sell', glow: glowOf(sf, ['tt', 'selling'], S('N054'), E('N054'))},
											{id: 'ib', name: 'Interbank', val: '85.40 / 85.42', side: 'mid'},
											{id: 'tb', name: 'TT buying', val: '85.3573', side: 'buy', glow: glowOf(sf, ['tt', 'buying'], S('N052'), E('N058'))},
											{id: 'bb', name: 'Bill buying', val: '85.2719', side: 'buy', glow: glowOf(sf, ['bill', 'buying'], S('N056'), E('N056'))},
										]}
									/>

									<Pop x={770} y={275} p={p('N051', 0)} w={1060}>
										<div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
											{deals.map((x) => (
												<div key={x.id} style={{
													opacity: p(x.id, 0), background: P.card, border: `4px solid ${x.id === 'N057' && sf >= S('N058') ? P.trap : P.gold}`,
													borderRadius: 18, padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
												}}>
													<span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink}}>{x.d}</span>
													<span style={{opacity: p(x.ans, 0), fontFamily: FT.sans, fontWeight: 800, fontSize: 48, color: x.id === 'N057' ? P.gold : P.ok}}>
														{x.r}
													</span>
												</div>
											))}
										</div>
									</Pop>

									<Pop x={770} y={725} p={Math.min(p('N058', 2), out(S('N061')))} w={1060}>
										<Tag2 bg="#3B1117" border={P.trap} size={48}>collection → TT buying, after Nostro credit</Tag2>
									</Pop>
									<Pop x={770} y={715} p={p('N061', 0)} w={1060}>
										<InfoCard title="TOP RULE" tone="ok" w={1060} size={48}>
											booked contract → the contract rate overrides the card rate
										</InfoCard>
									</Pop>

									<PauseCard f={sf} from={E('N049') - 4} to={H('N049') + 4} q="Bill selling: ask + margin or TT selling + margin?" timerFrom={E('N049')} timerFrames={by['N049'].hold} />
									<PauseCard f={sf} from={E('N051') - 4} to={H('N051') + 4} q="1. Remittance from abroad: which rate?" timerFrom={E('N051')} timerFrames={by['N051'].hold} />
									<PauseCard f={sf} from={E('N053') - 4} to={H('N053') + 4} q="2. Son's living expenses abroad: which rate?" timerFrom={E('N053')} timerFrames={by['N053'].hold} />
									<PauseCard f={sf} from={E('N055') - 4} to={H('N055') + 4} q="3. Export bill bought today: which rate?" timerFrom={E('N055')} timerFrames={by['N055'].hold} />
									<PauseCard f={sf} from={E('N057') - 4} to={H('N057') + 4} q="4. Export bill on collection: which rate?" timerFrom={E('N057')} timerFrames={by['N057'].hold} />
									<PauseCard f={sf} from={E('N059') - 4} to={H('N059') + 4} q="5. Import bill retired (no forward): which rate?" timerFrom={E('N059')} timerFrames={by['N059'].hold} />
								</Camera>
							);
						}}
					</Scene>

					{/* ================ SCENE 9: Ch 3 — Unpaid Export, Cancel, LC Import (N062–N070) ================ */}
					<Scene a={S('N062')} b={S('N071')}>
						{(sf) => (
							<Camera f={sf} a={S('N062')} b={S('N071')} zoom={1.04}>
								<Pop x={100} y={275} p={p('N062', 0)} q={out(S('N067'))} w={840}>
									<InfoCard title="UNPAID EXPORT BILL" tone="trap" w={840} size={50}>
										<div>Paid ₹ today · foreign buyer defaults</div>
										<div style={{opacity: p('N063', 0), color: P.soft, marginTop: 10}}>Not bill buying · not bill selling</div>
										<div style={{opacity: p('N064', 0), color: P.gold, marginTop: 10}}>
											Exporter owes $ → bank sells $ → <span style={{color: P.trap}}>TT selling</span>
										</div>
										<div style={{opacity: p('N065', 1), color: P.soft, marginTop: 10}}>
											Crystallisation day: bank&apos;s own policy (given in case)
										</div>
									</InfoCard>
								</Pop>
								<Pop x={980} y={275} p={p('N066', 0)} q={out(S('N067'))} w={840}>
									<InfoCard title="LATE PROCEEDS" tone="ok" w={840} size={50}>
										Dollars arrive later in Nostro → TT buying (or booked contract)
									</InfoCard>
								</Pop>

								<Pop x={100} y={275} p={p('N067', 0)} q={out(S('N069'))} w={840}>
									<InfoCard title="EXPORTER CANCEL (ON/AFTER DUE)" w={840} size={48}>
										cancel on/after due date: purchase contract (bank buys) → bank sells → TT selling
									</InfoCard>
								</Pop>
								<Pop x={980} y={275} p={p('N067a', 0)} q={out(S('N069'))} w={840}>
									<InfoCard title="IMPORTER CANCEL (ON/AFTER DUE)" w={840} size={48}>
										<div>sale contract (bank sells) → bank buys → TT buying</div>
										<div style={{color: P.soft, marginTop: 10}}>Before due date → forward rate</div>
									</InfoCard>
								</Pop>
								<Pop x={960} y={665} p={p('N068', 0)} q={out(S('N069'))} center w={1200}>
									<Tag2 bg={P.q} border={P.ink} size={58}>MEMORY HOOK: undo → flip sides, TT rung</Tag2>
								</Pop>

								<Pop x={100} y={275} p={p('N069', 0)} w={840}>
									<InfoCard title="EXPORT BILL (UNPAID)" tone="trap" w={840} size={50}>
										Bought, $ never came → undo → TT selling
									</InfoCard>
								</Pop>
								<Pop x={980} y={275} p={p('N070', 0)} w={840}>
									<InfoCard title="IMPORT BILL (LC) · NO FLIP" tone="ok" w={840} size={50}>
										Already sold $ to supplier → sale stands → bill selling (or contract)
									</InfoCard>
								</Pop>

								<PauseCard f={sf} from={E('N062') - 4} to={H('N062') + 4} q="Unpaid export bill crystallised: which rate?" timerFrom={E('N062')} timerFrames={by['N062'].hold} />
								<PauseCard f={sf} from={E('N066') - 4} to={H('N066') + 4} q="Dollars arrive later after crystallisation: which rate?" timerFrom={E('N066')} timerFrames={by['N066'].hold} />
								<PauseCard f={sf} from={E('N069') - 4} to={H('N069') + 4} q="Paid under LC, importer late: does side flip?" timerFrom={E('N069')} timerFrames={by['N069'].hold} />
							</Camera>
						)}
					</Scene>

					{/* ================ SCENE 10: Ch 3 — Three Counter Cases & Wrap (N071–N074) ================ */}
					<Scene a={S('N071')} b={S('N075')}>
						{(sf) => (
							<Camera f={sf} a={S('N071')} b={S('N075')} zoom={1.04}>
								<Pop x={100} y={275} p={p('N071', 0)} w={1720}>
									<div style={{display: 'flex', flexDirection: 'column', gap: 22}}>
										<div style={{background: P.card, border: `4px solid ${P.gold}`, borderRadius: 20, padding: '18px 28px', display: 'flex', justifyContent: 'space-between'}}>
											<span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 50}}>1. Importer&apos;s advance payment abroad</span>
											<span style={{opacity: p('N072', 0), color: P.trap, fontFamily: FT.sans, fontWeight: 800, fontSize: 50}}>TT selling ✓</span>
										</div>
										<div style={{opacity: p('N072', 1), background: P.card, border: `4px solid ${P.gold}`, borderRadius: 20, padding: '18px 28px', display: 'flex', justifyContent: 'space-between'}}>
											<span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 50}}>2. Crystallised export bill · $ arrive late</span>
											<span style={{opacity: p('N073', 0), color: P.ok, fontFamily: FT.sans, fontWeight: 800, fontSize: 50}}>TT buying ✓</span>
										</div>
										<div style={{opacity: p('N073', 1), background: P.card, border: `4px solid ${P.gold}`, borderRadius: 20, padding: '18px 28px', display: 'flex', justifyContent: 'space-between'}}>
											<span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 50}}>3. Forward contract 85.30 · bill bought</span>
											<span style={{opacity: p('N073a', 0), color: P.gold, fontFamily: FT.sans, fontWeight: 800, fontSize: 50}}>85.30 contract ✓</span>
										</div>
									</div>
								</Pop>
								<Pop x={960} y={715} p={p('N074', 0)} center w={1620}>
									<InfoCard title="CHAPTER 3 RULE" tone="ok" w={1620} size={52}>
										Undo → flip sides (TT rung) · Unpaid import bill → no flip
									</InfoCard>
								</Pop>
								<PauseCard f={sf} from={E('N071') - 4} to={H('N071') + 4} q="1. Importer advance abroad: which rate?" timerFrom={E('N071')} timerFrames={by['N071'].hold} />
								<PauseCard f={sf} from={E('N072') - 4} to={H('N072') + 4} q="2. Crystallised bill, $ arrive later: which rate?" timerFrom={E('N072')} timerFrames={by['N072'].hold} />
								<PauseCard f={sf} from={E('N073') - 4} to={H('N073') + 4} q="3. Forward 85.30 booked, bill bought: which rate?" timerFrom={E('N073')} timerFrames={by['N073'].hold} />
							</Camera>
						)}
					</Scene>

					{/* ================ SCENE 11: Close Blueprint — Sums & Today's Case (N075–N076l) ================ */}
					<Scene a={S('N075')} b={S('N076m')}>
						{(sf) => (
							<Camera f={sf} a={S('N075')} b={S('N076m')} zoom={1.03}>
								<Pop x={100} y={275} p={p('N075', 0)} q={out(S('N076c'))} w={840}>
									<InfoCard title="FATHER · $18,000 OUT" w={840} size={50}>
										<div style={{opacity: p('N075a', 0)}}>TT selling = 85.5054</div>
										<div style={{opacity: p('N075b', 0), color: P.inr, fontFamily: FT.mono, fontSize: 56, marginTop: 14}}>
											18,000 × 85.5054 = ₹15,39,097.20
										</div>
									</InfoCard>
								</Pop>
								<Pop x={980} y={275} p={p('N076', 0)} q={out(S('N076c'))} w={840}>
									<InfoCard title="EXPORTER · $40,000 BILL" w={840} size={50}>
										<div style={{opacity: p('N076a', 0)}}>Bill buying = 85.2719</div>
										<div style={{opacity: p('N076b', 0), color: P.inr, fontFamily: FT.mono, fontSize: 54, marginTop: 14}}>
											40,000 × 85.2719 = ₹34,10,876.00
										</div>
									</InfoCard>
								</Pop>

								<Pop x={90} y={252} p={p('N076c', 0)} w={1740}>
									<InfoCard title="TODAY'S STYLE · BUILD EVERY MIDDLE RATE" w={1740} size={48}>
										<span style={{opacity: p('N076d', 0)}}>Import bill <span style={{color: P.usd}}>$25,000</span></span>
										<span style={{opacity: p('N076d', 2)}}> · Screen <span style={{color: P.boardInk}}>84.60 / 84.64</span></span>
										<span style={{opacity: p('N076d', 3)}}> · TT sell +0.15% · bill sell +0.20%</span>
										<span style={{opacity: p('N076d', 4), textDecoration: sf >= S('N076f') ? 'line-through' : undefined, color: sf >= S('N076f') ? P.trap : P.ink}}> · TT buy −0.05%</span>
									</InfoCard>
								</Pop>

								<Pop x={90} y={525} p={p('N076f', 0)} q={out(S('N076g'))} w={1740}>
									<Tag2 bg={P.ok} border={P.ok} size={56}>Step 1: Bank sells → bill selling · Ignore TT buy −0.05% (distractor)</Tag2>
								</Pop>

								<CalcKeys x={90} y={525} w={1740} p={Math.min(p('N076g', 0), out(S('N076i')))} stepP={p('N076g', 2)} keys={['84.64', '×', '1.0015', '=']} result="84.76696 (keep full)" resP={p('N076h', 0)} />
								<CalcKeys x={90} y={525} w={1740} p={Math.min(p('N076i', 0), out(S('N076k')))} stepP={p('N076i', 2)} keys={['84.76696', '×', '1.002', '=']} result="84.9365 ✓" resP={p('N076j', 0)} />
								<Pop x={90} y={715} p={Math.min(p('N076j', 1), out(S('N076k')))} w={1740}>
									<Tag2 bg="#3B1117" border={P.trap} size={50}>84.8093 = ask + bill margin ✗ (planted trap)</Tag2>
								</Pop>
								<CalcKeys x={90} y={525} w={1740} p={p('N076k', 0)} stepP={p('N076k', 2)} keys={['25000', '×', '84.9365', '=']} result="₹21,23,412.50 ✓" resP={p('N076l', 0)} />

								<PauseCard f={sf} from={E('N075') - 4} to={H('N075') + 4} q="$18,000 out: which rate?" timerFrom={E('N075')} timerFrames={by['N075'].hold} />
								<PauseCard f={sf} from={E('N075a') - 4} to={H('N075a') + 4} q="Compute: 18,000 × 85.5054 = ?" timerFrom={E('N075a')} timerFrames={by['N075a'].hold} />
								<PauseCard f={sf} from={E('N076') - 4} to={H('N076') + 4} q="$40,000 bill bought: which rate?" timerFrom={E('N076')} timerFrames={by['N076'].hold} />
								<PauseCard f={sf} from={E('N076a') - 4} to={H('N076a') + 4} q="Compute: 40,000 × 85.2719 = ?" timerFrom={E('N076a')} timerFrames={by['N076a'].hold} />
								<PauseCard f={sf} from={E('N076e') - 4} to={H('N076e') + 4} q="Step 1: which side and which rung?" timerFrom={E('N076e')} timerFrames={by['N076e'].hold} />
								<PauseCard f={sf} from={E('N076g') - 4} to={H('N076g') + 4} q="Step 2: press 84.64 × 1.0015 =" timerFrom={E('N076g')} timerFrames={by['N076g'].hold} />
								<PauseCard f={sf} from={E('N076i') - 4} to={H('N076i') + 4} q="Step 3: press × 1.002 = (round 4 dec)" timerFrom={E('N076i')} timerFrames={by['N076i'].hold} />
								<PauseCard f={sf} from={E('N076k') - 4} to={H('N076k') + 4} q="Step 4: press 25000 × 84.9365 =" timerFrom={E('N076k')} timerFrames={by['N076k'].hold} />
							</Camera>
						)}
					</Scene>

					{/* ================ SCENE 12: Close — Past-Exam Round, 6 Questions (N076m–N076y) ================ */}
					<Scene a={S('N076m')} b={S('N077')}>
						{(sf) => (
							<Camera f={sf} a={S('N076m')} b={S('N077')} zoom={1.03}>
								<Pop x={90} y={268} p={p('N076m', 0)} q={out(S('N076n'))} w={1740}>
									<InfoCard title="PAST-EXAM ROUND · 6 QUESTIONS" w={1740} size={64}>
										Answer in the pause before I do
									</InfoCard>
								</Pop>

								<Pop x={90} y={268} p={p('N076n', 0)} q={out(S('N076p'))} w={1740}>
									<InfoCard title="Q1 · WHICH IS NOT CORRECT?" w={1740} size={48}>
										<div>
											<span style={{opacity: 0.35 + 0.65 * p('N076n', 2)}}>A: collection → TT buying</span>
											<span style={{opacity: 0.35 + 0.65 * p('N076n', 3)}}> · B: LC unpaid → no flip</span>
										</div>
										<div style={{marginTop: 10}}>
											<span style={{opacity: 0.35 + 0.65 * p('N076n', 4)}}>C: FEDAI fixes bank margin</span>
											<span style={{opacity: 0.35 + 0.65 * p('N076n', 5)}}> · D: forward beats board</span>
										</div>
										<div style={{opacity: p('N076o', 0), color: P.ok, marginTop: 16}}>Answer: C ✗ (each bank sets its own margin)</div>
									</InfoCard>
								</Pop>

								<Pop x={90} y={268} p={p('N076p', 0)} q={out(S('N076r'))} w={1740}>
									<InfoCard title="Q2 · STATEMENT CHECK" w={1740} size={48}>
										<div>
											<span style={{opacity: 0.35 + 0.65 * p('N076p', 1)}}>1: TT closer than bill</span>
											<span style={{opacity: 0.35 + 0.65 * p('N076p', 2)}}> · 2: bill buying lowest</span>
											<span style={{opacity: 0.35 + 0.65 * p('N076p', 3)}}> · 3: bill sell = ask + margin</span>
										</div>
										<div style={{opacity: p('N076q', 0), color: P.ok, marginTop: 16}}>Answer: 1 ✓ and 2 ✓ (3 ✗ built on TT selling)</div>
									</InfoCard>
								</Pop>

								<Pop x={90} y={268} p={p('N076r', 0)} q={out(S('N076t'))} w={1740}>
									<InfoCard title="Q3 · FORWARD CANCELLED" w={1740} size={52}>
										<div>Exporter forward cancelled on due date → ?</div>
										<div style={{opacity: p('N076s', 0), color: P.ok, marginTop: 16}}>Answer: TT selling (undo a purchase)</div>
									</InfoCard>
								</Pop>

								<Pop x={90} y={268} p={p('N076t', 0)} q={out(S('N076v'))} w={1740}>
									<InfoCard title="Q4 · TYPED ANSWER (NO OPTIONS)" w={1740} size={50}>
										<div>84.60 / 84.64 · TT buy −0.05% · $10,000 in → ₹?</div>
										<div style={{opacity: p('N076u', 0), color: P.inr, fontFamily: FT.mono, marginTop: 16}}>
											84.60 × 0.9995 = 84.5577 × 10000 = ₹8,45,577 ✓
										</div>
									</InfoCard>
								</Pop>

								<Pop x={90} y={268} p={p('N076v', 0)} q={out(S('N076x'))} w={1740}>
									<InfoCard title="Q5 · EXPORT BILL NEGOTIATED" w={1740} size={52}>
										<div>Bill negotiated today, $ in Nostro weeks later → ?</div>
										<div style={{opacity: p('N076w', 0), color: P.ok, marginTop: 16}}>Answer: Bill buying ✓</div>
									</InfoCard>
								</Pop>

								<Pop x={90} y={268} p={p('N076x', 0)} w={1740}>
									<InfoCard title="Q6 · MULTIPLIER" w={1740} size={52}>
										<div>Bill selling margin 0.20% → multiply TT selling by ?</div>
										<div style={{opacity: p('N076y', 0), color: P.ok, fontFamily: FT.mono, marginTop: 16}}>Answer: × 1.002 ✓</div>
									</InfoCard>
								</Pop>

								<PauseCard f={sf} from={E('N076n') - 4} to={H('N076n') + 4} q="Q1: Which is NOT correct (A, B, C, or D)?" timerFrom={E('N076n')} timerFrames={by['N076n'].hold} />
								<PauseCard f={sf} from={E('N076p') - 4} to={H('N076p') + 4} q="Q2: Statements 1, 2, 3 — which are correct?" timerFrom={E('N076p')} timerFrames={by['N076p'].hold} />
								<PauseCard f={sf} from={E('N076r') - 4} to={H('N076r') + 4} q="Q3: Exporter forward cancelled on due date?" timerFrom={E('N076r')} timerFrames={by['N076r'].hold} />
								<PauseCard f={sf} from={E('N076t') - 4} to={H('N076t') + 4} q="Q4: 84.60 / 84.64 · TT buy −0.05% · $10,000 → ₹?" timerFrom={E('N076t')} timerFrames={by['N076t'].hold} />
								<PauseCard f={sf} from={E('N076v') - 4} to={H('N076v') + 4} q="Q5: Bill negotiated today, $ later → which rate?" timerFrom={E('N076v')} timerFrames={by['N076v'].hold} />
								<PauseCard f={sf} from={E('N076x') - 4} to={H('N076x') + 4} q="Q6: 0.20% margin → multiply TT selling by ?" timerFrom={E('N076x')} timerFrames={by['N076x'].hold} />
							</Camera>
						)}
					</Scene>

					{/* ================ SCENE 13: Close — Map, Homework & Next Class (N077–N083) ================ */}
					<Scene a={S('N077')} b={TOTAL}>
						{(sf) => {
							const filled = sf >= S('N080') ? 5 : sf >= S('N079') ? 2 : sf >= S('N078') ? 1 : 0;
							const lit = sf >= S('N080') ? 3 : sf >= S('N079') ? 2 : sf >= S('N078') ? 1 : 0;
							const fly = p('N082', 0);
							return (
								<Camera f={sf} a={S('N077')} b={TOTAL} zoom={1.03}>
									<MapBoard filled={filled} lit={lit} p={Math.min(p('N077', 0), out(S('N080a')))} />

									<Pop x={140} y={320} p={Math.min(p('N080a', 0), out(S('N081')))} w={1640}>
										<InfoCard title="TODAY'S CHECKLIST" tone="ok" w={1640} size={58}>
											<div>✓ 1. Pick the bank&apos;s side (IN = buy · OUT = sell)</div>
											<div style={{marginTop: 14}}>✓ 2. Build the 4 board rates (bill sell on TT sell)</div>
											<div style={{marginTop: 14}}>✓ 3. Map any deal — even when it flips or fails</div>
										</InfoCard>
									</Pop>

									<Pop x={140} y={290} p={Math.min(p('N081', 0), out(S('N082')))} w={1640}>
										<InfoCard title="HOMEWORK · 2 MINUTES TONIGHT" w={1640} size={56}>
											Draw the 5-rung ladder from memory, top to bottom
										</InfoCard>
									</Pop>

									<Pop x={140} y={290} p={Math.min(p('N082', 0), out(S('N083')))} w={1640}>
										<InfoCard title="NEXT CLASS" w={1640} size={56}>
											<div>Father&apos;s <span style={{color: P.usd}}>$18,000</span> crosses the sea → Nostro account</div>
											<div style={{marginTop: 22, height: 84, position: 'relative', background: P.board, borderRadius: 18, overflow: 'hidden', border: `3px solid ${P.usd}`}}>
												<div style={{position: 'absolute', left: `${Math.round(8 + 72 * fly)}%`, top: 10, background: P.ok, color: P.qInk, borderRadius: 12, padding: '6px 24px', fontFamily: FT.mono, fontWeight: 800, fontSize: 48}}>
													$18,000 →
												</div>
											</div>
										</InfoCard>
									</Pop>

									<Pop x={960} y={400} p={p('N083', 0)} center w={1400}>
										<InfoCard title="WELL DONE TODAY" w={1400} size={64}>
											Keep that counter in your head · see you soon
										</InfoCard>
									</Pop>

									<PauseCard f={sf} from={E('N077') - 4} to={H('N077') + 4} q="Step 1: what do you ask first at any counter?" timerFrom={E('N077')} timerFrames={by['N077'].hold} />
									<PauseCard f={sf} from={E('N078') - 4} to={H('N078') + 4} q="Step 2: how do you choose TT vs bill?" timerFrom={E('N078')} timerFrames={by['N078'].hold} />
									<PauseCard f={sf} from={E('N079') - 4} to={H('N079') + 4} q="Step 3: importer cancels forward on due date?" timerFrom={E('N079')} timerFrames={by['N079'].hold} />
								</Camera>
							);
						}}
					</Scene>
				</AbsoluteFill>
			) : null}

			{!layer || layer === 'notes' ? <CleanNotes f={f} suppressRanges={suppressNotes} /> : null}
			{!layer || layer === 'caption' ? <Captions f={f} blueRanges={blueRanges} /> : null}
			{!layer && voice ? <Audio src={staticFile(voice)} /> : null}
		</Root>
	);
};
