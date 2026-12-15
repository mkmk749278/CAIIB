// Reusable CAIIB BFM 5-zone stage kit (Theme 5 dark slate-navy desk, r2).
// Shared across all 79 lessons: lesson files pass content and beat frames only, never free x/y inside Zone 3.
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
        blue: '#38BDF8',
        blueBg: 'rgba(56, 189, 248, 0.14)',
        violet: '#A78BFA',
        violetBg: 'rgba(167, 139, 250, 0.14)',
        white: '#FFFFFF',
};


// Calm-blue recap palette
export const BLUE = {
        bg: '#10223D',
        surface: '#173054',
        border: '#355A8E',
};


// Proven 5-zone frame geometry (1920 x 1080, 120 px side safe margins)
// Zone 3 inner card area keeps >= 24 px top/bottom clearance: 1680 x 566 px (cards target >= 536 x 1680 px)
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


const EASE_OUT = Easing.out(Easing.cubic);


export const envFade = (f: number, a: number, b: number, fade = 14) =>
        Math.min(tw(f, a, a + fade), 1 - tw(f, b - fade, b));


const prog = (f: number, a: number, dur = 16) =>
        interpolate(f, [a, a + Math.max(1, dur)], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
                easing: EASE_OUT,
        });


// Self-measuring font-size helper: shrinks smoothly down to 48 px floor, never below.
export const fitFont = (text: string, base: number, maxChars: number, floor = 48): number => {
        const len = text.trim().length;
        if (len <= maxChars) return Math.max(floor, base);
        const scaled = Math.floor((base * maxChars) / len);
        return Math.max(floor, Math.min(base, scaled));
};


// Monotonic numeric rate roller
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


// Deterministic monotonic beat state: every beat advances activeIdx and fires a crisp accent pulse.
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


// Subtle monotonic beat-progress accent bar inside any stage card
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


// Shared full-stage card shell: always >= 536 px tall (>= 87% of Zone 3) and <= 566 px (>= 24 px top/bottom clearance)
const cardShell = (border: string, pad = '26px 36px'): React.CSSProperties => ({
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
// 5-ZONE FRAME
// ---------------------------------------------------------------------------
export type FrameProps = {
        layer?: LayerMode;
        blueMix?: number;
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
// ZONE 1: HEADER BAND
// ---------------------------------------------------------------------------
export type ChapterMark = {from: number; n: number; title: string};


export type HeaderBandProps = {
        lesson: string;
        totalFrames: number;
        chapterStarts?: number[];
        chapters?: ChapterMark[];
        partLabel?: string;
        f?: number;
};


export const HeaderBand: React.FC<HeaderBandProps> = ({
        lesson,
        totalFrames,
        chapterStarts = [],
        chapters = [],
        partLabel,
        f: fProp,
}) => {
        const f = fProp ?? useCurrentFrame();
        const cur = chapterStarts.reduce((acc, s, i) => (f >= s ? i + 1 : acc), 0);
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
                                                color: STAGE_P.gold,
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
                                                                        background:
                                                                                i + 1 === cur
                                                                                        ? STAGE_P.gold
                                                                                        : i + 1 < cur
                                                                                                ? STAGE_P.buy
                                                                                                : 'transparent',
                                                                        border: `3px solid ${
                                                                                i + 1 === cur
                                                                                        ? STAGE_P.gold
                                                                                        : i + 1 < cur
                                                                                                ? STAGE_P.buy
                                                                                                : STAGE_P.border
                                                                        }`,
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
                                                background: STAGE_P.blueBg,
                                                border: `2px solid ${STAGE_P.blue}`,
                                                fontFamily: FT.mono,
                                                fontWeight: 700,
                                                fontSize: 48,
                                                lineHeight: 1,
                                                color: STAGE_P.blue,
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


                        <div
                                style={{
                                        position: 'absolute',
                                        left: 0,
                                        right: 0,
                                        bottom: 0,
                                        height: 4,
                                        background: STAGE_P.borderSoft,
                                }}
                        >
                                <div
                                        style={{
                                                width: `${pct}%`,
                                                height: '100%',
                                                background: STAGE_P.gold,
                                        }}
                                />
                        </div>
                </div>
        );
};


// ---------------------------------------------------------------------------
// ZONE 2: NOTE LANE + PAUSE BAR
// ---------------------------------------------------------------------------
export type NoteItem = {
        from: number;
        to: number;
        text: string;
        color?: string;
};


export type PauseSpec = {
        from: number;
        to: number;
        question: string;
        timerFrom?: number;
        timerFrames?: number;
};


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
        const p = interpolate(f, [tStart, tStart + tDur], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
        });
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
                                <span
                                        style={{
                                                fontFamily: FT.mono,
                                                fontWeight: 700,
                                                fontSize: 48,
                                                lineHeight: 1,
                                                color: STAGE_P.gold,
                                                flexShrink: 0,
                                        }}
                                >
                                        {remSecs}s
                                </span>
                                <span
                                        style={{
                                                fontFamily: FT.sans,
                                                fontWeight: 700,
                                                fontSize: qFont,
                                                lineHeight: 1.08,
                                                color: STAGE_P.ink,
                                                whiteSpace: 'nowrap',
                                        }}
                                >
                                        {question}
                                </span>
                        </div>
                </div>
        );
};


export type NoteLaneProps = {
        notes: NoteItem[];
        pauses?: PauseSpec[];
        f?: number;
};


export const NoteLane: React.FC<NoteLaneProps> = ({notes, pauses = [], f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const activePause = pauses.find((ps) => f >= ps.from && f <= ps.to);
        if (activePause) {
                return <PauseBar {...activePause} f={f} />;
        }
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
// ZONE 4: DOCK + PILLS (<= 2 pills visible at once)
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


const BasePill: React.FC<PillProps> = ({
        children,
        tone = 'neutral',
        prefix,
        at = 0,
        until,
        glow = false,
        f: fProp,
}) => {
        const f = fProp ?? useCurrentFrame();
        const enter = prog(f, at, 14);
        const exit = until === undefined ? 1 : 1 - prog(f, until, XF);
        const o = Math.min(enter, exit);
        if (o <= 0.01) return null;
        const tc = toneColors(tone);
        const scale = 0.94 + 0.06 * enter;


        return (
                <div
                        style={{
                                opacity: o,
                                transform: `scale(${scale})`,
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


export const ExamStamp: React.FC<Omit<PillProps, 'tone' | 'prefix'>> = (props) => (
        <BasePill {...props} tone="gold" prefix="EXAM" />
);


export const TrapTag: React.FC<Omit<PillProps, 'tone' | 'prefix'>> = (props) => (
        <BasePill {...props} tone="violet" prefix="TRAP" />
);


export const RulePill: React.FC<Omit<PillProps, 'tone' | 'prefix'>> = (props) => (
        <BasePill {...props} tone="blue" prefix="RULE" />
);


export const KeyPill: React.FC<Omit<PillProps, 'tone' | 'prefix'>> = (props) => (
        <BasePill {...props} tone="buy" prefix="KEY" />
);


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
// ZONE 5: CAPTIONS (<= 2 lines, karaoke highlight)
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
        const p = interpolate(f, [start, start + dur], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
        });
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
// ZONE 3 WRAPPER: StageSlot (crossfade only, >= 24 px top/bottom clearance) + SplitStage
// ---------------------------------------------------------------------------
export const StageSlot: React.FC<{
        from: number;
        to?: number;
        f?: number;
        endScreenSafe?: boolean;
        children: React.ReactNode;
}> = ({from, to, f: fProp, endScreenSafe = false, children}) => {
        const f = fProp ?? useCurrentFrame();
        if (f < from - 8 || (to !== undefined && f > to + XF)) return null;
        const enter = tw(f, from - 8, from + XF);
        const exit = to === undefined ? 1 : 1 - tw(f, to - 2, to + XF);
        const o = Math.min(enter, exit);
        if (o <= 0.01) return null;


        return (
                <div
                        style={{
                                position: 'absolute',
                                inset: 0,
                                opacity: o,
                                boxSizing: 'border-box',
                                paddingTop: Z.scenePadY,
                                paddingBottom: endScreenSafe ? 56 : Z.scenePadY,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                        }}
                >
                        {children}
                </div>
        );
};


export const SplitStage: React.FC<{
        left: React.ReactNode;
        right: React.ReactNode;
        ratio?: string;
}> = ({left, right, ratio = '1fr 1fr'}) => (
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
// STAGE PART 1: TitleCard (fills >= 536 x 1680 with commanding typography)
// ---------------------------------------------------------------------------
export type TitleCardProps = {
        kicker?: string;
        title: string;
        subtitle?: string;
        badge?: string;
        beats?: number[];
        f?: number;
};


export const TitleCard: React.FC<TitleCardProps> = ({kicker, title, subtitle, badge, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const isShort = !subtitle && !badge;
        const titleSize = isShort ? fitFont(title, 108, 22, 72) : fitFont(title, 82, 26, 58);
        const subSize = subtitle ? fitFont(subtitle, 56, 44, 48) : 56;


        return (
                <div
                        style={{
                                ...cardShell(bs.pulse > 0.1 ? STAGE_P.gold : STAGE_P.border, isShort ? '48px 56px' : '32px 48px'),
                                alignItems: 'center',
                                textAlign: 'center',
                        }}
                >
                        {kicker ? (
                                <div
                                        style={{
                                                fontFamily: FT.mono,
                                                fontWeight: 700,
                                                fontSize: isShort ? 56 : 48,
                                                lineHeight: 1.05,
                                                color: STAGE_P.gold,
                                                letterSpacing: 1.4,
                                        }}
                                >
                                        {kicker}
                                </div>
                        ) : (
                                <div style={{height: 8}} />
                        )}


                        <div
                                style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        gap: 20,
                                        width: '100%',
                                }}
                        >
                                <div
                                        style={{
                                                fontFamily: FT.sans,
                                                fontWeight: 700,
                                                fontSize: titleSize,
                                                lineHeight: 1.08,
                                                color: STAGE_P.ink,
                                        }}
                                >
                                        {title}
                                </div>
                                {isShort && (
                                        <div
                                                style={{
                                                        width: 240,
                                                        height: 8,
                                                        borderRadius: 4,
                                                        background: STAGE_P.gold,
                                                }}
                                        />
                                )}
                                {subtitle && (
                                        <div
                                                style={{
                                                        fontFamily: FT.sans,
                                                        fontWeight: 500,
                                                        fontSize: subSize,
                                                        lineHeight: 1.18,
                                                        color: STAGE_P.soft,
                                                }}
                                        >
                                                {subtitle}
                                        </div>
                                )}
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


                        {bs.count > 0 ? (
                                <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.gold} />
                        ) : (
                                <div style={{height: 6}} />
                        )}
                </div>
        );
};


// ---------------------------------------------------------------------------
// STAGE PART 2: RateBoard (few rows = bigger rows; 5 rows still fit <= 566 px)
// ---------------------------------------------------------------------------
export type RateBoardRow = {
        id: string;
        label: string;
        value: string;
        tone?: Tone;
        tag?: string;
        at?: number;
};


export type RateBoardProps = {
        title: string;
        subtitle?: string;
        rows: RateBoardRow[];
        highlightId?: string;
        ringIds?: string[];
        roll?: boolean;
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
        beats,
        f: fProp,
}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const n = rows.length;
        const rowFont = n <= 2 ? 74 : n === 3 ? 64 : n === 4 ? 56 : 48;
        const valFont = n <= 2 ? 92 : n === 3 ? 76 : n === 4 ? 62 : 50;
        const rowPad = n <= 2 ? '32px 34px' : n === 3 ? '22px 28px' : n === 4 ? '14px 24px' : '7px 20px';
        const rowGap = n <= 2 ? 22 : n === 3 ? 16 : n === 4 ? 12 : 7;


        return (
                <div style={cardShell(STAGE_P.border, n >= 5 ? '18px 28px' : '24px 34px')}>
                        <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 16}}>
                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: n >= 5 ? 48 : 54, lineHeight: 1.05, color: STAGE_P.gold}}>
                                        {title}
                                </span>
                                {subtitle && (
                                        <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 48, lineHeight: 1.05, color: STAGE_P.dim, whiteSpace: 'nowrap'}}>
                                                {subtitle}
                                        </span>
                                )}
                        </div>


                        <div style={{display: 'flex', flexDirection: 'column', gap: rowGap, flex: 1, justifyContent: 'center'}}>
                                {rows.map((r, i) => {
                                        const enter = r.at === undefined ? 1 : prog(f, r.at, 16);
                                        const tc = toneColors(r.tone ?? 'neutral');
                                        const isRing = ringIds.includes(r.id) || highlightId === r.id;
                                        const isBeatFocus = bs.count > 0 && bs.activeIdx % rows.length === i && !highlightId && ringIds.length === 0;
                                        const framed = isRing || isBeatFocus;


                                        return (
                                                <div
                                                        key={r.id}
                                                        style={{
                                                                opacity: Math.max(0.18, enter),
                                                                transform: `translateY(${(1 - enter) * 12}px)`,
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'space-between',
                                                                gap: 18,
                                                                padding: rowPad,
                                                                borderRadius: 18,
                                                                background: framed ? tc.bg : STAGE_P.surface2,
                                                                border: `3px solid ${framed ? tc.border : STAGE_P.borderSoft}`,
                                                                boxShadow: isRing ? `0 0 0 4px ${tc.border}` : 'none',
                                                        }}
                                                >
                                                        <div style={{display: 'flex', alignItems: 'center', gap: 16, minWidth: 0}}>
                                                                <span
                                                                        style={{
                                                                                fontFamily: FT.sans,
                                                                                fontWeight: 700,
                                                                                fontSize: fitFont(r.label, rowFont, 22, 48),
                                                                                lineHeight: 1.05,
                                                                                color: STAGE_P.ink,
                                                                                whiteSpace: 'nowrap',
                                                                        }}
                                                                >
                                                                        {r.label}
                                                                </span>
                                                                {r.tag && (
                                                                        <span
                                                                                style={{
                                                                                        padding: '4px 14px',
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
                                                        <span
                                                                style={{
                                                                        fontFamily: FT.mono,
                                                                        fontWeight: 700,
                                                                        fontSize: fitFont(r.value, valFont, 12, 48),
                                                                        lineHeight: 1.02,
                                                                        color: tc.fg,
                                                                        whiteSpace: 'nowrap',
                                                                }}
                                                        >
                                                                {roll && r.at !== undefined ? rollRate(r.value, enter) : r.value}
                                                        </span>
                                                </div>
                                        );
                                })}
                        </div>


                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.blue} /> : <div style={{height: 6}} />}
                </div>
        );
};


// ---------------------------------------------------------------------------
// STAGE PART 3: RateLadder (3-rung big rows; 5-rung compact <= 566 px)
// ---------------------------------------------------------------------------
export type LadderRung = {
        id: string;
        label: string;
        formula?: string;
        value?: string;
        tone?: Tone;
        at?: number;
        activeAt?: number;
};


export type RateLadderProps = {
        title?: string;
        rungs: LadderRung[];
        roll?: boolean;
        beats?: number[];
        f?: number;
};


export const RateLadder: React.FC<RateLadderProps> = ({title, rungs, roll = true, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const n = rungs.length;
        const compact = n >= 5;
        const rowPad = n <= 3 ? '24px 30px' : n === 4 ? '14px 24px' : '7px 18px';
        const rowGap = n <= 3 ? 18 : n === 4 ? 12 : 7;


        return (
                <div style={cardShell(STAGE_P.border, compact ? '16px 28px' : '24px 34px')}>
                        {title ? (
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: compact ? 48 : 54, lineHeight: 1.05, color: STAGE_P.gold}}>
                                        {title}
                                </div>
                        ) : (
                                <div style={{height: 4}} />
                        )}


                        <div style={{display: 'flex', flexDirection: 'column', gap: rowGap, flex: 1, justifyContent: 'center'}}>
                                {rungs.map((r, i) => {
                                        const enter = r.at === undefined ? 1 : prog(f, r.at, 14);
                                        const isLit =
                                                (r.activeAt !== undefined && f >= r.activeAt) ||
                                                (bs.count > 0 && bs.activeIdx % rungs.length === i);
                                        const tc = toneColors(r.tone ?? 'neutral');


                                        return (
                                                <div
                                                        key={r.id}
                                                        style={{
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
                                                        <span
                                                                style={{
                                                                        fontFamily: FT.sans,
                                                                        fontWeight: 700,
                                                                        fontSize: fitFont(r.label, n <= 3 ? 66 : compact ? 48 : 56, 18, 48),
                                                                        lineHeight: 1.05,
                                                                        color: STAGE_P.ink,
                                                                        whiteSpace: 'nowrap',
                                                                }}
                                                        >
                                                                {r.label}
                                                        </span>
                                                        {r.formula && (
                                                                <span
                                                                        style={{
                                                                                fontFamily: FT.mono,
                                                                                fontWeight: 500,
                                                                                fontSize: fitFont(r.formula, 48, 22, 48),
                                                                                lineHeight: 1.05,
                                                                                color: STAGE_P.soft,
                                                                                whiteSpace: 'nowrap',
                                                                        }}
                                                                >
                                                                        {r.formula}
                                                                </span>
                                                        )}
                                                        {r.value && (
                                                                <span
                                                                        style={{
                                                                                fontFamily: FT.mono,
                                                                                fontWeight: 700,
                                                                                fontSize: fitFont(r.value, n <= 3 ? 74 : compact ? 48 : 58, 12, 48),
                                                                                lineHeight: 1.05,
                                                                                color: tc.fg,
                                                                                textAlign: 'right',
                                                                                whiteSpace: 'nowrap',
                                                                        }}
                                                                >
                                                                        {roll && r.at !== undefined ? rollRate(r.value, enter) : r.value}
                                                                </span>
                                                        )}
                                                </div>
                                        );
                                })}
                        </div>


                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.gold} /> : <div style={{height: 6}} />}
                </div>
        );
};


// ---------------------------------------------------------------------------
// STAGE PART 4: FlowDiagram (IN / OUT arrows, big desk ring, full-height fill)
// ---------------------------------------------------------------------------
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
                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 54, lineHeight: 1.05, color: STAGE_P.gold}}>
                                {headerTitle}
                        </div>


                        <div
                                style={{
                                        display: 'grid',
                                        gridTemplateColumns: '1fr auto 1.2fr auto 1fr',
                                        alignItems: 'center',
                                        gap: 20,
                                }}
                        >
                                <div
                                        style={{
                                                padding: '38px 24px',
                                                borderRadius: 22,
                                                background: STAGE_P.surface2,
                                                border: `3px solid ${STAGE_P.border}`,
                                                textAlign: 'center',
                                                fontFamily: FT.sans,
                                                fontWeight: 700,
                                                fontSize: fitFont(leftLabel, 62, 16, 48),
                                                lineHeight: 1.1,
                                                color: STAGE_P.ink,
                                        }}
                                >
                                        {leftLabel}
                                </div>


                                <div style={{textAlign: 'center', color: tc.fg, fontFamily: FT.mono, fontWeight: 700, fontSize: 72}}>
                                        {direction === 'out' ? '←' : '→'}
                                </div>


                                <div
                                        style={{
                                                padding: '36px 28px',
                                                borderRadius: 24,
                                                background: highlightDesk ? tc.bg : STAGE_P.surface2,
                                                border: `4px solid ${highlightDesk ? tc.border : STAGE_P.border}`,
                                                boxShadow: highlightDesk ? `0 0 0 6px ${tc.bg}` : 'none',
                                                textAlign: 'center',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: 12,
                                        }}
                                >
                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 64, lineHeight: 1.05, color: STAGE_P.ink}}>
                                                {centerLabel}
                                        </span>
                                        <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 54, lineHeight: 1.05, color: tc.fg}}>
                                                {arrowText}
                                        </span>
                                </div>


                                <div style={{textAlign: 'center', color: tc.fg, fontFamily: FT.mono, fontWeight: 700, fontSize: 72}}>
                                        {direction === 'in' ? '←' : '→'}
                                </div>


                                <div
                                        style={{
                                                padding: '38px 24px',
                                                borderRadius: 22,
                                                background: STAGE_P.surface2,
                                                border: `3px solid ${STAGE_P.border}`,
                                                textAlign: 'center',
                                                fontFamily: FT.sans,
                                                fontWeight: 700,
                                                fontSize: fitFont(rightLabel, 62, 16, 48),
                                                lineHeight: 1.1,
                                                color: STAGE_P.ink,
                                        }}
                                >
                                        {rightLabel}
                                </div>
                        </div>


                        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, flexWrap: 'wrap'}}>
                                {amount && (
                                        <span
                                                style={{
                                                        padding: '14px 28px',
                                                        borderRadius: 18,
                                                        background: STAGE_P.surface2,
                                                        border: `3px solid ${STAGE_P.border}`,
                                                        fontFamily: FT.mono,
                                                        fontWeight: 700,
                                                        fontSize: 56,
                                                        lineHeight: 1.05,
                                                        color: STAGE_P.blue,
                                                }}
                                        >
                                                {amount}
                                        </span>
                                )}
                                {showVerdict && (
                                        <span
                                                style={{
                                                        opacity: prog(f, verdictAt, 14),
                                                        padding: '14px 32px',
                                                        borderRadius: 18,
                                                        background: tc.bg,
                                                        border: `3px solid ${tc.border}`,
                                                        fontFamily: FT.sans,
                                                        fontWeight: 700,
                                                        fontSize: 56,
                                                        lineHeight: 1.05,
                                                        color: tc.fg,
                                                }}
                                        >
                                                {verdict}
                                        </span>
                                )}
                        </div>


                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={tc.fg} /> : <div style={{height: 6}} />}
                </div>
        );
};


// ---------------------------------------------------------------------------
// STAGE PART 5: DealTable (3 rows = tall bold rows; 6 rows still fit <= 566 px)
// ---------------------------------------------------------------------------
export type DealRow = {
        deal: string;
        rate: string;
        status?: 'tick' | 'cross' | 'trap' | 'neutral';
        at?: number;
};


export type DealTableProps = {
        title?: string;
        rows: DealRow[];
        beats?: number[];
        f?: number;
};


export const DealTable: React.FC<DealTableProps> = ({title, rows, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const n = rows.length;
        const dense = n >= 5;
        const rowPad = n <= 3 ? '24px 26px' : n === 4 ? '14px 22px' : '5px 18px';
        const rowGap = n <= 3 ? 18 : n === 4 ? 12 : 5;


        return (
                <div style={cardShell(STAGE_P.border, dense ? '14px 26px' : '24px 34px')}>
                        {title ? (
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: dense ? 48 : 54, lineHeight: 1.05, color: STAGE_P.gold}}>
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
                                        const isFocus = bs.count > 0 && bs.activeIdx % rows.length === i;


                                        return (
                                                <div
                                                        key={`${r.deal}-${i}`}
                                                        style={{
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
                                                        <span
                                                                style={{
                                                                        fontFamily: FT.sans,
                                                                        fontWeight: 700,
                                                                        fontSize: fitFont(r.deal, n <= 3 ? 62 : dense ? 48 : 54, 28, 48),
                                                                        lineHeight: 1.05,
                                                                        color: STAGE_P.ink,
                                                                        whiteSpace: 'nowrap',
                                                                        overflow: 'hidden',
                                                                        textOverflow: 'ellipsis',
                                                                }}
                                                        >
                                                                {r.deal}
                                                        </span>
                                                        <span
                                                                style={{
                                                                        fontFamily: FT.mono,
                                                                        fontWeight: 700,
                                                                        fontSize: fitFont(r.rate, n <= 3 ? 60 : dense ? 48 : 52, 18, 48),
                                                                        lineHeight: 1.05,
                                                                        color: tc.fg,
                                                                        textAlign: 'right',
                                                                        whiteSpace: 'nowrap',
                                                                }}
                                                        >
                                                                {r.rate}
                                                        </span>
                                                        <span
                                                                style={{
                                                                        fontFamily: FT.mono,
                                                                        fontWeight: 700,
                                                                        fontSize: 48,
                                                                        lineHeight: 1,
                                                                        color: tc.fg,
                                                                        minWidth: 64,
                                                                        textAlign: 'center',
                                                                }}
                                                        >
                                                                {isTick ? 'OK' : isCross ? 'NO' : isTrap ? 'TRAP' : '→'}
                                                        </span>
                                                </div>
                                        );
                                })}
                        </div>


                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.blue} /> : <div style={{height: 6}} />}
                </div>
        );
};


// ---------------------------------------------------------------------------
// STAGE PART 6: CalcStrip (96 px keys + 132 px hero result strip, >= 536 px)
// ---------------------------------------------------------------------------
export type CalcKey = {
        label: string;
        tone?: 'num' | 'op' | 'eq' | 'result';
        at?: number;
};


export type CalcStripProps = {
        title?: string;
        keys: CalcKey[];
        footnote?: string;
        footnoteAt?: number;
        beats?: number[];
        f?: number;
};


export const CalcStrip: React.FC<CalcStripProps> = ({title, keys, footnote, footnoteAt = 0, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);


        // Split expression keys vs result key so keys can stay huge (78-96 px) and result lands at 112-136 px!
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
                                <span
                                        style={{
                                                padding: '6px 20px',
                                                borderRadius: 12,
                                                background: STAGE_P.blueBg,
                                                border: `2px solid ${STAGE_P.blue}`,
                                                fontFamily: FT.mono,
                                                fontWeight: 700,
                                                fontSize: 48,
                                                lineHeight: 1,
                                                color: STAGE_P.blue,
                                        }}
                                >
                                        KEYS
                                </span>
                        </div>


                        <div
                                style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexWrap: 'wrap',
                                        gap: 18,
                                        width: '100%',
                                }}
                        >
                                {exprKeys.map((k, i) => {
                                        const enter = k.at === undefined ? 1 : prog(f, k.at, 12);
                                        const isOp = k.tone === 'op' || k.tone === 'eq';
                                        const isFocus = bs.count > 0 && bs.activeIdx % keys.length === i;
                                        const bg = isOp ? STAGE_P.blueBg : STAGE_P.surface2;
                                        const border = isFocus ? STAGE_P.gold : isOp ? STAGE_P.blue : STAGE_P.border;
                                        const fg = isOp ? STAGE_P.blue : STAGE_P.ink;


                                        return (
                                                <div
                                                        key={`${k.label}-${i}`}
                                                        style={{
                                                                opacity: Math.max(0.18, enter),
                                                                transform: `scale(${0.92 + 0.08 * enter})`,
                                                                padding: '16px 28px',
                                                                borderRadius: 20,
                                                                background: bg,
                                                                border: `3px solid ${border}`,
                                                                fontFamily: FT.mono,
                                                                fontWeight: 700,
                                                                fontSize: exprFont,
                                                                lineHeight: 1.02,
                                                                color: fg,
                                                                whiteSpace: 'nowrap',
                                                        }}
                                                >
                                                        {k.label}
                                                </div>
                                        );
                                })}
                        </div>


                        {resKey && (
                                <div
                                        style={{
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
                                </div>
                        )}


                        {footnote && f >= footnoteAt ? (
                                <div
                                        style={{
                                                opacity: prog(f, footnoteAt, 14),
                                                textAlign: 'center',
                                                fontFamily: FT.sans,
                                                fontWeight: 700,
                                                fontSize: fitFont(footnote, 50, 48, 48),
                                                lineHeight: 1.12,
                                                color: STAGE_P.soft,
                                        }}
                                >
                                        {footnote}
                                </div>
                        ) : null}


                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.gold} /> : <div style={{height: 6}} />}
                </div>
        );
};


// ---------------------------------------------------------------------------
// STAGE PART 7: CaseCard (short case grows to 72 px; 3-line fits <= 566 px)
// ---------------------------------------------------------------------------
export type CaseSegment = {
        text: string;
        tone?: 'inr' | 'usd' | 'date' | 'warn' | 'buy' | 'sell' | 'plain';
};


export type CaseLine = {
        parts: CaseSegment[];
        at?: number;
};


export type CaseCardProps = {
        kicker?: string;
        lines: CaseLine[];
        summary?: string;
        summaryAt?: number;
        beats?: number[];
        f?: number;
};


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


export const CaseCard: React.FC<CaseCardProps> = ({kicker, lines, summary, summaryAt = 0, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const n = lines.length;
        const bodySize = n === 1 ? 72 : n === 2 ? 60 : 50;
        const linePad = n === 1 ? '26px 26px' : n === 2 ? '18px 22px' : '12px 20px';


        return (
                <div style={cardShell(STAGE_P.border, n >= 3 ? '22px 34px' : '28px 40px')}>
                        {kicker ? (
                                <div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 50, lineHeight: 1.05, color: STAGE_P.gold}}>
                                        {kicker}
                                </div>
                        ) : (
                                <div style={{height: 4}} />
                        )}


                        <div style={{display: 'flex', flexDirection: 'column', gap: n >= 3 ? 12 : 18, flex: 1, justifyContent: 'center'}}>
                                {lines.map((ln, i) => {
                                        const enter = i === 0 || ln.at === undefined ? 1 : prog(f, ln.at, 14);
                                        const isFocus = bs.count > 0 && bs.activeIdx % lines.length === i;
                                        return (
                                                <div
                                                        key={i}
                                                        style={{
                                                                opacity: Math.max(0.22, enter),
                                                                padding: linePad,
                                                                borderRadius: 16,
                                                                background: isFocus ? STAGE_P.surface2 : 'rgba(28, 44, 71, 0.5)',
                                                                borderLeft: `8px solid ${isFocus ? STAGE_P.gold : STAGE_P.border}`,
                                                                fontFamily: FT.sans,
                                                                fontWeight: 700,
                                                                fontSize: bodySize,
                                                                lineHeight: 1.18,
                                                        }}
                                                >
                                                        {ln.parts.map((seg, j) => (
                                                                <span
                                                                        key={j}
                                                                        style={{
                                                                                color: segColor(seg.tone),
                                                                                fontFamily: seg.tone === 'inr' || seg.tone === 'usd' || seg.tone === 'date' ? FT.mono : FT.sans,
                                                                        }}
                                                                >
                                                                        {seg.text}
                                                                </span>
                                                        ))}
                                                </div>
                                        );
                                })}
                        </div>


                        {summary && f >= summaryAt ? (
                                <div
                                        style={{
                                                opacity: prog(f, summaryAt, 14),
                                                padding: '14px 26px',
                                                borderRadius: 16,
                                                background: STAGE_P.goldBg,
                                                border: `3px solid ${STAGE_P.gold}`,
                                                fontFamily: FT.sans,
                                                fontWeight: 700,
                                                fontSize: 52,
                                                lineHeight: 1.1,
                                                color: STAGE_P.gold,
                                        }}
                                >
                                        {summary}
                                </div>
                        ) : null}


                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.violet} /> : <div style={{height: 6}} />}
                </div>
        );
};


// ---------------------------------------------------------------------------
// STAGE PART 8: CompareColumns (title INSIDE outer card; never crosses Zone 2)
// ---------------------------------------------------------------------------
export type CompareCol = {
        heading: string;
        tone?: Tone;
        items: {text: string; at?: number}[];
        footer?: string;
        footerAt?: number;
};


export type CompareColumnsProps = {
        title?: string;
        columns: CompareCol[];
        beats?: number[];
        f?: number;
};


export const CompareColumns: React.FC<CompareColumnsProps> = ({title, columns, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const colCount = Math.max(2, Math.min(3, columns.length));
        const itemSize = colCount === 3 ? 48 : 58;


        return (
                <div style={cardShell(STAGE_P.border, '20px 28px')}>
                        {title ? (
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 50, lineHeight: 1.05, color: STAGE_P.gold}}>
                                        {title}
                                </div>
                        ) : (
                                <div style={{height: 4}} />
                        )}


                        <div
                                style={{
                                        display: 'grid',
                                        gridTemplateColumns: `repeat(${colCount}, 1fr)`,
                                        gap: 20,
                                        flex: 1,
                                        alignItems: 'stretch',
                                        marginTop: 12,
                                        marginBottom: 12,
                                }}
                        >
                                {columns.slice(0, 3).map((col, cIdx) => {
                                        const tc = toneColors(col.tone ?? 'blue');
                                        const isFocus = bs.count > 0 && bs.activeIdx % colCount === cIdx;
                                        return (
                                                <div
                                                        key={col.heading}
                                                        style={{
                                                                padding: '18px 22px',
                                                                borderRadius: 20,
                                                                background: STAGE_P.surface2,
                                                                border: `3px solid ${isFocus ? tc.border : STAGE_P.borderSoft}`,
                                                                boxShadow: isFocus ? `0 0 0 3px ${tc.bg}` : 'none',
                                                                display: 'flex',
                                                                flexDirection: 'column',
                                                                gap: 12,
                                                        }}
                                                >
                                                        <div
                                                                style={{
                                                                        fontFamily: FT.sans,
                                                                        fontWeight: 700,
                                                                        fontSize: fitFont(col.heading, colCount === 2 ? 56 : 50, 18, 48),
                                                                        lineHeight: 1.08,
                                                                        color: tc.fg,
                                                                        paddingBottom: 8,
                                                                        borderBottom: `2px solid ${STAGE_P.border}`,
                                                                }}
                                                        >
                                                                {col.heading}
                                                        </div>
                                                        {col.items.map((it, i) => {
                                                                const enter = i === 0 || it.at === undefined ? 1 : prog(f, it.at, 14);
                                                                return (
                                                                        <div
                                                                                key={i}
                                                                                style={{
                                                                                        opacity: Math.max(0.2, enter),
                                                                                        fontFamily: FT.sans,
                                                                                        fontWeight: 500,
                                                                                        fontSize: itemSize,
                                                                                        lineHeight: 1.15,
                                                                                        color: STAGE_P.ink,
                                                                                }}
                                                                        >
                                                                                {it.text}
                                                                        </div>
                                                                );
                                                        })}
                                                        {col.footer && (col.footerAt === undefined || f >= col.footerAt) && (
                                                                <div
                                                                        style={{
                                                                                marginTop: 'auto',
                                                                                padding: '10px 16px',
                                                                                borderRadius: 14,
                                                                                background: tc.bg,
                                                                                border: `2px solid ${tc.border}`,
                                                                                fontFamily: FT.mono,
                                                                                fontWeight: 700,
                                                                                fontSize: 48,
                                                                                lineHeight: 1.08,
                                                                                color: tc.fg,
                                                                        }}
                                                                >
                                                                        {col.footer}
                                                                </div>
                                                        )}
                                                </div>
                                        );
                                })}
                        </div>


                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={STAGE_P.blue} /> : <div style={{height: 6}} />}
                </div>
        );
};


// ---------------------------------------------------------------------------
// STAGE PART 9: QuizCard (lone question 72-80 px; answer NEVER before holdEnd)
// ---------------------------------------------------------------------------
export type QuizOption = {
        label: string;
        text: string;
        correct?: boolean;
        at?: number;
};


export type QuizCardProps = {
        kicker?: string;
        question: string;
        options?: QuizOption[];
        answer: string;
        holdEnd: number;
        explanation?: string;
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
        beats,
        f: fProp,
}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        // Hard safety invariant: answer and correct highlight NEVER appear before holdEnd
        const revealed = f >= holdEnd;
        const revealP = revealed ? prog(f, holdEnd, 14) : 0;
        const hasOpts = Boolean(options && options.length > 0);
        const qSize = hasOpts ? fitFont(question, 54, 48, 48) : fitFont(question, 78, 38, 56);


        return (
                <div style={cardShell(revealed ? STAGE_P.buy : STAGE_P.gold, hasOpts ? '20px 32px' : '30px 42px')}>
                        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                                <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 50, lineHeight: 1.05, color: STAGE_P.gold}}>
                                        {kicker}
                                </span>
                                <span
                                        style={{
                                                padding: '6px 22px',
                                                borderRadius: 14,
                                                background: revealed ? STAGE_P.buyBg : STAGE_P.goldBg,
                                                border: `3px solid ${revealed ? STAGE_P.buy : STAGE_P.gold}`,
                                                fontFamily: FT.mono,
                                                fontWeight: 700,
                                                fontSize: 48,
                                                lineHeight: 1,
                                                color: revealed ? STAGE_P.buy : STAGE_P.gold,
                                        }}
                                >
                                        {revealed ? 'ANSWER' : 'THINK'}
                                </span>
                        </div>


                        <div
                                style={{
                                        fontFamily: FT.sans,
                                        fontWeight: 700,
                                        fontSize: qSize,
                                        lineHeight: 1.18,
                                        color: STAGE_P.ink,
                                }}
                        >
                                {question}
                        </div>


                        {hasOpts && options && (
                                <div
                                        style={{
                                                display: 'grid',
                                                gridTemplateColumns: options.length >= 4 ? '1fr 1fr' : '1fr',
                                                gap: 10,
                                        }}
                                >
                                        {options.map((op) => {
                                                const enter = op.at === undefined ? 1 : prog(f, op.at, 12);
                                                const isWin = revealed && Boolean(op.correct);
                                                return (
                                                        <div
                                                                key={op.label}
                                                                style={{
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
                                                                <span style={{fontFamily: FT.mono, fontWeight: 700, color: isWin ? STAGE_P.buy : STAGE_P.gold}}>
                                                                        {op.label}
                                                                </span>
                                                                <span>{op.text}</span>
                                                        </div>
                                                );
                                        })}
                                </div>
                        )}


                        {revealed ? (
                                <div
                                        style={{
                                                opacity: revealP,
                                                padding: hasOpts ? '12px 22px' : '20px 28px',
                                                borderRadius: 18,
                                                background: STAGE_P.buyBg,
                                                border: `3px solid ${STAGE_P.buy}`,
                                                display: 'flex',
                                                flexDirection: 'column',
                                                gap: 6,
                                        }}
                                >
                                        <div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: hasOpts ? 48 : 60, lineHeight: 1.08, color: STAGE_P.buy}}>
                                                {answer}
                                        </div>
                                        {explanation && (
                                                <div style={{fontFamily: FT.sans, fontWeight: 500, fontSize: 48, lineHeight: 1.14, color: STAGE_P.ink}}>
                                                        {explanation}
                                                </div>
                                        )}
                                </div>
                        ) : (
                                <div
                                        style={{
                                                padding: '16px 26px',
                                                borderRadius: 18,
                                                background: STAGE_P.goldBg,
                                                border: `3px dashed ${STAGE_P.gold}`,
                                                fontFamily: FT.sans,
                                                fontWeight: 700,
                                                fontSize: 50,
                                                lineHeight: 1.1,
                                                color: STAGE_P.gold,
                                                textAlign: 'center',
                                        }}
                                >
                                        Say your answer before the timer ends
                                </div>
                        )}


                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={revealed ? STAGE_P.buy : STAGE_P.gold} /> : <div style={{height: 6}} />}
                </div>
        );
};


// ---------------------------------------------------------------------------
// STAGE PART 10: ChecklistCard (3 items big; 5 items compact <= 566 px)
// ---------------------------------------------------------------------------
export type ChecklistItem = {
        text: string;
        at?: number;
        checkedAt?: number;
};


export type ChecklistCardProps = {
        title: string;
        items: ChecklistItem[];
        beats?: number[];
        f?: number;
};


export const ChecklistCard: React.FC<ChecklistCardProps> = ({title, items, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const n = items.length;
        const dense = n >= 5;
        const itemPad = n <= 3 ? '22px 24px' : n === 4 ? '14px 20px' : '6px 18px';
        const itemGap = n <= 3 ? 18 : n === 4 ? 12 : 7;


        return (
                <div style={cardShell(STAGE_P.border, dense ? '16px 28px' : '24px 36px')}>
                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: dense ? 48 : 54, lineHeight: 1.05, color: STAGE_P.gold}}>
                                {title}
                        </div>


                        <div style={{display: 'flex', flexDirection: 'column', gap: itemGap, flex: 1, justifyContent: 'center'}}>
                                {items.map((it, i) => {
                                        const enter = i === 0 || it.at === undefined ? 1 : prog(f, it.at, 14);
                                        const checked = it.checkedAt !== undefined && f >= it.checkedAt;
                                        const isFocus = bs.count > 0 && bs.activeIdx % items.length === i;
                                        return (
                                                <div
                                                        key={i}
                                                        style={{
                                                                opacity: Math.max(0.22, enter),
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                gap: 18,
                                                                padding: itemPad,
                                                                borderRadius: 16,
                                                                background: checked ? STAGE_P.buyBg : STAGE_P.surface2,
                                                                border: `3px solid ${checked ? STAGE_P.buy : isFocus ? STAGE_P.gold : STAGE_P.borderSoft}`,
                                                        }}
                                                >
                                                        <span
                                                                style={{
                                                                        width: 44,
                                                                        height: 44,
                                                                        borderRadius: 12,
                                                                        background: checked ? STAGE_P.buy : 'transparent',
                                                                        border: `3px solid ${checked ? STAGE_P.buy : STAGE_P.dim}`,
                                                                        display: 'inline-flex',
                                                                        alignItems: 'center',
                                                                        justifyContent: 'center',
                                                                        flexShrink: 0,
                                                                }}
                                                        >
                                                                {checked && (
                                                                        <svg width={28} height={28} viewBox="0 0 28 28">
                                                                                <path d="M5 14 L11 20 L23 8" fill="none" stroke={STAGE_P.bgDeep} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
                                                                        </svg>
                                                                )}
                                                        </span>
                                                        <span
                                                                style={{
                                                                        fontFamily: FT.sans,
                                                                        fontWeight: 700,
                                                                        fontSize: fitFont(it.text, n <= 3 ? 62 : dense ? 48 : 54, 34, 48),
                                                                        lineHeight: 1.1,
                                                                        color: checked ? STAGE_P.ink : STAGE_P.soft,
                                                                }}
                                                        >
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


// ---------------------------------------------------------------------------
// STAGE PART 11: MindMap (one number only; fills >= 536 x 1680 cleanly)
// ---------------------------------------------------------------------------
export type MapBranch = {
        label: string;
        detail: string;
        tone: Tone;
        revealAt: number;
};


export type MindMapProps = {
        center: string;
        branches: MapBranch[];
        beats?: number[];
        f?: number;
};


export const MindMap: React.FC<MindMapProps> = ({center, branches, beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const list = branches.slice(0, 4);


        return (
                <div
                        style={{
                                ...cardShell(STAGE_P.borderSoft, '20px 30px'),
                                background: 'rgba(21, 34, 56, 0.55)',
                                alignItems: 'center',
                        }}
                >
                        <div
                                style={{
                                        padding: '12px 38px',
                                        borderRadius: 20,
                                        background: STAGE_P.goldBg,
                                        border: `3px solid ${STAGE_P.gold}`,
                                        fontFamily: FT.sans,
                                        fontWeight: 700,
                                        fontSize: 56,
                                        lineHeight: 1.05,
                                        color: STAGE_P.gold,
                                }}
                        >
                                {center}
                        </div>


                        <div
                                style={{
                                        width: '100%',
                                        display: 'grid',
                                        gridTemplateColumns: '1fr 1fr',
                                        gap: 20,
                                        flex: 1,
                                        alignItems: 'stretch',
                                        marginTop: 16,
                                        marginBottom: 14,
                                }}
                        >
                                {list.map((b, i) => {
                                        const tc = toneColors(b.tone);
                                        const revealed = f >= b.revealAt;
                                        const isFocus = bs.count > 0 && bs.activeIdx % list.length === i;
                                        // Strip any leading "1. " from caller label so branch is NEVER numbered twice
                                        const cleanLabel = b.label.replace(/^\s*\d+\.\s*/, '');
                                        return (
                                                <div
                                                        key={b.label}
                                                        style={{
                                                                padding: '20px 26px',
                                                                borderRadius: 22,
                                                                background: revealed ? tc.bg : STAGE_P.surface,
                                                                border: `3px solid ${revealed || isFocus ? tc.border : STAGE_P.border}`,
                                                                display: 'flex',
                                                                flexDirection: 'column',
                                                                justifyContent: 'center',
                                                                gap: 10,
                                                        }}
                                                >
                                                        <span style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 50, lineHeight: 1.05, color: tc.fg}}>
                                                                {i + 1}. {cleanLabel}
                                                        </span>
                                                        <span
                                                                style={{
                                                                        fontFamily: FT.sans,
                                                                        fontWeight: 700,
                                                                        fontSize: fitFont(b.detail, 54, 28, 48),
                                                                        lineHeight: 1.14,
                                                                        color: revealed ? STAGE_P.ink : STAGE_P.dim,
                                                                }}
                                                        >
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


// ---------------------------------------------------------------------------
// STAGE PART 12: BigNumber (140 px hero figure, >= 536 x 1680)
// ---------------------------------------------------------------------------
export type BigNumberProps = {
        label: string;
        value: string;
        sublabel?: string;
        tone?: Tone;
        beats?: number[];
        f?: number;
};


export const BigNumber: React.FC<BigNumberProps> = ({label, value, sublabel, tone = 'gold', beats, f: fProp}) => {
        const f = fProp ?? useCurrentFrame();
        const bs = getBeatState(f, beats);
        const tc = toneColors(tone);
        const valSize = fitFont(value, 140, 11, 96);


        return (
                <div
                        style={{
                                ...cardShell(bs.pulse > 0.1 ? tc.border : STAGE_P.border, '38px 52px'),
                                alignItems: 'center',
                                textAlign: 'center',
                        }}
                >
                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 60, lineHeight: 1.08, color: STAGE_P.soft}}>
                                {label}
                        </div>
                        <div
                                style={{
                                        fontFamily: FT.mono,
                                        fontWeight: 700,
                                        fontSize: valSize,
                                        lineHeight: 1.02,
                                        color: tc.fg,
                                        whiteSpace: 'nowrap',
                                }}
                        >
                                {value}
                        </div>
                        {sublabel ? (
                                <div
                                        style={{
                                                fontFamily: FT.sans,
                                                fontWeight: 700,
                                                fontSize: fitFont(sublabel, 54, 44, 48),
                                                lineHeight: 1.15,
                                                color: STAGE_P.ink,
                                        }}
                                >
                                        {sublabel}
                                </div>
                        ) : (
                                <div style={{height: 8}} />
                        )}
                        {bs.count > 0 ? <BeatAccentBar progress={bs.progress} pulse={bs.pulse} color={tc.fg} /> : <div style={{height: 6}} />}
                </div>
        );
};