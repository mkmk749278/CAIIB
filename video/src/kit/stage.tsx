// Reusable CAIIB BFM 5-zone stage kit (Theme 5 dark slate-navy desk, r3 — full motion layer).
// Shared across all 79 lessons: Teacher Pen marks, 5 SVG picture parts, CarryOver, Zoom/Build,
// layout variants, and per-module accents. Lesson files pass content, marks, and beats only.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {FT} from './look';
import {L, Timeline, XF, makeFlow} from './flow';
import {tw} from '../theme';




export type {L, Timeline};
export {XF, makeFlow};




// Theme 5 dark slate-navy palette (high contrast on desktop and phone)
export const STAGE_P = {
        bg: '#0E1726',
        bgDeep: '#09111E',
        surface: '#152238',
        surface2: '#1C2C47',
        border: '#2D4263',
        borderSoft: '#223350',
        ink: '#F8FAFC',
        soft: '#CBD5E1',
        dim: '#94A3B8',
        buy: '#22C55E',
        buyBg: 'rgba(34, 197, 94, 0.14)',
        sell: '#F43F5E',
        sellBg: 'rgba(244, 63, 94, 0.14)',
        gold: '#F59E0B',
        goldBg: 'rgba(245, 158, 11, 0.16)',
        teal: '#14B8A6',
        tealBg: 'rgba(20, 184, 166, 0.15)',
        blue: '#38BDF8',
        blueBg: 'rgba(56, 189, 248, 0.14)',
        violet: '#A78BFA',
        violetBg: 'rgba(167, 139, 250, 0.14)',
        coral: '#FB7185',
        coralBg: 'rgba(251, 113, 133, 0.15)',
        white: '#FFFFFF',
};




export type ModuleKey = 'A' | 'B' | 'C' | 'D';
export const MODULE_ACCENT: Record<ModuleKey, {fg: string; bg: string}> = {
        A: {fg: STAGE_P.gold, bg: STAGE_P.goldBg},
        B: {fg: STAGE_P.teal, bg: STAGE_P.tealBg},
        C: {fg: STAGE_P.violet, bg: STAGE_P.violetBg},
        D: {fg: STAGE_P.coral, bg: STAGE_P.coralBg},
};




export const BLUE = {
        bg: '#10223D',
        surface: '#173054',
        border: '#355A8E',
};




export const Z = {
        safeX: 120,
        headerTop: 0,
        headerH: 80,
        notesTop: 80,
        notesH: 100,
        sceneTop: 180,
        sceneH: 614,
        sceneW: 1680,
        scenePadY: 24,
        cardMinH: 536,
        cardMaxH: 566,
        dockTop: 794,
        dockH: 136,
        captionTop: 930,
        captionH: 150,
};




export type LayerMode = 'all' | 'header' | 'notes' | 'scene' | 'dock' | 'caption';
export type Tone = 'buy' | 'sell' | 'gold' | 'blue' | 'violet' | 'neutral';
export type LayoutVariant = 'default' | 'split' | 'spotlight';




const EASE_OUT = Easing.out(Easing.cubic);




export const envFade = (f: number, a: number, b: number, fade = 14) =>
        Math.min(tw(f, a, a + fade), 1 - tw(f, b - fade, b));




const prog = (f: number, a: number, dur = 16) =>
        interpolate(f, [a, a + Math.max(1, dur)], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: EASE_OUT,
        });




export const fitFont = (text: string, base: number, maxChars: number, floor = 48): number => {
        const len = text.trim().length;
        if (len <= maxChars) return Math.max(floor, base);
        const scaled = Math.floor((base * maxChars) / len);
        return Math.max(floor, Math.min(base, scaled));
};




const rollRate = (val: string, p: number): string => {
        if (p >= 0.999) return val;
        const m = val.match(/^([^0-9]*)([0-9]+\.[0-9]+)(.*)$/);
        if (!m) return val;
        const dec = m[2].split('.')[1].length;
        const target = parseFloat(m[2]);
        const start = Math.max(0, target - 0.8);
        const cur = start + (target - start) * p;
        return `${m[1]}${cur.toFixed(dec)}${m[3]}`;
};




// Seeded deterministic pseudo-random wobble (-1..1) from string/index (fully deterministic seeded hash)
const wobble = (seed: number, salt: number): number => {
        let h = (seed * 2654435761 + salt * 1597334677) >>> 0;
        h = ((h ^ (h >>> 13)) * 1274126177) >>> 0;
        h = (h ^ (h >>> 16)) >>> 0;
        return ((h % 2001) / 1000) - 1;
};




const getBeatState = (f: number, beats?: number[]) => {
        if (!beats || beats.length === 0) {
                return {activeIdx: 0, pulse: 0, progress: 0, count: 0};
        }
        let activeIdx = -1;
        for (let i = 0; i < beats.length; i++) {
                if (f >= beats[i]) activeIdx = i;
        }
        const latest = activeIdx >= 0 ? beats[activeIdx] : -9999;
        const pulse = activeIdx >= 0 ? envFade(f, latest, latest + 26, 8) : 0;
        const progress = beats.length > 1 ? Math.max(0, activeIdx) / (beats.length - 1) : activeIdx >= 0 ? 1 : 0;
        return {activeIdx: Math.max(0, activeIdx), pulse, progress, count: beats.length};
};




const toneColors = (tone: Tone = 'neutral') => {
        switch (tone) {
                case 'buy':
                        return {fg: STAGE_P.buy, bg: STAGE_P.buyBg, border: STAGE_P.buy};
                case 'sell':
                        return {fg: STAGE_P.sell, bg: STAGE_P.sellBg, border: STAGE_P.sell};
                case 'gold':
                        return {fg: STAGE_P.gold, bg: STAGE_P.goldBg, border: STAGE_P.gold};
                case 'blue':
                        return {fg: STAGE_P.blue, bg: STAGE_P.blueBg, border: STAGE_P.blue};
                case 'violet':
                        return {fg: STAGE_P.violet, bg: STAGE_P.violetBg, border: STAGE_P.violet};
                default:
                        return {fg: STAGE_P.ink, bg: STAGE_P.surface2, border: STAGE_P.border};
        }
};




const BeatAccentBar: React.FC<{progress: number; pulse: number; color: string}> = ({progress, pulse, color}) => {
        const pct = Math.max(8, Math.min(100, Math.round((0.12 + 0.88 * progress) * 100)));
        return (
                <div
                        style={{
                                width: '100%',
                                height: 6,
                                borderRadius: 3,
                                background: STAGE_P.borderSoft,
                                overflow: 'hidden',
                                flexShrink: 0,
                        }}
                >
                        <div
                                style={{
                                        width: `${pct}%`,
                                        height: '100%',
                                        borderRadius: 3,
                                        background: color,
                                        opacity: 0.72 + 0.28 * pulse,
                                }}
                        />
                </div>
        );
};




const cardShell = (border: string, pad = '24px 34px'): React.CSSProperties => ({
        position: 'relative',
        width: '100%',
        minHeight: Z.cardMinH,
        maxHeight: Z.cardMaxH,
        boxSizing: 'border-box',
        padding: pad,
        borderRadius: 26,
        background: STAGE_P.surface,
        border: `3px solid ${border}`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
});




// ---------------------------------------------------------------------------
// TEACHER'S PEN LAYER (content-addressed, stroke-by-stroke SVG, seeded wobble)
// ---------------------------------------------------------------------------
export type PenKind = 'circle' | 'underline' | 'box' | 'arrow' | 'tick' | 'cross' | 'strike' | 'bracket';




export type PenMark = {
        at: number;
        target: string; // e.g. 'row:TT Selling' | 'row:0' | 'key:2' | 'col:1' | 'value:85.5054'
        toTarget?: string;
        kind: PenKind;
        label?: string;
        color?: string;
        dur?: number;
};




// Returns true when a row has a right-margin pen mark (tick/cross/bracket/arrow) so the row reserves clear gutter space
const hasMarginMark = (marks: PenMark[] | undefined, keys: string[]): boolean =>
        !!marks &&
        marks.some(
                (m) =>
                        keys.includes(m.target) &&
                        (m.kind === 'tick' || m.kind === 'cross' || m.kind === 'bracket' || m.kind === 'arrow'),
        );


// Inline pen ornament drawn cleanly around or beside a targeted row/value/key (never touching digits)
const RowPenMark: React.FC<{marks?: PenMark[]; keys: string[]; f: number}> = ({marks, keys, f}) => {
        if (!marks || marks.length === 0) return null;
        const matched = marks.filter((m) => keys.includes(m.target) && f >= m.at);
        if (matched.length === 0) return null;




        return (
                <>
                        {matched.map((m, idx) => {
                                const p = prog(f, m.at, m.dur ?? 16);
                                const col =
                                        m.color ??
                                        (m.kind === 'tick'
                                                ? STAGE_P.buy
                                                : m.kind === 'cross' || m.kind === 'strike'
                                                        ? STAGE_P.sell
                                                        : STAGE_P.gold);
                                const w1 = wobble(idx + 1, m.at) * 3;
                                const w2 = wobble(idx + 7, m.at + 3) * 3;




                                if (m.kind === 'underline') {
                                        const len = 1000;
                                        return (
                                                <svg
                                                        key={`${m.target}-${m.kind}-${idx}`}
                                                        viewBox="0 0 1000 16"
                                                        preserveAspectRatio="none"
                                                        style={{position: 'absolute', left: 16, right: 16, bottom: -6, height: 12, width: 'calc(100% - 32px)', pointerEvents: 'none'}}
                                                >
                                                        <path
                                                                d={`M 4 ${8 + w1} Q 500 ${12 + w2} 996 ${7 - w1}`}
                                                                fill="none"
                                                                stroke={col}
                                                                strokeWidth={6}
                                                                strokeLinecap="round"
                                                                strokeDasharray={len}
                                                                strokeDashoffset={len * (1 - p)}
                                                        />
                                                </svg>
                                        );
                                }




                                if (m.kind === 'circle' || m.kind === 'box') {
                                        // Padded outer ring around the entire row — never cuts across digits
                                        const len = 2400;
                                        const pathD =
                                                m.kind === 'circle'
                                                        ? `M 24 ${6 + w1} L 976 ${6 + w2} Q 996 6 996 50 Q 996 94 976 ${94 - w1} L 24 ${94 + w2} Q 4 94 4 50 Q 4 6 24 ${6 + w1}`
                                                        : `M 8 ${8 + w1} L 992 ${8 + w2} L 992 ${92 - w1} L 8 ${92 + w2} Z`;
                                        return (
                                                <svg
                                                        key={`${m.target}-${m.kind}-${idx}`}
                                                        viewBox="0 0 1000 100"
                                                        preserveAspectRatio="none"
                                                        style={{position: 'absolute', inset: -12, width: 'calc(100% + 24px)', height: 'calc(100% + 24px)', pointerEvents: 'none'}}
                                                >
                                                        <path
                                                                d={pathD}
                                                                fill="none"
                                                                stroke={col}
                                                                strokeWidth={5}
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeDasharray={len}
                                                                strokeDashoffset={len * (1 - p)}
                                                        />
                                                </svg>
                                        );
                                }




                                if (m.kind === 'strike') {
                                        const len = 1050;
                                        return (
                                                <svg
                                                        key={`${m.target}-${m.kind}-${idx}`}
                                                        viewBox="0 0 1000 100"
                                                        preserveAspectRatio="none"
                                                        style={{position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none'}}
                                                >
                                                        <path
                                                                d={`M 24 ${58 + w1} Q 500 ${46 + w2} 976 ${42 - w1}`}
                                                                fill="none"
                                                                stroke={col}
                                                                strokeWidth={7}
                                                                strokeLinecap="round"
                                                                strokeDasharray={len}
                                                                strokeDashoffset={len * (1 - p)}
                                                        />
                                                </svg>
                                        );
                                }




                                if (m.kind === 'tick' || m.kind === 'cross') {
                                        const len = 140;
                                        const d = m.kind === 'tick' ? `M 10 34 L 28 ${52 + w1} L 62 12` : `M 12 12 L 56 56 M 56 12 L 12 56`;
                                        return (
                                                <svg
                                                        key={`${m.target}-${m.kind}-${idx}`}
                                                        width={68}
                                                        height={64}
                                                        viewBox="0 0 70 64"
                                                        style={{position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none'}}
                                                >
                                                        <path
                                                                d={d}
                                                                fill="none"
                                                                stroke={col}
                                                                strokeWidth={8}
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeDasharray={len}
                                                                strokeDashoffset={len * (1 - p)}
                                                        />
                                                </svg>
                                        );
                                }




                                if (m.kind === 'bracket' || m.kind === 'arrow') {
                                        const len = 300;
                                        return (
                                                <div
                                                        key={`${m.target}-${m.kind}-${idx}`}
                                                        style={{
                                                                position: 'absolute',
                                                                right: 18,
                                                                top: '50%',
                                                                transform: 'translateY(-50%)',
                                                                display: 'inline-flex',
                                                                alignItems: 'center',
                                                                gap: 10,
                                                                opacity: p,
                                                                pointerEvents: 'none',
                                                        }}
                                                >
                                                        <svg width={44} height={64} viewBox="0 0 44 64">
                                                                <path
                                                                        d={m.kind === 'bracket' ? 'M 6 6 Q 28 6 28 32 Q 28 58 6 58' : 'M 4 32 L 36 32 M 24 20 L 38 32 L 24 44'}
                                                                        fill="none"
                                                                        stroke={col}
                                                                        strokeWidth={6}
                                                                        strokeLinecap="round"
                                                                        strokeLinejoin="round"
                                                                        strokeDasharray={len}
                                                                        strokeDashoffset={len * (1 - p)}
                                                                />
                                                        </svg>
                                                        {m.label && (
                                                                <span
                                                                        style={{
                                                                                padding: '4px 14px',
                                                                                borderRadius: 12,
                                                                                background: STAGE_P.bgDeep,
                                                                                border: `2px solid ${col}`,
                                                                                fontFamily: FT.hand,
                                                                                fontWeight: 700,
                                                                                fontSize: 80,
                                                                                lineHeight: 0.9,
                                                                                color: col,
                                                                                paddingRight: 22,
                                                                                whiteSpace: 'nowrap',
                                                                        }}
                                                                >
                                                                        {m.label}
                                                                </span>
                                                        )}
                                                </div>
                                        );
                                }




                                return null;
                        })}
                </>
        );
};




// ---------------------------------------------------------------------------
// CARRY-OVER FLIGHT (shared value lifts off previous part & flies into next)
// ---------------------------------------------------------------------------
export type CarryOverProps = {
        value: string;
        at: number;
        dur?: number;
        fromX?: number;
        fromY?: number;
        toX?: number;
        toY?: number;
        accent?: string;
        f?: number;
};




export const CarryOver: React.FC<CarryOverProps> = ({
        value,
        at,
        dur = 24,
        fromX = 1280,
        fromY = 140,
        toX = 320,
        toY = 230,
        accent = STAGE_P.gold,
        f: fProp,
}) => {
        const f = fProp ?? useCurrentFrame();
        if (f < at || f > at + dur + 10) return null;
        const p = prog(f, at, dur);
        const o = f > at + dur ? 1 - prog(f, at + dur, 10) : Math.min(1, p * 4);
        const x = fromX + (toX - fromX) * p;
        // Smooth parabolic arc lift (-70 px at midpoint) without sin/cos
        const arc = -280 * p * (1 - p);
        const y = fromY + (toY - fromY) * p + arc;
        const sc = 1 + 0.14 * (4 * p * (1 - p));




        return (
                <div
                        style={{
                                position: 'absolute',
                                left: x,
                                top: y,
                                transform: `translate(-50%, -50%) scale(${sc})`,
                                opacity: o,
                                zIndex: 50,
                                padding: '12px 28px',
                                borderRadius: 18,
                                background: STAGE_P.bgDeep,
                                border: `4px solid ${accent}`,
                                boxShadow: `0 12px 32px rgba(0,0,0,0.55)`,
                                fontFamily: FT.mono,
                                fontWeight: 700,
                                fontSize: 60,
                                lineHeight: 1,
                                color: accent,
                                whiteSpace: 'nowrap',
                                pointerEvents: 'none',
                        }}
                >
                        {value}
                </div>
        );
};




// ---------------------------------------------------------------------------
// 5-ZONE FRAME
// ---------------------------------------------------------------------------
export type FrameProps = {
        layer?: LayerMode;
        blueMix?: number;
        module?: ModuleKey;
        header?: React.ReactNode;
        notes?: React.ReactNode;
        scene?: React.ReactNode;
        dock?: React.ReactNode;
        caption?: React.ReactNode;
};




export const Frame: React.FC<FrameProps> = ({
        layer = 'all',
        blueMix = 0,
        header,
        notes,
        scene,
        dock,
        caption,
}) => {
        const show = (z: Exclude<LayerMode, 'all'>) => layer === 'all' || layer === z;
        const bg = blueMix > 0.5 ? BLUE.bg : STAGE_P.bg;
        return (
                <AbsoluteFill
                        style={{
                                background: `linear-gradient(180deg, ${bg} 0%, ${STAGE_P.bgDeep} 100%)`,
                                fontFamily: FT.sans,
                                color: STAGE_P.ink,
                                overflow: 'hidden',
                        }}
                >
                        {show('header') && header}
                        {show('notes') && notes}
                        {show('scene') && (
                                <div
                                        style={{
                                                position: 'absolute',
                                                left: Z.safeX,
                                                top: Z.sceneTop,
                                                width: Z.sceneW,
                                                height: Z.sceneH,
                                                overflow: 'hidden',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                        }}
                                >
                                        {scene}
                                </div>
                        )}
                        {show('dock') && dock}
                        {show('caption') && caption}
                </AbsoluteFill>
        );
};




// ---------------------------------------------------------------------------
// ZONE 1: HEADER BAND (supports per-module accent A/B/C/D)
// ---------------------------------------------------------------------------
export type ChapterMark = {from: number; n: number; title: string};




export type HeaderBandProps = {
        lesson: string;
        totalFrames: number;
        chapterStarts?: number[];
        chapters?: ChapterMark[];
        partLabel?: string;
        module?: ModuleKey;
        f?: number;
};




export const HeaderBand: React.FC<HeaderBandProps> = ({
        lesson,
        totalFrames,
        chapterStarts = [],
        chapters = [],
        partLabel,
        module = 'A',
        f: fProp,
}) => {
        const f = fProp ?? useCurrentFrame();
        const acc = MODULE_ACCENT[module].fg;
        const cur = chapterStarts.reduce((accIdx, s, i) => (f >= s ? i + 1 : accIdx), 0);
        const activeChap = chapters.find((ch) => f >= ch.from - 6 && f <= ch.from + 108);
        const chapO = activeChap ? envFade(f, activeChap.from - 6, activeChap.from + 108, 14) : 0;
        const pct = Math.max(0, Math.min(100, (f / Math.max(1, totalFrames)) * 100));




        return (
                <div
                        style={{
                                position: 'absolute',
                                left: Z.safeX,
                                right: Z.safeX,
                                top: Z.headerTop,
                                height: Z.headerH,
                                overflow: 'hidden',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                borderBottom: `2px solid ${STAGE_P.borderSoft}`,
                        }}
                >
                        <div style={{display: 'flex', alignItems: 'center', gap: 20, minWidth: 0}}>
                                <span
                                        style={{
                                                fontFamily: FT.sans,
                                                fontWeight: 700,
                                                fontSize: 48,
                                                lineHeight: 1,
                                                letterSpacing: 0.6,
                                                color: acc,
                                                whiteSpace: 'nowrap',
                                        }}
                                >
                                        {lesson}
                                </span>
                                {chapterStarts.length > 0 && (
                                        <div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
                                                {chapterStarts.map((_, i) => (
                                                        <div
                                                                key={i}
                                                                style={{
                                                                        width: 20,
                                                                        height: 20,
                                                                        borderRadius: 10,
                                                                        background: i + 1 === cur ? acc : i + 1 < cur ? STAGE_P.buy : 'transparent',
                                                                        border: `3px solid ${i + 1 === cur ? acc : i + 1 < cur ? STAGE_P.buy : STAGE_P.border}`,
                                                                }}
                                                        />
                                                ))}
                                        </div>
                                )}
                        </div>




                        {partLabel ? (
                                <div
                                        style={{
                                                padding: '6px 20px',
                                                borderRadius: 14,
                                                background: MODULE_ACCENT[module].bg,
                                                border: `2px solid ${acc}`,
                                                fontFamily: FT.mono,
                                                fontWeight: 700,
                                                fontSize: 48,
                                                lineHeight: 1,
                                                color: acc,
                                                whiteSpace: 'nowrap',
                                        }}
                                >
                                        {partLabel}
                                </div>
                        ) : activeChap && chapO > 0.01 ? (
                                <div
                                        style={{
                                                opacity: chapO,
                                                fontFamily: FT.sans,
                                                fontWeight: 700,
                                                fontSize: 48,
                                                lineHeight: 1,
                                                color: STAGE_P.ink,
                                                whiteSpace: 'nowrap',
                                        }}
                                >
                                        {activeChap.n}. {activeChap.title}
                                </div>
                        ) : null}




                        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 4, background: STAGE_P.borderSoft}}>
                                <div style={{width: `${pct}%`, height: '100%', background: acc}} />
                        </div>
                </div>
        );
};




// ---------------------------------------------------------------------------
// ZONE 2: NOTE LANE + PAUSE BAR (Caveat tail padded 32 px)
// ---------------------------------------------------------------------------
export type NoteItem = {from: number; to: number; text: string; color?: string};
export type PauseSpec = {from: number; to: number; question: string; timerFrom?: number; timerFrames?: number};




export const PauseBar: React.FC<PauseSpec & {f?: number}> = ({
        from,
        to,
        question,
        timerFrom,
        timerFrames,
        f: fProp,
}) => {
        const f = fProp ?? useCurrentFrame();
        const o = envFade(f, from, to, 6);
        if (o <= 0.01) return null;
        const tStart = timerFrom ?? from;
        const tDur = Math.max(1, timerFrames ?? Math.max(1, to - tStart));
        const p = interpolate(f, [tStart, tStart + tDur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const remSecs = Math.max(0, Math.ceil(((1 - p) * tDur) / 30));
        const r = 28;
        const circ = 2 * Math.PI * r;
        const qFont = fitFont(question, 52, 36, 48);




        return (
                <div
                        style={{
                                position: 'absolute',
                                left: Z.safeX,
                                right: Z.safeX,
                                top: Z.notesTop,
                                height: Z.notesH,
                                overflow: 'hidden',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                        }}
                >
                        <div
                                style={{
                                        opacity: o,
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 20,
                                        maxWidth: Z.sceneW,
                                        padding: '10px 28px',
                                        borderRadius: 20,
                                        background: STAGE_P.goldBg,
                                        border: `3px solid ${STAGE_P.gold}`,
                                }}
                        >
                                <svg width={58} height={58} viewBox="0 0 68 68" style={{flexShrink: 0}}>
                                        <circle cx={34} cy={34} r={r} fill="none" stroke="rgba(245,158,11,0.28)" strokeWidth={7} />
                                        <circle
                                                cx={34}
                                                cy={34}
                                                r={r}
                                                fill="none"
                                                stroke={STAGE_P.gold}
                                                strokeWidth={7}
                                                strokeDasharray={circ}
                                                strokeDashoffset={circ * p}
                                                strokeLinecap="round"
                                                transform="rotate(-90 34 34)"
                                        />
                                </svg>
                                <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 48, lineHeight: 1, color: STAGE_P.gold, flexShrink: 0}}>
                                        {remSecs}s
                                </span>
                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: qFont, lineHeight: 1.08, color: STAGE_P.ink, whiteSpace: 'nowrap'}}>
                                        {question}
                                </span>
                        </div>
                </div>
        );
};




export type NoteLaneProps = {notes: NoteItem[]; pauses?: PauseSpec[]; f?: number};




export const NoteLane: React.FC<NoteLaneProps> = ({notes, pauses = [], f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const activePause = pauses.find((ps) => f >= ps.from && f <= ps.to);
        if (activePause) return <PauseBar {...activePause} f={f} />;
        const activeNote = notes.find((n) => f >= n.from && f <= n.to);
        if (!activeNote) return null;
        const o = envFade(f, activeNote.from, activeNote.to, 8);
        if (o <= 0.01) return null;
        const writeP = prog(f, activeNote.from, Math.min(26, Math.max(12, Math.floor((activeNote.to - activeNote.from) * 0.4))));
        const revealPct = Math.round(writeP * 100);
        const col = activeNote.color ?? STAGE_P.gold;




        return (
                <div
                        style={{
                                position: 'absolute',
                                left: Z.safeX,
                                right: Z.safeX,
                                top: Z.notesTop,
                                height: Z.notesH,
                                overflow: 'hidden',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                        }}
                >
                        <div style={{position: 'relative', display: 'inline-flex', alignItems: 'center', opacity: o}}>
                                <span
                                        style={{
                                                display: 'inline-block',
                                                paddingLeft: 12,
                                                paddingRight: 32,
                                                fontFamily: FT.hand,
                                                fontWeight: 700,
                                                fontSize: 84,
                                                lineHeight: 1.04,
                                                color: col,
                                                whiteSpace: 'nowrap',
                                                clipPath: `inset(0 ${100 - revealPct}% 0 0)`,
                                        }}
                                >
                                        {activeNote.text}
                                </span>
                        </div>
                </div>
        );
};




// ---------------------------------------------------------------------------
// ZONE 4: DOCK + PILLS
// ---------------------------------------------------------------------------
export type PillProps = {
        children: React.ReactNode;
        tone?: Tone;
        prefix?: string;
        at?: number;
        until?: number;
        glow?: boolean;
        f?: number;
};




const BasePill: React.FC<PillProps> = ({children, tone = 'neutral', prefix, at = 0, until, glow = false, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const enter = prog(f, at, 14);
        const exit = until === undefined ? 1 : 1 - prog(f, until, XF);
        const o = Math.min(enter, exit);
        if (o <= 0.01) return null;
        const tc = toneColors(tone);




        return (
                <div
                        style={{
                                opacity: o,
                                transform: `scale(${0.94 + 0.06 * enter})`,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 14,
                                padding: '14px 26px',
                                borderRadius: 18,
                                background: tc.bg,
                                border: `3px solid ${tc.border}`,
                                boxShadow: glow ? `0 0 0 4px ${tc.border}` : 'none',
                                fontFamily: FT.sans,
                                fontWeight: 700,
                                fontSize: 48,
                                lineHeight: 1.05,
                                color: STAGE_P.ink,
                                whiteSpace: 'nowrap',
                        }}
                >
                        {prefix && <span style={{color: tc.fg, fontFamily: FT.mono}}>{prefix}</span>}
                        <span>{children}</span>
                </div>
        );
};




export const ExamStamp: React.FC<Omit<PillProps, 'tone' | 'prefix'>> = (props) => <BasePill {...props} tone="gold" prefix="EXAM" />;
export const TrapTag: React.FC<Omit<PillProps, 'tone' | 'prefix'>> = (props) => <BasePill {...props} tone="violet" prefix="TRAP" />;
export const RulePill: React.FC<Omit<PillProps, 'tone' | 'prefix'>> = (props) => <BasePill {...props} tone="blue" prefix="RULE" />;
export const KeyPill: React.FC<Omit<PillProps, 'tone' | 'prefix'>> = (props) => <BasePill {...props} tone="buy" prefix="KEY" />;




export const Dock: React.FC<{children?: React.ReactNode}> = ({children}) => (
        <div
                style={{
                        position: 'absolute',
                        left: Z.safeX,
                        right: Z.safeX,
                        top: Z.dockTop,
                        height: Z.dockH,
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 24,
                }}
        >
                {children}
        </div>
);




// ---------------------------------------------------------------------------
// ZONE 5: CAPTIONS
// ---------------------------------------------------------------------------
export type CaptionsProps = {
        lines?: L[];
        capFix?: [RegExp, string][];
        sampleText?: string;
        sampleStart?: number;
        sampleDur?: number;
        blueMix?: number;
        f?: number;
};




const applyCapFix = (raw: string, capFix: [RegExp, string][]) => {
        let s = raw;
        for (const [rx, rep] of capFix) s = s.replace(rx, rep);
        return s.replace(/\s+/g, ' ').trim();
};




export const Captions: React.FC<CaptionsProps> = ({
        lines = [],
        capFix = [],
        sampleText,
        sampleStart = 0,
        sampleDur = 90,
        blueMix = 0,
        f: fProp,
}) => {
        const f = fProp ?? useCurrentFrame();
        let text = '';
        let start = 0;
        let dur = 1;
        let fade = 1;




        if (sampleText) {
                text = applyCapFix(sampleText, capFix);
                start = sampleStart;
                dur = Math.max(1, sampleDur);
                fade = envFade(f, start, start + dur, 6);
        } else {
                const active = lines.find((ln) => f >= ln.start && f <= ln.start + ln.dur + 8);
                if (!active) return null;
                text = applyCapFix(active.text, capFix);
                start = active.start;
                dur = Math.max(1, active.dur);
                fade = Math.min(tw(f, active.start, active.start + 6), 1 - tw(f, active.start + active.dur, active.start + active.dur + 8));
        }




        if (fade <= 0.01 || !text) return null;
        const words = text.split(/\s+/);
        const p = interpolate(f, [start, start + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const wIdx = Math.min(words.length - 1, Math.floor(p * words.length));
        const chunkSize = 10;
        const cStart = Math.floor(wIdx / chunkSize) * chunkSize;
        const visible = words.slice(cStart, cStart + chunkSize);




        return (
                <div
                        style={{
                                position: 'absolute',
                                left: Z.safeX,
                                right: Z.safeX,
                                top: Z.captionTop,
                                height: Z.captionH,
                                overflow: 'hidden',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                        }}
                >
                        <div
                                style={{
                                        opacity: fade,
                                        maxWidth: Z.sceneW,
                                        padding: '14px 30px',
                                        borderRadius: 18,
                                        background: blueMix > 0.5 ? 'rgba(16, 34, 61, 0.92)' : 'rgba(15, 23, 42, 0.92)',
                                        border: `2px solid ${blueMix > 0.5 ? BLUE.border : STAGE_P.borderSoft}`,
                                        fontFamily: FT.sans,
                                        fontWeight: 500,
                                        fontSize: 48,
                                        lineHeight: 1.18,
                                        textAlign: 'center',
                                        color: STAGE_P.soft,
                                }}
                        >
                                {visible.map((w, i) => {
                                        const gIdx = cStart + i;
                                        const isCur = gIdx === wIdx;
                                        const isPast = gIdx < wIdx;
                                        return (
                                                <span
                                                        key={`${cStart}-${i}`}
                                                        style={{
                                                                color: isCur ? STAGE_P.gold : isPast ? STAGE_P.ink : STAGE_P.dim,
                                                                fontWeight: isCur ? 700 : 500,
                                                                marginRight: i < visible.length - 1 ? 12 : 0,
                                                        }}
                                                >
                                                        {w}
                                                </span>
                                        );
                                })}
                        </div>
                </div>
        );
};




// ---------------------------------------------------------------------------
// ZONE 3 WRAPPER: StageSlot (crossfade | build | zoom) + SplitStage
// ---------------------------------------------------------------------------
export type ZoomSpec = {
        at: number;
        until: number;
        scale?: number;
        originY?: number; // 0..100 percent
};




export const StageSlot: React.FC<{
        from: number;
        to?: number;
        f?: number;
        transition?: 'crossfade' | 'build';
        zoom?: ZoomSpec;
        endScreenSafe?: boolean;
        children: React.ReactNode;
}> = ({from, to, f: fProp, transition = 'build', zoom, endScreenSafe = false, children}) => {
        const f = fProp ?? useCurrentFrame();
        if (f < from - 8 || (to !== undefined && f > to + XF)) return null;
        const enter = tw(f, from - 8, from + XF);
        const exit = to === undefined ? 1 : 1 - tw(f, to - 2, to + XF);
        const o = Math.min(enter, exit);
        if (o <= 0.01) return null;


        const buildScale = transition === 'build' ? 0.96 + 0.04 * enter : 1;
        const buildY = transition === 'build' ? (1 - enter) * 18 : 0;


        let zScale = 1;
        let zOriginY = 50;
        if (zoom) {
                const zIn = prog(f, zoom.at, 18);
                const zOut = prog(f, zoom.until, 18);
                const zAmt = Math.max(0, zIn - zOut);
                const safeMax = Math.min(1.1, zoom.scale ?? 1.07);
                zScale = 1 + (safeMax - 1) * zAmt;
                zOriginY = zoom.originY ?? 50;
        }


        // Outer wrapper enforces strict Zone 3 clipping (120..1800 x 172..852) so zoomed content never overflows
        return (
                <div
                        style={{
                                position: 'absolute',
                                inset: 0,
                                overflow: 'hidden',
                                opacity: o,
                                boxSizing: 'border-box',
                                paddingTop: Z.scenePadY,
                                paddingBottom: endScreenSafe ? 56 : Z.scenePadY,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                        }}
                >
                        <div
                                style={{
                                        width: '100%',
                                        height: '100%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        transform: `translateY(${buildY}px) scale(${buildScale * zScale})`,
                                        transformOrigin: `50% ${zOriginY}%`,
                                }}
                        >
                                {children}
                        </div>
                </div>
        );
};




export const SplitStage: React.FC<{left: React.ReactNode; right: React.ReactNode; ratio?: string}> = ({
        left,
        right,
        ratio = '1fr 1fr',
}) => (
        <div
                style={{
                        width: '100%',
                        height: Z.cardMaxH,
                        display: 'grid',
                        gridTemplateColumns: ratio,
                        gap: 24,
                        alignItems: 'stretch',
                }}
        >
                <div style={{display: 'flex', alignItems: 'stretch'}}>{left}</div>
                <div style={{display: 'flex', alignItems: 'stretch'}}>{right}</div>
        </div>
);




// ---------------------------------------------------------------------------
// PICTURE PART 1: CounterScene (live branch forex counter SVG)
// ---------------------------------------------------------------------------
export type CounterSceneProps = {
        title?: string;
        who: string;
        worldLabel?: string;
        direction: 'in' | 'out';
        amount: string;
        rate?: string;
        mode?: 'notes' | 'swift';
        travelAt?: number;
        flipAt?: number;
        marks?: PenMark[];
        beats?: number[];
        f?: number;
};




export const CounterScene: React.FC<CounterSceneProps> = ({
        title,
        who,
        worldLabel = 'FOREIGN BANK',
        direction,
        amount,
        rate,
        mode = 'notes',
        travelAt = 0,
        flipAt,
        marks,
        beats,
        f: fProp,
}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const isIn = direction === 'in';
        const tc = toneColors(isIn ? 'buy' : 'sell');
        const travelP = prog(f, travelAt, 48);
        const flipP = prog(f, flipAt ?? travelAt + 18, 16);


        // Dedicated top travel track (y = 54) well above customer / bank counter / world boxes (y >= 136)
        const pktX = isIn ? 1360 - 1090 * travelP : 270 + 1090 * travelP;
        const pktY = 52;
        // Real layered INR banknote stack on customer side grows on IN (bank pays INR), shrinks on OUT (customer pays INR)
        const stackCount = isIn ? Math.max(1, Math.round(1 + 5 * travelP)) : Math.max(1, Math.round(6 - 4 * travelP));


        return (
                <div style={cardShell(tc.border, '16px 30px')}>
                        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16}}>
                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 50, lineHeight: 1.04, color: STAGE_P.gold, whiteSpace: 'nowrap'}}>
                                        {title ?? (isIn ? `${who.toUpperCase()} · FOREIGN CURRENCY IN` : `${who.toUpperCase()} · FOREIGN CURRENCY OUT`)}
                                </span>
                                {rate && (
                                        <span
                                                style={{
                                                        position: 'relative',
                                                        padding: '6px 22px',
                                                        borderRadius: 14,
                                                        background: tc.bg,
                                                        border: `3px solid ${tc.border}`,
                                                        fontFamily: FT.mono,
                                                        fontWeight: 700,
                                                        fontSize: 48,
                                                        lineHeight: 1,
                                                        color: tc.fg,
                                                        whiteSpace: 'nowrap',
                                                }}
                                        >
                                                {rate}
                                                <RowPenMark marks={marks} keys={[`value:${rate}`, 'rate']} f={f} />
                                        </span>
                                )}
                        </div>


                        <div style={{position: 'relative', width: '100%', height: 406}}>
                                <svg width="100%" height="100%" viewBox="0 0 1616 406" preserveAspectRatio="xMidYMid meet">
                                        {/* Dedicated top track for traveling currency pill (never overlaps labels) */}
                                        <line x1={210} y1={52} x2={1406} y2={52} stroke={STAGE_P.borderSoft} strokeWidth={8} strokeLinecap="round" />
                                        <line
                                                x1={isIn ? 1406 : 210}
                                                y1={52}
                                                x2={pktX}
                                                y2={52}
                                                stroke={tc.fg}
                                                strokeWidth={8}
                                                strokeDasharray="16 10"
                                                strokeLinecap="round"
                                        />
                                        {/* Direction arrow at destination */}
                                        <polygon
                                                points={isIn ? '200,52 226,38 226,66' : '1416,52 1390,38 1390,66'}
                                                fill={tc.fg}
                                        />
                                        <g transform={`translate(${pktX}, ${pktY})`}>
                                                <rect x={-146} y={-40} width={292} height={80} rx={18} fill={STAGE_P.bgDeep} stroke={tc.fg} strokeWidth={4} />
                                                <text x={0} y={17} textAnchor="middle" fill={tc.fg} fontFamily={FT.mono} fontWeight={700} fontSize={48}>
                                                        {amount}
                                                </text>
                                        </g>


                                        {/* Counter floor */}
                                        <line x1={30} y1={386} x2={1586} y2={386} stroke={STAGE_P.border} strokeWidth={5} />


                                        {/* LEFT: Customer figure + real growing/shrinking INR banknote stack */}
                                        <rect x={36} y={128} width={416} height={248} rx={22} fill={STAGE_P.surface2} stroke={STAGE_P.border} strokeWidth={3} />
                                        {/* Customer silhouette */}
                                        <circle cx={108} cy={186} r={24} fill={STAGE_P.blue} opacity={0.9} />
                                        <path d="M 68 264 Q 68 220 108 220 Q 148 220 148 264 Z" fill={STAGE_P.blue} opacity={0.85} />
                                        <text x={290} y={196} textAnchor="middle" fill={STAGE_P.ink} fontFamily={FT.sans} fontWeight={700} fontSize={50}>
                                                {who}
                                        </text>
                                        <text x={290} y={248} textAnchor="middle" fill={STAGE_P.gold} fontFamily={FT.mono} fontWeight={700} fontSize={48}>
                                                INR {isIn ? '↑' : '↓'}
                                        </text>
                                        {/* Real layered currency note stack */}
                                        {[0, 1, 2, 3, 4, 5].map((b) => {
                                                const active = b < stackCount;
                                                const nx = 68 + b * 14;
                                                const ny = 334 - b * 10;
                                                return (
                                                        <g key={b} opacity={active ? 1 : 0.14}>
                                                                <rect
                                                                        x={nx}
                                                                        y={ny}
                                                                        width={142}
                                                                        height={30}
                                                                        rx={6}
                                                                        fill={active ? '#1E3A2A' : STAGE_P.bgDeep}
                                                                        stroke={active ? STAGE_P.gold : STAGE_P.borderSoft}
                                                                        strokeWidth={2.5}
                                                                />
                                                                <line x1={nx + 18} y1={ny + 15} x2={nx + 124} y2={ny + 15} stroke={active ? STAGE_P.gold : STAGE_P.borderSoft} strokeWidth={2} strokeDasharray="8 6" />
                                                        </g>
                                                );
                                        })}


                                        {/* CENTER: Drawn Bank Counter (wall rate board, glass window, officer silhouette, desk) */}
                                        <rect x={516} y={118} width={584} height={258} rx={24} fill={STAGE_P.bgDeep} stroke={tc.border} strokeWidth={4} />
                                        {/* Wall rate board behind glass */}
                                        <rect x={542} y={132} width={220} height={64} rx={10} fill="#0A1A28" stroke={STAGE_P.border} strokeWidth={2} />
                                        <rect x={556} y={146} width={86} height={14} rx={4} fill={STAGE_P.buy} opacity={0.85} />
                                        <rect x={556} y={168} width={116} height={14} rx={4} fill={STAGE_P.sell} opacity={0.85} />
                                        <rect x={662} y={146} width={84} height={14} rx={4} fill={STAGE_P.gold} opacity={0.75} />
                                        <rect x={686} y={168} width={60} height={14} rx={4} fill={STAGE_P.gold} opacity={0.75} />


                                        {/* Glass partition window + speak hole */}
                                        <rect x={786} y={132} width={286} height={110} rx={12} fill="#16324A" opacity={0.55} stroke={STAGE_P.blue} strokeWidth={2.5} />
                                        <line x1={812} y1={148} x2={848} y2={224} stroke="#FFFFFF" strokeWidth={3} opacity={0.18} />
                                        <circle cx={928} cy={186} r={14} fill="none" stroke={STAGE_P.gold} strokeWidth={2.5} opacity={0.8} />
                                        {/* Bank Officer silhouette behind glass */}
                                        <circle cx={856} cy={166} r={18} fill={STAGE_P.gold} opacity={0.9} />
                                        <path d="M 824 236 Q 824 196 856 196 Q 888 196 888 236 Z" fill={STAGE_P.gold} opacity={0.8} />


                                        {/* Teller wooden/navy desk ledge */}
                                        <rect x={516} y={244} width={584} height={18} rx={4} fill={STAGE_P.gold} opacity={0.75} />
                                        <rect x={516} y={262} width={584} height={114} rx={16} fill={tc.bg} />


                                        {/* Flipping IN -> BUY / OUT -> SELL desk placard */}
                                        <g transform={`translate(808, 319) scale(1, ${0.2 + 0.8 * flipP})`}>
                                                <rect x={-236} y={-40} width={472} height={80} rx={16} fill={STAGE_P.bgDeep} stroke={tc.border} strokeWidth={4} />
                                                <text x={0} y={17} textAnchor="middle" fill={tc.fg} fontFamily={FT.mono} fontWeight={700} fontSize={50}>
                                                        {isIn ? 'IN → BANK BUYS' : 'OUT → BANK SELLS'}
                                                </text>
                                        </g>


                                        {/* RIGHT: Foreign Bank / World */}
                                        <rect x={1164} y={128} width={416} height={248} rx={22} fill={STAGE_P.surface2} stroke={STAGE_P.border} strokeWidth={3} />
                                        {/* Simple building/globe glyph */}
                                        <polygon points="1372,146 1318,176 1426,176" fill={STAGE_P.blue} opacity={0.85} />
                                        <rect x={1326} y={180} width={16} height={34} fill={STAGE_P.blue} opacity={0.75} />
                                        <rect x={1364} y={180} width={16} height={34} fill={STAGE_P.blue} opacity={0.75} />
                                        <rect x={1402} y={180} width={16} height={34} fill={STAGE_P.blue} opacity={0.75} />
                                        <text x={1372} y={278} textAnchor="middle" fill={STAGE_P.ink} fontFamily={FT.sans} fontWeight={700} fontSize={fitFont(worldLabel, 48, 14, 48)}>
                                                {worldLabel}
                                        </text>
                                        <text x={1372} y={338} textAnchor="middle" fill={STAGE_P.blue} fontFamily={FT.mono} fontWeight={700} fontSize={48}>
                                                {mode === 'swift' ? 'SWIFT WIRE' : 'FX COUNTER'}
                                        </text>
                                </svg>
                        </div>


                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={tc.fg} /> : <div style={{height: 6}} />}
                </div>
        );
};




// ---------------------------------------------------------------------------
// SIGNATURE METAPHOR: ShopWindowScene (Two-way money-changer window: BUY LOW / SELL HIGH)
// ---------------------------------------------------------------------------
export type ShopWindowSceneProps = {
        title?: string;
        buyLabel?: string;
        buyRate: string;
        sellLabel?: string;
        sellRate: string;
        spreadText?: string;
        caption?: string;
        revealSellAt?: number;
        spreadAt?: number;
        marks?: PenMark[];
        beats?: number[];
        f?: number;
};




export const ShopWindowScene: React.FC<ShopWindowSceneProps> = ({
        title = 'FOREX COUNTER · TWO-WAY SHOP WINDOW',
        buyLabel = 'WE BUY LOW',
        buyRate,
        sellLabel = 'WE SELL HIGH',
        sellRate,
        spreadText = 'SPREAD = BANK PROFIT',
        caption,
        revealSellAt = 0,
        spreadAt = 0,
        marks,
        beats,
        f: fProp,
}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const sellP = prog(f, revealSellAt, 18);
        const spreadP = prog(f, spreadAt, 18);


        return (
                <div style={cardShell(STAGE_P.gold, '16px 30px')}>
                        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16}}>
                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 50, lineHeight: 1.04, color: STAGE_P.gold, whiteSpace: 'nowrap'}}>
                                        {title}
                                </span>
                                {caption && (
                                        <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 48, lineHeight: 1, color: STAGE_P.blue, whiteSpace: 'nowrap'}}>
                                                {caption}
                                        </span>
                                )}
                        </div>


                        <div style={{position: 'relative', width: '100%', height: 406}}>
                                <svg width="100%" height="100%" viewBox="0 0 1616 406" preserveAspectRatio="xMidYMid meet">
                                        {/* Shop awning */}
                                        <rect x={44} y={10} width={1528} height={54} rx={14} fill={STAGE_P.surface2} stroke={STAGE_P.gold} strokeWidth={3} />
                                        <text x={808} y={53} textAnchor="middle" fill={STAGE_P.gold} fontFamily={FT.sans} fontWeight={700} fontSize={48}>
                                                CURRENCY EXCHANGE COUNTER · 1 USD IN INR
                                        </text>


                                        {/* Left Window: WE BUY LOW */}
                                        <rect x={60} y={86} width={660} height={224} rx={22} fill={STAGE_P.buyBg} stroke={STAGE_P.buy} strokeWidth={4} />
                                        <text x={390} y={162} textAnchor="middle" fill={STAGE_P.buy} fontFamily={FT.sans} fontWeight={700} fontSize={52}>
                                                {buyLabel}
                                        </text>
                                        <text x={390} y={262} textAnchor="middle" fill={STAGE_P.ink} fontFamily={FT.mono} fontWeight={700} fontSize={84}>
                                                {buyRate}
                                        </text>


                                        {/* Right Window: WE SELL HIGH */}
                                        <g opacity={Math.max(0.2, sellP)}>
                                                <rect x={896} y={86} width={660} height={224} rx={22} fill={STAGE_P.sellBg} stroke={STAGE_P.sell} strokeWidth={4} />
                                                <text x={1226} y={162} textAnchor="middle" fill={STAGE_P.sell} fontFamily={FT.sans} fontWeight={700} fontSize={52}>
                                                        {sellLabel}
                                                </text>
                                                <text x={1226} y={262} textAnchor="middle" fill={STAGE_P.ink} fontFamily={FT.mono} fontWeight={700} fontSize={84}>
                                                        {sellRate}
                                                </text>
                                        </g>


                                        {/* Center divider / glass seam */}
                                        <line x1={808} y1={86} x2={808} y2={310} stroke={STAGE_P.border} strokeWidth={4} strokeDasharray="10 8" />


                                        {/* Bottom counter sill + Spread badge */}
                                        <rect x={44} y={326} width={1528} height={68} rx={16} fill={STAGE_P.bgDeep} stroke={STAGE_P.gold} strokeWidth={3} opacity={Math.max(0.25, spreadP)} />
                                        <text x={808} y={376} textAnchor="middle" fill={STAGE_P.gold} fontFamily={FT.mono} fontWeight={700} fontSize={48} opacity={Math.max(0.25, spreadP)}>
                                                {spreadText}
                                        </text>
                                </svg>
                                <RowPenMark marks={marks} keys={['shop', 'spread']} f={f} />
                        </div>


                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.gold} /> : <div style={{height: 6}} />}
                </div>
        );
};




// ---------------------------------------------------------------------------
// PICTURE PART 2: TimelineScene (Today -> Due Date -> Late, traveling bill)
// ---------------------------------------------------------------------------
export type TimelineStage = {
        label: string;
        sub?: string;
        tone?: Tone;
        at: number;
};




export type TimelineSceneProps = {
        title: string;
        stages: TimelineStage[];
        itemLabel: string;
        travelFrom: number;
        travelTo: number;
        verdict?: string;
        verdictAt?: number;
        marks?: PenMark[];
        beats?: number[];
        f?: number;
};




export const TimelineScene: React.FC<TimelineSceneProps> = ({
        title,
        stages,
        itemLabel,
        travelFrom,
        travelTo,
        verdict,
        verdictAt = 0,
        marks,
        beats,
        f: fProp,
}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const list = stages.slice(0, 3);
        const trackP = prog(f, travelFrom, Math.max(24, travelTo - travelFrom));
        const itemX = 180 + 1256 * trackP;




        return (
                <div style={cardShell(STAGE_P.border, '20px 32px')}>
                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 52, lineHeight: 1.05, color: STAGE_P.gold, whiteSpace: 'nowrap'}}>
                                {title}
                        </div>




                        <div style={{position: 'relative', width: '100%', height: 210}}>
                                <svg width="100%" height="100%" viewBox="0 0 1616 210" preserveAspectRatio="xMidYMid meet">
                                        <line x1={120} y1={138} x2={1496} y2={138} stroke={STAGE_P.border} strokeWidth={14} strokeLinecap="round" />
                                        <line
                                                x1={120}
                                                y1={138}
                                                x2={120 + 1376 * trackP}
                                                y2={138}
                                                stroke={STAGE_P.gold}
                                                strokeWidth={14}
                                                strokeLinecap="round"
                                        />
                                        {list.map((st, i) => {
                                                const cx = list.length === 2 ? (i === 0 ? 280 : 1336) : 180 + i * 628;
                                                const active = f >= st.at;
                                                const tc = toneColors(st.tone ?? 'blue');
                                                return (
                                                        <g key={st.label}>
                                                                <circle cx={cx} cy={138} r={28} fill={active ? tc.fg : STAGE_P.surface2} stroke={tc.border} strokeWidth={6} />
                                                                <text x={cx} y={196} textAnchor="middle" fill={active ? STAGE_P.ink : STAGE_P.dim} fontFamily={FT.sans} fontWeight={700} fontSize={48}>
                                                                        {st.label}
                                                                </text>
                                                        </g>
                                                );
                                        })}




                                        {/* Moving bill / contract marker */}
                                        <g transform={`translate(${itemX}, 50)`}>
                                                <rect x={-184} y={-42} width={368} height={82} rx={18} fill={STAGE_P.goldBg} stroke={STAGE_P.gold} strokeWidth={5} />
                                                <text x={0} y={16} textAnchor="middle" fill={STAGE_P.gold} fontFamily={FT.mono} fontWeight={700} fontSize={48}>
                                                        {itemLabel}
                                                </text>
                                        </g>
                                </svg>
                        </div>




                        <div style={{display: 'grid', gridTemplateColumns: `repeat(${list.length}, 1fr)`, gap: 18}}>
                                {list.map((st, i) => {
                                        const enter = prog(f, st.at, 14);
                                        const tc = toneColors(st.tone ?? 'blue');
                                        return (
                                                <div
                                                        key={st.label}
                                                        style={{
                                                                position: 'relative',
                                                                opacity: Math.max(0.2, enter),
                                                                padding: '12px 18px',
                                                                borderRadius: 16,
                                                                background: f >= st.at ? tc.bg : STAGE_P.surface2,
                                                                border: `3px solid ${f >= st.at ? tc.border : STAGE_P.borderSoft}`,
                                                                fontFamily: FT.sans,
                                                                fontWeight: 700,
                                                                fontSize: 48,
                                                                lineHeight: 1.1,
                                                                color: STAGE_P.ink,
                                                                textAlign: 'center',
                                                        }}
                                                >
                                                        {st.sub ?? st.label}
                                                        <RowPenMark marks={marks} keys={[`stage:${i}`, `row:${st.label}`]} f={f} />
                                                </div>
                                        );
                                })}
                        </div>




                        {verdict && f >= verdictAt && (
                                <div
                                        style={{
                                                opacity: prog(f, verdictAt, 14),
                                                padding: '10px 24px',
                                                borderRadius: 16,
                                                background: STAGE_P.sellBg,
                                                border: `3px solid ${STAGE_P.sell}`,
                                                fontFamily: FT.mono,
                                                fontWeight: 700,
                                                fontSize: 48,
                                                lineHeight: 1.05,
                                                color: STAGE_P.sell,
                                                textAlign: 'center',
                                        }}
                                >
                                        {verdict}
                                </div>
                        )}




                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.gold} /> : <div style={{height: 6}} />}
                </div>
        );
};




// ---------------------------------------------------------------------------
// PICTURE PART 3: LadderBuild (5 rungs built outward from Interbank Bid/Ask)
// ---------------------------------------------------------------------------
export type LadderBuildRung = {
        id: string;
        label: string;
        margin: string;
        value: string;
        side: 'sell' | 'buy';
        at: number;
};




export type LadderBuildProps = {
        title: string;
        bid: string;
        ask: string;
        rungs: LadderBuildRung[]; // ordered top-to-bottom: [Bill Sell, TT Sell, TT Buy, Bill Buy]
        highlightId?: string;
        marks?: PenMark[];
        beats?: number[];
        f?: number;
};




export const LadderBuild: React.FC<LadderBuildProps> = ({title, bid, ask, rungs, highlightId, marks, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const sells = rungs.filter((r) => r.side === 'sell');
        const buys = rungs.filter((r) => r.side === 'buy');


        const renderRung = (r: LadderBuildRung) => {
                const built = f >= r.at;
                const enter = built ? prog(f, r.at, 16) : 0;
                const tc = toneColors(r.side);
                const slideY = built ? (r.side === 'sell' ? (1 - enter) * 18 : (1 - enter) * -18) : 0;
                const isLit = highlightId === r.id;
                const keys = [`row:${r.label}`, `rung:${r.id}`, `value:${r.value}`];
                const padRight = hasMarginMark(marks, keys) ? 92 : 24;


                return (
                        <div
                                key={r.id}
                                style={{
                                        position: 'relative',
                                        opacity: built ? Math.max(0.35, enter) : 0.45,
                                        transform: `translateY(${slideY}px)`,
                                        display: 'grid',
                                        gridTemplateColumns: '1.1fr 1.15fr auto',
                                        alignItems: 'center',
                                        gap: 16,
                                        padding: `7px ${padRight}px 7px 24px`,
                                        borderRadius: 14,
                                        background: isLit ? STAGE_P.goldBg : built ? tc.bg : STAGE_P.surface2,
                                        border: `3px solid ${isLit ? STAGE_P.gold : built ? tc.border : STAGE_P.borderSoft}`,
                                }}
                        >
                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, lineHeight: 1.04, color: STAGE_P.ink, whiteSpace: 'nowrap'}}>
                                        {r.label}
                                </span>
                                <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 48, lineHeight: 1.04, color: built ? tc.fg : STAGE_P.dim, whiteSpace: 'nowrap'}}>
                                        {built ? `${r.side === 'sell' ? '↑ ' : '↓ '}${r.margin}` : '—'}
                                </span>
                                <span
                                        style={{
                                                fontFamily: FT.mono,
                                                fontWeight: 700,
                                                fontSize: 48,
                                                lineHeight: 1.04,
                                                color: built ? (isLit ? STAGE_P.gold : tc.fg) : STAGE_P.dim,
                                                minWidth: 210,
                                                textAlign: 'right',
                                                whiteSpace: 'nowrap',
                                        }}
                                >
                                        {built ? r.value : '—'}
                                </span>
                                <RowPenMark marks={marks} keys={keys} f={f} />
                        </div>
                );
        };


        return (
                <div style={cardShell(STAGE_P.border, '14px 28px')}>
                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, lineHeight: 1.04, color: STAGE_P.gold, whiteSpace: 'nowrap'}}>
                                {title}
                        </div>


                        {/* Physical ladder side-rails framing the 5 rungs */}
                        <div style={{position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', gap: 7, justifyContent: 'center', padding: '4px 34px'}}>
                                <div
                                        style={{
                                                position: 'absolute',
                                                left: 8,
                                                top: 4,
                                                bottom: 4,
                                                width: 12,
                                                borderRadius: 6,
                                                background: STAGE_P.gold,
                                                opacity: 0.72,
                                        }}
                                />
                                <div
                                        style={{
                                                position: 'absolute',
                                                right: 8,
                                                top: 4,
                                                bottom: 4,
                                                width: 12,
                                                borderRadius: 6,
                                                background: STAGE_P.gold,
                                                opacity: 0.72,
                                        }}
                                />
                                {sells.map(renderRung)}
                                {/* Center Interbank Market Middle Rung */}
                                <div
                                        style={{
                                                position: 'relative',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                padding: '9px 24px',
                                                borderRadius: 16,
                                                background: STAGE_P.blueBg,
                                                border: `4px solid ${STAGE_P.blue}`,
                                        }}
                                >
                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, lineHeight: 1.04, color: STAGE_P.ink}}>
                                                Interbank Market
                                        </span>
                                        <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 50, lineHeight: 1.04, color: STAGE_P.blue}}>
                                                BID {bid} / ASK {ask}
                                        </span>
                                        <RowPenMark marks={marks} keys={['row:Interbank', `value:${bid}`, `value:${ask}`]} f={f} />
                                </div>
                                {buys.map(renderRung)}
                        </div>


                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.gold} /> : <div style={{height: 6}} />}
                </div>
        );
};




// ---------------------------------------------------------------------------
// PICTURE PART 4: MoneyFlow (2-4 boxes, distinct goods / docs / money flows)
// ---------------------------------------------------------------------------
export type MoneyFlowNode = {id: string; label: string; tone?: Tone};
export type MoneyFlowEdge = {
        fromIdx: number;
        toIdx: number;
        label: string;
        kind: 'goods' | 'docs' | 'money';
        at: number;
};




export type MoneyFlowProps = {
        title: string;
        nodes: MoneyFlowNode[];
        flows: MoneyFlowEdge[];
        beats?: number[];
        f?: number;
};




const FlowKindIcon: React.FC<{kind: 'goods' | 'docs' | 'money'; x: number; y: number; color: string}> = ({kind, x, y, color}) => {
        if (kind === 'goods') {
                // Cargo ship silhouette
                return (
                        <g transform={`translate(${x}, ${y})`}>
                                <path d="M -20 4 L 20 4 L 14 16 L -14 16 Z" fill={color} />
                                <rect x={-12} y={-8} width={12} height={10} rx={2} fill={color} opacity={0.9} />
                                <rect x={2} y={-12} width={10} height={14} rx={2} fill={color} opacity={0.75} />
                        </g>
                );
        }
        if (kind === 'docs') {
                // Sealed envelope
                return (
                        <g transform={`translate(${x}, ${y})`}>
                                <rect x={-18} y={-12} width={36} height={24} rx={4} fill="none" stroke={color} strokeWidth={3.5} />
                                <path d="M -17 -10 L 0 4 L 17 -10" fill="none" stroke={color} strokeWidth={3.5} strokeLinejoin="round" />
                        </g>
                );
        }
        // Money coin (pure vector glyph — no small text)
        return (
                <g transform={`translate(${x}, ${y})`}>
                        <circle cx={0} cy={0} r={16} fill={STAGE_P.bgDeep} stroke={color} strokeWidth={3.5} />
                        <path d="M 0 -10 L 0 10 M 6 -6 C 6 -9 -6 -9 -6 -4 C -6 0 6 0 6 5 C 6 9 -6 9 -6 6" fill="none" stroke={color} strokeWidth={2.8} strokeLinecap="round" />
                </g>
        );
};




export const MoneyFlow: React.FC<MoneyFlowProps> = ({title, nodes, flows, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const list = nodes.slice(0, 4);


        // Two-row layout: top row = INDIA SIDE (0, 1), bottom row = ABROAD SIDE (2, 3)
        // Positions: 0=top-left, 1=top-right, 2=bottom-right, 3=bottom-left (clean clockwise trade loop)
        const coords =
                list.length <= 2
                        ? [
                                  {cx: 360, cy: 100},
                                  {cx: 1256, cy: 100},
                          ]
                        : [
                                  {cx: 360, cy: 76},
                                  {cx: 1256, cy: 76},
                                  {cx: 1256, cy: 360},
                                  {cx: 360, cy: 360},
                          ];


        const activeFlows = flows.slice(0, 4);


        return (
                <div style={cardShell(STAGE_P.border, '14px 28px')}>
                        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16}}>
                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 50, lineHeight: 1.04, color: STAGE_P.gold, whiteSpace: 'nowrap'}}>
                                        {title}
                                </span>
                                <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 48, lineHeight: 1, color: STAGE_P.blue, whiteSpace: 'nowrap'}}>
                                        INDIA ↔ ABROAD
                                </span>
                        </div>


                        <div style={{position: 'relative', width: '100%', height: 422}}>
                                <svg width="100%" height="100%" viewBox="0 0 1616 422" preserveAspectRatio="xMidYMid meet">
                                        {/* Subtle row divider between India Side (top) and Abroad Side (bottom) */}
                                        {list.length > 2 && (
                                                <line x1={32} y1={218} x2={1584} y2={218} stroke={STAGE_P.borderSoft} strokeWidth={3} strokeDasharray="12 10" />
                                        )}


                                        {/* Large crisp nodes */}
                                        {list.map((nd, i) => {
                                                const tc = toneColors(nd.tone ?? 'blue');
                                                const pt = coords[i];
                                                return (
                                                        <g key={nd.id}>
                                                                <rect
                                                                        x={pt.cx - 260}
                                                                        y={pt.cy - 48}
                                                                        width={520}
                                                                        height={96}
                                                                        rx={20}
                                                                        fill={tc.bg}
                                                                        stroke={tc.border}
                                                                        strokeWidth={4}
                                                                />
                                                                <text
                                                                        x={pt.cx}
                                                                        y={pt.cy + 16}
                                                                        textAnchor="middle"
                                                                        fill={STAGE_P.ink}
                                                                        fontFamily={FT.sans}
                                                                        fontWeight={700}
                                                                        fontSize={fitFont(nd.label, 48, 16, 48)}
                                                                >
                                                                        {nd.label}
                                                                </text>
                                                        </g>
                                                );
                                        })}


                                        {/* Center flow strip: up to 4 clean animated flow lanes with SVG icons & step badges */}
                                        {activeFlows.map((fl, i) => {
                                                const p = prog(f, fl.at, 22);
                                                const col = fl.kind === 'goods' ? STAGE_P.gold : fl.kind === 'docs' ? STAGE_P.blue : STAGE_P.buy;
                                                const colsPerRow = activeFlows.length <= 2 ? activeFlows.length : 2;
                                                const rowIdx = Math.floor(i / colsPerRow);
                                                const colIdx = i % colsPerRow;
                                                const laneW = colsPerRow === 1 ? 1520 : 756;
                                                const lx = 44 + colIdx * (laneW + 24);
                                                const ly = 144 + rowIdx * 78;
                                                const arrowStart = lx + 64;
                                                const arrowEnd = lx + laneW - 24;
                                                const curEnd = arrowStart + (arrowEnd - arrowStart) * p;
                                                return (
                                                        <g key={`${fl.label}-${i}`} opacity={Math.max(0.18, p)}>
                                                                <rect
                                                                        x={lx}
                                                                        y={ly}
                                                                        width={laneW}
                                                                        height={68}
                                                                        rx={16}
                                                                        fill={STAGE_P.bgDeep}
                                                                        stroke={col}
                                                                        strokeWidth={3.5}
                                                                />
                                                                {/* Animated bottom progress arrow */}
                                                                <line
                                                                        x1={arrowStart}
                                                                        y1={ly + 60}
                                                                        x2={curEnd}
                                                                        y2={ly + 60}
                                                                        stroke={col}
                                                                        strokeWidth={6}
                                                                        strokeLinecap="round"
                                                                />
                                                                {/* Step number badge */}
                                                                <circle cx={lx + 34} cy={ly + 32} r={22} fill={col} />
                                                                <text x={lx + 34} y={ly + 47} textAnchor="middle" fill={STAGE_P.bgDeep} fontFamily={FT.mono} fontWeight={700} fontSize={48}>
                                                                        {i + 1}
                                                                </text>
                                                                {/* Distinct SVG icon (ship / envelope / coin) */}
                                                                <FlowKindIcon kind={fl.kind} x={lx + 90} y={ly + 32} color={col} />
                                                                {/* Flow label */}
                                                                <text
                                                                        x={lx + 128}
                                                                        y={ly + 48}
                                                                        textAnchor="start"
                                                                        fill={STAGE_P.ink}
                                                                        fontFamily={FT.sans}
                                                                        fontWeight={700}
                                                                        fontSize={48}
                                                                >
                                                                        {fl.label}
                                                                </text>
                                                        </g>
                                                );
                                        })}
                                </svg>
                        </div>


                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.blue} /> : <div style={{height: 6}} />}
                </div>
        );
};




// ---------------------------------------------------------------------------
// PICTURE PART 5: CalcPress (live IIBF basic calculator with pressing keys)
// ---------------------------------------------------------------------------
export type CalcPressStep = {
        key: string; // e.g. '84.64', '×', '1.0015', '='
        display: string; // LCD value after press
        at: number;
        note?: string;
};




export type CalcPressProps = {
        title: string;
        steps: CalcPressStep[];
        footnote?: string;
        footnoteAt?: number;
        carry?: CarryOverProps;
        marks?: PenMark[];
        beats?: number[];
        f?: number;
};




const IIBF_KEYS = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '%', '+', '√', '='];


const isOpKey = (k: string): boolean => k === '×' || k === '÷' || k === '+' || k === '−' || k === '-' || k === 'x' || k === '*' || k === '/';


const getTypedCalcState = (steps: CalcPressStep[], curIdx: number, f: number): {lcd: string; opBadge: string; pressedChar: string} => {
        if (curIdx < 0) return {lcd: '0', opBadge: '', pressedChar: ''};
        const st = steps[curIdx];
        const elapsed = Math.max(0, f - st.at);


        if (st.key === '=') {
                return {
                        lcd: st.display,
                        opBadge: '=',
                        pressedChar: elapsed < 16 ? '=' : '',
                };
        }


        if (isOpKey(st.key)) {
                const prevDisp = curIdx > 0 ? steps[curIdx - 1].display : st.display;
                return {
                        lcd: prevDisp,
                        opBadge: st.key,
                        pressedChar: elapsed < 16 ? st.key : '',
                };
        }


        // Type number character-by-character (no rolling digits!)
        const raw = st.display;
        const framesPerChar = 3;
        const charCount = Math.min(raw.length, Math.max(1, Math.floor(elapsed / framesPerChar) + 1));
        const typed = raw.slice(0, charCount);
        const stillTyping = elapsed < raw.length * framesPerChar + 6;
        const curChar = stillTyping ? raw[Math.min(raw.length - 1, Math.floor(elapsed / framesPerChar))] : '';
        return {
                lcd: typed,
                opBadge: '',
                pressedChar: curChar,
        };
};




export const CalcPress: React.FC<CalcPressProps> = ({
        title,
        steps,
        footnote,
        footnoteAt = 0,
        carry,
        marks,
        beats,
        f: fProp,
}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);


        let curIdx = -1;
        for (let i = 0; i < steps.length; i++) {
                if (f >= steps[i].at) curIdx = i;
        }
        const curStep = curIdx >= 0 ? steps[curIdx] : null;
        const {lcd: lcdText, opBadge, pressedChar} = getTypedCalcState(steps, curIdx, f);
        const pressPulse = curStep ? envFade(f, curStep.at, curStep.at + 18, 5) : 0;


        return (
                <div style={cardShell(STAGE_P.border, '18px 30px')}>
                        {carry && <CarryOver {...carry} f={f} />}
                        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16}}>
                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 50, lineHeight: 1.04, color: STAGE_P.gold, whiteSpace: 'nowrap'}}>
                                        {title}
                                </span>
                                <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 48, lineHeight: 1, color: STAGE_P.blue}}>
                                        IIBF CALC
                                </span>
                        </div>


                        <div style={{display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 24, flex: 1, alignItems: 'center', marginTop: 10, marginBottom: 8}}>
                                {/* Left: True-Typing LCD Display + Key Sequence Tape */}
                                <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
                                        <div
                                                style={{
                                                        position: 'relative',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'space-between',
                                                        padding: '22px 28px',
                                                        borderRadius: 20,
                                                        background: '#08141E',
                                                        border: `4px solid ${STAGE_P.gold}`,
                                                        fontFamily: FT.mono,
                                                        fontWeight: 700,
                                                        fontSize: fitFont(lcdText, 90, 13, 60),
                                                        lineHeight: 1.02,
                                                        color: STAGE_P.gold,
                                                        whiteSpace: 'nowrap',
                                                }}
                                        >
                                                <span style={{fontSize: 52, color: STAGE_P.blue, minWidth: 44, textAlign: 'left'}}>
                                                        {opBadge}
                                                </span>
                                                <span style={{textAlign: 'right', flex: 1}}>{lcdText}</span>
                                                <RowPenMark marks={marks} keys={[`value:${lcdText}`, 'display']} f={f} />
                                        </div>


                                        <div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
                                                {steps.map((st, i) => {
                                                        const active = f >= st.at;
                                                        const isNow = i === curIdx;
                                                        return (
                                                                <div
                                                                        key={`${st.key}-${i}`}
                                                                        style={{
                                                                                position: 'relative',
                                                                                opacity: active ? 1 : 0.25,
                                                                                transform: isNow ? `translateY(${pressPulse * 4}px) scale(${1 + pressPulse * 0.04})` : 'none',
                                                                                padding: '10px 20px',
                                                                                borderRadius: 14,
                                                                                background: isNow ? STAGE_P.goldBg : STAGE_P.surface2,
                                                                                border: `3px solid ${isNow ? STAGE_P.gold : STAGE_P.border}`,
                                                                                fontFamily: FT.mono,
                                                                                fontWeight: 700,
                                                                                fontSize: 52,
                                                                                lineHeight: 1,
                                                                                color: isNow ? STAGE_P.gold : STAGE_P.ink,
                                                                        }}
                                                                >
                                                                        {st.key}
                                                                        <RowPenMark marks={marks} keys={[`key:${i}`, `key:${st.key}`]} f={f} />
                                                                </div>
                                                        );
                                                })}
                                        </div>


                                        {footnote && f >= footnoteAt && (
                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, lineHeight: 1.1, color: STAGE_P.soft}}>
                                                        {footnote}
                                                </div>
                                        )}
                                </div>


                                {/* Right: Tactile IIBF Basic Keypad (lights the single digit being typed!) */}
                                <div
                                        style={{
                                                display: 'grid',
                                                gridTemplateColumns: 'repeat(4, 1fr)',
                                                gap: 10,
                                                padding: 16,
                                                borderRadius: 22,
                                                background: STAGE_P.bgDeep,
                                                border: `3px solid ${STAGE_P.border}`,
                                        }}
                                >
                                        {IIBF_KEYS.map((k) => {
                                                const lit = pressedChar === k;
                                                const isEq = k === '=';
                                                return (
                                                        <div
                                                                key={k}
                                                                style={{
                                                                        gridColumn: isEq ? 'span 3' : undefined,
                                                                        padding: '8px 0',
                                                                        borderRadius: 12,
                                                                        background: lit ? STAGE_P.gold : isEq ? STAGE_P.blueBg : STAGE_P.surface2,
                                                                        border: `2px solid ${lit ? STAGE_P.gold : isEq ? STAGE_P.blue : STAGE_P.border}`,
                                                                        transform: lit ? 'translateY(3px) scale(0.95)' : 'none',
                                                                        textAlign: 'center',
                                                                        fontFamily: FT.mono,
                                                                        fontWeight: 700,
                                                                        fontSize: 48,
                                                                        lineHeight: 1.05,
                                                                        color: lit ? STAGE_P.bgDeep : isEq ? STAGE_P.blue : STAGE_P.ink,
                                                                }}
                                                        >
                                                                {k}
                                                        </div>
                                                );
                                        })}
                                </div>
                        </div>


                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.gold} /> : <div style={{height: 6}} />}
                </div>
        );
};




// ---------------------------------------------------------------------------
// EXISTING 12 STAGE PARTS (r2 polish + Pen marks + LayoutVariants + CompareColumns fix)
// ---------------------------------------------------------------------------
export type TitleCardProps = {
        kicker?: string;
        title: string;
        subtitle?: string;
        badge?: string;
        variant?: LayoutVariant;
        module?: ModuleKey;
        beats?: number[];
        f?: number;
};




export const TitleCard: React.FC<TitleCardProps> = ({
        kicker,
        title,
        subtitle,
        badge,
        variant = 'default',
        module = 'A',
        beats,
        f: fProp,
}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const acc = MODULE_ACCENT[module].fg;
        const isShort = !subtitle && !badge;
        const titleSize = isShort ? fitFont(title, 108, 22, 72) : fitFont(title, 82, 26, 58);
        const subSize = subtitle ? fitFont(subtitle, 56, 44, 48) : 56;
        const alignLeft = variant === 'spotlight';




        return (
                <div
                        style={{
                                ...cardShell(bs.pulse > 0.1 ? acc : STAGE_P.border, isShort ? '48px 56px' : '32px 48px'),
                                alignItems: alignLeft ? 'flex-start' : 'center',
                                textAlign: alignLeft ? 'left' : 'center',
                        }}
                >
                        {kicker ? (
                                <div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: isShort ? 56 : 48, lineHeight: 1.05, color: acc, letterSpacing: 1.4}}>
                                        {kicker}
                                </div>
                        ) : (
                                <div style={{height: 8}} />
                        )}




                        <div style={{display: 'flex', flexDirection: 'column', alignItems: alignLeft ? 'flex-start' : 'center', gap: 20, width: '100%'}}>
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: titleSize, lineHeight: 1.08, color: STAGE_P.ink}}>{title}</div>
                                {isShort && <div style={{width: 240, height: 8, borderRadius: 4, background: acc}} />}
                                {subtitle && <div style={{fontFamily: FT.sans, fontWeight: 500, fontSize: subSize, lineHeight: 1.18, color: STAGE_P.soft}}>{subtitle}</div>}
                                {badge && (
                                        <div
                                                style={{
                                                        padding: '12px 32px',
                                                        borderRadius: 16,
                                                        background: STAGE_P.blueBg,
                                                        border: `3px solid ${STAGE_P.blue}`,
                                                        fontFamily: FT.mono,
                                                        fontWeight: 700,
                                                        fontSize: 48,
                                                        lineHeight: 1.05,
                                                        color: STAGE_P.blue,
                                                }}
                                        >
                                                {badge}
                                        </div>
                                )}
                        </div>




                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={acc} /> : <div style={{height: 6}} />}
                </div>
        );
};




export type RateBoardRow = {id: string; label: string; value: string; tone?: Tone; tag?: string; at?: number};
export type RateBoardProps = {
        title: string;
        subtitle?: string;
        rows: RateBoardRow[];
        highlightId?: string;
        ringIds?: string[];
        roll?: boolean;
        variant?: LayoutVariant;
        marks?: PenMark[];
        beats?: number[];
        f?: number;
};




export const RateBoard: React.FC<RateBoardProps> = ({
        title,
        subtitle,
        rows,
        highlightId,
        ringIds = [],
        roll = true,
        variant = 'default',
        marks,
        beats,
        f: fProp,
}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const n = rows.length;
        const rowFont = n <= 2 ? 74 : n === 3 ? 64 : n === 4 ? 54 : 48;
        const valFont = n <= 2 ? 92 : n === 3 ? 76 : n === 4 ? 60 : 50;
        const rowPad = n <= 2 ? '32px 34px' : n === 3 ? '22px 28px' : n === 4 ? '12px 22px' : '7px 20px';
        const rowGap = n <= 2 ? 22 : n === 3 ? 16 : n === 4 ? 10 : 7;
        const isGrid = variant === 'split' && n === 4;




        return (
                <div style={cardShell(STAGE_P.border, n >= 5 ? '18px 28px' : '20px 30px')}>
                        <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 14}}>
                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: fitFont(title, n >= 5 ? 48 : 52, 22, 48), lineHeight: 1.05, color: STAGE_P.gold, whiteSpace: 'nowrap'}}>
                                        {title}
                                </span>
                                {subtitle && (
                                        <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 48, lineHeight: 1.05, color: STAGE_P.dim, whiteSpace: 'nowrap'}}>
                                                {subtitle}
                                        </span>
                                )}
                        </div>




                        <div
                                style={{
                                        display: isGrid ? 'grid' : 'flex',
                                        gridTemplateColumns: isGrid ? '1fr 1fr' : undefined,
                                        flexDirection: isGrid ? undefined : 'column',
                                        gap: rowGap,
                                        flex: 1,
                                        justifyContent: 'center',
                                        alignContent: 'center',
                                }}
                        >
                                {rows.map((r, i) => {
                                        const enter = r.at === undefined ? 1 : prog(f, r.at, 16);
                                        const tc = toneColors(r.tone ?? 'neutral');
                                        const isRing = ringIds.includes(r.id) || highlightId === r.id;
                                        const isBeatFocus = false;
                                        const framed = isRing || isBeatFocus;




                                        return (
                                                <div
                                                        key={r.id}
                                                        style={{
                                                                position: 'relative',
                                                                opacity: Math.max(0.18, enter),
                                                                transform: `translateY(${(1 - enter) * 12}px)`,
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'space-between',
                                                                gap: 16,
                                                                padding: rowPad,
                                                                paddingRight: hasMarginMark(marks, [`row:${r.id}`, `row:${r.label}`, `row:${i}`, `value:${r.value}`]) ? 96 : undefined,
                                                                borderRadius: 18,
                                                                background: framed ? tc.bg : STAGE_P.surface2,
                                                                border: `3px solid ${framed ? tc.border : STAGE_P.borderSoft}`,
                                                                boxShadow: isRing ? `0 0 0 4px ${tc.border}` : 'none',
                                                        }}
                                                >
                                                        <div style={{display: 'flex', alignItems: 'center', gap: 14, minWidth: 0}}>
                                                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: fitFont(r.label, rowFont, 22, 48), lineHeight: 1.05, color: STAGE_P.ink, whiteSpace: 'nowrap'}}>
                                                                        {r.label}
                                                                </span>
                                                                {r.tag && (
                                                                        <span
                                                                                style={{
                                                                                        padding: '4px 12px',
                                                                                        borderRadius: 10,
                                                                                        background: tc.bg,
                                                                                        border: `2px solid ${tc.border}`,
                                                                                        fontFamily: FT.mono,
                                                                                        fontWeight: 700,
                                                                                        fontSize: 48,
                                                                                        lineHeight: 1,
                                                                                        color: tc.fg,
                                                                                        whiteSpace: 'nowrap',
                                                                                }}
                                                                        >
                                                                                {r.tag}
                                                                        </span>
                                                                )}
                                                        </div>
                                                        <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: fitFont(r.value, valFont, 12, 48), lineHeight: 1.02, color: tc.fg, whiteSpace: 'nowrap'}}>
                                                                {roll && r.at !== undefined ? rollRate(r.value, enter) : r.value}
                                                        </span>
                                                        <RowPenMark marks={marks} keys={[`row:${r.label}`, `row:${r.id}`, `row:${i}`, `value:${r.value}`]} f={f} />
                                                </div>
                                        );
                                })}
                        </div>




                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.blue} /> : <div style={{height: 6}} />}
                </div>
        );
};




export type LadderRung = {id: string; label: string; formula?: string; value?: string; tone?: Tone; at?: number; activeAt?: number};
export type RateLadderProps = {title?: string; rungs: LadderRung[]; roll?: boolean; marks?: PenMark[]; beats?: number[]; f?: number};




export const RateLadder: React.FC<RateLadderProps> = ({title, rungs, roll = true, marks, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const n = rungs.length;
        const compact = n >= 5;
        const rowPad = n <= 3 ? '24px 30px' : n === 4 ? '14px 24px' : '7px 18px';
        const rowGap = n <= 3 ? 18 : n === 4 ? 12 : 7;




        return (
                <div style={cardShell(STAGE_P.border, compact ? '16px 28px' : '24px 34px')}>
                        {title ? (
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: compact ? 48 : 54, lineHeight: 1.05, color: STAGE_P.gold, whiteSpace: 'nowrap'}}>
                                        {title}
                                </div>
                        ) : (
                                <div style={{height: 4}} />
                        )}




                        <div style={{display: 'flex', flexDirection: 'column', gap: rowGap, flex: 1, justifyContent: 'center'}}>
                                {rungs.map((r, i) => {
                                        const enter = r.at === undefined ? 1 : prog(f, r.at, 14);
                                        const isLit = r.activeAt !== undefined && f >= r.activeAt;
                                        const tc = toneColors(r.tone ?? 'neutral');




                                        return (
                                                <div
                                                        key={r.id}
                                                        style={{
                                                                position: 'relative',
                                                                opacity: Math.max(0.22, enter),
                                                                transform: `translateX(${(1 - enter) * -14}px)`,
                                                                display: 'grid',
                                                                gridTemplateColumns: r.formula ? '1.15fr 1.25fr auto' : '1.4fr auto',
                                                                alignItems: 'center',
                                                                gap: 18,
                                                                padding: rowPad,
                                                                borderRadius: 16,
                                                                background: isLit ? tc.bg : STAGE_P.surface2,
                                                                border: `3px solid ${isLit ? tc.border : STAGE_P.borderSoft}`,
                                                        }}
                                                >
                                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: fitFont(r.label, n <= 3 ? 66 : compact ? 48 : 56, 18, 48), lineHeight: 1.05, color: STAGE_P.ink, whiteSpace: 'nowrap'}}>
                                                                {r.label}
                                                        </span>
                                                        {r.formula && (
                                                                <span style={{fontFamily: FT.mono, fontWeight: 500, fontSize: fitFont(r.formula, 48, 22, 48), lineHeight: 1.05, color: STAGE_P.soft, whiteSpace: 'nowrap'}}>
                                                                        {r.formula}
                                                                </span>
                                                        )}
                                                        {r.value && (
                                                                <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: fitFont(r.value, n <= 3 ? 74 : compact ? 48 : 58, 12, 48), lineHeight: 1.05, color: tc.fg, textAlign: 'right', whiteSpace: 'nowrap'}}>
                                                                        {roll && r.at !== undefined ? rollRate(r.value, enter) : r.value}
                                                                </span>
                                                        )}
                                                        <RowPenMark marks={marks} keys={[`row:${r.label}`, `rung:${r.id}`, `row:${i}`, ...(r.value ? [`value:${r.value}`] : [])]} f={f} />
                                                </div>
                                        );
                                })}
                        </div>




                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.gold} /> : <div style={{height: 6}} />}
                </div>
        );
};




export type FlowDiagramProps = {
        title?: string;
        leftLabel: string;
        centerLabel?: string;
        rightLabel: string;
        direction: 'in' | 'out' | 'both';
        amount?: string;
        verdict?: string;
        verdictAt?: number;
        highlightDesk?: boolean;
        beats?: number[];
        f?: number;
};




export const FlowDiagram: React.FC<FlowDiagramProps> = ({
        title,
        leftLabel,
        centerLabel = 'BANK DESK',
        rightLabel,
        direction,
        amount,
        verdict,
        verdictAt = 0,
        highlightDesk = true,
        beats,
        f: fProp,
}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const mainTone: Tone = direction === 'in' ? 'buy' : direction === 'out' ? 'sell' : 'blue';
        const tc = toneColors(mainTone);
        const showVerdict = verdict && f >= verdictAt;
        const arrowText = direction === 'in' ? 'IN → BUY' : direction === 'out' ? 'OUT → SELL' : 'IN / OUT';
        const headerTitle = title ?? (direction === 'in' ? 'CURRENCY COMING IN → BANK BUYS' : direction === 'out' ? 'CURRENCY GOING OUT → BANK SELLS' : 'BANK DESK FLOW');




        return (
                <div style={cardShell(STAGE_P.border, '28px 40px')}>
                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 54, lineHeight: 1.05, color: STAGE_P.gold}}>{headerTitle}</div>




                        <div style={{display: 'grid', gridTemplateColumns: '1fr auto 1.2fr auto 1fr', alignItems: 'center', gap: 20}}>
                                <div style={{padding: '38px 24px', borderRadius: 22, background: STAGE_P.surface2, border: `3px solid ${STAGE_P.border}`, textAlign: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: fitFont(leftLabel, 62, 16, 48), lineHeight: 1.1, color: STAGE_P.ink}}>
                                        {leftLabel}
                                </div>
                                <div style={{textAlign: 'center', color: tc.fg, fontFamily: FT.mono, fontWeight: 700, fontSize: 72}}>{direction === 'out' ? '←' : '→'}</div>
                                <div style={{padding: '36px 28px', borderRadius: 24, background: highlightDesk ? tc.bg : STAGE_P.surface2, border: `4px solid ${highlightDesk ? tc.border : STAGE_P.border}`, boxShadow: highlightDesk ? `0 0 0 6px ${tc.bg}` : 'none', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 12}}>
                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 64, lineHeight: 1.05, color: STAGE_P.ink}}>{centerLabel}</span>
                                        <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 54, lineHeight: 1.05, color: tc.fg}}>{arrowText}</span>
                                </div>
                                <div style={{textAlign: 'center', color: tc.fg, fontFamily: FT.mono, fontWeight: 700, fontSize: 72}}>{direction === 'in' ? '←' : '→'}</div>
                                <div style={{padding: '38px 24px', borderRadius: 22, background: STAGE_P.surface2, border: `3px solid ${STAGE_P.border}`, textAlign: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: fitFont(rightLabel, 62, 16, 48), lineHeight: 1.1, color: STAGE_P.ink}}>
                                        {rightLabel}
                                </div>
                        </div>




                        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, flexWrap: 'wrap'}}>
                                {amount && (
                                        <span style={{padding: '14px 28px', borderRadius: 18, background: STAGE_P.surface2, border: `3px solid ${STAGE_P.border}`, fontFamily: FT.mono, fontWeight: 700, fontSize: 56, lineHeight: 1.05, color: STAGE_P.blue}}>
                                                {amount}
                                        </span>
                                )}
                                {showVerdict && (
                                        <span style={{opacity: prog(f, verdictAt, 14), padding: '14px 32px', borderRadius: 18, background: tc.bg, border: `3px solid ${tc.border}`, fontFamily: FT.sans, fontWeight: 700, fontSize: 56, lineHeight: 1.05, color: tc.fg}}>
                                                {verdict}
                                        </span>
                                )}
                        </div>




                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={tc.fg} /> : <div style={{height: 6}} />}
                </div>
        );
};




export type DealRow = {deal: string; rate: string; status?: 'tick' | 'cross' | 'trap' | 'neutral'; at?: number};
export type DealTableProps = {title?: string; rows: DealRow[]; highlightId?: string; marks?: PenMark[]; beats?: number[]; f?: number};




export const DealTable: React.FC<DealTableProps> = ({title, rows, highlightId, marks, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const n = rows.length;
        const dense = n >= 5;
        const rowPad = n <= 3 ? '24px 26px' : n === 4 ? '14px 22px' : '5px 18px';
        const rowGap = n <= 3 ? 18 : n === 4 ? 12 : 5;




        return (
                <div style={cardShell(STAGE_P.border, dense ? '14px 26px' : '24px 34px')}>
                        {title ? (
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: dense ? 48 : 54, lineHeight: 1.05, color: STAGE_P.gold, whiteSpace: 'nowrap'}}>
                                        {title}
                                </div>
                        ) : (
                                <div style={{height: 4}} />
                        )}




                        <div style={{display: 'flex', flexDirection: 'column', gap: rowGap, flex: 1, justifyContent: 'center'}}>
                                {rows.map((r, i) => {
                                        const enter = r.at === undefined ? 1 : prog(f, r.at, 14);
                                        const isTrap = r.status === 'trap';
                                        const isTick = r.status === 'tick';
                                        const isCross = r.status === 'cross';
                                        const tone: Tone = isTrap ? 'violet' : isTick ? 'buy' : isCross ? 'sell' : 'blue';
                                        const tc = toneColors(tone);
                                        const isFocus = highlightId !== undefined && (highlightId === r.deal || highlightId === String(i));




                                        return (
                                                <div
                                                        key={`${r.deal}-${i}`}
                                                        style={{
                                                                position: 'relative',
                                                                opacity: Math.max(0.2, enter),
                                                                transform: `translateY(${(1 - enter) * 10}px)`,
                                                                display: 'grid',
                                                                gridTemplateColumns: '1.55fr 0.95fr auto',
                                                                alignItems: 'center',
                                                                gap: 16,
                                                                padding: rowPad,
                                                                borderRadius: 14,
                                                                background: isTrap || isFocus ? tc.bg : STAGE_P.surface2,
                                                                border: `3px solid ${isTrap || isFocus ? tc.border : STAGE_P.borderSoft}`,
                                                        }}
                                                >
                                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: fitFont(r.deal, n <= 3 ? 62 : dense ? 48 : 54, 28, 48), lineHeight: 1.05, color: STAGE_P.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                                                                {r.deal}
                                                        </span>
                                                        <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: fitFont(r.rate, n <= 3 ? 60 : dense ? 48 : 52, 18, 48), lineHeight: 1.05, color: tc.fg, textAlign: 'right', whiteSpace: 'nowrap'}}>
                                                                {r.rate}
                                                        </span>
                                                        <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 48, lineHeight: 1, color: tc.fg, minWidth: 64, textAlign: 'center'}}>
                                                                {isTick ? 'OK' : isCross ? 'NO' : isTrap ? 'TRAP' : '→'}
                                                        </span>
                                                        <RowPenMark marks={marks} keys={[`row:${i}`, `row:${r.deal}`, `value:${r.rate}`]} f={f} />
                                                </div>
                                        );
                                })}
                        </div>




                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.blue} /> : <div style={{height: 6}} />}
                </div>
        );
};




export type CalcKey = {label: string; tone?: 'num' | 'op' | 'eq' | 'result'; at?: number};
export type CalcStripProps = {title?: string; keys: CalcKey[]; footnote?: string; footnoteAt?: number; marks?: PenMark[]; beats?: number[]; f?: number};




export const CalcStrip: React.FC<CalcStripProps> = ({title, keys, footnote, footnoteAt = 0, marks, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const resIdx = keys.findIndex((k) => k.tone === 'result');
        const exprKeys = resIdx >= 0 ? keys.slice(0, resIdx) : keys;
        const resKey = resIdx >= 0 ? keys[resIdx] : null;
        const exprChars = exprKeys.reduce((acc, k) => acc + k.label.length + 2, 0);
        const exprFont = exprChars > 24 ? 72 : exprChars > 18 ? 84 : 96;
        const resFont = resKey ? fitFont(resKey.label, 136, 11, 88) : 120;
        const resEnter = resKey ? (resKey.at === undefined ? 1 : prog(f, resKey.at, 14)) : 0;




        return (
                <div style={cardShell(STAGE_P.border, '28px 40px')}>
                        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16}}>
                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 54, lineHeight: 1.05, color: STAGE_P.gold}}>
                                        {title ?? 'CALCULATOR STEP'}
                                </span>
                                <span style={{padding: '6px 20px', borderRadius: 12, background: STAGE_P.blueBg, border: `2px solid ${STAGE_P.blue}`, fontFamily: FT.mono, fontWeight: 700, fontSize: 48, lineHeight: 1, color: STAGE_P.blue}}>
                                        KEYS
                                </span>
                        </div>




                        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 18, width: '100%'}}>
                                {exprKeys.map((k, i) => {
                                        const enter = k.at === undefined ? 1 : prog(f, k.at, 12);
                                        const isOp = k.tone === 'op' || k.tone === 'eq';
                                        const isFocus = false;
                                        return (
                                                <div
                                                        key={`${k.label}-${i}`}
                                                        style={{
                                                                position: 'relative',
                                                                opacity: Math.max(0.18, enter),
                                                                transform: `scale(${0.92 + 0.08 * enter})`,
                                                                padding: '16px 28px',
                                                                borderRadius: 20,
                                                                background: isOp ? STAGE_P.blueBg : STAGE_P.surface2,
                                                                border: `3px solid ${isFocus ? STAGE_P.gold : isOp ? STAGE_P.blue : STAGE_P.border}`,
                                                                fontFamily: FT.mono,
                                                                fontWeight: 700,
                                                                fontSize: exprFont,
                                                                lineHeight: 1.02,
                                                                color: isOp ? STAGE_P.blue : STAGE_P.ink,
                                                                whiteSpace: 'nowrap',
                                                        }}
                                                >
                                                        {k.label}
                                                        <RowPenMark marks={marks} keys={[`key:${i}`, `value:${k.label}`]} f={f} />
                                                </div>
                                        );
                                })}
                        </div>




                        {resKey && (
                                <div
                                        style={{
                                                position: 'relative',
                                                opacity: Math.max(0.2, resEnter),
                                                transform: `scale(${0.95 + 0.05 * resEnter})`,
                                                alignSelf: 'center',
                                                padding: '16px 48px',
                                                borderRadius: 22,
                                                background: STAGE_P.goldBg,
                                                border: `4px solid ${STAGE_P.gold}`,
                                                fontFamily: FT.mono,
                                                fontWeight: 700,
                                                fontSize: resFont,
                                                lineHeight: 1.02,
                                                color: STAGE_P.gold,
                                                whiteSpace: 'nowrap',
                                        }}
                                >
                                        {resKey.label}
                                        <RowPenMark marks={marks} keys={[`value:${resKey.label}`, 'result']} f={f} />
                                </div>
                        )}




                        {footnote && f >= footnoteAt && (
                                <div style={{opacity: prog(f, footnoteAt, 14), textAlign: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: fitFont(footnote, 50, 48, 48), lineHeight: 1.12, color: STAGE_P.soft}}>
                                        {footnote}
                                </div>
                        )}




                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.gold} /> : <div style={{height: 6}} />}
                </div>
        );
};




export type CaseSegment = {text: string; tone?: 'inr' | 'usd' | 'date' | 'warn' | 'buy' | 'sell' | 'plain'};
export type CaseLine = {parts: CaseSegment[]; at?: number};
export type CaseCardProps = {kicker?: string; lines: CaseLine[]; summary?: string; summaryAt?: number; variant?: LayoutVariant; marks?: PenMark[]; beats?: number[]; f?: number};




const segColor = (t: CaseSegment['tone'] = 'plain') => {
        switch (t) {
                case 'inr':
                        return STAGE_P.gold;
                case 'usd':
                        return STAGE_P.blue;
                case 'date':
                        return STAGE_P.violet;
                case 'warn':
                        return STAGE_P.sell;
                case 'buy':
                        return STAGE_P.buy;
                case 'sell':
                        return STAGE_P.sell;
                default:
                        return STAGE_P.ink;
        }
};




export const CaseCard: React.FC<CaseCardProps> = ({kicker, lines, summary, summaryAt = 0, variant = 'default', marks, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const n = lines.length;
        const bodySize = n === 1 ? 72 : n === 2 ? 58 : 50;
        const linePad = n === 1 ? '26px 26px' : n === 2 ? '16px 20px' : '10px 18px';
        const accentBorder = variant === 'spotlight' ? STAGE_P.gold : STAGE_P.border;




        return (
                <div style={cardShell(accentBorder, n >= 3 ? '20px 32px' : '24px 36px')}>
                        {kicker ? <div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 48, lineHeight: 1.05, color: STAGE_P.gold}}>{kicker}</div> : <div style={{height: 4}} />}




                        <div style={{display: 'flex', flexDirection: 'column', gap: n >= 3 ? 10 : 16, flex: 1, justifyContent: 'center'}}>
                                {lines.map((ln, i) => {
                                        const enter = i === 0 || ln.at === undefined ? 1 : prog(f, ln.at, 14);
                                        const isFocus = ln.at !== undefined && f >= ln.at && f < ln.at + 36;
                                        return (
                                                <div
                                                        key={i}
                                                        style={{
                                                                position: 'relative',
                                                                opacity: Math.max(0.22, enter),
                                                                padding: linePad,
                                                                borderRadius: 16,
                                                                background: isFocus ? STAGE_P.surface2 : 'rgba(28, 44, 71, 0.5)',
                                                                borderLeft: `8px solid ${isFocus ? STAGE_P.gold : STAGE_P.border}`,
                                                                fontFamily: FT.sans,
                                                                fontWeight: 700,
                                                                fontSize: bodySize,
                                                                lineHeight: 1.16,
                                                        }}
                                                >
                                                        {ln.parts.map((seg, j) => (
                                                                <span key={j} style={{color: segColor(seg.tone), fontFamily: seg.tone === 'inr' || seg.tone === 'usd' || seg.tone === 'date' ? FT.mono : FT.sans}}>
                                                                        {seg.text}
                                                                </span>
                                                        ))}
                                                        <RowPenMark marks={marks} keys={[`row:${i}`]} f={f} />
                                                </div>
                                        );
                                })}
                        </div>




                        {summary && f >= summaryAt && (
                                <div style={{opacity: prog(f, summaryAt, 14), padding: '12px 24px', borderRadius: 16, background: STAGE_P.goldBg, border: `3px solid ${STAGE_P.gold}`, fontFamily: FT.sans, fontWeight: 700, fontSize: 50, lineHeight: 1.08, color: STAGE_P.gold}}>
                                        {summary}
                                </div>
                        )}




                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.violet} /> : <div style={{height: 6}} />}
                </div>
        );
};




// CompareColumns: fixed 3-column bottom pill clipping (tight vertical budget inside 566 px)
export type CompareCol = {heading: string; tone?: Tone; items: {text: string; at?: number}[]; footer?: string; footerAt?: number};
export type CompareColumnsProps = {title?: string; columns: CompareCol[]; marks?: PenMark[]; beats?: number[]; f?: number};




export const CompareColumns: React.FC<CompareColumnsProps> = ({title, columns, marks, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const colCount = Math.max(2, Math.min(3, columns.length));
        const itemSize = colCount === 3 ? 48 : 56;




        return (
                <div style={cardShell(STAGE_P.border, '14px 24px')}>
                        {title ? (
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, lineHeight: 1.04, color: STAGE_P.gold, whiteSpace: 'nowrap'}}>
                                        {title}
                                </div>
                        ) : (
                                <div style={{height: 4}} />
                        )}




                        <div
                                style={{
                                        display: 'grid',
                                        gridTemplateColumns: `repeat(${colCount}, 1fr)`,
                                        gap: 16,
                                        flex: 1,
                                        alignItems: 'stretch',
                                        marginTop: 8,
                                        marginBottom: 8,
                                        minHeight: 0,
                                }}
                        >
                                {columns.slice(0, 3).map((col, cIdx) => {
                                        const tc = toneColors(col.tone ?? 'blue');
                                        const isFocus = false;
                                        return (
                                                <div
                                                        key={col.heading}
                                                        style={{
                                                                position: 'relative',
                                                                padding: colCount === 3 ? '12px 16px' : '18px 22px',
                                                                borderRadius: 18,
                                                                background: STAGE_P.surface2,
                                                                border: `3px solid ${isFocus ? tc.border : STAGE_P.borderSoft}`,
                                                                display: 'flex',
                                                                flexDirection: 'column',
                                                                gap: colCount === 3 ? 6 : 12,
                                                                minHeight: 0,
                                                        }}
                                                >
                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: fitFont(col.heading, colCount === 2 ? 54 : 48, 18, 48), lineHeight: 1.05, color: tc.fg, paddingBottom: 6, borderBottom: `2px solid ${STAGE_P.border}`}}>
                                                                {col.heading}
                                                        </div>
                                                        {col.items.map((it, i) => {
                                                                const enter = i === 0 || it.at === undefined ? 1 : prog(f, it.at, 14);
                                                                return (
                                                                        <div key={i} style={{opacity: Math.max(0.2, enter), fontFamily: FT.sans, fontWeight: 500, fontSize: itemSize, lineHeight: 1.08, color: STAGE_P.ink}}>
                                                                                {it.text}
                                                                        </div>
                                                                );
                                                        })}
                                                        {col.footer && (col.footerAt === undefined || f >= col.footerAt) && (
                                                                <div
                                                                        style={{
                                                                                marginTop: 'auto',
                                                                                padding: '6px 14px',
                                                                                borderRadius: 12,
                                                                                background: tc.bg,
                                                                                border: `2px solid ${tc.border}`,
                                                                                fontFamily: FT.mono,
                                                                                fontWeight: 700,
                                                                                fontSize: 48,
                                                                                lineHeight: 1.04,
                                                                                color: tc.fg,
                                                                                whiteSpace: 'nowrap',
                                                                        }}
                                                                >
                                                                        {col.footer}
                                                                </div>
                                                        )}
                                                        <RowPenMark marks={marks} keys={[`col:${cIdx}`, `col:${col.heading}`]} f={f} />
                                                </div>
                                        );
                                })}
                        </div>




                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.blue} /> : <div style={{height: 6}} />}
                </div>
        );
};




export type QuizOption = {label: string; text: string; correct?: boolean; at?: number};
export type QuizCardProps = {
        kicker?: string;
        question: string;
        options?: QuizOption[];
        answer: string;
        holdEnd: number;
        explanation?: string;
        variant?: LayoutVariant;
        marks?: PenMark[];
        beats?: number[];
        f?: number;
};




export const QuizCard: React.FC<QuizCardProps> = ({
        kicker = 'EXAM CHECK',
        question,
        options,
        answer,
        holdEnd,
        explanation,
        variant = 'default',
        marks,
        beats,
        f: fProp,
}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const revealed = f >= holdEnd;
        const revealP = revealed ? prog(f, holdEnd, 14) : 0;
        const hasOpts = Boolean(options && options.length > 0);
        const qSize = hasOpts ? fitFont(question, 54, 48, 48) : fitFont(question, 78, 38, 56);
        const centered = variant === 'spotlight' && !hasOpts;




        return (
                <div style={{...cardShell(revealed ? STAGE_P.buy : STAGE_P.gold, hasOpts ? '20px 32px' : '30px 42px'), textAlign: centered ? 'center' : 'left'}}>
                        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                                <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 50, lineHeight: 1.05, color: STAGE_P.gold}}>{kicker}</span>
                                <span style={{padding: '6px 22px', borderRadius: 14, background: revealed ? STAGE_P.buyBg : STAGE_P.goldBg, border: `3px solid ${revealed ? STAGE_P.buy : STAGE_P.gold}`, fontFamily: FT.mono, fontWeight: 700, fontSize: 48, lineHeight: 1, color: revealed ? STAGE_P.buy : STAGE_P.gold}}>
                                        {revealed ? 'ANSWER' : 'THINK'}
                                </span>
                        </div>




                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: qSize, lineHeight: 1.18, color: STAGE_P.ink}}>{question}</div>




                        {hasOpts && options && (
                                <div style={{display: 'grid', gridTemplateColumns: options.length >= 4 ? '1fr 1fr' : '1fr', gap: 10}}>
                                        {options.map((op) => {
                                                const enter = op.at === undefined ? 1 : prog(f, op.at, 12);
                                                const isWin = revealed && Boolean(op.correct);
                                                return (
                                                        <div
                                                                key={op.label}
                                                                style={{
                                                                        position: 'relative',
                                                                        opacity: Math.max(0.22, enter),
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                        gap: 14,
                                                                        padding: '8px 16px',
                                                                        borderRadius: 14,
                                                                        background: isWin ? STAGE_P.buyBg : STAGE_P.surface2,
                                                                        border: `3px solid ${isWin ? STAGE_P.buy : STAGE_P.borderSoft}`,
                                                                        fontFamily: FT.sans,
                                                                        fontWeight: isWin ? 700 : 500,
                                                                        fontSize: 48,
                                                                        lineHeight: 1.1,
                                                                        color: isWin ? STAGE_P.buy : STAGE_P.ink,
                                                                }}
                                                        >
                                                                <span style={{fontFamily: FT.mono, fontWeight: 700, color: isWin ? STAGE_P.buy : STAGE_P.gold}}>{op.label}</span>
                                                                <span>{op.text}</span>
                                                                <RowPenMark marks={marks} keys={[`opt:${op.label}`]} f={f} />
                                                        </div>
                                                );
                                        })}
                                </div>
                        )}




                        {revealed ? (
                                <div style={{position: 'relative', opacity: revealP, padding: hasOpts ? '12px 22px' : '20px 28px', borderRadius: 18, background: STAGE_P.buyBg, border: `3px solid ${STAGE_P.buy}`, display: 'flex', flexDirection: 'column', gap: 6}}>
                                        <div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: hasOpts ? 48 : 60, lineHeight: 1.08, color: STAGE_P.buy}}>{answer}</div>
                                        {explanation && <div style={{fontFamily: FT.sans, fontWeight: 500, fontSize: 48, lineHeight: 1.14, color: STAGE_P.ink}}>{explanation}</div>}
                                        <RowPenMark marks={marks} keys={['answer']} f={f} />
                                </div>
                        ) : (
                                <div style={{padding: '16px 26px', borderRadius: 18, background: STAGE_P.goldBg, border: `3px dashed ${STAGE_P.gold}`, fontFamily: FT.sans, fontWeight: 700, fontSize: 50, lineHeight: 1.1, color: STAGE_P.gold, textAlign: 'center'}}>
                                        Say your answer before the timer ends
                                </div>
                        )}




                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={revealed ? STAGE_P.buy : STAGE_P.gold} /> : <div style={{height: 6}} />}
                </div>
        );
};




export type ChecklistItem = {text: string; at?: number; checkedAt?: number};
export type ChecklistCardProps = {title: string; items: ChecklistItem[]; beats?: number[]; f?: number};




export const ChecklistCard: React.FC<ChecklistCardProps> = ({title, items, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const n = items.length;
        const dense = n >= 5;
        const itemPad = n <= 3 ? '22px 24px' : n === 4 ? '14px 20px' : '6px 18px';
        const itemGap = n <= 3 ? 18 : n === 4 ? 12 : 7;




        return (
                <div style={cardShell(STAGE_P.border, dense ? '16px 28px' : '24px 36px')}>
                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: dense ? 48 : 54, lineHeight: 1.05, color: STAGE_P.gold}}>{title}</div>




                        <div style={{display: 'flex', flexDirection: 'column', gap: itemGap, flex: 1, justifyContent: 'center'}}>
                                {items.map((it, i) => {
                                        const enter = i === 0 || it.at === undefined ? 1 : prog(f, it.at, 14);
                                        const checked = it.checkedAt !== undefined && f >= it.checkedAt;
                                        const isFocus = false;
                                        return (
                                                <div key={i} style={{opacity: Math.max(0.22, enter), display: 'flex', alignItems: 'center', gap: 18, padding: itemPad, borderRadius: 16, background: checked ? STAGE_P.buyBg : STAGE_P.surface2, border: `3px solid ${checked ? STAGE_P.buy : isFocus ? STAGE_P.gold : STAGE_P.borderSoft}`}}>
                                                        <span style={{width: 44, height: 44, borderRadius: 12, background: checked ? STAGE_P.buy : 'transparent', border: `3px solid ${checked ? STAGE_P.buy : STAGE_P.dim}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                                                                {checked && (
                                                                        <svg width={28} height={28} viewBox="0 0 28 28">
                                                                                <path d="M5 14 L11 20 L23 8" fill="none" stroke={STAGE_P.bgDeep} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
                                                                        </svg>
                                                                )}
                                                        </span>
                                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: fitFont(it.text, n <= 3 ? 62 : dense ? 48 : 54, 34, 48), lineHeight: 1.1, color: checked ? STAGE_P.ink : STAGE_P.soft}}>
                                                                {it.text}
                                                        </span>
                                                </div>
                                        );
                                })}
                        </div>




                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.buy} /> : <div style={{height: 6}} />}
                </div>
        );
};




export type MapBranch = {label: string; detail: string; tone: Tone; revealAt: number};
export type MindMapProps = {center: string; branches: MapBranch[]; beats?: number[]; f?: number};




export const MindMap: React.FC<MindMapProps> = ({center, branches, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const list = branches.slice(0, 4);




        return (
                <div style={{...cardShell(STAGE_P.borderSoft, '20px 30px'), background: 'rgba(21, 34, 56, 0.55)', alignItems: 'center'}}>
                        <div style={{padding: '12px 38px', borderRadius: 20, background: STAGE_P.goldBg, border: `3px solid ${STAGE_P.gold}`, fontFamily: FT.sans, fontWeight: 700, fontSize: 56, lineHeight: 1.05, color: STAGE_P.gold}}>
                                {center}
                        </div>




                        <div style={{width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, flex: 1, alignItems: 'stretch', marginTop: 16, marginBottom: 14}}>
                                {list.map((b, i) => {
                                        const tc = toneColors(b.tone);
                                        const revealed = f >= b.revealAt;
                                        const isFocus = f >= b.revealAt && f < b.revealAt + 36;
                                        const cleanLabel = b.label.replace(/^\s*\d+\.\s*/, '');
                                        return (
                                                <div key={b.label} style={{padding: '20px 26px', borderRadius: 22, background: revealed ? tc.bg : STAGE_P.surface, border: `3px solid ${revealed || isFocus ? tc.border : STAGE_P.border}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 10}}>
                                                        <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 50, lineHeight: 1.05, color: tc.fg}}>
                                                                {i + 1}. {cleanLabel}
                                                        </span>
                                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: fitFont(b.detail, 54, 28, 48), lineHeight: 1.14, color: revealed ? STAGE_P.ink : STAGE_P.dim}}>
                                                                {revealed ? b.detail : 'Say it first...'}
                                                        </span>
                                                </div>
                                        );
                                })}
                        </div>




                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.gold} /> : <div style={{height: 6}} />}
                </div>
        );
};




export type BigNumberProps = {label: string; value: string; sublabel?: string; tone?: Tone; carry?: CarryOverProps; marks?: PenMark[]; beats?: number[]; f?: number};




export const BigNumber: React.FC<BigNumberProps> = ({label, value, sublabel, tone = 'gold', carry, marks, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const tc = toneColors(tone);
        const valSize = fitFont(value, 140, 11, 96);




        return (
                <div style={{...cardShell(bs.pulse > 0.1 ? tc.border : STAGE_P.border, '38px 52px'), alignItems: 'center', textAlign: 'center'}}>
                        {carry && <CarryOver {...carry} f={f} />}
                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 60, lineHeight: 1.08, color: STAGE_P.soft}}>{label}</div>
                        <div style={{position: 'relative', fontFamily: FT.mono, fontWeight: 700, fontSize: valSize, lineHeight: 1.02, color: tc.fg, whiteSpace: 'nowrap', padding: '0 24px'}}>
                                {value}
                                <RowPenMark marks={marks} keys={[`value:${value}`, 'value']} f={f} />
                        </div>
                        {sublabel ? (
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: fitFont(sublabel, 54, 44, 48), lineHeight: 1.15, color: STAGE_P.ink}}>{sublabel}</div>
                        ) : (
                                <div style={{height: 8}} />
                        )}
                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={tc.fg} /> : <div style={{height: 6}} />}
                </div>
        );
};