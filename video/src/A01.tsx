// A01 · "Which side of the counter?" · Class Edition (script c9.2 + pq1, LOCKED · r3 full-stage polish).
// Theme 5 (Midnight Navy & Gold) + Theme 7 (Blueprint for working sums & closing map),
// strict 5-zone non-overlapping layout (header 0-80 · notes 80-180 · scene 180-794 · dock 794-930 · caption 930-1080),
// strictly >= 48 px typography (>= 80 px Caveat <= 4 words), zero oscillating sway,
// pure frame-deterministic motion, PauseBar on all 44 holds, ChapterStrip on all 3 chapters.
import React from 'react';
import {AbsoluteFill, Audio, getInputProps, interpolate, staticFile, useCurrentFrame} from 'remotion';
import tl from './a01_lines.json';
import {tw} from './theme';
import {FT} from './kit/look';
import {Branch} from './kit/mindmap';
import {makeFlow, XF, Timeline} from './kit/flow';




// Sorted strictly longest-first within each group so shorter rules never fire inside longer amounts.
const CAP: [RegExp, string][] = [
        [/Twenty-one lakh, twenty-three thousand, four hundred twelve rupees and fifty paise/gi, '₹21,23,412.50'],
        [/Fifteen lakh, thirty-nine thousand, ninety-seven rupees, twenty paise/gi, '₹15,39,097.20'],
        [/Thirty-four lakh, ten thousand, eight hundred seventy-six rupees/gi, '₹34,10,876'],
        [/Eight lakh, forty-five thousand, five hundred seventy-seven rupees/gi, '₹8,45,577'],
        [/thirty-first of December twenty twenty-six/gi, '31 December 2026'],
        [/thirty-first of December/gi, '31 December'],
        [/twenty Aug twenty twenty-six/gi, '20 Aug 2026'],
        [/June twenty twenty-three/gi, 'June 2023'],
        [/June twenty twenty-six/gi, 'June 2026'],
        [/twenty-five thousand U-?S dollars/gi, '$25,000'],
        [/two thousand five hundred dollars/gi, '$2,500'],
        [/twenty-five thousand dollars/gi, '$25,000'],
        [/eighteen thousand dollars/gi, '$18,000'],
        [/eighteen thousand dollar/gi, '$18,000'],
        [/forty thousand dollars/gi, '$40,000'],
        [/forty thousand dollar/gi, '$40,000'],
        [/five thousand dollars/gi, '$5,000'],
        [/ten thousand dollars/gi, '$10,000'],
        [/two five zero zero zero/gi, '25,000'],
        [/eighteen thousand/gi, '18,000'],
        [/ten thousand/gi, '10,000'],
        [/eighty-five point five zero five four two/gi, '85.50542'],
        [/eighty-four point seven six six nine six/gi, '84.76696'],
        [/eighty-five point five zero five four/gi, '85.5054'],
        [/eighty-five point three five seven three/gi, '85.3573'],
        [/eighty-five point two seven one nine/gi, '85.2719'],
        [/eighty-five point six three three seven/gi, '85.6337'],
        [/eighty-five point five four eight one/gi, '85.5481'],
        [/eighty-four point nine three six five/gi, '84.9365'],
        [/eighty-four point eight zero nine three/gi, '84.8093'],
        [/eighty-four point five five seven seven/gi, '84.5577'],
        [/eighty-five point four two/gi, '85.42'],
        [/eighty-five point four zero/gi, '85.40'],
        [/eighty-four point six zero/gi, '84.60'],
        [/eighty-four point six four/gi, '84.64'],
        [/eighty-five forty-two/gi, '85.42'],
        [/eighty-five forty/gi, '85.40'],
        [/eighty-five thirty/gi, '85.30'],
        [/one point zero zero one five/gi, '1.0015'],
        [/one point zero zero one/gi, '1.001'],
        [/one point zero zero two/gi, '1.002'],
        [/point nine nine nine five/gi, '0.9995'],
        [/point nine nine eight five/gi, '0.9985'],
        [/point zero five per ?cent/gi, '0.05%'],
        [/point one five per ?cent/gi, '0.15%'],
        [/point two zero per ?cent/gi, '0.20%'],
        [/point one per ?cent/gi, '0.1%'],
        [/\bT-T\b/g, 'TT'],
        [/\bU-S\b/g, 'US'],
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




// Fixed 5-zone geometry (1920 x 1080, safe area x 120..1800)
const Z = {
        safeX: 120,
        headerTop: 0,
        headerH: 80,
        notesTop: 80,
        notesH: 100,
        sceneTop: 180,
        sceneH: 614,
        dockTop: 794,
        dockH: 136,
        captionTop: 930,
        captionH: 150,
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




// Monotonic one-way camera push-in (scale >= 1.0, clipped inside Zone 3)
const Camera: React.FC<{f: number; a: number; b: number; zoom?: number; ox?: string; oy?: string; children: React.ReactNode}> = ({f, a, b, zoom = 1.03, ox = '50%', oy = '50%', children}) => {
        const sc = 1 + (Math.max(1, zoom) - 1) * tw(f, a, b);
        return (
                <div style={{position: 'absolute', inset: 0, transform: `scale(${sc.toFixed(4)})`, transformOrigin: `${ox} ${oy}`}}>
                        {children}
                </div>
        );
};




// Full-stage flex slot for sub-beats inside Zone 3 (no arbitrary x/y coordinates)
const StageSlot: React.FC<{p: number; q?: number; justify?: React.CSSProperties['justifyContent']; align?: React.CSSProperties['alignItems']; gap?: number; pad?: string; children: React.ReactNode}> = ({
        p, q = 1, justify = 'center', align = 'stretch', gap = 18, pad = '10px 18px', children,
}) => {
        const o = Math.min(p, q);
        if (o <= 0.005) return null;
        return (
                <div style={{
                        position: 'absolute', inset: 0, opacity: o,
                        display: 'flex', flexDirection: 'column', justifyContent: justify, alignItems: align,
                        gap, padding: pad, boxSizing: 'border-box',
                }}>
                        {children}
                </div>
        );
};




// Flex/grid-friendly monotonic reveal wrapper (zero absolute positioning)
const Reveal: React.FC<{p: number; q?: number; flex?: number | string; style?: React.CSSProperties; children: React.ReactNode}> = ({p, q = 1, flex, style, children}) => {
        const o = Math.min(p, q);
        const shift = 14 * (1 - p);
        return (
                <div style={{
                        flex, opacity: o, transform: `translateY(${shift.toFixed(2)}px)`,
                        minWidth: 0, ...style,
                }}>
                        {children}
                </div>
        );
};




// ---------------- ZONE 1: HEADER (y: 0-80) ----------------
const HeaderBand: React.FC<{f: number; starts: number[]; chapters: {from: number; n: number; title: string}[]}> = ({f, starts, chapters}) => {
        const cur = starts.reduce((acc, s, i) => (f >= s ? i + 1 : acc), 0);
        const activeChap = chapters.find((ch) => f >= ch.from - 6 && f <= ch.from + 108);
        const chapO = activeChap ? envLocal(f, activeChap.from - 6, activeChap.from + 108, 16) : 0;
        const pct = Math.max(0, Math.min(100, (f / Math.max(1, TOTAL)) * 100));
        return (
                <div style={{
                        position: 'absolute', left: Z.safeX, right: Z.safeX, top: Z.headerTop, height: Z.headerH,
                        overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}>
                        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, lineHeight: 1, letterSpacing: 1, color: P.gold}}>
                                        MODULE A · CLASS 2
                                </span>
                                <div style={{display: 'flex', gap: 10, alignItems: 'center'}}>
                                        {starts.map((_, i) => (
                                                <div key={i} style={{
                                                        width: 22, height: 22, borderRadius: 11,
                                                        background: i + 1 === cur ? P.gold : i + 1 < cur ? P.ok : 'transparent',
                                                        border: `4px solid ${i + 1 === cur ? P.gold : P.ink}`,
                                                }} />
                                        ))}
                                </div>
                        </div>
                        {activeChap && chapO > 0.01 ? (
                                <div style={{
                                        opacity: chapO, display: 'inline-flex', alignItems: 'center', gap: 16,
                                        background: P.q, color: P.qInk, borderRadius: 999, padding: '6px 28px 6px 12px',
                                        height: 64, boxSizing: 'border-box',
                                }}>
                                        <div style={{
                                                width: 50, height: 50, borderRadius: 25, background: P.qInk, color: P.q,
                                                fontFamily: FT.sans, fontWeight: 700, fontSize: 48, lineHeight: 1,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                                        }}>
                                                {activeChap.n}
                                        </div>
                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, lineHeight: 1, whiteSpace: 'nowrap'}}>
                                                {activeChap.title}
                                        </div>
                                </div>
                        ) : null}
                        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 4, background: 'rgba(212,175,55,0.16)'}}>
                                <div style={{width: `${pct.toFixed(2)}%`, height: '100%', background: P.gold}} />
                        </div>
                </div>
        );
};




// ---------------- ZONE 2: NOTE LANE / PAUSE BAR (y: 80-180) ----------------
type PauseSpec = {id: string; q: string};
const PAUSES: PauseSpec[] = [
        {id: 'N004a', q: "Exporter's $40,000: IN or OUT?"},
        {id: 'N005', q: 'Father ($18,000): higher or lower rate?'},
        {id: 'N016', q: '$2,500 sent home: bank buying or selling?'},
        {id: 'N017', q: '$5,000 abroad: bank buying or selling?'},
        {id: 'N018', q: 'Importer pays supplier: buying or selling?'},
        {id: 'N023', q: "85.40 / 85.42: which is bank's buying price?"},
        {id: 'N032', q: 'Notice the 5 rungs: 4 on customer board'},
        {id: 'N033', q: 'Name 5 rungs top to bottom — highest?'},
        {id: 'N035', q: 'Note the margins & get your calculator'},
        {id: 'N036', q: 'Press: 85.42 × 1.001 ='},
        {id: 'N038', q: 'Press: 85.40 × 0.9995 ='},
        {id: 'N039', q: 'Bill buying = 85.40 × ? (15s)'},
        {id: 'N042', q: 'Press: 85.50542 × 1.0015 ='},
        {id: 'N044', q: 'TT or bill: which sits closer to market?'},
        {id: 'N045', q: 'Who fixes the margin: FEDAI, RBI, or bank?'},
        {id: 'N049', q: 'Bill selling: ask + margin or TT selling + margin?'},
        {id: 'N051', q: '1. Remittance from abroad: which rate?'},
        {id: 'N053', q: "2. Son's living expenses abroad: which rate?"},
        {id: 'N055', q: '3. Export bill bought today: which rate?'},
        {id: 'N057', q: '4. Export bill on collection: which rate?'},
        {id: 'N059', q: '5. Import bill retired (no forward): which rate?'},
        {id: 'N062', q: 'Unpaid export bill crystallised: which rate?'},
        {id: 'N066', q: 'Dollars arrive later after crystallisation: rate?'},
        {id: 'N069', q: 'Paid under LC, importer late: does side flip?'},
        {id: 'N071', q: '1. Importer advance abroad: which rate?'},
        {id: 'N072', q: '2. Crystallised bill, $ arrive later: rate?'},
        {id: 'N073', q: '3. Forward 85.30 booked, bill bought: rate?'},
        {id: 'N075', q: '$18,000 out: which rate?'},
        {id: 'N075a', q: 'Compute: 18,000 × 85.5054 = ?'},
        {id: 'N076', q: '$40,000 bill bought: which rate?'},
        {id: 'N076a', q: 'Compute: 40,000 × 85.2719 = ?'},
        {id: 'N076e', q: 'Step 1: which side and which rung?'},
        {id: 'N076g', q: 'Step 2: press 84.64 × 1.0015 ='},
        {id: 'N076i', q: 'Step 3: press × 1.002 = (round 4 dec)'},
        {id: 'N076k', q: 'Step 4: press 25000 × 84.9365 ='},
        {id: 'N076n', q: 'Q1: Which is NOT correct (A, B, C, or D)?'},
        {id: 'N076p', q: 'Q2: Statements 1, 2, 3 — which are correct?'},
        {id: 'N076r', q: 'Q3: Exporter forward cancelled on due date?'},
        {id: 'N076t', q: 'Q4: 84.60 / 84.64 · TT buy −0.05% · $10,000 → ₹?'},
        {id: 'N076v', q: 'Q5: Bill negotiated today, $ later → rate?'},
        {id: 'N076x', q: 'Q6: 0.20% margin → multiply TT selling by ?'},
        {id: 'N077', q: 'Step 1: what do you ask first at any counter?'},
        {id: 'N078', q: 'Step 2: how do you choose TT vs bill?'},
        {id: 'N079', q: 'Step 3: importer cancels forward on due date?'},
];




type NoteBeat = {at: [string, number]; word?: [string, number]; text: string; size?: number; color?: string; until?: [string, number]};
const NOTE_BEATS: NoteBeat[] = [];
const B = (id: string, k: number, text: string, o: Partial<NoteBeat> = {}) => { NOTE_BEATS.push({at: [id, k], text, ...o}); };




B('N001', 0, 'welcome back');
B('N001', 1, 'remember last class?');
B('N001', 2, 'bank buy or sell?');
B('N002', 0, 'keep your answer');
B('N002', 1, 'never miss again');
B('N002', 2, '7 recent exams');
B('N003', 0, 'Monday morning counter');
B('N003', 1, '4 rates on board');
B('N004', 0, 'two customers arrive');
B('N004', 1, 'father: $18,000 out');
B('N004', 2, 'exporter: $40,000 bill');
B('N004a', 0, 'warm-up first');
B('N004a', 1, 'exporter bill');
B('N004a', 2, 'in or out?');
B('N004b', 0, 'IN — bank buys', {color: P.ok});
B('N004b', 2, 'keep word: IN');
B('N004b', 3, 'now the harder one');
B('N005', 0, 'higher or lower?');
B('N005', 1, 'make your choice');
B('N006', 0, 'common first thought');
B('N007', 0, 'sounds logical...');
B('N007', 1, 'wrong answer', {color: P.trap});
B('N007', 2, 'here is why');
B('N008', 0, 'bank sets price');
B('N008', 1, 'bank sets price');
B('N008', 2, 'always bank side');
B('N009', 0, 'ask one thing');
B('N009', 1, 'in or out?');
B('N010', 0, 'simple rule');
B('N010', 2, 'IN = buy', {color: P.ok});
B('N010', 3, 'OUT = sell', {color: P.trap});
B('N011', 0, 'shopkeeper logic');
B('N011', 1, 'buy low, sell high');
B('N011', 2, 'keeps the spread');
B('N011', 3, 'same for banks');
B('N011', 4, 'small spread set');
B('N012', 0, 'direct quote India');
B('N012', 1, 'buy → fewer ₹');
B('N012', 2, 'sell → more ₹');
B('N012', 3, 'buy = lower ₹', {color: P.ok});
B('N013', 0, 'check the father');
B('N013', 1, 'leaving India');
B('N013', 2, 'OUT', {color: P.trap});
B('N013', 3, 'bank sells');
B('N013', 4, 'higher rate', {color: P.trap});
B('N014', 0, 'check the exporter');
B('N014', 1, 'bill brings $ in');
B('N014', 2, 'IN', {color: P.ok});
B('N014', 3, 'bank buys');
B('N014', 4, 'lower rate', {color: P.ok});
B('N015', 0, 'customer side trap');
B('N015', 1, 'stand on bank side');
B('N016', 0, 'three quick checks');
B('N016', 2, 'check 1');
B('N016', 3, '$2,500 sent home');
B('N016', 4, 'buy or sell?');
B('N017', 0, 'IN → bank buys', {color: P.ok});
B('N017', 2, 'check 2');
B('N017', 3, '$5,000 sent abroad');
B('N017', 4, 'buy or sell?');
B('N018', 0, 'OUT → bank sells', {color: P.trap});
B('N018', 2, 'check 3');
B('N018', 3, 'importer pays supplier');
B('N018', 4, 'buy or sell?');
B('N019', 0, 'OUT → bank sells', {color: P.trap});
B('N019', 1, 'never customer side', {color: P.trap});
B('N019', 2, 'take bank side');
B('N020', 0, 'chapter 1 locked', {color: P.ok});
B('N020', 1, 'IN=buy, OUT=sell');
B('N020', 2, 'buy = lower ₹');
B('N021', 0, 'two rates each');
B('N021', 1, '2 buy, 2 sell');
B('N021', 2, 'which buying rate?');
B('N021', 3, 'where rates begin');
B('N023', 0, 'interbank market first');
B('N023', 1, '85.40 / 85.42');
B('N023', 2, 'which is buy?');
B('N024', 0, '85.40 = buying', {color: P.ok});
B('N024', 1, 'bid = bank buys', {color: P.ok});
B('N024', 2, 'ask = bank sells', {color: P.trap});
B('N025', 0, 'ask minus bid');
B('N025', 1, '2 paise spread');
B('N025a', 0, 'spread = ask − bid');
B('N025a', 1, 'asked Jun 2023');
B('N026', 0, 'merchant = customer');
B('N026', 1, 'bank adds margin');
B('N026', 2, 'sell up, buy down');
B('N026', 3, '5-rung ladder');
B('N027', 0, 'how big margin?');
B('N027', 1, 'bank sets margin');
B('N027', 2, 'FEDAI fixes none');
B('N027', 3, 'given in exam');
B('N028', 0, 'why two rungs?');
B('N028', 1, 'depends on timing');
B('N028', 2, '₹ counter vs Nostro');
B('N029', 0, 'same moment = TT');
B('N029', 1, 'TT rates');
B('N029', 2, 'electronic, at once');
B('N029a', 0, 'TT near market');
B('N029a', 1, 'TT sell above ask');
B('N030', 0, 'bank waits = bill');
B('N031', 0, 'export bill waits');
B('N031', 1, 'import docs + pay');
B('N031', 2, 'interest recovered separately');
B('N032', 0, 'walk the ladder');
B('N032', 5, '4 on customer board');
B('N032', 6, '5 rungs total');
B('N032', 7, 'middle hidden');
B('N033', 0, '5 rungs top-down');
B('N033', 1, 'highest rate?');
B('N034', 0, 'top: bill selling');
B('N034', 1, 'bottom: bill buying');
B('N034', 2, 'bank pays first');
B('N034', 3, 'furthest buying rung');
B('N035', 0, 'build all 4');
B('N035', 1, 'calculators out');
B('N035', 2, 'TT sell +0.1%');
B('N035', 3, 'TT buy −0.05%');
B('N035', 4, 'both bills 0.15%');
B('N035', 5, 'pause to note');
B('N035', 6, 'use multipliers');
B('N035', 7, 'add/subtract from 1');
B('N035', 8, 'basic calc ready');
B('N036', 0, 'first: TT selling');
B('N036', 1, 'ask + 0.1%');
B('N036', 2, '× 1.001');
B('N036', 3, '85.42 × 1.001');
B('N037', 0, '85.50542 ✓', {color: P.ok});
B('N037', 1, 'keep 85.50542');
B('N037', 2, 'board: 85.5054');
B('N038', 0, 'second: TT buying');
B('N038', 1, 'bid − 0.05%');
B('N038', 2, '× 0.9995');
B('N038', 3, '85.40 × 0.9995');
B('N038a', 0, '85.3573 ✓', {color: P.ok});
B('N039', 0, 'your turn');
B('N039', 1, 'bid − 0.15%');
B('N039', 2, 'which multiplier?');
B('N039', 3, 'press & return');
B('N040', 0, '85.40 × 0.9985');
B('N040', 1, '85.2719 ✓', {color: P.ok});
B('N041', 0, 'watch this slip!', {color: P.trap});
B('N041', 1, 'buy off bid');
B('N041', 2, 'sell on TT sell');
B('N041', 3, 'TT sell + 0.15%');
B('N042', 0, '85.50542 × 1.0015');
B('N042', 1, 'press it');
B('N042a', 0, '85.6337 ✓', {color: P.ok});
B('N042a', 2, 'follow exam question');
B('N042b', 0, '~8 forex sums!', {color: P.exam});
B('N042b', 1, 'TT sell then bill');
B('N043', 0, 'Monday board matched', {color: P.ok});
B('N043', 1, 'all 4 match', {color: P.ok});
B('N044', 0, 'quick checks');
B('N044', 1, 'check 1');
B('N044', 2, 'TT or bill closer?');
B('N045', 0, 'TT sits closer ✓', {color: P.ok});
B('N045', 2, 'check 2');
B('N045', 3, 'who sets margin?');
B('N046', 0, 'each bank decides');
B('N046', 1, 'FEDAI picks rate');
B('N046', 2, 'never margin size');
B('N048', 0, 'ladder in head');
B('N049', 0, 'chapter 3 next');
B('N049', 1, 'bill selling base?');
B('N049a', 0, 'TT selling + margin', {color: P.ok});
B('N049a', 1, 'real counter deals');
B('N049a', 2, 'FEDAI rules decide');
B('N049a', 3, 'answer before me');
B('N051', 0, 'deal 1');
B('N051', 1, 'remittance from abroad');
B('N052', 0, 'TT buying ✓', {color: P.ok});
B('N052', 1, 'already in Nostro');
B('N053', 0, 'deal 2');
B('N053', 1, 'outward remittance');
B('N054', 0, 'TT selling ✓', {color: P.trap});
B('N055', 0, 'deal 3');
B('N055', 1, 'bank pays now');
B('N055', 2, 'discount / negotiate');
B('N056', 0, 'bill buying ✓', {color: P.ok});
B('N056', 1, 'pays now, waits');
B('N057', 0, 'deal 4: trap!', {color: P.trap});
B('N057', 1, 'bill on collection');
B('N057', 2, 'pays after Nostro');
B('N058', 0, 'TT buying ✓', {color: P.ok});
B('N058', 1, 'waits for nothing');
B('N059', 0, 'deal 5');
B('N059', 1, 'retiring import bill');
B('N059', 2, 'called retiring');
B('N059', 3, 'no forward contract');
B('N060', 0, 'bill selling ✓', {color: P.trap});
B('N061', 0, 'top rule first');
B('N061', 1, 'booked in advance');
B('N061', 2, 'contract beats board');
B('N061', 3, 'full sums later');
B('N061', 4, 'cancelling rule next');
B('N062', 0, 'unpaid export bill', {color: P.trap});
B('N062', 1, 'paid rupees already');
B('N062', 2, 'foreign buyer defaults');
B('N062', 3, 'becomes rupee debt');
B('N062', 4, 'which rate?');
B('N063', 0, 'bill buying?', {color: P.trap});
B('N063', 1, 'neither bill rate', {color: P.trap});
B('N063', 2, 'neither');
B('N063', 3, 'TT selling', {color: P.ok});
B('N064', 0, 'here is why');
B('N064', 1, 'dollars never came');
B('N064', 2, 'exporter owes $');
B('N064', 3, 'bank sells $');
B('N065', 0, 'bank policy day');
B('N065', 2, 'called crystallisation');
B('N065', 3, 'case gives day');
B('N066', 0, 'dollars arrive later');
B('N066', 1, 'Nostro → TT buy');
B('N067', 0, 'cancelling rule');
B('N067', 1, 'exporter forward');
B('N067', 2, 'was a purchase');
B('N067', 3, 'cancelled on/after due');
B('N067', 4, 'undoes purchase: sells');
B('N067a', 0, 'importer mirror');
B('N067a', 1, 'was a sale');
B('N067a', 2, 'undoes sale: buys');
B('N067a', 3, 'before due: forward');
B('N068', 0, 'undo → flip (TT)');
B('N069', 0, 'favourite LC trap', {color: P.trap});
B('N069', 1, 'paid under LC');
B('N069', 2, 'importer late');
B('N069', 3, 'does side flip?');
B('N070', 0, 'no flip!', {color: P.ok});
B('N070', 1, 'compare both');
B('N070', 2, 'export undone → sell');
B('N070', 3, 'already sold $');
B('N070', 4, 'sale stands');
B('N070', 5, 'bill selling stands');
B('N071', 0, 'three quick cases');
B('N071', 1, 'case 1');
B('N071', 2, 'advance abroad');
B('N071', 3, 'which rate?');
B('N072', 0, 'TT selling ✓', {color: P.trap});
B('N072', 2, 'case 2');
B('N072', 3, 'crystallised bill');
B('N072', 4, 'dollars arrive later');
B('N072', 5, 'which rate?');
B('N073', 0, 'TT buying ✓', {color: P.ok});
B('N073', 1, 'already in Nostro');
B('N073', 2, 'case 3');
B('N073', 3, 'forward 85.30');
B('N073', 4, 'bill bought today');
B('N073', 5, 'which rate?');
B('N073a', 0, '85.30 contract ✓', {color: P.ok});
B('N073a', 1, 'contract beats board');
B('N074', 0, 'chapter 3 locked', {color: P.ok});
B('N074', 1, 'import bill: no flip');
B('N075', 0, 'back to Monday');
B('N075', 1, '$18,000 goes out');
B('N075', 2, 'which rate?');
B('N075a', 0, 'TT selling ✓', {color: P.trap});
B('N075a', 1, 'board: 85.5054');
B('N075a', 2, '18,000 × 85.5054');
B('N075a', 3, 'calculators ready');
B('N075b', 0, '₹15,39,097.20 ✓', {color: P.ok});
B('N076', 0, 'exporter $40,000');
B('N076', 1, 'which rate?');
B('N076a', 0, 'bill buying ✓', {color: P.ok});
B('N076a', 1, 'board: 85.2719');
B('N076a', 2, 'how many rupees?');
B('N076b', 0, '₹34,10,876 ✓', {color: P.ok});
B('N076c', 0, 'today exam style');
B('N076c', 1, 'build middle rates');
B('N076c', 2, 'calculators out');
B('N076d', 0, 'import bill $25,000');
B('N076d', 1, 'no forward contract');
B('N076d', 2, 'screen 84.60 / 84.64');
B('N076d', 3, 'TT sell +0.15%');
B('N076d', 4, 'bill sell +0.20%');
B('N076d', 5, 'TT buy distractor');
B('N076e', 0, 'step 1');
B('N076e', 1, 'side and rung?');
B('N076f', 0, 'OUT → bank sells');
B('N076f', 1, 'import → bill sell');
B('N076f', 2, 'TT buy margin?');
B('N076f', 3, 'not needed', {color: P.trap});
B('N076f', 4, 'examiner distractor');
B('N076g', 0, 'step 2: TT sell');
B('N076g', 1, 'ask + 0.15%');
B('N076g', 2, '84.64 × 1.0015');
B('N076h', 0, '84.76696 ✓', {color: P.ok});
B('N076h', 1, 'keep full display');
B('N076i', 0, 'step 3: bill sell');
B('N076i', 1, 'bill margin +0.20%');
B('N076i', 2, '× 1.002, round 4');
B('N076j', 0, '84.9365 ✓', {color: P.ok});
B('N076j', 1, '84.8093 = trap!', {color: P.trap});
B('N076k', 0, 'step 4: ₹ total');
B('N076k', 1, '$25,000 in ₹');
B('N076k', 2, '25000 × 84.9365');
B('N076l', 0, '₹21,23,412.50 ✓', {color: P.ok});
B('N076l', 1, 'step feeds next');
B('N076l', 2, 'today exam style');
B('N076m', 0, '6 exam questions');
B('N076m', 1, 'answer in pause');
B('N076n', 0, 'Q1: watch NOT', {color: P.trap});
B('N076n', 1, 'watch word NOT', {color: P.trap});
B('N076n', 2, 'option A: collection');
B('N076n', 3, 'option B: LC unpaid');
B('N076n', 4, 'option C: FEDAI');
B('N076n', 5, 'option D: forward');
B('N076o', 0, 'answer: C ✗', {color: P.ok});
B('N076o', 1, 'FEDAI sets rule');
B('N076o', 2, 'bank sets margin');
B('N076p', 0, 'Q2: statement check');
B('N076p', 1, '1: TT closer');
B('N076p', 2, '2: bill buy lowest');
B('N076p', 3, '3: ask + margin?');
B('N076p', 4, 'which statements?');
B('N076q', 0, 'answer: 1 & 2 ✓', {color: P.ok});
B('N076q', 1, '3 is the trap');
B('N076r', 0, 'Q3: forward cancel');
B('N076r', 1, 'exporter forward');
B('N076r', 2, 'cancelled on due');
B('N076r', 3, 'which undo rate?');
B('N076s', 0, 'TT selling ✓', {color: P.ok});
B('N076s', 1, 'bank sells: TT');
B('N076t', 0, 'Q4: typed sum');
B('N076t', 1, '84.60/84.64 · −0.05%');
B('N076t', 2, 'remittance $10,000');
B('N076t', 3, 'how many rupees?');
B('N076u', 0, '₹8,45,577 ✓', {color: P.ok});
B('N076u', 1, '84.60×0.9995×10000');
B('N076v', 0, 'Q5: negotiated bill');
B('N076v', 1, 'negotiated today');
B('N076v', 2, 'which rate?');
B('N076w', 0, 'bill buying ✓', {color: P.ok});
B('N076w', 1, 'pays now, waits');
B('N076x', 0, 'Q6: multiplier');
B('N076x', 1, 'bill margin 0.20%');
B('N076x', 2, 'multiply TT sell?');
B('N076y', 0, '× 1.002 ✓', {color: P.ok});
B('N076y', 1, '1+0.002 = 1.002');
B('N077', 0, 'closing map');
B('N077', 1, 'say before I show');
B('N077', 2, 'step 1');
B('N077', 3, 'ask first?');
B('N078', 0, 'step 1 locked', {color: P.ok});
B('N078', 1, 'IN = bank buys');
B('N078', 2, 'OUT = bank sells');
B('N078', 3, 'step 2');
B('N078', 4, 'TT vs bill?');
B('N079', 0, 'together = TT');
B('N079', 1, 'wait/docs = bill');
B('N079', 2, 'step 3');
B('N079', 3, 'deal undone?');
B('N079', 4, 'importer cancels?');
B('N080', 0, 'undo → TT buying', {color: P.ok});
B('N080', 1, 'LC import: no flip');
B('N080', 2, 'whole lesson mapped');
B('N080a', 0, 'all 3 skills ready', {color: P.ok});
B('N080a', 1, 'review tricky part');
B('N081', 0, 'homework tonight');
B('N081', 1, '5 rungs top-down');
B('N081', 2, 'two minutes tonight');
B('N082', 0, 'next class');
B('N082', 1, 'what happens in Nostro?');
B('N083', 0, 'well done today');
B('N083', 1, 'keep counter ready');
B('N083', 2, 'see you soon');




const NotesOrPauseBand: React.FC<{f: number}> = ({f}) => {
        // Check if any of the 44 holds is active: amber pause bar replaces note lane cleanly inside y: 80-180
        const activePause = PAUSES.find((ps) => f >= E(ps.id) - 4 && f <= H(ps.id) + 4);
        if (activePause) {
                const from = E(activePause.id) - 4;
                const to = H(activePause.id) + 4;
                const timerFrom = E(activePause.id);
                const timerFrames = by[activePause.id].hold;
                const o = envLocal(f, from, to, 6);
                if (o <= 0.01) return null;
                const prog = interpolate(f, [timerFrom, timerFrom + Math.max(1, timerFrames)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
                const R = 28, L = 2 * Math.PI * R;
                const remSecs = Math.max(0, Math.ceil(((1 - prog) * timerFrames) / 30));
                return (
                        <div style={{
                                position: 'absolute', left: Z.safeX, right: Z.safeX, top: Z.notesTop, height: Z.notesH,
                                overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                                <div style={{
                                        width: '100%', height: 86, opacity: o, boxSizing: 'border-box',
                                        background: P.q, color: P.qInk, border: `4px solid ${P.ink}`, borderRadius: 999,
                                        display: 'flex', alignItems: 'center', padding: '0 32px 0 14px', gap: 22,
                                }}>
                                        <svg width={68} height={68} viewBox="0 0 72 72" style={{flexShrink: 0}}>
                                                <circle cx={36} cy={36} r={33} fill={P.qInk} />
                                                <circle cx={36} cy={36} r={R} fill="none" stroke="rgba(212,175,55,0.28)" strokeWidth={7} />
                                                <circle cx={36} cy={36} r={R} fill="none" stroke={P.q} strokeWidth={7} strokeDasharray={L} strokeDashoffset={L * prog} transform="rotate(-90 36 36)" strokeLinecap="round" />
                                                <text x={36} y={48} textAnchor="middle" fill={P.q} fontSize={48} fontWeight={700} fontFamily={FT.sans}>
                                                        {f >= timerFrom ? remSecs : '?'}
                                                </text>
                                        </svg>
                                        <div style={{
                                                fontFamily: FT.sans, fontWeight: 800, fontSize: 48, lineHeight: 1.05, color: P.qInk,
                                                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1,
                                        }}>
                                                PAUSE · {activePause.q}
                                        </div>
                                </div>
                        </div>
                );
        }




        const list = NOTE_BEATS.map((b) => ({
                ...b,
                t0: b.word ? at(b.at[0], b.word[0], 0.5, b.word[1]) : sk(b.at[0], b.at[1]),
        })).sort((a, b) => a.t0 - b.t0);
        const fadeOut = 10;




        return (
                <div style={{
                        position: 'absolute', left: Z.safeX, right: Z.safeX, top: Z.notesTop, height: Z.notesH,
                        overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                        {list.map((b, i) => {
                                const next = list[i + 1];
                                const ln = by[b.at[0]];
                                const lineEnd = ln.hold > 0 ? ln.start + ln.dur - 6 : ln.start + ln.dur + 10;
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
                                                opacity: o,
                                                fontFamily: isHand ? FT.hand : FT.sans,
                                                fontWeight: 700,
                                                fontSize: isHand ? Math.max(80, b.size ?? 80) : Math.max(50, b.size ?? 50),
                                                lineHeight: 1.05,
                                                color: b.color ?? P.gold,
                                                whiteSpace: 'nowrap',
                                                maxWidth: 1640,
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                        }}>
                                                <div style={{clipPath: `inset(-12px ${(1 - p) * 100}% -12px -8px)`, padding: '0 8px'}}>
                                                        {b.text}
                                                </div>
                                        </div>
                                );
                        })}
                </div>
        );
};




// ---------------- ZONE 4: DOCK (y: 794-930, max 2 pills side by side, zero ellipsis truncation) ----------------
const DockPill: React.FC<{
        p: number;
        q?: number;
        tone?: 'exam' | 'question' | 'trap' | 'ok' | 'info';
        thump?: boolean;
        glow?: number;
        wrap?: boolean;
        children: React.ReactNode;
}> = ({p, q = 1, tone = 'info', thump = false, glow = 0, wrap = false, children}) => {
        const o = Math.min(p, q);
        if (o <= 0.01) return null;
        const sc = thump ? 1 + 0.12 * (1 - p) : 1;
        const styles: Record<string, {bg: string; border: string; color: string}> = {
                exam: {bg: 'rgba(14,26,51,0.96)', border: P.exam, color: P.exam},
                question: {bg: P.q, border: P.ink, color: P.qInk},
                trap: {bg: '#3B1117', border: P.trap, color: '#FFFFFF'},
                ok: {bg: '#0E3326', border: P.ok, color: P.ink},
                info: {bg: P.card, border: P.gold, color: P.ink},
        };
        const st = styles[tone];
        return (
                <div style={{
                        opacity: o,
                        transform: `scale(${sc.toFixed(4)})`,
                        background: st.bg,
                        border: `5px solid ${st.border}`,
                        color: st.color,
                        borderRadius: tone === 'question' ? 999 : 18,
                        padding: wrap ? '6px 26px' : '10px 26px',
                        fontFamily: FT.sans,
                        fontWeight: 800,
                        fontSize: 48,
                        lineHeight: wrap ? 1.06 : 1.12,
                        textAlign: 'center',
                        whiteSpace: wrap ? 'normal' : 'nowrap',
                        maxWidth: 1680,
                        boxSizing: 'border-box',
                        boxShadow: glow > 0 ? `0 0 ${24 * glow}px ${P.gold}` : undefined,
                }}>
                        {children}
                </div>
        );
};




const DockBand: React.FC<{f: number; p: (id: string, k?: number, n?: number) => number; out: (t: number) => number}> = ({f, p, out}) => {
        return (
                <div style={{
                        position: 'absolute', left: Z.safeX, right: Z.safeX, top: Z.dockTop, height: Z.dockH,
                        overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20,
                }}>
                        {/* Scene 1 (N001-N002): Question pill + Exam stamp side by side (max 2) */}
                        {f < S('N003') + XF ? (
                                <>
                                        <DockPill p={p('N001', 2)} q={out(S('N003'))} tone="question" glow={glowOf(f, ['bank', 'buying', 'selling'], S('N002'), E('N002'))}>
                                                ? Bank: buying or selling?
                                        </DockPill>
                                        <DockPill p={p('N002', 2)} q={out(S('N003'))} tone="exam" thump>
                                                ASKED IN EXAM · 7 recent cycles
                                        </DockPill>
                                </>
                        ) : null}




                        {/* Scene 2 (N004b-N005): Exporter IN ✓ confirmation pill */}
                        {f >= S('N004b') - 8 && f < S('N006') + XF ? (
                                <DockPill p={p('N004b', 0)} q={out(S('N006'))} tone="ok">
                                        ✓ EXPORTER $40,000 → IN (BANK BUYS)
                                </DockPill>
                        ) : null}




                        {/* Scene 4 (N020): Chapter 1 Key (zero truncation) */}
                        {f >= S('N020') - 8 && f < S('N021') + XF ? (
                                <DockPill p={p('N020', 0)} q={out(S('N021'))} tone="ok" wrap>
                                        ✓ CH 1 KEY · IN = bank buys (lower ₹) · OUT = bank sells (higher ₹)
                                </DockPill>
                        ) : null}




                        {/* Scene 5 (N025a-N027): Exam Stamp Jun 2023, then Margins note */}
                        {f >= S('N025a') - 8 && f < S('N027') + XF ? (
                                <DockPill p={p('N025a', 1)} q={out(S('N027'))} tone="exam" thump>
                                        ASKED IN EXAM · Jun 2023
                                </DockPill>
                        ) : null}
                        {f >= S('N027') - 8 && f < S('N032') + XF ? (
                                <DockPill p={p('N027', 0)} q={out(S('N032'))} tone="info">
                                        Margins: bank&apos;s own (FEDAI fixes none) · given in sum
                                </DockPill>
                        ) : null}




                        {/* Scene 6 (N042b): Exam card with full cue text wrapped cleanly on 2 lines (zero ellipsis) */}
                        {f >= S('N042b') - 8 && f < S('N043') + XF ? (
                                <DockPill p={p('N042b', 0)} q={out(S('N043'))} tone="exam" thump wrap>
                                        ✓ ASKED IN EXAM · ask + TT margin, then bill margin → ₹ total · ~8 such sums, Jun 2026
                                </DockPill>
                        ) : null}




                        {/* Scene 8 (N058-N061): Row 4 trap note, then TOP RULE */}
                        {f >= S('N058') - 8 && f < S('N061') + XF ? (
                                <DockPill p={p('N058', 2)} q={out(S('N061'))} tone="trap">
                                        TRAP · collection → TT buying, after Nostro credit
                                </DockPill>
                        ) : null}
                        {f >= S('N061') - 8 && f < S('N062') + XF ? (
                                <DockPill p={p('N061', 0)} q={out(S('N062'))} tone="ok">
                                        ✓ TOP RULE · booked contract beats card rate
                                </DockPill>
                        ) : null}




                        {/* Scene 9 (N068): Memory Hook */}
                        {f >= S('N068') - 8 && f < S('N069') + XF ? (
                                <DockPill p={p('N068', 0)} q={out(S('N069'))} tone="question">
                                        MEMORY HOOK · undo → flip sides, TT rung
                                </DockPill>
                        ) : null}




                        {/* Scene 10 (N074): Chapter 3 Rule */}
                        {f >= S('N074') - 8 && f < S('N075') + XF ? (
                                <DockPill p={p('N074', 0)} q={out(S('N075'))} tone="ok" wrap>
                                        ✓ CH 3 RULE · Undo → flip sides (TT) · Unpaid import bill → no flip
                                </DockPill>
                        ) : null}




                        {/* Scene 11 (N076j): Planted Trap */}
                        {f >= S('N076j') - 8 && f < S('N076k') + XF ? (
                                <DockPill p={p('N076j', 1)} q={out(S('N076k'))} tone="trap">
                                        TRAP · 84.8093 = ask + bill margin ✗ (planted trap)
                                </DockPill>
                        ) : null}
                </div>
        );
};




// ---------------- ZONE 5: CAPTIONS (y: 930-1080, max 2 lines) ----------------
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
        const chunkSize = 8;
        const cStart = Math.floor(wIdx / chunkSize) * chunkSize;
        const visible = words.slice(cStart, cStart + chunkSize);
        const bm = blueMixAt(f, blueRanges);
        return (
                <div style={{
                        position: 'absolute', left: Z.safeX, right: Z.safeX, top: Z.captionTop, height: Z.captionH,
                        overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                        <div style={{
                                width: '100%', opacity: fade, boxSizing: 'border-box',
                                background: bm > 0.5 ? BLUE.cap : P.cap,
                                border: `3px solid ${bm > 0.5 ? BLUE.cardEdge : P.cardEdge}`,
                                borderRadius: 20, padding: '10px 28px', textAlign: 'center',
                        }}>
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 54, lineHeight: 1.15, color: P.capInk}}>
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
                </div>
        );
};




// ---------------- STAGE COMPONENTS (100% Flex / Grid inside Zone 3) ----------------
const InfoCard: React.FC<{
        title?: string;
        tone?: 'plain' | 'ink' | 'trap' | 'ok';
        children: React.ReactNode;
        size?: number;
        glow?: number;
        pad?: string;
        style?: React.CSSProperties;
}> = ({title, tone = 'plain', children, size = 54, glow = 0, pad = '20px 28px', style}) => {
        const bg = tone === 'ink' ? P.board : tone === 'trap' ? '#3B1117' : tone === 'ok' ? '#0E3326' : P.card;
        const edge = tone === 'trap' ? P.trap : tone === 'ok' ? P.ok : P.cardEdge;
        const titleBg = tone === 'trap' ? P.trap : tone === 'ok' ? P.ok : P.q;
        const titleColor = tone === 'trap' ? '#FFFFFF' : P.qInk;
        return (
                <div style={{
                        width: '100%', boxSizing: 'border-box', background: bg, border: `5px solid ${edge}`, borderRadius: 24,
                        padding: pad, color: P.ink, display: 'flex', flexDirection: 'column', justifyContent: 'center',
                        boxShadow: glow > 0 ? `0 0 0 ${10 * glow}px rgba(212,175,55,${0.75 * glow})` : undefined,
                        ...style,
                }}>
                        {title ? (
                                <div style={{marginBottom: 14, display: 'inline-flex', alignItems: 'center'}}>
                                        <span style={{
                                                background: titleBg, color: titleColor, borderRadius: 12, padding: '4px 18px',
                                                fontFamily: FT.sans, fontWeight: 800, fontSize: 48, lineHeight: 1.08, whiteSpace: 'nowrap',
                                        }}>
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




const CalcKeys: React.FC<{keys: string[]; result?: string; p: number; stepP?: number; resP?: number; abs?: boolean}> = ({
        keys, result, p, stepP = 1, resP = 1, abs = false,
}) => {
        if (p <= 0.01) return null;
        return (
                <div style={{
                        position: abs ? 'absolute' : 'relative',
                        inset: abs ? 0 : undefined,
                        width: '100%', boxSizing: 'border-box', opacity: p,
                        background: P.board, border: `5px solid ${P.gold}`, borderRadius: 22, padding: '16px 24px',
                        display: 'flex', alignItems: 'center', flexWrap: 'nowrap', gap: 14,
                }}>
                        {keys.map((k, i) => (
                                <div key={i} style={{
                                        opacity: i >= 2 ? stepP : 1,
                                        background: '#16264A', border: `3px solid ${P.usd}`, borderRadius: 14,
                                        padding: '10px 20px', fontFamily: FT.mono, fontWeight: 800, fontSize: 52, color: P.ink,
                                        whiteSpace: 'nowrap',
                                }}>
                                        {k}
                                </div>
                        ))}
                        {result && resP > 0.01 ? (
                                <div style={{
                                        opacity: resP, marginLeft: 'auto', background: P.q, color: P.qInk,
                                        borderRadius: 14, padding: '10px 22px', fontFamily: FT.mono, fontWeight: 800, fontSize: 54,
                                        whiteSpace: 'nowrap',
                                }}>
                                        {result}
                                </div>
                        ) : null}
                </div>
        );
};




const DeskAvatar: React.FC<{role: 'officer' | 'customer'; mood?: 'calm' | 'smile' | 'question'; label: string; highlight?: number; dim?: number}> = ({
        role, mood = 'calm', label, highlight = 0, dim = 0,
}) => {
        const coat = role === 'officer' ? '#1E3A5F' : '#26453E';
        const mouth = mood === 'smile' ? 'M 40 50 Q 50 60 60 50' : mood === 'question' ? 'M 42 53 Q 50 48 58 53' : 'M 42 52 Q 50 56 58 52';
        const brow = mood === 'question' ? 32 : 35;
        return (
                <div style={{
                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                        background: highlight > 0.1 ? '#0E3326' : P.card,
                        border: `5px solid ${highlight > 0.1 ? P.ok : P.cardEdge}`,
                        borderRadius: 24, padding: '14px 20px', boxSizing: 'border-box', height: '100%',
                        opacity: 1 - 0.42 * dim,
                        boxShadow: highlight > 0.1 ? `0 0 0 ${8 * highlight}px rgba(74,222,128,${0.45 * highlight})` : undefined,
                }}>
                        <svg width={150} height={175} viewBox="0 0 100 130">
                                <circle cx={50} cy={42} r={24} fill="#E6C29F" stroke={P.ink} strokeWidth={3.5} />
                                <path d={`M 38 ${brow} Q 43 ${brow - 3} 47 ${brow}`} fill="none" stroke="#1E293B" strokeWidth={3} strokeLinecap="round" />
                                <path d={`M 53 ${brow} Q 57 ${brow - 3} 62 ${brow}`} fill="none" stroke="#1E293B" strokeWidth={3} strokeLinecap="round" />
                                <circle cx={42} cy={42} r={3} fill="#1E293B" />
                                <circle cx={58} cy={42} r={3} fill="#1E293B" />
                                <path d={mouth} fill="none" stroke="#1E293B" strokeWidth={3.2} strokeLinecap="round" />
                                <path d="M 10 124 C 10 72, 90 72, 90 124 Z" fill={coat} stroke={P.ink} strokeWidth={3.5} />
                                {role === 'officer' ? <path d="M 50 78 L 43 106 L 50 120 L 57 106 Z" fill={P.gold} /> : null}
                        </svg>
                        <div style={{
                                marginTop: 8, fontFamily: FT.sans, fontWeight: 800, fontSize: 48, lineHeight: 1.1,
                                color: highlight > 0.1 ? P.qInk : P.ink,
                                background: highlight > 0.1 ? P.ok : 'rgba(14,26,51,0.92)',
                                border: `3px solid ${highlight > 0.1 ? P.ok : P.gold}`,
                                borderRadius: 14, padding: '6px 18px', whiteSpace: 'nowrap',
                        }}>
                                {label}
                        </div>
                </div>
        );
};




type RungSpec = {id: string; name: string; val: string; side: 'sell' | 'mid' | 'buy'; p?: number; glow?: number; hideLabel?: boolean; ghost?: boolean};
const RateLadder: React.FC<{rungs: RungSpec[]; p?: number}> = ({rungs, p = 1}) => {
        if (p <= 0.01) return null;
        return (
                <div style={{width: '100%', height: '100%', opacity: p, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12}}>
                        {rungs.map((r) => {
                                const rp = r.p ?? 1;
                                const isMid = r.side === 'mid';
                                const edge = isMid ? P.gold : r.side === 'sell' ? P.trap : P.ok;
                                const bg = isMid ? P.board : P.card;
                                const g = r.glow ?? 0;
                                const visO = r.ghost ? Math.max(0.28, rp) : rp;
                                if (visO <= 0.01) return null;
                                return (
                                        <div key={r.id} style={{
                                                flex: 1, opacity: visO, background: bg,
                                                border: `${g > 0.1 ? 6 : 4}px ${r.ghost && rp < 0.3 ? 'dashed' : 'solid'} ${g > 0.1 ? P.gold : edge}`,
                                                borderRadius: 18, padding: '10px 22px',
                                                display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14,
                                                boxShadow: g > 0 ? `0 0 26px rgba(212,175,55,${0.85 * g})` : undefined,
                                        }}>
                                                <span style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 48, lineHeight: 1.08, color: isMid ? P.gold : P.ink, whiteSpace: 'nowrap'}}>
                                                        {r.hideLabel ? '????' : r.name}
                                                </span>
                                                <span style={{fontFamily: FT.mono, fontWeight: 800, fontSize: 50, lineHeight: 1.08, color: isMid ? P.boardInk : edge, whiteSpace: 'nowrap'}}>
                                                        {r.val}
                                                </span>
                                        </div>
                                );
                        })}
                </div>
        );
};




const MAP_SPEC: {centre: [string, string]; branches: Branch[]} = {
        centre: ['Rates', 'bank side first'],
        branches: [
                {title: '1. Which side?', leaves: ['in = buys', 'out = sells']},
                {title: '2. TT or Bill?', leaves: ['together → TT', 'wait / docs → bill']},
                {title: '3. Undo & LC', leaves: ['undo → flip (TT)', 'LC: no flip']},
                {title: '4. The ladder', leaves: ['bill sell · TT sell', 'TT buy · bill buy']},
                {title: '5. Booked cover', leaves: ['contract wins', 'beats board']},
        ],
};




// Lighter, airy closing map so ink coverage stays well under 20%
const MapBoard: React.FC<{filled: number; lit?: number; p?: number}> = ({filled, lit = 0, p = 1}) => {
        if (p <= 0.01) return null;
        const box = (idx: number, b: Branch, showText: boolean) => {
                const isLit = lit === idx + 1;
                return (
                        <div key={idx} style={{
                                flex: 1,
                                background: isLit ? 'rgba(212,175,55,0.18)' : 'rgba(15,61,110,0.68)',
                                color: BLUE.ink,
                                border: `${isLit ? 5 : 3}px solid ${isLit ? P.gold : 'rgba(191,215,240,0.45)'}`,
                                borderRadius: 20, padding: '12px 22px',
                                opacity: showText ? 1 : 0.36,
                                display: 'flex', flexDirection: 'column', justifyContent: 'center',
                        }}>
                                <div style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 48, color: P.gold, lineHeight: 1.1}}>{b.title}</div>
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, marginTop: 4, lineHeight: 1.12, color: BLUE.ink}}>
                                        {showText ? b.leaves.join(' · ') : '—'}
                                </div>
                        </div>
                );
        };
        return (
                <div style={{width: '100%', height: '100%', opacity: p, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18}}>
                        <div style={{display: 'flex', gap: 22, flex: 1}}>
                                {box(0, MAP_SPEC.branches[0], filled >= 1)}
                                {box(1, MAP_SPEC.branches[1], filled >= 2)}
                        </div>
                        <div style={{display: 'flex', gap: 22, alignItems: 'center', flex: 1}}>
                                <div style={{flex: 1, background: 'rgba(5,10,22,0.85)', border: `4px solid ${P.gold}`, borderRadius: 999, padding: '14px 28px', textAlign: 'center'}}>
                                        <div style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 52, color: P.gold, lineHeight: 1.1}}>
                                                {MAP_SPEC.centre[0]} · {MAP_SPEC.centre[1]}
                                        </div>
                                </div>
                                {box(2, MAP_SPEC.branches[2], filled >= 3)}
                        </div>
                        <div style={{display: 'flex', gap: 22, flex: 1}}>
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
        const chapters = [
                {from: W0('N006'), n: 1, title: 'Which side?'},
                {from: W0('N021'), n: 2, title: 'The rate ladder'},
                {from: W0('N049'), n: 3, title: 'Which rate for which deal'},
        ];




        const p = (id: string, k = 0, n = 16) => ap(f, sk(id, k), n);
        const out = (t: number) => 1 - tw(f, t - 2, t + XF);




        const Root: React.FC<{children: React.ReactNode}> = layer
                ? ({children}) => <AbsoluteFill style={{background: P.bg}}>{children}</AbsoluteFill>
                : ({children}) => <ThemePage f={f} blueRanges={blueRanges}>{children}</ThemePage>;




        return (
                <Root>
                        {/* ================ ZONE 1: HEADER (y: 0-80) ================ */}
                        {!layer || layer === 'header' ? (
                                <HeaderBand f={f} starts={chapterStarts} chapters={chapters} />
                        ) : null}




                        {/* ================ ZONE 2: NOTE LANE / PAUSE BAR (y: 80-180) ================ */}
                        {!layer || layer === 'notes' ? (
                                <NotesOrPauseBand f={f} />
                        ) : null}




                        {/* ================ ZONE 3: MAIN STAGE (y: 180-794, Flex/Grid ONLY) ================ */}
                        {!layer || layer === 'scene' ? (
                                <div style={{position: 'absolute', left: Z.safeX, right: Z.safeX, top: Z.sceneTop, height: Z.sceneH, overflow: 'hidden'}}>
                                        {/* ================ SCENE 1: Warm-up (N001-N002) ================ */}
                                        <Scene a={0} b={S('N003')}>
                                                {(sf) => (
                                                        <Camera f={sf} a={0} b={S('N003')} zoom={1.03}>
                                                                <StageSlot p={1} justify="center" align="center" gap={20}>
                                                                        <div style={{
                                                                                width: '100%', minHeight: 510, boxSizing: 'border-box',
                                                                                background: 'rgba(22,38,74,0.88)', border: `5px solid ${P.gold}`, borderRadius: 28,
                                                                                padding: '32px 44px', display: 'flex', flexDirection: 'column',
                                                                                alignItems: 'center', justifyContent: 'center', gap: 20,
                                                                        }}>
                                                                                <div style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 48, letterSpacing: 2, color: P.gold, opacity: tw(sf, 0, 15)}}>
                                                                                        CAIIB · BFM · MODULE A · A01
                                                                                </div>
                                                                                <div style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 102, color: P.ink, lineHeight: 1.05, textAlign: 'center', opacity: tw(sf, 6, 24)}}>
                                                                                        Which side of the counter?
                                                                                </div>
                                                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 56, color: P.soft, opacity: tw(sf, 14, 34)}}>
                                                                                        Merchant rates · FEDAI rules
                                                                                </div>
                                                                                <div style={{
                                                                                        background: P.board, border: `4px solid ${P.gold}`, borderRadius: 18,
                                                                                        padding: '12px 30px', fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink,
                                                                                        textAlign: 'center', opacity: tw(sf, 18, 38),
                                                                                }}>
                                                                                        FEDAI Rules, 10th edition (updated to 20 Aug 2026), as at 31 December 2026
                                                                                </div>
                                                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.soft, opacity: tw(sf, 24, 44)}}>
                                                                                        Names and numbers are illustrative
                                                                                </div>
                                                                        </div>
                                                                </StageSlot>
                                                        </Camera>
                                                )}
                                        </Scene>




                                        {/* ================ SCENE 2: Opening Counter & Two Customers (N003-N005) ================ */}
                                        <Scene a={S('N003')} b={S('N006')}>
                                                {(sf) => {
                                                         const circ = p('N005', 0);
                                                         const highEdge = `5px solid rgba(212,175,55,${(0.95 * circ).toFixed(3)})`;
                                                         const highBg = `rgba(212,175,55,${(0.14 * circ).toFixed(3)})`;
                                                         return (
                                                                <Camera f={sf} a={S('N003')} b={S('N006')} zoom={1.03}>
                                                                        <StageSlot p={1} justify="center">
                                                                                <div style={{display: 'grid', gridTemplateColumns: '1.22fr 0.89fr 0.89fr', gap: 22, alignItems: 'stretch', height: 540}}>
                                                                                        <Reveal p={p('N003', 0)} style={{height: '100%'}}>
                                                                                                <InfoCard title="ILLUSTRATIVE BOARD" tone="ink" size={52} pad="18px 24px" style={{height: '100%'}}>
                                                                                                        <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
                                                                                                                {/* Clean padded rounded frame around higher pair (zero ellipse crossing digits) */}
                                                                                                                <div style={{
                                                                                                                        border: circ > 0.05 ? highEdge : '5px solid transparent',
                                                                                                                        background: highBg, borderRadius: 16, padding: '8px 18px',
                                                                                                                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                                                                                                }}>
                                                                                                                        <div style={{fontFamily: FT.mono, fontWeight: 800, fontSize: 64, color: P.boardInk, lineHeight: 1.15}}>
                                                                                                                                <div>85.6337</div>
                                                                                                                                <div>85.5054</div>
                                                                                                                        </div>
                                                                                                                        <span style={{opacity: circ, fontFamily: FT.sans, fontWeight: 800, fontSize: 48, color: P.trap, whiteSpace: 'nowrap'}}>
                                                                                                                                Higher · 2
                                                                                                                        </span>
                                                                                                                </div>
                                                                                                                <div style={{borderTop: `3px dashed ${P.gold}`, margin: '0 8px'}} />
                                                                                                                {/* Clean padded rounded frame around lower pair */}
                                                                                                                <div style={{
                                                                                                                        border: circ > 0.05 ? highEdge : '5px solid transparent',
                                                                                                                        background: highBg, borderRadius: 16, padding: '8px 18px',
                                                                                                                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                                                                                                }}>
                                                                                                                        <div style={{fontFamily: FT.mono, fontWeight: 800, fontSize: 64, color: P.boardInk, lineHeight: 1.15}}>
                                                                                                                                <div>85.3573</div>
                                                                                                                                <div>85.2719</div>
                                                                                                                        </div>
                                                                                                                        <span style={{opacity: circ, fontFamily: FT.sans, fontWeight: 800, fontSize: 48, color: P.ok, whiteSpace: 'nowrap'}}>
                                                                                                                                Lower · 2
                                                                                                                        </span>
                                                                                                                </div>
                                                                                                        </div>
                                                                                                </InfoCard>
                                                                                        </Reveal>
                                                                                        <Reveal p={p('N004', 1)} style={{height: '100%'}}>
                                                                                                <InfoCard title="FATHER" size={56} glow={glowOf(sf, ['father', 'abroad', 'higher'], S('N005'), E('N005'))} style={{height: '100%'}}>
                                                                                                        <div>College fees abroad</div>
                                                                                                        <div style={{color: P.usd, fontFamily: FT.mono, fontWeight: 800, fontSize: 84, marginTop: 22}}>$18,000</div>
                                                                                                        <div style={{opacity: circ, color: P.gold, fontSize: 48, marginTop: 18}}>Higher or lower?</div>
                                                                                                </InfoCard>
                                                                                        </Reveal>
                                                                                        <Reveal p={p('N004', 2)} style={{height: '100%'}}>
                                                                                                <InfoCard title="EXPORTER" size={56} glow={glowOf(sf, ['exporter', 'forty'], S('N004a'), E('N004b'))} style={{height: '100%'}}>
                                                                                                        <div>Foreign buyer bill</div>
                                                                                                        <div style={{color: P.usd, fontFamily: FT.mono, fontWeight: 800, fontSize: 84, marginTop: 22}}>$40,000</div>
                                                                                                        <div style={{opacity: p('N004b', 0), color: P.ok, fontSize: 48, marginTop: 18}}>IN → Bank buys ✓</div>
                                                                                                </InfoCard>
                                                                                        </Reveal>
                                                                                </div>
                                                                        </StageSlot>
                                                                </Camera>
                                                        );
                                                }}
                                        </Scene>




                                        {/* ================ SCENE 3: Ch 1 — Bank's Side, IN/OUT SVG Flow & Direct Quote (N006-N015) ================ */}
                                        <Scene a={S('N006')} b={S('N016')}>
                                                {(sf) => {
                                                        const standP = p('N015', 0);
                                                        const dashShift = (sf * 2.4) % 36;
                                                        const showAsk = out(S('N010'));
                                                        const showArrows = p('N010', 0);
                                                        return (
                                                                <Camera f={sf} a={S('N006')} b={S('N016')} zoom={1.03}>
                                                                        {/* N006-N008: Full-height 2-column contrast */}
                                                                        <StageSlot p={p('N006', 0)} q={out(S('N009'))} justify="center">
                                                                                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, height: 460, alignItems: 'stretch'}}>
                                                                                        <Reveal p={p('N006', 0)} style={{position: 'relative', height: '100%'}}>
                                                                                                <InfoCard title="FIRST THOUGHT" tone="trap" size={62} style={{height: '100%'}}>
                                                                                                        <div>Father buys $ → buying rate?</div>
                                                                                                        <div style={{opacity: p('N007', 0), color: P.soft, fontSize: 50, marginTop: 18}}>Sounds logical — but wrong!</div>
                                                                                                </InfoCard>
                                                                                                <svg width="100%" height="100%" viewBox="0 0 800 460" preserveAspectRatio="none" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
                                                                                                        <line x1={36} y1={410} x2={764} y2={50} stroke={P.trap} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p('N007', 1)} />
                                                                                                </svg>
                                                                                        </Reveal>
                                                                                        <Reveal p={p('N008', 0)} style={{height: '100%'}}>
                                                                                                <InfoCard title="THE RULE" tone="ok" size={62} style={{height: '100%'}}>
                                                                                                        <div>The rate = the BANK&apos;s price</div>
                                                                                                        <div style={{opacity: p('N008', 2), color: P.gold, fontSize: 52, marginTop: 18}}>Always stand on the bank&apos;s side</div>
                                                                                                </InfoCard>
                                                                                        </Reveal>
                                                                                </div>
                                                                        </StageSlot>




                                                                        {/* N009-N015: Bank Desk SVG + Filled Middle Box (no empty card!) + Direct Quote & Customers */}
                                                                        <StageSlot p={p('N009', 0)} justify="center" gap={18}>
                                                                                <div style={{display: 'grid', gridTemplateColumns: '0.26fr 0.48fr 0.26fr', gap: 20, alignItems: 'stretch', height: 310}}>
                                                                                        <DeskAvatar role="officer" mood="smile" label={standP > 0.3 ? 'STAND HERE ✓' : 'BANK DESK'} highlight={standP} />
                                                                                        <div style={{
                                                                                                position: 'relative', background: P.desk, border: `5px solid ${P.gold}`, borderRadius: 24,
                                                                                                padding: '16px 22px', display: 'flex', flexDirection: 'column', justifyContent: 'center',
                                                                                        }}>
                                                                                                {/* Immediate prompt during N009 so middle box is never empty */}
                                                                                                {showAsk > 0.01 ? (
                                                                                                        <div style={{
                                                                                                                position: 'absolute', inset: 0, opacity: showAsk, padding: '20px 26px',
                                                                                                                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
                                                                                                        }}>
                                                                                                                <div style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 54, color: P.gold}}>Ask one question only:</div>
                                                                                                                <div style={{fontFamily: FT.sans, fontWeight: 800, fontSize: 56, color: P.ink, marginTop: 12}}>Foreign currency IN or OUT?</div>
                                                                                                        </div>
                                                                                                ) : null}
                                                                                                <div style={{opacity: showArrows, display: 'flex', flexDirection: 'column', gap: 16}}>
                                                                                                        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
                                                                                                                <div style={{color: P.ok, fontFamily: FT.sans, fontWeight: 800, fontSize: 54, lineHeight: 1.05}}>
                                                                                                                        ← IN = BANK BUYS
                                                                                                                </div>
                                                                                                                <svg width="100%" height={28} viewBox="0 0 640 28">
                                                                                                                        <line x1={610} y1={14} x2={34} y2={14} stroke={P.ok} strokeWidth={8} strokeDasharray="20 16" strokeDashoffset={dashShift} strokeLinecap="round" />
                                                                                                                        <polygon points="18,14 44,3 44,25" fill={P.ok} />
                                                                                                                </svg>
                                                                                                        </div>
                                                                                                        <div style={{opacity: p('N010', 1), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
                                                                                                                <div style={{color: P.trap, fontFamily: FT.sans, fontWeight: 800, fontSize: 54, lineHeight: 1.05}}>
                                                                                                                        OUT = BANK SELLS →
                                                                                                                </div>
                                                                                                                <svg width="100%" height={28} viewBox="0 0 640 28">
                                                                                                                        <line x1={30} y1={14} x2={606} y2={14} stroke={P.trap} strokeWidth={8} strokeDasharray="20 16" strokeDashoffset={-dashShift} strokeLinecap="round" />
                                                                                                                        <polygon points="622,14 596,3 596,25" fill={P.trap} />
                                                                                                                </svg>
                                                                                                        </div>
                                                                                                </div>
                                                                                        </div>
                                                                                        <DeskAvatar role="customer" mood={standP > 0.3 ? 'smile' : 'question'} label="CUSTOMER" dim={standP} />
                                                                                </div>




                                                                                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22, height: 220, opacity: Math.min(p('N011', 0), out(S('N015')))}}>
                                                                                        <InfoCard title="DIRECT QUOTE · INDIA" size={50} pad="14px 24px" style={{height: '100%'}}>
                                                                                                <div>₹ per 1 unit (100 for yen)</div>
                                                                                                <div style={{opacity: p('N012', 1), marginTop: 6, color: P.gold}}>Buy lower ₹ · Sell higher ₹</div>
                                                                                        </InfoCard>
                                                                                        <Reveal p={p('N013', 0)} style={{height: '100%'}}>
                                                                                                <InfoCard title="BOTH CUSTOMERS" size={50} pad="14px 24px" style={{height: '100%'}}>
                                                                                                        <div style={{color: P.trap}}>Father OUT → sells (85.5054)</div>
                                                                                                        <div style={{color: P.ok, opacity: p('N014', 0), marginTop: 6}}>Exporter IN → buys (85.2719)</div>
                                                                                                </InfoCard>
                                                                                        </Reveal>
                                                                                </div>
                                                                        </StageSlot>
                                                                </Camera>
                                                        );
                                                }}
                                        </Scene>




                                        {/* ================ SCENE 4: Ch 1 — Three Quick Checks (N016-N020) ================ */}
                                        <Scene a={S('N016')} b={S('N021')}>
                                                {(sf) => {
                                                        const active1 = sf >= S('N016') && sf < S('N017');
                                                        const active2 = sf >= S('N017') && sf < S('N018');
                                                        const active3 = sf >= S('N018') && sf < S('N020');
                                                        return (
                                                                <Camera f={sf} a={S('N016')} b={S('N021')} zoom={1.03}>
                                                                        <StageSlot p={p('N016', 0)} justify="center" gap={22}>
                                                                                <div style={{
                                                                                        height: 158, boxSizing: 'border-box', background: P.card,
                                                                                        border: `${active1 ? 6 : 4}px solid ${active1 ? P.gold : 'rgba(212,175,55,0.55)'}`,
                                                                                        borderRadius: 22, padding: '20px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                                                                }}>
                                                                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 56}}>1. Son abroad → mother · <span style={{color: P.usd, fontFamily: FT.mono}}>$2,500</span></span>
                                                                                        <span style={{opacity: p('N017', 0), fontFamily: FT.sans, fontWeight: 800, fontSize: 56, color: P.ok}}>IN → BUYS ✓</span>
                                                                                </div>
                                                                                <div style={{
                                                                                        height: 158, boxSizing: 'border-box', opacity: p('N017', 1), background: P.card,
                                                                                        border: `${active2 ? 6 : 4}px solid ${active2 ? P.gold : 'rgba(212,175,55,0.55)'}`,
                                                                                        borderRadius: 22, padding: '20px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                                                                }}>
                                                                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 56}}>2. Sister medical · <span style={{color: P.usd, fontFamily: FT.mono}}>$5,000</span> abroad</span>
                                                                                        <span style={{opacity: p('N018', 0), fontFamily: FT.sans, fontWeight: 800, fontSize: 56, color: P.trap}}>OUT → SELLS ✓</span>
                                                                                </div>
                                                                                <div style={{
                                                                                        height: 158, boxSizing: 'border-box', opacity: p('N018', 1), background: P.card,
                                                                                        border: `${active3 ? 6 : 4}px solid ${active3 ? P.gold : 'rgba(212,175,55,0.55)'}`,
                                                                                        borderRadius: 22, padding: '20px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                                                                }}>
                                                                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 56}}>3. Importer pays supplier abroad</span>
                                                                                        <span style={{opacity: p('N019', 0), fontFamily: FT.sans, fontWeight: 800, fontSize: 56, color: P.trap}}>OUT → SELLS ✓</span>
                                                                                </div>
                                                                        </StageSlot>
                                                                </Camera>
                                                        );
                                                }}
                                        </Scene>




                                        {/* ================ SCENE 5: Ch 2 — Board Split, Interbank Hero, Timing & 5-Rung Ladder (N021-N034) ================ */}
                                        <Scene a={S('N021')} b={S('N035')}>
                                                {(sf) => {
                                                        const hide = sf >= S('N033') && sf < S('N034');
                                                        const showMerchant = Math.min(p('N026', 0), out(S('N028')));
                                                        const showTiming = Math.min(p('N028', 0), out(S('N032')));
                                                        const showWalk = p('N032', 0);
                                                        return (
                                                                <Camera f={sf} a={S('N021')} b={S('N035')} zoom={1.03}>
                                                                        {/* N021-N022: Eliminates the 4:00 empty screen! Shows 2 lower vs 2 higher board split */}
                                                                        <StageSlot p={p('N021', 0)} q={out(S('N023'))} justify="center" gap={20}>
                                                                                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, height: 370, alignItems: 'stretch'}}>
                                                                                        <InfoCard title="2 LOWER · BUYING" tone="ok" size={62} style={{height: '100%'}}>
                                                                                                <div style={{fontFamily: FT.mono, fontWeight: 800, fontSize: 78, color: P.boardInk}}>85.3573</div>
                                                                                                <div style={{fontFamily: FT.mono, fontWeight: 800, fontSize: 78, color: P.boardInk, marginTop: 8}}>85.2719</div>
                                                                                        </InfoCard>
                                                                                        <InfoCard title="2 HIGHER · SELLING" tone="trap" size={62} style={{height: '100%'}}>
                                                                                                <div style={{fontFamily: FT.mono, fontWeight: 800, fontSize: 78, color: P.boardInk}}>85.6337</div>
                                                                                                <div style={{fontFamily: FT.mono, fontWeight: 800, fontSize: 78, color: P.boardInk, marginTop: 8}}>85.5054</div>
                                                                                        </InfoCard>
                                                                                </div>
                                                                                <div style={{
                                                                                        opacity: p('N021', 2), background: P.q, color: P.qInk, borderRadius: 20,
                                                                                        padding: '16px 32px', fontFamily: FT.sans, fontWeight: 800, fontSize: 56, textAlign: 'center',
                                                                                }}>
                                                                                        ? Which buying rate? Where do all 4 begin?
                                                                                </div>
                                                                        </StageSlot>




                                                                        {/* N023-N025a: Full-width centred Interbank Hero Card (4.4 1-line tag + 4.5 1-line 96px quote!) */}
                                                                        <StageSlot p={p('N023', 0)} q={out(S('N026'))} justify="center" gap={22}>
                                                                                <InfoCard title="INTERBANK · ILLUSTRATIVE" tone="ink" size={56} pad="26px 36px" style={{minHeight: 500}}>
                                                                                        <div style={{
                                                                                                fontFamily: FT.mono, fontWeight: 800, fontSize: 96, color: P.boardInk,
                                                                                                whiteSpace: 'nowrap', textAlign: 'center', margin: '10px 0 22px 0',
                                                                                        }}>
                                                                                                <span style={{color: P.usd}}>USD</span>/<span style={{color: P.inr}}>INR</span> 85.40 / 85.42
                                                                                        </div>
                                                                                        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20}}>
                                                                                                <div style={{
                                                                                                        opacity: p('N024', 0), background: '#0E3326', border: `4px solid ${P.ok}`,
                                                                                                        borderRadius: 18, padding: '16px 20px', textAlign: 'center',
                                                                                                }}>
                                                                                                        <div style={{fontFamily: FT.mono, fontWeight: 800, fontSize: 64, color: P.ok}}>85.40</div>
                                                                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, marginTop: 4}}>Bid · buys</div>
                                                                                                </div>
                                                                                                <div style={{
                                                                                                        opacity: p('N024', 2), background: '#3B1117', border: `4px solid ${P.trap}`,
                                                                                                        borderRadius: 18, padding: '16px 20px', textAlign: 'center',
                                                                                                }}>
                                                                                                        <div style={{fontFamily: FT.mono, fontWeight: 800, fontSize: 64, color: P.trap}}>85.42</div>
                                                                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, marginTop: 4}}>Ask · sells</div>
                                                                                                </div>
                                                                                                <div style={{
                                                                                                        opacity: p('N025', 0), background: P.card, border: `4px solid ${P.gold}`,
                                                                                                        borderRadius: 18, padding: '16px 20px', textAlign: 'center',
                                                                                                }}>
                                                                                                        <div style={{fontFamily: FT.mono, fontWeight: 800, fontSize: 64, color: P.gold}}>0.02</div>
                                                                                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, color: P.ink, marginTop: 4}}>Spread (2p)</div>
                                                                                                </div>
                                                                                        </div>
                                                                                </InfoCard>
                                                                        </StageSlot>




                                                                        {/* N026-N034: 2-column full-height stage — left card crossfades cleanly beside complete 5-rung ladder (4.6 fixed!) */}
                                                                        <StageSlot p={p('N026', 0)} justify="center">
                                                                                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'stretch', height: 540}}>
                                                                                        <div style={{position: 'relative', height: '100%'}}>
                                                                                                {showMerchant > 0.01 ? (
                                                                                                        <div style={{position: 'absolute', inset: 0, display: 'flex', opacity: showMerchant}}>
                                                                                                                <InfoCard title="MERCHANT MARKET" size={50} style={{height: '100%'}}>
                                                                                                                        <div>Bank deals with customer</div>
                                                                                                                        <div style={{opacity: p('N026', 1), color: P.gold, marginTop: 14}}>Adds its own margin:</div>
                                                                                                                        <div style={{opacity: p('N026', 2), marginTop: 10}}>
                                                                                                                                <span style={{color: P.trap}}>Sell ↑ above ask</span> · <span style={{color: P.ok}}>Buy ↓ below bid</span>
                                                                                                                        </div>
                                                                                                                        <div style={{opacity: p('N027', 1), color: P.soft, marginTop: 14}}>
                                                                                                                                Bank decides size · FEDAI fixes none
                                                                                                                        </div>
                                                                                                                </InfoCard>
                                                                                                        </div>
                                                                                                ) : null}




                                                                                                {showTiming > 0.01 ? (
                                                                                                        <div style={{position: 'absolute', inset: 0, display: 'flex', opacity: showTiming}}>
                                                                                                                <InfoCard title="TIMING DECIDES THE RUNG" size={48} style={{height: '100%'}}>
                                                                                                                        <div>1. <span style={{color: P.inr}}>₹</span> at counter vs <span style={{color: P.usd}}>$</span> in Nostro</div>
                                                                                                                        <div style={{opacity: p('N029', 0), marginTop: 14}}>
                                                                                                                                <span style={{background: P.time, color: '#fff', padding: '3px 14px', borderRadius: 10}}>SAME TIME</span> TT (telegraphic)
                                                                                                                        </div>
                                                                                                                        <div style={{opacity: p('N030', 0), marginTop: 14}}>
                                                                                                                                <span style={{background: P.trap, color: '#fff', padding: '3px 14px', borderRadius: 10}}>WAITS / DOCS</span> Bill rates
                                                                                                                        </div>
                                                                                                                        <div style={{opacity: p('N031', 0), marginTop: 14, color: P.soft}}>
                                                                                                                                Export: ₹ today, $ weeks later
                                                                                                                        </div>
                                                                                                                </InfoCard>
                                                                                                        </div>
                                                                                                ) : null}




                                                                                                {showWalk > 0.01 ? (
                                                                                                        <div style={{position: 'absolute', inset: 0, display: 'flex', opacity: showWalk}}>
                                                                                                                <InfoCard title="5 RUNGS · 4 ON BOARD" size={48} style={{height: '100%'}}>
                                                                                                                        <div>1. Bill selling (highest)</div>
                                                                                                                        <div style={{opacity: p('N032', 2), marginTop: 10}}>2. TT selling</div>
                                                                                                                        <div style={{opacity: p('N032', 3), color: P.gold, marginTop: 10}}>3. Interbank (hidden middle)</div>
                                                                                                                        <div style={{opacity: p('N032', 4), marginTop: 10}}>4. TT buying</div>
                                                                                                                        <div style={{opacity: p('N034', 0), color: P.ok, marginTop: 10}}>5. Bill buying (furthest out) ✓</div>
                                                                                                                </InfoCard>
                                                                                                        </div>
                                                                                                ) : null}
                                                                                        </div>




                                                                                        <RateLadder
                                                                                                p={1}
                                                                                                rungs={[
                                                                                                        {id: 'bs', name: 'Bill selling', val: 'highest', side: 'sell', p: p('N030', 1), ghost: true, glow: glowOf(sf, ['highest', 'bill'], S('N030'), E('N034')), hideLabel: hide},
                                                                                                        {id: 'ts', name: 'TT selling', val: 'ask + margin', side: 'sell', p: p('N029', 1), ghost: true, glow: glowOf(sf, ['tt', 'selling'], S('N029'), E('N032')), hideLabel: hide},
                                                                                                        {id: 'ib', name: 'Interbank', val: '85.40 / 85.42', side: 'mid', p: 1, glow: glowOf(sf, ['market', 'middle', 'ladder'], S('N026'), E('N032')), hideLabel: hide},
                                                                                                        {id: 'tb', name: 'TT buying', val: 'bid − margin', side: 'buy', p: p('N029', 1), ghost: true, glow: glowOf(sf, ['tt', 'buying'], S('N029'), E('N032')), hideLabel: hide},
                                                                                                        {id: 'bb', name: 'Bill buying', val: 'lowest', side: 'buy', p: p('N030', 1), ghost: true, glow: glowOf(sf, ['bottom', 'bill'], S('N030'), E('N034')), hideLabel: hide},
                                                                                                ]}
                                                                                        />
                                                                                </div>
                                                                        </StageSlot>
                                                                </Camera>
                                                        );
                                                }}
                                        </Scene>




                                        {/* ================ SCENE 6: Ch 2 Blueprint — Build 4 Board Rates (N035-N042b) ================ */}
                                        <Scene a={S('N035')} b={S('N043')}>
                                                {(sf) => {
                                                        const showMargins = Math.min(p('N035', 0), out(S('N041')));
                                                        const showTrap = p('N041', 0);
                                                        return (
                                                                <Camera f={sf} a={S('N035')} b={S('N043')} zoom={1.03}>
                                                                        <StageSlot p={1} justify="center">
                                                                                <div style={{display: 'grid', gridTemplateColumns: '1.16fr 0.84fr', gap: 22, alignItems: 'stretch', height: 540}}>
                                                                                        {/* Left column: fixed-height top crossfade card + fixed-height bottom CalcKeys slot (ZERO layout jump!) */}
                                                                                        <div style={{display: 'flex', flexDirection: 'column', gap: 18, height: '100%'}}>
                                                                                                <div style={{position: 'relative', flex: 1}}>
                                                                                                        {showMargins > 0.01 ? (
                                                                                                                <div style={{position: 'absolute', inset: 0, display: 'flex', opacity: showMargins}}>
                                                                                                                        <InfoCard title="MARGINS & MULTIPLIERS" size={50} style={{height: '100%'}}>
                                                                                                                                <div>TT sell <span style={{color: P.trap}}>+0.1%</span> → <span style={{fontFamily: FT.mono, color: P.boardInk}}>×1.001</span></div>
                                                                                                                                <div style={{marginTop: 10}}>TT buy <span style={{color: P.ok}}>−0.05%</span> → <span style={{fontFamily: FT.mono, color: P.boardInk}}>×0.9995</span></div>
                                                                                                                                <div style={{marginTop: 10, color: P.soft}}>Both bill rates: 0.15% (use multipliers)</div>
                                                                                                                        </InfoCard>
                                                                                                                </div>
                                                                                                        ) : null}




                                                                                                        {showTrap > 0.01 ? (
                                                                                                                <div style={{position: 'absolute', inset: 0, display: 'flex', opacity: showTrap}}>
                                                                                                                        <InfoCard title="EXAM CONVENTION" tone="trap" size={48} pad="18px 24px" style={{height: '100%'}}>
                                                                                                                                <div>Bill selling = TT selling + 0.15% (not ask + margin), unless question says otherwise</div>
                                                                                                                                {p('N042a', 1) > 0.01 ? (
                                                                                                                                        <div style={{opacity: p('N042a', 1), marginTop: 12, color: P.boardInk}}>
                                                                                                                                                85.5481? → margin put on ask ✗
                                                                                                                                        </div>
                                                                                                                                ) : null}
                                                                                                                        </InfoCard>
                                                                                                                </div>
                                                                                                        ) : null}
                                                                                                </div>




                                                                                                {/* Fixed-height absolute crossfade container for CalcKeys */}
                                                                                                <div style={{position: 'relative', height: 124, flexShrink: 0}}>
                                                                                                        {sf < S('N036') + XF ? (
                                                                                                                <div style={{
                                                                                                                        position: 'absolute', inset: 0, opacity: Math.min(p('N035', 1), out(S('N036'))),
                                                                                                                        background: P.board, border: `4px dashed ${P.gold}`, borderRadius: 22,
                                                                                                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                                                                                        fontFamily: FT.sans, fontWeight: 800, fontSize: 50, color: P.gold,
                                                                                                                }}>
                                                                                                                        Basic calculator ready · 4 steps
                                                                                                                </div>
                                                                                                        ) : null}
                                                                                                        {sf >= S('N036') - 8 && sf < S('N038') + XF ? (
                                                                                                                <CalcKeys abs p={Math.min(p('N036', 0), out(S('N038')))} stepP={p('N036', 3)} keys={['85.42', '×', '1.001', '=']} result="85.50542" resP={p('N037', 0)} />
                                                                                                        ) : null}
                                                                                                        {sf >= S('N038') - 8 && sf < S('N039') + XF ? (
                                                                                                                <CalcKeys abs p={Math.min(p('N038', 0), out(S('N039')))} stepP={p('N038', 3)} keys={['85.40', '×', '0.9995', '=']} result="85.3573" resP={p('N038a', 0)} />
                                                                                                        ) : null}
                                                                                                        {sf >= S('N039') - 8 && sf < S('N041') + XF ? (
                                                                                                                <CalcKeys abs p={Math.min(p('N039', 0), out(S('N041')))} stepP={p('N039', 2)} keys={['85.40', '×', sf >= S('N040') ? '0.9985' : '?', '=']} result="85.2719" resP={p('N040', 0)} />
                                                                                                        ) : null}
                                                                                                        {sf >= S('N042') - 8 ? (
                                                                                                                <CalcKeys abs p={p('N042', 0)} stepP={p('N042', 1)} keys={['85.50542', '×', '1.0015', '=']} result="85.6337 ✓" resP={p('N042a', 0)} />
                                                                                                        ) : null}
                                                                                                </div>
                                                                                        </div>




                                                                                        <RateLadder
                                                                                                p={p('N035', 0)}
                                                                                                rungs={[
                                                                                                        {id: 'bs', name: 'Bill selling', val: sf >= S('N042a') ? '85.6337' : 'TT sell +0.15%', side: 'sell', glow: sf >= S('N041') ? 1 : 0},
                                                                                                        {id: 'ts', name: 'TT selling', val: sf >= S('N037') ? '85.5054' : 'ask +0.10%', side: 'sell', glow: sf >= S('N036') && sf < S('N038') ? 1 : 0},
                                                                                                        {id: 'ib', name: 'Interbank', val: '85.40 / 85.42', side: 'mid'},
                                                                                                        {id: 'tb', name: 'TT buying', val: sf >= S('N038a') ? '85.3573' : 'bid −0.05%', side: 'buy', glow: sf >= S('N038') && sf < S('N039') ? 1 : 0},
                                                                                                        {id: 'bb', name: 'Bill buying', val: sf >= S('N040') ? '85.2719' : 'bid −0.15%', side: 'buy', glow: sf >= S('N039') && sf < S('N041') ? 1 : 0},
                                                                                                ]}
                                                                                        />
                                                                                </div>
                                                                        </StageSlot>
                                                                </Camera>
                                                        );
                                                }}
                                        </Scene>




                                        {/* ================ SCENE 7: Ch 2 — Board Match & Quick Checks (N043-N048) ================ */}
                                        <Scene a={S('N043')} b={S('N049')}>
                                                {(sf) => (
                                                        <Camera f={sf} a={S('N043')} b={S('N049')} zoom={1.03}>
                                                                <StageSlot p={1} justify="center">
                                                                        <div style={{display: 'grid', gridTemplateColumns: '0.88fr 1.12fr', gap: 24, alignItems: 'stretch', height: 540}}>
                                                                                <RateLadder
                                                                                        p={p('N043', 0)}
                                                                                        rungs={[
                                                                                                {id: 'bs', name: 'Bill selling', val: '85.6337', side: 'sell'},
                                                                                                {id: 'ts', name: 'TT selling', val: '85.5054', side: 'sell', glow: glowOf(sf, ['tt', 'closer'], S('N044'), E('N048'))},
                                                                                                {id: 'ib', name: 'Interbank', val: '85.40 / 85.42', side: 'mid'},
                                                                                                {id: 'tb', name: 'TT buying', val: '85.3573', side: 'buy', glow: glowOf(sf, ['tt', 'closer'], S('N044'), E('N048'))},
                                                                                                {id: 'bb', name: 'Bill buying', val: '85.2719', side: 'buy'},
                                                                                        ]}
                                                                                />
                                                                                <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 18, height: '100%'}}>
                                                                                        <InfoCard title="MONDAY BOARD MATCH" tone="ok" size={50} style={{flex: 1}}>
                                                                                                All 4 board rates derived from 85.40 / 85.42 ✓
                                                                                        </InfoCard>
                                                                                        <div style={{
                                                                                                flex: 1, opacity: p('N044', 0), background: P.card, border: `4px solid ${P.gold}`,
                                                                                                borderRadius: 20, padding: '18px 26px', display: 'flex', alignItems: 'center',
                                                                                                fontFamily: FT.sans, fontWeight: 700, fontSize: 50,
                                                                                        }}>
                                                                                                <span>1. Closer to market: <span style={{opacity: p('N045', 0), color: P.ok}}>TT rates ✓</span></span>
                                                                                        </div>
                                                                                        <div style={{
                                                                                                flex: 1, opacity: p('N045', 1), background: P.card, border: `4px solid ${P.gold}`,
                                                                                                borderRadius: 20, padding: '18px 26px', display: 'flex', alignItems: 'center',
                                                                                                fontFamily: FT.sans, fontWeight: 700, fontSize: 50,
                                                                                        }}>
                                                                                                <span>2. Who sets margin? <span style={{opacity: p('N046', 0), color: P.ok}}>The bank ✓ (FEDAI sets rule)</span></span>
                                                                                        </div>
                                                                                </div>
                                                                        </div>
                                                                </StageSlot>
                                                        </Camera>
                                                )}
                                        </Scene>




                                        {/* ================ SCENE 8: Ch 3 — Five Counter Deals + Forward Rule (N049-N061) ================ */}
                                        <Scene a={S('N049')} b={S('N062')}>
                                                {(sf) => {
                                                        const deals = [
                                                                {id: 'N051', ans: 'N052', end: 'N053', d: '1. Inward remittance', r: 'TT buying'},
                                                                {id: 'N053', ans: 'N054', end: 'N055', d: '2. Outward remittance (living)', r: 'TT selling'},
                                                                {id: 'N055', ans: 'N056', end: 'N057', d: '3. Export bill bought / disc.', r: 'Bill buying'},
                                                                {id: 'N057', ans: 'N058', end: 'N059', d: '4. Export bill on collection', r: 'TT buying (trap!)'},
                                                                {id: 'N059', ans: 'N060', end: 'N061', d: '5. Import bill retired', r: 'Bill selling'},
                                                        ];
                                                        return (
                                                                <Camera f={sf} a={S('N049')} b={S('N062')} zoom={1.02}>
                                                                        <StageSlot p={p('N049', 0)} q={out(S('N051'))} justify="center">
                                                                                <InfoCard title="RECALL CHECK" size={62} pad="32px 40px" style={{minHeight: 440}}>
                                                                                        <div>Bill selling: ask + margin, or TT selling + margin?</div>
                                                                                        <div style={{opacity: p('N049a', 0), color: P.ok, fontSize: 72, marginTop: 28}}>TT selling + margin ✓</div>
                                                                                </InfoCard>
                                                                        </StageSlot>




                                                                        <StageSlot p={p('N051', 0)} justify="center">
                                                                                <div style={{display: 'grid', gridTemplateColumns: '0.78fr 1.22fr', gap: 22, alignItems: 'stretch', height: 540}}>
                                                                                        <RateLadder
                                                                                                p={1}
                                                                                                rungs={[
                                                                                                        {id: 'bs', name: 'Bill selling', val: '85.6337', side: 'sell', glow: glowOf(sf, ['bill', 'selling'], S('N060'), E('N060'))},
                                                                                                        {id: 'ts', name: 'TT selling', val: '85.5054', side: 'sell', glow: glowOf(sf, ['tt', 'selling'], S('N054'), E('N054'))},
                                                                                                        {id: 'ib', name: 'Interbank', val: '85.40 / 85.42', side: 'mid'},
                                                                                                        {id: 'tb', name: 'TT buying', val: '85.3573', side: 'buy', glow: glowOf(sf, ['tt', 'buying'], S('N052'), E('N058'))},
                                                                                                        {id: 'bb', name: 'Bill buying', val: '85.2719', side: 'buy', glow: glowOf(sf, ['bill', 'buying'], S('N056'), E('N056'))},
                                                                                                ]}
                                                                                        />
                                                                                        <div style={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12, height: '100%'}}>
                                                                                                {deals.map((x) => {
                                                                                                        const isActive = sf >= S(x.id) && sf < S(x.end);
                                                                                                        return (
                                                                                                                <div key={x.id} style={{
                                                                                                                        flex: 1, opacity: p(x.id, 0), background: isActive ? '#1E3563' : P.card,
                                                                                                                        border: `${isActive ? 6 : 4}px solid ${x.id === 'N057' && sf >= S('N058') ? P.trap : P.gold}`,
                                                                                                                        borderRadius: 18, padding: '10px 24px',
                                                                                                                        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12,
                                                                                                                }}>
                                                                                                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 48, lineHeight: 1.1, color: P.ink}}>{x.d}</span>
                                                                                                                        <span style={{opacity: p(x.ans, 0), fontFamily: FT.sans, fontWeight: 800, fontSize: 48, lineHeight: 1.1, color: x.id === 'N057' ? P.gold : P.ok, whiteSpace: 'nowrap'}}>
                                                                                                                                {x.r}
                                                                                                                        </span>
                                                                                                                </div>
                                                                                                        );
                                                                                                })}
                                                                                        </div>
                                                                                </div>
                                                                        </StageSlot>
                                                                </Camera>
                                                        );
                                                }}
                                        </Scene>




                                        {/* ================ SCENE 9: Ch 3 — Unpaid Export, Cancel, LC Import (N062-N070) ================ */}
                                        <Scene a={S('N062')} b={S('N071')}>
                                                {(sf) => (
                                                        <Camera f={sf} a={S('N062')} b={S('N071')} zoom={1.03}>
                                                                {/* N062-N066: Structured full-height cards (4.2 no empty red box!) */}
                                                                <StageSlot p={p('N062', 0)} q={out(S('N067'))} justify="center">
                                                                        <div style={{display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 24, alignItems: 'stretch', height: 500}}>
                                                                                <InfoCard title="UNPAID EXPORT BILL" tone="trap" size={50} style={{height: '100%'}}>
                                                                                        <div>1. Bank paid ₹ today · foreign buyer defaults</div>
                                                                                        <div style={{opacity: p('N063', 0), color: P.soft, marginTop: 14}}>2. Not bill buying · not bill selling</div>
                                                                                        <div style={{opacity: p('N063', 3), color: P.gold, marginTop: 14}}>
                                                                                                3. Exporter owes $ → bank sells $ → <span style={{color: P.ok}}>TT selling ✓</span>
                                                                                        </div>
                                                                                        <div style={{opacity: p('N065', 1), color: P.soft, marginTop: 14}}>
                                                                                                Crystallisation day: bank&apos;s own policy (given in case)
                                                                                        </div>
                                                                                </InfoCard>
                                                                                <div style={{position: 'relative', height: '100%'}}>
                                                                                        {sf < S('N066') + XF ? (
                                                                                                <div style={{position: 'absolute', inset: 0, display: 'flex', opacity: Math.min(p('N062', 2), out(S('N066')))}}>
                                                                                                        <InfoCard title="WHY IT FLIPS" size={52} style={{height: '100%'}}>
                                                                                                                <div>Original deal: bank bought $</div>
                                                                                                                <div style={{opacity: p('N064', 1), color: P.trap, marginTop: 16}}>Dollars never arrived</div>
                                                                                                                <div style={{opacity: p('N064', 3), color: P.ok, marginTop: 16}}>Undo purchase → TT selling</div>
                                                                                                        </InfoCard>
                                                                                                </div>
                                                                                        ) : null}
                                                                                        <Reveal p={p('N066', 0)} style={{position: 'absolute', inset: 0}}>
                                                                                                <InfoCard title="LATE PROCEEDS" tone="ok" size={52} style={{height: '100%'}}>
                                                                                                        <div>Dollars arrive later in Nostro</div>
                                                                                                        <div style={{color: P.gold, marginTop: 18}}>→ TT buying (or booked contract)</div>
                                                                                                </InfoCard>
                                                                                        </Reveal>
                                                                                </div>
                                                                        </div>
                                                                </StageSlot>




                                                                {/* N067-N068: One-line titles (4.4 fixed!) + full-height cards */}
                                                                <StageSlot p={p('N067', 0)} q={out(S('N069'))} justify="center">
                                                                        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, alignItems: 'stretch', height: 480}}>
                                                                                <InfoCard title="EXPORTER CANCELS" size={52} glow={sf >= S('N067') && sf < S('N067a') ? 0.8 : 0} style={{height: '100%'}}>
                                                                                        <div style={{color: P.soft}}>On or after due date:</div>
                                                                                        <div style={{opacity: p('N067', 2), marginTop: 14}}>Purchase contract (bank buys)</div>
                                                                                        <div style={{opacity: p('N067', 4), color: P.trap, marginTop: 16}}>Undo → bank sells → TT selling ✓</div>
                                                                                </InfoCard>
                                                                                <Reveal p={p('N067a', 0)} style={{height: '100%'}}>
                                                                                        <InfoCard title="IMPORTER CANCELS" size={52} glow={sf >= S('N067a') && sf < S('N068') ? 0.8 : 0} style={{height: '100%'}}>
                                                                                                <div style={{color: P.soft}}>On or after due date:</div>
                                                                                                <div style={{opacity: p('N067a', 1), marginTop: 14}}>Sale contract (bank sells)</div>
                                                                                                <div style={{opacity: p('N067a', 2), color: P.ok, marginTop: 14}}>Undo → bank buys → TT buying ✓</div>
                                                                                                <div style={{opacity: p('N067a', 3), color: P.gold, marginTop: 14}}>Before due date → forward rate</div>
                                                                                        </InfoCard>
                                                                                </Reveal>
                                                                        </div>
                                                                </StageSlot>




                                                                {/* N069-N070: Full-height side-by-side LC trap comparison with per-sentence reveals */}
                                                                <StageSlot p={p('N069', 0)} justify="center">
                                                                        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, alignItems: 'stretch', height: 480}}>
                                                                                <InfoCard title="EXPORT BILL (UNPAID)" tone="trap" size={52} glow={sf >= S('N070') && sf < sk('N070', 3) ? 0.8 : 0} style={{height: '100%'}}>
                                                                                        <div>Bank bought $, buyer defaults</div>
                                                                                        <div style={{opacity: p('N070', 2), color: P.gold, marginTop: 18}}>Purchase undone → flips to TT selling</div>
                                                                                </InfoCard>
                                                                                <Reveal p={p('N069', 1)} style={{height: '100%'}}>
                                                                                        <InfoCard title="IMPORT BILL (LC) · NO FLIP" tone="ok" size={52} glow={sf >= sk('N070', 3) ? 0.8 : 0} style={{height: '100%'}}>
                                                                                                <div>Bank paid supplier under LC · importer late</div>
                                                                                                <div style={{opacity: p('N070', 3), color: P.gold, marginTop: 16}}>Sale stands — nothing is undone</div>
                                                                                                <div style={{opacity: p('N070', 5), color: P.ok, marginTop: 16}}>→ Bill selling (or contract) ✓</div>
                                                                                        </InfoCard>
                                                                                </Reveal>
                                                                        </div>
                                                                </StageSlot>
                                                        </Camera>
                                                )}
                                        </Scene>




                                        {/* ================ SCENE 10: Ch 3 — Three Counter Cases & Wrap (N071-N074) ================ */}
                                        <Scene a={S('N071')} b={S('N075')}>
                                                {(sf) => {
                                                        const a1 = sf >= S('N071') && sf < S('N072');
                                                        const a2 = sf >= S('N072') && sf < S('N073');
                                                        const a3 = sf >= S('N073') && sf < S('N074');
                                                        return (
                                                                <Camera f={sf} a={S('N071')} b={S('N075')} zoom={1.03}>
                                                                        <StageSlot p={p('N071', 0)} justify="center" gap={22}>
                                                                                <div style={{
                                                                                        height: 158, boxSizing: 'border-box', background: P.card,
                                                                                        border: `${a1 ? 6 : 4}px solid ${a1 ? P.gold : 'rgba(212,175,55,0.55)'}`,
                                                                                        borderRadius: 22, padding: '20px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                                                                }}>
                                                                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 54}}>1. Importer&apos;s advance payment abroad</span>
                                                                                        <span style={{opacity: p('N072', 0), color: P.trap, fontFamily: FT.sans, fontWeight: 800, fontSize: 54}}>TT selling ✓</span>
                                                                                </div>
                                                                                <div style={{
                                                                                        height: 158, boxSizing: 'border-box', opacity: p('N072', 1), background: P.card,
                                                                                        border: `${a2 ? 6 : 4}px solid ${a2 ? P.gold : 'rgba(212,175,55,0.55)'}`,
                                                                                        borderRadius: 22, padding: '20px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                                                                }}>
                                                                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 54}}>2. Crystallised export bill · $ arrive late</span>
                                                                                        <span style={{opacity: p('N073', 0), color: P.ok, fontFamily: FT.sans, fontWeight: 800, fontSize: 54}}>TT buying ✓</span>
                                                                                </div>
                                                                                <div style={{
                                                                                        height: 158, boxSizing: 'border-box', opacity: p('N073', 1), background: P.card,
                                                                                        border: `${a3 ? 6 : 4}px solid ${a3 ? P.gold : 'rgba(212,175,55,0.55)'}`,
                                                                                        borderRadius: 22, padding: '20px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                                                                }}>
                                                                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 54}}>3. Forward contract 85.30 · bill bought</span>
                                                                                        <span style={{opacity: p('N073a', 0), color: P.gold, fontFamily: FT.sans, fontWeight: 800, fontSize: 54}}>85.30 contract ✓</span>
                                                                                </div>
                                                                        </StageSlot>
                                                                </Camera>
                                                        );
                                                }}
                                        </Scene>




                                        {/* ================ SCENE 11: Close Blueprint — Sums & Today's Case (N075-N076l) ================ */}
                                        <Scene a={S('N075')} b={S('N076m')}>
                                                {(sf) => {
                                                        const showRoadmap = out(S('N076d'));
                                                        const showCaseData = p('N076d', 0);
                                                        return (
                                                                <Camera f={sf} a={S('N075')} b={S('N076m')} zoom={1.02}>
                                                                        {/* N075-N076b: Full-height cards with deal prompt immediately visible (4.2 no empty cards!) */}
                                                                        <StageSlot p={p('N075', 0)} q={out(S('N076c'))} justify="center">
                                                                                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26, alignItems: 'stretch', height: 480}}>
                                                                                        <InfoCard title="FATHER · $18,000 OUT" size={52} glow={sf >= S('N075') && sf < S('N076') ? 0.7 : 0} style={{height: '100%'}}>
                                                                                                <div style={{color: P.soft}}>College fees abroad · <span style={{color: P.usd, fontFamily: FT.mono}}>$18,000</span></div>
                                                                                                <div style={{opacity: p('N075a', 0), marginTop: 18}}>TT selling = <span style={{fontFamily: FT.mono, color: P.boardInk}}>85.5054</span></div>
                                                                                                <div style={{opacity: p('N075b', 0), color: P.inr, fontFamily: FT.mono, fontWeight: 800, fontSize: 58, marginTop: 22}}>
                                                                                                        ₹15,39,097.20 ✓
                                                                                                </div>
                                                                                        </InfoCard>
                                                                                        <Reveal p={p('N076', 0)} style={{height: '100%'}}>
                                                                                                <InfoCard title="EXPORTER · $40,000 BILL" size={52} glow={sf >= S('N076') ? 0.7 : 0} style={{height: '100%'}}>
                                                                                                        <div style={{color: P.soft}}>Export bill bought today · <span style={{color: P.usd, fontFamily: FT.mono}}>$40,000</span></div>
                                                                                                        <div style={{opacity: p('N076a', 0), marginTop: 18}}>Bill buying = <span style={{fontFamily: FT.mono, color: P.boardInk}}>85.2719</span></div>
                                                                                                        <div style={{opacity: p('N076b', 0), color: P.inr, fontFamily: FT.mono, fontWeight: 800, fontSize: 58, marginTop: 22}}>
                                                                                                                ₹34,10,876.00 ✓
                                                                                                        </div>
                                                                                                </InfoCard>
                                                                                        </Reveal>
                                                                                </div>
                                                                        </StageSlot>




                                                                        {/* N076c-N076l: Fixed-height top card + fixed-height absolute bottom crossfade slot (ZERO hard cuts at 20:49.9 & 21:12.2!) */}
                                                                        <StageSlot p={p('N076c', 0)} justify="center" gap={20}>
                                                                                <div style={{position: 'relative', height: 350}}>
                                                                                        {showRoadmap > 0.01 ? (
                                                                                                <div style={{position: 'absolute', inset: 0, display: 'flex', opacity: showRoadmap}}>
                                                                                                        <InfoCard title="TODAY'S EXAM STYLE" size={54} style={{height: '100%'}}>
                                                                                                                <div>Build every middle rate yourself:</div>
                                                                                                                <div style={{color: P.gold, marginTop: 18}}>
                                                                                                                        1. Pick rung → 2. TT sell → 3. Bill sell → 4. ₹ total
                                                                                                                </div>
                                                                                                        </InfoCard>
                                                                                                </div>
                                                                                        ) : null}
                                                                                        {showCaseData > 0.01 ? (
                                                                                                <div style={{position: 'absolute', inset: 0, display: 'flex', opacity: showCaseData}}>
                                                                                                        <InfoCard title="BUILD EVERY MIDDLE RATE" size={50} style={{height: '100%'}}>
                                                                                                                <div>
                                                                                                                        <span>Import bill <span style={{color: P.usd, fontFamily: FT.mono}}>$25,000</span></span>
                                                                                                                        <span style={{opacity: p('N076d', 1), color: P.soft}}> · No forward</span>
                                                                                                                </div>
                                                                                                                <div style={{opacity: p('N076d', 2), marginTop: 14}}>
                                                                                                                        Interbank screen: <span style={{color: P.boardInk, fontFamily: FT.mono}}>84.60 / 84.64</span>
                                                                                                                </div>
                                                                                                                <div style={{marginTop: 14}}>
                                                                                                                        <span style={{opacity: p('N076d', 3)}}>TT sell <span style={{color: P.trap}}>+0.15%</span></span>
                                                                                                                        <span style={{opacity: p('N076d', 4)}}> · Bill sell <span style={{color: P.trap}}>+0.20%</span></span>
                                                                                                                        <span style={{
                                                                                                                                opacity: p('N076d', 5),
                                                                                                                                textDecoration: sf >= S('N076f') ? 'line-through' : undefined,
                                                                                                                                color: sf >= S('N076f') ? P.trap : P.ink,
                                                                                                                        }}> · TT buy −0.05%</span>
                                                                                                                </div>
                                                                                                        </InfoCard>
                                                                                                </div>
                                                                                        ) : null}
                                                                                </div>




                                                                                {/* Fixed-height absolute crossfade container: smooth 12-frame dissolve with ZERO vertical jump */}
                                                                                <div style={{position: 'relative', height: 132, flexShrink: 0}}>
                                                                                        {sf < S('N076f') + XF ? (
                                                                                                <div style={{
                                                                                                        position: 'absolute', inset: 0, opacity: Math.min(p('N076e', 0), out(S('N076f'))),
                                                                                                        background: P.board, border: `4px solid ${P.gold}`, borderRadius: 20,
                                                                                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                                                                        fontFamily: FT.sans, fontWeight: 800, fontSize: 52, color: P.gold,
                                                                                                }}>
                                                                                                        Step 1: Which side of the counter, and which rung?
                                                                                                </div>
                                                                                        ) : null}
                                                                                        {sf >= S('N076f') - 8 && sf < S('N076g') + XF ? (
                                                                                                <div style={{
                                                                                                        position: 'absolute', inset: 0,
                                                                                                        opacity: Math.min(p('N076f', 0), out(S('N076g'))),
                                                                                                        background: P.ok, color: P.qInk, borderRadius: 20, padding: '14px 28px',
                                                                                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                                                                        fontFamily: FT.sans, fontWeight: 800, fontSize: 50,
                                                                                                }}>
                                                                                                        Step 1: Bank sells → bill selling · Ignore TT buy −0.05%
                                                                                                </div>
                                                                                        ) : null}
                                                                                        {sf >= S('N076g') - 8 && sf < S('N076i') + XF ? (
                                                                                                <CalcKeys abs p={Math.min(p('N076g', 0), out(S('N076i')))} stepP={p('N076g', 2)} keys={['84.64', '×', '1.0015', '=']} result="84.76696 (keep)" resP={p('N076h', 0)} />
                                                                                        ) : null}
                                                                                        {sf >= S('N076i') - 8 && sf < S('N076k') + XF ? (
                                                                                                <CalcKeys abs p={Math.min(p('N076i', 0), out(S('N076k')))} stepP={p('N076i', 2)} keys={['84.76696', '×', '1.002', '=']} result="84.9365 ✓" resP={p('N076j', 0)} />
                                                                                        ) : null}
                                                                                        {sf >= S('N076k') - 8 ? (
                                                                                                <CalcKeys abs p={p('N076k', 0)} stepP={p('N076k', 2)} keys={['25000', '×', '84.9365', '=']} result="₹21,23,412.50 ✓" resP={p('N076l', 0)} />
                                                                                        ) : null}
                                                                                </div>
                                                                        </StageSlot>
                                                                </Camera>
                                                        );
                                                }}
                                        </Scene>




                                        {/* ================ SCENE 12: Close — Past-Exam Round, 6 Questions (N076m-N076y) ================ */}
                                        <Scene a={S('N076m')} b={S('N077')}>
                                                {(sf) => (
                                                        <Camera f={sf} a={S('N076m')} b={S('N077')} zoom={1.02}>
                                                                <StageSlot p={p('N076m', 0)} q={out(S('N076n'))} justify="center">
                                                                        <InfoCard title="PAST-EXAM ROUND · 6 QUESTIONS" size={68} pad="36px 44px" style={{minHeight: 460}}>
                                                                                <div>Answer in the pause before I do</div>
                                                                                <div style={{color: P.gold, fontSize: 52, marginTop: 22}}>Concept · Traps · Typed numerical · Multiplier</div>
                                                                        </InfoCard>
                                                                </StageSlot>




                                                                <StageSlot p={p('N076n', 0)} q={out(S('N076p'))} justify="center">
                                                                        <InfoCard title="Q1 · WHICH IS NOT CORRECT?" size={48} pad="22px 30px" style={{minHeight: 510}}>
                                                                                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16}}>
                                                                                        <div style={{
                                                                                                opacity: 0.45 + 0.55 * p('N076n', 2), background: P.board,
                                                                                                border: `4px solid ${sf >= sk('N076n', 2) && sf < sk('N076n', 3) ? P.gold : 'rgba(212,175,55,0.4)'}`,
                                                                                                borderRadius: 16, padding: '14px 20px',
                                                                                        }}>
                                                                                                A: collection → TT buying
                                                                                        </div>
                                                                                        <div style={{
                                                                                                opacity: 0.45 + 0.55 * p('N076n', 3), background: P.board,
                                                                                                border: `4px solid ${sf >= sk('N076n', 3) && sf < sk('N076n', 4) ? P.gold : 'rgba(212,175,55,0.4)'}`,
                                                                                                borderRadius: 16, padding: '14px 20px',
                                                                                        }}>
                                                                                                B: LC unpaid → no flip
                                                                                        </div>
                                                                                        <div style={{
                                                                                                opacity: 0.45 + 0.55 * p('N076n', 4), background: sf >= S('N076o') ? '#0E3326' : P.board,
                                                                                                border: `4px solid ${sf >= S('N076o') ? P.ok : sf >= sk('N076n', 4) && sf < sk('N076n', 5) ? P.gold : 'rgba(212,175,55,0.4)'}`,
                                                                                                borderRadius: 16, padding: '14px 20px',
                                                                                        }}>
                                                                                                C: FEDAI fixes bank margin
                                                                                        </div>
                                                                                        <div style={{
                                                                                                opacity: 0.45 + 0.55 * p('N076n', 5), background: P.board,
                                                                                                border: `4px solid ${sf >= sk('N076n', 5) && sf < S('N076o') ? P.gold : 'rgba(212,175,55,0.4)'}`,
                                                                                                borderRadius: 16, padding: '14px 20px',
                                                                                        }}>
                                                                                                D: forward beats board
                                                                                        </div>
                                                                                </div>
                                                                                <div style={{opacity: p('N076o', 0), color: P.ok, fontSize: 54, marginTop: 22}}>
                                                                                        Answer: C ✗ (each bank sets its own margin)
                                                                                </div>
                                                                        </InfoCard>
                                                                </StageSlot>




                                                                <StageSlot p={p('N076p', 0)} q={out(S('N076r'))} justify="center">
                                                                        <InfoCard title="Q2 · STATEMENT CHECK" size={48} pad="22px 30px" style={{minHeight: 510}}>
                                                                                <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
                                                                                        <div style={{
                                                                                                opacity: 0.45 + 0.55 * p('N076p', 1), background: P.board,
                                                                                                border: `4px solid ${sf >= S('N076q') ? P.ok : sf >= sk('N076p', 1) && sf < sk('N076p', 2) ? P.gold : 'rgba(212,175,55,0.4)'}`,
                                                                                                borderRadius: 14, padding: '10px 20px',
                                                                                        }}>
                                                                                                1: TT rates sit closer to market than bill rates
                                                                                        </div>
                                                                                        <div style={{
                                                                                                opacity: 0.45 + 0.55 * p('N076p', 2), background: P.board,
                                                                                                border: `4px solid ${sf >= S('N076q') ? P.ok : sf >= sk('N076p', 2) && sf < sk('N076p', 3) ? P.gold : 'rgba(212,175,55,0.4)'}`,
                                                                                                borderRadius: 14, padding: '10px 20px',
                                                                                        }}>
                                                                                                2: Bill buying is the lowest rate on the board
                                                                                        </div>
                                                                                        <div style={{
                                                                                                opacity: 0.45 + 0.55 * p('N076p', 3), background: P.board,
                                                                                                border: `4px solid ${sf >= S('N076q') ? P.trap : sf >= sk('N076p', 3) && sf < S('N076q') ? P.gold : 'rgba(212,175,55,0.4)'}`,
                                                                                                borderRadius: 14, padding: '10px 20px',
                                                                                        }}>
                                                                                                3: Bill selling = ask + bill margin
                                                                                        </div>
                                                                                </div>
                                                                                <div style={{opacity: p('N076q', 0), color: P.ok, fontSize: 52, marginTop: 18}}>
                                                                                        Answer: 1 ✓ and 2 ✓ (3 ✗ built on TT selling)
                                                                                </div>
                                                                        </InfoCard>
                                                                </StageSlot>




                                                                <StageSlot p={p('N076r', 0)} q={out(S('N076t'))} justify="center">
                                                                        <InfoCard title="Q3 · FORWARD CANCELLED" size={60} pad="32px 40px" style={{minHeight: 460}}>
                                                                                <div>Exporter forward cancelled on due date → ?</div>
                                                                                <div style={{opacity: p('N076s', 0), color: P.ok, fontSize: 66, marginTop: 28}}>
                                                                                        Answer: TT selling (undo a purchase) ✓
                                                                                </div>
                                                                        </InfoCard>
                                                                </StageSlot>




                                                                <StageSlot p={p('N076t', 0)} q={out(S('N076v'))} justify="center">
                                                                        <InfoCard title="Q4 · TYPED ANSWER (NO OPTIONS)" size={56} pad="30px 38px" style={{minHeight: 460}}>
                                                                                <div>84.60 / 84.64 · TT buy −0.05% · <span style={{color: P.usd, fontFamily: FT.mono}}>$10,000</span> in → ₹?</div>
                                                                                <div style={{opacity: p('N076u', 0), color: P.inr, fontFamily: FT.mono, fontWeight: 800, fontSize: 60, marginTop: 28}}>
                                                                                        84.60 × 0.9995 = 84.5577 × 10000 = ₹8,45,577 ✓
                                                                                </div>
                                                                        </InfoCard>
                                                                </StageSlot>




                                                                <StageSlot p={p('N076v', 0)} q={out(S('N076x'))} justify="center">
                                                                        <InfoCard title="Q5 · EXPORT BILL NEGOTIATED" size={60} pad="32px 40px" style={{minHeight: 460}}>
                                                                                <div>Bill negotiated today, $ in Nostro weeks later → ?</div>
                                                                                <div style={{opacity: p('N076w', 0), color: P.ok, fontSize: 68, marginTop: 28}}>
                                                                                        Answer: Bill buying ✓
                                                                                </div>
                                                                        </InfoCard>
                                                                </StageSlot>




                                                                <StageSlot p={p('N076x', 0)} justify="center">
                                                                        <InfoCard title="Q6 · MULTIPLIER" size={60} pad="32px 40px" style={{minHeight: 460}}>
                                                                                <div>Bill selling margin 0.20% → multiply TT selling by ?</div>
                                                                                <div style={{opacity: p('N076y', 0), color: P.ok, fontFamily: FT.mono, fontWeight: 800, fontSize: 72, marginTop: 28}}>
                                                                                        Answer: × 1.002 ✓
                                                                                </div>
                                                                        </InfoCard>
                                                                </StageSlot>
                                                        </Camera>
                                                )}
                                        </Scene>




                                        {/* ================ SCENE 13: Close — Map, Homework & End-Screen-Safe Close (N077-N083) ================ */}
                                        <Scene a={S('N077')} b={TOTAL}>
                                                {(sf) => {
                                                        const filled = sf >= S('N080') ? 5 : sf >= S('N079') ? 2 : sf >= S('N078') ? 1 : 0;
                                                        const lit = sf >= S('N080') ? 3 : sf >= S('N079') ? 2 : sf >= S('N078') ? 1 : 0;
                                                        const fly = p('N082', 0);
                                                        return (
                                                                <Camera f={sf} a={S('N077')} b={TOTAL} zoom={1.02}>
                                                                        <StageSlot p={p('N077', 0)} q={out(S('N080a'))} justify="center">
                                                                                <MapBoard filled={filled} lit={lit} p={1} />
                                                                        </StageSlot>




                                                                        <StageSlot p={p('N080a', 0)} q={out(S('N081'))} justify="center">
                                                                                <InfoCard title="TODAY'S CHECKLIST" tone="ok" size={58} pad="30px 40px" style={{minHeight: 480}}>
                                                                                        <div>✓ 1. Pick the bank&apos;s side (IN = buy · OUT = sell)</div>
                                                                                        <div style={{marginTop: 20}}>✓ 2. Build the 4 board rates (bill sell on TT sell)</div>
                                                                                        <div style={{marginTop: 20}}>✓ 3. Map any deal — even when it flips or fails</div>
                                                                                </InfoCard>
                                                                        </StageSlot>




                                                                        <StageSlot p={p('N081', 0)} q={out(S('N082'))} justify="center">
                                                                                <InfoCard title="HOMEWORK · 2 MINUTES TONIGHT" size={64} pad="34px 44px" style={{minHeight: 460}}>
                                                                                        <div>Draw the 5-rung ladder from memory, top to bottom</div>
                                                                                        <div style={{color: P.gold, fontSize: 52, marginTop: 22}}>Bill sell · TT sell · Interbank · TT buy · Bill buy</div>
                                                                                </InfoCard>
                                                                        </StageSlot>




                                                                        {/* Last 20 s (N082-N083): Compact upper-centre card (y 180-520, x 480-1440); lower right clear for YouTube end-screen tiles */}
                                                                        <StageSlot p={p('N082', 0)} q={out(S('N083'))} justify="flex-start" align="center" pad="10px 0 0 0">
                                                                                <div style={{width: 960}}>
                                                                                        <InfoCard title="NEXT CLASS" size={48} pad="16px 26px">
                                                                                                <div>Father&apos;s <span style={{color: P.usd}}>$18,000</span> crosses the sea → Nostro account</div>
                                                                                                <div style={{marginTop: 14, height: 74, position: 'relative', background: P.board, borderRadius: 16, overflow: 'hidden', border: `3px solid ${P.usd}`}}>
                                                                                                        <div style={{position: 'absolute', left: `${Math.round(6 + 64 * fly)}%`, top: 8, background: P.ok, color: P.qInk, borderRadius: 10, padding: '4px 18px', fontFamily: FT.mono, fontWeight: 800, fontSize: 48, lineHeight: 1.05}}>
                                                                                                                $18,000 →
                                                                                                        </div>
                                                                                                </div>
                                                                                        </InfoCard>
                                                                                </div>
                                                                        </StageSlot>




                                                                        <StageSlot p={p('N083', 0)} justify="flex-start" align="center" pad="10px 0 0 0">
                                                                                <div style={{width: 960}}>
                                                                                        <InfoCard title="WELL DONE TODAY" size={52} pad="18px 28px">
                                                                                                Keep that counter in your head · see you soon
                                                                                        </InfoCard>
                                                                                </div>
                                                                        </StageSlot>
                                                                </Camera>
                                                        );
                                                }}
                                        </Scene>
                                </div>
                        ) : null}




                        {/* ================ ZONE 4: DOCK (y: 794-930) ================ */}
                        {!layer || layer === 'dock' ? (
                                <DockBand f={f} p={p} out={out} />
                        ) : null}




                        {/* ================ ZONE 5: CAPTIONS (y: 930-1080) ================ */}
                        {!layer || layer === 'caption' ? (
                                <Captions f={f} blueRanges={blueRanges} />
                        ) : null}




                        {!layer && voice ? <Audio src={staticFile(voice)} /> : null}
                </Root>
        );
};
