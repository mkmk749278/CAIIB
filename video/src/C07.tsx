// C07 · "Fencing the trading desk: treasury risk, capital, and investment rules" (script c4.1, 2026-12-07).
// Built on the shared classroom-notebook kit: cream squared paper, ink drawings built in sync with the voice,
// handwritten notes in the top band, crossfading scenes, and a growing lesson mind map.
import React from 'react';
import {AbsoluteFill, Audio, getInputProps, staticFile, useCurrentFrame} from 'remotion';
import tl from './c07_lines.json';
import {tw} from './theme';
import {PauseCard} from './parts';
import {Page, P, FT} from './kit/look';
import {GrowMap, Branch} from './kit/mindmap';
import {makeFlow, XF, Timeline} from './kit/flow';
import {Pop, Tag2, Hand, Tick, InfoCard} from './kit/forex';


const CAP: [RegExp, string][] = [
        [/forty basis points/gi, '40 bps'],
        [/fifty basis points/gi, '50 bps'],
        [/ten basis points/gi, '10 bps'],
        [/twenty-five per cent/gi, '25%'],
        [/five per cent/gi, '5%'],
        [/one hundred per cent/gi, '100%'],
        [/ninety-nine per cent/gi, '99%'],
        [/ninety-five to ninety-nine per cent/gi, '95%–99%'],
        [/one point two crore/gi, '₹1.20 crore'],
        [/three point seven nine crore/gi, '₹3.79 crore'],
        [/one hundred crore/gi, '₹100 crore'],
        [/twelve thousand crore/gi, '₹12,000 crore'],
        [/six hundred crore/gi, '₹600 crore'],
        [/one crore fifty lakh/gi, '₹1.50 crore'],
        [/eight crore fifty lakh/gi, '₹8.5 crore'],
        [/two crore/gi, '₹2 crore'],
        [/one crore/gi, '₹1 crore'],
        [/ten lakh/gi, '₹10 lakh'],
        [/five lakh/gi, '₹5 lakh'],
        [/four lakh fifty thousand/gi, '₹4,50,000'],
        [/four lakh/gi, '₹4 lakh'],
        [/three lakh/gi, '₹3 lakh'],
        [/forty-five thousand/gi, '₹45,000'],
        [/three crore/gi, '₹3 crore'],
        [/twenty crore/gi, '₹20 crore'],
        [/sixty crore/gi, '₹60 crore'],
        [/ten crore/gi, '₹10 crore'],
        [/thirty-one December twenty twenty-six/gi, '31 Dec 2026'],
        [/eighteen May twenty twenty-six/gi, '18 May 2026'],
        [/one April twenty twenty-seven/gi, '1 Apr 2027'],
        [/April twenty twenty-seven/gi, 'Apr 2027'],
        [/twenty-six June nineteen seventy-four/gi, '26 Jun 1974'],
        [/April twenty twenty-four/gi, 'Apr 2024'],
        [/twenty twenty-six/gi, '2026'],
        [/twenty twenty-five/gi, '2025'],
        [/V-a-R/g, 'VaR'],
        [/B-P-V/g, 'BPV'],
        [/M-D/g, 'MD'],
        [/N-O-O-P-L/g, 'NOOPL'],
        [/A-L-C-O/g, 'ALCO'],
        [/C-L-S/g, 'CLS'],
        [/H-T-M/g, 'HTM'],
        [/A-F-S/g, 'AFS'],
        [/F-V-T-P-L/g, 'FVTPL'],
        [/H-F-T/g, 'HFT'],
        [/S-P-P-I/g, 'SPPI'],
        [/I-F-R/g, 'IFR'],
        [/R-B-I/g, 'RBI'],
];


const FL = makeFlow(tl as unknown as Timeline, CAP);
const {TOTAL, by, S, E, H, at, W0, sk, ap, glowOf, B, W, Notes, ChapterStrip, Captions, Scene} = FL;


// Lesson mind map (C07_map_nodes.md), 6 branches in order of appearance, max 3 leaves <= 4 words each
const MAP: {centre: [string, string]; branches: Branch[]} = {
        centre: ['Risk control', 'fencing the desk'],
        branches: [
                {title: 'Reasons', leaves: ['leverage & big deals', 'fast, final losses', 'no natural cap']},
                {title: 'Control types', leaves: ['Front · Mid · Back', 'exposure ceilings', 'position & stop-loss']},
                {title: 'Limits', leaves: ['NOOPL ≤ 25 %', 'AGL ≤ 6 ×', 'broker ≤ 5 %']},
                {title: 'Market vs credit', leaves: ['pre-settle = replace', 'settle = principal', 'VaR + stress tests']},
                {title: 'Capital', leaves: ['Duration: 15 / 3', 'vertical 5% · basis', 'HFT only (2024)']},
                {title: 'Classification', leaves: ['HTM · AFS · FVTPL', '5% sales · no 25%', 'IFR gone May 2026']},
        ],
};


// ---- Teacher's notes: top band y = 92, max 40 chars, never on PauseCard lines ----
const c = {center: true};
const T = 92;


B('N001a', 0, 'two words for all class', 960, T, c);
B('N001b', 0, 'rupees per 1 bp move', 960, T, c);
B('N001c', 1, 'yield up → price down', 960, T, c);
B('N003', 0, 'MD 4.5 → yield +1 % ≈ price −4.5 %', 960, T, {...c, size: 50});
B('N004', 0, 'BPV ₹45,000 · loss ₹4,50,000 ✓', 960, T, {...c, color: P.ok, size: 52});
B('N004a', 0, '1 cr × 0.0001 = ₹1,000 base', 960, T, c);
B('N006', 0, 'normal markets · not worst loss ✗', 960, T, {...c, size: 50});
B('N007', 0, 'South Bank, Chennai · illustrative', 960, T, c);
B('N007a', 1, '₹2 crore down by noon', 960, T, {...c, color: P.risk});
B('N009', 0, 'high-weight exam topics', 960, T, c);


B('N011', 0, 'why treasury risk is special', 960, T, c);
B('N012', 1, 'trading loss has no ceiling', 960, T, {...c, color: P.risk});
B('N012a', 1, 'prices move every minute', 960, T, c);
B('N013', 0, 'three lines of defence', 960, T, c);
B('N015', 0, 'Back Office confirms independently', 960, T, {...c, color: P.ok, size: 52});
B('N015a', 0, 'Mid → ALCO, never treasury head', 960, T, c);
B('N016', 1, 'pre-set loss limit = fuse', 960, T, c);
B('N018', 0, 'neither RBI nor dealer!', 960, T, {...c, color: P.risk});
B('N019', 0, 'Board policy · RMC approves yearly', 960, T, {...c, size: 50});
B('N019a', 0, 'Farhan in Mid-Office watches it', 960, T, c);
B('N019e', 0, 'step 1: find BPV first', 960, T, c);
B('N019f', 0, 'step 2: stop-loss ÷ BPV', 960, T, c);
B('N019c', 0, 'Trigger at 40 bps ✓', 960, T, {...c, color: P.ok});
B('N019d', 0, 'watch the 10× decimal trap', 960, T, {...c, color: P.risk});
B('N019h', 0, '25 bps ✓ · higher BPV → fewer bps', 960, T, {...c, color: P.ok, size: 50});
B('N020', 0, 'two forex desk limits', 960, T, c);
B('N020a', 0, 'unmatched currency = open', 960, T, c);
B('N020d', 0, 'NOOPL cap: 25% of capital', 960, T, c);
B('N020b', 0, 'AGL: mismatched dates, ≤ 6×', 960, T, c);
B('N020c', 0, 'inform RBI via CIMS · no approval', 960, T, {...c, size: 50});
B('N022', 0, 'daylight > overnight ✓', 960, T, {...c, color: P.ok});
B('N027', 0, 'Back Office passes brokerage', 960, T, c);
B('N027a', 0, '5% broker cap · PDs exempt', 960, T, c);
B('N032', 0, 'Board / RMC ✓', 960, T, {...c, color: P.ok});
B('N034', 0, 'No — Primary Dealers exempt ✓', 960, T, {...c, color: P.ok});


B('N037', 0, 'prices move = market risk', 960, T, c);
B('N037c', 0, 'party fails to pay = credit risk', 960, T, c);
B('N037a', 0, 'match each risk to its limit', 960, T, c);
B('N037b', 0, 'three kinds of FX exposure', 960, T, c);
B('N038', 0, 'Funding (cash) vs Market (exit)', 960, T, {...c, size: 52});
B('N039', 0, 'whole market vs one issuer', 960, T, c);
B('N039a', 0, 'exam pairs to remember', 960, T, c);
B('N040', 0, 'one deal, two credit risks', 960, T, c);
B('N040a', 0, 'USD 1 m @ 85 · 1 month', 960, T, c);
B('N041', 0, 'nothing paid yet → replace deal', 960, T, c);
B('N041a', 0, 'loss = ₹10 lakh, not ₹8.5 crore', 960, T, {...c, size: 52});
B('N041b', 1, 'rupees paid · dollars never arrive', 960, T, {...c, color: P.risk});
B('N041c', 0, 'full ₹8.5 crore principal lost', 960, T, {...c, color: P.risk});
B('N042', 0, 'why? time-zone gap', 960, T, c);
B('N043', 0, '26 Jun 1974 · Bankhaus Herstatt', 960, T, c);
B('N044', 0, 'CLS = payment-versus-payment', 960, T, c);
B('N046', 0, 'corporate yield = G-sec + spread', 960, T, c);
B('N050', 0, '3. Settlement (Herstatt) risk ✓', 960, T, {...c, color: P.ok});
B('N050a', 0, '99 days in 100 · normal markets', 960, T, c);
B('N050b', 0, 'tail loss size unknown', 960, T, {...c, color: P.risk});
B('N051', 0, 'VaR supplements, never replaces', 960, T, c);
B('N052', 0, 'Basel: 99%, 10 trading days', 960, T, c);
B('N053', 0, '1-day ₹1.20 cr × √10 ≈ ₹3.79 cr', 960, T, {...c, color: P.ok, size: 50});
B('N055', 0, 'back-test + stress-test', 960, T, c);
B('N058', 0, 'Market risk ✓', 960, T, {...c, color: P.ok});


B('N060', 0, 'Recall ✓ · one issuer vs market', 960, T, {...c, color: P.ok});
B('N062', 0, 'Standardised Duration Method ✓', 960, T, {...c, color: P.ok});
B('N063', 0, '15 time bands by maturity', 960, T, c);
B('N063b', 0, 'MD × assumed yield shift', 960, T, c);
B('N063a', 0, '3 zones: ≤1 · 1–3.6 · >3.6 yrs', 960, T, c);
B('N064', 0, '4 parts of general market risk', 960, T, c);
B('N065', 0, 'long & short in the same box', 960, T, c);
B('N065a', 0, 'leftover risk = basis risk (5%)', 960, T, c);
B('N067', 0, 'matching across boxes & zones', 960, T, c);
B('N068', 0, 'write these five numbers down', 960, T, c);
B('N068a', 0, 'further apart → bigger charge', 960, T, c);
B('N068c', 0, 'Horizontal Z1–Z3 = ₹10 cr ✓', 960, T, {...c, color: P.ok});
B('N070', 0, 'Vertical disallowance = ₹3 cr ✓', 960, T, {...c, color: P.ok});
B('N071', 0, 'issued · effective 1 Apr 2027', 960, T, c);
B('N072', 0, 'trading book = HFT only ✓', 960, T, {...c, color: P.ok});
B('N073', 0, 'FX risk on both books from 2027', 960, T, c);
B('N076', 0, '100% ✓ · vertical 5% · horizontal across', 960, T, {...c, color: P.ok, size: 48});


B('N079', 0, 'demat only · 3 investment buckets', 960, T, c);
B('N079a', 0, 'bucket = what the bank plans', 960, T, c);
B('N080', 0, 'HTM: hold to collect · at cost', 960, T, c);
B('N081', 0, 'SPPI: principal + interest only', 960, T, c);
B('N082', 0, '25% HTM cap is gone!', 960, T, {...c, color: P.ok});
B('N083', 0, '5% annual HTM sales cap', 960, T, c);
B('N086', 0, 'Limit = ₹600 cr · profit → Cap Res ✓', 960, T, {...c, color: P.ok, size: 48});
B('N087', 0, 'AFS: quarterly MTM → AFS-Reserve', 960, T, c);
B('N088', 0, 'FVTPL: everything else → P&L', 960, T, c);
B('N089', 0, 'HFT drawer inside FVTPL · daily', 960, T, c);
B('N089a', 0, 'three buckets, three speeds', 960, T, c);
B('N090', 0, 'no annual April shifting ✗', 960, T, {...c, color: P.risk});
B('N091', 0, 'InvIT / REIT NAV · Sep 2026', 960, T, c);
B('N093', 0, 'IFR discontinued 18 May 2026!', 960, T, {...c, color: P.ok});
B('N093a', 0, 'old profit cushion for bonds', 960, T, c);
B('N094', 0, 'moves to Statutory / Gen Res / P&L', 960, T, {...c, size: 50});
B('N094a', 0, 'below the line · skips P&L', 960, T, c);
B('N095', 0, 'SFBs, PBs, UCBs, RCBs, RRBs keep it', 960, T, {...c, size: 50});
B('N098', 0, 'No — discontinued 18 May 2026 ✓', 960, T, {...c, color: P.ok});
B('N100', 0, 'All 3 are control failures ✓', 960, T, {...c, color: P.ok});
B('N104', 0, 'small homework sum', 960, T, c);
B('N105', 0, 'next class: derivatives', 960, T, c);
W('N102', 'reasons', 1, 'all 6 twigs lit ✓', 140, 82, {color: P.ok, size: 48});


// ---- Local flat-SVG drawing helpers (P.ink 4px, neutral scenery, signal colours strictly reserved) ----
const INK = {stroke: P.ink, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};


const Full: React.FC<{o: number; children: React.ReactNode}> = ({o, children}) =>
        o <= 0 ? null : <AbsoluteFill style={{background: P.paper, opacity: o}}>{children}</AbsoluteFill>;


/** Mind-map container: never scaled below 0.9; supports full-size (scale 1) and gentle zoom toward the lit branch. */
const MapFrame: React.FC<{o: number; scale?: number; tx?: number; ty?: number; children: React.ReactNode; extra?: React.ReactNode}> = ({o, scale = 0.92, tx = 0, ty = 22, children, extra}) =>
        o <= 0 ? null : (
                <Full o={o}>
                        <div style={{position: 'absolute', inset: 0, transform: `translate(${tx}px, ${ty}px) scale(${scale})`, transformOrigin: '960px 470px'}}>
                                {children}
                        </div>
                        {extra}
                </Full>
        );


/** Inline highlight box around exact words so borders never cut across text. */
const HiBox: React.FC<{p: number; color?: string; bg?: string; children: React.ReactNode}> = ({p, color = P.gold, bg = '#FFF4C9', children}) => (
        <span
                style={{
                        display: 'inline-block',
                        padding: '0 10px',
                        borderRadius: 10,
                        border: p > 0.05 ? `4px solid ${color}` : '4px solid transparent',
                        background: p > 0.05 ? bg : 'transparent',
                }}
        >
                {children}
        </span>
);


/** Calculator key strip: monospace keys in rounded boxes, result last in bold. */
const KeysStrip: React.FC<{x: number; y: number; p: number; q?: number; parts: string[]; center?: boolean}> = ({x, y, p, q = 1, parts, center}) => (
        <Pop x={x} y={y} p={p} q={q} center={center}>
                <div style={{display: 'flex', flexDirection: 'column', gap: 14, alignItems: center ? 'center' : 'flex-start'}}>
                        {parts.map((line, li) => {
                                const tokens = line.trim().split(/\s+/);
                                return (
                                        <div key={li} style={{display: 'flex', alignItems: 'center', gap: 10, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 18, padding: '12px 20px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                                {tokens.map((tok, ti) => {
                                                        const isRes = ti === tokens.length - 1;
                                                        const isOp = ['×', '÷', '+', '−', '=', '√', '%'].includes(tok);
                                                        return (
                                                                <div
                                                                        key={ti}
                                                                        style={{
                                                                                fontFamily: FT.mono,
                                                                                fontWeight: isRes ? 700 : 600,
                                                                                fontSize: isRes ? 44 : 40,
                                                                                color: isRes ? '#fff' : P.ink,
                                                                                background: isRes ? P.ink : isOp ? P.paper2 : P.wall,
                                                                                border: `3px solid ${P.ink}`,
                                                                                borderRadius: 10,
                                                                                padding: isRes ? '6px 18px' : '6px 14px',
                                                                                whiteSpace: 'nowrap',
                                                                        }}
                                                                >
                                                                        {tok}
                                                                </div>
                                                        );
                                                })}
                                        </div>
                                );
                        })}
                </div>
        </Pop>
);


/** Board mark: live-drawn SVG underline or box. */
const DrawUnderline: React.FC<{x: number; y: number; w: number; p: number; color?: string}> = ({x, y, w, p, color = P.gold}) =>
        p <= 0 ? null : (
                <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', pointerEvents: 'none'}} width={w} height={24}>
                        <path d={`M2 14 Q ${w * 0.5} 6, ${w - 2} 14`} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
                </svg>
        );


const DrawBox: React.FC<{x: number; y: number; w: number; h: number; p: number; color?: string}> = ({x, y, w, h, p, color = P.gold}) =>
        p <= 0 ? null : (
                <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', pointerEvents: 'none'}} width={w} height={h}>
                        <rect x={2} y={2} width={w - 4} height={h - 4} rx={16} fill="none" stroke={color} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
                </svg>
        );


/** Trading desk with limit fence, monitor screen, and name plate. */
const TradingDesk: React.FC<{x: number; y: number; p: number; q?: number; s?: number; screenText?: string; screenP?: number; fenceP?: number}> = ({x, y, p, q = 1, s = 1, screenText, screenP = 0, fenceP = 0}) => (
        <Pop x={x} y={y} p={p} q={q}>
                <svg width={940 * s} height={540 * s} viewBox="0 0 940 540" style={{overflow: 'visible'}}>
                        {/* desk top & body */}
                        <rect x={60} y={320} width={820} height={36} rx={8} fill={P.roof} {...INK} />
                        <rect x={100} y={356} width={740} height={150} fill={P.box} {...INK} />
                        {/* name plate */}
                        <rect x={150} y={395} width={480} height={68} rx={10} fill="#fff" {...INK} />
                        <text x={390} y={442} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 34, fill: P.ink}}>Meera · Dealer · Treasury</text>
                        {/* monitor */}
                        <rect x={220} y={40} width={540} height={240} rx={14} fill={P.ink} {...INK} />
                        <rect x={238} y={58} width={504} height={204} rx={8} fill="#253140" />
                        <rect x={460} y={280} width={60} height={40} fill={P.steel} {...INK} />
                        {screenText && screenP > 0 ? (
                                <g opacity={screenP}>
                                        <text x={490} y={118} textAnchor="middle" style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 34, fill: '#FFD27A'}}>MEERA · G-SEC BOOK</text>
                                        <text x={490} y={180} textAnchor="middle" style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 42, fill: P.risk}}>{screenText}</text>
                                        <text x={490} y={232} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 600, fontSize: 34, fill: '#C9CED6'}}>12:00 PM · illustrative</text>
                                </g>
                        ) : (
                                <g>
                                        <path d="M270 210 L350 175 L430 190 L520 130 L610 155 L700 110" fill="none" stroke={P.sea} strokeWidth={5} strokeLinecap="round" />
                                        <text x={490} y={240} textAnchor="middle" style={{fontFamily: FT.mono, fontSize: 26, fill: '#C9CED6'}}>TREASURY · BONDS & FX</text>
                                </g>
                        )}
                        {/* limit fence around the desk */}
                        {fenceP > 0 ? (
                                <g opacity={fenceP}>
                                        {[30, 120, 820, 910].map((fx) => (
                                                <rect key={fx} x={fx - 10} y={220} width={20} height={290} rx={4} fill={P.wall} {...INK} />
                                        ))}
                                        <line x1={20} y1={270} x2={920} y2={270} stroke={P.ink} strokeWidth={8} strokeDasharray="16 10" />
                                </g>
                        ) : null}
                </svg>
        </Pop>
);


/** Three offices separated by walls: Front, Mid, Back. */
const ThreeOffices: React.FC<{x: number; y: number; p: number; q?: number; highlight?: number}> = ({x, y, p, q = 1, highlight}) => (
        <Pop x={x} y={y} p={p} q={q}>
                <div style={{display: 'flex', alignItems: 'stretch', gap: 0}}>
                        {[
                                {title: 'Front (Deal)', sub: 'makes the deal'},
                                {title: 'Mid (Risk → ALCO)', sub: 'measures risk · independent'},
                                {title: 'Back (Settle & MTM)', sub: 'confirms · settles · MTM'},
                        ].map((o, i) => (
                                <React.Fragment key={o.title}>
                                        {i > 0 ? <div style={{width: 14, background: P.roof, border: `4px solid ${P.ink}`, borderRadius: 4, margin: '0 16px'}} /> : null}
                                        <div style={{width: 470, background: highlight === i ? '#FFF4C9' : '#fff', border: `4px solid ${highlight === i ? P.ok : P.ink}`, borderRadius: 20, padding: '24px 26px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 38, color: P.ink}}>{o.title}</div>
                                                <div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 44, color: P.soft, marginTop: 10}}>{o.sub}</div>
                                        </div>
                                </React.Fragment>
                        ))}
                </div>
        </Pop>
);


/** Fuse icon that blows at ₹2 crore. */
const FuseBox: React.FC<{x: number; y: number; p: number; q?: number; blown: number}> = ({x, y, p, q = 1, blown}) => (
        <Pop x={x} y={y} p={p} q={q}>
                <svg width={440} height={260} viewBox="0 0 440 260">
                        <rect x={20} y={50} width={400} height={150} rx={20} fill={P.wall} {...INK} />
                        <rect x={44} y={95} width={60} height={60} rx={8} fill={P.steel} {...INK} />
                        <rect x={336} y={95} width={60} height={60} rx={8} fill={P.steel} {...INK} />
                        {blown < 0.5 ? (
                                <path d="M104 125 L336 125" stroke={P.ink} strokeWidth={8} strokeLinecap="round" />
                        ) : (
                                <g>
                                        <path d="M104 125 L195 125 L180 105" stroke={P.risk} strokeWidth={8} fill="none" strokeLinecap="round" />
                                        <path d="M336 125 L245 125 L260 145" stroke={P.risk} strokeWidth={8} fill="none" strokeLinecap="round" />
                                        <path d="M220 70 L210 112 L235 112 L218 165" stroke={P.gold} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                                </g>
                        )}
                        <text x={220} y={240} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 36, fill: blown >= 0.5 ? P.risk : P.ink}}>
                                {blown >= 0.5 ? 'FUSE BLOWN · ₹2 crore' : 'Stop-loss fuse · ₹2 crore'}
                        </text>
                </svg>
        </Pop>
);


/** Sun vs Moon (Daylight vs Overnight). */
const SunMoon: React.FC<{x: number; y: number; p: number; q?: number; s?: number; center?: boolean; showWin?: number}> = ({x, y, p, q = 1, s = 1, center, showWin = 0}) => (
        <Pop x={x} y={y} p={p} q={q} center={center}>
                <div style={{display: 'flex', gap: 120, alignItems: 'center', transform: s === 1 ? undefined : `scale(${s})`, transformOrigin: 'top center'}}>
                        <div style={{textAlign: 'center', background: '#fff', border: `4px solid ${showWin > 0.5 ? P.ok : P.ink}`, borderRadius: 24, padding: '24px 48px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                <svg width={180} height={180} viewBox="0 0 180 180">
                                        <circle cx={90} cy={90} r={42} fill={P.gold} {...INK} />
                                        {[...Array(8)].map((_, i) => (
                                                <line key={i} x1={90} y1={18} x2={90} y2={36} stroke={P.ink} strokeWidth={6} strokeLinecap="round" transform={`rotate(${i * 45} 90 90)`} />
                                        ))}
                                </svg>
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 42, color: P.ink}}>Daylight limit</div>
                                {showWin > 0.5 ? <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 36, color: P.ok, marginTop: 6}}>LARGER ✓</div> : null}
                        </div>
                        <div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 64, color: P.soft}}>vs</div>
                        <div style={{textAlign: 'center', background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 24, padding: '24px 48px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                <svg width={180} height={180} viewBox="0 0 180 180">
                                        <path d="M115 36 A56 56 0 1 0 144 128 A44 44 0 1 1 115 36 Z" fill={P.steel} {...INK} />
                                </svg>
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 42, color: P.ink}}>Overnight limit</div>
                                {showWin > 0.5 ? <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 34, color: P.soft, marginTop: 6}}>smaller</div> : null}
                        </div>
                </div>
        </Pop>
);


/** Two clocks: Frankfurt 15:30 CET · 26 Jun 1974 and New York morning. */
const TwoClocks: React.FC<{x: number; y: number; p: number; q?: number}> = ({x, y, p, q = 1}) => (
        <Pop x={x} y={y} p={p} q={q}>
                <div style={{display: 'flex', gap: 100, alignItems: 'center'}}>
                        {[
                                {city: 'Frankfurt 15:30 CET', sub: '26 Jun 1974 · closed', hAng: 105, mAng: 180},
                                {city: 'New York morning', sub: '09:30 EST · USD leg not paid', hAng: 285, mAng: 180},
                        ].map((cl) => (
                                <div key={cl.city} style={{textAlign: 'center', background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 24, padding: '22px 40px', width: 520, boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                        <svg width={180} height={180} viewBox="0 0 180 180">
                                                <circle cx={90} cy={90} r={76} fill={P.wall} {...INK} />
                                                {[...Array(12)].map((_, i) => (
                                                        <line key={i} x1={90} y1={22} x2={90} y2={32} stroke={P.ink} strokeWidth={4} transform={`rotate(${i * 30} 90 90)`} />
                                                ))}
                                                <line x1={90} y1={90} x2={90} y2={48} stroke={P.ink} strokeWidth={7} strokeLinecap="round" transform={`rotate(${cl.hAng} 90 90)`} />
                                                <line x1={90} y1={90} x2={90} y2={34} stroke={P.ink} strokeWidth={5} strokeLinecap="round" transform={`rotate(${cl.mAng} 90 90)`} />
                                                <circle cx={90} cy={90} r={7} fill={P.ink} />
                                        </svg>
                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 38, color: P.ink, marginTop: 8}}>{cl.city}</div>
                                        <div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 40, color: P.soft, marginTop: 4}}>{cl.sub}</div>
                                </div>
                        ))}
                </div>
        </Pop>
);


/** Bell curve with shaded right tail (1 day in 100) and optional tail circle. */
const BellCurve: React.FC<{x: number; y: number; p: number; q?: number; s?: number; center?: boolean; tailP?: number; circleP?: number; label?: string; w?: number}> = ({x, y, p, q = 1, s = 1, center, tailP = 1, circleP = 0, label, w = 820}) => (
        <Pop x={x} y={y} p={p} q={q} center={center}>
                <div style={{background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 22, padding: '20px 28px', width: w, boxShadow: '6px 6px 0 rgba(31,42,55,0.14)', transform: s === 1 ? undefined : `scale(${s})`, transformOrigin: 'top center'}}>
                        <svg width={w - 56} height={310} viewBox="0 0 760 310" style={{overflow: 'visible'}}>
                                {/* baseline */}
                                <line x1={30} y1={250} x2={730} y2={250} stroke={P.ink} strokeWidth={4} />
                                {/* main bell fill */}
                                <path d="M50 250 C 160 248, 240 45, 360 45 C 480 45, 550 242, 710 250 Z" fill={P.paper2} opacity={0.8} />
                                {/* shaded right tail */}
                                <path d="M565 204 C 615 236, 655 247, 710 250 L 565 250 Z" fill={P.risk} opacity={0.75 * tailP} />
                                {/* bell outline */}
                                <path d="M50 250 C 160 248, 240 45, 360 45 C 480 45, 550 242, 710 250" fill="none" stroke={P.ink} strokeWidth={5} strokeLinecap="round" />
                                {/* VaR cutoff */}
                                <line x1={565} y1={122} x2={565} y2={250} stroke={P.risk} strokeWidth={5} strokeDasharray="10 8" opacity={tailP} />
                                <text x={330} y={190} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 36, fill: P.ink}}>99 days in 100</text>
                                <text x={642} y={174} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 32, fill: P.risk}} opacity={tailP}>1 day in 100</text>
                                {/* circle the tail */}
                                {circleP > 0 ? (
                                        <g opacity={circleP}>
                                                <ellipse cx={640} cy={225} rx={88} ry={46} fill="none" stroke={P.risk} strokeWidth={7} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - circleP} />
                                                <text x={625} y={66} textAnchor="middle" style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 38, fill: P.risk}}>beyond VaR: size unknown</text>
                                        </g>
                                ) : null}
                                {label ? <text x={380} y={296} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 34, fill: P.soft}}>{label}</text> : null}
                        </svg>
                </div>
        </Pop>
);


/** 15 time-band boxes grouped into 3 zones, with optional Z1->Z3 arrow or Z1/Z3 matched-vs-unmatched pairing. */
const DurationLadder: React.FC<{x: number; y: number; p: number; q?: number; s?: number; center?: boolean; zonesP: number; arrowP?: number; pairP?: number; marks?: [string, string, string]}> = ({x, y, p, q = 1, s = 1, center, zonesP, arrowP = 0, pairP = 0, marks}) => {
        const zones = [
                {name: 'Zone 1', range: '≤ 1 yr', count: 4, shift: '1.00%'},
                {name: 'Zone 2', range: '1–3.6 yrs', count: 3, shift: '0.75%–0.85%'},
                {name: 'Zone 3', range: '> 3.6 yrs', count: 8, shift: '0.60%–0.70%'},
        ];
        return (
                <Pop x={x} y={y} p={p} q={q} center={center}>
                        <div style={{width: 1580, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 22, padding: '18px 26px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)', transform: s === 1 ? undefined : `scale(${s})`, transformOrigin: 'top center'}}>
                                <div style={{display: 'flex', gap: 18, alignItems: 'flex-end'}}>
                                        {zones.map((z, zi) => (
                                                <div key={z.name} style={{flex: z.count, border: zonesP > 0.3 ? `4px solid ${marks && zi !== 1 ? P.gold : P.ink}` : '4px solid transparent', borderRadius: 16, padding: '10px 10px', background: marks && zi !== 1 ? '#FFF4C9' : zonesP > 0.3 ? P.wall : 'transparent'}}>
                                                        <div style={{opacity: zonesP, textAlign: 'center', marginBottom: 8}}>
                                                                <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 34, color: P.ink}}>{z.name}</span>
                                                                <span style={{fontFamily: FT.sans, fontWeight: 600, fontSize: 32, color: P.soft}}> · {z.range}</span>
                                                        </div>
                                                        <div style={{display: 'flex', gap: 6}}>
                                                                {[...Array(z.count)].map((_, bi) => (
                                                                        <div key={bi} style={{flex: 1, height: 62, background: pairP > 0.3 && zi === 0 && bi >= 2 ? '#E2E6EC' : P.paper2, border: `3px solid ${pairP > 0.3 && zi === 0 && bi >= 2 ? P.soft : P.ink}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FT.mono, fontWeight: 700, fontSize: 32, color: pairP > 0.3 && zi === 0 && bi >= 2 ? P.soft : P.ink}}>
                                                                                {bi + 1}
                                                                        </div>
                                                                ))}
                                                        </div>
                                                        {pairP > 0.05 && zi === 0 ? (
                                                                <div style={{display: 'flex', gap: 8, marginTop: 8}}>
                                                                        <div style={{flex: 1, textAlign: 'center', background: '#FDECEC', border: `3px solid ${P.risk}`, borderRadius: 10, padding: '4px 6px', fontFamily: FT.sans, fontWeight: 700, fontSize: 32, color: P.risk}}>₹10 cr</div>
                                                                        <div style={{flex: 1, textAlign: 'center', background: '#E2E6EC', border: `3px solid ${P.soft}`, borderRadius: 10, padding: '4px 6px', fontFamily: FT.sans, fontWeight: 700, fontSize: 32, color: P.soft}}>₹10 cr</div>
                                                                </div>
                                                        ) : marks ? (
                                                                <div style={{textAlign: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 34, color: zi === 1 ? P.soft : P.ink, marginTop: 8}}>{marks[zi]}</div>
                                                        ) : (
                                                                <div style={{opacity: zonesP, textAlign: 'center', fontFamily: FT.mono, fontSize: 26, color: P.soft, marginTop: 6}}>shift {z.shift}</div>
                                                        )}
                                                </div>
                                        ))}
                                </div>
                                {pairP > 0 ? (
                                        <svg width={1520} height={116} viewBox="0 0 1520 116" style={{display: 'block', marginTop: 6}}>
                                                <path d="M105 8 L105 56 L1120 56 L1120 8" fill="none" stroke={P.risk} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - pairP} />
                                                <rect x={440} y={32} width={520} height={46} rx={12} fill="#fff" stroke={P.risk} strokeWidth={3} opacity={pairP} />
                                                <text x={700} y={66} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 34, fill: P.risk}} opacity={pairP}>
                                                        matched = the smaller side
                                                </text>
                                                <line x1={305} y1={8} x2={305} y2={82} stroke={P.soft} strokeWidth={4} strokeDasharray="8 6" opacity={pairP} />
                                                <text x={305} y={110} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 32, fill: P.soft}} opacity={pairP}>
                                                        unmatched: stays in the net position
                                                </text>
                                        </svg>
                                ) : arrowP > 0 ? (
                                        <svg width={1520} height={96} viewBox="0 0 1520 96" style={{display: 'block', marginTop: 8}}>
                                                <path d="M180 12 Q 760 46, 1260 12" fill="none" stroke={P.risk} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - arrowP} />
                                                <text x={760} y={78} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 32, fill: P.risk}} opacity={arrowP}>
                                                        Z1 ↔ Z3: further apart → bigger charge (100%)
                                                </text>
                                        </svg>
                                ) : null}
                        </div>
                </Pop>
        );
};


/** Three investment buckets: HTM, AFS, FVTPL (with HFT drawer). */
const ThreeBuckets: React.FC<{x: number; y: number; p: number; q?: number; labelsP: number; active?: number; drawerGlow?: number}> = ({x, y, p, q = 1, labelsP, active, drawerGlow = 0}) => (
        <Pop x={x} y={y} p={p} q={q}>
                <div style={{display: 'flex', gap: 44}}>
                        {[
                                {name: 'HTM', simple: 'keep', speed: 'at cost · no MTM'},
                                {name: 'AFS', simple: 'keep or sell', speed: 'quarterly → AFS-Reserve'},
                                {name: 'FVTPL', simple: 'everything else', speed: 'MTM → P&L', drawer: true},
                        ].map((bk, i) => (
                                <div key={bk.name} style={{width: 480, background: active === i ? '#FFF4C9' : '#fff', border: `4px solid ${P.ink}`, borderRadius: 22, padding: '20px 24px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 46, color: P.ink, textAlign: 'center'}}>{bk.name}</div>
                                        <div style={{opacity: labelsP, fontFamily: FT.hand, fontWeight: 700, fontSize: 48, color: P.soft, textAlign: 'center', marginTop: 4}}>{bk.simple}</div>
                                        <div style={{fontFamily: FT.sans, fontWeight: 600, fontSize: 30, color: P.ink, textAlign: 'center', marginTop: 10}}>{bk.speed}</div>
                                        {bk.drawer ? (
                                                <div style={{marginTop: 14, background: P.paper2, border: `3px solid ${P.ink}`, borderRadius: 12, padding: '10px 16px', textAlign: 'center', boxShadow: `0 0 0 ${10 * drawerGlow}px rgba(242,179,61,${0.85 * drawerGlow})`}}>
                                                        <span style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 32, color: P.ink}}>HFT drawer · daily MTM</span>
                                                </div>
                                        ) : null}
                                </div>
                        ))}
                </div>
        </Pop>
);


/** Stacked yield bar: G-sec yield rises first, then credit spread drops on top (N046). */
const YieldSpreadBar: React.FC<{x: number; y: number; p: number; spreadP?: number; q?: number}> = ({x, y, p, spreadP = 1, q = 1}) => (
        <Pop x={x} y={y} p={p} q={q} center>
                <div style={{background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 22, padding: '20px 36px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                        <svg width={920} height={340} viewBox="0 0 920 340">
                                <g opacity={spreadP} transform={`translate(0 ${(1 - spreadP) * -28})`}>
                                        <rect x={80} y={30} width={360} height={100} rx={12} fill="#FFF4C9" {...INK} />
                                        <text x={260} y={76} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 32, fill: P.ink}}>Credit spread</text>
                                        <text x={260} y={112} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 600, fontSize: 24, fill: P.soft}}>≥ 50 bps · unquoted rated</text>
                                </g>
                                <rect x={80} y={136} width={360} height={174} rx={12} fill={P.paper2} {...INK} />
                                <text x={260} y={232} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 34, fill: P.ink}}>G-sec yield</text>
                                <path d="M475 30 L505 30 L505 310 L475 310 M505 170 L535 170" fill="none" stroke={P.ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - spreadP} />
                                <g opacity={spreadP}>
                                        <text x={555} y={162} style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 36, fill: P.ink}}>Corporate bond</text>
                                        <text x={555} y={208} style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 36, fill: P.ink}}>yield</text>
                                </g>
                        </svg>
                </div>
        </Pop>
);


/** Four stacked blocks that build sequentially into General Market Risk (N064). */
const FourBlocksStack: React.FC<{x: number; y: number; p: number; stepP?: [number, number, number, number]; q?: number}> = ({x, y, p, stepP = [1, 1, 1, 1], q = 1}) => (
        <Pop x={x} y={y} p={p} q={q} center>
                <div style={{background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 22, padding: '22px 36px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                        <svg width={1040} height={370} viewBox="0 0 1040 370">
                                {[
                                        {label: '1. Net position', fill: P.paper2, y: 18},
                                        {label: '2. Vertical disallowance', fill: P.wall, y: 106},
                                        {label: '3. Horizontal disallowance', fill: '#FFF4C9', y: 194},
                                        {label: '4. Options', fill: P.paper2, y: 282},
                                ].map((b, i) => {
                                        const sp = stepP[i];
                                        return (
                                                <g key={b.label} opacity={sp} transform={`translate(${(1 - sp) * -24} 0)`}>
                                                        <rect x={40} y={b.y} width={520} height={72} rx={12} fill={b.fill} {...INK} />
                                                        <text x={300} y={b.y + 47} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 34, fill: P.ink}}>{b.label}</text>
                                                        {i > 0 ? <text x={18} y={b.y + 8} textAnchor="middle" style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 32, fill: P.soft}}>+</text> : null}
                                                </g>
                                        );
                                })}
                                <path d="M595 24 L625 24 L625 348 L595 348 M625 186 L655 186" fill="none" stroke={P.ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - stepP[3]} />
                                <g opacity={stepP[3]}>
                                        <text x={675} y={176} style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 38, fill: P.ink}}>General Market</text>
                                        <text x={675} y={222} style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 38, fill: P.ink}}>Risk capital</text>
                                </g>
                        </svg>
                </div>
        </Pop>
);


/** Horizontal proportion bar with a 5% slice highlighted (N027a & N085). */
const SliceBar: React.FC<{x: number; y: number; p: number; q?: number; totalLabel: string; sliceLabel: string}> = ({x, y, p, q = 1, totalLabel, sliceLabel}) => (
        <Pop x={x} y={y} p={p} q={q} center>
                <div style={{background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 22, padding: '20px 32px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                        <svg width={1260} height={156} viewBox="0 0 1260 156">
                                <rect x={20} y={44} width={1220} height={74} rx={12} fill={P.paper2} {...INK} />
                                <rect x={1100} y={44} width={140} height={74} rx={10} fill="#FFF4C9" {...INK} />
                                <text x={560} y={92} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 34, fill: P.ink}}>{totalLabel}</text>
                                <text x={1170} y={92} textAnchor="middle" style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 32, fill: P.ink}}>5%</text>
                                <text x={1170} y={148} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 30, fill: P.soft}}>{sliceLabel}</text>
                        </svg>
                </div>
        </Pop>
);


/** Two-sided arrow: Exporter ↔ Bank (N105). */
const ExporterBankArrow: React.FC<{x: number; y: number; p: number; q?: number}> = ({x, y, p, q = 1}) => (
        <Pop x={x} y={y} p={p} q={q} center>
                <div style={{background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 22, padding: '26px 40px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                        <svg width={1240} height={260} viewBox="0 0 1240 260">
                                <rect x={20} y={50} width={360} height={160} rx={20} fill={P.wall} {...INK} />
                                <text x={200} y={124} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 44, fill: P.ink}}>Exporter</text>
                                <text x={200} y={176} textAnchor="middle" style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 42, fill: P.soft}}>receives USD</text>
                                <rect x={860} y={50} width={360} height={160} rx={20} fill={P.wall} {...INK} />
                                <text x={1040} y={124} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 44, fill: P.ink}}>Bank</text>
                                <text x={1040} y={176} textAnchor="middle" style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 42, fill: P.soft}}>opposite side</text>
                                <line x1={420} y1={130} x2={820} y2={130} stroke={P.ink} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
                                <path d="M446 106 L412 130 L446 154" fill="none" stroke={P.ink} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M794 106 L828 130 L794 154" fill="none" stroke={P.ink} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
                                <text x={620} y={96} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 34, fill: P.ink}}>same rupee</text>
                                <text x={620} y={186} textAnchor="middle" style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 44, fill: P.soft}}>lock today&apos;s rate?</text>
                        </svg>
                </div>
        </Pop>
);


/** Three visual icons for why treasury risk is special (N011). */
const ThreeReasonsStrip: React.FC<{x: number; y: number; p: number; s1: number; s2: number; s3: number; q?: number}> = ({x, y, p, s1, s2, s3, q = 1}) => (
        <Pop x={x} y={y} p={p} q={q} center>
                <div style={{display: 'flex', gap: 36}}>
                        {[
                                {o: s1, label: '1. Leverage', sub: 'small margin → huge book', icon: (
                                        <svg width={160} height={110} viewBox="0 0 160 110">
                                                <polygon points="80,68 62,98 98,98" fill={P.steel} {...INK} />
                                                <line x1={20} y1={76} x2={140} y2={48} stroke={P.ink} strokeWidth={6} strokeLinecap="round" />
                                                <rect x={16} y={48} width={32} height={26} rx={5} fill="#FFF4C9" {...INK} />
                                                <rect x={106} y={14} width={44} height={36} rx={6} fill={P.paper2} {...INK} />
                                        </svg>
                                )},
                                {o: s2, label: '2. Few dealers', sub: 'huge ticket size per desk', icon: (
                                        <svg width={160} height={110} viewBox="0 0 160 110">
                                                <circle cx={46} cy={38} r={18} fill={P.wall} {...INK} />
                                                <path d="M22 92 C22 68, 70 68, 70 92" fill={P.wall} {...INK} />
                                                <rect x={92} y={24} width={52} height={20} rx={6} fill="#FFF4C9" {...INK} />
                                                <rect x={92} y={48} width={52} height={20} rx={6} fill={P.paper2} {...INK} />
                                                <rect x={92} y={72} width={52} height={20} rx={6} fill={P.paper2} {...INK} />
                                        </svg>
                                )},
                                {o: s3, label: '3. Fast & final', sub: 'minutes, not months', icon: (
                                        <svg width={160} height={110} viewBox="0 0 160 110">
                                                <circle cx={58} cy={56} r={34} fill={P.wall} {...INK} />
                                                <line x1={58} y1={56} x2={58} y2={34} stroke={P.ink} strokeWidth={5} strokeLinecap="round" />
                                                <line x1={58} y1={56} x2={76} y2={62} stroke={P.ink} strokeWidth={5} strokeLinecap="round" />
                                                <path d="M112 24 L112 88 M96 72 L112 90 L128 72" fill="none" stroke={P.risk} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                )},
                        ].map((item) => (
                                <div key={item.label} style={{width: 450, opacity: item.o, transform: `translateY(${(1 - item.o) * 18}px)`, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 22, padding: '20px 24px', textAlign: 'center', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                        <div style={{display: 'flex', justifyContent: 'center'}}>{item.icon}</div>
                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 38, color: P.ink, marginTop: 8}}>{item.label}</div>
                                        <div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 40, color: P.soft, marginTop: 4}}>{item.sub}</div>
                                </div>
                        ))}
                </div>
        </Pop>
);


/** Three-pillar control fence visual (N013). */
const ControlFenceTiers: React.FC<{x: number; y: number; p: number; q?: number}> = ({x, y, p, q = 1}) => (
        <Pop x={x} y={y} p={p} q={q} center>
                <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
                        {[
                                {n: '1', t: 'Organisational', s: 'Front · Mid · Back walls'},
                                {n: '2', t: 'Exposure ceilings', s: 'counterparty & country caps'},
                                {n: '3', t: 'Position & stop-loss', s: 'open limits & auto-cut fuse'},
                        ].map((tier, i) => (
                                <React.Fragment key={tier.n}>
                                        {i > 0 ? <div style={{width: 44, height: 8, background: P.ink, borderRadius: 4}} /> : null}
                                        <div style={{width: 450, background: i === 2 ? '#FFF4C9' : '#fff', border: `4px solid ${P.ink}`, borderRadius: 22, padding: '22px 24px', textAlign: 'center', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                                <div style={{display: 'inline-block', width: 54, height: 54, lineHeight: '48px', borderRadius: 27, background: P.ink, color: '#fff', fontFamily: FT.mono, fontWeight: 700, fontSize: 32}}>{tier.n}</div>
                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 36, color: P.ink, marginTop: 10}}>{tier.t}</div>
                                                <div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 38, color: P.soft, marginTop: 6}}>{tier.s}</div>
                                        </div>
                                </React.Fragment>
                        ))}
                </div>
        </Pop>
);


/** Visual decimal-shift comparison for the 10× BPV trap (N019d). */
const DecimalTrapMeter: React.FC<{x: number; y: number; p: number; q?: number}> = ({x, y, p, q = 1}) => (
        <Pop x={x} y={y} p={p} q={q} center>
                <div style={{display: 'flex', gap: 44}}>
                        <div style={{width: 660, background: '#fff', border: `4px solid ${P.ok}`, borderRadius: 22, padding: '22px 28px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                <div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 34, color: P.ok}}>1 bp = 0.01 % ✓</div>
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 36, color: P.ink, marginTop: 10}}>BPV = ₹5 lakh → 40 bps</div>
                        </div>
                        <div style={{width: 660, background: '#FDECEC', border: `4px solid ${P.risk}`, borderRadius: 22, padding: '22px 28px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                <div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 34, color: P.risk}}>0.1 % (10× error) ✗</div>
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 36, color: P.ink, marginTop: 10}}>BPV = ₹50 lakh → 4 bps</div>
                        </div>
                </div>
        </Pop>
);


/** Wave vs single leaking boat: General (systematic) vs Specific (issuer) risk (N039). */
const WaveVsBoat: React.FC<{x: number; y: number; p: number; q?: number}> = ({x, y, p, q = 1}) => (
        <Pop x={x} y={y} p={p} q={q} center>
                <div style={{display: 'flex', gap: 48}}>
                        <div style={{width: 680, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 22, padding: '20px 28px', textAlign: 'center', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                <svg width={580} height={190} viewBox="0 0 580 190">
                                        <path d="M20 135 Q 110 85, 200 135 T 380 135 T 560 135" fill="none" stroke={P.sea} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
                                        {[110, 285, 455].map((bx, i) => (
                                                <g key={bx} transform={`translate(${bx} ${i === 1 ? 82 : 68})`}>
                                                        <polygon points="-40,26 40,26 28,46 -28,46" fill={P.wall} {...INK} />
                                                        <polygon points="0,-10 0,24 28,24" fill={P.paper2} {...INK} />
                                                </g>
                                        ))}
                                </svg>
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 36, color: P.ink}}>General risk = whole-market wave</div>
                                <div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 40, color: P.soft}}>moves every bond together</div>
                        </div>
                        <div style={{width: 680, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 22, padding: '20px 28px', textAlign: 'center', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                <svg width={580} height={190} viewBox="0 0 580 190">
                                        <line x1={20} y1={135} x2={560} y2={135} stroke={P.sea} strokeWidth={6} strokeLinecap="round" />
                                        <g transform="translate(130 82)">
                                                <polygon points="-38,26 38,26 26,46 -26,46" fill={P.wall} {...INK} />
                                                <polygon points="0,-8 0,24 26,24" fill={P.paper2} {...INK} />
                                        </g>
                                        <g transform="translate(310 98) rotate(14)">
                                                <polygon points="-40,26 40,26 28,46 -28,46" fill="#FDECEC" stroke={P.risk} strokeWidth={4} strokeLinejoin="round" />
                                                <polygon points="0,-8 0,24 26,24" fill="#FDECEC" stroke={P.risk} strokeWidth={4} strokeLinejoin="round" />
                                        </g>
                                        <g transform="translate(465 82)">
                                                <polygon points="-38,26 38,26 26,46 -26,46" fill={P.wall} {...INK} />
                                                <polygon points="0,-8 0,24 26,24" fill={P.paper2} {...INK} />
                                        </g>
                                </svg>
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 36, color: P.ink}}>Specific risk = one leaking boat</div>
                                <div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 40, color: P.risk}}>one issuer&apos;s own trouble</div>
                        </div>
                </div>
        </Pop>
);


/** VaR 3-step defense pipeline (N055). */
const VaRDefenseRow: React.FC<{x: number; y: number; p: number; q?: number}> = ({x, y, p, q = 1}) => (
        <Pop x={x} y={y} p={p} q={q} center>
                <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                        {[
                                {t: 'VaR', s: 'normal 99% days', bg: P.paper2},
                                {t: 'Back-testing', s: 'check past misses', bg: P.wall},
                                {t: 'Stress testing', s: 'extreme tail shocks', bg: '#FFF4C9'},
                        ].map((b, i) => (
                                <React.Fragment key={b.t}>
                                        {i > 0 ? <div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 44, color: P.ink}}>+</div> : null}
                                        <div style={{width: 440, background: b.bg, border: `4px solid ${P.ink}`, borderRadius: 20, padding: '16px 22px', textAlign: 'center', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 36, color: P.ink}}>{b.t}</div>
                                                <div style={{fontFamily: FT.hand, fontWeight: 700, fontSize: 36, color: P.soft, marginTop: 2}}>{b.s}</div>
                                        </div>
                                </React.Fragment>
                        ))}
                </div>
        </Pop>
);


/** Basis-risk residual bar under Vertical Disallowance (N065a). */
const BasisGapBars: React.FC<{x: number; y: number; p: number; q?: number}> = ({x, y, p, q = 1}) => (
        <Pop x={x} y={y} p={p} q={q} center>
                <div style={{background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 22, padding: '16px 32px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                        <svg width={1180} height={144} viewBox="0 0 1180 144">
                                <rect x={20} y={24} width={760} height={42} rx={8} fill={P.paper2} {...INK} />
                                <text x={400} y={54} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 28, fill: P.ink}}>Matched Long &amp; Short in same band</text>
                                <rect x={20} y={76} width={760} height={42} rx={8} fill={P.wall} {...INK} />
                                <text x={400} y={106} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 28, fill: P.soft}}>yields move close, not identically</text>
                                <path d="M800 72 L856 72 M840 58 L858 72 L840 86" fill="none" stroke={P.ink} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
                                <rect x={878} y={32} width={280} height={80} rx={14} fill="#FFF4C9" {...INK} />
                                <text x={1018} y={68} textAnchor="middle" style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 32, fill: P.ink}}>5% charge</text>
                                <text x={1018} y={102} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 26, fill: P.soft}}>basis risk buffer</text>
                        </svg>
                </div>
        </Pop>
);


/** Three valuation speeds gauge (N089a). */
const ThreeSpeedsGauge: React.FC<{x: number; y: number; p: number; q?: number}> = ({x, y, p, q = 1}) => (
        <Pop x={x} y={y} p={p} q={q} center>
                <div style={{display: 'flex', gap: 28}}>
                        {[
                                {name: 'HTM', caption: 'No MTM · at cost', ang: -65, bg: P.paper2},
                                {name: 'AFS', caption: 'Quarterly → AFS-Reserve', ang: 0, bg: P.wall},
                                {name: 'FVTPL / HFT', caption: 'Daily (HFT) → P&L', ang: 65, bg: '#FFF4C9'},
                        ].map((g) => (
                                <div key={g.name} style={{width: 492, background: g.bg, border: `4px solid ${P.ink}`, borderRadius: 22, padding: '20px 20px', textAlign: 'center', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                        <svg width={180} height={110} viewBox="0 0 180 110">
                                                <path d="M24 94 A 66 66 0 0 1 156 94" fill="none" stroke={P.ink} strokeWidth={8} strokeLinecap="round" />
                                                <line x1={90} y1={94} x2={90} y2={38} stroke={P.ink} strokeWidth={7} strokeLinecap="round" transform={`rotate(${g.ang * p} 90 94)`} />
                                                <circle cx={90} cy={94} r={9} fill={P.ink} />
                                        </svg>
                                        <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 38, color: P.ink}}>{g.name}</div>
                                        <div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 28, color: P.soft, marginTop: 6, whiteSpace: 'nowrap'}}>{g.caption}</div>
                                </div>
                        ))}
                </div>
        </Pop>
);


/** Locked doors between investment buckets (N090). */
const LockedDoors: React.FC<{x: number; y: number; p: number; q?: number}> = ({x, y, p, q = 1}) => (
        <Pop x={x} y={y} p={p} q={q} center>
                <div style={{display: 'flex', alignItems: 'center', gap: 28, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 22, padding: '28px 44px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                        {['HTM', 'AFS', 'FVTPL'].map((bk, i) => (
                                <React.Fragment key={bk}>
                                        {i > 0 ? (
                                                <svg width={90} height={110} viewBox="0 0 90 110">
                                                        <path d="M26 52 L26 34 A 19 19 0 0 1 64 34 L64 52" fill="none" stroke={P.ink} strokeWidth={7} strokeLinecap="round" />
                                                        <rect x={16} y={50} width={58} height={46} rx={10} fill="#FFF4C9" {...INK} />
                                                        <circle cx={45} cy={70} r={6} fill={P.ink} />
                                                        <line x1={45} y1={74} x2={45} y2={85} stroke={P.ink} strokeWidth={5} strokeLinecap="round" />
                                                </svg>
                                        ) : null}
                                        <div style={{width: 260, background: P.wall, border: `4px solid ${P.ink}`, borderRadius: 18, padding: '26px 20px', textAlign: 'center'}}>
                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 44, color: P.ink}}>{bk}</div>
                                        </div>
                                </React.Fragment>
                        ))}
                </div>
        </Pop>
);


/** Three-step valuation waterfall for InvIT / REIT (N091). */
const ValuationWaterfall: React.FC<{x: number; y: number; p: number; q?: number}> = ({x, y, p, q = 1}) => (
        <Pop x={x} y={y} p={p} q={q} center>
                <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
                        {[
                                {step: '1. Quoted', val: 'Market / FBIL', bg: P.paper2},
                                {step: '2. Unquoted', val: 'Declared NAV', bg: P.wall},
                                {step: '3. No NAV / illiquid', val: '₹1', bg: '#FFF4C9'},
                        ].map((s, i) => (
                                <React.Fragment key={s.step}>
                                        {i > 0 ? <div style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 44, color: P.ink}}>→</div> : null}
                                        <div style={{width: 440, background: s.bg, border: `4px solid ${P.ink}`, borderRadius: 20, padding: '20px 24px', textAlign: 'center', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 32, color: P.soft}}>{s.step}</div>
                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 42, color: P.ink, marginTop: 8}}>{s.val}</div>
                                        </div>
                                </React.Fragment>
                        ))}
                </div>
        </Pop>
);


/** Custom bond-market see-saw (replaces forex SeeSaw so no dollar labels appear on N001c). */
const YieldPriceSeeSaw: React.FC<{x: number; y: number; p: number; q?: number; tilt: number}> = ({x, y, p, q = 1, tilt}) => {
        const deg = tilt * 14;
        return (
                <Pop x={x} y={y} p={p} q={q} center>
                        <div style={{width: 1120, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 24, padding: '22px 32px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                <svg width={1048} height={360} viewBox="0 0 1048 360" style={{display: 'block', overflow: 'visible'}}>
                                        {/* ground baseline */}
                                        <line x1={80} y1={328} x2={968} y2={328} stroke={P.ink} strokeWidth={4} strokeLinecap="round" />
                                        {/* fulcrum triangle */}
                                        <polygon points="524,205 462,328 586,328" fill={P.paper2} {...INK} />
                                        <circle cx={524} cy={205} r={12} fill={P.gold} {...INK} />
                                        {/* tilting beam + pans */}
                                        <g transform={`rotate(${deg} 524 205)`}>
                                                <rect x={124} y={193} width={800} height={24} rx={12} fill={P.ink} />
                                                {/* left pan: Bond Yield (rises when tilt > 0) */}
                                                <g transform={`translate(214, 193) rotate(${-deg})`}>
                                                        <rect x={-135} y={-118} width={270} height={106} rx={18} fill="#FFF4C9" {...INK} />
                                                        <text x={0} y={-74} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 30, fill: P.soft}}>BOND YIELD</text>
                                                        <text x={0} y={-32} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 42, fill: P.ink}}>yield ↑</text>
                                                </g>
                                                {/* right pan: Bond Price (falls when tilt > 0) */}
                                                <g transform={`translate(834, 193) rotate(${-deg})`}>
                                                        <rect x={-135} y={-118} width={270} height={106} rx={18} fill="#FDECEC" stroke={P.risk} strokeWidth={4} />
                                                        <text x={0} y={-74} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 30, fill: P.soft}}>BOND PRICE</text>
                                                        <text x={0} y={-32} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 42, fill: P.risk}}>price ↓</text>
                                                </g>
                                        </g>
                                </svg>
                        </div>
                </Pop>
        );
};


/** Two-panel visual sketch for Funding liquidity vs Market liquidity (N038). */
const LiquiditySides: React.FC<{x: number; y: number; p: number; q?: number}> = ({x, y, p, q = 1}) => (
        <Pop x={x} y={y} p={p} q={q} center>
                <div style={{display: 'flex', gap: 56, alignItems: 'stretch'}}>
                        {/* Funding liquidity: cash tank running low */}
                        <div style={{width: 630, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 22, padding: '22px 28px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                <svg width={566} height={140} viewBox="0 0 566 140" style={{display: 'block'}}>
                                        <rect x={28} y={16} width={140} height={108} rx={14} fill={P.paper2} {...INK} />
                                        <rect x={32} y={92} width={132} height={28} rx={8} fill={P.risk} opacity={0.8} />
                                        <text x={98} y={66} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 28, fill: P.soft}}>CASH</text>
                                        <path d="M188 70 L 258 70" stroke={P.risk} strokeWidth={6} strokeDasharray="10 8" strokeLinecap="round" />
                                        <rect x={262} y={20} width={292} height={100} rx={16} fill="#FDECEC" stroke={P.risk} strokeWidth={4} />
                                        <text x={408} y={60} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 32, fill: P.risk}}>cash runs short</text>
                                        <text x={408} y={102} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 26, fill: P.ink}}>cannot meet dues today</text>
                                </svg>
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 34, color: P.ink, textAlign: 'center', marginTop: 10}}>1. Funding liquidity</div>
                        </div>
                        {/* Market liquidity: wide bid-ask / steep exit cut */}
                        <div style={{width: 630, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 22, padding: '22px 28px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                                <svg width={566} height={140} viewBox="0 0 566 140" style={{display: 'block'}}>
                                        <rect x={24} y={28} width={150} height={84} rx={14} fill={P.paper2} {...INK} />
                                        <text x={99} y={66} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 28, fill: P.ink}}>BOND</text>
                                        <text x={99} y={98} textAnchor="middle" style={{fontFamily: FT.mono, fontWeight: 700, fontSize: 26, fill: P.soft}}>₹100</text>
                                        <path d="M192 70 L 252 70" stroke={P.ink} strokeWidth={6} strokeLinecap="round" />
                                        <polygon points="258,70 240,58 240,82" fill={P.ink} />
                                        <rect x={262} y={20} width={292} height={100} rx={16} fill="#FFF4C9" {...INK} />
                                        <text x={408} y={60} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 32, fill: P.ink}}>thin market exit</text>
                                        <text x={408} y={102} textAnchor="middle" style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 26, fill: P.risk}}>steep price discount</text>
                                </svg>
                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 34, color: P.ink, textAlign: 'center', marginTop: 10}}>2. Market liquidity</div>
                        </div>
                </div>
        </Pop>
);


/** To-scale visual contrast: ₹10 lakh replacement loss vs ₹8.5 crore full principal (85× larger) (N041c). */
const PrincipalContrastBar: React.FC<{x: number; y: number; p: number; q?: number}> = ({x, y, p, q = 1}) => (
        <Pop x={x} y={y} p={p} q={q} center>
                <div style={{width: 1540, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 20, padding: '16px 28px', boxShadow: '6px 6px 0 rgba(31,42,55,0.14)'}}>
                        <div style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 12}}>
                                <div style={{width: 280, fontFamily: FT.sans, fontWeight: 700, fontSize: 28, color: P.ink}}>Pre-settlement</div>
                                <div style={{flex: 1, height: 32, background: 'transparent', borderRadius: 10, position: 'relative', overflow: 'hidden'}}>
                                        <div style={{width: `${Math.max(1.2, 1.2 * p)}%`, height: '100%', background: P.gold}} />
                                </div>
                                <div style={{width: 220, fontFamily: FT.mono, fontWeight: 700, fontSize: 28, color: P.ink, textAlign: 'right'}}>₹10 lakh (1×)</div>
                        </div>
                        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                                <div style={{width: 280, fontFamily: FT.sans, fontWeight: 700, fontSize: 28, color: P.risk}}>Settlement</div>
                                <div style={{flex: 1, height: 32, background: 'transparent', borderRadius: 10, position: 'relative', overflow: 'hidden'}}>
                                        <div style={{width: `${100 * p}%`, height: '100%', background: P.risk}} />
                                </div>
                                <div style={{width: 220, fontFamily: FT.mono, fontWeight: 700, fontSize: 28, color: P.risk, textAlign: 'right'}}>₹8.5 cr (85×)</div>
                        </div>
                </div>
        </Pop>
);


export const C07: React.FC = () => {
        const f = useCurrentFrame();
        const layer = (getInputProps() as {layer?: string}).layer;
        const Root: React.FC<{children: React.ReactNode}> = layer ? ({children}) => <AbsoluteFill style={{background: '#fff'}}>{children}</AbsoluteFill> : Page;
        const p = (id: string, k = 0, n = 16) => ap(f, sk(id, k), n);
        const pWait = (id: string, k = 0, n = 16) => tw(f, sk(id, k) + XF, sk(id, k) + XF + n);
        const out = (t: number) => 1 - tw(f, t - 2, t + XF);
        const mapMoment = (a: number, b: number) => Math.min(tw(f, a, a + XF), 1 - tw(f, b - XF, b));
        const voiceSrc = (tl as unknown as Timeline).voice;


        return (
                <Root>
                        {!layer || layer === 'scene' ? (
                                <AbsoluteFill>
                                        {/* ---------------- Scene 1: Opening Title Card (N001) ---------------- */}
                                        <Scene a={0} b={S('N001a')}>
                                                {(f) => (
                                                        <>
                                                                <div style={{position: 'absolute', top: 110, width: '100%', textAlign: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: P.soft, opacity: tw(f, 0, 20)}}>
                                                                        CAIIB · BFM · MODULE C · C07
                                                                </div>
                                                                <div style={{position: 'absolute', top: 165, width: '100%', textAlign: 'center', fontFamily: FT.sans, fontWeight: 700, fontSize: 108, color: P.ink, opacity: tw(f, 6, 26)}}>
                                                                        Treasury Risk Control
                                                                </div>
                                                                <div style={{position: 'absolute', top: 305, width: '100%', textAlign: 'center', fontFamily: FT.hand, fontWeight: 700, fontSize: 66, color: P.soft, opacity: tw(f, 14, 34)}}>
                                                                        fencing the trading desk: risk, capital, and investment rules
                                                                </div>
                                                                <div style={{position: 'absolute', top: 470, left: 260, width: 1400, textAlign: 'center', background: '#fff', border: `3px solid ${P.ink}`, borderRadius: 18, padding: '20px 32px', fontFamily: FT.sans, fontWeight: 600, fontSize: 30, lineHeight: 1.35, color: P.ink, opacity: tw(f, 20, 40)}}>
                                                                        Rules as at 31 December 2026 · RBI Directions and circulars
                                                                </div>
                                                                <div style={{position: 'absolute', top: 790, width: '100%', textAlign: 'center', fontFamily: FT.sans, fontWeight: 500, fontSize: 30, color: P.soft, opacity: tw(f, 26, 46)}}>
                                                                        Names and numbers are illustrative
                                                                </div>
                                                        </>
                                                )}
                                        </Scene>


                                        {/* ---------------- Scene 2: Warm-up Terms & Homework (N001a–N004a) ---------------- */}
                                        <Scene a={S('N001a')} b={S('N005')}>
                                                {(f) => (
                                                        <>
                                                                <Pop x={960} y={240} p={pWait('N001a', 0)} q={out(S('N001c'))} center>
                                                                        <InfoCard title="BASIS POINT" w={1280} size={46}>
                                                                                1 basis point (bp) = 0.01 % · 100 bps = 1 % · 50 bps = 0.5 %
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={960} y={470} p={p('N001b', 0)} q={out(S('N001c'))} center>
                                                                        <InfoCard title="BASIS POINT VALUE" w={1280} size={46}>
                                                                                BPV = ₹ change in value for a 1 bp yield move
                                                                        </InfoCard>
                                                                </Pop>
                                                                <DrawUnderline x={1150} y={592} w={290} p={Math.min(tw(f, at('N001b', 'basis', 0.7), at('N001b', 'basis', 0.7) + 18), out(S('N001c')))} />


                                                                {/* N001c: yield vs price see-saw */}
                                                                <Pop x={960} y={210} p={p('N001c', 1)} q={out(S('N002'))} center>
                                                                        <Tag2 size={44} bg="#FFF4C9">yield ↑ · price ↓</Tag2>
                                                                </Pop>
                                                                <YieldPriceSeeSaw x={960} y={325} p={pWait('N001c', 0)} q={out(S('N002'))} tilt={p('N001c', 1)} />


                                                                {/* N002–N004a: Homework sum */}
                                                                <Pop x={960} y={300} p={pWait('N002', 0)} q={out(S('N004a'))} center>
                                                                        <InfoCard title="LAST CLASS HOMEWORK" w={1320} size={46}>
                                                                                ₹10 crore bond · MD 4.5 · yield +10 bps → BPV? loss?
                                                                        </InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N002') - 6} to={H('N002') + 4} q="BPV and loss for +10 bps?" timerFrom={E('N002')} timerFrames={by.N002.hold} />


                                                                <KeysStrip x={960} y={540} p={p('N004', 0)} q={out(S('N004a'))} center parts={['1000 × 4.5 × 10 = 45000', '45000 × 10 = 450000']} />


                                                                <KeysStrip x={960} y={320} p={pWait('N004a', 0)} center parts={['10000000 × 0.0001 = 1000']} />
                                                                <Pop x={960} y={530} p={p('N004a', 1)} center>
                                                                        <InfoCard title="THE BASE RULE" tone="ink" w={980} size={46}>
                                                                                ₹1,000 per crore per bp, × MD
                                                                        </InfoCard>
                                                                </Pop>
                                                                <DrawBox x={455} y={518} w={1010} h={168} p={tw(f, sk('N004a', 2), sk('N004a', 2) + 18)} />
                                                        </>
                                                )}
                                        </Scene>


                                        {/* ---------------- Scene 3: Warm-up VaR & South Bank Story (N005–N009) ---------------- */}
                                        <Scene a={S('N005')} b={S('N010')}>
                                                {(f) => (
                                                        <>
                                                                <BellCurve x={550} y={310} p={pWait('N005', 0)} q={out(S('N007'))} tailP={p('N006', 0)} label="1-day 99 % VaR" />
                                                                <PauseCard top f={f} from={E('N005') - 6} to={H('N005') + 4} q="What does 1-day 99% VaR tell?" timerFrom={E('N005')} timerFrames={by.N005.hold} />
                                                                <Pop x={960} y={710} p={p('N006', 0)} q={out(S('N007'))} center>
                                                                        <InfoCard w={1460} size={38}>
                                                                                1-day 99 % VaR = loss not exceeded on 99 days in 100 (normal markets) · &apos;worst possible loss&apos; <span style={{color: P.risk}}>✗</span>
                                                                        </InfoCard>
                                                                </Pop>


                                                                {/* N007–N009: South Bank story */}
                                                                <TradingDesk x={140} y={290} p={pWait('N007', 0)} q={out(S('N009'))} screenText="MTM loss: ₹2.00 crore" screenP={p('N007a', 1)} fenceP={0} />
                                                                <Pop x={1150} y={400} p={p('N008', 0)} q={out(S('N009'))}>
                                                                        <div style={{display: 'flex', flexDirection: 'column', gap: 24}}>
                                                                                <InfoCard title="OPTION A" w={560} size={46}>Dealer decides</InfoCard>
                                                                                <InfoCard title="OPTION B" w={560} size={46}>RBI sets it</InfoCard>
                                                                        </div>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N008') - 6} to={H('N008') + 4} q="Who sets Meera's stop-loss?" timerFrom={E('N008')} timerFrames={by.N008.hold} />


                                                                <Pop x={960} y={400} p={pWait('N009', 0)} center>
                                                                        <InfoCard title="EXAM WEIGHT" tone="trap" w={1280} size={46}>
                                                                                Recalled: stop-loss ×3 Dec 2025 (1 case) · VaR 3 of 7 cycles
                                                                        </InfoCard>
                                                                </Pop>
                                                        </>
                                                )}
                                        </Scene>


                                        {/* ---------------- Chapter 1: Why treasury risk is special & the control fence ---------------- */}
                                        <ChapterStrip f={f} from={W0('N010')} n={1} title="Treasury risk & the control fence" />


                                        {/* Scene 4: Reasons, control types, 3 offices (N010–N015a) */}
                                        <Scene a={S('N010')} b={S('N016')}>
                                                {(f) => {
                                                        const map1 = mapMoment(S('N010') + XF, S('N011'));
                                                        return (
                                                                <>
                                                                        <MapFrame o={map1}>
                                                                                <GrowMap {...MAP} shown={0} />
                                                                        </MapFrame>
                                                                        <Pop x={960} y={205} p={pWait('N011', 0)} q={out(S('N012'))} center>
                                                                                <InfoCard title="WHY TREASURY RISK IS SPECIAL" w={1440} size={42}>
                                                                                        3 reasons: 1. Leverage · 2. Big deals by few dealers · 3. Quick, irreversible losses
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <ThreeReasonsStrip x={960} y={445} p={pWait('N011', 0)} s1={pWait('N011', 0)} s2={p('N011', 1)} s3={p('N011', 2)} q={out(S('N012'))} />
                                                                        <Pop x={960} y={250} p={pWait('N012', 0)} q={out(S('N013'))} center>
                                                                                <InfoCard title="LOAN vs TRADING LOSS" w={1460} size={44}>
                                                                                        Loan loss ≤ Principal + Interest · Trading/derivative loss:{' '}
                                                                                        <HiBox p={p('N012', 1)} color={P.risk} bg="#FDECEC">
                                                                                                <span style={{color: P.risk}}>no natural cap</span>
                                                                                        </HiBox>
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <Pop x={960} y={500} p={p('N012a', 0)} q={out(S('N013'))} center>
                                                                                <InfoCard title="BIGGEST RISK ON THE DESK" tone="ink" w={1100} size={46}>
                                                                                        Treasury: market risk most pronounced
                                                                                </InfoCard>
                                                                        </Pop>


                                                                        <Pop x={960} y={205} p={pWait('N013', 0)} q={out(S('N014'))} center>
                                                                                <InfoCard title="THREE CONTROL TYPES" w={1520} size={42}>
                                                                                        3 control types: 1. Organisational · 2. Exposure ceilings · 3. Position &amp; stop-loss
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <DrawUnderline x={320} y={360} w={1280} p={Math.min(tw(f, at('N013', 'position', 0.6), at('N013', 'position', 0.6) + 20), out(S('N014')))} />
                                                                        <ControlFenceTiers x={960} y={455} p={pWait('N013', 0)} q={out(S('N014'))} />


                                                                        {/* N014–N015a: Three offices & ALCO */}
                                                                        <ThreeOffices x={180} y={310} p={pWait('N014', 0)} highlight={f >= S('N015') ? 2 : undefined} />
                                                                        <PauseCard top f={f} from={E('N014') - 6} to={H('N014') + 4} q="Who confirms a deal independently?" timerFrom={E('N014')} timerFrames={by.N014.hold} />
                                                                        <Pop x={960} y={570} p={p('N015a', 0)} center>
                                                                                <InfoCard title="ALCO & SAFEGUARDS" w={1560} size={36}>
                                                                                        ALCO = Asset Liability Committee (senior management) · Safeguards: 2-week continuous leave · voice tapes ≥ 2 months · concurrent audit monthly to CEO · annual system audit
                                                                                </InfoCard>
                                                                        </Pop>
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* Scene 5: Stop-loss fuse, governance & stop-loss sums (N016–N019h) */}
                                        <Scene a={S('N016')} b={S('N020')}>
                                                {(f) => (
                                                        <>
                                                                <FuseBox x={150} y={310} p={pWait('N016', 0)} q={out(S('N019e'))} blown={p('N016', 2)} />
                                                                <Pop x={650} y={320} p={p('N016', 1)} q={out(S('N017'))}>
                                                                        <InfoCard title="STOP-LOSS" w={1110} size={46}>
                                                                                Stop-loss = pre-set loss trigger → cut or escalate
                                                                        </InfoCard>
                                                                </Pop>


                                                                {/* N017–N019a: Who sets it (FuseBox stays visible on left) */}
                                                                <Pop x={660} y={295} p={pWait('N017', 0)} q={out(S('N018'))}>
                                                                        <div style={{display: 'flex', flexDirection: 'column', gap: 24}}>
                                                                                <InfoCard title="OPTION A" w={1060} size={46}>Dealer decides</InfoCard>
                                                                                <InfoCard title="OPTION B" w={1060} size={46}>RBI sets it</InfoCard>
                                                                        </div>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N017') - 6} to={H('N017') + 4} q="Who sets Meera's stop-loss?" timerFrom={E('N017')} timerFrames={by.N017.hold} />


                                                                <Pop x={650} y={220} p={pWait('N018', 0)} q={out(S('N019e'))}>
                                                                        <InfoCard title="⚠ TRAP" tone="trap" w={1120} size={40}>
                                                                                &apos;RBI prior approval / dealer sets stop-loss&apos; <span style={{color: P.risk}}>✗</span> · Board &amp; RMC set limits <span style={{color: P.ok}}>✓</span>
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={650} y={480} p={p('N019', 0)} q={out(S('N019e'))}>
                                                                        <InfoCard title="GOVERNANCE" w={1120} size={38}>
                                                                                Board sets policy &amp; limits · RMC approves stop-loss annually · ALCO monitors · Mid-Office (Farhan) monitors breach
                                                                        </InfoCard>
                                                                </Pop>


                                                                {/* N019e–N019h: Stop-loss trigger sums */}
                                                                <Pop x={960} y={295} p={pWait('N019e', 0)} q={out(S('N019d'))} center>
                                                                        <InfoCard title="TWO-STEP FORMULA" w={1320} size={42}>
                                                                                <div>1. BPV = 1000 × MD × crores</div>
                                                                                <div style={{opacity: p('N019f', 0), marginTop: 8}}>2. bps to trigger = stop-loss ÷ BPV</div>
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={960} y={530} p={p('N019b', 0)} q={out(S('N019c'))} center>
                                                                        <InfoCard title="YOUR TURN" tone="ink" w={1320} size={44}>
                                                                                Book ₹100 cr · MD 5 · stop-loss ₹2 cr → bps to trigger?
                                                                        </InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N019b') - 6} to={H('N019b') + 4} q="How many bps to trigger?" timerFrom={E('N019b')} timerFrames={by.N019b.hold} />


                                                                <KeysStrip x={960} y={540} p={pWait('N019c', 0)} q={out(S('N019d'))} center parts={['1000 × 5 × 100 = 500000', '20000000 ÷ 500000 = 40']} />


                                                                <Pop x={960} y={220} p={pWait('N019d', 0)} q={out(S('N019g'))} center>
                                                                        <InfoCard title="⚠ COMMON 10× ERROR" tone="trap" w={1440} size={42}>
                                                                                4 bps <span style={{color: P.risk}}>✗</span> · BPV ten times too big: 1 bp = 0.01 %, not 0.1 %
                                                                        </InfoCard>
                                                                </Pop>
                                                                <DecimalTrapMeter x={960} y={470} p={pWait('N019d', 0)} q={out(S('N019g'))} />


                                                                <Pop x={960} y={320} p={pWait('N019g', 0)} center>
                                                                        <InfoCard title="QUICK SUM" tone="ink" w={1200} size={46}>
                                                                                BPV ₹4,00,000 · stop-loss ₹1 cr → ?
                                                                        </InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N019g') - 6} to={H('N019g') + 4} q="BPV ₹4 lakh, stop-loss ₹1 cr?" timerFrom={E('N019g')} timerFrames={by.N019g.hold} />
                                                                <KeysStrip x={960} y={560} p={p('N019h', 0)} center parts={['10000000 ÷ 400000 = 25']} />
                                                        </>
                                                )}
                                        </Scene>


                                        {/* Scene 6: Forex limits, Brokers & Ch 1 Check (N020–N034) */}
                                        <Scene a={S('N020')} b={S('N035')}>
                                                {(f) => (
                                                        <>
                                                                {/* NOOPL & AGL + SunMoon below */}
                                                                <Pop x={140} y={190} p={pWait('N020', 0)} q={out(S('N020c'))}>
                                                                        <InfoCard title="FOREX LIMIT 1" w={810} size={36}>
                                                                                NOOPL = Net Overnight Open Position Limit
                                                                                <div style={{opacity: p('N020d', 0), marginTop: 10}}>
                                                                                        NOOPL <HiBox p={p('N020d', 0)}>≤ 25 %</HiBox> of total capital (Tier I + Tier II)
                                                                                </div>
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={985} y={190} p={p('N020b', 0)} q={out(S('N020c'))}>
                                                                        <InfoCard title="FOREX LIMIT 2" w={795} size={36}>
                                                                                AGL <HiBox p={p('N020b', 1)}>≤ 6 ×</HiBox> total capital (or tenor-wise PV01 / VaR limits)
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={960} y={495} p={p('N020a', 0)} q={out(S('N020b'))} center>
                                                                        <Tag2 size={34} bg="#FFF4C9">bought USD ≠ sold USD → open</Tag2>
                                                                </Pop>
                                                                <SunMoon x={960} y={585} s={0.74} center p={pWait('N020', 0)} q={out(S('N020c'))} showWin={0} />


                                                                {/* N020c: Board approves both */}
                                                                <Pop x={960} y={380} p={pWait('N020c', 0)} q={out(S('N021'))} center>
                                                                        <InfoCard title="GOVERNANCE · NO PRIOR APPROVAL" w={1460} size={44}>
                                                                                Board approves both → informs RBI · &apos;RBI pre-approves&apos; <span style={{color: P.risk}}>✗</span>
                                                                        </InfoCard>
                                                                </Pop>


                                                                {/* N021–N022: Daylight vs Overnight (no mind-map overlay here) */}
                                                                <SunMoon x={420} y={300} p={pWait('N021', 0)} q={out(S('N027'))} showWin={p('N022', 0)} />
                                                                <PauseCard top f={f} from={E('N021') - 6} to={H('N021') + 4} q="Daylight or overnight: which is larger?" timerFrom={E('N021')} timerFrames={by.N021.hold} />
                                                                <Pop x={960} y={670} p={p('N022', 0)} q={out(S('N027'))} center>
                                                                        <InfoCard title="⚠ TRAP" tone="trap" w={1440} size={38}>
                                                                                Daylight limit &gt; Overnight limit <span style={{color: P.ok}}>✓</span> · overnight = higher closed-market uncertainty
                                                                        </InfoCard>
                                                                </Pop>


                                                                {/* N027–N027a: Brokers */}
                                                                <Pop x={960} y={190} p={pWait('N027', 0)} q={out(S('N031'))} center>
                                                                        <InfoCard title="BROKERS" w={1480} size={40}>
                                                                                Brokers: intermediaries only · brokerage passed by Back Office, never by dealers
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={960} y={360} p={p('N027a', 0)} q={out(S('N031'))} center>
                                                                        <InfoCard title="5% BROKER CAP · PDs EXEMPT" w={1480} size={42}>
                                                                                One broker ≤ 5 % of a year&apos;s brokered deals · PDs exempt
                                                                        </InfoCard>
                                                                </Pop>
                                                                <SliceBar x={960} y={530} p={p('N027a', 0)} q={out(S('N031'))} totalLabel="₹4,000 cr brokered → ₹200 cr per broker" sliceLabel="₹200 cr cap" />
                                                                <Pop x={960} y={765} p={p('N027a', 1)} q={out(S('N031'))} center>
                                                                        <Tag2 size={36} bg="#FFF4C9">breach → record reasons + inform Board</Tag2>
                                                                </Pop>


                                                                {/* N031–N034: Ch 1 check (vertically centered) */}
                                                                <Pop x={960} y={380} p={pWait('N031', 0)} q={out(S('N033'))} center>
                                                                        <InfoCard title="CHECK 1" w={1280} size={46}>1. Who approves stop-loss &amp; AGL?</InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N031') - 6} to={H('N031') + 4} q="Who approves stop-loss & AGL?" timerFrom={E('N031')} timerFrames={by.N031.hold} />
                                                                <Pop x={960} y={610} p={p('N032', 0)} q={out(S('N033'))} center>
                                                                        <InfoCard tone="ok" w={1060} size={46}>Board / RMC <span style={{color: P.ok}}>✓</span></InfoCard>
                                                                </Pop>


                                                                <Pop x={960} y={380} p={pWait('N033', 0)} center>
                                                                        <InfoCard title="CHECK 2" w={1280} size={46}>2. Does 5% broker cap apply to Primary Dealers?</InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N033') - 6} to={H('N033') + 4} q="Does 5% cap apply to Primary Dealers?" timerFrom={E('N033')} timerFrames={by.N033.hold} />
                                                                <Pop x={960} y={610} p={p('N034', 0)} center>
                                                                        <InfoCard tone="ok" w={1060} size={46}>No — Primary Dealers exempt <span style={{color: P.ok}}>✓</span></InfoCard>
                                                                </Pop>
                                                        </>
                                                )}
                                        </Scene>


                                        {/* ---------------- Chapter 2: Market risk, credit risk, and VaR ---------------- */}
                                        <ChapterStrip f={f} from={W0('N035')} n={2} title="Market risk, credit risk & VaR" />


                                        {/* Scene 7: Sorting desk risks (N035–N039a) */}
                                        <Scene a={S('N035')} b={S('N040')}>
                                                {(f) => (
                                                        <>
                                                                <Pop x={960} y={360} p={pWait('N035', 0)} q={out(S('N037'))} center>
                                                                        <InfoCard title="CHAPTER 2" tone="ink" w={1180} size={50}>2 · Market risk, credit risk, and VaR</InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N035') - 6} to={H('N035') + 4} q="Ready to sort the desk's risks?" timerFrom={E('N035')} timerFrames={by.N035.hold} />


                                                                <Pop x={160} y={230} p={pWait('N037', 0)} q={out(S('N037b'))}>
                                                                        <InfoCard title="MARKET RISK" w={760} size={40}>
                                                                                Market risk: Interest rate · Exchange rate · Equity/Security price
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={980} y={230} p={p('N037c', 0)} q={out(S('N037b'))}>
                                                                        <InfoCard title="CREDIT RISK" w={760} size={40}>
                                                                                Credit risk = other party fails to pay
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={960} y={510} p={p('N037a', 0)} q={out(S('N037b'))} center>
                                                                        <InfoCard title="MATCHED LIMITS" w={1560} size={40}>
                                                                                Market risk → open-position &amp; stop-loss limits · Credit risk → counterparty &amp; settlement limits
                                                                        </InfoCard>
                                                                </Pop>


                                                                <Pop x={960} y={380} p={pWait('N037b', 0)} q={out(S('N038'))} center>
                                                                        <InfoCard title="EXCHANGE-RATE EXPOSURE" w={1320} size={44}>
                                                                                FX exposure: transaction · translation · economic
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={960} y={210} p={pWait('N038', 0)} q={out(S('N039'))} center>
                                                                        <InfoCard title="LIQUIDITY RISK · TWO SIDES" w={1320} size={42}>
                                                                                Liquidity risk: Funding (cash) vs Market (exit price)
                                                                        </InfoCard>
                                                                </Pop>
                                                                <LiquiditySides x={960} y={445} p={pWait('N038', 0)} q={out(S('N039'))} />


                                                                <Pop x={960} y={200} p={pWait('N039', 0)} center>
                                                                        <InfoCard title="TWO PARTS OF MARKET RISK" w={1460} size={42}>
                                                                                General market risk = systematic · Specific risk = unsystematic (issuer-specific)
                                                                        </InfoCard>
                                                                </Pop>
                                                                <DrawUnderline x={300} y={348} w={1320} p={p('N039a', 0)} />
                                                                <WaveVsBoat x={960} y={420} p={pWait('N039', 0)} />
                                                        </>
                                                )}
                                        </Scene>


                                        {/* Scene 8: Pre-settlement vs Settlement / Herstatt & Credit Spread (N040–N046) */}
                                        <Scene a={S('N040')} b={S('N047')}>
                                                {(f) => (
                                                        <>
                                                                <Pop x={960} y={210} p={p('N040a', 0)} q={out(S('N042'))} center>
                                                                        <Tag2 size={36} bg="#FFF4C9">Buy USD 1 m @ 85 · settle in 1 month · illustrative</Tag2>
                                                                </Pop>
                                                                <Pop x={150} y={310} p={pWait('N040', 0)} q={out(S('N042'))}>
                                                                        <InfoCard title="PRE-SETTLEMENT (DEFAULT)" w={760} size={38}>
                                                                                Counterparty defaults before settlement → loss = replacement cost
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={1000} y={310} p={p('N041b', 0)} q={out(S('N042'))}>
                                                                        <InfoCard title="SETTLEMENT (HERSTATT)" w={760} size={38}>
                                                                                <div>₹8.5 crore paid → · ← USD 1 m <span style={{color: P.risk}}>✗</span></div>
                                                                                <div style={{opacity: p('N041c', 0), color: P.risk, marginTop: 8}}>loss = full principal (₹8.5 crore)</div>
                                                                        </InfoCard>
                                                                </Pop>
                                                                <KeysStrip x={150} y={560} p={p('N041a', 0)} q={out(S('N041c'))} parts={['1000000 × 1 = 1000000']} />
                                                                <Pop x={960} y={560} p={pWait('N041c', 0)} q={out(S('N042'))} center>
                                                                        <InfoCard title="THE CONTRAST" tone="ink" w={1540} size={40}>
                                                                                Pre-settlement → replacement cost · Settlement → full principal · ₹10 lakh vs ₹8.5 crore
                                                                        </InfoCard>
                                                                </Pop>
                                                                <PrincipalContrastBar x={960} y={718} p={pWait('N041c', 0)} q={out(S('N042'))} />


                                                                {/* N042–N044: Two clocks & CLS */}
                                                                <TwoClocks x={390} y={220} p={pWait('N042', 0)} q={out(S('N046'))} />
                                                                <Pop x={960} y={620} p={p('N044', 0)} q={out(S('N046'))} center>
                                                                        <InfoCard title="CURE · CLS" tone="ok" w={1440} size={42}>
                                                                                Mitigation: pre-settlement netting + PvP through CLS (payment-versus-payment)
                                                                        </InfoCard>
                                                                </Pop>


                                                                {/* N046: Corporate bond credit spread */}
                                                                <Pop x={960} y={200} p={pWait('N046', 0)} center>
                                                                        <InfoCard title="CORPORATE BOND YIELD" w={1480} size={42}>
                                                                                Corporate bond yield = G-sec yield + Credit spread (unquoted rated: ≥ 50 bps mark-up)
                                                                        </InfoCard>
                                                                </Pop>
                                                                <YieldSpreadBar x={960} y={425} p={pWait('N046', 0)} spreadP={p('N046', 1)} />
                                                        </>
                                                )}
                                        </Scene>


                                        {/* Scene 9: Risk Sorting Drill, VaR & Ch 2 Check (N047–N058) */}
                                        <Scene a={S('N047')} b={S('N059')}>
                                                {(f) => (
                                                        <>
                                                                {/* Sorting 1, 2, 3 (vertically centered) */}
                                                                <Pop x={960} y={380} p={pWait('N047', 0)} q={out(S('N049'))} center>
                                                                        <InfoCard title="SORT 1" w={1320} size={44}>1. FX rate move hits open USD position → ?</InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N047') - 6} to={H('N047') + 4} q="FX rate move on open USD?" timerFrom={E('N047')} timerFrames={by.N047.hold} />
                                                                <Pop x={960} y={600} p={p('N048', 0)} q={out(S('N049'))} center>
                                                                        <InfoCard title="⚠ TRAP" tone="trap" w={1320} size={42}>
                                                                                &apos;FX move loss = credit risk&apos; <span style={{color: P.risk}}>✗</span> · Market risk <span style={{color: P.ok}}>✓</span>
                                                                        </InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N048') - 6} to={H('N048') + 4} q="2. Issuer credit rating drops?" timerFrom={E('N048')} timerFrames={by.N048.hold} />


                                                                <Pop x={960} y={375} p={pWait('N049', 0)} q={out(S('N050a'))} center>
                                                                        <InfoCard title="SORT 2 & 3" w={1360} size={42}>
                                                                                <div>2. Credit / specific risk <span style={{color: P.ok}}>✓</span></div>
                                                                                <div style={{marginTop: 12}}>3. Paid EUR, USD leg defaults → ?</div>
                                                                        </InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N049') - 6} to={H('N049') + 4} q="Paid EUR, USD leg defaults?" timerFrom={E('N049')} timerFrames={by.N049.hold} />
                                                                <Pop x={960} y={625} p={p('N050', 0)} q={out(S('N050a'))} center>
                                                                        <InfoCard tone="ok" w={1060} size={44}>3. Settlement (Herstatt) risk <span style={{color: P.ok}}>✓</span></InfoCard>
                                                                </Pop>


                                                                {/* N050a–N055: VaR on the desk */}
                                                                <BellCurve x={550} y={240} p={pWait('N050a', 0)} q={out(S('N051'))} tailP={1} circleP={p('N050b', 0)} label="VaR ₹1 crore · illustrative" />


                                                                <Pop x={960} y={195} p={pWait('N051', 0)} q={out(S('N053'))} center>
                                                                        <InfoCard title="⚠ TRAP" tone="trap" w={1500} size={38}>
                                                                                &apos;VaR replaces stop-loss&apos; <span style={{color: P.risk}}>✗</span> · VaR supplements stop-loss &amp; BPV (PV01) limits <span style={{color: P.ok}}>✓</span>
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={960} y={370} p={p('N052', 0)} q={out(S('N053'))} center>
                                                                        <InfoCard title="CONFIDENCE & HORIZON" w={1500} size={38}>
                                                                                Internal VaR: 95%–99% · Basel VaR: 99% one-tailed, 10 trading days, ≥ 1-yr data
                                                                        </InfoCard>
                                                                </Pop>
                                                                <BellCurve x={960} y={555} s={0.82} center p={pWait('N051', 0)} q={out(S('N053'))} tailP={1} label="99% one-tailed · 10 trading days" />


                                                                <KeysStrip x={960} y={260} p={pWait('N053', 0)} q={out(S('N056'))} center parts={['10 √ × 1.2 = 3.7947']} />
                                                                <Pop x={960} y={435} p={p('N055', 0)} q={out(S('N056'))} center>
                                                                        <InfoCard title="BEYOND NORMAL MARKETS" w={1480} size={40}>
                                                                                VaR limits: misses tail events → validate by Back-testing + supplement with Stress testing
                                                                        </InfoCard>
                                                                </Pop>
                                                                <VaRDefenseRow x={960} y={665} p={p('N055', 0)} q={out(S('N056'))} />


                                                                {/* N056–N058: Ch 2 check (vertically centered) */}
                                                                <Pop x={960} y={465} p={pWait('N056', 0)} q={out(S('N057'))} center>
                                                                        <InfoCard title="CHECK 1" w={1280} size={46}>1. Pre-settlement risk loss = ?</InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N056') - 6} to={H('N056') + 4} q="Pre-settlement risk loss?" timerFrom={E('N056')} timerFrames={by.N056.hold} />


                                                                <Pop x={960} y={375} p={pWait('N057', 0)} center>
                                                                        <InfoCard title="CHECK 2" w={1280} size={44}>
                                                                                <div style={{color: P.ok}}>1. Replacement cost ✓</div>
                                                                                <div style={{marginTop: 12}}>2. Unhedged FX loss = ?</div>
                                                                        </InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N057') - 6} to={H('N057') + 4} q="Unhedged FX loss: which risk?" timerFrom={E('N057')} timerFrames={by.N057.hold} />
                                                                <Pop x={960} y={625} p={p('N058', 0)} center>
                                                                        <InfoCard tone="ok" w={980} size={46}>Market risk <span style={{color: P.ok}}>✓</span></InfoCard>
                                                                </Pop>
                                                        </>
                                                )}
                                        </Scene>


                                        {/* ---------------- Chapter 3: Capital for market risk ---------------- */}
                                        <ChapterStrip f={f} from={W0('N059')} n={3} title="Capital for market risk" />


                                        {/* Scene 10: Capital recall, Standardised Duration Method & 15-box ladder (N059–N064) */}
                                        <Scene a={S('N059')} b={S('N065')}>
                                                {(f) => {
                                                        const mapCap = mapMoment(S('N060') + XF, S('N061'));
                                                        return (
                                                                <>
                                                                        <Pop x={960} y={330} p={pWait('N059', 0)} q={out(S('N060'))} center>
                                                                                <InfoCard title="CHAPTER 3 · RECALL" w={1320} size={46}>
                                                                                        How do specific and general market risk differ?
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N059') - 6} to={H('N059') + 4} q="Specific vs general market risk?" timerFrom={E('N059')} timerFrames={by.N059.hold} />


                                                                        <MapFrame o={mapCap}>
                                                                                <GrowMap {...MAP} shown={5} newFrom={4} p={tw(f, S('N060'), S('N060') + 40)} lit={4} />
                                                                        </MapFrame>


                                                                        <Pop x={960} y={320} p={pWait('N061', 0)} q={out(S('N062'))} center>
                                                                                <div style={{display: 'flex', gap: 60}}>
                                                                                        <InfoCard title="METHOD A" w={560} size={44}>Maturity Method</InfoCard>
                                                                                        <InfoCard title="METHOD B" w={620} size={44}>Standardised Duration Method</InfoCard>
                                                                                </div>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N061') - 6} to={H('N061') + 4} q="Which method does India use?" timerFrom={E('N061')} timerFrames={by.N061.hold} />


                                                                        <Pop x={960} y={220} p={pWait('N062', 0)} q={out(S('N063'))} center>
                                                                                <InfoCard title="INDIA'S METHOD" tone="ok" w={1480} size={42}>
                                                                                        India uses Standardised Duration Method: 15 time bands · 3 zones · yield shifts 0.60%–1.00%
                                                                                </InfoCard>
                                                                        </Pop>


                                                                        <DurationLadder x={170} y={220} p={pWait('N063', 0)} q={out(S('N064'))} zonesP={p('N063a', 0)} />
                                                                        <Pop x={960} y={560} p={p('N063b', 0)} q={out(S('N064'))} center>
                                                                                <InfoCard w={1320} size={40}>
                                                                                        sensitivity = MD × assumed yield change (1.00 % short → 0.60 % long)
                                                                                </InfoCard>
                                                                        </Pop>


                                                                        <Pop x={960} y={195} p={pWait('N064', 0)} center>
                                                                                <InfoCard title="FOUR PARTS OF GENERAL MARKET RISK" w={1540} size={40}>
                                                                                        General Market Risk = Net position + Vertical disallowance + Horizontal disallowance + Options
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <FourBlocksStack x={960} y={405} p={pWait('N064', 0)} stepP={[pWait('N064', 0), tw(f, S('N064') + XF + 16, S('N064') + XF + 32), tw(f, S('N064') + XF + 32, S('N064') + XF + 48), tw(f, S('N064') + XF + 48, S('N064') + XF + 64)]} />
                                                                </>
                                                        );
                                                }}
                                        </Scene>


                                        {/* Scene 11: Vertical/Horizontal disallowance, sums, MR26 & Ch 3 Check (N065–N076) */}
                                        <Scene a={S('N065')} b={S('N077')}>
                                                {(f) => (
                                                        <>
                                                                {/* Vertical disallowance */}
                                                                <Pop x={960} y={230} p={pWait('N065', 0)} q={out(S('N067'))} center>
                                                                        <div style={{display: 'flex', gap: 40, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 20, padding: '20px 36px'}}>
                                                                                <Tag2 size={42} bg={P.wall}>Long ₹</Tag2>
                                                                                <Hand size={48} color={P.soft}>same box</Hand>
                                                                                <Tag2 size={42} bg={P.wall}>Short ₹</Tag2>
                                                                        </div>
                                                                </Pop>
                                                                <Pop x={960} y={395} p={p('N065a', 0)} q={out(S('N067'))} center>
                                                                        <InfoCard title="VERTICAL DISALLOWANCE" w={1460} size={40}>
                                                                                Vertical disallowance = <HiBox p={p('N065a', 2)}>5%</HiBox> of matched long/short in SAME time band (captures basis risk)
                                                                        </InfoCard>
                                                                </Pop>
                                                                <BasisGapBars x={960} y={635} p={p('N065a', 1)} q={out(S('N067'))} />


                                                                {/* Horizontal disallowance */}
                                                                <Pop x={960} y={220} p={pWait('N067', 0)} q={out(S('N068b'))} center>
                                                                        <InfoCard title="HORIZONTAL DISALLOWANCE" w={1540} size={40}>
                                                                                Horizontal disallowance (yield-curve risk): Within Z1 40%, Z2 30%, Z3 30% · Adjacent 40% · Z1–Z3 100%
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={960} y={450} p={p('N068', 0)} q={out(S('N068a'))} center>
                                                                        <Tag2 size={46} bg="#FFF4C9">40 / 30 / 30 · 40 · 100</Tag2>
                                                                </Pop>
                                                                <DrawUnderline x={670} y={536} w={580} p={Math.min(p('N068', 0), out(S('N068a')))} />


                                                                <DurationLadder x={170} y={445} p={pWait('N068a', 0)} q={out(S('N068b'))} zonesP={1} arrowP={p('N068a', 1)} />


                                                                {/* N068b–N070: Horizontal & Vertical sums */}
                                                                <Pop x={960} y={290} p={pWait('N068b', 0)} q={out(S('N069'))} center>
                                                                        <InfoCard title="TRY ONE · HORIZONTAL" tone="ink" w={1380} size={44}>
                                                                                Z1 long ₹20 cr · Z2 nil · Z3 short ₹10 cr → ?
                                                                        </InfoCard>
                                                                </Pop>
                                                                <DurationLadder x={960} y={435} s={0.82} center p={pWait('N068b', 0)} q={out(S('N069'))} zonesP={1} pairP={p('N068c', 0)} marks={['Long ₹20 cr', 'nil', 'Short ₹10 cr']} />
                                                                <PauseCard top f={f} from={E('N068b') - 6} to={H('N068b') + 4} q="Horizontal disallowance Z1 vs Z3?" timerFrom={E('N068b')} timerFrames={by.N068b.hold} />
                                                                <KeysStrip x={960} y={730} p={p('N068c', 0)} q={out(S('N069'))} center parts={['10 × 100 % = 10']} />


                                                                <Pop x={960} y={310} p={pWait('N069', 0)} q={out(S('N071'))} center>
                                                                        <InfoCard title="QUICK SUM · VERTICAL" tone="ink" w={1380} size={44}>
                                                                                Same band: Long ₹100 cr, Short ₹60 cr · matched = ₹60 cr
                                                                        </InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N069') - 6} to={H('N069') + 4} q="Find the 5% vertical disallowance" timerFrom={E('N069')} timerFrames={by.N069.hold} />
                                                                <KeysStrip x={960} y={550} p={p('N070', 0)} q={out(S('N071'))} center parts={['60 × 5 % = 3']} />


                                                                {/* N071–N073: MR26 & HFT trap */}
                                                                <Pop x={960} y={210} p={pWait('N071', 0)} q={out(S('N074'))} center>
                                                                        <InfoCard title="ISSUED, COMING" w={1480} size={40}>
                                                                                1 Apr 2027 · RBI Market Risk Directions 2026 (21 Sep 2026)
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={960} y={400} p={p('N072', 0)} q={out(S('N074'))} center>
                                                                        <InfoCard title="⚠ TRAP" tone="trap" w={1480} size={42}>
                                                                                Trading book (capital) = HFT only since 1 Apr 2024 <span style={{color: P.ok}}>✓</span> · &apos;HFT + AFS&apos; <span style={{color: P.risk}}>✗</span> (old)
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={960} y={605} p={p('N073', 0)} q={out(S('N074'))} center>
                                                                        <InfoCard w={1480} size={42}>
                                                                                Coming 1 Apr 2027: forex (and gold) risk on BOTH books
                                                                        </InfoCard>
                                                                </Pop>


                                                                {/* N074–N076: Ch 3 check (vertically centered) */}
                                                                <Pop x={960} y={465} p={pWait('N074', 0)} q={out(S('N075'))} center>
                                                                        <InfoCard title="CHECK 1" w={1280} size={46}>1. Vertical disallowance (5%) captures ?</InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N074') - 6} to={H('N074') + 4} q="Vertical disallowance captures what?" timerFrom={E('N074')} timerFrames={by.N074.hold} />


                                                                <Pop x={960} y={375} p={pWait('N075', 0)} center>
                                                                        <InfoCard title="CHECK 2" w={1280} size={44}>
                                                                                <div style={{color: P.ok}}>1. Basis risk ✓</div>
                                                                                <div style={{marginTop: 12}}>2. Horizontal disallowance: Zone 1 vs Zone 3?</div>
                                                                        </InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N075') - 6} to={H('N075') + 4} q="Horizontal disallowance: Z1 vs Z3?" timerFrom={E('N075')} timerFrames={by.N075.hold} />
                                                                <Pop x={960} y={625} p={p('N076', 0)} center>
                                                                        <InfoCard tone="ok" w={980} size={46}>100% <span style={{color: P.ok}}>✓</span></InfoCard>
                                                                </Pop>
                                                        </>
                                                )}
                                        </Scene>


                                        {/* ---------------- Chapter 4: Investment classification, valuation & IFR ---------------- */}
                                        <ChapterStrip f={f} from={W0('N077')} n={4} title="Investment classification & IFR" />


                                        {/* Scene 12: Three buckets, HTM 5% cap & AFS/FVTPL/HFT (N077–N089a) */}
                                        <Scene a={S('N077')} b={S('N090')}>
                                                {(f) => (
                                                        <>
                                                                <Pop x={960} y={420} p={pWait('N077', 0)} q={out(S('N079'))} center>
                                                                        <InfoCard title="CHAPTER 4" tone="ink" w={1320} size={52}>4 · Investment classification, valuation &amp; IFR</InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N077') - 6} to={H('N077') + 4} q="Ready for investment classification rules?" timerFrom={E('N077')} timerFrames={by.N077.hold} />


                                                                <ThreeBuckets
                                                                        x={196}
                                                                        y={210}
                                                                        p={pWait('N079', 0)}
                                                                        q={out(S('N082'))}
                                                                        labelsP={p('N079a', 0)}
                                                                        active={f >= S('N080') ? 0 : undefined}
                                                                />
                                                                <Pop x={960} y={565} p={p('N080', 0)} q={out(S('N082'))} center>
                                                                        <InfoCard title="BUCKET 1 · HTM" w={1440} size={40}>
                                                                                HTM: hold to collect + SPPI · carried at cost, no MTM
                                                                                <div style={{opacity: p('N081', 0), fontSize: 34, marginTop: 8}}>SPPI = Solely Payments of Principal &amp; Interest · Fail SPPI: equity, convertibles</div>
                                                                        </InfoCard>
                                                                </Pop>


                                                                {/* N082–N086: No 25% cap, 5% sales cap & sum */}
                                                                <Pop x={960} y={220} p={pWait('N082', 0)} q={out(S('N085'))} center>
                                                                        <InfoCard title="⚠ TRAP" tone="trap" w={1460} size={42}>
                                                                                &apos;HTM capped at 25% of investments&apos; <span style={{color: P.risk}}>✗</span> · No percentage cap since Apr 2024 <span style={{color: P.ok}}>✓</span>
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={960} y={445} p={p('N083', 0)} q={out(S('N085'))} center>
                                                                        <InfoCard title="HTM SALES LIMIT" w={1460} size={36}>
                                                                                HTM sales limit: ≤ 5% of opening carrying value per FY (else prior RBI DoS approval)
                                                                                <div style={{fontSize: 34, color: P.soft, marginTop: 8}}>Not counted: RBI / Government buybacks, issuer calls, defaults · repo ≠ sale</div>
                                                                        </InfoCard>
                                                                </Pop>


                                                                <Pop x={960} y={295} p={pWait('N085', 0)} q={out(S('N087'))} center>
                                                                        <InfoCard title="QUICK SUM · HTM 5%" tone="ink" w={1320} size={46}>
                                                                                Opening HTM = ₹12,000 cr · 5% limit = ?
                                                                        </InfoCard>
                                                                </Pop>
                                                                <SliceBar x={960} y={465} p={pWait('N085', 0)} q={out(S('N087'))} totalLabel="Opening HTM = ₹12,000 cr" sliceLabel={f >= S('N086') ? '₹600 cr' : '?'} />
                                                                <PauseCard top f={f} from={E('N085') - 6} to={H('N085') + 4} q="5% of ₹12,000 cr opening HTM?" timerFrom={E('N085')} timerFrames={by.N085.hold} />
                                                                <KeysStrip x={960} y={695} p={p('N086', 0)} q={out(S('N087'))} center parts={['12000 × 5 % = 600']} />


                                                                {/* N087–N089a: AFS, FVTPL, HFT & 3 speeds */}
                                                                <ThreeBuckets
                                                                        x={196}
                                                                        y={200}
                                                                        p={pWait('N087', 0)}
                                                                        q={out(S('N089a'))}
                                                                        labelsP={1}
                                                                        active={f < S('N088') ? 1 : 2}
                                                                        drawerGlow={glowOf(f, ['trading', 'daily'], S('N089'), E('N089'))}
                                                                />
                                                                <Pop x={960} y={585} p={pWait('N087', 0)} q={out(S('N088'))} center>
                                                                        <InfoCard title="BUCKET 2 · AFS" w={1480} size={38}>
                                                                                AFS: collect &amp; sell + SPPI · quarterly MTM → AFS-Reserve (in CET1; no dividend from unrealised gain)
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={960} y={585} p={pWait('N088', 0)} q={out(S('N089a'))} center>
                                                                        <InfoCard title="BUCKET 3 · FVTPL & HFT" w={1480} size={38}>
                                                                                FVTPL: residual (MFs, AIFs, InvITs, REITs, equity) · MTM → P&amp;L · HFT sub-category = daily MTM
                                                                        </InfoCard>
                                                                </Pop>
                                                                <DrawUnderline x={1150} y={712} w={500} p={Math.min(p('N089', 0), out(S('N089a')))} />


                                                                <Pop x={960} y={205} p={pWait('N089a', 0)} center>
                                                                        <InfoCard title="THREE SPEEDS" tone="ink" w={1480} size={44}>
                                                                                HTM cost · AFS quarterly → reserve · FVTPL → P&amp;L · HFT daily
                                                                        </InfoCard>
                                                                </Pop>
                                                                <ThreeSpeedsGauge x={960} y={445} p={pWait('N089a', 0)} />
                                                        </>
                                                )}
                                        </Scene>


                                        {/* Scene 13: Reclassification, InvIT/REIT, IFR & Ch 4 Check (N090–N098) */}
                                        <Scene a={S('N090')} b={S('N099')}>
                                                {(f) => (
                                                        <>
                                                                <Pop x={960} y={205} p={pWait('N090', 0)} q={out(S('N091'))} center>
                                                                        <InfoCard title="⚠ TRAP" tone="trap" w={1440} size={42}>
                                                                                &apos;Annual April shifting allowed&apos; <span style={{color: P.risk}}>✗</span> · Rare, needs Board + prior RBI DoS approval <span style={{color: P.ok}}>✓</span>
                                                                        </InfoCard>
                                                                </Pop>
                                                                <LockedDoors x={960} y={475} p={pWait('N090', 0)} q={out(S('N091'))} />


                                                                <Pop x={960} y={205} p={pWait('N091', 0)} q={out(S('N093'))} center>
                                                                        <InfoCard title="UPDATE 1 · INVIT / REIT" w={1480} size={44}>
                                                                                InvIT / REIT units: unquoted = declared NAV · no NAV ={' '}
                                                                                <HiBox p={tw(f, at('N091', 'rupee', 0.8), at('N091', 'rupee', 0.8) + 18)}>₹1</HiBox>
                                                                        </InfoCard>
                                                                </Pop>
                                                                <ValuationWaterfall x={960} y={485} p={pWait('N091', 0)} q={out(S('N093'))} />


                                                                <Pop x={960} y={220} p={pWait('N093', 0)} q={out(S('N096'))} center>
                                                                        <InfoCard title="⚠ TRAP · UPDATE 2" tone="trap" w={1480} size={42}>
                                                                                &apos;Commercial banks must hold 2% IFR&apos; <span style={{color: P.risk}}>✗</span> · IFR discontinued w.e.f. 18 May 2026 <span style={{color: P.ok}}>✓</span>
                                                                        </InfoCard>
                                                                </Pop>
                                                                <Pop x={960} y={460} p={p('N094', 0)} q={out(S('N095'))} center>
                                                                        <div style={{width: 1220, background: '#fff', border: `4px solid ${P.ink}`, borderRadius: 18, padding: '20px 30px', textAlign: 'center'}}>
                                                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 38, color: P.ink}}>Profit for the year</div>
                                                                                <svg width={1140} height={28} viewBox="0 0 1140 28" style={{display: 'block', margin: '8px auto'}}>
                                                                                        <line x1={40} y1={14} x2={1100} y2={14} stroke={P.ink} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p('N094a', 0)} />
                                                                                </svg>
                                                                                <div style={{fontFamily: FT.sans, fontWeight: 700, fontSize: 36, color: P.soft}}>
                                                                                        below the line → Statutory / General Reserve or P&amp;L balance
                                                                                </div>
                                                                        </div>
                                                                </Pop>
                                                                <Pop x={960} y={480} p={pWait('N095', 0)} q={out(S('N096'))} center>
                                                                        <InfoCard title="STILL KEEP IFR" w={1320} size={42}>
                                                                                IFR kept by: SFBs, PBs, UCBs, RCBs, RRBs (balance-sheet dates)
                                                                        </InfoCard>
                                                                </Pop>


                                                                {/* N096–N098: Ch 4 check (vertically centered) */}
                                                                <Pop x={960} y={465} p={pWait('N096', 0)} q={out(S('N097'))} center>
                                                                        <InfoCard title="CHECK 1" w={1280} size={46}>1. AFS quarterly MTM goes to ?</InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N096') - 6} to={H('N096') + 4} q="Where does AFS quarterly MTM go?" timerFrom={E('N096')} timerFrames={by.N096.hold} />


                                                                <Pop x={960} y={375} p={pWait('N097', 0)} center>
                                                                        <InfoCard title="CHECK 2" w={1320} size={44}>
                                                                                <div style={{color: P.ok}}>1. AFS-Reserve ✓</div>
                                                                                <div style={{marginTop: 12}}>2. Commercial bank IFR on 31 Dec 2026?</div>
                                                                        </InfoCard>
                                                                </Pop>
                                                                <PauseCard top f={f} from={E('N097') - 6} to={H('N097') + 4} q="Commercial bank IFR on 31 Dec 2026?" timerFrom={E('N097')} timerFrames={by.N097.hold} />
                                                                <Pop x={960} y={625} p={p('N098', 0)} center>
                                                                        <InfoCard tone="ok" w={1180} size={44}>No — discontinued 18 May 2026 <span style={{color: P.ok}}>✓</span></InfoCard>
                                                                </Pop>
                                                        </>
                                                )}
                                        </Scene>


                                        {/* ---------------- Close: Mixed check, Mind Map, Homework & Preview (N099–N106) ---------------- */}
                                        <Scene a={S('N099')} b={TOTAL}>
                                                {(f) => {
                                                        const twigs = [
                                                                at('N102', 'reasons', 0.1),
                                                                at('N102', 'control', 0.25),
                                                                at('N102', 'limits', 0.42),
                                                                at('N102', 'market', 0.58),
                                                                at('N102', 'capital', 0.76),
                                                                at('N102', 'classification', 0.9),
                                                        ];
                                                        let shown = 0;
                                                        let fromT = S('N102');
                                                        twigs.forEach((t, i) => {
                                                                if (f >= t - 4) {
                                                                        shown = i + 1;
                                                                        fromT = t - 4;
                                                                }
                                                        });
                                                        const focus: [number, number][] = [
                                                                [0, 75],
                                                                [-120, 40],
                                                                [120, 40],
                                                                [-120, -45],
                                                                [120, -45],
                                                                [0, -75],
                                                        ];
                                                        const litIdx = f >= S('N102') && shown > 0 ? shown - 1 : -1;
                                                        const ease = tw(f, fromT, fromT + 14);
                                                        const prevF: [number, number] = litIdx > 0 ? focus[litIdx - 1] : [0, 0];
                                                        const currF: [number, number] = litIdx >= 0 ? focus[litIdx] : [0, 0];
                                                        const mapTx = litIdx >= 0 ? prevF[0] + (currF[0] - prevF[0]) * ease : 0;
                                                        const mapTy = litIdx >= 0 ? prevF[1] + (currF[1] - prevF[1]) * ease : 0;
                                                        const mapScale = litIdx >= 0 ? 1 + 0.08 * tw(f, S('N102') - 4, S('N102') + 14) : 1;
                                                        const mapO = mapMoment(S('N101') + XF, S('N104'));
                                                        const byeO = tw(f, S('N106') + XF, S('N106') + XF + 20);
                                                        return (
                                                                <>
                                                                        {/* N099–N100: Mixed check (vertically centered) */}
                                                                        <Pop x={960} y={375} p={pWait('N099', 0)} q={out(S('N101'))} center>
                                                                                <InfoCard title="MIXED CHECK" w={1520} size={40}>
                                                                                        1. Forex: overnight breach · 2. Bonds: 8 % via 1 non-PD broker, no reason recorded · 3. Dealer confirms own deal
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <PauseCard top f={f} from={E('N099') - 6} to={H('N099') + 4} q="Which of these three are control failures?" timerFrom={E('N099')} timerFrames={by.N099.hold} />
                                                                        <Pop x={960} y={615} p={p('N100', 0)} q={out(S('N101'))} center>
                                                                                <InfoCard tone="ok" w={1060} size={46}>All 3 are control failures <span style={{color: P.ok}}>✓</span></InfoCard>
                                                                        </Pop>


                                                                        {/* N101–N102: Full-size Mind Map (scale 1) with gentle zoom toward lit branch */}
                                                                        <MapFrame o={mapO}>
                                                                                <GrowMap centre={MAP.centre} branches={MAP.branches} shown={f < S('N102') ? 0 : shown} newFrom={Math.max(0, shown - 1)} p={tw(f, fromT, fromT + 20)} lit={litIdx >= 0 ? litIdx : undefined} />
                                                                        </MapFrame>
                                                                        <PauseCard top f={f} from={E('N101') - 6} to={H('N101') + 4} q="Name the 6 Risk Control twigs" timerFrom={E('N101')} timerFrames={by.N101.hold} />


                                                                        {/* N104: Homework + fenced trading desk */}
                                                                        <Pop x={960} y={195} p={pWait('N104', 0)} q={out(S('N105'))} center>
                                                                                <InfoCard title="HOMEWORK" tone="ink" w={1320} size={46}>
                                                                                        BPV ₹3,00,000 · stop-loss ₹1.50 cr → bps to trigger?
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <TradingDesk x={593} y={395} s={0.78} p={pWait('N104', 0)} q={out(S('N105'))} screenText="Stop-loss: ₹1.50 cr" screenP={1} fenceP={1} />


                                                                        {/* N105: Preview + Exporter ↔ Bank */}
                                                                        <Pop x={960} y={205} p={pWait('N105', 0)} q={out(S('N106'))} center>
                                                                                <InfoCard title="NEXT CLASS" w={1440} size={44}>
                                                                                        Next class: exporter &amp; bank, same rupee, opposite sides → how do both lock today&apos;s rate?
                                                                                </InfoCard>
                                                                        </Pop>
                                                                        <ExporterBankArrow x={960} y={455} p={pWait('N105', 0)} q={out(S('N106'))} />


                                                                        {/* N106: Full mind map glows and fades */}
                                                                        <MapFrame o={byeO * (1 - tw(f, TOTAL - 36, TOTAL))} extra={<Tick x={1720} y={110} s={1.2} p={tw(f, S('N106') + XF + 10, S('N106') + XF + 34)} />}>
                                                                                <GrowMap centre={MAP.centre} branches={MAP.branches} shown={6} />
                                                                        </MapFrame>
                                                                </>
                                                        );
                                                }}
                                        </Scene>
                                </AbsoluteFill>
                        ) : null}
                        {!layer || layer === 'notes' ? <Notes f={f} /> : null}
                        {!layer || layer === 'caption' ? <Captions f={f} /> : null}
                        {!layer && voiceSrc ? <Audio src={staticFile(voiceSrc)} /> : null}
                </Root>
        );
};
