// A00c · "The market behind the counter" · Class Edition (script c14.2, LOCKED).
// Round 12: 70%-stage vertical centering & scale-up (Fig s=3, heads 127px, Counter 1360px), overlap/chip/N005/22:12.3 fixes.
// handwritten top-band notes, pause checks on every hold, and the 5-branch lesson map.
import React from 'react';
import {AbsoluteFill, Audio, getInputProps, interpolate, staticFile, useCurrentFrame} from 'remotion';
import tl from './a00c_lines.json';
import {tw} from './theme';
import {FT} from './kit/look';
import {Branch} from './kit/mindmap';
import {makeFlow, XF, Timeline} from './kit/flow';
import {
        Pop, Speech, Cross, Tick, Bill, CENTRES, Hand2, Coin,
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
const {TOTAL, by, S, E, H, at, W0, sk, ap, glowOf, Scene, SENT} = FL;
































































// ---- Owner's Theme (5: Midnight Navy & Gold + 7: Blueprint) & Phone-Readable Local Kit (r10) ----
// Zero cream/paper; all text >= 48 px; handwriting >= 80 px (<= 4 words); never scale text < 1.
const P = {
        bg: '#0E1A33',
        paper: '#0E1A33',
        grid: '#1A4B80',
        ink: '#F8F4E9',
        soft: '#B9C3D6',
        card: '#16264A',
        cardEdge: '#D4AF37',
        inr: '#2DD4BF',
        usd: '#7DB3FF',
        time: '#7C3AED',
        q: '#D4AF37',
        qInk: '#0E1A33',
        trap: '#EF4444',
        ok: '#4ADE80',
        mark: '#D4AF37',
        markInk: '#0E1A33',
        board: '#050A16',
        boardInk: '#F5C542',
        cap: '#07101F',
        capInk: '#F8F4E9',
        // Legacy aliases mapped to Midnight Navy & Gold
        yellow: '#D4AF37',
        box: '#16264A',
        faint: '#263B63',
        risk: '#EF4444',
        roof: '#D4AF37',
        sea: '#1B4965',
        steel: '#94A3B8',
        gold: '#F5C542',
        blue: '#7DB3FF',
        red: '#EF4444',
        green: '#4ADE80',
        accent: '#D4AF37',
        muted: '#B9C3D6',
        line: '#2B3E66',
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
































const formatCaptionText = (raw: string): string => {
        let out = raw;
        for (const [rx, rep] of CAP) out = out.replace(rx, rep);
        return out;
};
































// Smooth 1-second crossfade between Midnight Navy & Gold (main) and Blueprint (working scenes)
const blueMixAt = (f: number, ranges: [number, number][]): number => {
        let m = 0;
        for (const [a, b] of ranges) {
                const v = Math.min(tw(f, a - 10, a + 20), 1 - tw(f, b - 10, b + 20));
                if (v > m) m = v;
        }
        return m;
};
































const ThemePage: React.FC<{f: number; blueRanges: [number, number][]; children: React.ReactNode}> = ({f, blueRanges, children}) => {
        const bm = blueMixAt(f, blueRanges);
        return (
                <AbsoluteFill style={{background: P.bg, color: P.ink, fontFamily: FT.sans, overflow: 'hidden'}}>
                        {/* Subtle radial depth on Midnight Navy */}
                        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 35%, rgba(212,175,55,0.08), transparent 68%)', pointerEvents: 'none'}} />
                        {/* Blueprint layer with 64px technical grid — crossfades smoothly over 1 s */}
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
































// Slow camera push-in wrapper (always scale >= 1.0 so text only grows larger, never smaller)
const Camera: React.FC<{
        f: number;
        a: number;
        b: number;
        zoom?: number;
        ox?: string;
        oy?: string;
        children: React.ReactNode;
}> = ({f, a, b, zoom = 1.12, ox = '50%', oy = '48%', children}) => {
        const dur = Math.max(30, b - a);
        const t = interpolate(f, [a, a + dur * 0.45, b - 18, b], [0, 1, 1, 0], {
                extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
        });
        const sc = 1 + (Math.max(1, zoom) - 1) * t;
        return (
                <div style={{position: 'absolute', inset: 0, transform: `scale(${sc.toFixed(4)})`, transformOrigin: `${ox} ${oy}`}}>
                        {children}
                </div>
        );
};
































// Local 56 px Captions bar (Midnight Navy / Blueprint styled, active word in gold)
const Captions: React.FC<{f: number; blueRanges?: [number, number][]}> = ({f, blueRanges = []}) => {
        const lines = (tl as unknown as {lines: {id: string; text: string; start: number; dur: number; hold?: number; words?: [string, number][]}[]}).lines;
        const active = lines.find((ln) => f >= ln.start && f <= ln.start + ln.dur + 8);
        if (!active) return null;
        const fade = Math.min(tw(f, active.start, active.start + 6), 1 - tw(f, active.start + active.dur, active.start + active.dur + 8));
        if (fade <= 0.01) return null;
        const full = formatCaptionText(active.text);
        const words = full.split(/\s+/);
        // Chunk into readable ~10-word windows synced to progress so caption stays 1-2 lines at 56 px
        const prog = interpolate(f, [active.start, active.start + Math.max(1, active.dur)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const wIdx = Math.min(words.length - 1, Math.floor(prog * words.length));
        const chunkSize = 10;
        const cStart = Math.floor(wIdx / chunkSize) * chunkSize;
        const visible = words.slice(cStart, cStart + chunkSize);
        const bm = blueMixAt(f, blueRanges);
        const bg = bm > 0.5 ? BLUE.cap : P.cap;
        return (
                <div style={{
                        position: 'absolute', left: 100, right: 100, bottom: 36, opacity: fade,
                        background: bg, border: `3px solid ${bm > 0.5 ? BLUE.cardEdge : P.cardEdge}`,
                        borderRadius: 20, padding: '14px 32px', textAlign: 'center',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.45)', pointerEvents: 'none',
                }}>
                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 56, lineHeight: 1.2, color: P.capInk}}>
                                {visible.map((w, i) => {
                                        const absI = cStart + i;
                                        const isNow = absI === wIdx;
                                        return (
                                                <span key={absI} style={{color: isNow ? P.boardInk : P.capInk}}>
                                                        {i > 0 ? ' ' : ''}{w}
                                                </span>
                                        );
                                })}
                        </div>
                </div>
        );
};
































// Local Chapter Strip — Gold question/chapter pill (64 px)
const ChapterStrip: React.FC<{f: number; from: number; n: number; title: string}> = ({f, from, n, title}) => {
        const o = envLocal(f, from - 10, from + 112, 20);
        if (o <= 0.01) return null;
        return (
                <div style={{
                        position: 'absolute', left: 120, right: 120, top: 82, opacity: o,
                        display: 'flex', justifyContent: 'center', pointerEvents: 'none', zIndex: 20,
                }}>
                        <div style={{
                                display: 'inline-flex', alignItems: 'center', gap: 24,
                                background: P.q, color: P.qInk, borderRadius: 999,
                                padding: '14px 44px 14px 20px', boxShadow: '0 10px 28px rgba(0,0,0,0.45)',
                        }}>
                                <div style={{
                                        width: 78, height: 78, borderRadius: 39, background: P.qInk, color: P.q,
                                        fontFamily: FT.sans, fontWeight: 700, fontSize: 48,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                                }}>
                                        {n}
                                </div>
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 60, lineHeight: 1.1}}>
                                        {title}
                                </div>
                        </div>
                </div>
        );
};
































// Local Thoughts — Gold question pill in top band (replaces cream-theme Thoughts)
const Thoughts: React.FC<{
        f?: number; a?: number; b?: number; x?: number; y?: number;
        text?: string; lines?: string[];
        left?: string; right?: string; wrong?: 'left' | 'right'; crossAt?: number;
}> = ({f = 0, a = 0, b = 10, x = 140, y = 260, text, lines = [], left, right, wrong, crossAt}) => {
        const p1 = tw(f, a, a + 16);
        const p2 = tw(f, b, b + 16);
        if (p1 <= 0.005 && p2 <= 0.005) return null;
        const crossP = crossAt !== undefined ? tw(f, crossAt, crossAt + 18) : 0;
        if (left || right) {
                return (
                        <div style={{position: 'absolute', left: 120, top: 270, width: 1680, display: 'flex', justifyContent: 'space-between', gap: 36}}>
                                {left ? (
                                        <div style={{flex: 1, position: 'relative', opacity: p1, background: P.card, border: `4px solid ${wrong === 'left' && crossP > 0.3 ? P.trap : P.gold}`, borderRadius: 24, padding: '24px 30px', fontFamily: FT.sans, fontWeight: 700, fontSize: 52, color: P.ink}}>
                                                {left}
                                                {wrong === 'left' && crossP > 0 ? <Cross x={10} y={10} w={740} h={110} p={crossP} /> : null}
                                        </div>
                                ) : null}
                                {right ? (
                                        <div style={{flex: 1, position: 'relative', opacity: p2, background: P.card, border: `4px solid ${wrong === 'right' && crossP > 0.3 ? P.trap : P.ok}`, borderRadius: 24, padding: '24px 30px', fontFamily: FT.sans, fontWeight: 700, fontSize: 52, color: P.ink}}>
                                                {right}
                                                {wrong === 'right' && crossP > 0 ? <Cross x={10} y={10} w={740} h={110} p={crossP} /> : null}
                                        </div>
                                ) : null}
                        </div>
                );
        }
        return (
                <div style={{position: 'absolute', left: x, top: y, opacity: p1, background: P.card, border: `4px solid ${P.gold}`, borderRadius: 24, padding: '22px 30px', fontFamily: FT.sans, fontWeight: 700, fontSize: 52, color: P.ink}}>
                        {text}
                        {lines.map((ln, i) => <div key={i}>{ln}</div>)}
                </div>
        );
};
// Gold Question Pill PauseCard (60 px question + countdown ring)
const PauseCard: React.FC<{f: number; from: number; to: number; q: string; timerFrom: number; timerFrames: number; top?: boolean}> = ({f, from, to, q, timerFrom, timerFrames, top}) => {
        const o = envLocal(f, from, to, 10);
        if (o <= 0.01) return null;
        const prog = interpolate(f, [timerFrom, timerFrom + Math.max(1, timerFrames)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const R = 48, L = 2 * Math.PI * R;
        return (
                <div style={{
                        position: 'absolute', left: 120, right: 120, ...(top ? {top: 78} : {bottom: 185}), minHeight: 170,
                        opacity: o, transform: `translateY(${(1 - tw(f, from, from + 12)) * 28}px)`,
                        background: P.q, color: P.qInk, border: `5px solid ${P.ink}`, borderRadius: 999,
                        boxShadow: '0 12px 32px rgba(0,0,0,0.5)',
                        display: 'flex', alignItems: 'center', padding: '18px 44px 18px 26px', gap: 30, zIndex: 30,
                }}>
                        <svg width={116} height={116} viewBox="0 0 120 120" style={{flexShrink: 0}}>
                                <circle cx={60} cy={60} r={54} fill={P.qInk} />
                                <circle cx={60} cy={60} r={R} fill="none" stroke="rgba(212,175,55,0.28)" strokeWidth={9} />
                                <circle cx={60} cy={60} r={R} fill="none" stroke={P.q} strokeWidth={9} strokeDasharray={L} strokeDashoffset={L * prog} transform="rotate(-90 60 60)" strokeLinecap="round" />
                                <text x={60} y={76} textAnchor="middle" fill={P.q} fontSize={56} fontWeight={700} fontFamily={FT.sans}>?</text>
                        </svg>
                        <div style={{flex: 1}}>
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, letterSpacing: 1, color: P.qInk, opacity: 0.85}}>PAUSE · YOUR ANSWER</div>
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 60, color: P.qInk, lineHeight: 1.15}}>{q}</div>
                        </div>
                </div>
        );
};
































// Top-left Class progress bar (>= 48 px)
const ClassBar: React.FC<{f: number; label: string; starts: number[]; o?: number}> = ({f, label, starts, o = 1}) => {
        if (o <= 0.01) return null;
        const cur = starts.reduce((acc, s, i) => (f >= s ? i + 1 : acc), 0);
        return (
                <div style={{position: 'absolute', left: 56, top: 20, opacity: o, display: 'flex', alignItems: 'center', gap: 18, zIndex: 10}}>
                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, letterSpacing: 1, color: P.gold}}>{label}</span>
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
































// Mind Map — NEVER scaled below 1!
// shown < 5: ONE active branch huge (72 px title, 56 px leaves).
// shown >= 5 (closing full map on Blueprint): all 5 branches at 1:1 scale, every leaf >= 48 px!
const GrowMap: React.FC<{centre: [string, string]; branches: Branch[]; shown: number; lit?: number; p?: number; newFrom?: number}> = ({centre, branches, shown, lit = 0, p = 1}) => {
        if (shown === 0) {
                const blankBox = (num: number) => (
                        <div key={num} style={{
                                flex: 1, background: 'rgba(18,34,68,0.55)', color: P.soft,
                                border: `5px dashed ${P.gold}`, borderRadius: 24, padding: '22px 28px',
                                display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: 170,
                        }}>
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 54, color: P.gold, lineHeight: 1.1}}>Branch {num}</div>
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.soft, marginTop: 10}}>_____ · _____</div>
                        </div>
                );
                return (
                        <div style={{position: 'absolute', left: 80, right: 80, top: 192, bottom: 204, opacity: p, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18}}>
                                <div style={{display: 'flex', justifyContent: 'space-between', gap: 28}}>
                                        {blankBox(1)}
                                        {blankBox(2)}
                                </div>
                                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 28}}>
                                        <div style={{
                                                flex: 1, background: P.board, border: `6px solid ${P.gold}`, borderRadius: 999,
                                                padding: '22px 36px', textAlign: 'center',
                                        }}>
                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 54, color: P.gold, lineHeight: 1.1}}>{centre[0]} {centre[1]}</div>
                                        </div>
                                        {blankBox(3)}
                                </div>
                                <div style={{display: 'flex', justifyContent: 'space-between', gap: 28}}>
                                        {blankBox(4)}
                                        {blankBox(5)}
                                </div>
                        </div>
                );
        }
        if (shown < 5) {
                const idx = Math.max(0, Math.min(branches.length - 1, shown - 1));
                const b = branches[idx];
                return (
                        <div style={{position: 'absolute', left: 80, right: 80, top: 155, bottom: 205, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: p}}>
                                <div style={{
                                        background: P.q, color: P.qInk, borderRadius: 999, padding: '12px 38px',
                                        fontFamily: FT.sans, fontWeight: 700, fontSize: 50, marginBottom: 24,
                                }}>
                                        MAP · BRANCH {idx + 1} OF {branches.length}
                                </div>
                                <div style={{
                                        width: 1540, background: P.card, border: `6px solid ${P.cardEdge}`, borderRadius: 32,
                                        padding: '48px 60px', boxShadow: '0 14px 36px rgba(0,0,0,0.45)', textAlign: 'center',
                                }}>
                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 88, color: P.gold, lineHeight: 1.15, marginBottom: 28}}>
                                                {b.title}
                                        </div>
                                        <div style={{display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center'}}>
                                                {b.leaves.map((twg, i) => (
                                                        <div key={i} style={{
                                                                fontFamily: FT.sans, fontWeight: 700, fontSize: 64, color: P.ink,
                                                                background: 'rgba(255,255,255,0.08)', borderRadius: 18, padding: '16px 36px', width: '100%',
                                                        }}>
                                                                {twg}
                                                        </div>
                                                ))}
                                        </div>
                                </div>
                        </div>
                );
        }
        // Closing full map — 1:1 scale, ZERO downscaling, every single leaf >= 48 px!
        const shortLeaf = (s: string) => s.length > 24 ? s.slice(0, 22) + '..' : s;
        const cards = branches.slice(0, 5);
        return (
                <div style={{position: 'absolute', left: 80, right: 80, top: 192, bottom: 204, opacity: p, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
                        {/* Top row: Branch 1 & Branch 2 */}
                        <div style={{display: 'flex', justifyContent: 'space-between', gap: 28}}>
                                {[cards[0], cards[1]].map((b, i) => {
                                        const active = lit === i + 1;
                                        return (
                                                <div key={i} style={{
                                                        flex: 1, background: active ? P.q : BLUE.card, color: active ? P.qInk : BLUE.ink,
                                                        border: `5px solid ${active ? P.ink : BLUE.cardEdge}`, borderRadius: 24, padding: '18px 26px',
                                                }}>
                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 52, color: active ? P.qInk : P.gold, lineHeight: 1.1}}>{i + 1}. {b.title}</div>
                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, marginTop: 8, lineHeight: 1.15}}>{shortLeaf(b.leaves[0] ?? '')}</div>
                                                </div>
                                        );
                                })}
                        </div>
                        {/* Middle row: Centre Hub + Branch 3 */}
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 28}}>
                                <div style={{
                                        flex: 1, background: P.board, border: `6px solid ${P.gold}`, borderRadius: 999,
                                        padding: '20px 36px', textAlign: 'center',
                                }}>
                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 54, color: P.gold, lineHeight: 1.1}}>{centre[0]} {centre[1]}</div>
                                </div>
                                {(() => {
                                        const b = cards[2];
                                        const active = lit === 3;
                                        return (
                                                <div style={{
                                                        flex: 1, background: active ? P.q : BLUE.card, color: active ? P.qInk : BLUE.ink,
                                                        border: `5px solid ${active ? P.ink : BLUE.cardEdge}`, borderRadius: 24, padding: '18px 26px',
                                                }}>
                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 52, color: active ? P.qInk : P.gold, lineHeight: 1.1}}>3. {b.title}</div>
                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, marginTop: 8, lineHeight: 1.15}}>{shortLeaf(b.leaves[0] ?? '')}</div>
                                                </div>
                                        );
                                })()}
                        </div>
                        {/* Bottom row: Branch 4 & Branch 5 */}
                        <div style={{display: 'flex', justifyContent: 'space-between', gap: 28}}>
                                {[cards[3], cards[4]].map((b, i) => {
                                        const num = i + 4;
                                        const active = lit === num;
                                        return (
                                                <div key={num} style={{
                                                        flex: 1, background: active ? P.q : BLUE.card, color: active ? P.qInk : BLUE.ink,
                                                        border: `5px solid ${active ? P.ink : BLUE.cardEdge}`, borderRadius: 24, padding: '18px 26px',
                                                }}>
                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 52, color: active ? P.qInk : P.gold, lineHeight: 1.1}}>{num}. {b.title}</div>
                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, marginTop: 8, lineHeight: 1.15}}>{shortLeaf(b.leaves[0] ?? '')}</div>
                                                </div>
                                        );
                                })}
                        </div>
                </div>
        );
};
































// Tag2 — Midnight Navy & Gold pill (>= 48 px)
const Tag2: React.FC<{
        bg?: string; border?: string; color?: string; size?: number; glow?: number;
        pad?: string; style?: React.CSSProperties; children: React.ReactNode;
}> = ({bg = P.card, border = P.cardEdge, color, size = 48, glow = 0, pad = '10px 22px', style, children}) => {
        const isGold = bg === P.q || bg === P.gold || bg === '#D4AF37';
        const isOk = bg === P.ok || bg === '#4ADE80';
        const textColor = color ?? (isGold || isOk ? P.qInk : P.ink);
        return (
                <div style={{
                        display: 'inline-block',
                        background: bg,
                        color: textColor,
                        border: `3px solid ${border}`,
                        borderRadius: 16,
                        padding: pad,
                        fontFamily: FT.sans,
                        fontWeight: 800,
                        fontSize: Math.max(48, size),
                        lineHeight: 1.15,
                        boxShadow: glow > 0 ? `0 0 28px rgba(212,175,55,${0.55 * glow}), 0 8px 24px rgba(0,0,0,0.45)` : '0 8px 20px rgba(0,0,0,0.35)',
                        ...style,
                }}>
                        {children}
                </div>
        );
};
// Hand — strictly >= 80 px and <= 4 words; longer text automatically uses FT.sans 56 px
const wordCount = (s: string) => s.trim().split(/\s+/).filter((w) => /[A-Za-z0-9₹$£€%]/.test(w)).length;
const Hand: React.FC<{children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties}> = ({children, size = 92, color = P.gold, style}) => {
        const txt = typeof children === 'string' ? children : '';
        const useHand = txt !== '' && wordCount(txt) <= 4;
        return (
                <div style={{
                        fontFamily: useHand ? FT.hand : FT.sans,
                        fontWeight: 700,
                        fontSize: useHand ? Math.max(92, size) : Math.max(56, size),
                        color,
                        lineHeight: 1.15,
                        ...style,
                }}>
                        {children}
                </div>
        );
};
// Fig — Recurring Human (Officer / Customer) with reactive face (smile, raised brows, gentle nod)
const Fig: React.FC<{
        x?: number; y?: number; s?: number; role?: 'officer' | 'customer';
        mood?: 'calm' | 'smile' | 'think' | 'nod' | 'question'; label?: string;
        color?: string; o?: number; p?: number; q?: number;
}> = ({x = 0, y = 0, s = 1, role = 'customer', mood = 'calm', label, color, o = 1, p = 1, q = 1}) => {
        const alpha = Math.min(o, p, q);
        if (alpha <= 0.005) return null;
        const sc = Math.max(1, s);
        const svgW = Math.round(95 * sc);
        const svgH = Math.round(115 * sc);
        const coatFill = color ?? (role === 'officer' ? '#1E3A5F' : '#26453E');
        const m = mood === 'question' ? 'think' : mood;
        const mouth = m === 'smile'
                ? 'M 40 50 Q 50 60 60 50'
                : m === 'think'
                ? 'M 42 52 Q 50 49 58 53'
                : 'M 42 52 Q 50 56 58 52';
        const browY = m === 'think' ? 32 : 35;
        const nodY = m === 'nod' ? 4 : 0;
        return (
                <div style={{position: 'absolute', left: x, top: y, opacity: alpha, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <svg width={svgW} height={svgH} viewBox="0 0 100 130" style={{overflow: 'visible'}}>
                                <g transform={`translate(0, ${nodY})`}>
                                        <circle cx={50} cy={42} r={24} fill="#E6C29F" stroke={P.ink} strokeWidth={3.5} />
                                        <path d={`M 38 ${browY} Q 43 ${browY - 3} 47 ${browY}`} fill="none" stroke="#1E293B" strokeWidth={3} strokeLinecap="round" />
                                        <path d={`M 53 ${browY} Q 57 ${browY - 3} 62 ${browY}`} fill="none" stroke="#1E293B" strokeWidth={3} strokeLinecap="round" />
                                        <circle cx={42} cy={42} r={3} fill="#1E293B" />
                                        <circle cx={58} cy={42} r={3} fill="#1E293B" />
                                        <path d={mouth} fill="none" stroke="#1E293B" strokeWidth={3.2} strokeLinecap="round" />
                                </g>
                                <path d="M 10 124 C 10 72, 90 72, 90 124 Z" fill={coatFill} stroke={P.ink} strokeWidth={3.5} />
                                {role === 'officer' ? <path d="M 50 78 L 43 106 L 50 120 L 57 106 Z" fill={P.gold} /> : null}
                        </svg>
                        {label ? (
                                <div style={{marginTop: 4, textAlign: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, whiteSpace: 'nowrap', background: 'rgba(14,26,51,0.92)', border: `3px solid ${P.cardEdge}`, borderRadius: 14, padding: '4px 18px'}}>
                                        {label}
                                </div>
                        ) : null}
                </div>
        );
};
// InfoCard — Midnight Navy & Gold / Trap / OK card (>= 56 px body, >= 48 px title)
const InfoCard: React.FC<{title?: string; tone?: 'plain' | 'ink' | 'trap' | 'ok'; w?: number; children: React.ReactNode; size?: number; glow?: number; style?: React.CSSProperties}> = ({title, tone = 'plain', w = 680, children, size = 60, glow = 0, style}) => {
        const bg = tone === 'ink' ? P.board : tone === 'trap' ? '#3B1117' : tone === 'ok' ? '#0E3326' : P.card;
        const edge = tone === 'trap' ? P.trap : tone === 'ok' ? P.ok : P.cardEdge;
        const titleBg = tone === 'trap' ? P.trap : tone === 'ok' ? P.ok : P.q;
        const titleColor = tone === 'trap' ? '#FFFFFF' : P.qInk;
        return (
                <div style={{
                        width: w, background: bg, border: `5px solid ${edge}`, borderRadius: 26,
                        padding: '26px 36px', color: P.ink,
                        boxShadow: `0 12px 28px rgba(0,0,0,0.45), 0 0 0 ${12 * glow}px rgba(212,175,55,${0.75 * glow})`,
                        ...style,
                }}>
                        {title ? (
                                <div style={{marginBottom: 16, display: 'inline-flex', alignItems: 'center', gap: 12}}>
                                        <span style={{
                                                background: titleBg, color: titleColor, borderRadius: 12, padding: '4px 20px',
                                                fontFamily: FT.sans, fontWeight: 700, fontSize: 48, letterSpacing: 1,
                                        }}>
                                                {tone === 'trap' ? `TRAP · ${title}` : tone === 'ok' ? `✓ ${title}` : title}
                                        </span>
                                </div>
                        ) : null}
                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: Math.max(54, size), color: P.ink, lineHeight: 1.24}}>
                                {children}
                        </div>
                </div>
        );
};
































// Counter — Fixed label position ("the market, outside" ABOVE window, clear of officer's face!),
// reactive faces, and rolling Theme-E black LED rate board
const Counter: React.FC<{
        x?: number; y?: number; s?: number; board?: string; boardP?: number; boardGlow?: number;
        windowP?: number; officer?: number; customer?: number;
        officerLabel?: string; customerLabel?: string;
        officerMood?: 'smile' | 'question' | 'nod';
        customerMood?: 'smile' | 'question' | 'nod';
}> = ({x = 100, y = 145, board = '85.65', boardP = 1, boardGlow = 0, windowP = 1, officer = 1, customer = 1, officerLabel = 'officer', customerLabel = 'customer', officerMood = 'smile', customerMood = 'question'}) => {
        const f = useCurrentFrame();
        const rollOffset = (1 - Math.min(1, boardP)) * 20;
        const nodO = Math.sin(f * 0.08) * 2;
        const nodC = Math.sin(f * 0.09 + 1) * 2;
        return (
                <div style={{position: 'absolute', left: x, top: y, width: 1720, height: 655}}>
                        {/* Window on upper-left — "the market, outside" badge cleanly ABOVE, clear of officer */}
                        {windowP > 0.01 ? (
                                <div style={{position: 'absolute', left: 10, top: 0, opacity: windowP}}>
                                        <div style={{
                                                display: 'inline-block', background: P.board, border: `4px solid ${P.gold}`,
                                                borderRadius: 14, padding: '4px 18px', marginBottom: 6,
                                                fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.gold,
                                        }}>
                                                the market, outside
                                        </div>
                                        <svg width={450} height={130} viewBox="0 0 440 190" style={{display: 'block'}}>
                                                <rect x={4} y={4} width={432} height={182} rx={18} fill="#122B4F" stroke={P.gold} strokeWidth={5} />
                                                <circle cx={96} cy={62} r={26} fill={P.gold} opacity={0.9} />
                                                <polyline points="20,164 130,96 220,136 330,68 420,118" fill="none" stroke={P.inr} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
                                                <line x1={220} y1={4} x2={220} y2={186} stroke={P.gold} strokeWidth={3} opacity={0.4} />
                                        </svg>
                                </div>
                        ) : null}
                        {/* Rate Board — Theme E black LED board (#050A16) with rolling yellow FT.mono digits */}
                        {boardP > 0.01 && board !== '' ? (
                                <div style={{
                                        position: 'absolute', left: 530, top: 0, opacity: boardP,
                                        background: P.board, border: `6px solid ${P.gold}`, borderRadius: 28,
                                        padding: '14px 42px', minWidth: 480, textAlign: 'center',
                                        boxShadow: `0 14px 34px rgba(0,0,0,0.55), 0 0 0 ${14 * boardGlow}px rgba(245,197,66,${0.75 * boardGlow})`,
                                }}>
                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.soft, letterSpacing: 2}}>
                                                <span style={{color: P.usd}}>USD</span> / <span style={{color: P.inr}}>INR</span> RATE
                                        </div>
                                        <div style={{
                                                fontFamily: FT.mono, fontWeight: 700, fontSize: 112, color: P.boardInk,
                                                lineHeight: 1.05, transform: `translateY(${rollOffset.toFixed(1)}px)`,
                                        }}>
                                                {board}
                                        </div>
                                </div>
                        ) : null}
                        {/* Officer behind counter — head and FULL shoulders clearly visible above desk like customer */}
                        {officer > 0.01 ? (
                                <div style={{position: 'absolute', left: 240, top: 165 + nodO, opacity: officer}}>
                                        <Fig x={0} y={0} s={3} role="officer" mood={officerMood} />
                                </div>
                        ) : null}
                        {/* Counter desk >= 1,200 px wide (1,280 px) spanning center */}
                        <div style={{
                                position: 'absolute', left: 10, top: 500, width: 1280, height: 74,
                                background: '#1E335A', border: `6px solid ${P.gold}`, borderRadius: 22,
                                boxShadow: '0 14px 32px rgba(0,0,0,0.48)',
                        }} />
                        {/* Officer nameplate cleanly BELOW the counter desk (not on it) */}
                        {officer > 0.01 && officerLabel ? (
                                <div style={{
                                        position: 'absolute', left: 240, top: 584, width: 285, opacity: officer,
                                        display: 'flex', justifyContent: 'center',
                                }}>
                                        <div style={{
                                                fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, whiteSpace: 'nowrap',
                                                background: 'rgba(14,26,51,0.95)', border: `3px solid ${P.cardEdge}`, borderRadius: 14, padding: '4px 20px',
                                        }}>
                                                {officerLabel}
                                        </div>
                                </div>
                        ) : null}
                        {/* Customer on right (Fig scale 3, head & full shoulders matching officer) */}
                        {customer > 0.01 ? (
                                <div style={{position: 'absolute', left: 1345, top: 185 + nodC, opacity: customer}}>
                                        <Fig x={0} y={0} s={3} role="customer" mood={customerMood} label={customerLabel} />
                                </div>
                        ) : null}
                </div>
        );
};
// Receipt — dark card with gold border (>= 48 px)
const Receipt: React.FC<{x?: number; y?: number; p?: number; q?: number; rate?: string; when?: string; stamp?: number; s?: number; lines?: string[]; glow?: number}> = ({x = 0, y = 0, p = 1, q = 1, rate, when, stamp = 0, lines = [], glow = 0}) => {
        const alpha = Math.min(p, q);
        if (alpha <= 0.005) return null;
        return (
                <div style={{position: 'absolute', left: x, top: y, opacity: alpha, background: P.card, border: `4px solid ${P.gold}`, borderRadius: 20, padding: '18px 28px', minWidth: 340, boxShadow: glow > 0 ? `0 0 28px rgba(212,175,55,${0.55 * glow})` : '0 12px 28px rgba(0,0,0,0.45)'}}>
                        {when ? <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.soft}}>{when}</div> : null}
                        {rate ? <div style={{fontFamily: FT.mono, fontWeight: 800, fontSize: 64, color: P.gold, marginTop: 4}}>₹ {rate}</div> : null}
                        {lines.map((ln, i) => <div key={i} style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, marginTop: 4}}>{ln}</div>)}
                        {stamp > 0.1 ? <div style={{marginTop: 8, opacity: stamp, display: 'inline-block', padding: '4px 14px', borderRadius: 10, border: `3px solid ${P.ok}`, fontFamily: FT.sans, fontWeight: 800, fontSize: 48, color: P.ok}}>SETTLED</div> : null}
                </div>
        );
};
// Coat — Scale 1.0, animated coins dropping into Pockets 1/2/3, and ONE active pocket card on the right (ZERO overlap!)
const Coat: React.FC<{x: number; y: number; lit?: number; fill?: number; texts: string[]; glow?: number[]; globe?: number; hideCard?: number}> = ({x, y, lit = 3, fill = 0, texts, glow = [0, 0, 0], globe = 0, hideCard = 0}) => {
        const activePocket = fill > 2.05 ? 2 : fill > 1.05 ? 1 : fill > 0.05 ? 0 : -1;
        const pocketTitles = ['POCKET 1 · FCY KEPT', 'POCKET 2 · ₹ PAPER, FCY PAY', 'POCKET 3 · DRAWN ABROAD, ₹ PAY'];
        const coinDrop = (idx: number) => {
                const local = Math.max(0, Math.min(1, fill - idx));
                return local;
        };
        return (
                <div style={{position: 'absolute', left: x, top: y, width: 1560, height: 620}}>
                        {/* Large Coat SVG on left (1:1 scale) */}
                        <svg width={560} height={600} viewBox="0 0 560 600" style={{position: 'absolute', left: 0, top: 0}}>
                                {/* Coat body */}
                                <path d="M 180 30 L 105 95 L 40 205 L 115 245 L 145 185 L 145 565 L 415 565 L 415 185 L 445 245 L 520 205 L 455 95 L 380 30 L 280 125 Z"
                                        fill="#1B325E" stroke={P.gold} strokeWidth={7} strokeLinejoin="round" />
                                {/* Pocket 1, 2, 3 rectangles + animated dropping coins */}
                                {[
                                        {idx: 0, px: 165, py: 250, label: '1'},
                                        {idx: 1, px: 305, py: 250, label: '2'},
                                        {idx: 2, px: 235, py: 405, label: '3'},
                                ].map((pk) => {
                                        const isLit = lit >= pk.idx + 0.5;
                                        const isAct = activePocket === pk.idx || (glow[pk.idx] ?? 0) > 0.2;
                                        const cd = coinDrop(pk.idx);
                                        return (
                                                <g key={pk.idx}>
                                                        {/* Dropping gold coin into pocket */}
                                                        {cd > 0.02 && cd < 0.98 ? (
                                                                <g transform={`translate(${pk.px + 45}, ${pk.py - 85 + cd * 110})`}>
                                                                        <circle cx={0} cy={0} r={24} fill={P.gold} stroke={P.ink} strokeWidth={4} />
                                                                        <text x={0} y={14} textAnchor="middle" fill={P.qInk} fontSize={48} fontWeight={700} fontFamily={FT.sans}>
                                                                                {pk.idx === 0 ? '$' : '₹'}
                                                                        </text>
                                                                </g>
                                                        ) : null}
                                                        <rect x={pk.px} y={pk.py} width={96} height={104} rx={16}
                                                                fill={isAct ? P.q : isLit ? '#223B6E' : '#122244'}
                                                                stroke={isAct ? P.ink : P.gold} strokeWidth={isAct ? 7 : 5} />
                                                        <text x={pk.px + 48} y={pk.py + 70} textAnchor="middle"
                                                                fill={isAct ? P.qInk : P.gold} fontSize={56} fontWeight={700} fontFamily={FT.sans}>
                                                                {pk.label}
                                                        </text>
                                                </g>
                                        );
                                })}
                                {/* Globe badge near Pocket 3 when foreign-drawn */}
                                {globe > 0.1 ? (
                                        <g opacity={globe} transform="translate(430, 445)">
                                                <circle cx={0} cy={0} r={34} fill="#0F3D6E" stroke={P.usd} strokeWidth={5} />
                                                <ellipse cx={0} cy={0} rx={16} ry={34} fill="none" stroke={P.usd} strokeWidth={3} />
                                                <line x1={-34} y1={0} x2={34} y2={0} stroke={P.usd} strokeWidth={3} />
                                        </g>
                                ) : null}
                        </svg>
































                        {/* ONE active pocket spotlight card on the right — fades out cleanly when DraftCard enters */}
                        {activePocket >= 0 && hideCard < 0.99 ? (
                                <div style={{position: 'absolute', left: 610, top: 150, width: 920, opacity: Math.max(0, 1 - hideCard)}}>
                                        <InfoCard title={pocketTitles[activePocket]} w={920} size={62} glow={glow[activePocket] ?? 0}>
                                                {texts[activePocket]}
                                        </InfoCard>
                                </div>
                        ) : null}
                </div>
        );
};
































// WorldStrip — 24-hour market centres (all text >= 48 px)
const WorldStrip: React.FC<{x?: number; y?: number; p?: number; q?: number; o?: number; sun?: number; lit?: number; glow?: number}> = ({x = 120, y = 260, p = 1, q = 1, o = 1, sun = 0, lit = -1, glow = 0}) => {
        const alpha = Math.min(p, q, o);
        if (alpha <= 0.005) return null;
        const hubs = ['TOKYO', 'SINGAPORE', 'MUMBAI', 'LONDON', 'NEW YORK'];
        return (
                <div style={{position: 'absolute', left: x, top: y, width: 1680, opacity: alpha}}>
                        <div style={{display: 'flex', justifyContent: 'space-between', gap: 16}}>
                                {hubs.map((h, i) => {
                                        const active = lit === i || Math.abs(sun * 4 - i) < 0.8;
                                        return (
                                                <div key={h} style={{flex: 1, textAlign: 'center', background: active ? P.gold : P.card, color: active ? P.qInk : P.ink, border: `4px solid ${active ? P.ink : P.usd}`, borderRadius: 20, padding: '18px 12px', fontFamily: FT.sans, fontWeight: 800, fontSize: 48, boxShadow: active && glow > 0 ? `0 0 28px rgba(212,175,55,${0.65 * glow})` : '0 10px 24px rgba(0,0,0,0.4)'}}>
                                                        {h}
                                                </div>
                                        );
                                })}
                        </div>
                </div>
        );
};
// SeeSaw — Big dynamic tilting beam (buyers vs sellers) with >= 52 px labels
const SeeSaw: React.FC<{
        x: number; y: number; tilt?: number; s?: number;
        leftLabel?: string; rightLabel?: string;
        leftItems?: string[]; rightItems?: string[];
        lp?: number; rp?: number; li?: number; ri?: number;
        itemsO?: number; p?: number; q?: number;
}> = ({x, y, tilt = 0, leftLabel = 'BUY $', rightLabel = 'SELL $', leftItems = [], rightItems = [], lp = 1, rp = 1, li = 3, ri = 3, itemsO = 1, p = 1, q = 1}) => {
        const alpha = Math.min(p, q);
        if (alpha <= 0.005) return null;
        const deg = Math.max(-12, Math.min(12, tilt * 12));
        return (
                <div style={{position: 'absolute', left: x, top: y, width: 1140, opacity: alpha}}>
                        <svg width={1140} height={235} viewBox="0 0 1140 235" style={{overflow: 'visible'}}>
                                <polygon points="570,148 500,232 640,232" fill={P.gold} stroke={P.ink} strokeWidth={5} />
                                <g transform={`rotate(${deg} 570 148)`}>
                                        <rect x={50} y={132} width={1040} height={26} rx={13} fill={P.card} stroke={P.gold} strokeWidth={5} />
                                        <g opacity={lp}>
                                                <rect x={65} y={32} width={370} height={86} rx={20} fill={P.card} stroke={P.usd} strokeWidth={5} />
                                                <text x={250} y={92} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 56, fill: P.usd}}>{leftLabel}</text>
                                        </g>
                                        <g opacity={rp}>
                                                <rect x={705} y={32} width={370} height={86} rx={20} fill={P.card} stroke={P.inr} strokeWidth={5} />
                                                <text x={890} y={92} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 56, fill: P.inr}}>{rightLabel}</text>
                                        </g>
                                </g>
                        </svg>
                        {itemsO > 0.02 && (leftItems.length > 0 || rightItems.length > 0) ? (
                                <div style={{display: 'flex', justifyContent: 'space-between', gap: 28, marginTop: 12, opacity: itemsO}}>
                                        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 10}}>
                                                {leftItems.map((it, idx) => (
                                                        <div key={idx} style={{opacity: Math.max(0, Math.min(1, li - idx)), background: P.card, border: `4px solid ${P.usd}`, borderRadius: 16, padding: '10px 22px', fontFamily: FT.sans, fontWeight: 700, fontSize: 50, color: P.ink}}>
                                                                {it}
                                                        </div>
                                                ))}
                                        </div>
                                        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 10}}>
                                                {rightItems.map((it, idx) => (
                                                        <div key={idx} style={{opacity: Math.max(0, Math.min(1, ri - idx)), background: P.card, border: `4px solid ${P.inr}`, borderRadius: 16, padding: '10px 22px', fontFamily: FT.sans, fontWeight: 700, fontSize: 50, color: P.ink}}>
                                                                {it}
                                                        </div>
                                                ))}
                                        </div>
                                </div>
                        ) : null}
                </div>
        );
};
// Ledger — Balance of Payments dark book (>= 52 px)
const Ledger: React.FC<{
        x: number; y: number; p?: number; q?: number;
        c1?: number; c2?: number;
        leftTitle?: string; rightTitle?: string;
        leftItems?: string[]; rightItems?: string[];
}> = ({x, y, p = 1, q = 1, c1 = 1, c2 = 1, leftTitle = 'INFLOWS (exports)', rightTitle = 'OUTFLOWS (imports)', leftItems = ['goods & services', 'remittances'], rightItems = ['oil & imports', 'overseas fees']}) => {
        const alpha = Math.min(p, q);
        if (alpha <= 0.005) return null;
        return (
                <div style={{position: 'absolute', left: x, top: y, width: 1100, background: P.card, border: `4px solid ${P.gold}`, borderRadius: 24, padding: '24px 30px', opacity: alpha, boxShadow: '0 14px 36px rgba(0,0,0,0.45)'}}>
                        <div style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 52, color: P.gold, marginBottom: 16, textAlign: 'center'}}>BALANCE OF PAYMENTS (COUNTRY LEDGER)</div>
                        <div style={{display: 'flex', gap: 28}}>
                                <div style={{flex: 1, opacity: c1, borderRight: `3px solid ${P.grid}`, paddingRight: 20}}>
                                        <div style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 48, color: P.ok, marginBottom: 10}}>{leftTitle}</div>
                                        {leftItems.map((it, i) => <div key={i} style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, marginTop: 6}}>+ {it}</div>)}
                                </div>
                                <div style={{flex: 1, opacity: c2}}>
                                        <div style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 48, color: P.trap, marginBottom: 10}}>{rightTitle}</div>
                                        {rightItems.map((it, i) => <div key={i} style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, marginTop: 6}}>- {it}</div>)}
                                </div>
                        </div>
                </div>
        );
};
// ClockBand — India market hours (9 a.m. to 5 p.m.) at >= 52 px
const ClockBand: React.FC<{x?: number; y?: number; p?: number; q?: number; slice?: number; label?: string}> = ({x = 0, y = 0, p = 1, q = 1, slice = 1, label = '15-minute window · FBIL'}) => {
        const alpha = Math.min(p, q);
        if (alpha <= 0.005) return null;
        return (
                <div style={{position: x || y ? 'absolute' : 'relative', left: x || undefined, top: y || undefined, width: 940, background: P.card, border: `4px solid ${P.gold}`, borderRadius: 24, padding: '20px 28px', opacity: alpha}}>
                        <div style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 48, color: P.gold, marginBottom: 12}}>{label}</div>
                        <div style={{position: 'relative', height: 48, background: P.board, borderRadius: 14, border: `3px solid ${P.usd}`, overflow: 'hidden'}}>
                                <div style={{position: 'absolute', left: '34%', width: `${Math.round(28 * Math.max(0.2, slice))}%`, top: 0, bottom: 0, background: P.gold, opacity: 0.85}} />
                        </div>
                        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10, fontFamily: FT.mono, fontWeight: 700, fontSize: 48, color: P.ink}}>
                                <span>11:30</span>
                                <span style={{color: P.gold}}>15m slice</span>
                                <span>12:30</span>
                        </div>
                </div>
        );
};
// PriceTag — Theme E rate board pill (>= 64 px)
const PriceTag: React.FC<{x?: number; y?: number; rate?: string; text?: string; sub?: string; p?: number; q?: number; glow?: number}> = ({x = 0, y = 0, rate, text, sub, p = 1, q = 1, glow = 0}) => {
        const alpha = Math.min(p, q);
        if (alpha <= 0.005) return null;
        const main = text ?? rate ?? '₹ per 1 USD';
        return (
                <div style={{position: x || y ? 'absolute' : 'relative', left: x || undefined, top: y || undefined, opacity: alpha, background: P.card, border: `4px solid ${P.gold}`, borderRadius: 24, padding: '24px 36px', boxShadow: glow > 0 ? `0 0 32px rgba(212,175,55,${0.6 * glow})` : '0 12px 30px rgba(0,0,0,0.4)'}}>
                        <div style={{fontFamily: FT.mono, fontWeight: 800, fontSize: 64, color: P.gold}}>{main}</div>
                        {sub ? <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, marginTop: 8}}>{sub}</div> : null}
                </div>
        );
};
type NoteBeat = {
        at: [string, number];
        word?: [string, number];
        text: string;
        x: number;
        y: number;
        center?: boolean;
        size?: number;
        tone?: 'ink' | 'trap' | 'ok';
        dur?: number;
        stack?: string | number;
        until?: [string, number];
        color?: string;
};
































const sans = (size: number, color: string, weight = 700): React.CSSProperties => ({fontFamily: FT.sans, fontWeight: weight, fontSize: size, color, lineHeight: 1.15});
const NOTE_BEATS: NoteBeat[] = [];
const B = (id: string, k: number, text: string, x: number, y: number, o: Partial<NoteBeat> = {}) => { NOTE_BEATS.push({at: [id, k], text, x, y, ...o}); };
const W = (id: string, word: string, nth: number, text: string, x: number, y: number, o: Partial<NoteBeat> = {}) => { NOTE_BEATS.push({at: [id, 0], word: [word, nth], text, x, y, ...o}); };
















































































const CleanNotes: React.FC<{f: number}> = ({f}) => {
        const list = NOTE_BEATS.map((b) => ({...b, t0: b.word ? at(b.at[0], b.word[0], 0.5, b.word[1]) : sk(b.at[0], b.at[1])})).sort((a, b) => a.t0 - b.t0);
        const fadeOut = 10;
        return (
                <>
                        {list.map((b, i) => {
                                const next = list.slice(i + 1).find((n) => !b.stack || n.stack !== b.stack);
                                const ln = by[b.at[0]];
                                const lineEnd = ln.hold > 0 ? ln.start + ln.dur - 8 : ln.start + ln.dur + 12;
                                const nextClear = next ? next.t0 - 8 : 1e9;
                                const untilClear = b.until ? sk(b.until[0], b.until[1]) - 8 : 1e9;
                                const vanishBy = Math.min(untilClear, nextClear, lineEnd, b.t0 + 360);
                                const fadeStart = vanishBy - fadeOut;
                                if (fadeStart <= b.t0 - 2 || f < b.t0 - 6 || f >= vanishBy) return null;
                                const ks = SENT[b.at[0]];
                                const sEnd = b.word ? Math.min(ln.start + ln.dur, b.t0 + 75) : b.at[1] + 1 < ks.length ? ks[b.at[1] + 1] : ln.start + ln.dur;
                                const maxWrite = Math.max(8, fadeStart - b.t0 - 2);
                                const spoken = Math.min(maxWrite, Math.max(12, Math.min(70, 0.8 * (sEnd - b.t0), b.text.length * 2.2)));
                                const p = tw(f, b.t0 - 4, b.t0 + spoken, (x) => x);
                                const o = Math.min(tw(f, b.t0 - 6, b.t0 + 6), 1 - tw(f, fadeStart, vanishBy));
                                if (o <= 0) return null;
                                const isHand = wordCount(b.text) <= 4;
                                return (
                                        <div key={i} style={{position: 'absolute', left: b.x, top: b.y, opacity: o, transform: `${b.center ? 'translateX(-50%) ' : ''}${isHand ? 'rotate(-1deg)' : ''}`, fontFamily: isHand ? FT.hand : FT.sans, fontWeight: 700, fontSize: isHand ? Math.max(84, (b.size ?? 64) * 1.35) : Math.max(52, b.size ?? 52), color: b.color === P.soft ? P.ink : (b.color ?? P.gold), whiteSpace: 'nowrap', maxWidth: 1760, overflow: 'hidden', textOverflow: 'ellipsis'}}>
                                                <div style={{clipPath: `inset(-20px ${(1 - p) * 100}% -20px -10px)`, padding: '0 10px'}}>{b.text}</div>
                                        </div>
                                );
                        })}
                </>
        );
};
































































// Lesson map (A00c_map_nodes.md): 5 branches in teaching order, <= 3 leaves of <= 4 words each.
const MAP: {centre: [string, string]; branches: Branch[]} = {
        centre: ['The market', 'behind the counter'],
        branches: [
                {title: 'What forex is', leaves: ['money + 3 pockets', 'FEMA s. 2(m), 2(n)']},
                {title: 'Price & market', leaves: ['₹ per 1 USD', 'OTC · 6 players', 'interbank + margin']},
                {title: 'Deal dates', leaves: ['cash · tom · spot', 'spot = 2nd day', 'early ← · sudden →']},
                {title: 'Why rates move', leaves: ['one see-saw', 'econ · pipes · mood', 'PPP · fwd discount']},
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
B('N018', 1, 'FEMA: 1 June 2000', 960, T, {center: true, size: 50});
B('N018', 3, 'Regulation → Management', 960, T, c);
B('N021', 1, 'foreign currency = the money itself', 960, T, {center: true, size: 52});
B('N024', 3, 'rare · know the shape', 960, T, {center: true, size: 50});
B('N027', 2, 'drawn abroad → forex', 960, T, {center: true, size: 52});
B('N028', 1, 'money + 3 pockets', 960, T, c);
B('N039', 1, 'drawn in India → not forex', 960, T, {center: true, size: 50});
B('N033a', 0, 'direct: ₹ per 1 FCY', 960, T, {center: true, size: 52});
B('N102', 0, 'higher ₹/$ = weaker ₹', 960, T, c);
B('N035', 3, 'same rate, opposite feelings', 960, T, c);
B('N045', 1, 'OTC = no exchange in between', 960, T, c);
B('N047', 2, 'round the clock, weekdays', 960, T, c);
B('N048', 0, 'India: Mon–Fri 9–5 IST', 960, T, {center: true, size: 50});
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
B('N136', 5, 'no official rate today', 960, T, {center: true, size: 50});
B('N141', 1, '91 cut · 92 dual · 93', 960, T, {center: true, size: 48});
B('N143a', 2, 'FBIL since 10 Jul 2018', 960, T, {center: true, size: 48});
B('N143c', 0, 'benchmark, not imposed', 960, T, c);
B('N150', 0, 'neither! market + margin', 960, T, c);
B('N167', 1, 'sums: next forex-sums classes', 960, T, c);
B('N168', 0, 'redraw from memory · 2 min', 960, T, c);
B('N170', 0, "that's our class", 960, T, c);
// ---- Round-2 pacing notes (all hold===0, <= 40 chars, synced to spoken words) ----
W('N004', 'end', 1, 'goal: rate + value date', 960, T, {center: true, size: 50});
W('N005', 'rules', 1, 'as at 31 Dec 2026', 960, T, {center: true, size: 50});
W('N006', 'but', 1, 'recall beats passive listening', 960, T, {center: true, size: 50});
W('N009', 'today', 1, 'what sits behind the counter', 960, T, {center: true, size: 50});
W('N014', 'road', 1, '4 steps to the answer', 960, T, {center: true, size: 50});
W('N014', 'what', 1, 'what · where · when · why', 960, T, {center: true, size: 50});
W('N016', 'foreign', 1, 'rupees — yet foreign?', 960, T, {center: true, size: 50});
W('N017', 'foreign', 1, 'two distinct legal terms', 960, T, {center: true, size: 50});
W('N018', 'replaced', 1, 'FEMA replaced FERA 1973', 960, T, {center: true, size: 50});
W('N019', 'any', 1, 'any currency except INR', 960, T, {center: true, size: 50});
W('N020', 'covers', 1, 'notes + cheques + drafts + cards', 960, T, {center: true, size: 50});
W('N021', 'dollar', 1, 'note & cheque = both FCY', 960, T, {center: true, size: 50});
W('N022', 'it', 1, 'FCY + 3 extra pockets', 960, T, {center: true, size: 50});
W('N022', 'quote', 1, 'money = coat · 3 pockets', 960, T, {center: true, size: 50});
W('N023', 'pocket', 1, 'pocket 1: FCY kept', 960, T, {center: true, size: 50});
W('N023', 'deposits', 1, 'deposits · credits · balances', 960, T, {center: true, size: 50});
W('N024', 'travellers', 1, 'pocket 2: ₹ in, FCY', 960, T, {center: true, size: 50});
W('N024', 'draft', 1, 'same for draft · LC · bill', 960, T, {center: true, size: 50});
W('N027', 'outside', 1, 'drawn outside India = forex', 960, T, {center: true, size: 50});
W('N027', 'law', 1, 'origin decides pocket 3', 960, T, {center: true, size: 50});
W('N029', 'one', 1, '1: FCY balances', 960, T, {center: true, size: 50});
W('N029', 'two', 1, '2: ₹ paper, FCY pay', 960, T, {center: true, size: 50});
W('N029', 'three', 1, '3: drawn abroad, ₹ pay', 960, T, {center: true, size: 50});
W('N039', 'rupees', 1, 'fits none of 3 pockets', 960, T, {center: true, size: 50});
W('N039', 'compare', 1, 'drawn in India vs abroad', 960, T, {center: true, size: 50});
W('N041', 'narrower', 1, 'currency notes = notes & coins', 960, T, {center: true, size: 50});
W('N033a', 'other', 1, 'indirect: $ per 1 rupee', 960, T, {center: true, size: 50});
W('N045', 'banks', 1, 'banks & dealers trade directly', 960, T, {center: true, size: 50});
W('N045', 'exchange', 1, 'no central exchange building', 960, T, {center: true, size: 50});
W('N049', 'exam', 1, 'exam tip: 2 short lists', 960, T, {center: true, size: 50});
W('N049', 'who', 1, 'list 1: who trades (6)', 960, T, {center: true, size: 50});
W('N049', 'central', 1, 'RBI · banks · cos · funds · brokers', 960, T, {center: true, size: 50});
W('N052', 'come', 1, 'why they trade (5)', 960, T, {center: true, size: 50});
W('N052', 'trade', 1, 'trade · invest · hedge · bet · arb', 960, T, {center: true, size: 50});
W('N053', 'hedging', 1, 'hedging = shield from moves', 960, T, {center: true, size: 50});
W('N056', 'buying', 1, 'buy cheap, sell dear', 960, T, {center: true, size: 50});
W('N057', 'kinds', 1, 'named by how many steps', 960, T, {center: true, size: 50});
W('N057', 'two', 2, 'simple = 2 · compound = 3+', 960, T, {center: true, size: 50});
W('N058', 'it', 1, '2 tiers: wholesale & customer', 960, T, {center: true, size: 50});
W('N058', 'each', 1, 'bank ↔ bank = interbank', 960, T, {center: true, size: 50});
W('N066', 'branch', 1, 'Friday afternoon at the branch', 960, T, {center: true, size: 50});
W('N066', 'spot', 2, 'spot rule coming right up', 960, T, {center: true, size: 50});
W('N068', 'cash', 1, 'cash · tom · spot · fwd', 960, T, {center: true, size: 50});
W('N068', 'names', 1, 'each names settlement day', 960, T, {center: true, size: 50});
W('N069', 'actually', 1, 'not deal day — settlement day', 960, T, {center: true, size: 50});
W('N070', 'body', 1, 'FEDAI frames forex rules', 960, T, {center: true, size: 50});
W('N076', 'many', 1, 'common trap: spot ≠ today', 960, T, {center: true, size: 50});
W('N076', 'monday', 1, 'Mon spot settles Wednesday', 960, T, {center: true, size: 50});
W('N078', 'dealer', 1, 'unqualified quote = spot', 960, T, {center: true, size: 50});
W('N075', 'forward', 2, 'forward = price fixed for later', 960, T, {center: true, size: 50});
W('N075', 'counted', 1, 'counted from spot, not today', 960, T, {center: true, size: 50});
W('N075', 'monday', 1, 'Mon deal → spot Wed', 960, T, {center: true, size: 50});
W('N075', 'month', 1, '1m fwd = after Wed', 960, T, {center: true, size: 50});
W('N079a', 'india', 1, 'Sat = not working day', 960, T, {center: true, size: 50});
W('N079a', 'count', 1, 'skip Saturday in the count', 960, T, {center: true, size: 50});
W('N081', 'value', 1, 'value today = cash deal', 960, T, {center: true, size: 50});
W('N082', 'monday', 1, 'Mon + Wed off → spot Thu', 960, T, {center: true, size: 50});
W('N092', 'friday', 1, 'Fri=1 · Sat/Sun off · Mon=2', 960, T, {center: true, size: 50});
W('N085', 'when', 1, 'forward delivery on a holiday', 960, T, {center: true, size: 50});
W('N085', 'forwards', 1, 'forwards: later class', 960, T, {center: true, size: 50});
W('N085', 'working', 2, 'known 3+ days → back', 960, T, {center: true, size: 50});
W('N086', 'delivery', 1, 'sudden holiday → next day', 960, T, {center: true, size: 50});
W('N086', 'sudden', 2, 'sudden → go forward', 960, T, {center: true, size: 50});
W('N088', 'suddenly', 1, 'sudden → next working day', 960, T, {center: true, size: 50});
W('N097', 'side', 1, 'left: buyers of dollars', 960, T, {center: true, size: 50});
W('N097', 'importers', 1, 'importers · students · outflows', 960, T, {center: true, size: 50});
W('N098', 'side', 1, 'right: sellers of dollars', 960, T, {center: true, size: 50});
W('N098', 'exporters', 1, 'exporters · remittances · inflows', 960, T, {center: true, size: 50});
W('N099', 'more', 1, 'more $ demand → $ dearer', 960, T, {center: true, size: 50});
W('N100', 'engine', 1, 'one see-saw drives the rate', 960, T, {center: true, size: 50});
W('N100', 'limit', 1, 'shows direction, not size', 960, T, {center: true, size: 50});
W('N105', 'fundamental', 1, '3 groups: fund · tech · spec', 960, T, {center: true, size: 50});
W('N105', 'economy', 1, 'economy · plumbing · mood', 960, T, {center: true, size: 50});
W('N104', 'checkbook', 1, 'BoP current account ≠ branch CA', 960, T, {center: true, size: 50});
W('N106', 'deficit', 1, 'CAD: India spends > earns', 960, T, {center: true, size: 50});
W('N106', 'dollars', 1, 'more $ wanted → ₹ weakens', 960, T, {center: true, size: 50});
W('N107', 'strengthens', 1, 'rates ↑ → inflows → ₹ ↑', 960, T, {center: true, size: 50});
W('N107', 'opposites', 1, 'opposites weaken the rupee', 960, T, {center: true, size: 50});
W('N108', 'plumbing', 1, 'technical = market plumbing', 960, T, {center: true, size: 50});
W('N108', 'pipes', 1, 'controls & limits = the pipes', 960, T, {center: true, size: 50});
W('N108', 'earns', 1, 'not trade — the flow rules', 960, T, {center: true, size: 50});
W('N108', 'quiet', 1, 'thin book → big move', 960, T, {center: true, size: 50});
W('N109', 'mood', 1, 'speculative = market mood', 960, T, {center: true, size: 50});
W('N109', 'expect', 1, 'expect $ up → buy now', 960, T, {center: true, size: 50});
W('N109', 'buying', 1, 'self-fulfilling demand', 960, T, {center: true, size: 50});
W('N118', 'buys', 1, 'higher inflation → ₹ buys less', 960, T, {center: true, size: 50});
W('N122', 'not', 1, 'outflow limit = plumbing', 960, T, {center: true, size: 50});
W('N112a', 'last', 1, 'rates also set forward price', 960, T, {center: true, size: 50});
W('N112a', 'short', 1, 'extra interest taken back later', 960, T, {center: true, size: 50});
W('N112a', '7', 1, '₹ 7% vs $ 4%', 960, T, {center: true, size: 50});
W('N112b', 'dealer', 1, '3-step arbitrage check', 960, T, {center: true, size: 50});
W('N112b', 'two', 1, 'earn 7% instead of 4%', 960, T, {center: true, size: 50});
W('N112c', 'free', 1, 'no risk-free +3% survives', 960, T, {center: true, size: 50});
W('N112c', '3', 1, 'forward ≈ 3% above 85', 960, T, {center: true, size: 50});
W('N112c', 'half', 1, '≈ 87.5 wipes out the gap', 960, T, {center: true, size: 50});
W('N112d', 'so', 1, '87.5 > 85: premium? No!', 960, T, {center: true, size: 50});
W('N112d', 'discount', 1, 'higher-rate ₹ → forward discount', 960, T, {center: true, size: 50});
W('N112d', 'fetches', 1, '$ at forward premium', 960, T, {center: true, size: 50});
W('N112d', 'that', 1, 'rule: Interest Rate Parity', 960, T, {center: true, size: 50});
W('N112f', 'stronger', 1, 'today: inflows lift rupee', 960, T, {center: true, size: 50});
W('N112f', 'discount', 1, 'forward: discount cancels gap', 960, T, {center: true, size: 50});
W('N124', 'three', 1, '3 exchange-rate regimes', 680, T + 20, {center: true, size: 48});
W('N127', 'market', 1, 'market sets · RBI smooths', 960, T, {center: true, size: 50});
W('N127', 'india', 1, 'India = managed float', 960, T, {center: true, size: 50});
W('N128', 'cut', 1, 'official cut = devaluation', 960, T, {center: true, size: 50});
W('N130', 'it', 1, '2 stretches: pre-91 & 91–94', 960, T, {center: true, size: 50});
W('N130', 'controlled', 2, 'stretch 1: controlled years', 960, T, {center: true, size: 50});
W('N130', 'bretton', 1, 'Bretton Woods par value', 960, T, {center: true, size: 50});
W('N131', 'broke', 1, '1971: linked to pound sterling', 960, T, {center: true, size: 50});
W('N132', 'september', 1, 'Sept 1975: basket peg', 960, T, {center: true, size: 50});
W('N132', 'ends', 1, 'end of controlled years', 960, T, {center: true, size: 50});
W('N133', 'step', 1, 'step 1 (Jul 1991): devalued', 960, T, {center: true, size: 50});
W('N133', 'short', 1, '2 rounds · ≈ 18% cut', 960, T, {center: true, size: 50});
W('N135', 'depreciation', 1, 'market fall = depreciation', 960, T, {center: true, size: 50});
W('N136', 'dual', 1, 'Mar 1992: LERMS dual rate', 960, T, {center: true, size: 50});
W('N136', '40', 1, '40% official · 60% market', 960, T, {center: true, size: 50});
W('N136', '60', 1, '60% at market rate', 960, T, {center: true, size: 50});
W('N137', 'from', 1, 'Mar 1993: unified market rate', 960, T, {center: true, size: 50});
W('N137b', 'step', 1, 'Aug 1994: Article VIII', 960, T, {center: true, size: 50});
W('N137b', 'promise', 1, 'current account convertible', 960, T, {center: true, size: 50});
W('N137c', 'approval', 1, 'a few capped / need approval', 960, T, {center: true, size: 50});
W('N137c', 'capital', 1, 'capital account still has limits', 960, T, {center: true, size: 50});
W('N141', '92', 1, 'not 1992 (dual) · 1993 unified', 960, T, {center: true, size: 50});
W('N143a', 'reference', 1, 'daily published reference rate', 960, T, {center: true, size: 50});
W('N143b', '15', 1, 'random 15-min noon window', 960, T, {center: true, size: 50});
W('N143b', 'half', 3, 'published ≈ 1.30 p.m. IST', 960, T, {center: true, size: 50});
W('N143c', 'force', 1, 'not imposed on your deal', 960, T, {center: true, size: 50});
W('N150', 'moves', 1, 'rate moves with the market', 960, T, {center: true, size: 50});
W('N150', 'board', 1, 'board = interbank + margin', 960, T, {center: true, size: 50});
W('N152', 'board', 1, 'board = interbank + margin', 960, T, {center: true, size: 50});
W('N159', 'different', 1, 'two separate questions', 960, T, {center: true, size: 50});
W('N165', 'fix', 1, 'RBI steadies · never fixes', 960, T, {center: true, size: 50});
W('N165', 'publishes', 1, 'FBIL publishes reference rate', 960, T, {center: true, size: 50});
W('N166', 'value', 1, 'any deal value date ✓', 960, T, {center: true, size: 50});
W('N166', 'factors', 1, 'factors & direction ✓', 960, T, {center: true, size: 50});
W('N168', 'five', 1, '5 branches · from memory', 960, T, {center: true, size: 50});
// N169 uses a single clean header pill + question card above the counter (no overlapping top-band duplicate)
W('N005', 'settlement', 1, 'settlement days: June 2023', 960, T, {center: true, size: 50});
W('N018', 'regulation', 1, 'FERA: Regulation Act', 960, T, {center: true, size: 50});
W('N024', 'bill', 1, 'draft · bill · promissory note', 960, T, {center: true, size: 50});
W('N035', 'weaker', 1, 'weaker ₹ = higher ₹/$', 960, T, {center: true, size: 50});
W('N056', 'selling', 1, 'buy cheap · sell dear', 960, T, {center: true, size: 50});
W('N064', 'when', 1, 'when does money actually move?', 960, T, {center: true, size: 50});
W('N070', 'foreign', 1, "FEDAI: dealers' body", 960, T, {center: true, size: 50});
W('N085', 'rule', 1, 'holiday rule belongs with dates', 960, T, {center: true, size: 50});
W('N094', 'four', 1, '4th question: why rates move', 960, T, {center: true, size: 50});
W('N106', 'more', 2, 'more $ demand → ₹ weakens', 960, T, {center: true, size: 50});
W('N112a', 'extra', 1, 'extra interest is cancelled out', 960, T, {center: true, size: 50});
W('N124', 'answer', 1, 'first: the three rate regimes', 680, T + 20, {center: true, size: 48});
W('N130', '1991', 1, 'controlled years: up to 1991', 960, T, {center: true, size: 50});
W('N130', 'fixed', 1, 'fixed official rate · Bretton Woods', 960, T, {center: true, size: 50});
W('N132', 'basket', 1, 'pegged to currency basket', 960, T, {center: true, size: 50});
W('N133', 'step', 2, 'step 1: 1991 devaluation', 960, T, {center: true, size: 50});
W('N137c', 'trade', 1, 'trade, services & travel', 960, T, {center: true, size: 50});
W('N137c', 'list', 1, 'full list in FEMA class', 960, T, {center: true, size: 50});
W('N143a', 'since', 1, 'since Jul 2018: FBIL', 960, T, {center: true, size: 50});
W('N165', 'convertible', 1, '1994: current a/c convertible', 960, T, {center: true, size: 50});
W('N108', 'country', 1, 'flow limits = market plumbing', 960, T, {center: true, size: 50});
W('N087', 'forward', 1, '1 month notice → back', 960, T, {center: true, size: 50});
W('N170', 'care', 1, 'see you next class', 960, T, {center: true, size: 50});
































































// Round 3 beats: exact Whisper opening words for all 89 missed sentences & 18 still stretches
W('N003', 'today', 1, 'Module A · Class 1 begins', 960, T, {center: true, size: 50});
W('N005', 'june', 1, 'asked in June 2023 CAIIB', 960, T, {center: true, size: 50});
W('N005', 'your', 1, 'exam follows current rules', 960, T, {center: true, size: 50});
W('N007', 'even', 1, 'answer out loud, even softly', 960, T, {center: true, size: 50});
W('N007', 'and', 2, 'then I will check you', 960, T, {center: true, size: 50});
W('N007', 'keep', 1, 'keep notebook & pen ready', 960, T, {center: true, size: 50});
W('N007', 'this', 1, 'a class, not a movie', 960, T, {center: true, size: 50});
W('N014', 'to', 2, '4 things we need today', 960, T, {center: true, size: 50});
W('N015', 'what', 1, 'what counts as forex?', 960, T, {center: true, size: 50});
W('N023', 'like', 1, "e.g. exporter's USD account", 960, T, {center: true, size: 50});
W('N042', 'the', 2, 'foreign money + 3 pockets', 1460, 30, {center: true, size: 48});
W('N033', 'where', 1, '2 · where & what price?', 960, T, {center: true, size: 50});
W('N033', 'price', 2, 'price first: exchange rate = price', 960, T, {center: true, size: 48});
W('N033', 'in', 2, 'India: ₹ per 1 USD', 960, T, {center: true, size: 50});
W('N033a', 'india', 1, 'India uses the direct quote', 960, T, {center: true, size: 50});
W('N101', 'if', 1, 'more ₹ for $ → stronger', 960, T, {center: true, size: 50});
W('N045', 'it', 2, 'OTC = no central exchange', 960, T, {center: true, size: 50});
W('N049', 'who', 2, 'who trades in this market?', 960, T, {center: true, size: 50});
W('N049', 'six', 1, '6 kinds of players', 960, T, {center: true, size: 50});
W('N052', 'protect', 1, 'protect = hedge · bet = speculate', 960, T, {center: true, size: 50});
W('N052', 'some', 5, 'price gap = arbitrage', 960, T, {center: true, size: 50});
W('N052', 'these', 1, '5 reasons: trade to arbitrage', 960, T, {center: true, size: 50});
W('N054', 'a', 1, 'company pays $ in 3', 960, T, {center: true, size: 50});
W('N054', 'is', 1, 'hedging or speculation?', 960, T, {center: true, size: 50});
W('N066', 'what', 1, 'normal market rate = spot deal', 960, T, {center: true, size: 50});
W('N067', 'will', 1, 'when do his rupees arrive?', 960, T, {center: true, size: 50});
W('N067', 'pay', 1, 'salaries due on Monday', 960, T, {center: true, size: 50});
W('N067', 'monday', 2, 'Monday or Tuesday? Decide now', 960, T, {center: true, size: 50});
W('N068', 'to', 1, '4 words answer him', 960, T, {center: true, size: 50});
W('N076', 'so', 1, 'spot ≠ today · 2nd working day', 960, T, {center: true, size: 50});
W('N075a', 'pause', 1, 'pause & jot the 4 dates', 960, T, {center: true, size: 50});
W('N075a', 'cash', 1, 'Cash = same day (T)', 960, T, {center: true, size: 50});
W('N075a', 'tom', 1, 'Tom = next working day (T+1)', 960, T, {center: true, size: 50});
W('N075a', 'spot', 1, 'Spot = 2nd working day (T+2)', 960, T, {center: true, size: 50});
W('N075a', 'forward', 1, 'Forward = beyond spot (T+2+)', 960, T, {center: true, size: 50});
W('N080', 'do', 1, 'Monday or Tuesday?', 960, T, {center: true, size: 50});
W('N083', 'a', 1, 'Thu deal · spot = which day?', 960, T, {center: true, size: 50});
W('N089', 'so', 1, 'Wed deal · Thu holiday · spot?', 960, T, {center: true, size: 50});
W('N092', 'the', 1, 'Thu holiday skipped → Mon', 960, T, {center: true, size: 50});
W('N085', 'but', 2, 'holiday rule belongs with dates', 960, T, {center: true, size: 50});
W('N093', 'and', 1, 'spot = 2nd working day', 1460, 30, {center: true, size: 48});
W('N093', 'known', 1, 'known early → go back', 1460, 30, {center: true, size: 48});
W('N093', 'sudden', 1, 'sudden → go forward', 1460, 30, {center: true, size: 48});
W('N094', 'why', 1, 'why does the rate move?', 960, T, {center: true, size: 50});
W('N094', 'why', 2, 'why dearer today than yesterday?', 960, T, {center: true, size: 50});
W('N097', 'investors', 1, 'outflows = demand for $', 960, T, {center: true, size: 50});
W('N098', 'investors', 1, 'inflows = supply of $', 960, T, {center: true, size: 50});
W('N112', 'today', 1, 'today: just the core idea', 960, T, {center: true, size: 50});
W('N112a', 'the', 2, "forward rate vs today's spot", 960, T, {center: true, size: 50});
W('N112b', 'one', 1, 'step 1: $ → ₹ today', 960, T, {center: true, size: 50});
W('N112b', 'three', 2, 'step 3: book forward back', 960, T, {center: true, size: 50});
W('N123', 'more', 1, 'more ₹/$ = weaker rupee', 1460, 30, {center: true, size: 48});
W('N123', 'the', 2, 'see-saw shows direction', 1460, 30, {center: true, size: 48});
W('N123', 'higher', 1, 'higher-rate = forward discount', 1460, 30, {center: true, size: 48});
W('N124', 'to', 2, 'first: how India got here', 960, T, {center: true, size: 50});
W('N127', 'keep', 1, 'key milestone to remember', 960, T, {center: true, size: 50});
W('N130', 'a', 6, 'currencies pegged to USD / gold', 960, T, {center: true, size: 50});
W('N136', 'lerms', 1, 'LERMS: dual exchange rate', 960, T, {center: true, size: 50});
W('N137c', 'without', 1, 'no special permission needed', 960, T, {center: true, size: 50});
W('N137a', 'controlled', 1, 'Controlled: par · 71 £ · 75', 960, T, {center: true, size: 50});
W('N137a', '75', 1, '1975: basket of currencies', 960, T, {center: true, size: 50});
W('N137a', 'reform', 1, 'Reform steps (1991–1994)', 960, T, {center: true, size: 50});
W('N137a', '91', 1, '1991: devaluation', 960, T, {center: true, size: 50});
W('N137a', '92', 1, '1992: LERMS dual rate 40/60', 960, T, {center: true, size: 50});
W('N137a', '93', 1, '1993: unified market rate', 960, T, {center: true, size: 50});
W('N137a', '94', 1, '1994: current a/c convertible', 960, T, {center: true, size: 50});
W('N152', 'rbi', 1, 'RBI calms swings · board = interbank', 960, T, {center: true, size: 50});
W('N153', 'it', 2, 'RBI steadies — never fixes', 1460, 30, {center: true, size: 48});
W('N154', 'answer', 1, 'Mixed round: answer before I', 960, T, {center: true, size: 50});
W('N156', 'l', 1, 'Q3 · LERMS dual rate', 960, T, {center: true, size: 50});
W('N156', 'which', 1, 'LERMS — which year?', 960, T, {center: true, size: 50});
W('N158', 'rupee', 1, 'Q5 · higher ₹ interest than', 960, T, {center: true, size: 50});
W('N158', 'is', 1, 'forward premium or discount?', 960, T, {center: true, size: 50});
W('N158', 'and', 1, 'and does it lift ₹', 960, T, {center: true, size: 50});
W('N159', 'and', 1, 'today it lifts ₹ · 2', 960, T, {center: true, size: 50});
// N160 uses a single clean title pill above the blank 5-branch map
W('N160', 'branch', 2, 'Branch 1: what is foreign', 960, T, {center: true, size: 50});
W('N161', 'branch', 1, 'Branch 2: price & where traded?', 960, T, {center: true, size: 50});
W('N162', 'more', 1, 'more ₹/$ = weaker rupee', 960, T, {center: true, size: 50});
W('N162', 'an', 1, 'OTC market · no building · 6', 960, T, {center: true, size: 50});
W('N162', 'interbank', 1, '2 floors: interbank & merchant', 960, T, {center: true, size: 50});
W('N162', 'branch', 1, 'Branch 3: the value dates?', 960, T, {center: true, size: 50});
W('N163', 'spot', 2, 'spot = 2nd working day', 960, T, {center: true, size: 50});
W('N163', 'and', 1, 'customer forward on a holiday', 960, T, {center: true, size: 50});
W('N163', 'known', 1, 'known 3 days early ← · sudden →', 960, T, {center: true, size: 50});
W('N163', 'branch', 1, 'Branch 4: what moves', 960, T, {center: true, size: 50});
W('N164', 'three', 1, '3 groups of causes + 2', 960, T, {center: true, size: 50});
W('N164', 'inflation', 1, 'traps: inflation & forward discount', 960, T, {center: true, size: 50});
W('N164', 'branch', 1, "Branch 5: who sets India's rate?", 960, T, {center: true, size: 50});
































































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
                <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, opacity: p, background: P.card, border: `4px solid ${P.ink}`, borderRadius: 18, padding: '14px 24px', boxShadow: '6px 6px 0 rgba(31,42,55,0.12)'}}>
                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, letterSpacing: 1, color: P.ink, marginRight: 6}}>KEYS</span>
                        {keys.map((k, i) => (
                                <span key={i} style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 52, color: P.ink, background: '#F4EEE1', border: `3px solid ${P.ink}`, borderRadius: 12, padding: '6px 16px'}}>
                                        {k}
                                </span>
                        ))}
                        <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 56, color: P.ink, marginLeft: 12}}>{result}</span>
                </div>
        );
};
































































/** Margin notebook that slides in and accepts handwritten summary lines. */
const MarginNotebook: React.FC<{x: number; y: number; p: number; q?: number; title: string; lines: {text: string; p: number}[]}> = ({x, y, p, q = 1, title, lines}) => (
        <Pop x={x} y={y} p={p} q={q}>
                <div style={{width: 600, background: P.card, border: `4px solid ${P.ink}`, borderLeft: `14px solid ${P.roof}`, borderRadius: 16, padding: '20px 26px', boxShadow: '8px 8px 0 rgba(31,42,55,0.14)'}}>
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `3px solid ${P.grid}`, paddingBottom: 10, marginBottom: 12}}>
                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, letterSpacing: 1, color: P.ink}}>{title}</span>
                                <svg width={40} height={40} viewBox="0 0 36 36">
                                        <path d="M6 30 L12 14 L26 4 L32 10 L22 24 Z" fill={P.gold} stroke={P.ink} strokeWidth={2.5} strokeLinejoin="round" />
                                </svg>
                        </div>
                        {lines.map((ln, i) => (
                                <div key={i} style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, lineHeight: 1.25, color: P.ink, opacity: ln.p, marginTop: 8}}>
                                        {ln.text}
                                </div>
                        ))}
                </div>
        </Pop>
);
































































/** London bank draft card used in Chapter 1 puzzle. */
const DraftCard: React.FC<{x: number; y: number; p: number; q?: number; s?: number; qMark?: number; okMark?: number}> = ({x, y, p, q = 1, s = 1, qMark = 0, okMark = 0}) => (
        <Pop x={x} y={y} p={p} q={q}>
                <div style={{transform: `scale(${Math.max(1, s)})`, transformOrigin: '0 0', width: 560, background: P.card, border: `4px solid ${P.ink}`, borderRadius: 18, padding: '22px 28px', boxShadow: '8px 8px 0 rgba(31,42,55,0.15)', position: 'relative'}}>
                        <div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 48, letterSpacing: 2, color: P.ink}}>BANK DRAFT</div>
                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 52, color: P.ink, marginTop: 8}}>drawn in London</div>
                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 52, color: P.ink, marginTop: 4}}>payable in ₹</div>
                        {qMark > 0 ? <div style={{position: 'absolute', right: -24, top: -24, opacity: qMark, width: 68, height: 68, borderRadius: 34, background: P.gold, border: `4px solid ${P.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.qInk}}>?</div> : null}
                        {okMark > 0 ? <div style={{position: 'absolute', right: -24, top: -24, opacity: okMark, width: 68, height: 68, borderRadius: 34, background: P.ok, border: `4px solid ${P.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.qInk}}>✓</div> : null}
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
}> = ({x, y, p, q = 1, days}) => {
        const cardW = days.length >= 6 ? 265 : 300;
        return (
                <Pop x={960} y={y} p={p} q={q} center>
                        <div style={{display: 'flex', gap: days.length >= 6 ? 18 : 26, justifyContent: 'center'}}>
                                {days.map((d, i) => {
                                        const vis = d.p ?? 1;
                                        return (
                                                <div key={i} style={{position: 'relative', minWidth: cardW, minHeight: 270, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', opacity: vis, background: d.spot ? P.gold : P.card, color: d.spot ? P.qInk : P.ink, border: `5px solid ${d.spot ? P.ok : P.cardEdge}`, borderRadius: 24, padding: '26px 20px', textAlign: 'center', boxShadow: '0 12px 26px rgba(0,0,0,0.42)'}}>
                                                        <div style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 66}}>{d.label}</div>
                                                        {d.sub ? <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: d.spot ? P.qInk : P.soft, marginTop: 10}}>{d.sub}</div> : null}
                                                        {d.num ? <div style={{fontFamily: FT.mono, fontWeight: 800, fontSize: 62, color: d.spot ? P.qInk : P.gold, marginTop: 10}}>{d.num}</div> : null}
                                                        {d.struck ? (
                                                                <svg style={{position: 'absolute', inset: 0}} width={cardW} height={270}>
                                                                        <line x1={24} y1={24} x2={cardW - 24} y2={246} stroke={d.struck === 'red' ? P.risk : P.faint} strokeWidth={10} strokeLinecap="round" />
                                                                        <line x1={cardW - 24} y1={24} x2={24} y2={246} stroke={d.struck === 'red' ? P.risk : P.faint} strokeWidth={10} strokeLinecap="round" />
                                                                </svg>
                                                        ) : null}
                                                </div>
                                        );
                                })}
                        </div>
                </Pop>
        );
};
































































/** Thin order book tipped by one large order (N108). */
const ThinOrderBook: React.FC<{p: number}> = ({p}) => (
        <svg width={440} height={210} viewBox="0 0 440 210" style={{opacity: p}}>
                <rect x={10} y={12} width={420} height={186} rx={16} fill="#16264A" {...INK} />
                <text x={220} y={58} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, fill: P.ink}}>THIN ORDER BOOK</text>
                <rect x={30} y={90} width={74} height={26} rx={6} fill={P.steel} />
                <rect x={30} y={132} width={92} height={26} rx={6} fill={P.steel} />
                <rect x={156} y={86} width={250} height={78} rx={12} fill={P.gold} stroke={P.ink} strokeWidth={4} />
                <text x={281} y={139} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, fill: P.qInk}}>1 big order</text>
        </svg>
);
































































/** India's road in TWO stretches (controlled to 1991; 4 reform steps 1991–94). */
const RoadTwoStretch: React.FC<{
        y: number; p: number; revealed: number; dimSteps?: number; circle1993?: number; glow1993?: number;
}> = ({y, p, revealed, dimSteps = 0, circle1993 = 0, glow1993 = 0}) => {
        const posts = [
                {t: 'Par value', s: 'Bretton', x: 230, tier: 0},
                {t: '1971', s: '£ link', x: 455, tier: 1},
                {t: '1975', s: 'basket', x: 680, tier: 0},
                {t: '1991', s: '≈ 18% cut', x: 945, tier: 1},
                {t: '1992', s: 'dual', x: 1185, tier: 0},
                {t: '1993', s: 'unified', x: 1425, tier: 1},
                {t: '1994', s: 'CA conv.', x: 1660, tier: 0},
        ];
        return (
                <svg style={{position: 'absolute', left: 0, top: y - 55, opacity: p, overflow: 'visible'}} width={1920} height={385} viewBox="0 0 1920 385">
                        <rect x={85} y={272} width={685} height={46} rx={23} fill="#CFC3A6" stroke={P.ink} strokeWidth={5} />
                        <text x={428} y={366} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 50, fill: P.ink}}>CONTROLLED · TO 1991</text>
                        <rect x={800} y={272} width={990} height={46} rx={23} fill={P.sea} stroke={P.ink} strokeWidth={5} />
                        <text x={1295} y={366} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 50, fill: P.ink}}>REFORM STEPS · 1991–94</text>
                        {posts.map((po, i) => {
                                const v = Math.max(0, Math.min(1, revealed - i));
                                if (v <= 0) return null;
                                const is1993 = i === 5;
                                const alpha = dimSteps > 0 && !(is1993 && glow1993 > 0) ? 0.25 : 1;
                                const boxY = po.tier === 0 ? 6 : 134;
                                const hi = is1993 && circle1993 > 0.5;
                                return (
                                        <g key={po.t} opacity={v * alpha} transform={`translate(${po.x}, ${-12 * (1 - v)})`}>
                                                {is1993 && glow1993 > 0 ? <rect x={-132} y={boxY - 10} width={264} height={146} rx={22} fill={P.gold} opacity={0.85 * glow1993} /> : null}
                                                <line x1={0} y1={boxY + 126} x2={0} y2={272} stroke={P.ink} strokeWidth={6} />
                                                <rect x={-122} y={boxY} width={244} height={126} rx={16} fill={hi ? P.gold : P.card} {...INK} />
                                                <text x={0} y={boxY + 56} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 50, fill: hi ? P.qInk : P.ink}}>{po.t}</text>
                                                <text x={0} y={boxY + 108} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, fill: hi ? P.qInk : P.soft}}>{po.s}</text>
                                                {is1993 && circle1993 > 0 ? (
                                                        <ellipse cx={0} cy={boxY + 63} rx={134} ry={74} fill="none" stroke={P.gold} strokeWidth={7} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - circle1993} />
                                                ) : null}
                                        </g>
                                );
                        })}
                </svg>
        );
};
































































/** Reusable check-card / practice-round board positioned at y >= 300 so PauseCard top sits cleanly above it. */
const CheckRow: React.FC<{num: string; q: string; ans?: string; ok?: boolean; p: number; ansP?: number; glow?: number; showSlot?: boolean}> = ({num, q, ans, ok = true, p, ansP = 0, glow = 0, showSlot = false}) => {
        if (p <= 0.01) {
                if (!showSlot) return null;
                return (
                        <div style={{display: 'flex', alignItems: 'center', gap: 18, background: 'rgba(18,34,68,0.45)', border: `3px dashed ${P.cardEdge}`, borderRadius: 16, padding: '6px 18px'}}>
                                <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 48, color: P.gold}}>{num}</span>
                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.soft}}>· · ·</span>
                        </div>
                );
        }
        return (
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, background: glow > 0.15 ? '#203764' : P.card, border: `4px solid ${ansP > 0.5 ? (ok ? P.ok : P.risk) : P.ink}`, borderRadius: 16, padding: '5px 18px', opacity: p, boxShadow: `5px 5px 0 rgba(31,42,55,0.10), 0 0 0 ${10 * glow}px rgba(242,179,61,${0.75 * glow})`}}>
                        <div style={{display: 'flex', alignItems: 'baseline', gap: 14, lineHeight: 1.15}}>
                                <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 48, color: P.ink}}>{num}</span>
                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink}}>{q}</span>
                        </div>
                        {ans ? (
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: ok ? P.ok : P.risk, opacity: ansP, whiteSpace: 'nowrap'}}>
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
        const blueRanges: [number, number][] = [
                [S('N068'), S('N094')],
                [S('N112a'), S('N142')],
                [S('N160'), TOTAL],
        ];
        const Root: React.FC<{children: React.ReactNode}> = layer
                ? ({children}) => <AbsoluteFill style={{background: P.bg}}>{children}</AbsoluteFill>
                : ({children}) => <ThemePage f={f} blueRanges={blueRanges}>{children}</ThemePage>;
































































        const p = (id: string, k = 0, n = 16) => ap(f, sk(id, k), n);
        const out = (t: number) => 1 - tw(f, t - 2, t + XF);
        const after = (t: number, n = 16) => ap(f, t + XF + 2, n);
        const mapMoment = (a: number, b: number) => Math.min(tw(f, a - 14, a + 18), 1 - tw(f, b - 6, b + 18));
        const chapterStarts = [S('N015'), S('N033'), S('N064'), S('N094'), S('N124')];
































































        return (
                <Root>
                        {!layer || layer === 'scene' ? (
                                <AbsoluteFill style={{transform: `scale(${(1 + 0.045 * (0.5 - 0.5 * Math.cos((f / 1200) * Math.PI * 2))).toFixed(4)})`, transformOrigin: '50% 48%'}}>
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
                                                                                <div style={{position: 'absolute', top: 190, width: '100%', textAlign: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 48, letterSpacing: 4, color: P.ink, opacity: tw(f, 0, 18)}}>
                                                                                        CAIIB · BFM · MODULE A · A00c
                                                                                </div>
                                                                                <div style={{position: 'absolute', top: 245, width: '100%', textAlign: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 112, color: P.ink, opacity: tw(f, 4, 22)}}>
                                                                                        The market behind the counter
                                                                                </div>
                                                                                <div style={{position: 'absolute', top: 390, width: '100%', textAlign: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 50, color: P.ink, opacity: tw(f, 12, 30)}}>
                                                                                        <span style={{position: 'relative', display: 'inline-block'}}>
                                                                                                who moves the rupee?
                                                                                                <StrokeMark kind="underline" x={-4} y={70} w={680} h={16} p={ap(f, at('N003', 'today', 0.5), 20)} />
                                                                                        </span>
                                                                                </div>
                                                                                <div style={{position: 'absolute', top: 500, left: 160, width: 1600, textAlign: 'center', background: P.card, border: `3px solid ${P.cardEdge}`, borderRadius: 16, padding: '14px 26px', fontFamily: FT.sans, fontWeight: 500, fontSize: 48, color: P.ink, opacity: tw(f, 18, 36)}}>
                                                                                                                                                                        Rules as at 31 December 2026 · RBI Directions and circulars
                                                                                                                                                                </div>
                                                                                                                                                                <div style={{position: 'absolute', top: 660, width: '100%', textAlign: 'center', fontFamily: FT.sans, fontWeight: 500, fontSize: 48, color: P.soft, opacity: tw(f, 24, 42)}}>
                                                                                        Names and numbers are illustrative
                                                                                </div>
                                                                        </div>
































































                                                                        {/* N004: Goal card + underline "how the rate is set" and "any deal" */}
                                                                        <Pop x={960} y={370} p={after(S('N004'))} q={goalOut} center>
                                                                                <InfoCard title="TODAY'S GOAL" w={1220} size={48} glow={glowOf(f, ['end', 'rate', 'value'], S('N004'), E('N004'))}>
                                                                                        today:{' '}
                                                                                        <span style={{position: 'relative', display: 'inline-block'}}>
                                                                                                how the rate is set
                                                                                                <StrokeMark kind="underline" x={-2} y={44} w={410} h={16} p={ap(f, at('N004', 'end', 0.5), 20)} />
                                                                                        </span>{' '}
                                                                                        · the value date of{' '}
                                                                                        <span style={{position: 'relative', display: 'inline-block'}}>
                                                                                                any deal
                                                                                                <StrokeMark kind="underline" x={-4} y={44} w={196} h={16} p={p('N004', 1, 20)} />
                                                                                        </span>
                                                                                </InfoCard>
                                                                        </Pop>
































































                                                                        {/* N005: Exam chips synced to 0:24.1 "what moves exchange rates" & "settlement days" */}
                                                                        <Pop x={960} y={270} p={ap(f, at('N005', 'what', 0.2), 16)} q={chipsOut} center rot={-1.2}>
                                                                                <Tag2 size={58} bg="#D4AF37">Factors · Jun 2023</Tag2>
                                                                        </Pop>
                                                                        <Pop x={960} y={440} p={ap(f, at('N005', 'settlement', 0.35), 16)} q={chipsOut} center rot={1.2}>
                                                                                <Tag2 size={58} bg="#D4AF37">Value dates · Jun 2023</Tag2>
                                                                        </Pop>
                                                                        <Pop x={960} y={640} p={ap(f, at('N005', 'rules', 0.5), 18)} q={chipsOut} center>
                                                                                <Tag2 size={54} bg="#16264A">Rules as at 31 December 2026</Tag2>
                                                                        </Pop>
































































                                                                        {/* N006: easy now != remembered in May + box around "remembered" */}
                                                                        <Pop x={960} y={390} p={after(S('N006'))} q={easyOut} center>
                                                                                <InfoCard w={1160} size={52}>
                                                                                        <span style={{position: 'relative', display: 'inline-block'}}>
                                                                                                easy now
                                                                                                <StrokeMark kind="underline" x={0} y={54} w={215} h={14} p={ap(f, at('N006', 'but', 0.5), 18)} />
                                                                                        </span>{' '}
                                                                                        ≠{' '}
                                                                                        <span style={{position: 'relative', display: 'inline-block', padding: '0 10px'}}>
                                                                                                remembered
                                                                                                <StrokeMark kind="box" x={-8} y={-6} w={310} h={74} p={p('N006', 2, 20)} />
                                                                                        </span>{' '}
                                                                                        in May
                                                                                </InfoCard>
                                                                        </Pop>
































































                                                                        {/* N007: Pause icon "answer out loud" + class-not-movie + notebook & pen */}
                                                                        <Pop x={240} y={350} p={after(S('N007'))}>
                                                                                <div style={{display: 'flex', alignItems: 'center', gap: 28, background: P.card, border: `4px solid ${P.ink}`, borderRadius: 24, padding: '24px 36px', boxShadow: `8px 8px 0 rgba(31,42,55,0.12), 0 0 0 ${12 * glowOf(f, ['when', 'answer', 'loud'], S('N007'), E('N007'))}px rgba(242,179,61,${0.8 * glowOf(f, ['when', 'answer', 'loud'], S('N007'), E('N007'))})`}}>
                                                                                        <svg width={96} height={96} viewBox="0 0 96 96">
                                                                                                <circle cx={48} cy={48} r={42} fill="#D4AF37" stroke={P.ink} strokeWidth={5} />
                                                                                                <rect x={32} y={28} width={11} height={40} rx={3} fill={P.ink} />
                                                                                                <rect x={53} y={28} width={11} height={40} rx={3} fill={P.ink} />
                                                                                        </svg>
                                                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink}}>answer out loud</div>
                                                                                </div>
                                                                        </Pop>
                                                                        <Pop x={240} y={550} p={ap(f, at('N007', 'movie', 0.5), 16)}>
                                                                                <Tag2 size={48} bg="#D4AF37">a class, not a movie</Tag2>
                                                                        </Pop>
                                                                        <MarginNotebook
                                                                                x={1160} y={340} p={ap(f, at('N007', 'when', 0.5), 18)}
                                                                                title="YOUR NOTEBOOK"
                                                                                lines={[
                                                                                        {text: '1. Pause & answer aloud', p: ap(f, at('N007', 'when', 0.5), 18)},
                                                                                        {text: '2. Jot key rules & maps', p: ap(f, at('N007', 'notebook', 0.5), 18)},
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
                                                                                                                                                        x={100} y={165}
                                                                                                                                                        officer={p('N008', 0)} customer={p('N008', 1)}
                                                                                                                                                        board={f >= sk('N011', 1) - 4 ? '85.65' : ''}
                                                                                                                                                        boardP={p('N011', 1)}
                                                                                                                                                        boardGlow={Math.max(glowOf(f, ['deal', 'behind'], S('N009'), E('N009')), glowOf(f, ['board'], S('N011'), E('N011')))}
                                                                                                                                                />
                                                                                                                                                <Pop x={1180} y={96} p={p('N010', 0)} q={out(S('N012'))}>
                                                                                                                                                        <div style={{display: 'flex', gap: 14}}>
                                                                                                                                                                <Tag2 size={48} color={P.soft} border={P.soft}>illustrative</Tag2>
                                                                                                                                                                <Tag2 size={48} color={P.ink}>11:00 a.m.</Tag2>
                                                                                                                                                        </div>
                                                                                                                                                </Pop>
                                                                                                                                                {/* N008: rupees across, dollar slip back — fade out cleanly before N009 */}
                                                                                                                                                <Pop x={980 - 200 * slide} y={480} p={p('N008', 2)} q={out(S('N009'))}>
                                                                                                                                                        <Tag2 size={48} bg={P.card} border={P.inr} color={P.inr}>₹ notes →</Tag2>
                                                                                                                                                </Pop>
                                                                                                                                                <Pop x={660 + 200 * slide} y={580} p={p('N008', 2)} q={out(S('N009'))}>
                                                                                                                                                        <Tag2 size={48} bg="#D4AF37">← $ slip</Tag2>
                                                                                                                                                </Pop>
                                                                                                                                                {/* N010–N011: receipt & bubble (completely clear of LED rate board) */}
                                                                                                                                                <Receipt x={1180} y={205} p={p('N010', 1)} q={out(S('N011'))} rate="85.20" when="yesterday" />
                                                                                                                                                <Speech x={1150} y={240} w={540} p={p('N011', 2)} q={out(S('N012'))} tail="right">
                                                                                        Who changed it?{' '}
                                                                                        {f >= sk('N011', 3) - 4 ? <span style={{opacity: p('N011', 3)}}>RBI?</span> : null}
                                                                                </Speech>
                                                                        </div>
































































                                                                        {/* N012–N013: two guesses + prompt pill */}
                                                                        <AbsoluteFill style={{opacity: tw(f, S('N012') - 4, S('N012') + 14) * (1 - shrink)}}>
                                                                                <Thoughts
                                                                                        f={f}
                                                                                        a={sk('N012', 1) - 10}
                                                                                        b={sk('N013', 0) - 6}
                                                                                        left="RBI fixes it every morning · banks follow"
                                                                                        right="each bank sets any rate"
                                                                                />
                                                                                <Pop x={960} y={660} p={ap(f, at('N013', 'which', 0.5), 16)} center>
                                                                                        <Tag2 size={48} bg="#D4AF37">Pick one — we'll test it</Tag2>
                                                                                </Pop>
                                                                        </AbsoluteFill>
                                                                        <PauseCard top f={f} from={E('N013') - 6} to={H('N013') + 4} q="RBI fixes it, or each bank any rate?" timerFrom={E('N013')} timerFrames={by.N013.hold} />
































































                                                                        {/* N014: sticky note + road pill + 4 signposts cleanly spaced */}
                                                                        <Pop x={960} y={200} p={after(S('N014'))} center>
                                                                                <InfoCard title="OUR QUESTION" tone="trap" w={1220} size={52}>
                                                                                        RBI fixes it every morning · or each bank sets any rate?
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={960} y={505} p={ap(f, at('N014', 'road', 0.5), 16)} center>
                                                                                <Tag2 size={52} bg="#D4AF37">4 steps on the road to the answer</Tag2>
                                                                        </Pop>
                                                                        {([
                                                                                ['1 · what', at('N014', 'what', 0.5)],
                                                                                ['2 · where & price', at('N014', 'where', 0.5)],
                                                                                ['3 · when', at('N014', 'when', 0.5)],
                                                                                ['4 · why', at('N014', 'moves', 0.5)],
                                                                        ] as [string, number][]).map(([lbl, t], i) => (
                                                                                <Pop key={lbl} x={150 + i * 425} y={660} p={ap(f, t, 14)}>
                                                                                        <Tag2 size={50} bg="#16264A">{lbl}</Tag2>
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
                                                                        <Pop x={960} y={295} p={p('N015', 0)} q={out(S('N016'))} center>
                                                                                <Tag2 size={48} bg="#D4AF37">1 · What counts as foreign exchange?</Tag2>
                                                                        </Pop>
                                                                        <Pop x={960} y={390} p={ap(f, at('N015', 'puzzle', 0.5), 14)} q={out(sk('N015', 2))} center>
                                                                                <Tag2 size={48} bg="#16264A">A puzzle</Tag2>
                                                                        </Pop>
                                                                        <DraftCard
                                                                                x={700 + 520 * move}
                                                                                y={400 - 40 * move}
                                                                                p={p('N015', 2)}
                                                                                s={1 - 0.15 * move}
                                                                                qMark={ap(f, at('N016', 'foreign', 0.5), 16)}
                                                                        />
                                                                        <Pop x={260} y={440} p={ap(f, at('N016', 'rupees', 0.5), 14)} q={out(sk('N016', 2))}>
                                                                                <Tag2 size={48} bg="#D4AF37">payable in ₹ — foreign?</Tag2>
                                                                        </Pop>
                                                                        <Pop x={260} y={460} p={after(sk('N016', 2))}>
                                                                                <Tag2 size={48} bg="#16264A">keep it parked → we'll answer shortly</Tag2>
                                                                        </Pop>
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
                                                                <Camera f={f} a={S('N018')} b={E('N018')} zoom={1.14} ox={'50%'} oy={'45%'}>
                                                                        {/* N017: two tiles + != */}
                                                                        <Pop x={340} y={390} p={ap(f, at('N017', 'currency', 0.5), 16)} q={neqOut}><Tag2 size={54} pad="18px 34px">foreign currency</Tag2></Pop>
                                                                        <Pop x={960} y={375} p={tw(f, at('N017', 'different', 0.4) - 4, at('N017', 'different', 0.4) + 18)} q={neqOut} center>
                                                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 100, color: P.risk}}>≠</div>
                                                                        </Pop>
                                                                        <Pop x={1120} y={390} p={ap(f, at('N017', 'exchange', 0.5), 16)} q={neqOut}><Tag2 size={54} pad="18px 34px">foreign exchange</Tag2></Pop>
































































                                                                        {/* N018–N019: FEMA card + foreign currency bills (fades out cleanly before N020) */}
                                                                                                                                                <Pop x={160} y={210} p={after(S('N018'))} q={out(S('N020'))}>
                                                                                <InfoCard title="THE LAW" w={780} size={48}>
                                                                                        FEMA 1999 <span style={{fontSize: 48, fontWeight: 500, color: P.ink}}>(replaced FERA 1973)</span>
                                                                                        <div style={{opacity: p('N019', 0), fontSize: 48, marginTop: 14}}>
                                                                                                s. 2(m) foreign currency = any currency other than Indian
                                                                                        </div>
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        {['USD', 'EUR', 'JPY', 'AED'].map((cd, i) => (
                                                                                <div key={cd} style={{opacity: notesOut}}>
                                                                                        <Bill code={cd} x={1060 + (i % 2) * 230} y={260 + Math.floor(i / 2) * 140} p={tw(f, sk('N019', 1) - 4 + i * 8, sk('N019', 1) + 12 + i * 8)} rot={-4 + i * 3} />
                                                                                </div>
                                                                        ))}
































































                                                                        {/* N020–N021: USD note, cheque, card — FT.sans, full-width chips, zero clipping */}
                                                                        <Pop x={110} y={230} p={after(S('N020'))}>
                                                                                <InfoCard w={850} size={52}>
                                                                                        s. 2(h) currency: notes · cheques · drafts · TCs · LCs · bills · cards
                                                                                        <div style={{marginTop: 24, display: 'inline-block', padding: '10px 22px', border: `4px solid ${P.gold}`, borderRadius: 14, background: 'rgba(212,175,55,0.12)', opacity: p('N020', 2)}}>
                                                                                                currency notes = notes and coins only
                                                                                        </div>
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={1020} y={230} p={after(S('N020'))}>
                                                                                <div style={{position: 'relative', width: 790, padding: 20, display: 'flex', flexDirection: 'column', gap: 28}}>
                                                                                        <div style={{display: 'flex', gap: 28, alignItems: 'center'}}>
                                                                                                <div style={{minWidth: 320, height: 128, padding: '0 28px', background: P.card, color: P.gold, border: `5px solid ${P.gold}`, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FT.sans, fontWeight: 800, fontSize: 50, whiteSpace: 'nowrap', opacity: ap(f, at('N020', 'currency', 0.5), 14)}}>USD NOTE</div>
                                                                                                <div style={{minWidth: 360, height: 128, padding: '0 28px', background: P.card, color: P.ink, border: `5px solid ${P.ink}`, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FT.sans, fontWeight: 800, fontSize: 50, whiteSpace: 'nowrap', opacity: ap(f, at('N020', 'checks', 0.5), 14)}}>USD CHEQUE</div>
                                                                                        </div>
                                                                                        <div style={{display: 'flex', gap: 28, alignItems: 'center'}}>
                                                                                                <div style={{minWidth: 320, height: 128, padding: '0 28px', background: P.card, color: P.usd, border: `5px solid ${P.usd}`, borderRadius: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FT.sans, fontWeight: 800, fontSize: 50, whiteSpace: 'nowrap', opacity: ap(f, at('N020', 'cards', 0.5), 14)}}>CARD · USD</div>
                                                                                                <div style={{opacity: p('N021', 1)}}><Tag2 size={50} bg="#D4AF37">the money itself</Tag2></div>
                                                                                        </div>
                                                                                        <StrokeMark kind="box" x={4} y={4} w={748} h={160} p={ap(f, at('N021', 'dollar', 0.5), 20)} color={P.gold} strokeWidth={5} />
                                                                                </div>
                                                                        </Pop>
                                                                </Camera>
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
                                                                <Camera f={f} a={S('N024')} b={E('N024')} zoom={1.12} ox={'42%'} oy={'48%'}>
                                                                        {/* FEMA s. 2(n) card (leaves cleanly BEFORE Coat enters on N022[2]) */}
                                                                                                                                                <Pop x={130} y={295} p={p('N022', 0)} q={out(sk('N022', 2))}>
                                                                                <InfoCard title="FEMA s. 2(n)" w={500} size={48}>
                                                                                        foreign exchange = foreign currency +{' '}
                                                                                        <span style={{position: 'relative', display: 'inline-block'}}>
                                                                                                includes
                                                                                                <StrokeMark kind="underline" x={0} y={34} w={140} h={12} p={p('N022', 1, 18)} />
                                                                                        </span>
                                                                                </InfoCard>
                                                                        </Pop>
































































                                                                        {/* Coat in centre-left */}
                                                                        <div style={{position: 'absolute', left: 170 - 60 * summary, top: 250, opacity: p('N022', 2, 24)}}>
                                                                                <Coat
                                                                                        x={0} y={0} lit={lit} fill={fill * (1 - summary)}
                                                                                        glow={[g1, g2, g3]}
                                                                                        globe={p('N025', 1)} hideCard={p('N026', 0)}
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
































































                                                                        {/* London draft sliding back on N026 and dropping into pocket 3 on N027 */}
                                                                        <DraftCard
                                                                                x={1240 - 440 * drop}
                                                                                y={350 + 240 * drop}
                                                                                p={p('N026', 0)}
                                                                                q={out(S('N028'))}
                                                                                s={1}
                                                                                qMark={1 - drop}
                                                                                okMark={drop}
                                                                        />
                                                                        <PauseCard top f={f} from={E('N026') - 6} to={H('N026') + 4} q="London draft in ₹: foreign exchange?" timerFrom={E('N026')} timerFrames={by.N026.hold} />
































































                                                                        {/* N028: foreign currency vs foreign exchange */}
                                                                        <Pop x={130} y={330} p={after(S('N028'))} q={out(S('N029'))}>
                                                                                <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
                                                                                        <div style={{width: 240, height: 100, background: '#E4EAD8', border: `4px solid ${P.ink}`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FT.mono, fontWeight: 700, fontSize: 48}}>USD</div>
                                                                                        <Tag2 size={48}>foreign currency</Tag2>
                                                                                        <Hand size={82}>= the money itself</Hand>
                                                                                </div>
                                                                        </Pop>
                                                                        <Pop x={1060} y={320} p={p('N028', 2)} q={out(S('N029'))}>
                                                                                <Tag2 size={48} bg="#D4AF37">foreign exchange = money + 3 pockets</Tag2>
                                                                        </Pop>
































































                                                                        {/* N026 & N027 extra beat pills */}
                                                                        <Pop x={130} y={420} p={ap(f, at('N026', 'london', 0.5), 14)} q={out(S('N027'))}>
                                                                                <Tag2 size={48} bg="#D4AF37">London draft · payable in ₹?</Tag2>
                                                                        </Pop>
                                                                        <Pop x={130} y={420} p={ap(f, at('N027', 'outside', 0.5), 14)} q={out(S('N028'))}>
                                                                                <Tag2 size={48} bg="#123B34" border={P.ok} color={P.ok}>✓ drawn abroad → Pocket 3</Tag2>
                                                                        </Pop>
                                                                        {/* N029: margin notebook gets the three short pocket names synced to exact words */}
                                                                        <MarginNotebook
                                                                                x={1120} y={290} p={after(S('N029'))}
                                                                                title="THE 3 POCKETS"
                                                                                lines={[
                                                                                        {text: '1. FCY balances', p: ap(f, at('N029', 'one', 0.5), 14)},
                                                                                        {text: '2. ₹ paper, FCY pay', p: ap(f, at('N029', 'two', 0.5), 14)},
                                                                                        {text: '3. Drawn abroad, ₹ pay', p: ap(f, at('N029', 'three', 0.5), 14)},
                                                                                ]}
                                                                        />
                                                                </Camera>
                                                        );
                                                }}
                                        </Scene>
































































                                        {/* SCENE 6 · Chapter 1 Check & Map Node 1 (N036–N042) */}
                                        <Scene a={S('N036')} b={S('N033')}>
                                                {(f) => {
                                                        const mapO = mapMoment(S('N042'), S('N033') + 6);
                                                        return (
                                                                <>
                                                                        <Pop x={180} y={300} p={p('N036', 0)} q={out(S('N042'))}>
                                                                                <div style={{width: 1560, display: 'flex', flexDirection: 'column', gap: 20}}>
                                                                                        <Tag2 size={48} color={P.qInk} bg={P.gold}>CHECK · POCKETS</Tag2>
                                                                                        <CheckRow num="Q1" q="Indian exporter's USD deposit — forex? Which pocket?" ans="✓ pocket 1 · balances" p={p('N036', 1)} ansP={p('N037', 0)} glow={glowOf(f, ['which', 'pocket'], S('N036'), E('N036'))} />
                                                                                        <CheckRow num="Q2" q="₹ draft issued in Chennai, payable in Mumbai — forex?" ans="✗ not forex" ok={false} p={p('N038', 0)} ansP={p('N039', 0)} glow={glowOf(f, ['compare', 'london', 'rupees'], S('N039'), E('N039'))} />
                                                                                        <CheckRow num="Q3" q="Under FEMA, is a USD cheque foreign currency?" ans="✓ both (note & cheque)" p={p('N040', 1)} ansP={p('N041', 0)} glow={glowOf(f, ['narrower', 'notes'], S('N041'), E('N041'))} />
                                                                                        <div style={{opacity: p('N041', 1), marginTop: 4, display: 'flex', gap: 18, alignItems: 'center'}}>
                                                                                                <Tag2 size={48} glow={glowOf(f, ['currency', 'cheques'], S('N041'), E('N041'))}>s. 2(h) currency: notes · cheques · drafts · TCs · LCs · bills · cards</Tag2>
                                                                                                <div style={{opacity: ap(f, at('N041', 'narrower', 0.5), 14)}}><Tag2 size={48} bg="#D4AF37">currency notes = notes & coins</Tag2></div>
                                                                                        </div>
                                                                                </div>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N036') - 6} to={H('N036') + 4} q="Exporter's USD deposit: which pocket?" timerFrom={E('N036')} timerFrames={by.N036.hold} />
                                                                        <PauseCard top f={f} from={E('N038') - 6} to={H('N038') + 4} q="Chennai to Mumbai ₹ draft: forex?" timerFrom={E('N038')} timerFrames={by.N038.hold} />
                                                                        <PauseCard top f={f} from={E('N040') - 6} to={H('N040') + 4} q="Is a USD cheque foreign currency?" timerFrom={E('N040')} timerFrames={by.N040.hold} />
                                                                        <Full o={mapO}>
                                                                                <GrowMap {...MAP} shown={1} newFrom={0} p={tw(f, S('N042'), E('N042') - 12)} lit={0} />
                                                                                <div style={{position: 'absolute', left: 80, top: 112}}><Tag2 size={48} color={P.qInk} bg={P.ok} border={P.ok}>✓ chapter 1</Tag2></div>
                                                                                <div style={{position: 'absolute', left: 80, top: 202, opacity: ap(f, at('N042', 'foreign', 0.5), 14)}}><Tag2 size={48} bg="#D4AF37">foreign money + 3 pockets</Tag2></div>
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
                                                                        {/* N033–N033a: price tag & direct quote (cleanly spaced, zero overlap) */}
                                                                                                                                                <Pop x={960} y={160} p={ap(f, at('N033', 'price', 0.5, 2), 14)} q={out(S('N033a'))} center>
                                                                                                                                                        <Tag2 size={48} bg="#D4AF37" glow={glowOf(f, ['price', 'currency'], S('N033'), E('N033'))}>exchange rate = price of 1 currency in another</Tag2>
                                                                                                                                                </Pop>
                                                                                                                                                <Pop x={960} y={275} p={p('N033', 0)} q={q1Out} center>
                                                                                                                                                        <PriceTag text="₹ per 1 USD" sub="the price of one currency in another" />
                                                                                                                                                </Pop>
                                                                                                                                                <Pop x={960} y={535} p={p('N033a', 0)} q={q1Out} center>
                                                                                <InfoCard w={920} size={48} glow={glowOf(f, ['direct', 'other'], S('N033a'), E('N033a'))}>
                                                                                        <b>Direct quote:</b> ₹ for 1 unit of foreign currency (India)
                                                                                        <div style={{opacity: ap(f, at('N033a', 'other', 0.5), 16), fontSize: 48, color: P.ink, marginTop: 10}}>
                                                                                                Indirect quote: $ for 1 rupee
                                                                                        </div>
                                                                                </InfoCard>
                                                                        </Pop>
































































                                                                        {/* N101–N102: ₹80 -> ₹85, stronger or weaker? */}
                                                                        <Pop x={260} y={360} p={after(S('N101'))} q={q2Out}>
                                                                                <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
                                                                                        <Tag2 size={48}>₹80 per $</Tag2>
                                                                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 54, opacity: ap(f, at('N101', 'more', 0.5), 14)}}>→</span>
                                                                                        <div style={{opacity: ap(f, at('N101', 'more', 0.5), 14)}}><Tag2 size={48} bg="#D4AF37">₹85 per $</Tag2></div>
                                                                                </div>
                                                                        </Pop>
                                                                        <Pop x={260} y={500} p={p('N102', 0)} q={q2Out}>
                                                                                <InfoCard w={880} size={48}>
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
                                                                        <Fig x={340} y={240} s={3} color="#8FA4B4" o={after(S('N034'))} label="importer" />
                                                                        <Pop x={260} y={650} p={ap(f, at('N034', 'dollars', 0.5), 14)} q={out(S('N035'))}><Tag2 size={48}>bill to pay in USD</Tag2></Pop>
                                                                        <Pop x={660} y={650} p={ap(f, at('N034', 'strong', 0.5), 14)} q={out(E('N034') - 6)}><Tag2 size={48} bg="#D4AF37">strong ₹ or weak ₹?</Tag2></Pop>
                                                                        <Pop x={240} y={650} p={after(S('N035'))}><Tag2 size={48} bg="#D4AF37">pays $ · wants strong ₹</Tag2></Pop>
                                                                        <Fig x={1280} y={240} s={3} color="#B8A27A" o={p('N035', 2)} label="exporter" />
                                                                        <Pop x={1180} y={650} p={p('N035', 2)}><Tag2 size={48} bg="#D4AF37">gets $ · likes weak ₹</Tag2></Pop>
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
                                                                                        <div style={{textAlign: 'center'}}><Hand size={82}>a forex building?</Hand></div>
                                                                                </div>
                                                                        </Pop>
































































                                                                        {/* N045: big Theme E dealer network (enlarged ~1.4x, centered) + crossed branch counter */}
                                                                        <Pop x={80} y={310} p={p('N045', 3)} q={otcOut}>
                                                                                <div style={{position: 'relative', width: 410, height: 250, marginBottom: 20}}>
                                                                                        <svg width={410} height={250} viewBox="0 0 340 210">
                                                                                                <rect x={16} y={24} width={308} height={164} rx={20} fill={P.card} stroke={P.gold} strokeWidth={5} />
                                                                                                <circle cx={110} cy={82} r={24} fill="#E6C29F" stroke={P.ink} strokeWidth={3} />
                                                                                                <rect x={44} y={114} width={252} height={46} rx={10} fill="#1E335A" stroke={P.gold} strokeWidth={4} />
                                                                                        </svg>
                                                                                        <Cross x={20} y={20} w={370} h={210} p={p('N045', 3, 22)} />
                                                                                </div>
                                                                                <Tag2 size={50} color={P.risk} border={P.risk}>not this counter</Tag2>
                                                                        </Pop>
                                                                        <Pop x={510} y={165} p={after(S('N045'))} q={otcOut}>
                                                                                <svg width={1320} height={680} viewBox="0 0 1320 680">
                                                                                        {[[50, 50], [540, 20], [990, 200], [190, 420], [720, 510]].map(([x, y], i, a) => (
                                                                                                <g key={i}>
                                                                                                        {a.slice(i + 1).map(([x2, y2], j) => (
                                                                                                                <line key={j} x1={x + 140} y1={y + 66} x2={x2 + 140} y2={y2 + 66} stroke={P.usd} strokeWidth={5} strokeDasharray="12 10" opacity={p('N045', 2, 24)} />
                                                                                                        ))}
                                                                                                </g>
                                                                                        ))}
                                                                                        {[[50, 50, 'bank'], [540, 20, 'bank'], [990, 200, 'dealer'], [190, 420, 'bank'], [720, 510, 'dealer']].map(([x, y, t], i) => (
                                                                                                <g key={i} transform={`translate(${x},${y})`}>
                                                                                                        <rect width={280} height={132} rx={24} fill={P.card} stroke={P.gold} strokeWidth={6} />
                                                                                                        <text x={140} y={86} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 58, fill: P.ink}}>{t as string}</text>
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
                                                                                glow={glowOf(f, ['india'], S('N048'), E('N048'))}
                                                                        />
                                                                        <Pop x={960} y={590} p={p('N048', 0)} center>
                                                                                <InfoCard title="INDIA · NORMAL HOURS" w={980} size={48}>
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
                                                                ['central bank', at('N049', 'central', 0.5)],
                                                                ['banks', at('N049', 'banks', 0.5)],
                                                                ['companies', at('N049', 'companies', 0.5)],
                                                                ['investors and funds', at('N049', 'investors', 0.5)],
                                                                ['brokers', at('N049', 'brokers', 0.5)],
                                                                ['individuals', at('N049', 'individuals', 0.5)],
                                                        ];
                                                        const motives: [string, number, string][] = [
                                                                ['trade', at('N052', 'trade', 0.5), 'trade'],
                                                                ['investment', at('N052', 'invest', 0.5), 'investment'],
                                                                ['hedging', at('N052', 'protect', 0.5), 'hedging'],
                                                                ['speculation', at('N052', 'bet', 0.5), 'speculation'],
                                                                ['arbitrage', at('N052', 'price', 0.5), 'arbitrage'],
                                                        ];
                                                        return (
                                                                <>
                                                                        {/* N049: 6 players revealed one by one */}
                                                                        <Pop x={160} y={200} p={p('N049', 0)} q={listOut}><Tag2 size={48} color={P.ink} border={P.soft} glow={glowOf(f, ['who', 'six'], S('N049'), E('N049'))}>WHO TRADES (6 PLAYERS)</Tag2></Pop>
                                                                        {players.map(([t, tf], i) => (
                                                                                <Pop key={t} x={160 + (i % 3) * 540} y={280 + Math.floor(i / 3) * 110} p={ap(f, tf, 14)} q={listOut}>
                                                                                        <Tag2 size={48}>{t}</Tag2>
                                                                                </Pop>
                                                                        ))}
































































                                                                        {/* N052: 5 motives revealed one by one as spoken (fixes 08:56.1 freeze) */}
                                                                        <Pop x={160} y={540} p={p('N052', 0)} q={listOut}><Tag2 size={48} color={P.ink} border={P.soft}>WHY THEY TRADE (5 MOTIVES)</Tag2></Pop>
                                                                        {motives.map(([t, tf, gk], i) => (
                                                                                <Pop key={t} x={160 + i * 330} y={625} p={ap(f, tf, 14)} q={listOut}>
                                                                                        <Tag2 size={48} bg={i >= 2 ? P.q : P.card} glow={glowOf(f, [gk], sk('N052', 6), E('N052'))}>{t}</Tag2>
                                                                                </Pop>
                                                                        ))}
































































                                                                        {/* N053–N055: hedging vs speculation + pause drill */}
                                                                        <Pop x={180} y={320} p={after(S('N053'))}>
                                                                                <InfoCard title="HEDGING" w={720} size={48} glow={glowOf(f, ['hedging'], S('N055'), E('N055'))}>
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
                                                                                <InfoCard title="SPECULATION" w={720} size={48}>
                                                                                        speculation = bet on a move
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={960} y={580} p={p('N054', 0)} center>
                                                                                <InfoCard w={1020} size={48} tone={f >= S('N055') ? 'ok' : 'plain'} glow={glowOf(f, ['fixes', 'hedging', 'speculation'], S('N054'), E('N054'))}>
                                                                                        pay $ in 3 months ·{' '}
                                                                                        <span style={{opacity: ap(f, at('N054', 'fixes', 0.5), 14)}}>rate fixed today</span>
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
                                                                                <Pop x={150} y={390} p={ap(f, at('N056', 'buying', 0.5), 16)}>
                                                                                        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
                                                                                                <InfoCard title="CENTRE A" w={290} size={48}>{(85.2 + 0.05 * close).toFixed(2)}</InfoCard>
                                                                                                <svg width={150} height={56}><path d="M10 28 H124" stroke={P.ink} strokeWidth={7} /><path d="M114 10 L144 28 L114 46 Z" fill={P.ink} /></svg>
                                                                                                <InfoCard title="CENTRE B" w={290} size={48}>{(85.3 - 0.05 * close).toFixed(2)}</InfoCard>
                                                                                        </div>
                                                                                        <div style={{marginTop: 18, opacity: ap(f, at('N057', 'two', 0.5), 14)}}><Tag2 size={48} glow={glowOf(f, ['two', 'cheap'], S('N057'), E('N057'))}>simple: 2 (centres or currencies)</Tag2></div>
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
                                                                                        <Tag2 size={48}>compound: 3 or more</Tag2>
                                                                                </Pop>
                                                                                <Pop x={150} y={710} p={p('N057', 3)}><Tag2 size={48} bg="#D4AF37">gap closes → prices stay close</Tag2></Pop>
                                                                        </div>
































































                                                                        {/* N058–N059: Two floors */}
                                                                        <Pop x={180} y={195} p={after(S('N058'))} q={tierOut}>
                                                                                <InfoCard title="UPPER TIER · WHOLESALE" w={1560} size={64} style={{padding: '32px 44px'}}>interbank · bank ↔ bank · wholesale</InfoCard>
                                                                        </Pop>
                                                                        <Pop x={180} y={565} p={p('N059', 0)} q={tierOut}>
                                                                                <InfoCard title="LOWER TIER" w={1560} size={64} style={{padding: '32px 44px'}}>merchant · bank ↔ any customer</InfoCard>
                                                                        </Pop>
                                                                        <Pop x={720} y={430} p={p('N059', 2)} q={tierOut}>
                                                                                <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                                                                                        <svg width={54} height={92}><path d="M27 0 V70" stroke={P.ink} strokeWidth={8} /><path d="M9 62 L27 90 L45 62 Z" fill={P.ink} /></svg>
                                                                                        <Tag2 size={48} bg="#D4AF37">+ margin → counter board</Tag2>
                                                                                </div>
                                                                        </Pop>
































































                                                                        {/* N060–N062: 2-question check */}
                                                                        <Pop x={180} y={320} p={after(S('N060'))} q={out(S('N063'))}>
                                                                                <div style={{width: 1560, display: 'flex', flexDirection: 'column', gap: 26}}>
                                                                                        <Tag2 size={48} color={P.qInk} bg={P.gold}>CHECK · 2 QUESTIONS</Tag2>
                                                                                        <CheckRow num="Q1" q="₹ → $ → € → ₹ for a profit: simple or compound?" ans="✓ compound" p={p('N060', 1)} ansP={p('N061', 0)} />
                                                                                        <CheckRow num="Q2" q="Your branch sells $ to a student: interbank or merchant?" ans="✓ merchant" p={p('N061', 2)} ansP={p('N062', 0)} glow={glowOf(f, ['interbank', 'merchant'], S('N061'), E('N061'))} />
                                                                                </div>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N060') - 6} to={H('N060') + 4} q="₹→$→€→₹: simple or compound?" timerFrom={E('N060')} timerFrames={by.N060.hold} />
                                                                        <PauseCard top f={f} from={E('N061') - 6} to={H('N061') + 4} q="Branch sells $ to student: which floor?" timerFrom={E('N061')} timerFrames={by.N061.hold} />
































































                                                                        {/* N063: pulse "+ margin" then map node 2 */}
                                                                        <Pop x={960} y={390} p={after(S('N063'))} q={1 - mapO} center>
                                                                                <InfoCard tone="ink" w={1180} size={48} glow={glowOf(f, ['margin', 'interbank'], S('N063'), E('N063'))}>
                                                                                        counter rate = interbank rate + margin
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Full o={mapO}>
                                                                                <GrowMap {...MAP} shown={2} newFrom={1} p={tw(f, sk('N063', 1), sk('N063', 1) + 40)} lit={1} />
                                                                                <div style={{position: 'absolute', left: 80, top: 112}}><Tag2 size={48} color={P.qInk} bg={P.ok} border={P.ok}>✓ chapter 2</Tag2></div>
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
                                                                <Pop x={960} y={295} p={p('N064', 0)} q={out(S('N066'))} center>
                                                                        <Tag2 size={48} bg="#D4AF37">3 · When does the money actually move?</Tag2>
                                                                </Pop>
                                                                <div style={{opacity: after(S('N066'))}}><Counter x={100} y={185} board="SPOT" boardP={p('N066', 2)} boardGlow={glowOf(f, ['spot'], S('N066'), E('N066'))} customerLabel="exporter" /></div>
                                                                                                                                <Pop x={1120} y={135} p={p('N066', 1)}>
                                                                                                                                        <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
                                                                                                                                                <Tag2 size={48} bg="#D4AF37">Fri · spot</Tag2>
                                                                                                                                                <div style={{opacity: ap(f, at('N067', 'salaries', 0.5), 14)}}><Tag2 size={48} glow={glowOf(f, ['monday'], S('N067'), E('N067'))}>Mon?</Tag2></div>
                                                                                                                                                <div style={{opacity: ap(f, at('N067', 'tuesday', 0.5), 14)}}><Tag2 size={48} glow={glowOf(f, ['tuesday'], S('N067'), E('N067'))}>Tue?</Tag2></div>
                                                                                                                                        </div>
                                                                                                                                </Pop>
                                                                                                                                <Speech x={1120} y={295} w={640} p={p('N067', 0)} tail="right">
                                                                        When do the rupees reach me?
                                                                        <div style={{fontSize: 48, marginTop: 6, opacity: ap(f, at('N067', 'salaries', 0.5), 14)}}>I pay salaries on Monday!</div>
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
                                                                                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48}}>value date</span>
                                                                                                <StrokeMark kind="box" x={0} y={0} w={214} h={56} p={p('N069', 0, 20)} />
                                                                                        </div>
                                                                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink}}>= money changes hands</span>
                                                                                        <div style={{opacity: p('N070', 0)}}>
                                                                                                <Tag2 size={48} bg="#D4AF37" color={P.ink} border={P.ink} glow={glowOf(f, ['fedai', 'body', 'dealers', 'rules'], S('N070'), E('N070'))}>FEDAI · banks' association · forex rules</Tag2>
                                                                                        </div>
                                                                                </div>
                                                                        </Pop>
































































                                                                        {/* N068 preview banner (fixes 11:39.7 freeze) */}
                                                                        <Pop x={160} y={295} p={p('N068', 0)} q={out(S('N069'))}>
                                                                                <Tag2 size={48} bg="#D4AF37">4 words: each names the day the money moves</Tag2>
                                                                        </Pop>
                                                                        {/* Compact 40px progress pills + ONE big centered spotlight card for the active value date */}
                                                                        {(() => {
                                                                                const rungs = [
                                                                                        {k: 'T', name: 'CASH (ready)', sub: 'same day', intro: ap(f, at('N068', 'cash', 0.5), 14), active: f >= S('N070') && f < S('N071'), glow: glowOf(f, ['cash', 'ready'], S('N068'), E('N075'))},
                                                                                        {k: 'T+1', name: 'TOM', sub: 'next working day', intro: ap(f, at('N068', 'tom', 0.5), 14), active: f >= S('N071') && f < S('N072'), glow: glowOf(f, ['tom', 'tomorrow'], S('N068'), E('N075'))},
                                                                                        {k: 'T+2', name: 'SPOT', sub: '2nd working day', intro: ap(f, at('N068', 'spot', 0.5), 14), active: f >= S('N072') && f < S('N073'), glow: Math.max(glowOf(f, ['spot'], S('N068'), E('N075')), glowOf(f, ['spot'], S('N078'), E('N078')))},
                                                                                        {k: 'T+2+', name: 'FORWARD', sub: 'counted from spot', intro: ap(f, at('N068', 'forward', 0.5), 14), active: f >= S('N075') && f < S('N075a'), glow: glowOf(f, ['forward'], S('N068'), E('N075'))},
                                                                                ];
                                                                                const curRung = rungs.find((r) => r.active);
                                                                                return (
                                                                                        <>
                                                                                                <div style={{position: 'absolute', left: 160, top: 378, display: 'flex', gap: 18, opacity: fwdOut}}>
                                                                                                        {rungs.map((r, i) => (
                                                                                                                <div key={r.k} style={{padding: '10px 24px', borderRadius: 16, border: `4px solid ${P.ink}`, background: r.active || (i === 2 && f >= S('N072') && f < S('N075')) ? P.gold : r.glow > 0.15 ? '#203764' : P.card, color: r.active || (i === 2 && f >= S('N072') && f < S('N075')) ? P.qInk : P.ink, opacity: r.active || r.glow > 0.15 ? 1 : Math.max(0.35 * r.intro, 0.35), fontFamily: FT.sans, fontWeight: 700, fontSize: 48, boxShadow: `5px 5px 0 rgba(31,42,55,0.12), 0 0 0 ${10 * r.glow}px rgba(242,179,61,${0.8 * r.glow})`}}>
                                                                                                                        {r.k} · {r.name.split(' ')[0]}
                                                                                                                </div>
                                                                                                        ))}
                                                                                                </div>
                                                                                                {[
                                                                                                         {k: 'T', name: 'CASH (ready)', sub: 'same day', a: S('N070'), b: S('N071'), tone: 'plain' as const, glow: rungs[0].glow},
                                                                                                         {k: 'T+1', name: 'TOM', sub: 'next working day', a: S('N071'), b: S('N072'), tone: 'plain' as const, glow: rungs[1].glow},
                                                                                                         {k: 'T+2', name: 'SPOT', sub: '2nd working day', a: S('N072'), b: S('N073'), tone: 'ink' as const, glow: rungs[2].glow},
                                                                                                 ].map((card) => {
                                                                                                         const op = envLocal(f, card.a - 6, card.b + 6, 14);
                                                                                                         if (op <= 0.01) return null;
                                                                                                         return (
                                                                                                                 <div key={card.k} style={{position: 'absolute', left: 960, top: 520, transform: 'translate(-50%, 0)', opacity: op}}>
                                                                                                                         <InfoCard title={`${card.k} · VALUE DATE`} tone={card.tone} w={1100} size={60} glow={card.glow}>
                                                                                                                                 <div style={{fontSize: 72, fontWeight: 700, color: card.k === 'T+2' ? P.gold : P.ink}}>{card.name}</div>
                                                                                                                                 <div style={{fontSize: 54, marginTop: 12, color: P.soft}}>{card.sub}</div>
                                                                                                                         </InfoCard>
                                                                                                                 </div>
                                                                                                         );
                                                                                                 })}
                                                                                        </>
                                                                                );
                                                                        })()}
































































                                                                        {/* N073–N074: Monday deal spot drill */}
                                                                        <WeekCal
                                                                                x={580} y={530} p={p('N073', 0)} q={monOut}
                                                                                days={[
                                                                                        {label: 'Mon', sub: 'deal day', p: p('N073', 0)},
                                                                                        {label: 'Tue', num: '1', p: p('N074', 2)},
                                                                                        {label: 'Wed', sub: 'SPOT = Wed', num: '2', spot: f >= sk('N074', 3) - 4, p: p('N074', 3)},
                                                                                ]}
                                                                        />
                                                                        <PauseCard top f={f} from={E('N073') - 6} to={H('N073') + 4} q="Monday deal: spot is which day?" timerFrom={E('N073')} timerFrames={by.N073.hold} />
































































                                                                        {/* N076–N078: SPOT = TODAY? struck + default quote */}
                                                                        <Pop x={240} y={535} p={after(S('N076'))} q={trapOut}>
                                                                                <InfoCard title="⚠ TRAP" tone="trap" w={720} size={48}>
                                                                                        <span style={{position: 'relative', display: 'inline-block'}}>
                                                                                                SPOT = TODAY?
                                                                                                <StrokeMark kind="strike" x={-4} y={4} w={310} h={46} p={p('N076', 2, 20)} color={P.risk} strokeWidth={9} />
                                                                                        </span>
                                                                                        <div style={{opacity: p('N076', 5), marginTop: 8}}>same day = cash · spot = 2nd working day</div>
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={1060} y={555} p={p('N078', 0)} q={trapOut}>
                                                                                <Tag2 size={48} bg="#D4AF37">default quote = spot</Tag2>
                                                                        </Pop>
































































                                                                        {/* N075: Forward counted from spot — progressive line reveal */}
                                                                        <Pop x={960} y={535} p={after(S('N075'))} q={fwdOut} center>
                                                                                <InfoCard w={1280} size={48}>
                                                                                        <div>Forward: fixes price today, settles beyond spot</div>
                                                                                        <div style={{opacity: ap(f, at('N075', 'counted', 0.5), 14), fontSize: 48, color: P.ink, marginTop: 6}}>counted from the spot date, not today</div>
                                                                                        <div style={{opacity: ap(f, at('N075', 'monday', 0.5), 14), marginTop: 6}}>
                                                                                                Mon deal → spot Wed{' '}
                                                                                                <span style={{opacity: ap(f, at('N075', 'month', 0.5), 14)}}>→ 1-month forward = 1 month after Wed</span>
                                                                                        </div>
                                                                                </InfoCard>
                                                                        </Pop>
































































                                                                        {/* N075a: Margin notebook with the 4 lines synced to exact words */}
                                                                        <MarginNotebook
                                                                                x={710} y={320} p={after(S('N075a'))}
                                                                                title="4 VALUE DATES · JOT DOWN"
                                                                                lines={[
                                                                                        {text: 'Cash · same day', p: ap(f, at('N075a', 'cash', 0.5), 14)},
                                                                                        {text: 'Tom · next working day', p: ap(f, at('N075a', 'tom', 0.5), 14)},
                                                                                        {text: 'Spot · 2nd working day', p: ap(f, at('N075a', 'spot', 0.5), 14)},
                                                                                        {text: 'Forward · beyond spot', p: ap(f, at('N075a', 'forward', 0.5), 14)},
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
                                                                                x={360} y={240} p={p('N079', 0)} q={friOut}
                                                                                days={[
                                                                                        {label: 'Fri', sub: 'deal', p: p('N079', 2)},
                                                                                        {label: 'Sat', sub: 'off', struck: 'grey', p: p('N079', 3)},
                                                                                        {label: 'Sun', sub: 'off', struck: 'grey', p: p('N079', 4)},
                                                                                        {label: 'Mon', num: '1', p: p('N079', 5)},
                                                                                        {label: 'Tue', sub: 'SPOT = Tue', num: '2', spot: f >= S('N081') - 4, p: p('N079', 6)},
                                                                                ]}
                                                                        />
                                                                        <Pop x={960} y={565} p={p('N079a', 0)} q={out(S('N080'))} center>
                                                                                <InfoCard title="SATURDAY RULE" tone="trap" w={1280} size={48}>
                                                                                        Saturday · not a forex working day · a few individual deals only (FEDAI 1.2) · never in the count
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={960} y={585} p={after(S('N080'))} q={friOut} center>
                                                                                <div style={{display: 'flex', gap: 36, alignItems: 'center'}}>
                                                                                        <div style={{position: 'relative'}}>
                                                                                                <Tag2 size={48}>Mon?</Tag2>
                                                                                                <StrokeMark kind="strike" x={-4} y={4} w={155} h={58} p={p('N081', 0, 20)} color={P.risk} strokeWidth={9} />
                                                                                        </div>
                                                                                        <Tag2 size={48} bg={f >= S('N081') ? P.ok : P.card} border={f >= S('N081') ? P.ok : P.cardEdge} color={f >= S('N081') ? P.qInk : P.ink}>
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
































































                                                                        {/* N083–N084: Thursday deal — full 5-day row shown unmarked so viewer can count */}
                                                                        <WeekCal
                                                                                x={360} y={370} p={after(S('N083'))} q={thuOut}
                                                                                days={[
                                                                                        {label: 'Thu', sub: 'deal'},
                                                                                        {label: 'Fri', num: f >= sk('N083', 2) ? '1' : undefined},
                                                                                        {label: 'Sat', sub: f >= S('N084') ? 'off' : undefined, struck: f >= S('N084') ? 'grey' : undefined},
                                                                                        {label: 'Sun', sub: f >= S('N084') ? 'off' : undefined, struck: f >= S('N084') ? 'grey' : undefined},
                                                                                        {label: 'Mon', sub: f >= S('N084') - 4 ? 'SPOT = Mon' : undefined, num: f >= S('N084') - 4 ? '2' : undefined, spot: f >= S('N084') - 4},
                                                                                ]}
                                                                        />
                                                                        <PauseCard top f={f} from={E('N083') - 6} to={H('N083') + 4} q="Thursday deal: spot is which day?" timerFrom={E('N083')} timerFrames={by.N083.hold} />
































































                                                                        {/* N089–N092: Harder one — Wednesday deal, Thursday holiday */}
                                                                        <Pop x={360} y={310} p={after(S('N089'))}><Tag2 size={48} color={P.qInk} bg={P.gold} glow={glowOf(f, ['which', 'day'], S('N089'), E('N089'))}>A HARDER ONE · WED DEAL, THU HOLIDAY</Tag2></Pop>
                                                                        <WeekCal
                                                                                x={250} y={400} p={after(S('N089'))}
                                                                                days={[
                                                                                        {label: 'Wed', sub: 'deal', p: ap(f, at('N089', 'wednesday', 0.5), 14)},
                                                                                        {label: 'Thu', sub: 'holiday', struck: 'red', p: ap(f, at('N089', 'thursday', 0.5), 14)},
                                                                                        {label: 'Fri', num: '1', p: ap(f, at('N092', 'friday', 0.5), 14)},
                                                                                        {label: 'Sat', sub: 'off', struck: 'grey', p: ap(f, at('N092', 'saturday', 0.5), 14)},
                                                                                        {label: 'Sun', sub: 'off', struck: 'grey', p: ap(f, at('N092', 'sunday', 0.5), 14)},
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
                                                                        <Pop x={960} y={185} p={p('N085', 1)} q={1 - mapO} center>
                                                                                <Tag2 size={48} style={{whiteSpace: 'nowrap'}}>merchant forward contract · fixed delivery date on a holiday</Tag2>
                                                                        </Pop>
                                                                        <Pop x={110} y={295} p={p('N085', 3)} q={1 - mapO}>
                                                                                <InfoCard title="KNOWN 3+ WORKING DAYS AHEAD" w={820} size={48}>
                                                                                        ← known 3+ working days → working day before
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={990} y={295} p={p('N086', 0)} q={1 - mapO}>
                                                                                <InfoCard title="SUDDEN HOLIDAY" w={820} size={48}>
                                                                                        sudden → next working day · FEDAI 1.4, 5.2
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={960} y={555} p={p('N086', 1)} q={1 - mapO} center>
                                                                                <InfoCard title="HOOK · FORWARD DELIVERY" tone="trap" w={1220} size={48} glow={Math.max(glowOf(f, ['holiday', 'month'], S('N087'), E('N087')), glowOf(f, ['early', 'sudden'], S('N093'), E('N093')))}>
                                                                                        known 3+ working days ahead →{' '}
                                                                                        <span style={{position: 'relative', display: 'inline-block'}}>
                                                                                                back
                                                                                                <StrokeMark kind="circle" x={-14} y={-8} w={118} h={62} p={p('N088', 1, 20)} color={P.ok} />
                                                                                        </span>{' '}
                                                                                        · sudden → forward
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={960} y={780} p={ap(f, at('N087', 'forward', 0.5), 14)} q={out(S('N088'))} center>
                                                                                <Tag2 size={48} bg="#D4AF37">
                                                                                        Example: forward due on a holiday
                                                                                        <span style={{opacity: ap(f, at('N087', 'announced', 0.5), 14)}}> · announced 1 month ago</span>
                                                                                </Tag2>
                                                                        </Pop>
                                                                        <Pop x={960} y={780} p={ap(f, at('N093', 'working', 0.5), 14)} q={1 - mapO} center>
                                                                                <Tag2 size={48} bg="#123B34" border={P.ok} color={P.ok}>working days only · spot = 2nd · early ← · sudden →</Tag2>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N087') - 6} to={H('N087') + 4} q="Holiday known a month ago: before or after?" timerFrom={E('N087')} timerFrames={by.N087.hold} />
                                                                        <Full o={mapO}>
                                                                                <GrowMap {...MAP} shown={3} newFrom={2} p={tw(f, sk('N093', 1), E('N093') - 10)} lit={2} />
                                                                                <div style={{position: 'absolute', left: 80, top: 112}}><Tag2 size={48} color={P.qInk} bg={P.ok} border={P.ok}>✓ chapter 3</Tag2></div>
                                                                                <div style={{position: 'absolute', left: 80, top: 202, display: 'flex', flexDirection: 'column', gap: 10}}>
                                                                                        <div style={{opacity: ap(f, at('N093', 'spot', 0.5), 14)}}><Tag2 size={48} bg="#D4AF37">spot = 2nd working day</Tag2></div>
                                                                                        <div style={{opacity: ap(f, at('N093', 'sudden', 0.5), 14)}}><Tag2 size={48} bg="#123B34" border={P.ok} color={P.ok}>early ← · sudden →</Tag2></div>
                                                                                </div>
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
                                                        const seesawO = p('N097', 0, 24) * (1 - led);
                                                        return (
                                                                <Camera f={f} a={S('N107')} b={E('N107')} zoom={1.14} ox={'50%'} oy={'46%'}>
                                                                        <Pop x={960} y={320} p={p('N094', 0)} q={out(S('N097'))} center>
                                                                                <Tag2 size={48} bg="#D4AF37" glow={glowOf(f, ['why', 'dearer'], S('N094'), E('N094'))}>4 · Why does the rate itself change?</Tag2>
                                                                        </Pop>
                                                                        <Receipt x={80} y={150} p={p('N094', 1)} q={out(S('N105'))} rate="85.65" when="today" s={0.68} />
                                                                        <div style={{position: 'absolute', inset: 0, opacity: seesawO, transform: `translate(0px, ${-25 * small}px)`, transformOrigin: '50% 300px'}}>
                                                                                <SeeSaw
                                                                                        x={460} y={240} tilt={tilt} itemsO={1 - small}
                                                                                        lp={ap(f, at('N097', 'side', 0.5), 16)} rp={ap(f, at('N098', 'side', 0.5), 16)}
                                                                                        li={ap(f, at('N097', 'importers', 0.5), 14) + ap(f, at('N097', 'students', 0.5), 14) + ap(f, at('N097', 'investors', 0.5), 14)}
                                                                                        ri={ap(f, at('N098', 'exporters', 0.5), 14) + ap(f, at('N098', 'families', 0.5), 14) + ap(f, at('N098', 'investors', 0.5), 14)}
                                                                                        leftItems={['importers', 'students', 'money going out']}
                                                                                        rightItems={['exporters', 'remittances', 'money coming in']}
                                                                                />
                                                                        </div>
                                                                        <Pop x={960} y={760} p={p('N099', 1)} q={out(S('N100'))} center><Tag2 size={48} color={P.risk} border={P.risk}>buyers &gt; sellers → ₹ weaker</Tag2></Pop>
                                                                        <Pop x={960} y={760} p={p('N100', 0)} q={out(S('N105'))} center>
                                                                                <div style={{display: 'flex', gap: 24, alignItems: 'center'}}>
                                                                                        <Tag2 size={48} color={P.ok} border={P.ok}>sellers &gt; buyers → ₹ stronger</Tag2>
                                                                                        <div style={{opacity: p('N100', 2)}}><Tag2 size={48} bg="#D4AF37">direction, not size</Tag2></div>
                                                                                </div>
                                                                        </Pop>
































































                                                                        {/* N103–N104: Balance of Payments ledger + branch CA crossed */}
                                                                        <Ledger x={410} y={230} p={Math.min(p('N103', 1), out(S('N106')))} c1={p('N103', 2, 26)} c2={p('N104', 0, 26)} />
                                                                        <Pop x={720} y={620} p={Math.min(p('N104', 1), out(S('N106')))}>
                                                                                <div style={{position: 'relative', display: 'inline-block'}}>
                                                                                        <Tag2 size={48}>branch passbook · CA</Tag2>
                                                                                        <Cross x={0} y={0} w={390} h={60} p={p('N104', 1, 22)} />
                                                                                </div>
                                                                                <Hand size={82} style={{marginTop: 8}}>not this account!</Hand>
                                                                        </Pop>
































































                                                                        {/* N105 & N106–N109: Top selector strip + ONE big centered spotlight card per factor group */}
                                                                        {(() => {
                                                                                const groups = [
                                                                                        {
                                                                                                short: '1 · econ',
                                                                                                t: 'FUNDAMENTAL = ECONOMY',
                                                                                                active: f >= S('N106') && f < S('N108'),
                                                                                                glow: glowOf(f, ['fundamental', 'economy', 'deficit', 'rates', 'opposites'], S('N105'), E('N107')),
                                                                                                lines: [
                                                                                                        ['CAD: spend > earn → ₹ weaker', ap(f, at('N106', 'deficit', 0.5), 14)],
                                                                                                        ['rates ↑ → inflows → ₹ stronger', ap(f, at('N107', 'interest', 0.5), 14)],
                                                                                                        ['growth · FDI/FPI · stability ↑', ap(f, at('N107', 'growth', 0.5), 14)],
                                                                                                        ['opposites → weaker ₹', ap(f, at('N107', 'opposites', 0.5), 14)],
                                                                                                ] as [string, number][],
                                                                                        },
                                                                                        {
                                                                                                short: '2 · pipes',
                                                                                                t: 'TECHNICAL = PLUMBING',
                                                                                                active: f >= S('N108') && f < S('N109'),
                                                                                                glow: glowOf(f, ['technical', 'plumbing', 'controls', 'pipes', 'quiet'], S('N105'), E('N108')),
                                                                                                lines: [
                                                                                                        ['controls · capital limits', ap(f, at('N108', 'controls', 0.5), 14)],
                                                                                                        ['changes pipes, not earnings', ap(f, at('N108', 'pipes', 0.5), 14)],
                                                                                                        ["today's buyers vs sellers", ap(f, at('N108', 'balance', 0.5), 14)],
                                                                                                ] as [string, number][],
                                                                                        },
                                                                                        {
                                                                                                short: '3 · mood',
                                                                                                t: 'SPECULATIVE = MOOD',
                                                                                                active: f >= S('N109'),
                                                                                                glow: glowOf(f, ['speculative', 'mood', 'expect', 'buying'], S('N105'), E('N109')),
                                                                                                lines: [
                                                                                                        ["traders' expectations", ap(f, at('N109', 'expect', 0.5), 14)],
                                                                                                        ['expect $ up → buy now', ap(f, at('N109', 'buy', 0.5), 14)],
                                                                                                        ['buying pushes $ up', ap(f, at('N109', 'buying', 0.5), 14)],
                                                                                                ] as [string, number][],
                                                                                        },
                                                                                ];
                                                                                const showFactors = tw(f, sk('N105', 1) - 4, sk('N105', 1) + 12) * (1 - led);
                                                                                const activeIdx = groups.findIndex((g) => g.active);
                                                                                return showFactors > 0 ? (
                                                                                        <>
                                                                                                <div style={{position: 'absolute', left: 160, top: 470, display: 'flex', gap: 22, opacity: showFactors}}>
                                                                                                        {groups.map((g, i) => (
                                                                                                                <div key={g.short} style={{padding: '10px 26px', borderRadius: 16, border: `4px solid ${P.ink}`, background: g.active ? P.gold : g.glow > 0.15 ? '#203764' : P.card, color: g.active ? P.qInk : P.ink, opacity: g.active || activeIdx === -1 ? 1 : 0.4, fontFamily: FT.sans, fontWeight: 700, fontSize: 48, boxShadow: `5px 5px 0 rgba(31,42,55,0.12), 0 0 0 ${10 * g.glow}px rgba(242,179,61,${0.8 * g.glow})`}}>
                                                                                                                        {g.short}
                                                                                                                </div>
                                                                                                        ))}
                                                                                                </div>
                                                                                                {activeIdx >= 0 ? (
                                                                                                        <Pop x={160} y={560} p={showFactors}>
                                                                                                                <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
                                                                                                                        <InfoCard title={groups[activeIdx].t} w={activeIdx === 1 && f >= at('N108', 'quiet', 0.5) - 6 ? 1080 : 1560} size={48} glow={groups[activeIdx].glow} style={{padding: '16px 32px'}}>
                                                                                                                                {groups[activeIdx].lines.filter(([, op]) => op > 0.01).map(([txt, op]) => (
                                                                                                                                        <div key={txt} style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, marginTop: 6, opacity: op}}>{txt}</div>
                                                                                                                                ))}
                                                                                                                        </InfoCard>
                                                                                                                        {activeIdx === 1 && f >= at('N108', 'quiet', 0.5) - 6 ? <ThinOrderBook p={ap(f, at('N108', 'quiet', 0.5), 16)} /> : null}
                                                                                                                </div>
                                                                                                        </Pop>
                                                                                                ) : null}
                                                                                        </>
                                                                                ) : null;
                                                                        })()}
                                                                </Camera>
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
                                                                                <Pop x={960} y={670} p={ap(f, at('N110', 'inflation', 0.5), 14)} q={clOut} center>
                                                                                        <Tag2 size={48} bg="#D4AF37">higher inflation in India → prices rise faster</Tag2>
                                                                                </Pop>
                                                                        </AbsoluteFill>
                                                                        <PauseCard top f={f} from={E('N110') - 6} to={H('N110') + 4} q="Higher inflation in India: ₹ stronger or weaker?" timerFrom={E('N110')} timerFrames={by.N110.hold} />
































































                                                                        {/* N111–N112: enlarged PPP baskets + separated coins (zero overlap with USA · 110) */}
                                                                        <Pop x={90} y={210} p={after(sk('N111', 1))} q={baskOut}>
                                                                                <div style={{display: 'flex', gap: 60}}>
                                                                                        {[['India', 100 + 30 * ppp], ['USA', 100 + 10 * ppp]].map(([n, v]) => (
                                                                                                <div key={n as string} style={{textAlign: 'center'}}>
                                                                                                        <svg width={360} height={240} viewBox="0 0 300 200">
                                                                                                                <path d="M30 80 H270 L240 190 H60 Z" fill={P.box} stroke={P.ink} strokeWidth={4} />
                                                                                                                <path d="M80 80 Q150 0 220 80" fill="none" stroke={P.ink} strokeWidth={5} />
                                                                                                        </svg>
                                                                                                        <div style={{marginTop: 10}}><Tag2 size={50}>{n} · {Math.round(v as number)}</Tag2></div>
                                                                                                </div>
                                                                                        ))}
                                                                                </div>
                                                                                <div style={{...sans(48, P.ink), marginTop: 22}}>same basket · India's price grows faster</div>
                                                                        </Pop>
                                                                        <Pop x={1050} y={245} p={p('N111', 2)} q={baskOut}>
                                                                                <div style={{display: 'flex', alignItems: 'center', gap: 44}}>
                                                                                        <Coin sym="₹" s={1.6 - 0.3 * tw(f, at('N111', 'worth', 0.5), at('N111', 'worth', 0.5) + 40)} />
                                                                                        <Coin sym="$" s={1.6} tint={P.usd} />
                                                                                </div>
                                                                                <div style={{...sans(48, P.ink), marginTop: 28, maxWidth: 740, lineHeight: 1.25}}>each ₹ buys less → worth less vs $</div>
                                                                        </Pop>
                                                                        <Pop x={960} y={725} p={p('N112', 0)} q={baskOut} center>
                                                                                <Tag2 size={48} bg="#D4AF37" glow={glowOf(f, ['idea', 'purchasing'], S('N112'), E('N112'))}>Purchasing Power Parity (PPP) · idea only today</Tag2>
                                                                        </Pop>
































































                                                                        {/* N117–N118: Q1 see-saw */}
                                                                        <Pop x={220} y={310} p={after(S('N117'))} q={q1Out}>
                                                                                <div style={{width: 1480, display: 'flex', flexDirection: 'column', gap: 20}}>
                                                                                        <Tag2 size={48} color={P.qInk} bg={P.gold} glow={glowOf(f, ['which', 'strengthens'], S('N117'), E('N117'))}>SEE-SAW CHECK · WHICH STRENGTHENS THE ₹?</Tag2>
                                                                                        <CheckRow num="1" q="A bigger current account deficit" ans="✗ weakens" ok={false} p={p('N117', 2)} ansP={p('N118', 1)} />
                                                                                        <CheckRow num="2" q="Higher inflation in India than in the US" ans="✗ weakens" ok={false} p={p('N117', 3)} ansP={p('N118', 1)} />
                                                                                        <CheckRow num="3" q="More foreign investment coming in" ans="✓ strengthens" p={p('N117', 4)} ansP={p('N118', 0)} />
                                                                                </div>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N117') - 6} to={H('N117') + 4} q="Which of these strengthens the rupee?" timerFrom={E('N117')} timerFrames={by.N117.hold} />
































































                                                                        {/* N119–N120: Q2 twist */}
                                                                        <Pop x={220} y={310} p={after(S('N119'))} q={q2Out}>
                                                                                <div style={{width: 1480, display: 'flex', flexDirection: 'column', gap: 20}}>
                                                                                        <Tag2 size={48} color={P.qInk} bg={P.gold}>TWIST · WHICH DOES NOT MOVE USD/INR?</Tag2>
                                                                                        <CheckRow num="1" q="India's inflation" ans="moves USD/INR" ok={false} p={p('N119', 2)} ansP={p('N120', 1)} />
                                                                                        <CheckRow num="2" q="US interest rates" ans="moves USD/INR" ok={false} p={p('N119', 3)} ansP={p('N120', 1)} />
                                                                                        <CheckRow num="3" q="Japan's rainfall" ans="✓ not a factor" p={p('N119', 4)} ansP={p('N120', 0)} />
                                                                                </div>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N119') - 6} to={H('N119') + 4} q="Which does NOT move USD/INR?" timerFrom={E('N119')} timerFrames={by.N119.hold} />
































































                                                                        {/* N121–N122: Q3 factor group */}
                                                                        <Pop x={220} y={310} p={after(S('N121'))}>
                                                                                <div style={{width: 1480, display: 'flex', flexDirection: 'column', gap: 24}}>
                                                                                        <Tag2 size={48} color={P.qInk} bg={P.gold}>WHICH GROUP?</Tag2>
                                                                                        <CheckRow num="Q3" q="A government limit on how much money can flow out" ans="✓ technical" p={p('N121', 1)} ansP={p('N122', 0)} glow={glowOf(f, ['fundamental', 'technical', 'speculative'], S('N121'), E('N121'))} />
                                                                                        <div style={{display: 'flex', gap: 28, marginTop: 12}}>
                                                                                                <Tag2 size={48}>fundamental (economy)</Tag2>
                                                                                                <Tag2 size={48} glow={glowOf(f, ['technical', 'plumbing'], S('N122'), E('N122'))} bg={f >= S('N122') ? P.q : P.card}>technical (plumbing)</Tag2>
                                                                                                <Tag2 size={48}>speculative (mood)</Tag2>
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
                                                        const mapO = Math.min(tw(f, at('N123', 'discount', 0.5) - 14, at('N123', 'discount', 0.5) + 18), 1 - tw(f, S('N124') - 26, S('N124') + 4));
                                                        return (
                                                                <>
                                                                        {/* N112a–N112c: progressive intro, jars, 3 steps, key strip */}
                                                                        <div style={{opacity: parOut}}>
                                                                                <Pop x={160} y={240} p={p('N112a', 0)} q={out(at('N112a', 'round', 0.5))}>
                                                                                        <InfoCard title="INTEREST RATES & THE FORWARD RATE" w={1600} size={60} style={{padding: '32px 44px'}}>
                                                                                                <div style={{opacity: ap(f, at('N112a', 'later', 0.5), 14)}}>Interest rates also set the price for a later date (the forward rate)</div>
                                                                                                <div style={{opacity: ap(f, at('N112a', 'short', 0.5), 14), marginTop: 18, color: P.ink}}>Short version: extra interest one currency pays is taken back in its forward rate</div>
                                                                                        </InfoCard>
                                                                                </Pop>
                                                                                <Pop x={160} y={165} p={ap(f, at('N112a', 'today', 0.5, 2), 14)}>
                                                                                        <div style={{display: 'flex', gap: 24, alignItems: 'center'}}>
                                                                                                <Tag2 size={48}>today ₹85 | 1 year</Tag2>
                                                                                                <div style={{opacity: ap(f, at('N112a', '7', 0.5), 14)}}><Tag2 size={48} bg="#D4AF37">₹ 7%</Tag2></div>
                                                                                                <div style={{opacity: ap(f, at('N112a', 'deposits', 0.5, 2), 14)}}><Tag2 size={48} bg={P.usd} color={P.qInk} border={P.usd}>$ 4%</Tag2></div>
                                                                                                <Tag2 size={48} color={P.ink} border={P.soft}>illustrative</Tag2>
                                                                                        </div>
                                                                                </Pop>
                                                                                <Pop x={140} y={260} p={p('N112b', 0)}>
                                                                                        <InfoCard title="3-STEP ROUND TRIP" w={1060} size={48} style={{padding: '18px 30px'}}>
                                                                                                <div style={{opacity: ap(f, at('N112b', 'one', 0.5), 14)}}>1. $ → ₹ today</div>
                                                                                                <div style={{opacity: ap(f, at('N112b', 'two', 0.5), 14), marginTop: 6}}>2. earn 7% not 4%</div>
                                                                                                <div style={{opacity: ap(f, at('N112b', 'three', 0.5, 2), 14), marginTop: 6}}>3. back to $ at the forward booked today</div>
                                                                                        </InfoCard>
                                                                                </Pop>
                                                                                <Pop x={1240} y={265} p={p('N112b', 4)}>
                                                                                        <div style={{position: 'relative'}}>
                                                                                                <InfoCard title="IF FORWARD = 85" tone="trap" w={580} size={48}>
                                                                                                        +3% free <span style={{color: P.risk}}>?</span>
                                                                                                </InfoCard>
                                                                                                <Cross x={40} y={55} w={500} h={95} p={ap(f, at('N112c', 'free', 0.5), 20)} />
                                                                                        </div>
                                                                                </Pop>
                                                                                <Pop x={140} y={655} p={p('N112c', 1)}>
                                                                                        <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
                                                                                                <Tag2 size={48} bg="#D4AF37">forward ≈ ₹87.45 (illustration)</Tag2>
                                                                                                <KeyStrip keys={['85', '×', '1.07', '=', '÷', '1.04', '=']} result="87.45" p={ap(f, at('N112c', 'half', 0.5), 18)} />
                                                                                        </div>
                                                                                </Pop>
                                                                        </div>
































































                                                                        {/* N112d: premium flip & rule card */}
                                                                        <Pop x={960} y={220} p={after(S('N112d'))} q={ruleOut} center>
                                                                                <InfoCard w={1220} size={48}>
                                                                                        87.5 &gt; 85 → premium?
                                                                                        <div style={{opacity: p('N112d', 2), color: P.ink, fontSize: 48, marginTop: 10}}>
                                                                                                more ₹ per $ = each ₹ worth less later
                                                                                        </div>
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={960} y={470} p={p('N112d', 3)} q={ruleOut} center>
                                                                                <InfoCard title="INTEREST RATE PARITY" tone="ink" w={1260} size={48}>
                                                                                        higher interest → forward{' '}
                                                                                        <span style={{position: 'relative', display: 'inline-block', color: P.gold}}>
                                                                                                DISCOUNT
                                                                                                <StrokeMark kind="circle" x={-10} y={-8} w={258} h={66} p={p('N112d', 3, 20)} color={P.gold} />
                                                                                        </span>
                                                                                        <div style={{opacity: ap(f, at('N112d', 'fetches', 0.5), 14), fontSize: 48, marginTop: 10}}>₹ forward discount · $ forward premium</div>
                                                                                </InfoCard>
                                                                        </Pop>
































































                                                                        {/* N112e–N112f: side-by-side thumbnails */}
                                                                        <Pop x={180} y={340} p={after(S('N112e'))} q={out(S('N123'))}>
                                                                                <InfoCard title="THE SEE-SAW · TODAY'S RATE" w={720} size={48} tone={f >= sk('N112f', 1) ? 'ok' : 'plain'}>
                                                                                        {f >= sk('N112f', 1) ? 'today: money in → stronger ₹' : 'today: stronger or weaker?'}
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={1020} y={340} p={after(S('N112e'))} q={out(S('N123'))}>
                                                                                <InfoCard title="PARITY · FORWARD RATE" w={720} size={48} tone={f >= sk('N112f', 2) ? 'ok' : 'plain'}>
                                                                                        {f >= sk('N112f', 2) ? 'forward: discount' : 'later date: premium or discount?'}
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N112e') - 6} to={H('N112e') + 4} q="Higher ₹ interest: stronger or weaker?" timerFrom={E('N112e')} timerFrames={by.N112e.hold} />
































































                                                                        {/* N123: pulse then map node 4 */}
                                                                        <Pop x={960} y={270} p={after(S('N123'))} q={1 - mapO} center>
                                                                                <InfoCard tone="ink" w={1540} size={64} style={{padding: '38px 50px'}} glow={glowOf(f, ['more', 'seesaw', 'weaker', 'discount'], S('N123'), E('N123'))}>
                                                                                        <div>more ₹ per $ = weaker ₹</div>
                                                                                        <div style={{opacity: ap(f, at('N123', 'seesaw', 0.5), 14), marginTop: 18}}>see-saw = direction · higher interest → forward discount</div>
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Full o={mapO}>
                                                                                <GrowMap {...MAP} shown={4} newFrom={3} p={tw(f, at('N123', 'discount', 0.5), at('N123', 'discount', 0.5) + 40)} lit={3} />
                                                                                <div style={{position: 'absolute', left: 80, top: 112}}><Tag2 size={48} color={P.qInk} bg={P.ok} border={P.ok}>✓ chapter 4</Tag2></div>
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
                                                                <Camera f={f} a={S('N130')} b={E('N130')} zoom={1.12} ox={'50%'} oy={'46%'}>
                                                                        {/* N124 intro banner (fixes 22:19.3 empty-board freeze) */}
                                                                        <Pop x={960} y={330} p={ap(f, sk('N124', 0) + 10, 22)} q={out(S('N126'))} center>
                                                                                <InfoCard title="5 · WHO SETS THE RATE IN INDIA?" tone="ink" w={1220} size={48}>
                                                                                        <div>Answering our customer's real question</div>
                                                                                        <div style={{opacity: ap(f, at('N124', 'three', 0.5), 14), fontSize: 48, color: P.gold, marginTop: 14}}>
                                                                                                First: 3 exchange-rate systems a country can choose
                                                                                        </div>
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        {/* N126–N127: One big centered regime card at a time, finished ones dimmed above */}
                                                                        {(() => {
                                                                                const regs = [
                                                                                        {t: 'FIXED', s: 'set officially, held', pp: p('N126', 0), active: f >= sk('N126', 0) && f < sk('N126', 1)},
                                                                                        {t: 'FLOATING', s: 'market only', pp: p('N126', 1), active: f >= sk('N126', 1) && f < S('N127')},
                                                                                        {t: 'MANAGED FLOAT', s: 'market sets · central bank smooths · no target', pp: p('N127', 0), active: f >= S('N127')},
                                                                                ];
                                                                                const curReg = regs.find((r) => r.active);
                                                                                const g2 = glowOf(f, ['managed', 'market', 'keep', 'india'], S('N127'), E('N127'));
                                                                                return regOut > 0 ? (
                                                                                        <>
                                                                                                <div style={{position: 'absolute', left: 160, top: 230, display: 'flex', gap: 20, opacity: regOut}}>
                                                                                                        {regs.map((r) => (
                                                                                                                <div key={r.t} style={{padding: '10px 26px', borderRadius: 16, border: `4px solid ${P.ink}`, background: r.active ? P.gold : P.card, color: r.active ? P.qInk : P.ink, opacity: r.active ? 1 : r.pp * 0.4, fontFamily: FT.sans, fontWeight: 700, fontSize: 48}}>
                                                                                                                        {r.t}
                                                                                                                </div>
                                                                                                        ))}
                                                                                                </div>
                                                                                                {curReg ? (
                                                                                                        <Pop x={960} y={365} p={curReg.pp} q={regOut} center>
                                                                                                                <InfoCard title={curReg.t} tone={curReg.t === 'MANAGED FLOAT' ? 'trap' : 'plain'} w={1280} size={58} glow={curReg.t === 'MANAGED FLOAT' ? g2 : 0}>
                                                                                                                        {curReg.s}
                                                                                                                </InfoCard>
                                                                                                        </Pop>
                                                                                                ) : null}
                                                                                        </>
                                                                                ) : null;
                                                                        })()}
































































                                                                        {/* N128: devaluation vs depreciation vs appreciation */}
                                                                        <Pop x={180} y={320} p={after(S('N128'))} q={cmpOut}>
                                                                                <InfoCard title="FIXED RATE" w={720} size={48}>
                                                                                        devaluation ={' '}
                                                                                        <span style={{position: 'relative', display: 'inline-block'}}>
                                                                                                official
                                                                                                <StrokeMark kind="underline" x={0} y={42} w={132} h={14} p={p('N128', 1, 20)} />
                                                                                        </span>{' '}
                                                                                        cut
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={1000} y={320} p={p('N128', 2)} q={cmpOut}>
                                                                                <InfoCard title="FLOATING RATE" w={720} size={48}>
                                                                                        depreciation = market fall
                                                                                        <div style={{opacity: p('N128', 3), marginTop: 10}}>appreciation = market rise</div>
                                                                                </InfoCard>
                                                                        </Pop>
































































                                                                        {/* N130–N141: India's two-stretch road */}
                                                                        <RoadTwoStretch
                                                                                y={505}
                                                                                p={f >= S('N140') ? after(S('N140')) : after(S('N130')) * roadOut}
                                                                                revealed={f >= S('N140') ? 7 : roadRevealed}
                                                                                dimSteps={f >= S('N140') && f < S('N141') ? 1 : 0}
                                                                                circle1993={f >= S('N140') && f < S('N141') ? 0 : p('N137', 2, 22)}
                                                                                glow1993={glowOf(f, ['ninety', 'three', 'march'], S('N141'), E('N141'))}
                                                                        />
































































                                                                        {/* N133–N135: storm cloud + devaluation pause check */}
                                                                        <Pop x={220} y={175} p={p('N133', 0)} q={out(S('N136'))}>
                                                                                <InfoCard title="JUL 1991 CRISIS" tone="trap" w={540} size={48}>
                                                                                        devalued in 2 rounds · ≈ 18%
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={860} y={175} p={p('N134', 0)} q={out(S('N136'))}>
                                                                                <InfoCard title="COMPARE" w={720} size={48}>
                                                                                        devaluation ={' '}
                                                                                        <span style={{position: 'relative', display: 'inline-block'}}>
                                                                                                official
                                                                                                <StrokeMark kind="circle" x={-12} y={-6} w={136} h={54} p={p('N135', 0, 20)} color={P.ok} />
                                                                                        </span>{' '}
                                                                                        cut · depreciation = market fall
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N134') - 6} to={H('N134') + 4} q="1991 cut: devaluation or depreciation?" timerFrom={E('N134')} timerFrames={by.N134.hold} />
































































                                                                        {/* N136: LERMS 40/60 bar (cleanly spaced, zero overlap) */}
                                                                                                                                                <Pop x={960} y={175} p={ap(f, at('N136', 'lerms', 0.5), 14)} q={out(S('N137'))} center>
                                                                                                                                                        <Tag2 size={48} bg="#D4AF37" glow={glowOf(f, ['lerms', 'liberalized', 'dual'], S('N136'), E('N136'))}>LERMS · 1992 Dual Rate System</Tag2>
                                                                                                                                                </Pop>
                                                                                                                                                <Pop x={460} y={320} p={after(S('N136'))} q={out(S('N137'))}>
                                                                                                                                                        <div style={{display: 'flex', width: 1000, height: 96, border: `4px solid ${P.gold}`, borderRadius: 16, overflow: 'hidden', fontFamily: FT.sans, fontWeight: 800, fontSize: 48}}>
                                                                                                                                                                <div style={{width: '40%', background: P.gold, color: P.qInk, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ap(f, at('N136', 'dual', 0.5), 14)}}>40% official</div>
                                                                                                                                                                <div style={{width: '60%', background: P.card, color: P.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ap(f, at('N136', '60', 0.5), 14)}}>60% market</div>
                                                                                                                                                        </div>
                                                                                                                                                </Pop>
                                                                                                                                                <Pop x={960} y={485} p={ap(f, at('N136', 'today', 0.5), 14)} q={out(S('N137'))} center>
                                                                                <Tag2 size={48} bg="#D4AF37">Today: RBI sets no official rate</Tag2>
                                                                        </Pop>
































































                                                                        {/* N137b–N137c: Aug 1994 Article VIII & convertibility cards — large sequential beats */}
                                                                        <Pop x={960} y={240} p={p('N137c', 0)} q={out(sk('N137c', 1))} center>
                                                                                <InfoCard title="CURRENT ACCOUNT CONVERTIBLE" w={1220} size={50} glow={glowOf(f, ['rupees', 'dollars', 'trade', 'services', 'travel', 'permission'], S('N137c'), at('N137c', 'banned', 0.5))}>
                                                                                        <div>
                                                                                                ₹ → $ for{' '}
                                                                                                <span style={{opacity: ap(f, at('N137c', 'trade', 0.5), 12)}}>trade</span>
                                                                                                <span style={{opacity: ap(f, at('N137c', 'services', 0.5), 12)}}> · services</span>
                                                                                                <span style={{opacity: ap(f, at('N137c', 'travel', 0.5), 12)}}> · travel <span style={{color: P.ok}}>✓</span></span>
                                                                                        </div>
                                                                                        <div style={{opacity: ap(f, at('N137c', 'without', 0.5), 14), marginTop: 10, fontSize: 48}}>no special permission needed</div>
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={960} y={240} p={after(sk('N137c', 1))} q={out(sk('N137c', 2))} center>
                                                                                <InfoCard title="EXCEPTIONS" tone="trap" w={1220} size={50}>a few banned · a few need approval · a few capped</InfoCard>
                                                                        </Pop>
                                                                        <Pop x={960} y={240} p={after(sk('N137c', 2))} q={roadOut} center>
                                                                                <InfoCard title="CAPITAL ACCOUNT" w={920} size={52}>capital: limits</InfoCard>
                                                                        </Pop>
































































                                                                        {/* N137a: notebook jot — 7 individual steps synced to spoken words (fixes 25:36.3 freeze) */}
                                                                        <Pop x={160} y={300} p={after(S('N137a'))} q={out(S('N140'))}>
                                                                                <div style={{width: 1600, background: P.card, border: `4px solid ${P.ink}`, borderLeft: `14px solid ${P.roof}`, borderRadius: 16, padding: '18px 28px', boxShadow: '8px 8px 0 rgba(31,42,55,0.14)'}}>
                                                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, letterSpacing: 1, color: P.ink, borderBottom: `3px solid ${P.grid}`, paddingBottom: 8, marginBottom: 14}}>INDIA'S ROAD · JOT DOWN</div>
                                                                                        <div style={{display: 'flex', gap: 44}}>
                                                                                                <div style={{flex: 1}}>
                                                                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, opacity: ap(f, at('N137a', 'controlled', 0.5), 14)}}>CONTROLLED YEARS</div>
                                                                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, marginTop: 10, opacity: ap(f, at('N137a', 'par', 0.5), 14)}}>• par value (Bretton Woods)</div>
                                                                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, marginTop: 10, opacity: ap(f, at('N137a', 'sterling', 0.5), 14)}}>• 1971 · linked to £</div>
                                                                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, marginTop: 10, opacity: ap(f, at('N137a', 'basket', 0.5), 14)}}>• 1975 · basket peg</div>
                                                                                                </div>
                                                                                                <div style={{flex: 1}}>
                                                                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, opacity: ap(f, at('N137a', 'reform', 0.5), 14)}}>REFORM STEPS (1991–94)</div>
                                                                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, marginTop: 10, opacity: ap(f, at('N137a', 'devaluation', 0.5), 14)}}>• 1991 · devaluation</div>
                                                                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, marginTop: 10, opacity: ap(f, at('N137a', 'dual', 0.5), 14)}}>• 1992 · dual rate (40/60)</div>
                                                                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, marginTop: 10, opacity: ap(f, at('N137a', 'unified', 0.5), 14)}}>• 1993 · unified</div>
                                                                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, marginTop: 10, opacity: ap(f, at('N137a', 'convertible', 0.5), 14)}}>• 1994 · CA convertible</div>
                                                                                                </div>
                                                                                        </div>
                                                                                </div>
                                                                        </Pop>
                                                                        <Pop x={960} y={320} p={ap(f, at('N140', 'since', 0.5), 14)} q={out(S('N141'))} center>
                                                                                <Tag2 size={48} bg="#16264A">1991 · 1992 · 1993 · 1994</Tag2>
                                                                        </Pop>
                                                                        <Pop x={960} y={320} p={after(S('N141'))} center>
                                                                                <Tag2 size={48} bg="#123B34" border={P.ok} color={P.ok} glow={glowOf(f, ['ninety', 'three', 'march'], S('N141'), E('N141'))}>✓ March 1993 · unified (not 1991, not 1992)</Tag2>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N137a') - 6} to={H('N137a') + 4} q="Pause to jot India's road" timerFrom={E('N137a')} timerFrames={by.N137a.hold} />
                                                                        <PauseCard top f={f} from={E('N140') - 6} to={H('N140') + 4} q="Market-determined since which year?" timerFrom={E('N140')} timerFrames={by.N140.hold} />
                                                                </Camera>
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
                                                                                <Hand2 x={865} y={160} p={p('N142', 1, 24)} />
                                                                                <Pop x={1220} y={200} p={p('N142', 2)}>
                                                                                        <InfoCard title="RBI ANNUAL REPORT 2025-26" w={580} size={48}>
                                                                                                orderly · contain excessive volatility · no fixed target
                                                                                        </InfoCard>
                                                                                </Pop>
                                                                        </div>
































































                                                                        {/* N143a–N143c: FBIL (fixes 26:48.1 freeze) */}
                                                                        <Pop x={160} y={220} p={after(S('N143a'))}>
                                                                                <InfoCard title="NOTICE BOARD" tone="ink" w={620} size={48} glow={glowOf(f, ['reference', 'fbil'], S('N143a'), E('N143a'))}>FBIL reference rate</InfoCard>
                                                                        </Pop>
                                                                        <Pop x={880} y={185} p={p('N143b', 0)}>
                                                                                                                                                        <ClockBand x={0} y={0} p={1} slice={ap(f, at('N143b', '15', 0.5), 36)} />
                                                                                                                                                </Pop>
                                                                                                                                                <Pop x={880} y={465} p={ap(f, at('N143b', '15', 0.5), 14)}>
                                                                                                                                                        <div style={{maxWidth: 940}}><Tag2 size={48} bg="#D4AF37">random 15-min slice · 11.30–12.30</Tag2></div>
                                                                                                                                                </Pop>
                                                                                                                                                <Pop x={880} y={585} p={p('N143b', 1)}>
                                                                                                                                                        <div style={{maxWidth: 940}}><Tag2 size={48}>≈ 1.30 p.m. · Mumbai days · € £ ¥ cross</Tag2></div>
                                                                                                                                                </Pop>
                                                                        <Pop x={160} y={450} p={p('N143c', 0)}>
                                                                                <InfoCard title="REPORT SHEET" w={620} size={48} glow={glowOf(f, ['force', 'benchmark'], S('N143c'), E('N143c'))}>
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
                                                                                        <InfoCard tone="ok" w={1180} size={48}>
                                                                                                moves with the market · board = interbank + margin
                                                                                        </InfoCard>
                                                                                </Pop>
                                                                        </AbsoluteFill>
                                                                        <PauseCard top f={f} from={E('N149') - 6} to={H('N149') + 4} q="RBI fixes it, or each bank any rate?" timerFrom={E('N149')} timerFrames={by.N149.hold} />
































































                                                                        {/* N151–N152: customer returns, officer gives model answer */}
                                                                        <div style={{opacity: after(S('N151')) * (1 - mapO)}}>
                                                                                <Counter x={100} y={185} board="85.65" officerLabel="you (officer)" />
                                                                                                                                                <Speech x={1160} y={185} w={640} p={ap(f, at('N151', 'customer', 0.5), 14)} q={out(S('N152'))} tail="right">
                                                                                                                                                        Who changed it? <span style={{opacity: ap(f, at('N151', 'rbi', 0.5), 12)}}>RBI?</span>
                                                                                                                                                </Speech>
                                                                                                                                                <Pop x={1160} y={385} p={ap(f, at('N151', 'answer', 0.5), 14)} q={out(E('N151') - 6)}>
                                                                                                                                                        <Tag2 size={48} bg="#D4AF37">Answer out loud</Tag2>
                                                                                                                                                </Pop>
                                                                                                                                                <Speech x={1155} y={165} w={675} p={after(S('N152'))} tail="left">
                                                                                        The market rate has moved since yesterday, sir.
                                                                                        <div style={{fontSize: 48, marginTop: 8, opacity: p('N152', 2)}}>
                                                                                                RBI only calms wild swings.{' '}
                                                                                                <span style={{opacity: ap(f, at('N152', 'board', 0.5), 14)}}>Board = interbank + margin.</span>
                                                                                        </div>
                                                                                </Speech>
                                                                                <Pop x={960} y={185} p={ap(f, at('N153', 'sentence', 0.5), 14)} q={1 - mapO} center>
                                                                                        <Tag2 size={48} bg="#D4AF37">Market-determined since 1993 · RBI steadies, never fixes</Tag2>
                                                                                </Pop>
                                                                        </div>
                                                                        <PauseCard top f={f} from={E('N151') - 6} to={H('N151') + 4} q="Answer your customer in one line" timerFrom={E('N151')} timerFrames={by.N151.hold} />
































































                                                                        {/* N153: map node 5 */}
                                                                        <Full o={mapO}>
                                                                                <GrowMap {...MAP} shown={5} newFrom={4} p={tw(f, at('N153', 'steadies', 0.5), at('N153', 'steadies', 0.5) + 40)} lit={5} />
                                                                                <div style={{position: 'absolute', left: 80, top: 112}}><Tag2 size={48} color={P.qInk} bg={P.ok} border={P.ok}>✓ chapter 5</Tag2></div>
                                                                        </Full>
                                                                </>
                                                        );
                                                }}
                                        </Scene>
































































                                        {/* ================ SCENE 21 · Mixed Practice (N154–N159) ================ */}
                                        <Scene a={S('N154')} b={S('N160')}>
                                                {(f) => (
                                                        <>
                                                                <Pop x={80} y={208} p={p('N154', 0)}>
                                                                        <div style={{width: 1760, display: 'flex', flexDirection: 'column', gap: 6}}>
                                                                                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                                                                        <Tag2 size={48} color={P.qInk} bg={P.gold} pad="6px 20px" glow={glowOf(f, ['answer'], S('N154'), E('N154'))}>MIXED ROUND · 5 QUESTIONS</Tag2>
                                                                                        <div style={{opacity: ap(f, at('N159', 'score', 0.5), 14)}}><Tag2 size={48} bg="#D4AF37" pad="6px 20px" glow={glowOf(f, ['four', 'five', 'fewer', 'rewatch'], S('N159'), E('N159'))}>4–5: ready · fewer: rewatch tonight</Tag2></div>
                                                                                </div>
                                                                                <CheckRow showSlot num="1" q="TC worded in ₹, paid in $ — forex? Which pocket?" ans="✓ pocket 2 (₹ paper, FCY pay)" p={p('N154', 3)} ansP={p('N155', 0)} glow={Math.max(glowOf(f, ['which', 'pocket'], S('N154'), E('N154')), glowOf(f, ['pocket', 'rupee'], S('N155'), at('N155', 'two', 0.5, 2)))} />
                                                                                <CheckRow showSlot num="2" q="A deal on Friday, tom — which day?" ans="✓ Monday" p={ap(f, at('N155', 'friday', 0.5), 14)} ansP={p('N156', 0)} glow={glowOf(f, ['tom', 'monday'], S('N156'), at('N156', 'three', 0.5))} />
                                                                                <CheckRow showSlot num="3" q="LERMS, the dual rate — which year?" ans="✓ 1992 (unified 1993)" p={ap(f, at('N156', 'three', 0.5), 14)} ansP={p('N157', 0)} glow={glowOf(f, ['dual', 'which'], S('N156'), E('N156'))} />
                                                                                <CheckRow showSlot num="4" q="Jump in traders' expectations — which factor group?" ans="✓ speculative (mood)" p={p('N157', 3)} ansP={p('N158', 0)} glow={Math.max(glowOf(f, ['fundamental', 'speculative'], S('N157'), E('N157')), glowOf(f, ['mood'], S('N158'), at('N158', 'five', 0.5)))} />
                                                                                <CheckRow showSlot num="5" q="Higher ₹ interest: forward premium/discount? Today?" ans="✓ discount · lifts today" p={ap(f, at('N158', 'five', 0.5), 14)} ansP={p('N159', 0)} glow={Math.max(glowOf(f, ['premium', 'today'], S('N158'), E('N158')), glowOf(f, ['lifts', 'different'], S('N159'), E('N159')))} />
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
                                                                <Camera f={f} a={S('N159')} b={E('N159')} zoom={1.14} ox={'50%'} oy={'48%'}>
                                                                        {/* N160–N165: scaled GrowMap has full unobstructed space; branch prompts run in top-band W() notes */}
                                                                        <div style={{position: 'absolute', inset: 0, opacity: mapOut}}>
                                                                                <GrowMap centre={MAP.centre} branches={MAP.branches} shown={shown} newFrom={Math.max(0, shown - 1)} p={tw(f, from, from + 36)} lit={shown > 0 ? shown : 0} />
                                                                        </div>
                                                                        <Pop x={960} y={96} p={tw(f, S('N160'), S('N160') + 14)} q={out(E('N160') - 6)} center>
                                                                                <Tag2 size={48} bg="#D4AF37">Your turn · 5 branches</Tag2>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N160') - 6} to={H('N160') + 4} q="Branch 1: what is foreign exchange?" timerFrom={E('N160')} timerFrames={by.N160.hold} />
                                                                        <PauseCard top f={f} from={E('N161') - 6} to={H('N161') + 4} q="Branch 2: price and where traded?" timerFrom={E('N161')} timerFrames={by.N161.hold} />
                                                                        <PauseCard top f={f} from={E('N162') - 6} to={H('N162') + 4} q="Branch 3: the value dates?" timerFrom={E('N162')} timerFrames={by.N162.hold} />
                                                                        <PauseCard top f={f} from={E('N163') - 6} to={H('N163') + 4} q="Branch 4: what moves the rate?" timerFrom={E('N163')} timerFrames={by.N163.hold} />
                                                                        <PauseCard top f={f} from={E('N164') - 6} to={H('N164') + 4} q="Branch 5: who sets India's rate?" timerFrom={E('N164')} timerFrames={by.N164.hold} />
































































                                                                        {/* N166–N167: "you can now" list — revealed bullet by bullet */}
                                                                        <Pop x={960} y={290} p={after(S('N166'))} q={canOut} center>
                                                                                <InfoCard title="YOU CAN NOW" tone="ok" w={1280} size={48}>
                                                                                        <div>✓ define forex under FEMA</div>
                                                                                        <div style={{opacity: ap(f, at('N166', 'value', 0.5), 14), marginTop: 12}}>✓ name the value date of any deal</div>
                                                                                        <div style={{opacity: ap(f, at('N166', 'factors', 0.5), 14), marginTop: 12}}>✓ tell which factors push the rupee each way</div>
                                                                                        <div style={{opacity: p('N167', 0), marginTop: 12}}>✓ trace India's path · RBI and FBIL roles</div>
                                                                                </InfoCard>
                                                                        </Pop>
































































                                                                        {/* N168: homework — blank 5-branch frame visible from start of N168 through end */}
                                                                        <div style={{position: 'absolute', inset: 0, opacity: tw(f, S('N168') - 6, S('N168') + 8) * hwOut}}>
                                                                                <GrowMap centre={MAP.centre} branches={MAP.branches} shown={0} />
                                                                        </div>
































































                                                                        {/* N169: next class counter teaser — clean top pill + question card above lower counter group */}
                                                                        <div style={{opacity: after(S('N169')) * nextOut}}>
                                                                                <Pop x={1020} y={20} p={ap(f, at('N169', 'trips', 0.5), 14)}>
                                                                                        <Tag2 size={48} bg="#D4AF37" pad="6px 22px">next class · a common counter trap</Tag2>
                                                                                </Pop>
                                                                                <Pop x={960} y={102} p={p('N169', 2)} center>
                                                                                        <InfoCard tone="ink" w={1440} size={48} style={{padding: '14px 32px'}} glow={glowOf(f, ['buying', 'selling'], S('N169'), E('N169'))}>
                                                                                                At a forex counter, is the bank buying, or selling?
                                                                                        </InfoCard>
                                                                                </Pop>
                                                                                <Counter x={100} y={205} board="?" />
                                                                        </div>
































































                                                                        {/* N170: soft close with full 5-branch map clear of caption */}
                                                                        <div style={{position: 'absolute', inset: 0, opacity: after(S('N170'))}}>
                                                                                <GrowMap {...MAP} shown={5} lit={0} />
                                                                        </div>
                                                                </Camera>
                                                        );
                                                }}
                                        </Scene>
                                </AbsoluteFill>
                        ) : null}
                        {!layer || layer === 'notes' ? <CleanNotes f={f} /> : null}
                        {!layer || layer === 'caption' ? <Captions f={f} blueRanges={blueRanges} /> : null}
                        {!layer && voice ? <Audio src={staticFile(voice)} /> : null}
                </Root>
        );
};
