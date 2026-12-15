// Approval sheet for the reusable CAIIB BFM stage kit (1920 x 1080, 30 fps).
// Shows all 12 stage parts + chrome parts twice each (SHORT + LONG stress-test, 3.0 s per slot).
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {
        BigNumber,
        CalcStrip,
        Captions,
        CaseCard,
        ChecklistCard,
        CompareColumns,
        DealTable,
        Dock,
        ExamStamp,
        FlowDiagram,
        Frame,
        HeaderBand,
        KeyPill,
        LayerMode,
        MindMap,
        NoteLane,
        QuizCard,
        RateBoard,
        RateLadder,
        RulePill,
        STAGE_P,
        StageSlot,
        TitleCard,
        TrapTag,
} from './kit/stage';




const SLOT = 90; // 3.0 s per showcase card at 30 fps
export const KITSHEET_FRAMES = 24 * SLOT; // 2160 frames (72 s)




type SlotMeta = {
        label: string;
        note: string;
        caption: string;
        pause?: string;
};




const SLOTS: SlotMeta[] = [
        {label: 'TitleCard · SHORT', note: 'Clean opener', caption: 'Short title card with kicker and single headline.'},
        {label: 'TitleCard · LONG', note: 'Full lesson title', caption: 'Long title card with kicker, two-line heading, subtitle, and exam badge.'},
        {label: 'RateBoard · SHORT', note: 'Two-way quote', caption: 'Compact interbank screen with bid and ask rolling in cleanly.'},
        {label: 'RateBoard · LONG', note: 'Full counter board', caption: 'Five-row counter board with five-decimal rates and padded highlight rings.'},
        {label: 'RateLadder · SHORT', note: 'Three core rungs', caption: 'Short three-rung ladder showing market rate between TT rungs.'},
        {label: 'RateLadder · LONG', note: 'Five-row 5-dec ladder', caption: 'Five-row ladder with formulas and five-decimal rates fitting Zone 3 cleanly.'},
        {label: 'FlowDiagram · SHORT', note: 'In means buy', caption: 'Exporter brings dollars into the bank desk, so the bank buys.'},
        {label: 'FlowDiagram · LONG', note: 'Out means sell', caption: 'Father sends eighteen thousand dollars abroad; desk highlights OUT to SELL.'},
        {label: 'DealTable · SHORT', note: 'Three counter deals', caption: 'Short three-row deal table with tick and trap status badges.'},
        {label: 'DealTable · LONG', note: 'Six-row deal table', caption: 'Six-row deal table with mixed ticks, crosses, and trap badges fitting Zone 3.'},
        {label: 'CalcStrip · SHORT', note: 'One-step calc', caption: 'Short calculator strip with four keys and crisp gold result pill.'},
        {label: 'CalcStrip · LONG', note: '12-digit result', caption: 'Long expression with twelve-digit rupee result staying clear of the right border.'},
        {label: 'CaseCard · SHORT', note: 'Quick case', caption: 'Compact case card with coloured dollar amount and verdict.'},
        {label: 'CaseCard · LONG', note: 'Three-line exam case', caption: 'Three-line case card with coloured rupees, dollars, and maturity dates.'},
        {label: 'CompareColumns · SHORT', note: 'Two-way split', caption: 'Two-column comparison contrasting unpaid export bill with import bill.'},
        {label: 'CompareColumns · LONG', note: 'Three-way compare', caption: 'Three-column comparison across TT, Bill, and Forward contract rules.'},
        {label: 'QuizCard · SHORT', note: 'Short pause check', caption: 'Short quiz card holding the answer hidden until the pause timer ends.', pause: 'Which rate applies?'},
        {label: 'QuizCard · LONG', note: '50-char pause check', caption: 'Long four-option exam check with a fifty-character pause bar question.', pause: 'Which rate undoes an unpaid export bill on day 30?'},
        {label: 'ChecklistCard · SHORT', note: 'Three checks', caption: 'Short three-item checklist ticking off rules one by one.'},
        {label: 'ChecklistCard · LONG', note: 'Five exam checks', caption: 'Five-item exam checklist scaling cleanly without clipping Zone 3.'},
        {label: 'MindMap · SHORT', note: 'Recall slots', caption: 'Airy closing recall map before answers are revealed.'},
        {label: 'MindMap · LONG', note: 'Full 4-branch map', caption: 'Completed four-branch recall map with all four rules filled from memory.'},
        {label: 'BigNumber · SHORT', note: 'Hero figure', caption: 'Single 140 px hero rate with concise label above.'},
        {label: 'BigNumber · LONG', note: '12-digit hero total', caption: 'Large twelve-digit rupee total scaling smoothly without clipping.'},
];




export const KitSheet: React.FC<{layer?: LayerMode}> = ({layer = 'all'}) => {
        const f = useCurrentFrame();
        const idx = Math.min(SLOTS.length - 1, Math.floor(f / SLOT));
        const meta = SLOTS[idx];
        const slotStart = idx * SLOT;
        const s = (i: number) => i * SLOT;
        const e = (i: number) => (i + 1) * SLOT;
        const b3 = (i: number) => [s(i) + 12, s(i) + 38, s(i) + 64];




        const notes = SLOTS.map((m, i) => ({
                from: s(i),
                to: e(i),
                text: m.note,
                color: i % 2 === 0 ? STAGE_P.gold : STAGE_P.blue,
        }));




        const pauses = SLOTS.map((m, i) =>
                m.pause
                        ? {
                                        from: s(i) + 6,
                                        to: s(i) + 54,
                                        timerFrom: s(i) + 6,
                                        timerFrames: 48,
                                        question: m.pause,
                                }
                        : null,
        ).filter((x): x is NonNullable<typeof x> => x !== null);




        return (
                <Frame
                        layer={layer}
                        header={
                                <HeaderBand
                                        lesson="CAIIB KIT SHEET"
                                        totalFrames={KITSHEET_FRAMES}
                                        partLabel={meta.label}
                                        f={f}
                                />
                        }
                        notes={<NoteLane notes={notes} pauses={pauses} f={f} />}
                        dock={
                                <Dock>
                                        {idx % 2 === 0 ? (
                                                <>
                                                        <ExamStamp at={slotStart} f={f}>7 recent cycles</ExamStamp>
                                                        <RulePill at={slotStart + 10} f={f}>In = Buy · Out = Sell</RulePill>
                                                </>
                                        ) : (
                                                <>
                                                        <TrapTag at={slotStart} f={f}>Watch the bank side</TrapTag>
                                                        <KeyPill at={slotStart + 10} f={f}>TT sits next to market</KeyPill>
                                                </>
                                        )}
                                </Dock>
                        }
                        caption={
                                <Captions
                                        sampleText={meta.caption}
                                        sampleStart={slotStart}
                                        sampleDur={SLOT}
                                        f={f}
                                />
                        }
                        scene={
                                <>
                                        {/* 0: TitleCard SHORT */}
                                        <StageSlot from={s(0)} to={e(0)} f={f}>
                                                <TitleCard kicker="MODULE A · CLASS 2" title="Merchant Forex Rates" beats={b3(0)} f={f} />
                                        </StageSlot>




                                        {/* 1: TitleCard LONG */}
                                        <StageSlot from={s(1)} to={e(1)} f={f}>
                                                <TitleCard
                                                        kicker="CAIIB · BANK FINANCIAL MANAGEMENT · MODULE A"
                                                        title="TT Buying, TT Selling, Bill Rates & Unpaid Export Traps"
                                                        subtitle="Four merchant rates from one interbank quote — bank side only"
                                                        badge="ASKED IN 7 RECENT CYCLES"
                                                        beats={b3(1)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 2: RateBoard SHORT */}
                                        <StageSlot from={s(2)} to={e(2)} f={f}>
                                                <RateBoard
                                                        title="INTERBANK USD / INR"
                                                        subtitle="DIRECT QUOTE"
                                                        rows={[
                                                                {id: 'bid', label: 'BID (Buy)', value: '85.4000', tone: 'buy', at: s(2) + 8},
                                                                {id: 'ask', label: 'ASK (Sell)', value: '85.4200', tone: 'sell', at: s(2) + 28},
                                                        ]}
                                                        highlightId={f >= s(2) + 46 ? 'ask' : 'bid'}
                                                        beats={b3(2)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 3: RateBoard LONG */}
                                        <StageSlot from={s(3)} to={e(3)} f={f}>
                                                <RateBoard
                                                        title="BRANCH FOREX COUNTER BOARD"
                                                        subtitle="USD / INR · 5 DEC"
                                                        rows={[
                                                                {id: 'bs', label: 'Bill Selling', value: '85.63368', tone: 'sell', tag: 'OUT', at: s(3) + 6},
                                                                {id: 'tts', label: 'TT Selling', value: '85.50542', tone: 'sell', tag: 'OUT', at: s(3) + 18},
                                                                {id: 'mkt', label: 'Interbank Mid', value: '85.41000', tone: 'blue', tag: 'MKT', at: s(3) + 30},
                                                                {id: 'ttb', label: 'TT Buying', value: '85.35730', tone: 'buy', tag: 'IN', at: s(3) + 42},
                                                                {id: 'bb', label: 'Bill Buying', value: '85.27190', tone: 'buy', tag: 'IN', at: s(3) + 54},
                                                        ]}
                                                        ringIds={f >= s(3) + 58 ? ['bs', 'bb'] : ['tts']}
                                                        beats={b3(3)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 4: RateLadder SHORT */}
                                        <StageSlot from={s(4)} to={e(4)} f={f}>
                                                <RateLadder
                                                        title="CORE LADDER"
                                                        rungs={[
                                                                {id: 'tts', label: 'TT Selling', value: '85.5054', tone: 'sell', at: s(4) + 8, activeAt: s(4) + 20},
                                                                {id: 'mkt', label: 'Interbank', value: '85.40 / 85.42', tone: 'blue', at: s(4) + 24, activeAt: s(4) + 40},
                                                                {id: 'ttb', label: 'TT Buying', value: '85.3573', tone: 'buy', at: s(4) + 40, activeAt: s(4) + 60},
                                                        ]}
                                                        beats={b3(4)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 5: RateLadder LONG (5-row ladder with 5-decimal rates) */}
                                        <StageSlot from={s(5)} to={e(5)} f={f}>
                                                <RateLadder
                                                        title="FIVE-RUNG MERCHANT LADDER (5-DECIMAL)"
                                                        rungs={[
                                                                {id: 'bs', label: 'Bill Selling', formula: 'TT Sell + 0.15%', value: '85.63368', tone: 'sell', at: s(5) + 4, activeAt: s(5) + 62},
                                                                {id: 'tts', label: 'TT Selling', formula: 'Ask + 0.10%', value: '85.50542', tone: 'sell', at: s(5) + 14, activeAt: s(5) + 46},
                                                                {id: 'mkt', label: 'Market Quote', formula: 'Bid / Ask', value: '85.40 / 85.42', tone: 'blue', at: s(5) + 24, activeAt: s(5) + 30},
                                                                {id: 'ttb', label: 'TT Buying', formula: 'Bid - 0.05%', value: '85.35730', tone: 'buy', at: s(5) + 34, activeAt: s(5) + 52},
                                                                {id: 'bb', label: 'Bill Buying', formula: 'Bid - 0.15%', value: '85.27190', tone: 'buy', at: s(5) + 44, activeAt: s(5) + 68},
                                                        ]}
                                                        beats={b3(5)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 6: FlowDiagram SHORT */}
                                        <StageSlot from={s(6)} to={e(6)} f={f}>
                                                <FlowDiagram
                                                        leftLabel="Exporter"
                                                        rightLabel="Foreign Buyer"
                                                        direction="in"
                                                        verdict="BANK BUYS"
                                                        verdictAt={s(6) + 30}
                                                        beats={b3(6)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 7: FlowDiagram LONG */}
                                        <StageSlot from={s(7)} to={e(7)} f={f}>
                                                <FlowDiagram
                                                        title="OUTWARD REMITTANCE · BANK SIDE ONLY"
                                                        leftLabel="Father (Customer)"
                                                        centerLabel="FOREX DESK"
                                                        rightLabel="Foreign University"
                                                        direction="out"
                                                        amount="$18,000 USD OUT"
                                                        verdict="OUT -> TT SELLING · 85.5054"
                                                        verdictAt={s(7) + 34}
                                                        beats={b3(7)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 8: DealTable SHORT */}
                                        <StageSlot from={s(8)} to={e(8)} f={f}>
                                                <DealTable
                                                        title="QUICK DEAL CHECK"
                                                        rows={[
                                                                {deal: 'Inward remittance', rate: 'TT Buying', status: 'tick', at: s(8) + 8},
                                                                {deal: 'Export bill bought', rate: 'Bill Buying', status: 'tick', at: s(8) + 28},
                                                                {deal: 'Export bill on collection', rate: 'TT Buying', status: 'trap', at: s(8) + 48},
                                                        ]}
                                                        beats={b3(8)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 9: DealTable LONG (6-row deal table) */}
                                        <StageSlot from={s(9)} to={e(9)} f={f}>
                                                <DealTable
                                                        title="SIX-DEAL COUNTER TABLE"
                                                        rows={[
                                                                {deal: '1. Inward wire in Nostro', rate: 'TT Buying', status: 'tick', at: s(9) + 4},
                                                                {deal: '2. Outward tuition remittance', rate: 'TT Selling', status: 'tick', at: s(9) + 14},
                                                                {deal: '3. Export bill purchased today', rate: 'Bill Buying', status: 'tick', at: s(9) + 24},
                                                                {deal: '4. Export bill on collection', rate: 'TT Buying', status: 'trap', at: s(9) + 34},
                                                                {deal: '5. Retiring an import bill', rate: 'Bill Selling', status: 'tick', at: s(9) + 44},
                                                                {deal: '6. Unpaid export bill crystallised', rate: 'TT Selling', status: 'cross', at: s(9) + 54},
                                                        ]}
                                                        beats={b3(9)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 10: CalcStrip SHORT */}
                                        <StageSlot from={s(10)} to={e(10)} f={f}>
                                                <CalcStrip
                                                        title="TT BUYING"
                                                        keys={[
                                                                {label: '85.40', tone: 'num', at: s(10) + 8},
                                                                {label: 'x', tone: 'op', at: s(10) + 20},
                                                                {label: '0.9995', tone: 'num', at: s(10) + 32},
                                                                {label: '=', tone: 'eq', at: s(10) + 44},
                                                                {label: '85.3573', tone: 'result', at: s(10) + 56},
                                                        ]}
                                                        beats={b3(10)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 11: CalcStrip LONG (12-digit result) */}
                                        <StageSlot from={s(11)} to={e(11)} f={f}>
                                                <CalcStrip
                                                        title="IMPORT BILL TOTAL · 12-DIGIT RESULT"
                                                        keys={[
                                                                {label: '25,000', tone: 'num', at: s(11) + 6},
                                                                {label: 'x', tone: 'op', at: s(11) + 18},
                                                                {label: '84.9365', tone: 'num', at: s(11) + 30},
                                                                {label: '=', tone: 'eq', at: s(11) + 42},
                                                                {label: 'INR 21,23,412.50', tone: 'result', at: s(11) + 54},
                                                        ]}
                                                        footnote="Keep 4 decimals until the final rupee total"
                                                        footnoteAt={s(11) + 64}
                                                        beats={b3(11)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 12: CaseCard SHORT */}
                                        <StageSlot from={s(12)} to={e(12)} f={f}>
                                                <CaseCard
                                                        kicker="COUNTER CASE"
                                                        lines={[
                                                                {
                                                                        parts: [
                                                                                {text: 'Father sends ', tone: 'plain'},
                                                                                {text: '$18,000', tone: 'usd'},
                                                                                {text: ' abroad today.', tone: 'plain'},
                                                                        ],
                                                                },
                                                        ]}
                                                        summary="Dollars leave the bank -> TT Selling"
                                                        summaryAt={s(12) + 36}
                                                        beats={b3(12)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 13: CaseCard LONG (3-line case with INR / USD / dates) */}
                                        <StageSlot from={s(13)} to={e(13)} f={f}>
                                                <CaseCard
                                                        kicker="EXAM CASE · IMPORT BILL RETIREMENT"
                                                        lines={[
                                                                {
                                                                        parts: [
                                                                                {text: 'On ', tone: 'plain'},
                                                                                {text: '14 Oct 2026', tone: 'date'},
                                                                                {text: ', importer retires ', tone: 'plain'},
                                                                                {text: '$25,000', tone: 'usd'},
                                                                                {text: ' bill.', tone: 'plain'},
                                                                        ],
                                                                },
                                                                {
                                                                        parts: [
                                                                                {text: 'Ask ', tone: 'plain'},
                                                                                {text: '84.6400', tone: 'inr'},
                                                                                {text: ' · TT +0.15% · Bill +0.20% on TT.', tone: 'plain'},
                                                                        ],
                                                                        at: s(13) + 22,
                                                                },
                                                                {
                                                                        parts: [
                                                                                {text: 'Due ', tone: 'plain'},
                                                                                {text: '30 Nov 2026', tone: 'date'},
                                                                                {text: ' -> Payable ', tone: 'plain'},
                                                                                {text: 'INR 21,23,412.50', tone: 'inr'},
                                                                                {text: '.', tone: 'plain'},
                                                                        ],
                                                                        at: s(13) + 44,
                                                                },
                                                        ]}
                                                        beats={b3(13)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 14: CompareColumns SHORT */}
                                        <StageSlot from={s(14)} to={e(14)} f={f}>
                                                <CompareColumns
                                                        title="UNPAID EXPORT vs UNPAID IMPORT"
                                                        columns={[
                                                                {
                                                                        heading: 'Unpaid Export Bill',
                                                                        tone: 'sell',
                                                                        items: [
                                                                                {text: 'Bank bought $ earlier'},
                                                                                {text: 'Now reverses -> sells $', at: s(14) + 24},
                                                                        ],
                                                                        footer: 'TT Selling',
                                                                        footerAt: s(14) + 44,
                                                                },
                                                                {
                                                                        heading: 'Unpaid Import Bill',
                                                                        tone: 'violet',
                                                                        items: [
                                                                                {text: 'Bank pays foreign bank'},
                                                                                {text: 'Not an undo -> bill out', at: s(14) + 24},
                                                                        ],
                                                                        footer: 'Bill Selling',
                                                                        footerAt: s(14) + 44,
                                                                },
                                                        ]}
                                                        beats={b3(14)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 15: CompareColumns LONG (3 columns) */}
                                        <StageSlot from={s(15)} to={e(15)} f={f}>
                                                <CompareColumns
                                                        title="THREE RATE FAMILIES"
                                                        columns={[
                                                                {
                                                                        heading: 'TT Rates',
                                                                        tone: 'blue',
                                                                        items: [
                                                                                {text: 'No wait time'},
                                                                                {text: 'Same-day value', at: s(15) + 20},
                                                                        ],
                                                                        footer: 'Closest to Mkt',
                                                                },
                                                                {
                                                                        heading: 'Bill Rates',
                                                                        tone: 'gold',
                                                                        items: [
                                                                                {text: 'Docs + wait'},
                                                                                {text: 'Extra margin', at: s(15) + 20},
                                                                        ],
                                                                        footer: 'Outer Rungs',
                                                                },
                                                                {
                                                                        heading: 'Cancellations',
                                                                        tone: 'sell',
                                                                        items: [
                                                                                {text: 'Flip the side'},
                                                                                {text: 'Always TT rung', at: s(15) + 20},
                                                                        ],
                                                                        footer: 'Opposite TT',
                                                                },
                                                        ]}
                                                        beats={b3(15)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 16: QuizCard SHORT (answer hidden until holdEnd = s(16) + 54) */}
                                        <StageSlot from={s(16)} to={e(16)} f={f}>
                                                <QuizCard
                                                        kicker="QUICK CHECK"
                                                        question="Exporter brings dollars into the bank. Buying or selling?"
                                                        answer="BUYING RATE (Dollars come IN)"
                                                        holdEnd={s(16) + 54}
                                                        beats={b3(16)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 17: QuizCard LONG (4 options + holdEnd = s(17) + 54) */}
                                        <StageSlot from={s(17)} to={e(17)} f={f}>
                                                <QuizCard
                                                        kicker="PAST EXAM · WATCH NOT"
                                                        question="Which of these statements is NOT correct?"
                                                        options={[
                                                                {label: 'A', text: 'Collection bill uses TT Buying', at: s(17) + 6},
                                                                {label: 'B', text: 'Bill Selling builds on TT Selling', at: s(17) + 14},
                                                                {label: 'C', text: 'Bill Selling builds on Interbank Ask', correct: true, at: s(17) + 22},
                                                                {label: 'D', text: 'Cancelled export forward uses TT Selling', at: s(17) + 30},
                                                        ]}
                                                        answer="C — Bill Selling is built on TT Selling, NOT Ask"
                                                        holdEnd={s(17) + 54}
                                                        beats={b3(17)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 18: ChecklistCard SHORT */}
                                        <StageSlot from={s(18)} to={e(18)} f={f}>
                                                <ChecklistCard
                                                        title="THREE-STEP COUNTER CHECK"
                                                        items={[
                                                                {text: '1. Bank side: IN or OUT?', checkedAt: s(18) + 20},
                                                                {text: '2. Timing: TT or Bill?', at: s(18) + 24, checkedAt: s(18) + 44},
                                                                {text: '3. Undo? Flip on TT rung.', at: s(18) + 48, checkedAt: s(18) + 66},
                                                        ]}
                                                        beats={b3(18)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 19: ChecklistCard LONG */}
                                        <StageSlot from={s(19)} to={e(19)} f={f}>
                                                <ChecklistCard
                                                        title="EXAM CALCULATION CHECKLIST"
                                                        items={[
                                                                {text: 'Pick Bid for Buying, Ask for Selling', checkedAt: s(19) + 14},
                                                                {text: 'Subtract margin on Buying, add on Selling', at: s(19) + 16, checkedAt: s(19) + 28},
                                                                {text: 'Build Bill Selling on top of TT Selling', at: s(19) + 30, checkedAt: s(19) + 44},
                                                                {text: 'Keep 4 decimals until the final rupee total', at: s(19) + 46, checkedAt: s(19) + 60},
                                                                {text: 'Check if a forward contract overrides', at: s(19) + 62, checkedAt: s(19) + 74},
                                                        ]}
                                                        beats={b3(19)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 20: MindMap SHORT (slots hidden before revealAt) */}
                                        <StageSlot from={s(20)} to={e(20)} f={f}>
                                                <MindMap
                                                        center="MERCHANT RATES"
                                                        branches={[
                                                                {label: 'Side', detail: 'IN = Buy · OUT = Sell', tone: 'buy', revealAt: s(20) + 30},
                                                                {label: 'Rung', detail: 'Same-day = TT · Wait = Bill', tone: 'blue', revealAt: s(20) + 55},
                                                                {label: 'Undo', detail: 'Flip side on TT rung', tone: 'sell', revealAt: s(20) + 999},
                                                                {label: 'Trap', detail: 'Unpaid import = Bill Selling', tone: 'violet', revealAt: s(20) + 999},
                                                        ]}
                                                        beats={b3(20)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 21: MindMap LONG (all 4 filled) */}
                                        <StageSlot from={s(21)} to={e(21)} f={f}>
                                                <MindMap
                                                        center="A01 · FOUR-RATE MAP"
                                                        branches={[
                                                                {label: 'Bank Side', detail: 'IN = Buy Low · OUT = Sell High', tone: 'buy', revealAt: s(21) + 6},
                                                                {label: 'Five Rungs', detail: 'TT near Market · Bill outside', tone: 'blue', revealAt: s(21) + 22},
                                                                {label: 'Undo Rule', detail: 'Cancel / Unpaid Export -> Opp TT', tone: 'sell', revealAt: s(21) + 38},
                                                                {label: 'Exam Trap', detail: 'Unpaid Import -> Bill Selling', tone: 'violet', revealAt: s(21) + 54},
                                                        ]}
                                                        beats={b3(21)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 22: BigNumber SHORT */}
                                        <StageSlot from={s(22)} to={e(22)} f={f}>
                                                <BigNumber
                                                        label="TT SELLING RATE"
                                                        value="85.5054"
                                                        sublabel="Ask 85.42 + 0.10%"
                                                        tone="sell"
                                                        beats={b3(22)}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* 23: BigNumber LONG (12-digit rupee total) */}
                                        <StageSlot from={s(23)} to={e(23)} f={f}>
                                                <BigNumber
                                                        label="TOTAL PAYABLE · $25,000 IMPORT BILL"
                                                        value="INR 21,23,412.50"
                                                        sublabel="25,000 x 84.9365 (Bill Selling on TT Selling)"
                                                        tone="gold"
                                                        beats={b3(23)}
                                                        f={f}
                                                />
                                        </StageSlot>
                                </>
                        }
                />
        );
};