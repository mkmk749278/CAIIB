// A00c · "The market behind the counter" · Class Edition (script c14.2, LOCKED).
// Built on the shared CAIIB notebook kit: cream squared paper, ink drawings built step by step,
// handwritten top-band notes, pause checks on every hold, and the 5-branch lesson map.
import React from 'react';
import {AbsoluteFill, Audio, getInputProps, staticFile, useCurrentFrame} from 'remotion';
import tl from './a00c_lines.json';
import {tw} from './theme';
import {PauseCard} from './parts';
import {Page, Thoughts, P, FT} from './kit/look';
import {GrowMap, Branch} from './kit/mindmap';
import {makeFlow, XF, Timeline} from './kit/flow';
import {ClassBar} from './kit/classroom';
import {
        Pop, Tag2, Hand, Fig, Speech, Cross, Tick, Counter, Receipt, Coat, Bill,
        WorldStrip, CENTRES, SeeSaw, Ledger, Hand2, ClockBand, InfoCard, PriceTag, Coin,
} from './kit/forex';


const CAP: [RegExp, string][] = [
        [/thirty-first of December twenty twenty-six/gi, '31 December 2026'],
        [/June twenty twenty-three/gi, 'June 2023'],
        [/nineteen ninety-nine/gi, '1999'],
        [/nineteen seventy-three/gi, '1973'],
        [/nineteen seventy-one/gi, '1971'],
        [/nineteen seventy-five/gi, '1975'],
        [/nineteen ninety-one/gi, '1991'],
        [/nineteen ninety-two/gi, '1992'],
        [/nineteen ninety-three/gi, '1993'],
        [/nineteen ninety-four/gi, '1994'],
        [/June two thousand/gi, 'June 2000'],
        [/July twenty eighteen/gi, 'July 2018'],
        [/eighty-seven and a half/gi, '87.5'],
        [/eighty-five sixty-five/gi, '85.65'],
        [/eighty-five twenty/gi, '85.20'],
        [/eighty-five rupees/gi, '₹85'],
        [/eighty-five/gi, '85'],
        [/seventy-five basket/gi, '1975 basket'],
        [/ninety-one devaluation/gi, '1991 devaluation'],
        [/ninety-two dual rate/gi, '1992 dual rate'],
        [/ninety-three unified/gi, '1993 unified'],
        [/ninety-four current account/gi, '1994 current account'],
        [/Not ninety-one/gi, 'Not 1991'],
        [/Not ninety-two/gi, 'Not 1992'],
        [/in ninety-three/gi, 'in 1993'],
        [/since ninety-four/gi, 'since 1994'],
        [/forty and sixty/gi, '40% and 60%'],
        [/forty percent/gi, '40%'],
        [/sixty percent/gi, '60%'],
        [/eighteen percent/gi, '18%'],
        [/seven percent/gi, '7%'],
        [/three percent/gi, '3%'],
        [/fifteen-minute/gi, '15-minute'],
        [/half past eleven and half past twelve/gi, '11.30 and 12.30'],
        [/half past one/gi, '1.30'],
        [/nine in the morning to five in the evening/gi, '9 a.m. to 5 p.m.'],
        [/eleven in the morning\./gi, '11 a.m.'],
        [/eleven in the morning/gi, '11 a.m.'],
        [/dollar deposits four/gi, 'dollar deposits 4%'],
        [/instead of four/gi, 'instead of 4%'],
        [/Article Eight/gi, 'Article VIII'],
];


const FL = makeFlow(tl as unknown as Timeline, CAP, {pen: true});
const {TOTAL, by, S, E, H, at, W0, sk, ap, glowOf, B, W, Notes, ChapterStrip, Captions, Scene} = FL;


// Lesson map (A00c_map_nodes.md): 5 branches in teaching order, <= 3 leaves of <= 4 words each.
const MAP: {centre: [string, string]; branches: Branch[]} = {
        centre: ['The market', 'behind the counter'],
        branches: [
                {title: 'What forex is', leaves: ['money + 3 pockets', 'FEMA s. 2(m), 2(n)']},
                {title: 'Price & market', leaves: ['₹ per 1 USD', 'OTC · 6 players', 'interbank + margin']},
                {title: 'Deal dates', leaves: ['cash · tom · spot', 'spot = 2nd day', 'early ← · sudden →']},
                {title: 'Why rates move', leaves: ['one see-saw', 'economy · plumbing · mood', 'PPP · forward discount']},
                {title: 'Regimes & RBI', leaves: ['par value → 1993', 'managed float · RBI', 'FBIL reference rate']},
        ],
};


// ---- Teacher's notes (top band y = 92; never active during a PauseCard) ----
const c = {center: true};
const T = 92;
B('N001', 1, 'Module A · class 1', 960, T, c);
B('N003', 0, 'last time: paper → today: subject', 960, T, c);
B('N006', 1, 'easy now ≠ remembered in May', 960, T, c);
B('N009', 0, '₹ in, $ out', 960, T, c);
B('N010', 0, '11 a.m. at the counter', 1180, T);
B('N014', 0, 'answer: at the end', 960, T, c);
B('N016', 0, 'rupees → not forex?', 960, T, c);
B('N018', 1, 'in force 1 June 2000 · replaced FERA', 960, T, {center: true, size: 50});
B('N018', 3, 'Regulation → Management', 960, T, c);
B('N021', 1, 'foreign currency = the money itself', 960, T, {center: true, size: 52});
B('N024', 3, 'rare at the counter · know the shape', 960, T, {center: true, size: 50});
B('N027', 2, 'drawn abroad → forex, even in ₹', 960, T, {center: true, size: 52});
B('N028', 1, 'money + 3 pockets', 960, T, c);
B('N039', 1, 'drawn & paid in India → not forex', 960, T, {center: true, size: 50});
B('N033a', 0, 'direct quote = ₹ for 1 unit FCY', 960, T, {center: true, size: 52});
B('N102', 0, 'more ₹ per $ = weaker ₹', 960, T, c);
B('N035', 3, 'same rate, opposite feelings', 960, T, c);
B('N045', 1, 'OTC = no exchange in between', 960, T, c);
B('N047', 2, 'round the clock, weekdays', 960, T, c);
B('N048', 0, 'India: Mon–Fri, 9 a.m.–5 p.m. IST', 960, T, {center: true, size: 50});
B('N055', 0, 'protecting, not betting', 960, T, c);
B('N057', 3, 'arbitrage keeps prices close', 960, T, c);
B('N059', 1, 'merchant = any customer', 960, T, c);
B('N069', 0, 'value date = settlement day', 960, T, c);
B('N076', 4, 'same day = cash', 960, T, c);
B('N078', 0, 'default quote = spot', 960, T, c);
B('N081', 1, 'need it sooner → cash deal', 960, T, c);
B('N082', 0, 'holidays skipped like weekends', 960, T, c);
B('N088', 0, 'known early → go back', 960, T, c);
B('N099', 1, 'buyers > sellers → ₹ weakens', 960, T, c);
B('N100', 0, 'sellers > buyers → ₹ strengthens', 960, T, c);
B('N104', 1, 'not your branch current account', 960, T, {center: true, size: 50});
B('N112', 0, 'PPP = the idea only', 960, T, c);
B('N118', 2, 'inflation → weaker ₹', 960, T, c);
B('N112c', 1, '85 × 1.07 ÷ 1.04 ≈ 87.45', 960, T, c);
B('N112d', 6, 'sums: the forward-rate class', 960, T, c);
B('N112f', 0, 'today vs forward: two questions', 960, T, c);
B('N128', 0, 'devaluation vs depreciation', 960, T, c);
B('N136', 5, 'that was then · no official rate now', 960, T, {center: true, size: 50});
B('N141', 1, '1991 devalued · 1992 dual · 1993 unified', 960, T, {center: true, size: 46});
B('N143a', 2, 'RBI until Jul 2018 · FBIL since 10 Jul', 960, T, {center: true, size: 48});
B('N143c', 0, 'benchmark, not imposed', 960, T, c);
B('N150', 0, 'neither! market + margin', 960, T, c);
W('N159', 'four', 1, '4–5: ready · fewer: rewatch tonight', 960, T, {center: true, size: 48});
B('N167', 1, 'sums: next forex-sums classes', 960, T, c);
B('N168', 0, 'redraw from memory · 2 min', 960, T, c);
B('N170', 0, "that's our class", 960, T, c);


// ---- Reusable lesson-specific SVG & layout components ----
const INK = {stroke: P.ink, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};


const Full: React.FC<{o: number; children: React.ReactNode}> = ({o, children}) =>
        o <= 0 ? null : <AbsoluteFill style={{background: P.paper, opacity: o}}>{children}</AbsoluteFill>;


/** Animated live-drawn board mark (underline, box, circle, or strike) using strokeDashoffset. */
const StrokeMark: React.FC<{
        kind: 'underline' | 'box' | 'circle' | 'strike';
        x: number; y: number; w: number; h: number; p: number; color?: string; strokeWidth?: number;
}> = ({kind, x, y, w, h, p, color = P.gold, strokeWidth = 7}) => {
        const q = Math.max(0, Math.min(1, p));
        if (q <= 0) return null;
        let d = '';
        if (kind === 'underline') d = `M 4 ${h - 4} Q ${w * 0.5} ${h - 10} ${w - 4} ${h - 5}`;
        else if (kind === 'box') d = `M 6 6 H ${w - 6} V ${h - 6} H 6 Z`;
        else if (kind === 'circle') {
                const rx = w / 2 - 6, ry = h / 2 - 6;
                d = `M ${w / 2} 6 A ${rx} ${ry} 0 1 1 ${w / 2 - 0.1} 6 Z`;
        } else {
                d = `M 4 ${h - 6} L ${w - 4} 6`;
        }
        return (
                <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', pointerEvents: 'none'}} width={w} height={h}>
                        <path d={d} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - q} />
                </svg>
        );
};


/** Calculator key strip: each key in a monospace rounded box, result bold at end. */
const KeyStrip: React.FC<{keys: string[]; result: string; p: number}> = ({keys, result, p}) => {
        if (p <= 0) return null;
        return (
                <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, opacity: p, background: '#fff', border: `3px solid ${P.ink}`, borderRadius: 16, padding: '12px 20px', boxShadow: '6px 6px 0 rgba(31,42,55,0.12)'}}>
                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 28, letterSpacing: 2, color: P.soft, marginRight: 6}}>KEYS</span>
                        {keys.map((k, i) => (
                                <span key={i} style={{fontFamily: FT.mono, fontWeight: 600, fontSize: 40, color: P.ink, background: '#F4EEE1', border: `3px solid ${P.ink}`, borderRadius: 10, padding: '4px 14px'}}>
                                        {k}
                                </span>
                        ))}
                        <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 44, color: P.ink, marginLeft: 10}}>{result}</span>
                </div>
        );
};


/** Margin notebook that slides in and accepts handwritten summary lines. */
const MarginNotebook: React.FC<{x: number; y: number; p: number; q?: number; title: string; lines: {text: string; p: number}[]}> = ({x, y, p, q = 1, title, lines}) => (
        <Pop x={x} y={y} p={p} q={q}>
                <div style={{width: 500, background: '#FBF7EC', border: `4px solid ${P.ink}`, borderLeft: `14px solid ${P.roof}`, borderRadius: 14, padding: '18px 24px', boxShadow: '8px 8px 0 rgba(31,42,55,0.14)'}}>
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `2px solid ${P.grid}`, paddingBottom: 8, marginBottom: 10}}>
                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 28, letterSpacing: 2, color: P.soft}}>{title}</span>
                                <svg width={36} height={36} viewBox="0 0 36 36">
                                        <path d="M6 30 L12 14 L26 4 L32 10 L22 24 Z" fill={P.gold} stroke={P.ink} strokeWidth={2.5} strokeLinejoin="round" />
                                </svg>
                        </div>
                        {lines.map((ln, i) => (
                                <div key={i} style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 42, lineHeight: 1.2, color: P.ink, opacity: ln.p, marginTop: 6}}>
                                        {ln.text}
                                </div>
                        ))}
                </div>
        </Pop>
);


/** London bank draft card used in Chapter 1 puzzle. */
const DraftCard: React.FC<{x: number; y: number; p: number; q?: number; s?: number; qMark?: number; okMark?: number}> = ({x, y, p, q = 1, s = 1, qMark = 0, okMark = 0}) => (
        <Pop x={x} y={y} p={p} q={q}>
                <div style={{transform: `scale(${s})`, transformOrigin: '0 0', width: 520, background: '#FBF7EC', border: `4px solid ${P.ink}`, borderRadius: 16, padding: '20px 26px', boxShadow: '8px 8px 0 rgba(31,42,55,0.15)', position: 'relative'}}>
                        <div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: P.soft}}>BANK DRAFT</div>
                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 40, color: P.ink, marginTop: 8}}>drawn in London</div>
                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 40, color: P.ink, marginTop: 4}}>payable in ₹</div>
                        {qMark > 0 ? <div style={{position: 'absolute', right: -24, top: -24, opacity: qMark, width: 68, height: 68, borderRadius: 34, background: P.gold, border: `4px solid ${P.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 42, color: P.ink}}>?</div> : null}
                        {okMark > 0 ? <div style={{position: 'absolute', right: -24, top: -24, opacity: okMark, width: 68, height: 68, borderRadius: 34, background: P.ok, border: `4px solid ${P.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 42, color: '#fff'}}>✓</div> : null}
                </div>
        </Pop>
);


/** Flat ink umbrella for hedging = protect. */
const UmbrellaIcon: React.FC<{glow?: number}> = ({glow = 0}) => (
        <svg width={120} height={120} viewBox="0 0 120 120" style={{overflow: 'visible'}}>
                {glow > 0 ? <circle cx={60} cy={60} r={56} fill={P.gold} opacity={0.45 * glow} /> : null}
                <path d="M16 64 C 16 26, 104 26, 104 64 Q 82 52 60 64 Q 38 52 16 64 Z" fill={P.sea} {...INK} />
                <path d="M60 24 V 96 C 60 108, 44 108, 44 96" fill="none" {...INK} />
        </svg>
);


/** Reusable day strip for Chapter 3 value-date drills. */
const WeekCal: React.FC<{
        x: number; y: number; p: number; q?: number;
        days: {label: string; sub?: string; struck?: 'grey' | 'red'; num?: string; spot?: boolean; p?: number}[];
}> = ({x, y, p, q = 1, days}) => (
        <Pop x={x} y={y} p={p} q={q}>
                <div style={{display: 'flex', gap: 16}}>
                        {days.map((d, i) => {
                                const vis = d.p ?? 1;
                                return (
                                        <div key={i} style={{position: 'relative', width: 220, opacity: vis, background: d.spot ? P.ink : '#fff', color: d.spot ? '#fff' : P.ink, border: `4px solid ${d.spot ? P.ok : P.ink}`, borderRadius: 16, padding: '14px 12px', textAlign: 'center', boxShadow: '6px 6px 0 rgba(31,42,55,0.12)'}}>
                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 36}}>{d.label}</div>
                                                {d.sub ? <div style={{fontFamily: FT.sans, fontWeight: 600, fontSize: 28, color: d.spot ? '#E4D8BD' : P.soft, marginTop: 4}}>{d.sub}</div> : null}
                                                {d.num ? <div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 38, color: d.spot ? '#fff' : P.ink, marginTop: 6}}>{d.num}</div> : null}
                                                {d.struck ? (
                                                        <svg style={{position: 'absolute', inset: 0}} width={220} height={130}>
                                                                <line x1={18} y1={18} x2={202} y2={112} stroke={d.struck === 'red' ? P.risk : P.faint} strokeWidth={8} strokeLinecap="round" />
                                                                <line x1={202} y1={18} x2={18} y2={112} stroke={d.struck === 'red' ? P.risk : P.faint} strokeWidth={8} strokeLinecap="round" />
                                                        </svg>
                                                ) : null}
                                        </div>
                                );
                        })}
                </div>
        </Pop>
);


/** Thin order book tipped by one large order (N108). */
const ThinOrderBook: React.FC<{p: number}> = ({p}) => (
        <svg width={260} height={150} viewBox="0 0 260 150" style={{opacity: p}}>
                <rect x={10} y={14} width={240} height={122} rx={12} fill="#FBF7EC" {...INK} />
                <text x={130} y={44} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 26, fill: P.soft}}>THIN ORDER BOOK</text>
                <rect x={28} y={62} width={44} height={18} rx={4} fill={P.steel} />
                <rect x={28} y={90} width={52} height={18} rx={4} fill={P.steel} />
                <rect x={105} y={62} width={126} height={46} rx={8} fill={P.gold} stroke={P.ink} strokeWidth={3} />
                <text x={168} y={94} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 26, fill: P.ink}}>1 big order</text>
        </svg>
);


/** India's road in TWO stretches (controlled to 1991; 4 reform steps 1991–94). */
const RoadTwoStretch: React.FC<{
        y: number; p: number; revealed: number; dimSteps?: number; circle1993?: number; glow1993?: number;
}> = ({y, p, revealed, dimSteps = 0, circle1993 = 0, glow1993 = 0}) => {
        const posts = [
                {t: 'par value', s: 'Bretton Woods', x: 200, stretch: 0},
                {t: '1971', s: 'linked to £', x: 430, stretch: 0},
                {t: 'Sept 1975', s: 'basket peg', x: 660, stretch: 0},
                {t: 'Jul 1991', s: '2 rounds · ≈ 18%', x: 960, stretch: 1},
                {t: 'Mar 1992', s: 'LERMS · dual', x: 1210, stretch: 1},
                {t: 'Mar 1993', s: 'unified', x: 1460, stretch: 1},
                {t: 'Aug 1994', s: 'CA convertible', x: 1710, stretch: 1},
        ];
        return (
                <svg style={{position: 'absolute', left: 0, top: y, opacity: p, overflow: 'visible'}} width={1920} height={310} viewBox="0 0 1920 310">
                        {/* Stretch 1: controlled years */}
                        <rect x={110} y={190} width={670} height={48} rx={24} fill="#CFC3A6" stroke={P.ink} strokeWidth={3} />
                        <text x={445} y={272} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 28, fill: P.soft}}>CONTROLLED · TO 1991</text>
                        {/* Stretch 2: reform steps */}
                        <rect x={820} y={190} width={990} height={48} rx={24} fill={P.sea} stroke={P.ink} strokeWidth={3} />
                        <text x={1315} y={272} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 28, fill: P.ink}}>REFORM STEPS · 1991–94</text>
                        {posts.map((po, i) => {
                                const v = Math.max(0, Math.min(1, revealed - i));
                                if (v <= 0) return null;
                                const is1993 = i === 5;
                                const alpha = dimSteps > 0 && !(is1993 && glow1993 > 0) ? 0.25 : 1;
                                return (
                                        <g key={po.t} opacity={v * alpha} transform={`translate(${po.x}, ${-14 * (1 - v)})`}>
                                                {is1993 && glow1993 > 0 ? <rect x={-118} y={22} width={236} height={124} rx={18} fill={P.gold} opacity={0.85 * glow1993} /> : null}
                                                <line x1={0} y1={138} x2={0} y2={192} stroke={P.ink} strokeWidth={5} />
                                                <rect x={-108} y={32} width={216} height={106} rx={12} fill={is1993 && circle1993 > 0.5 ? P.ink : '#fff'} {...INK} />
                                                <text x={0} y={74} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 30, fill: is1993 && circle1993 > 0.5 ? '#fff' : P.ink}}>{po.t}</text>
                                                <text x={0} y={114} textAnchor="middle" style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 32, fill: is1993 && circle1993 > 0.5 ? '#E4D8BD' : P.soft}}>{po.s}</text>
                                                {is1993 && circle1993 > 0 ? (
                                                        <ellipse cx={0} cy={85} rx={118} ry={62} fill="none" stroke={P.gold} strokeWidth={7} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - circle1993} />
                                                ) : null}
                                        </g>
                                );
                        })}
                </svg>
        );
};


/** Reusable check-card / practice-round board positioned at y >= 300 so PauseCard top sits cleanly above it. */
const CheckRow: React.FC<{num: string; q: string; ans?: string; ok?: boolean; p: number; ansP?: number}> = ({num, q, ans, ok = true, p, ansP = 0}) => {
        if (p <= 0) return null;
        return (
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20, background: '#fff', border: `4px solid ${ansP > 0.5 ? (ok ? P.ok : P.risk) : P.ink}`, borderRadius: 16, padding: '12px 24px', opacity: p, boxShadow: '5px 5px 0 rgba(31,42,55,0.10)'}}>
                        <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
                                <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 34, color: P.soft}}>{num}</span>
                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 34, color: P.ink}}>{q}</span>
                        </div>
                        {ans ? (
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 34, color: ok ? P.ok : P.risk, opacity: ansP, whiteSpace: 'nowrap'}}>
                                        {ans}
                                </div>
                        ) : null}
                </div>
        );
};


export const A00c: React.FC = () => {
        const f = useCurrentFrame();
        const layer = (getInputProps() as {layer?: string}).layer;
        const voice = (tl as unknown as {voice?: string}).voice;
        const Root: React.FC<{children: React.ReactNode}> = layer
                ? ({children}) => <AbsoluteFill style={{background: '#fff'}}>{children}</AbsoluteFill>
                : Page;


        const p = (id: string, k = 0, n = 16) => ap(f, sk(id, k), n);
        const out = (t: number) => 1 - tw(f, t - 2, t + XF);
        const after = (t: number, n = 16) => ap(f, t + XF + 2, n);
        const mapMoment = (a: number, b: number) => Math.min(tw(f, a - 6, a + XF), 1 - tw(f, b, b + XF));
        const chapterStarts = [S('N015'), S('N033'), S('N064'), S('N094'), S('N124')];


        return (
                <Root>
                        {!layer || layer === 'scene' ? (
                                <AbsoluteFill>
                                        {/* Class header progress dots from Chapter 1 onward */}
                                        <ClassBar f={f} label="MODULE A · CLASS 1" starts={chapterStarts} o={tw(f, S('N015') - 6, S('N015') + 14)} />


                                        {/* ================ SCENE 1 · Warm-up (N001–N007) ================ */}
                                        <Scene a={0} b={S('N008')}>
                                                {(f) => {
                                                        const titleOut = out(S('N004'));
                                                        const goalOut = out(S('N005'));
                                                        const chipsOut = out(S('N006'));
                                                        const easyOut = out(S('N007'));
                                                        return (
                                                                <>
                                                                        {/* Opening title card (Hard Rule 8) */}
                                                                        <div style={{position: 'absolute', inset: 0, opacity: titleOut}}>
                                                                                <div style={{position: 'absolute', top: 190, width: '100%', textAlign: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: P.soft, opacity: tw(f, 0, 18)}}>
                                                                                        CAIIB · BFM · MODULE A · A00c
                                                                                </div>
                                                                                <div style={{position: 'absolute', top: 245, width: '100%', textAlign: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 112, color: P.ink, opacity: tw(f, 4, 22)}}>
                                                                                        The market behind the counter
                                                                                </div>
                                                                                <div style={{position: 'absolute', top: 390, width: '100%', textAlign: 'center', fontFamily: FT.hand, fontWeight: 700, fontSize: 72, color: P.soft, opacity: tw(f, 12, 30)}}>
                                                                                        who moves the rupee's rate?
                                                                                </div>
                                                                                <div style={{position: 'absolute', top: 530, left: 360, width: 1200, textAlign: 'center', background: '#fff', border: `3px solid ${P.ink}`, borderRadius: 16, padding: '14px 26px', fontFamily: FT.sans, fontWeight: 500, fontSize: 30, color: P.ink, opacity: tw(f, 18, 36)}}>
                                                                                        Rules as at 31 December 2026 · RBI Directions and circulars
                                                                                </div>
                                                                                <div style={{position: 'absolute', top: 650, width: '100%', textAlign: 'center', fontFamily: FT.sans, fontWeight: 500, fontSize: 30, color: P.soft, opacity: tw(f, 24, 42)}}>
                                                                                        Names and numbers are illustrative
                                                                                </div>
                                                                        </div>


                                                                        {/* N004: Goal card + underline "any deal" */}
                                                                        <Pop x={960} y={370} p={after(S('N004'))} q={goalOut} center>
                                                                                <InfoCard title="TODAY'S GOAL" w={1220} size={46}>
                                                                                        today: how the rate is set · the value date of{' '}
                                                                                        <span style={{position: 'relative', display: 'inline-block'}}>
                                                                                                any deal
                                                                                                <StrokeMark kind="underline" x={-4} y={44} w={196} h={16} p={p('N004', 1, 20)} />
                                                                                        </span>
                                                                                </InfoCard>
                                                                        </Pop>


                                                                        {/* N005: Exam chips */}
                                                                        {['Factors · Jun 2023', 'Value dates · Jun 2023', 'Spot as base quote · Dec 2025'].map((t, i) => (
                                                                                <Pop key={t} x={960} y={320 + i * 130} p={tw(f, S('N005') + XF + 2 + i * 16, S('N005') + XF + 18 + i * 16)} q={chipsOut} center rot={i === 1 ? 1.5 : -1.5}>
                                                                                        <Tag2 size={46} bg="#FFF4C9">{t}</Tag2>
                                                                                </Pop>
                                                                        ))}


                                                                        {/* N006: easy now != remembered in May + box around "remembered" */}
                                                                        <Pop x={960} y={390} p={after(S('N006'))} q={easyOut} center>
                                                                                <InfoCard w={1160} size={52}>
                                                                                        easy now ≠{' '}
                                                                                        <span style={{position: 'relative', display: 'inline-block', padding: '0 10px'}}>
                                                                                                remembered
                                                                                                <StrokeMark kind="box" x={-8} y={-6} w={310} h={74} p={p('N006', 2, 20)} />
                                                                                        </span>{' '}
                                                                                        in May
                                                                                </InfoCard>
                                                                        </Pop>


                                                                        {/* N007: Pause icon "answer out loud" + notebook & pen */}
                                                                        <Pop x={240} y={380} p={after(S('N007'))}>
                                                                                <div style={{display: 'flex', alignItems: 'center', gap: 28, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 24, padding: '24px 36px', boxShadow: '8px 8px 0 rgba(31,42,55,0.12)'}}>
                                                                                        <svg width={96} height={96} viewBox="0 0 96 96">
                                                                                                <circle cx={48} cy={48} r={42} fill="#FFF4C9" stroke={P.ink} strokeWidth={5} />
                                                                                                <rect x={32} y={28} width={11} height={40} rx={3} fill={P.ink} />
                                                                                                <rect x={53} y={28} width={11} height={40} rx={3} fill={P.ink} />
                                                                                        </svg>
                                                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink}}>answer out loud</div>
                                                                                </div>
                                                                        </Pop>
                                                                        <MarginNotebook
                                                                                x={1160} y={340} p={p('N007', 2)}
                                                                                title="YOUR NOTEBOOK"
                                                                                lines={[
                                                                                        {text: '1. Pause & answer aloud', p: p('N007', 2)},
                                                                                        {text: '2. Jot key rules & maps', p: p('N007', 3)},
                                                                                ]}
                                                                        />
                                                                        <PauseCard top f={f} from={E('N007') - 6} to={H('N007') + 4} q="Notebook and pen nearby?" timerFrom={E('N007')} timerFrames={by.N007.hold} />
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* ================ SCENE 2 · Counter Intro & Opening Question (N008–N014) ================ */}
                                        <Scene a={S('N008')} b={S('N015')}>
                                                {(f) => {
                                                        const dim = 1 - 0.85 * tw(f, S('N012') - 6, S('N012') + 16);
                                                        const shrink = tw(f, S('N014') - 6, S('N014') + 18);
                                                        const slide = tw(f, sk('N008', 2), sk('N008', 2) + 40);
                                                        return (
                                                                <>
                                                                        <div style={{opacity: dim}}>
                                                                                <Counter
                                                                                        x={80} y={190} s={0.82}
                                                                                        board={f >= sk('N011', 1) - 4 ? '85.65' : ''}
                                                                                        boardP={p('N011', 1)}
                                                                                        boardGlow={Math.max(glowOf(f, ['deal', 'behind'], S('N009'), E('N009')), glowOf(f, ['board'], S('N011'), E('N011')))}
                                                                                />
                                                                                <Pop x={120} y={160} p={p('N010', 0)}>
                                                                                        <div style={{display: 'flex', gap: 14}}>
                                                                                                <Tag2 size={28} color={P.soft} border={P.soft}>illustrative</Tag2>
                                                                                                <Tag2 size={28} color={P.ink}>11:00 a.m.</Tag2>
                                                                                        </div>
                                                                                </Pop>
                                                                                <Fig x={320} y={450} color="#8FA4B4" o={p('N008', 0)} label="officer" />
                                                                                <Fig x={1340} y={550} s={1.25} color="#B8A27A" o={p('N008', 1)} label="customer" />
                                                                                {/* N008–N009: rupees across, dollar slip back */}
                                                                                <Pop x={980 - 240 * slide} y={500} p={p('N008', 2)} q={out(S('N010'))}>
                                                                                        <Tag2 size={36} bg="#E4EAD8">₹ notes →</Tag2>
                                                                                </Pop>
                                                                                <Pop x={640 + 240 * slide} y={590} p={p('N008', 2)} q={out(S('N010'))}>
                                                                                        <Tag2 size={36} bg="#FFF4C9">← $ slip</Tag2>
                                                                                </Pop>
                                                                                {/* N010–N011: receipt & bubble */}
                                                                                <Receipt x={1480} y={330} p={p('N010', 1)} rate="85.20" when="yesterday" />
                                                                                <Speech x={1080} y={180} w={540} p={p('N011', 2)} q={out(S('N012'))} tail="right">
                                                                                        Who changed it?{' '}
                                                                                        {f >= sk('N011', 3) - 4 ? <span style={{opacity: p('N011', 3)}}>RBI?</span> : null}
                                                                                </Speech>
                                                                        </div>


                                                                        {/* N012–N013: two guesses */}
                                                                        <AbsoluteFill style={{opacity: tw(f, S('N012') - 4, S('N012') + 14) * (1 - shrink)}}>
                                                                                <Thoughts
                                                                                        f={f}
                                                                                        a={sk('N012', 1) - 10}
                                                                                        b={sk('N013', 0) - 6}
                                                                                        left="RBI fixes it every morning · banks follow"
                                                                                        right="each bank sets any rate"
                                                                                />
                                                                        </AbsoluteFill>
                                                                        <PauseCard top f={f} from={E('N013') - 6} to={H('N013') + 4} q="RBI fixes it, or each bank any rate?" timerFrom={E('N013')} timerFrames={by.N013.hold} />


                                                                        {/* N014: sticky note + 4 signposts */}
                                                                        <Pop x={960} y={240} p={after(S('N014'))} center>
                                                                                <InfoCard title="OUR QUESTION" tone="trap" w={920} size={42}>
                                                                                        RBI fixes it every morning · or each bank sets any rate?
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        {['1 · what', '2 · where & price', '3 · when', '4 · why'].map((s, i) => (
                                                                                <Pop key={s} x={240 + i * 380} y={540} p={tw(f, sk('N014', 2) - 4 + i * 16, sk('N014', 2) + 12 + i * 16)}>
                                                                                        <Tag2 size={42} bg="#fff">{s}</Tag2>
                                                                                </Pop>
                                                                        ))}
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* ================ CHAPTER 1 · What foreign exchange is ================ */}
                                        <ChapterStrip f={f} from={W0('N015')} n={1} title="What foreign exchange is" />


                                        {/* SCENE 3 · London Draft Puzzle (N015–N016) */}
                                        <Scene a={S('N015')} b={S('N017')}>
                                                {(f) => {
                                                        const move = tw(f, sk('N016', 2) - 4, sk('N016', 2) + 24);
                                                        return (
                                                                <>
                                                                        <DraftCard
                                                                                x={700 + 520 * move}
                                                                                y={370 - 30 * move}
                                                                                p={p('N015', 2)}
                                                                                s={1 - 0.15 * move}
                                                                                qMark={p('N016', 2)}
                                                                        />
                                                                        <PauseCard top f={f} from={E('N015') - 6} to={H('N015') + 4} q="London draft payable in ₹: forex?" timerFrom={E('N015')} timerFrames={by.N015.hold} />
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* SCENE 4 · FEMA, Foreign Currency & s. 2(h) (N017–N021) */}
                                        <Scene a={S('N017')} b={S('N022')}>
                                                {(f) => {
                                                        const neqOut = out(S('N018'));
                                                        const notesOut = out(S('N020'));
                                                        return (
                                                                <>
                                                                        {/* N017: two tiles + != */}
                                                                        <Pop x={340} y={390} p={p('N017', 0)} q={neqOut}><Tag2 size={54} pad="18px 34px">foreign currency</Tag2></Pop>
                                                                        <Pop x={960} y={375} p={tw(f, at('N017', 'different', 0.4) - 4, at('N017', 'different', 0.4) + 18)} q={neqOut} center>
                                                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 100, color: P.risk}}>≠</div>
                                                                        </Pop>
                                                                        <Pop x={1120} y={390} p={p('N017', 0)} q={neqOut}><Tag2 size={54} pad="18px 34px">foreign exchange</Tag2></Pop>


                                                                        {/* N018–N019: FEMA card + foreign currency bills */}
                                                                        <Pop x={160} y={200} p={after(S('N018'))}>
                                                                                <InfoCard title="THE LAW" w={780} size={42}>
                                                                                        FEMA 1999 <span style={{fontSize: 30, fontWeight: 500, color: P.soft}}>(replaced FERA 1973)</span>
                                                                                        <div style={{opacity: p('N019', 0), fontSize: 34, marginTop: 14}}>
                                                                                                s. 2(m) foreign currency = any currency other than Indian
                                                                                        </div>
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        {['USD', 'EUR', 'JPY', 'AED'].map((cd, i) => (
                                                                                <div key={cd} style={{opacity: notesOut}}>
                                                                                        <Bill code={cd} x={1060 + (i % 2) * 230} y={260 + Math.floor(i / 2) * 140} p={tw(f, sk('N019', 1) - 4 + i * 8, sk('N019', 1) + 12 + i * 8)} rot={-4 + i * 3} />
                                                                                </div>
                                                                        ))}


                                                                        {/* N020–N021: USD note, cheque, card + s. 2(h) tag + currency notes box */}
                                                                        <Pop x={160} y={510} p={after(S('N020'))}>
                                                                                <InfoCard w={840} size={34}>
                                                                                        s. 2(h) currency: notes · cheques · drafts · TCs · LCs · bills · cards
                                                                                        <div style={{marginTop: 14, position: 'relative', display: 'inline-block', padding: '4px 12px', opacity: p('N020', 2)}}>
                                                                                                currency notes = notes and coins only
                                                                                                <StrokeMark kind="box" x={-4} y={-2} w={575} h={52} p={p('N020', 2, 20)} />
                                                                                        </div>
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={1080} y={250} p={after(S('N020'))}>
                                                                                <div style={{position: 'relative', width: 640, height: 390, padding: 24}}>
                                                                                        <div style={{display: 'flex', gap: 28, alignItems: 'center'}}>
                                                                                                <div style={{width: 240, height: 120, background: '#E4EAD8', border: `4px solid ${P.ink}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FT.mono, fontWeight: 700, fontSize: 40}}>USD NOTE</div>
                                                                                                <div style={{width: 280, height: 120, background: '#FBF7EC', border: `4px solid ${P.ink}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 34}}>USD CHEQUE</div>
                                                                                        </div>
                                                                                        <div style={{marginTop: 28, width: 240, height: 130, background: '#DDE7EA', border: `4px solid ${P.ink}`, borderRadius: 14, padding: '16px 20px', fontFamily: FT.mono, fontWeight: 700, fontSize: 30}}>
                                                                                                CARD · USD
                                                                                        </div>
                                                                                        <StrokeMark kind="box" x={8} y={8} w={584} h={160} p={p('N021', 1, 20)} color={P.ink} strokeWidth={5} />
                                                                                        <Pop x={290} y={210} p={p('N021', 1)}>
                                                                                                <Tag2 size={38} bg="#FFF4C9">the money itself</Tag2>
                                                                                        </Pop>
                                                                                </div>
                                                                        </Pop>
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* SCENE 5 · The Three-Pocket Coat & London Draft Answer (N022–N029) */}
                                        <Scene a={S('N022')} b={S('N036')}>
                                                {(f) => {
                                                        const lit = 3 * tw(f, sk('N022', 2) - 4, sk('N022', 2) + 36, (x) => x);
                                                        const fill = f < S('N023') ? 0 : f < S('N024') ? p('N023', 0, 26) : f < S('N025') ? 1 + p('N024', 0, 26) : 2 + p('N025', 1, 26);
                                                        const drop = tw(f, S('N027') - 4, S('N027') + 24);
                                                        const summary = tw(f, S('N028') - 4, S('N028') + 18);
                                                        const g1 = glowOf(f, ['one', 'balances'], S('N029'), E('N029'));
                                                        const g2 = glowOf(f, ['two', 'paper'], S('N029'), E('N029'));
                                                        const g3 = Math.max(glowOf(f, ['three'], S('N025'), E('N025')), glowOf(f, ['three', 'abroad'], S('N029'), E('N029')));
                                                        return (
                                                                <>
                                                                        {/* FEMA s. 2(n) card (leaves cleanly before PauseCard on N026) */}
                                                                        <Pop x={130} y={295} p={p('N022', 0)} q={out(S('N026'))}>
                                                                                <InfoCard title="FEMA s. 2(n)" w={500} size={34}>
                                                                                        foreign exchange = foreign currency +{' '}
                                                                                        <span style={{position: 'relative', display: 'inline-block'}}>
                                                                                                includes
                                                                                                <StrokeMark kind="underline" x={0} y={34} w={140} h={12} p={p('N022', 1, 18)} />
                                                                                        </span>
                                                                                </InfoCard>
                                                                        </Pop>


                                                                        {/* Coat in centre-left */}
                                                                        <div style={{position: 'absolute', left: 660 - 140 * summary, top: 280, transform: 'scale(0.82)', transformOrigin: '0 0', opacity: p('N022', 2, 24)}}>
                                                                                <Coat
                                                                                        x={0} y={0} lit={lit} fill={fill * (1 - summary)}
                                                                                        glow={[g1, g2, g3]}
                                                                                        globe={p('N025', 1)}
                                                                                        texts={[
                                                                                                'deposits · credits · balances in FCY',
                                                                                                'drafts · TCs · LCs · bills: in ₹, payable in FCY',
                                                                                                'same papers, drawn outside India, payable in ₹',
                                                                                        ]}
                                                                                />
                                                                                {/* Green circle on pocket 3 when London draft drops in */}
                                                                                <StrokeMark kind="circle" x={198} y={500} w={164} h={146} p={p('N027', 1, 20)} color={P.ok} strokeWidth={8} />
                                                                                {/* Box around whole coat on N028 */}
                                                                                <StrokeMark kind="box" x={20} y={10} w={520} h={680} p={p('N028', 2, 20)} color={P.ink} strokeWidth={6} />
                                                                        </div>


                                                                        {/* Passbook USD a/c on N023 */}
                                                                        <Pop x={170} y={540} p={p('N023', 2)} q={out(S('N026'))}>
                                                                                <Tag2 size={34} bg="#FBF7EC">Passbook · USD a/c</Tag2>
                                                                        </Pop>


                                                                        {/* London draft sliding back on N026 and dropping into pocket 3 on N027 */}
                                                                        <DraftCard
                                                                                x={1240 - 440 * drop}
                                                                                y={350 + 240 * drop}
                                                                                p={p('N026', 0)}
                                                                                q={out(S('N028'))}
                                                                                s={0.78 - 0.3 * drop}
                                                                                qMark={1 - drop}
                                                                                okMark={drop}
                                                                        />
                                                                        <PauseCard top f={f} from={E('N026') - 6} to={H('N026') + 4} q="London draft in ₹: foreign exchange?" timerFrom={E('N026')} timerFrames={by.N026.hold} />


                                                                        {/* N028: foreign currency vs foreign exchange */}
                                                                        <Pop x={130} y={330} p={after(S('N028'))} q={out(S('N029'))}>
                                                                                <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
                                                                                        <div style={{width: 240, height: 100, background: '#E4EAD8', border: `4px solid ${P.ink}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FT.mono, fontWeight: 700, fontSize: 36}}>USD</div>
                                                                                        <Tag2 size={36}>foreign currency</Tag2>
                                                                                        <Hand size={44}>= the money itself</Hand>
                                                                                </div>
                                                                        </Pop>
                                                                        <Pop x={1060} y={320} p={p('N028', 2)} q={out(S('N029'))}>
                                                                                <Tag2 size={42} bg="#FFF4C9">foreign exchange = money + 3 pockets</Tag2>
                                                                        </Pop>


                                                                        {/* N029: margin notebook gets the three short pocket names */}
                                                                        <MarginNotebook
                                                                                x={1120} y={290} p={after(S('N029'))}
                                                                                title="THE 3 POCKETS"
                                                                                lines={[
                                                                                        {text: '1. FCY balances', p: p('N029', 1)},
                                                                                        {text: '2. ₹ paper, FCY pay', p: p('N029', 2)},
                                                                                        {text: '3. Drawn abroad, ₹ pay', p: p('N029', 3)},
                                                                                ]}
                                                                        />
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* SCENE 6 · Chapter 1 Check & Map Node 1 (N036–N042) */}
                                        <Scene a={S('N036')} b={S('N033')}>
                                                {(f) => {
                                                        const mapO = mapMoment(at('N042', 'pockets', 0.45), S('N033') + 6);
                                                        return (
                                                                <>
                                                                        <Pop x={180} y={300} p={p('N036', 0)} q={out(S('N042'))}>
                                                                                <div style={{width: 1560, display: 'flex', flexDirection: 'column', gap: 22}}>
                                                                                        <Tag2 size={32} color="#fff" bg={P.ink}>CHECK · POCKETS</Tag2>
                                                                                        <CheckRow num="Q1" q="Indian exporter's USD deposit — forex? Which pocket?" ans="✓ pocket 1 · balances" p={p('N036', 1)} ansP={p('N037', 0)} />
                                                                                        <CheckRow num="Q2" q="₹ draft issued in Chennai, payable in Mumbai — forex?" ans="✗ not forex" ok={false} p={p('N038', 0)} ansP={p('N039', 0)} />
                                                                                        <CheckRow num="Q3" q="Under FEMA, is a USD cheque foreign currency?" ans="✓ both (note & cheque)" p={p('N040', 1)} ansP={p('N041', 0)} />
                                                                                        <div style={{opacity: p('N041', 1), marginTop: 6}}>
                                                                                                <Tag2 size={32} glow={glowOf(f, ['currency', 'cheques'], S('N041'), E('N041'))}>s. 2(h) currency: notes · cheques · drafts · TCs · LCs · bills · cards</Tag2>
                                                                                        </div>
                                                                                </div>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N036') - 6} to={H('N036') + 4} q="Exporter's USD deposit: which pocket?" timerFrom={E('N036')} timerFrames={by.N036.hold} />
                                                                        <PauseCard top f={f} from={E('N038') - 6} to={H('N038') + 4} q="Chennai to Mumbai ₹ draft: forex?" timerFrom={E('N038')} timerFrames={by.N038.hold} />
                                                                        <PauseCard top f={f} from={E('N040') - 6} to={H('N040') + 4} q="Is a USD cheque foreign currency?" timerFrom={E('N040')} timerFrames={by.N040.hold} />
                                                                        <Full o={mapO}>
                                                                                <GrowMap {...MAP} shown={1} newFrom={0} p={tw(f, at('N042', 'pockets', 0.45), at('N042', 'pockets', 0.45) + 40)} lit={0} />
                                                                                <div style={{position: 'absolute', left: 140, top: 86}}><Tag2 size={34} color="#fff" bg={P.ok} border={P.ok}>✓ chapter 1</Tag2></div>
                                                                        </Full>
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* ================ CHAPTER 2 · The price, the market and its players ================ */}
                                        <ChapterStrip f={f} from={W0('N033')} n={2} title="The price, the market and its players" />


                                        {/* SCENE 7 · Price, Direct Quote & Importer/Exporter (N033–N035) */}
                                        <Scene a={S('N033')} b={S('N044')}>
                                                {(f) => {
                                                        const q1Out = out(S('N101'));
                                                        const q2Out = out(S('N034'));
                                                        return (
                                                                <>
                                                                        {/* N033–N033a: price tag & direct quote */}
                                                                        <Pop x={960} y={320} p={p('N033', 2)} q={q1Out} center>
                                                                                <PriceTag text="₹ per 1 USD" sub="the price of one currency in another" />
                                                                        </Pop>
                                                                        <Pop x={960} y={500} p={p('N033a', 0)} q={q1Out} center>
                                                                                <InfoCard w={920} size={40}>
                                                                                        <b>Direct quote:</b> ₹ for 1 unit of foreign currency (India)
                                                                                        <div style={{opacity: p('N033a', 1), fontSize: 34, color: P.soft, marginTop: 10}}>
                                                                                                Indirect quote: $ for 1 rupee
                                                                                        </div>
                                                                                </InfoCard>
                                                                        </Pop>


                                                                        {/* N101–N102: ₹80 -> ₹85, stronger or weaker? */}
                                                                        <Pop x={260} y={360} p={after(S('N101'))} q={q2Out}>
                                                                                <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
                                                                                        <Tag2 size={46}>₹80 per $</Tag2>
                                                                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 54}}>→</span>
                                                                                        <Tag2 size={46}>₹85 per $</Tag2>
                                                                                </div>
                                                                        </Pop>
                                                                        <Pop x={260} y={500} p={p('N102', 0)} q={q2Out}>
                                                                                <InfoCard w={880} size={42}>
                                                                                        85.20 → 85.65 · more ₹ per $ ={' '}
                                                                                        <span style={{position: 'relative', display: 'inline-block', color: P.risk}}>
                                                                                                weaker ₹
                                                                                                <StrokeMark kind="circle" x={-16} y={-8} w={210} h={66} p={p('N102', 0, 20)} color={P.gold} />
                                                                                        </span>
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Receipt x={1320} y={370} p={p('N102', 2)} q={q2Out} rate="85.65" when="today" stamp={p('N102', 2, 22)} />
                                                                        <PauseCard top f={f} from={E('N101') - 6} to={H('N101') + 4} q="More ₹ per $: stronger or weaker?" timerFrom={E('N101')} timerFrames={by.N101.hold} />


                                                                        {/* N034–N035: importer vs exporter */}
                                                                        <Fig x={480} y={360} s={1.2} color="#8FA4B4" o={after(S('N034'))} label="importer" />
                                                                        <Pop x={260} y={650} p={after(S('N034'))} q={out(S('N035'))}><Tag2 size={36}>bill to pay in USD</Tag2></Pop>
                                                                        <Pop x={240} y={650} p={after(S('N035'))}><Tag2 size={38} bg="#FFF4C9">pays $ · wants strong ₹</Tag2></Pop>
                                                                        <Fig x={1420} y={360} s={1.2} color="#B8A27A" o={p('N035', 2)} label="exporter" />
                                                                        <Pop x={1180} y={650} p={p('N035', 2)}><Tag2 size={38} bg="#FFF4C9">gets $ · likes weak ₹</Tag2></Pop>
                                                                        <PauseCard top f={f} from={E('N034') - 6} to={H('N034') + 4} q="Importer pays $: strong or weak ₹?" timerFrom={E('N034')} timerFrames={by.N034.hold} />
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* SCENE 8 · OTC Market, World Strip & India Hours (N044–N048) */}
                                        <Scene a={S('N044')} b={S('N049')}>
                                                {(f) => {
                                                        const bldOut = out(S('N045'));
                                                        const otcOut = out(S('N047'));
                                                        const lit = 7 * tw(f, sk('N047', 1) - 4, sk('N047', 2), (x) => x);
                                                        return (
                                                                <>
                                                                        {/* N044: no building */}
                                                                        <Pop x={960} y={300} p={p('N044', 1)} q={bldOut} center>
                                                                                <div style={{position: 'relative'}}>
                                                                                        <svg width={380} height={360} viewBox="0 0 420 420">
                                                                                                <path d="M60 400 V140 L210 50 L360 140 V400 Z" fill="none" stroke={P.ink} strokeWidth={6} strokeDasharray="14 12" />
                                                                                                {[0, 1, 2].map((i) => <rect key={i} x={110 + i * 80} y={180} width={40} height={180} fill="none" stroke={P.ink} strokeWidth={4} strokeDasharray="10 10" />)}
                                                                                        </svg>
                                                                                        <Cross x={50} y={50} w={280} h={280} p={p('N044', 2, 22)} />
                                                                                        <div style={{textAlign: 'center'}}><Hand size={48}>a forex exchange building?</Hand></div>
                                                                                </div>
                                                                        </Pop>


                                                                        {/* N045: dealer screens + not this branch counter */}
                                                                        <Pop x={180} y={320} p={p('N045', 3)} q={otcOut}>
                                                                                <div style={{position: 'relative', width: 280, height: 220}}>
                                                                                        <Counter x={0} y={0} s={0.28} board="" />
                                                                                        <Cross x={10} y={10} w={260} h={190} p={p('N045', 3, 22)} />
                                                                                </div>
                                                                                <Tag2 size={34} color={P.risk} border={P.risk}>not this counter</Tag2>
                                                                        </Pop>
                                                                        <Pop x={660} y={250} p={after(S('N045'))} q={otcOut}>
                                                                                <svg width={1040} height={500} viewBox="0 0 1000 520">
                                                                                        {[[120, 80], [560, 40], [800, 250], [300, 320], [620, 400]].map(([x, y], i, a) => (
                                                                                                <g key={i}>
                                                                                                        {a.slice(i + 1).map(([x2, y2], j) => (
                                                                                                                <line key={j} x1={x + 90} y1={y + 55} x2={x2 + 90} y2={y2 + 55} stroke={P.steel} strokeWidth={3} strokeDasharray="8 8" opacity={p('N045', 2, 24)} />
                                                                                                        ))}
                                                                                                </g>
                                                                                        ))}
                                                                                        {[[120, 80, 'bank'], [560, 40, 'bank'], [800, 250, 'dealer'], [300, 320, 'bank'], [620, 400, 'dealer']].map(([x, y, t], i) => (
                                                                                                <g key={i} transform={`translate(${x},${y})`}>
                                                                                                        <rect width={180} height={110} rx={10} fill="#fff" stroke={P.ink} strokeWidth={4} />
                                                                                                        <rect x={14} y={14} width={152} height={56} rx={4} fill="#DDE7EA" />
                                                                                                        <text x={90} y={98} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 26, fill: P.ink}}>{t as string}</text>
                                                                                                </g>
                                                                                        ))}
                                                                                </svg>
                                                                        </Pop>


                                                                        {/* N047–N048: world strip + Mumbai hours card */}
                                                                        <WorldStrip
                                                                                y={260}
                                                                                o={after(S('N047'))}
                                                                                lit={lit}
                                                                                sun={tw(f, sk('N047', 1) - 4, sk('N047', 2), (x) => x)}
                                                                                glow={CENTRES.map((cc) => (cc.n === 'Mumbai' ? glowOf(f, ['india'], S('N048'), E('N048')) : 0))}
                                                                        />
                                                                        <Pop x={960} y={590} p={p('N048', 0)} center>
                                                                                <InfoCard title="INDIA · NORMAL HOURS" w={980} size={42}>
                                                                                        9 a.m. to 5 p.m. IST · Mon–Fri · FEDAI Rule 1.1
                                                                                </InfoCard>
                                                                        </Pop>
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* SCENE 9 · Players, 5 Motives & Hedging vs Speculation (N049–N055) */}
                                        <Scene a={S('N049')} b={S('N056')}>
                                                {(f) => {
                                                        const listOut = out(S('N053'));
                                                        const players: [string, number][] = [
                                                                ['central bank', 4], ['banks', 5], ['companies', 6],
                                                                ['investors and funds', 7], ['brokers', 8], ['individuals', 9],
                                                        ];
                                                        const motives = ['trade', 'investment', 'hedging', 'speculation', 'arbitrage'];
                                                        return (
                                                                <>
                                                                        {/* N049: 6 players */}
                                                                        <Pop x={160} y={200} p={p('N049', 3)} q={listOut}><Tag2 size={30} color={P.soft} border={P.soft}>WHO TRADES (6 PLAYERS)</Tag2></Pop>
                                                                        {players.map(([t, k], i) => (
                                                                                <Pop key={t} x={160 + (i % 3) * 540} y={280 + Math.floor(i / 3) * 110} p={p('N049', k)} q={listOut}>
                                                                                        <Tag2 size={38}>{t}</Tag2>
                                                                                </Pop>
                                                                        ))}


                                                                        {/* N052: 5 motives */}
                                                                        <Pop x={160} y={540} p={p('N052', 0)} q={listOut}><Tag2 size={30} color={P.soft} border={P.soft}>WHY THEY TRADE (5 MOTIVES)</Tag2></Pop>
                                                                        {motives.map((t, i) => (
                                                                                <Pop key={t} x={160 + i * 330} y={625} p={tw(f, sk('N052', 6) - 6 + i * 10, sk('N052', 6) + 10 + i * 10)} q={listOut}>
                                                                                        <Tag2 size={38} bg={i >= 2 ? '#FFF4C9' : '#fff'}>{t}</Tag2>
                                                                                </Pop>
                                                                        ))}


                                                                        {/* N053–N055: hedging vs speculation + pause drill */}
                                                                        <Pop x={180} y={320} p={after(S('N053'))}>
                                                                                <InfoCard title="HEDGING" w={720} size={42} glow={glowOf(f, ['hedging'], S('N055'), E('N055'))}>
                                                                                        <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
                                                                                                <UmbrellaIcon glow={glowOf(f, ['hedging'], S('N055'), E('N055'))} />
                                                                                                <div>
                                                                                                        hedging ={' '}
                                                                                                        <span style={{position: 'relative', display: 'inline-block'}}>
                                                                                                                protect
                                                                                                                <StrokeMark kind="underline" x={0} y={42} w={144} h={14} p={p('N053', 1, 20)} />
                                                                                                        </span>
                                                                                                </div>
                                                                                        </div>
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={1020} y={320} p={p('N053', 2)}>
                                                                                <InfoCard title="SPECULATION" w={720} size={42}>
                                                                                        speculation = bet on a move
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={960} y={580} p={p('N054', 1)} center>
                                                                                <InfoCard w={1020} size={40} tone={f >= S('N055') ? 'ok' : 'plain'}>
                                                                                        pay $ in 3 months · rate fixed today
                                                                                        {f >= S('N055') ? <span style={{color: P.ok, marginLeft: 28, opacity: p('N055', 0)}}>✓ hedging</span> : null}
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N054') - 6} to={H('N054') + 4} q="Fix rate for 3-month payment: which?" timerFrom={E('N054')} timerFrames={by.N054.hold} />
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* SCENE 10 · Arbitrage, Two Floors, Check & Map Node 2 (N056–N063) */}
                                        <Scene a={S('N056')} b={S('N064')}>
                                                {(f) => {
                                                        const arbOut = out(S('N058'));
                                                        const tierOut = out(S('N060'));
                                                        const close = tw(f, sk('N057', 3), sk('N057', 3) + 50);
                                                        const mapO = mapMoment(sk('N063', 1), S('N064') + 6);
                                                        return (
                                                                <>
                                                                        {/* N056–N057: Arbitrage */}
                                                                        <div style={{opacity: arbOut}}>
                                                                                <Pop x={150} y={200} p={p('N056', 0)}><InfoCard title="RULE CARD" tone="ink" w={460} size={48}>Arbitrage</InfoCard></Pop>
                                                                                <Pop x={150} y={390} p={p('N056', 0)}>
                                                                                        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
                                                                                                <InfoCard title="CENTRE A" w={290} size={44}>{(85.2 + 0.05 * close).toFixed(2)}</InfoCard>
                                                                                                <svg width={150} height={56}><path d="M10 28 H124" stroke={P.ink} strokeWidth={7} /><path d="M114 10 L144 28 L114 46 Z" fill={P.ink} /></svg>
                                                                                                <InfoCard title="CENTRE B" w={290} size={44}>{(85.3 - 0.05 * close).toFixed(2)}</InfoCard>
                                                                                        </div>
                                                                                        <div style={{marginTop: 18}}><Tag2 size={36}>simple: 2 (centres or currencies)</Tag2></div>
                                                                                </Pop>
                                                                                <Pop x={1180} y={240} p={p('N057', 2)}>
                                                                                        <svg width={500} height={390} viewBox="0 0 520 420">
                                                                                                <path d="M260 50 L460 360 L60 360 Z" fill="none" stroke={P.ink} strokeWidth={5} />
                                                                                                {[[260, 50, '₹'], [460, 360, '$'], [60, 360, '€']].map(([x, y, s]) => (
                                                                                                        <g key={s as string}>
                                                                                                                <circle cx={x as number} cy={y as number} r={46} fill="#E9D9A6" stroke={P.ink} strokeWidth={4} />
                                                                                                                <text x={x as number} y={(y as number) + 18} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 50, fill: P.ink}}>{s as string}</text>
                                                                                                        </g>
                                                                                                ))}
                                                                                        </svg>
                                                                                        <Tag2 size={36}>compound: 3 or more</Tag2>
                                                                                </Pop>
                                                                                <Pop x={150} y={710} p={p('N057', 3)}><Tag2 size={36} bg="#FFF4C9">gap closes → prices stay close</Tag2></Pop>
                                                                        </div>


                                                                        {/* N058–N059: Two floors */}
                                                                        <Pop x={260} y={240} p={after(S('N058'))} q={tierOut}>
                                                                                <InfoCard title="UPPER TIER · WHOLESALE" w={1400} size={46}>interbank · bank ↔ bank · wholesale</InfoCard>
                                                                        </Pop>
                                                                        <Pop x={260} y={530} p={p('N059', 0)} q={tierOut}>
                                                                                <InfoCard title="LOWER TIER" w={1400} size={46}>merchant · bank ↔ any customer</InfoCard>
                                                                        </Pop>
                                                                        <Pop x={820} y={425} p={p('N059', 2)} q={tierOut}>
                                                                                <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                                                                                        <svg width={54} height={92}><path d="M27 0 V70" stroke={P.ink} strokeWidth={8} /><path d="M9 62 L27 90 L45 62 Z" fill={P.ink} /></svg>
                                                                                        <Tag2 size={36} bg="#FFF4C9">+ margin → counter board</Tag2>
                                                                                </div>
                                                                        </Pop>


                                                                        {/* N060–N062: 2-question check */}
                                                                        <Pop x={180} y={320} p={after(S('N060'))} q={out(S('N063'))}>
                                                                                <div style={{width: 1560, display: 'flex', flexDirection: 'column', gap: 26}}>
                                                                                        <Tag2 size={32} color="#fff" bg={P.ink}>CHECK · 2 QUESTIONS</Tag2>
                                                                                        <CheckRow num="Q1" q="₹ → $ → € → ₹ for a profit: simple or compound?" ans="✓ compound" p={p('N060', 1)} ansP={p('N061', 0)} />
                                                                                        <CheckRow num="Q2" q="Your branch sells $ to a student: interbank or merchant?" ans="✓ merchant" p={p('N061', 2)} ansP={p('N062', 0)} />
                                                                                </div>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N060') - 6} to={H('N060') + 4} q="₹→$→€→₹: simple or compound?" timerFrom={E('N060')} timerFrames={by.N060.hold} />
                                                                        <PauseCard top f={f} from={E('N061') - 6} to={H('N061') + 4} q="Branch sells $ to student: which floor?" timerFrom={E('N061')} timerFrames={by.N061.hold} />


                                                                        {/* N063: pulse "+ margin" then map node 2 */}
                                                                        <Pop x={960} y={390} p={after(S('N063'))} q={1 - mapO} center>
                                                                                <InfoCard tone="ink" w={1180} size={46} glow={glowOf(f, ['margin', 'interbank'], S('N063'), E('N063'))}>
                                                                                        counter rate = interbank rate + margin
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Full o={mapO}>
                                                                                <GrowMap {...MAP} shown={2} newFrom={1} p={tw(f, sk('N063', 1), sk('N063', 1) + 40)} lit={1} />
                                                                                <div style={{position: 'absolute', left: 140, top: 86}}><Tag2 size={34} color="#fff" bg={P.ok} border={P.ok}>✓ chapter 2</Tag2></div>
                                                                        </Full>
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* ================ CHAPTER 3 · When the money moves ================ */}
                                        <ChapterStrip f={f} from={W0('N064')} n={3} title="When the money moves" />


                                        {/* SCENE 11 · Friday Exporter Story (N064–N067) */}
                                        <Scene a={S('N064')} b={S('N068')}>
                                                {(f) => (
                                                        <>
                                                                <Counter x={100} y={295} s={0.72} board="SPOT" boardP={p('N066', 2)} />
                                                                <Fig x={1220} y={530} s={1.15} color="#B8A27A" o={p('N066', 2)} label="exporter" />
                                                                <Pop x={980} y={310} p={p('N066', 1)}>
                                                                        <div style={{display: 'flex', gap: 18, alignItems: 'center'}}>
                                                                                <Tag2 size={40} bg="#FFF4C9">Fri · spot deal</Tag2>
                                                                                <Tag2 size={38}>Mon?</Tag2>
                                                                                <Tag2 size={38}>Tue?</Tag2>
                                                                        </div>
                                                                </Pop>
                                                                <Speech x={1020} y={400} w={660} p={p('N067', 0)} tail="left">
                                                                        When do the rupees reach me?
                                                                </Speech>
                                                                <PauseCard top f={f} from={E('N067') - 6} to={H('N067') + 4} q="Friday spot deal: Monday or Tuesday?" timerFrom={E('N067')} timerFrames={by.N067.hold} />
                                                        </>
                                                )}
                                        </Scene>


                                        {/* SCENE 12 · Value Dates Timeline, Monday Spot & Notebook (N068–N075a) */}
                                        <Scene a={S('N068')} b={S('N079')}>
                                                {(f) => {
                                                        const monOut = out(S('N076'));
                                                        const trapOut = out(S('N075'));
                                                        const fwdOut = out(S('N075a'));
                                                        return (
                                                                <>
                                                                        {/* Timeline header & 4 rungs (always at y = 300..540 so PauseCard top clears it) */}
                                                                        <Pop x={160} y={295} p={p('N069', 0)} q={fwdOut}>
                                                                                <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
                                                                                        <div style={{position: 'relative', display: 'inline-block', padding: '4px 14px'}}>
                                                                                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 38}}>value date</span>
                                                                                                <StrokeMark kind="box" x={0} y={0} w={214} h={56} p={p('N069', 0, 20)} />
                                                                                        </div>
                                                                                        <span style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 44, color: P.soft}}>= money changes hands</span>
                                                                                        <div style={{opacity: p('N070', 0)}}>
                                                                                                <Tag2 size={28} color={P.soft} border={P.soft}>FEDAI · banks' association · forex rules</Tag2>
                                                                                        </div>
                                                                                </div>
                                                                        </Pop>


                                                                        {/* 4 rungs across */}
                                                                        <div style={{position: 'absolute', left: 160, top: 380, display: 'flex', gap: 20, opacity: fwdOut}}>
                                                                                {[
                                                                                        {k: 'T', name: 'CASH (ready)', sub: 'same day', show: p('N070', 1), glow: 0},
                                                                                        {k: 'T+1', name: 'TOM', sub: 'next working day', show: p('N071', 0), glow: 0},
                                                                                        {k: 'T+2', name: 'SPOT', sub: '2nd working day', show: p('N072', 0), glow: glowOf(f, ['spot'], S('N078'), E('N078'))},
                                                                                        {k: 'T+2+', name: 'FORWARD', sub: 'counted from spot', show: p('N075', 0), glow: 0},
                                                                                ].map((r, i) => (
                                                                                        <div key={r.k} style={{width: 385, opacity: Math.max(0.18 * p('N068', 1), r.show), background: i === 2 && f >= S('N072') ? P.ink : '#fff', color: i === 2 && f >= S('N072') ? '#fff' : P.ink, border: `4px solid ${P.ink}`, borderRadius: 16, padding: '14px 18px', boxShadow: `6px 6px 0 rgba(31,42,55,0.12), 0 0 0 ${12 * r.glow}px rgba(242,179,61,${0.8 * r.glow})`}}>
                                                                                                <div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 28, opacity: 0.7}}>{r.k}</div>
                                                                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 38, marginTop: 2}}>{r.name}</div>
                                                                                                <div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 38, marginTop: 4}}>{r.sub}</div>
                                                                                        </div>
                                                                                ))}
                                                                        </div>


                                                                        {/* N073–N074: Monday deal spot drill */}
                                                                        <WeekCal
                                                                                x={580} y={620} p={p('N073', 0)} q={monOut}
                                                                                days={[
                                                                                        {label: 'Mon', sub: 'deal day', p: p('N073', 0)},
                                                                                        {label: 'Tue', num: '1', p: p('N074', 2)},
                                                                                        {label: 'Wed', sub: 'SPOT = Wed', num: '2', spot: f >= sk('N074', 3) - 4, p: p('N074', 3)},
                                                                                ]}
                                                                        />
                                                                        <PauseCard top f={f} from={E('N073') - 6} to={H('N073') + 4} q="Monday deal: spot is which day?" timerFrom={E('N073')} timerFrames={by.N073.hold} />


                                                                        {/* N076–N078: SPOT = TODAY? struck + default quote */}
                                                                        <Pop x={240} y={630} p={after(S('N076'))} q={trapOut}>
                                                                                <InfoCard title="⚠ TRAP" tone="trap" w={720} size={42}>
                                                                                        <span style={{position: 'relative', display: 'inline-block'}}>
                                                                                                SPOT = TODAY?
                                                                                                <StrokeMark kind="strike" x={-4} y={4} w={310} h={46} p={p('N076', 2, 20)} color={P.risk} strokeWidth={9} />
                                                                                        </span>
                                                                                        <div style={{opacity: p('N076', 5), marginTop: 8}}>same day = cash · spot = 2nd working day</div>
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={1060} y={640} p={p('N078', 0)} q={trapOut}>
                                                                                <Tag2 size={42} bg="#FFF4C9">default quote = spot</Tag2>
                                                                        </Pop>


                                                                        {/* N075: Forward counted from spot */}
                                                                        <Pop x={960} y={630} p={after(S('N075'))} q={fwdOut} center>
                                                                                <InfoCard w={1280} size={40}>
                                                                                        Mon deal → spot Wed → 1-month forward = 1 month after Wed
                                                                                        <div style={{fontSize: 32, color: P.soft, marginTop: 8}}>counted from the spot date, not today</div>
                                                                                </InfoCard>
                                                                        </Pop>


                                                                        {/* N075a: Margin notebook with the 4 lines */}
                                                                        <MarginNotebook
                                                                                x={710} y={320} p={after(S('N075a'))}
                                                                                title="4 VALUE DATES · JOT DOWN"
                                                                                lines={[
                                                                                        {text: 'Cash · same day', p: p('N075a', 1)},
                                                                                        {text: 'Tom · next working day', p: p('N075a', 2)},
                                                                                        {text: 'Spot · 2nd working day', p: p('N075a', 3)},
                                                                                        {text: 'Forward · beyond spot', p: p('N075a', 4)},
                                                                                ]}
                                                                        />
                                                                        <PauseCard top f={f} from={E('N075a') - 6} to={H('N075a') + 4} q="Pause to jot the 4 value dates" timerFrom={E('N075a')} timerFrames={by.N075a.hold} />
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* SCENE 13 · Weekends, Saturday Rule & Spot Drills (N079–N092) */}
                                        <Scene a={S('N079')} b={S('N085')}>
                                                {(f) => {
                                                        const friOut = out(S('N082'));
                                                        const holOut = out(S('N083'));
                                                        const thuOut = out(S('N089'));
                                                        return (
                                                                <>
                                                                        {/* N079–N081: Friday spot + Saturday card + exporter answer */}
                                                                        <WeekCal
                                                                                x={360} y={320} p={p('N079', 0)} q={friOut}
                                                                                days={[
                                                                                        {label: 'Fri', sub: 'deal', p: p('N079', 2)},
                                                                                        {label: 'Sat', sub: 'off', struck: 'grey', p: p('N079', 3)},
                                                                                        {label: 'Sun', sub: 'off', struck: 'grey', p: p('N079', 4)},
                                                                                        {label: 'Mon', num: '1', p: p('N079', 5)},
                                                                                        {label: 'Tue', sub: 'SPOT = Tue', num: '2', spot: f >= S('N081') - 4, p: p('N079', 6)},
                                                                                ]}
                                                                        />
                                                                        <Pop x={960} y={530} p={p('N079a', 0)} q={out(S('N080'))} center>
                                                                                <InfoCard title="SATURDAY RULE" tone="trap" w={1280} size={36}>
                                                                                        Saturday · not a forex working day · a few individual deals only (FEDAI 1.2) · never in the count
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={960} y={560} p={after(S('N080'))} q={friOut} center>
                                                                                <div style={{display: 'flex', gap: 36, alignItems: 'center'}}>
                                                                                        <div style={{position: 'relative'}}>
                                                                                                <Tag2 size={44}>Mon?</Tag2>
                                                                                                <StrokeMark kind="strike" x={-4} y={4} w={155} h={58} p={p('N081', 0, 20)} color={P.risk} strokeWidth={9} />
                                                                                        </div>
                                                                                        <Tag2 size={44} bg={f >= S('N081') ? '#E6F5EC' : '#fff'} border={f >= S('N081') ? P.ok : P.ink} color={f >= S('N081') ? P.ok : P.ink}>
                                                                                                {f >= S('N081') ? '✓ Tue · 2nd working day' : 'Tue?'}
                                                                                        </Tag2>
                                                                                </div>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N080') - 6} to={H('N080') + 4} q="Friday spot: Monday or Tuesday?" timerFrom={E('N080')} timerFrames={by.N080.hold} />


                                                                        {/* N082: Monday deal with Wednesday holiday */}
                                                                        <WeekCal
                                                                                x={480} y={370} p={after(S('N082'))} q={holOut}
                                                                                days={[
                                                                                        {label: 'Mon', sub: 'deal'},
                                                                                        {label: 'Tue', num: '1'},
                                                                                        {label: 'Wed', sub: 'holiday', struck: 'red'},
                                                                                        {label: 'Thu', sub: 'SPOT = Thu', num: '2', spot: true},
                                                                                ]}
                                                                        />


                                                                        {/* N083–N084: Thursday deal */}
                                                                        <WeekCal
                                                                                x={360} y={370} p={after(S('N083'))} q={thuOut}
                                                                                days={[
                                                                                        {label: 'Thu', sub: 'deal'},
                                                                                        {label: 'Fri', num: '1', p: p('N083', 2)},
                                                                                        {label: 'Sat', sub: 'off', struck: 'grey', p: p('N084', 1)},
                                                                                        {label: 'Sun', sub: 'off', struck: 'grey', p: p('N084', 1)},
                                                                                        {label: 'Mon', sub: 'SPOT = Mon', num: '2', spot: f >= S('N084') - 4, p: p('N084', 0)},
                                                                                ]}
                                                                        />
                                                                        <PauseCard top f={f} from={E('N083') - 6} to={H('N083') + 4} q="Thursday deal: spot is which day?" timerFrom={E('N083')} timerFrames={by.N083.hold} />


                                                                        {/* N089–N092: Harder one — Wednesday deal, Thursday holiday */}
                                                                        <Pop x={360} y={310} p={after(S('N089'))}><Tag2 size={32} color="#fff" bg={P.ink}>A HARDER ONE · WED DEAL, THU HOLIDAY</Tag2></Pop>
                                                                        <WeekCal
                                                                                x={250} y={400} p={after(S('N089'))}
                                                                                days={[
                                                                                        {label: 'Wed', sub: 'deal'},
                                                                                        {label: 'Thu', sub: 'holiday', struck: 'red'},
                                                                                        {label: 'Fri', num: '1', p: p('N092', 1)},
                                                                                        {label: 'Sat', sub: 'off', struck: 'grey', p: p('N092', 2)},
                                                                                        {label: 'Sun', sub: 'off', struck: 'grey', p: p('N092', 2)},
                                                                                        {label: 'Mon', sub: '✓ SPOT = Mon', num: '2', spot: f >= S('N092') - 4, p: p('N092', 0)},
                                                                                ]}
                                                                        />
                                                                        <PauseCard top f={f} from={E('N089') - 6} to={H('N089') + 4} q="Wed deal, Thu holiday: spot day?" timerFrom={E('N089')} timerFrames={by.N089.hold} />
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* SCENE 14 · Forward Holiday Rule & Map Node 3 (N085–N093) */}
                                        <Scene a={S('N085')} b={S('N094')}>
                                                {(f) => {
                                                        const mapO = mapMoment(sk('N093', 1), S('N094') + 6);
                                                        return (
                                                                <>
                                                                        <Pop x={960} y={310} p={p('N085', 1)} q={1 - mapO} center>
                                                                                <Tag2 size={36}>merchant forward contract · fixed delivery date on a holiday</Tag2>
                                                                        </Pop>
                                                                        <Pop x={160} y={410} p={p('N085', 3)} q={1 - mapO}>
                                                                                <InfoCard title="KNOWN 3+ WORKING DAYS AHEAD" w={760} size={36}>
                                                                                        ← known 3+ working days → working day before
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={1000} y={410} p={p('N086', 0)} q={1 - mapO}>
                                                                                <InfoCard title="SUDDEN HOLIDAY" w={760} size={36}>
                                                                                        sudden → next working day · FEDAI 1.4, 5.2
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={960} y={620} p={p('N086', 1)} q={1 - mapO} center>
                                                                                <InfoCard title="HOOK · FORWARD DELIVERY" tone="trap" w={1220} size={42} glow={Math.max(glowOf(f, ['holiday', 'month'], S('N087'), E('N087')), glowOf(f, ['early', 'sudden'], S('N093'), E('N093')))}>
                                                                                        known 3+ working days ahead →{' '}
                                                                                        <span style={{position: 'relative', display: 'inline-block'}}>
                                                                                                back
                                                                                                <StrokeMark kind="circle" x={-14} y={-8} w={118} h={62} p={p('N088', 1, 20)} color={P.ok} />
                                                                                        </span>{' '}
                                                                                        · sudden → forward
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N087') - 6} to={H('N087') + 4} q="Holiday known a month ago: before or after?" timerFrom={E('N087')} timerFrames={by.N087.hold} />
                                                                        <Full o={mapO}>
                                                                                <GrowMap {...MAP} shown={3} newFrom={2} p={tw(f, sk('N093', 1), sk('N093', 1) + 40)} lit={2} />
                                                                                <div style={{position: 'absolute', left: 140, top: 86}}><Tag2 size={34} color="#fff" bg={P.ok} border={P.ok}>✓ chapter 3</Tag2></div>
                                                                        </Full>
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* ================ CHAPTER 4 · Why rates move ================ */}
                                        <ChapterStrip f={f} from={W0('N094')} n={4} title="Why rates move" />


                                        {/* SCENE 15 · See-Saw, BoP Ledger & 3 Factor Groups (N094–N109) */}
                                        <Scene a={S('N094')} b={S('N110')}>
                                                {(f) => {
                                                        const sinkLeft = tw(f, at('N099', 'goes', 0.5) - 4, at('N099', 'goes', 0.5) + 34);
                                                        const sinkRight = tw(f, sk('N100', 0) - 4, sk('N100', 0) + 40);
                                                        const tilt = f >= S('N105') ? 0 : -sinkLeft + 2 * sinkRight;
                                                        const small = tw(f, S('N105') - 6, S('N105') + 24);
                                                        const led = Math.min(tw(f, S('N103') - 6, S('N103') + 16), out(S('N106')));
                                                        const seesawO = p('N097', 0, 24) * (1 - 0.9 * led);
                                                        return (
                                                                <>
                                                                        <Receipt x={140} y={180} p={p('N094', 1)} q={out(S('N105'))} rate="85.65" when="today" s={0.68} />
                                                                        <div style={{position: 'absolute', inset: 0, opacity: seesawO, transform: `translate(${240 * small}px, ${-140 * small}px) scale(${1 - 0.42 * small})`, transformOrigin: '360px 300px'}}>
                                                                                <SeeSaw
                                                                                        x={360} y={290} tilt={tilt}
                                                                                        lp={p('N097', 1)} rp={p('N098', 0)}
                                                                                        li={3 * p('N097', 2, 40)} ri={3 * p('N098', 1, 40)}
                                                                                        leftItems={['importers', 'students', 'money going out']}
                                                                                        rightItems={['exporters', 'remittances', 'money coming in']}
                                                                                />
                                                                        </div>
                                                                        <Pop x={1320} y={190} p={p('N099', 1)} q={out(S('N100'))}><Tag2 size={38} color={P.risk} border={P.risk}>buyers &gt; sellers → ₹ weaker</Tag2></Pop>
                                                                        <Pop x={1320} y={190} p={p('N100', 0)} q={out(S('N105'))}><Tag2 size={38} color={P.ok} border={P.ok}>sellers &gt; buyers → ₹ stronger</Tag2></Pop>
                                                                        <Pop x={1320} y={280} p={p('N100', 2)} q={out(S('N105'))}><Tag2 size={34} bg="#FFF4C9">direction, not size</Tag2></Pop>


                                                                        {/* N103–N104: Balance of Payments ledger + branch CA crossed */}
                                                                        <Ledger x={410} y={230} p={Math.min(p('N103', 1), out(S('N106')))} c1={p('N103', 2, 26)} c2={p('N104', 0, 26)} />
                                                                        <Pop x={720} y={620} p={Math.min(p('N104', 1), out(S('N106')))}>
                                                                                <div style={{position: 'relative', display: 'inline-block'}}>
                                                                                        <Tag2 size={38}>branch passbook · CA</Tag2>
                                                                                        <Cross x={0} y={0} w={390} h={60} p={p('N104', 1, 22)} />
                                                                                </div>
                                                                                <Hand size={42} style={{marginTop: 8}}>not this current account!</Hand>
                                                                        </Pop>


                                                                        {/* N105 & N106–N109: Three factor boxes */}
                                                                        {[
                                                                                {
                                                                                        t: 'fundamental = economy', id: 'N106',
                                                                                        lines: [
                                                                                                ['CAD: spend > earn → ₹ weaker', 'N106', 1],
                                                                                                ['interest rates ↑ → money in → ₹ stronger', 'N107', 0],
                                                                                                ['growth · sound fiscal · FDI/FPI · stability → ₹ stronger', 'N107', 1],
                                                                                        ],
                                                                                },
                                                                                {
                                                                                        t: 'technical = plumbing', id: 'N108',
                                                                                        lines: [
                                                                                                ['controls · capital limits', 'N108', 1],
                                                                                                ["the day's buyers vs sellers", 'N108', 2],
                                                                                        ],
                                                                                },
                                                                                {
                                                                                        t: 'speculative = mood', id: 'N109',
                                                                                        lines: [
                                                                                                ["traders' expectations", 'N109', 0],
                                                                                                ['expect $ up → buy now → $ up', 'N109', 1],
                                                                                        ],
                                                                                },
                                                                        ].map((bx, i) => (
                                                                                <Pop key={bx.t} x={120 + i * 575} y={450} p={tw(f, sk('N105', 1) - 4 + i * 10, sk('N105', 1) + 12 + i * 10) * (1 - led)}>
                                                                                        <div style={{width: 540, minHeight: 370, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 18, padding: '16px 22px', boxShadow: '7px 7px 0 rgba(31,42,55,0.14)'}}>
                                                                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 34, color: P.ink, opacity: p('N105', 2)}}>{bx.t}</div>
                                                                                                {bx.lines.map(([txt, lid, k]) => (
                                                                                                        <div key={txt as string} style={{fontFamily: FT.sans, fontWeight: 600, fontSize: 30, color: P.ink, marginTop: 12, opacity: p(lid as string, k as number)}}>{txt}</div>
                                                                                                ))}
                                                                                                {i === 1 && f >= sk('N108', 2) - 4 ? <div style={{marginTop: 12}}><ThinOrderBook p={p('N108', 2)} /></div> : null}
                                                                                        </div>
                                                                                </Pop>
                                                                        ))}
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* SCENE 16 · Inflation Trap (PPP) & 3 See-Saw Checks (N110–N122) */}
                                        <Scene a={S('N110')} b={S('N112a')}>
                                                {(f) => {
                                                        const clOut = out(sk('N111', 1));
                                                        const baskOut = out(S('N117'));
                                                        const ppp = tw(f, sk('N111', 1), sk('N111', 2) + 26);
                                                        const q1Out = out(S('N119'));
                                                        const q2Out = out(S('N121'));
                                                        return (
                                                                <>
                                                                        {/* N110–N111: inflation thoughts */}
                                                                        <AbsoluteFill style={{opacity: clOut}}>
                                                                                <Thoughts f={f} a={sk('N110', 1) - 10} b={sk('N110', 2) - 6} left="inflation India > US → ₹ stronger" right="→ ₹ weaker" wrong="left" crossAt={sk('N111', 0)} />
                                                                                <Tick x={1500} y={370} s={1.3} p={p('N111', 0, 20)} />
                                                                        </AbsoluteFill>
                                                                        <PauseCard top f={f} from={E('N110') - 6} to={H('N110') + 4} q="Higher inflation in India: ₹ stronger or weaker?" timerFrom={E('N110')} timerFrames={by.N110.hold} />


                                                                        {/* N111–N112: two baskets & shrinking rupee coin */}
                                                                        <Pop x={180} y={250} p={after(sk('N111', 1))} q={baskOut}>
                                                                                <div style={{display: 'flex', gap: 100}}>
                                                                                        {[['India', 100 + 30 * ppp], ['USA', 100 + 10 * ppp]].map(([n, v]) => (
                                                                                                <div key={n as string} style={{textAlign: 'center'}}>
                                                                                                        <svg width={280} height={190} viewBox="0 0 300 200">
                                                                                                                <path d="M30 80 H270 L240 190 H60 Z" fill={P.box} stroke={P.ink} strokeWidth={4} />
                                                                                                                <path d="M80 80 Q150 0 220 80" fill="none" stroke={P.ink} strokeWidth={5} />
                                                                                                        </svg>
                                                                                                        <Tag2 size={38}>{n} · {Math.round(v as number)}</Tag2>
                                                                                                </div>
                                                                                        ))}
                                                                                </div>
                                                                                <Hand size={44} style={{marginTop: 14}}>same basket · India's price grows faster</Hand>
                                                                        </Pop>
                                                                        <Pop x={1220} y={270} p={p('N111', 2)} q={baskOut}>
                                                                                <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
                                                                                        <Coin sym="₹" s={1.3 - 0.35 * tw(f, at('N111', 'worth', 0.5), at('N111', 'worth', 0.5) + 40)} />
                                                                                        <Coin sym="$" s={1.3} tint="#D6E4D0" />
                                                                                </div>
                                                                                <Hand size={44} style={{marginTop: 14}}>each ₹ buys less → worth less vs $</Hand>
                                                                        </Pop>


                                                                        {/* N117–N118: Q1 see-saw */}
                                                                        <Pop x={220} y={310} p={after(S('N117'))} q={q1Out}>
                                                                                <div style={{width: 1480, display: 'flex', flexDirection: 'column', gap: 20}}>
                                                                                        <Tag2 size={32} color="#fff" bg={P.ink}>SEE-SAW CHECK · WHICH STRENGTHENS THE ₹?</Tag2>
                                                                                        <CheckRow num="1" q="A bigger current account deficit" ans="✗ weakens" ok={false} p={p('N117', 2)} ansP={p('N118', 1)} />
                                                                                        <CheckRow num="2" q="Higher inflation in India than in the US" ans="✗ weakens" ok={false} p={p('N117', 3)} ansP={p('N118', 1)} />
                                                                                        <CheckRow num="3" q="More foreign investment coming in" ans="✓ strengthens" p={p('N117', 4)} ansP={p('N118', 0)} />
                                                                                </div>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N117') - 6} to={H('N117') + 4} q="Which of these strengthens the rupee?" timerFrom={E('N117')} timerFrames={by.N117.hold} />


                                                                        {/* N119–N120: Q2 twist */}
                                                                        <Pop x={220} y={310} p={after(S('N119'))} q={q2Out}>
                                                                                <div style={{width: 1480, display: 'flex', flexDirection: 'column', gap: 20}}>
                                                                                        <Tag2 size={32} color="#fff" bg={P.ink}>TWIST · WHICH DOES NOT MOVE USD/INR?</Tag2>
                                                                                        <CheckRow num="1" q="India's inflation" ans="moves USD/INR" ok={false} p={p('N119', 2)} ansP={p('N120', 1)} />
                                                                                        <CheckRow num="2" q="US interest rates" ans="moves USD/INR" ok={false} p={p('N119', 3)} ansP={p('N120', 1)} />
                                                                                        <CheckRow num="3" q="Japan's rainfall" ans="✓ not a factor" p={p('N119', 4)} ansP={p('N120', 0)} />
                                                                                </div>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N119') - 6} to={H('N119') + 4} q="Which does NOT move USD/INR?" timerFrom={E('N119')} timerFrames={by.N119.hold} />


                                                                        {/* N121–N122: Q3 factor group */}
                                                                        <Pop x={220} y={310} p={after(S('N121'))}>
                                                                                <div style={{width: 1480, display: 'flex', flexDirection: 'column', gap: 24}}>
                                                                                        <Tag2 size={32} color="#fff" bg={P.ink}>WHICH GROUP?</Tag2>
                                                                                        <CheckRow num="Q3" q="A government limit on how much money can flow out" ans="✓ technical" p={p('N121', 1)} ansP={p('N122', 0)} />
                                                                                        <div style={{display: 'flex', gap: 28, marginTop: 12}}>
                                                                                                <Tag2 size={38}>fundamental (economy)</Tag2>
                                                                                                <Tag2 size={38} glow={glowOf(f, ['technical', 'plumbing'], S('N122'), E('N122'))} bg={f >= S('N122') ? '#FFF4C9' : '#fff'}>technical (plumbing)</Tag2>
                                                                                                <Tag2 size={38}>speculative (mood)</Tag2>
                                                                                        </div>
                                                                                </div>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N121') - 6} to={H('N121') + 4} q="Outflow limit: which factor group?" timerFrom={E('N121')} timerFrames={by.N121.hold} />
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* SCENE 17 · Interest Rate Parity & Map Node 4 (N112a–N123) */}
                                        <Scene a={S('N112a')} b={S('N124')}>
                                                {(f) => {
                                                        const parOut = out(S('N112d'));
                                                        const ruleOut = out(S('N112e'));
                                                        const mapO = mapMoment(at('N123', 'discount', 0.5), S('N124') + 6);
                                                        return (
                                                                <>
                                                                        {/* N112a–N112c: jars, 3 steps, key strip */}
                                                                        <div style={{opacity: parOut}}>
                                                                                <Pop x={160} y={200} p={p('N112a', 4)}>
                                                                                        <div style={{display: 'flex', gap: 24, alignItems: 'center'}}>
                                                                                                <Tag2 size={36}>today ₹85 | 1 year</Tag2>
                                                                                                <Tag2 size={36} bg="#FFF4C9">₹ 7%</Tag2>
                                                                                                <Tag2 size={36} bg="#DDE7EA">$ 4%</Tag2>
                                                                                                <Tag2 size={28} color={P.soft} border={P.soft}>illustrative</Tag2>
                                                                                        </div>
                                                                                </Pop>
                                                                                <Pop x={160} y={310} p={p('N112b', 1)}>
                                                                                        <InfoCard title="3-STEP ROUND TRIP" w={920} size={34}>
                                                                                                <div>1. $ → ₹ today</div>
                                                                                                <div style={{opacity: p('N112b', 2), marginTop: 8}}>2. earn 7% not 4%</div>
                                                                                                <div style={{opacity: p('N112b', 3), marginTop: 8}}>3. back to $ at the forward booked today</div>
                                                                                        </InfoCard>
                                                                                </Pop>
                                                                                <Pop x={1140} y={320} p={p('N112b', 4)}>
                                                                                        <div style={{position: 'relative'}}>
                                                                                                <InfoCard title="IF FORWARD = 85" tone="trap" w={580} size={40}>
                                                                                                        +3% free <span style={{color: P.risk}}>?</span>
                                                                                                </InfoCard>
                                                                                                <Cross x={20} y={20} w={540} h={110} p={p('N112c', 2, 22)} />
                                                                                        </div>
                                                                                </Pop>
                                                                                <Pop x={160} y={620} p={p('N112c', 1)}>
                                                                                        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
                                                                                                <Tag2 size={38} bg="#FFF4C9">forward ≈ ₹87.45 (illustration)</Tag2>
                                                                                                <KeyStrip keys={['85', '×', '1.07', '=', '÷', '1.04', '=']} result="87.45" p={p('N112c', 1, 20)} />
                                                                                        </div>
                                                                                </Pop>
                                                                        </div>


                                                                        {/* N112d: premium flip & rule card */}
                                                                        <Pop x={960} y={220} p={after(S('N112d'))} q={ruleOut} center>
                                                                                <InfoCard w={1220} size={40}>
                                                                                        87.5 &gt; 85 → premium?
                                                                                        <div style={{opacity: p('N112d', 2), color: P.soft, fontSize: 36, marginTop: 10}}>
                                                                                                more ₹ per $ = each ₹ worth less later
                                                                                        </div>
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={960} y={470} p={p('N112d', 3)} q={ruleOut} center>
                                                                                <InfoCard title="INTEREST RATE PARITY" tone="ink" w={1260} size={44}>
                                                                                        higher interest → forward{' '}
                                                                                        <span style={{position: 'relative', display: 'inline-block', color: P.gold}}>
                                                                                                DISCOUNT
                                                                                                <StrokeMark kind="circle" x={-16} y={-8} w={250} h={66} p={p('N112d', 3, 20)} color={P.gold} />
                                                                                        </span>
                                                                                        <div style={{opacity: p('N112d', 4), fontSize: 36, marginTop: 10}}>₹ discount ⇄ $ premium</div>
                                                                                </InfoCard>
                                                                        </Pop>


                                                                        {/* N112e–N112f: side-by-side thumbnails */}
                                                                        <Pop x={180} y={340} p={after(S('N112e'))} q={out(S('N123'))}>
                                                                                <InfoCard title="THE SEE-SAW · TODAY'S RATE" w={720} size={40} tone={f >= sk('N112f', 1) ? 'ok' : 'plain'}>
                                                                                        {f >= sk('N112f', 1) ? 'today: money in → stronger ₹' : 'today: stronger or weaker?'}
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={1020} y={340} p={after(S('N112e'))} q={out(S('N123'))}>
                                                                                <InfoCard title="PARITY · FORWARD RATE" w={720} size={40} tone={f >= sk('N112f', 2) ? 'ok' : 'plain'}>
                                                                                        {f >= sk('N112f', 2) ? 'forward: discount' : 'later date: premium or discount?'}
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N112e') - 6} to={H('N112e') + 4} q="Higher ₹ interest: stronger or weaker?" timerFrom={E('N112e')} timerFrames={by.N112e.hold} />


                                                                        {/* N123: pulse then map node 4 */}
                                                                        <Pop x={960} y={380} p={after(S('N123'))} q={1 - mapO} center>
                                                                                <InfoCard tone="ink" w={1260} size={44} glow={glowOf(f, ['weaker', 'discount'], S('N123'), E('N123'))}>
                                                                                        more ₹ per $ = weaker ₹ · higher interest → forward discount
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Full o={mapO}>
                                                                                <GrowMap {...MAP} shown={4} newFrom={3} p={tw(f, at('N123', 'discount', 0.5), at('N123', 'discount', 0.5) + 40)} lit={3} />
                                                                                <div style={{position: 'absolute', left: 140, top: 86}}><Tag2 size={34} color="#fff" bg={P.ok} border={P.ok}>✓ chapter 4</Tag2></div>
                                                                        </Full>
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* ================ CHAPTER 5 · Who sets the rate in India? ================ */}
                                        <ChapterStrip f={f} from={W0('N124')} n={5} title="Who sets the rate in India?" />


                                        {/* SCENE 18 · Regimes, Devaluation vs Depreciation & India's Road (N124–N141) */}
                                        <Scene a={S('N124')} b={S('N142')}>
                                                {(f) => {
                                                        const regOut = out(S('N128'));
                                                        const cmpOut = out(S('N130'));
                                                        const roadOut = out(S('N137a'));
                                                        const roadRevealed = [
                                                                p('N130', 3), p('N131', 0), p('N132', 0),
                                                                p('N133', 1), p('N136', 0), p('N137', 0), p('N137b', 1),
                                                        ].reduce((a, v) => a + v, 0);
                                                        return (
                                                                <>
                                                                        {/* N126–N127: 3 regime cards */}
                                                                        {[
                                                                                {t: 'FIXED', s: 'set officially, held', pp: p('N126', 0)},
                                                                                {t: 'FLOATING', s: 'market only', pp: p('N126', 1)},
                                                                                {t: 'MANAGED FLOAT', s: 'market sets, central bank smooths, no target', pp: p('N127', 0)},
                                                                        ].map((r, i) => (
                                                                                <Pop key={r.t} x={140 + i * 570} y={300} p={r.pp} q={regOut}>
                                                                                        <InfoCard title={r.t} w={520} size={36} glow={i === 2 ? glowOf(f, ['managed', 'india'], S('N127'), E('N127')) : 0}>
                                                                                                {r.s}
                                                                                        </InfoCard>
                                                                                </Pop>
                                                                        ))}


                                                                        {/* N128: devaluation vs depreciation vs appreciation */}
                                                                        <Pop x={180} y={320} p={after(S('N128'))} q={cmpOut}>
                                                                                <InfoCard title="FIXED RATE" w={720} size={40}>
                                                                                        devaluation ={' '}
                                                                                        <span style={{position: 'relative', display: 'inline-block'}}>
                                                                                                official
                                                                                                <StrokeMark kind="underline" x={0} y={42} w={132} h={14} p={p('N128', 1, 20)} />
                                                                                        </span>{' '}
                                                                                        cut
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={1000} y={320} p={p('N128', 2)} q={cmpOut}>
                                                                                <InfoCard title="FLOATING RATE" w={720} size={40}>
                                                                                        depreciation = market fall
                                                                                        <div style={{opacity: p('N128', 3), marginTop: 10}}>appreciation = market rise</div>
                                                                                </InfoCard>
                                                                        </Pop>


                                                                        {/* N130–N141: India's two-stretch road */}
                                                                        <RoadTwoStretch
                                                                                y={560}
                                                                                p={f >= S('N140') ? after(S('N140')) : after(S('N130')) * roadOut}
                                                                                revealed={f >= S('N140') ? 7 : roadRevealed}
                                                                                dimSteps={f >= S('N140') && f < S('N141') ? 1 : 0}
                                                                                circle1993={p('N137', 2, 22)}
                                                                                glow1993={glowOf(f, ['ninety', 'three', 'march'], S('N141'), E('N141'))}
                                                                        />


                                                                        {/* N133–N135: storm cloud + devaluation pause check */}
                                                                        <Pop x={340} y={310} p={p('N133', 0)} q={out(S('N136'))}>
                                                                                <InfoCard title="JUL 1991 CRISIS" tone="trap" w={540} size={36}>
                                                                                        devalued in 2 rounds · ≈ 18%
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={960} y={310} p={p('N134', 0)} q={out(S('N136'))}>
                                                                                <InfoCard title="COMPARE" w={720} size={36}>
                                                                                        devaluation ={' '}
                                                                                        <span style={{position: 'relative', display: 'inline-block'}}>
                                                                                                official
                                                                                                <StrokeMark kind="circle" x={-12} y={-6} w={136} h={54} p={p('N135', 0, 20)} color={P.ok} />
                                                                                        </span>{' '}
                                                                                        cut · depreciation = market fall
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N134') - 6} to={H('N134') + 4} q="1991 cut: devaluation or depreciation?" timerFrom={E('N134')} timerFrames={by.N134.hold} />


                                                                        {/* N136: LERMS 40/60 bar (to scale, no grey background track) */}
                                                                        <Pop x={600} y={330} p={after(S('N136'))} q={out(S('N137'))}>
                                                                                <div style={{display: 'flex', width: 720, height: 86, border: `4px solid ${P.ink}`, borderRadius: 12, overflow: 'hidden', fontFamily: FT.sans, fontWeight: 700, fontSize: 34}}>
                                                                                        <div style={{width: '40%', background: '#D9C9A5', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>40% official</div>
                                                                                        <div style={{width: '60%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>60% market</div>
                                                                                </div>
                                                                        </Pop>


                                                                        {/* N137b–N137c: Aug 1994 Article VIII & convertibility cards */}
                                                                        <Pop x={140} y={310} p={p('N137c', 0)} q={roadOut}>
                                                                                <InfoCard w={540} size={32}>₹ → $ for trade · services · travel <span style={{color: P.ok}}>✓</span></InfoCard>
                                                                        </Pop>
                                                                        <Pop x={710} y={310} p={p('N137c', 1)} q={roadOut}>
                                                                                <InfoCard w={540} size={32}>a few banned · a few need approval · a few capped</InfoCard>
                                                                        </Pop>
                                                                        <Pop x={1280} y={310} p={p('N137c', 2)} q={roadOut}>
                                                                                <div style={{opacity: 0.65}}><InfoCard w={480} size={32}>capital: limits</InfoCard></div>
                                                                        </Pop>


                                                                        {/* N137a: notebook jot */}
                                                                        <MarginNotebook
                                                                                x={660} y={300} p={after(S('N137a'))} q={out(S('N140'))}
                                                                                title="INDIA'S ROAD · JOT DOWN"
                                                                                lines={[
                                                                                        {text: 'Controlled: par value · 1971 £ · 1975 basket', p: p('N137a', 1)},
                                                                                        {text: 'Reform: 1991 deval · 1992 40/60', p: p('N137a', 2)},
                                                                                        {text: '1993 unified · 1994 CA convertible', p: p('N137a', 2)},
                                                                                ]}
                                                                        />
                                                                        <PauseCard top f={f} from={E('N137a') - 6} to={H('N137a') + 4} q="Pause to jot India's road" timerFrom={E('N137a')} timerFrames={by.N137a.hold} />
                                                                        <PauseCard top f={f} from={E('N140') - 6} to={H('N140') + 4} q="Market-determined since which year?" timerFrom={E('N140')} timerFrames={by.N140.hold} />
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* SCENE 19 · RBI Managed Float & FBIL Reference Rate (N142–N143c) */}
                                        <Scene a={S('N142')} b={S('N149')}>
                                                {(f) => {
                                                        const rbiOut = out(S('N143a'));
                                                        const calm = tw(f, S('N143'), S('N143') + 70);
                                                        const wob = Math.sin(f / 9) * (0.9 - 0.72 * calm);
                                                        return (
                                                                <>
                                                                        <div style={{opacity: rbiOut}}>
                                                                                <SeeSaw x={300} y={360} s={0.88} tilt={wob} lp={1} rp={1} />
                                                                                <Hand2 x={790} y={160} p={p('N142', 1, 24)} />
                                                                                <Pop x={1220} y={200} p={p('N142', 2)}>
                                                                                        <InfoCard title="RBI ANNUAL REPORT 2025-26" w={580} size={36}>
                                                                                                orderly · contain excessive volatility · no fixed target
                                                                                        </InfoCard>
                                                                                </Pop>
                                                                        </div>


                                                                        {/* N143a–N143c: FBIL */}
                                                                        <Pop x={160} y={220} p={after(S('N143a'))}>
                                                                                <InfoCard title="NOTICE BOARD" tone="ink" w={620} size={46}>FBIL reference rate</InfoCard>
                                                                        </Pop>
                                                                        <Pop x={860} y={210} p={p('N143b', 0)}>
                                                                                <ClockBand x={0} y={0} p={1} slice={p('N143b', 0, 24)} />
                                                                        </Pop>
                                                                        <Pop x={860} y={450} p={p('N143b', 1)}>
                                                                                <Tag2 size={34}>≈ 1.30 p.m. · Mumbai business days · € £ ¥ via cross rates</Tag2>
                                                                        </Pop>
                                                                        <Pop x={160} y={450} p={p('N143c', 0)}>
                                                                                <InfoCard title="REPORT SHEET" w={620} size={36}>
                                                                                        ₹ conversion · benchmark, not imposed
                                                                                </InfoCard>
                                                                        </Pop>
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* SCENE 20 · Opening Question Settled, Officer Reply & Map Node 5 (N149–N153) */}
                                        <Scene a={S('N149')} b={S('N154')}>
                                                {(f) => {
                                                        const qOut = out(S('N151'));
                                                        const mapO = mapMoment(at('N153', 'steadies', 0.5), S('N154') + 6);
                                                        return (
                                                                <>
                                                                        {/* N149–N150: both clouds crossed + officer answer */}
                                                                        <AbsoluteFill style={{opacity: qOut}}>
                                                                                <Thoughts f={f} a={S('N149')} b={sk('N149', 1)} left="RBI fixes it every morning · banks follow" right="each bank sets any rate" />
                                                                                <Cross x={330} y={330} w={520} h={230} p={p('N150', 0, 20)} />
                                                                                <Cross x={1130} y={330} w={520} h={230} p={p('N150', 0, 24)} />
                                                                                <Pop x={960} y={640} p={p('N150', 2)} center>
                                                                                        <InfoCard tone="ok" w={1180} size={40}>
                                                                                                moves with the market · board = interbank + margin
                                                                                        </InfoCard>
                                                                                </Pop>
                                                                        </AbsoluteFill>
                                                                        <PauseCard top f={f} from={E('N149') - 6} to={H('N149') + 4} q="RBI fixes it, or each bank any rate?" timerFrom={E('N149')} timerFrames={by.N149.hold} />


                                                                        {/* N151–N152: customer returns, officer gives model answer */}
                                                                        <div style={{opacity: after(S('N151')) * (1 - mapO)}}>
                                                                                <Counter x={80} y={295} s={0.72} board="85.65" />
                                                                                <Fig x={300} y={500} color="#8FA4B4" o={1} label="you (officer)" />
                                                                                <Fig x={1360} y={560} s={1.2} color="#B8A27A" o={1} label="customer" />
                                                                                <Speech x={1120} y={310} w={540} p={after(S('N151'))} q={out(S('N152'))} tail="right">
                                                                                        Who changed it? RBI?
                                                                                </Speech>
                                                                                <Speech x={860} y={295} w={880} p={after(S('N152'))} tail="left">
                                                                                        The market rate has moved since yesterday, sir.
                                                                                        <div style={{fontSize: 40, marginTop: 8, opacity: p('N152', 2)}}>
                                                                                                RBI only calms wild swings · board = interbank + margin.
                                                                                        </div>
                                                                                </Speech>
                                                                        </div>
                                                                        <PauseCard top f={f} from={E('N151') - 6} to={H('N151') + 4} q="Answer your customer in one line" timerFrom={E('N151')} timerFrames={by.N151.hold} />


                                                                        {/* N153: map node 5 */}
                                                                        <Full o={mapO}>
                                                                                <GrowMap {...MAP} shown={5} newFrom={4} p={tw(f, at('N153', 'steadies', 0.5), at('N153', 'steadies', 0.5) + 40)} lit={4} />
                                                                                <div style={{position: 'absolute', left: 140, top: 86}}><Tag2 size={34} color="#fff" bg={P.ok} border={P.ok}>✓ chapter 5</Tag2></div>
                                                                        </Full>
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* ================ SCENE 21 · Mixed Practice (N154–N159) ================ */}
                                        <Scene a={S('N154')} b={S('N160')}>
                                                {(f) => (
                                                        <>
                                                                <Pop x={160} y={300} p={p('N154', 0)}>
                                                                        <div style={{width: 1600, display: 'flex', flexDirection: 'column', gap: 16}}>
                                                                                <Tag2 size={30} color="#fff" bg={P.ink}>MIXED ROUND · 5 QUESTIONS</Tag2>
                                                                                <CheckRow num="1" q="TC worded in ₹, paid in $ — forex? Which pocket?" ans="✓ pocket 2 (₹ paper, FCY pay)" p={p('N154', 3)} ansP={p('N155', 0)} />
                                                                                <CheckRow num="2" q="A deal on Friday, tom — which day?" ans="✓ Monday" p={p('N155', 3)} ansP={p('N156', 0)} />
                                                                                <CheckRow num="3" q="LERMS, the dual rate — which year?" ans="✓ 1992 (unified 1993)" p={p('N156', 3)} ansP={p('N157', 0)} />
                                                                                <CheckRow num="4" q="Jump in traders' expectations — which factor group?" ans="✓ speculative (mood)" p={p('N157', 3)} ansP={p('N158', 0)} />
                                                                                <CheckRow num="5" q="Higher ₹ interest: forward premium/discount? Today?" ans="✓ discount · lifts today" p={p('N158', 2)} ansP={p('N159', 0)} />
                                                                        </div>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N154') - 6} to={H('N154') + 4} q="₹ TC paid in $: which pocket?" timerFrom={E('N154')} timerFrames={by.N154.hold} />
                                                                <PauseCard top f={f} from={E('N155') - 6} to={H('N155') + 4} q="Friday deal, tom: which day?" timerFrom={E('N155')} timerFrames={by.N155.hold} />
                                                                <PauseCard top f={f} from={E('N156') - 6} to={H('N156') + 4} q="LERMS dual rate: which year?" timerFrom={E('N156')} timerFrames={by.N156.hold} />
                                                                <PauseCard top f={f} from={E('N157') - 6} to={H('N157') + 4} q="Traders' expectations: which group?" timerFrom={E('N157')} timerFrames={by.N157.hold} />
                                                                <PauseCard top f={f} from={E('N158') - 6} to={H('N158') + 4} q="Higher ₹ rate: forward & today?" timerFrom={E('N158')} timerFrames={by.N158.hold} />
                                                        </>
                                                )}
                                        </Scene>


                                        {/* ================ SCENE 22 · Map From Memory & Close (N160–N170) ================ */}
                                        <Scene a={S('N160')} b={TOTAL}>
                                                {(f) => {
                                                        const steps = [S('N161'), S('N162'), S('N163'), S('N164'), S('N165')];
                                                        let shown = 0, from = S('N160');
                                                        steps.forEach((t, i) => { if (f >= t - 6) { shown = i + 1; from = t - 6; } });
                                                        const mapOut = out(S('N166'));
                                                        const canOut = out(S('N168'));
                                                        const hwOut = out(S('N169'));
                                                        const nextOut = out(S('N170'));
                                                        return (
                                                                <>
                                                                        {/* N160–N165: scaled GrowMap so PauseCard top (y 90..270) never overlaps */}
                                                                        <div style={{position: 'absolute', inset: 0, opacity: mapOut, transform: 'translateY(100px) scale(0.76)', transformOrigin: '50% 540px'}}>
                                                                                <GrowMap centre={MAP.centre} branches={MAP.branches} shown={shown} newFrom={Math.max(0, shown - 1)} p={tw(f, from, from + 36)} lit={shown > 0 ? shown - 1 : undefined} />
                                                                        </div>
                                                                        <PauseCard top f={f} from={E('N160') - 6} to={H('N160') + 4} q="Branch 1: what is foreign exchange?" timerFrom={E('N160')} timerFrames={by.N160.hold} />
                                                                        <PauseCard top f={f} from={E('N161') - 6} to={H('N161') + 4} q="Branch 2: price and where traded?" timerFrom={E('N161')} timerFrames={by.N161.hold} />
                                                                        <PauseCard top f={f} from={E('N162') - 6} to={H('N162') + 4} q="Branch 3: the value dates?" timerFrom={E('N162')} timerFrames={by.N162.hold} />
                                                                        <PauseCard top f={f} from={E('N163') - 6} to={H('N163') + 4} q="Branch 4: what moves the rate?" timerFrom={E('N163')} timerFrames={by.N163.hold} />
                                                                        <PauseCard top f={f} from={E('N164') - 6} to={H('N164') + 4} q="Branch 5: who sets India's rate?" timerFrom={E('N164')} timerFrames={by.N164.hold} />


                                                                        {/* N166–N167: "you can now" list */}
                                                                        <Pop x={960} y={290} p={after(S('N166'))} q={canOut} center>
                                                                                <InfoCard title="YOU CAN NOW" tone="ok" w={1280} size={42}>
                                                                                        <div>✓ define forex (FEMA) · value date of any deal · factors and direction</div>
                                                                                        <div style={{opacity: p('N167', 0), marginTop: 18}}>✓ India's path · RBI and FBIL roles</div>
                                                                                </InfoCard>
                                                                        </Pop>


                                                                        {/* N168: homework — blank page with 5 empty branches */}
                                                                        <div style={{position: 'absolute', inset: 0, opacity: after(S('N168')) * hwOut, transform: 'scale(0.84)', transformOrigin: '50% 50%'}}>
                                                                                <GrowMap centre={MAP.centre} branches={MAP.branches} shown={0} />
                                                                        </div>


                                                                        {/* N169: next class counter preview */}
                                                                        <div style={{opacity: after(S('N169')) * nextOut}}>
                                                                                <Counter x={560} y={310} s={0.76} board="?" />
                                                                                <Pop x={960} y={190} p={p('N169', 2)} center>
                                                                                        <InfoCard tone="ink" w={1320} size={46}>
                                                                                                At a forex counter, is the bank buying, or selling?
                                                                                        </InfoCard>
                                                                                </Pop>
                                                                        </div>


                                                                        {/* N170: soft close with map in the corner */}
                                                                        <div style={{position: 'absolute', inset: 0, opacity: after(S('N170')), transform: 'scale(0.62)', transformOrigin: '50% 58%'}}>
                                                                                <GrowMap {...MAP} shown={5} lit={0} />
                                                                        </div>
                                                                </>
                                                        );
                                                }}
                                        </Scene>
                                </AbsoluteFill>
                        ) : null}
                        {!layer || layer === 'notes' ? <Notes f={f} /> : null}
                        {!layer || layer === 'caption' ? <Captions f={f} /> : null}
                        {!layer && voice ? <Audio src={staticFile(voice)} /> : null}
                </Root>
        );
};
