// CAIIB BFM · Module A · Class 2 (A01): Merchant Forex Rates (r5 — built on ./kit/stage)
// Content, beats, CAP rules, PAUSES (44 holds), and scene order only; all layout comes from ./kit/stage.
import React from 'react';
import {Audio, staticFile, useCurrentFrame} from 'remotion';
import tl from './a01_lines.json';
import {
        BigNumber,
        CalcStrip,
        Captions,
        CaseCard,
        ChapterMark,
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
        NoteItem,
        NoteLane,
        PauseSpec,
        QuizCard,
        RateBoard,
        RateLadder,
        RulePill,
        STAGE_P,
        SplitStage,
        StageSlot,
        Timeline,
        TitleCard,
        TrapTag,
        XF,
        makeFlow,
} from './kit/stage';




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
const {LS, TOTAL, by, S, E, H, SENT} = FL;
export const A01_FRAMES = TOTAL;




// All 44 holds with Zone 2 PauseBar questions
const RAW_PAUSES: {id: string; q: string}[] = [
        {id: 'N004a', q: "Exporter's $40,000: IN or OUT?"},
        {id: 'N005', q: 'Father ($18,000): higher or lower rate?'},
        {id: 'N016', q: '$2,500 sent home: bank buying or selling?'},
        {id: 'N017', q: '$5,000 abroad: bank buying or selling?'},
        {id: 'N018', q: 'Importer pays supplier: buying or selling?'},
        {id: 'N023', q: "85.40 / 85.42: which is bank's buying price?"},
        {id: 'N032', q: 'Notice the 5 rungs: 4 on customer board'},
        {id: 'N033', q: 'Name 5 rungs top to bottom — highest?'},
        {id: 'N035', q: 'Note the margins & get your calculator'},
        {id: 'N036', q: 'Press: 85.42 x 1.001 ='},
        {id: 'N038', q: 'Press: 85.40 x 0.9995 ='},
        {id: 'N039', q: 'Bill buying = 85.40 x ? (15s)'},
        {id: 'N042', q: 'Press: 85.50542 x 1.0015 ='},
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
        {id: 'N075a', q: 'Compute: 18,000 x 85.5054 = ?'},
        {id: 'N076', q: '$40,000 bill bought: which rate?'},
        {id: 'N076a', q: 'Compute: 40,000 x 85.2719 = ?'},
        {id: 'N076e', q: 'Step 1: which side and which rung?'},
        {id: 'N076g', q: 'Step 2: press 84.64 x 1.0015 ='},
        {id: 'N076i', q: 'Step 3: press x 1.002 = (round 4 dec)'},
        {id: 'N076k', q: 'Step 4: press 25000 x 84.9365 ='},
        {id: 'N076n', q: 'Q1: Which is NOT correct (A, B, C, or D)?'},
        {id: 'N076p', q: 'Q2: Statements 1, 2, 3 — which are correct?'},
        {id: 'N076r', q: 'Q3: Exporter forward cancelled on due date?'},
        {id: 'N076t', q: 'Q4: 84.60 / 84.64 · TT buy -0.05% · $10,000 → ?'},
        {id: 'N076v', q: 'Q5: Bill negotiated today, $ later → rate?'},
        {id: 'N076x', q: 'Q6: 0.20% margin → multiply TT selling by ?'},
        {id: 'N077', q: 'Step 1: what do you ask first at any counter?'},
        {id: 'N078', q: 'Step 2: how do you choose TT vs bill?'},
        {id: 'N079', q: 'Step 3: importer cancels forward on due date?'},
];




const PAUSES: PauseSpec[] = RAW_PAUSES.map((p) => ({
        from: E(p.id) - 4,
        to: H(p.id) + 4,
        timerFrom: E(p.id),
        timerFrames: by[p.id].hold,
        question: p.q,
}));




// Concise <= 4-word handwritten teacher notes for Zone 2 (automatically yield to PauseBar)
const RAW_NOTES: [string, string, string, string?][] = [
        ['N001', 'N002', 'Bank side only'],
        ['N003', 'N007', 'Four board rates'],
        ['N008', 'N010', 'In = Buy', STAGE_P.buy],
        ['N011', 'N015', 'Buy low, sell high', STAGE_P.gold],
        ['N016', 'N020', 'Check the flow'],
        ['N021', 'N027', 'Bid vs Ask spread', STAGE_P.blue],
        ['N028', 'N034', 'Five-rung ladder', STAGE_P.gold],
        ['N035', 'N038', 'TT hugs market'],
        ['N039', 'N040', 'Bill buy off bid', STAGE_P.buy],
        ['N041', 'N043', 'Bill sell on TT', STAGE_P.sell],
        ['N044', 'N049a', 'Bank sets margin', STAGE_P.blue],
        ['N051', 'N060', 'Five counter deals'],
        ['N061', 'N061', 'Contract beats board', STAGE_P.gold],
        ['N062', 'N066', 'Undo → TT Selling', STAGE_P.sell],
        ['N067', 'N068', 'Flip on TT rung', STAGE_P.violet],
        ['N069', 'N070', 'LC trap: no flip', STAGE_P.violet],
        ['N071', 'N074', 'Three quick calls'],
        ['N075', 'N076b', 'Back to counter', STAGE_P.gold],
        ['N076c', 'N076l', 'Four-step exam sum', STAGE_P.blue],
        ['N076m', 'N076y', 'Six past questions', STAGE_P.gold],
        ['N077', 'N080a', 'Build from memory', STAGE_P.buy],
        ['N082', 'N083', 'Next: Nostro account', STAGE_P.blue],
];




const NOTES: NoteItem[] = RAW_NOTES.map(([a, b, text, color]) => ({
        from: S(a),
        to: H(b),
        text,
        color,
}));




// Generates beats on every sentence start plus 3.5 s (105 f) subdivisions on long sentences
const beatsFor = (fromId: string, toId: string): number[] => {
        const a = S(fromId);
        const b = H(toId);
        const out: number[] = [];
        for (const ln of LS) {
                if (ln.start + ln.dur < a || ln.start > b) continue;
                const sents = SENT[ln.id] ?? [ln.start];
                for (let i = 0; i < sents.length; i++) {
                        const s0 = sents[i];
                        const s1 = i + 1 < sents.length ? sents[i + 1] : ln.start + ln.dur;
                        out.push(s0);
                        for (let t = s0 + 105; t < s1 - 30; t += 105) {
                                out.push(t);
                        }
                }
        }
        return out;
};




const CHAPTERS: ChapterMark[] = [
        {from: S('N003'), n: 1, title: 'Bank Side: In vs Out'},
        {from: S('N021'), n: 2, title: 'Interbank & Five Rungs'},
        {from: S('N035'), n: 3, title: 'Build the Four Rates'},
        {from: S('N051'), n: 4, title: 'Counter Deals & Traps'},
        {from: S('N075'), n: 5, title: 'Exam Sums & Recall'},
];
const CHAPTER_STARTS = CHAPTERS.map((c) => c.from);




export const A01: React.FC<{layer?: LayerMode}> = ({layer = 'all'}) => {
        const f = useCurrentFrame();
        const blueMix = f >= S('N077') ? 1 : 0;




        return (
                <Frame
                        layer={layer}
                        blueMix={blueMix}
                        header={
                                <HeaderBand
                                        lesson="MODULE A · CLASS 2"
                                        totalFrames={TOTAL}
                                        chapterStarts={CHAPTER_STARTS}
                                        chapters={CHAPTERS}
                                        f={f}
                                />
                        }
                        notes={<NoteLane notes={NOTES} pauses={PAUSES} f={f} />}
                        dock={
                                <Dock>
                                        {f < S('N008') && (
                                                <>
                                                        <ExamStamp at={S('N001')} until={S('N008') - XF} f={f}>7 recent cycles</ExamStamp>
                                                        <RulePill at={S('N003')} until={S('N008') - XF} f={f}>Board = Bank Price</RulePill>
                                                </>
                                        )}
                                        {f >= S('N008') && f < S('N021') && (
                                                <>
                                                        <RulePill at={S('N008')} until={S('N021') - XF} f={f}>IN = Buy · OUT = Sell</RulePill>
                                                        <KeyPill at={S('N011')} until={S('N021') - XF} f={f}>Buy Low · Sell High</KeyPill>
                                                </>
                                        )}
                                        {f >= S('N021') && f < S('N035') && (
                                                <>
                                                        <RulePill at={S('N024')} until={S('N035') - XF} f={f}>Spread = Ask - Bid</RulePill>
                                                        <KeyPill at={S('N027')} until={S('N035') - XF} f={f}>Bank sets own margin</KeyPill>
                                                </>
                                        )}
                                        {f >= S('N035') && f < S('N051') && (
                                                <>
                                                        <TrapTag at={S('N041')} until={S('N051') - XF} f={f}>Bill Sell builds on TT Sell</TrapTag>
                                                        <KeyPill at={S('N037')} until={S('N051') - XF} f={f}>Keep 4 decimals</KeyPill>
                                                </>
                                        )}
                                        {f >= S('N051') && f < S('N062') && (
                                                <>
                                                        <TrapTag at={S('N057')} until={S('N062') - XF} f={f}>Collection bill → TT Buying</TrapTag>
                                                        <RulePill at={S('N061')} until={S('N062') - XF} f={f}>Forward overrides board</RulePill>
                                                </>
                                        )}
                                        {f >= S('N062') && f < S('N075') && (
                                                <>
                                                        <RulePill at={S('N068')} until={S('N075') - XF} f={f}>Undo → Flip on TT</RulePill>
                                                        <TrapTag at={S('N069')} until={S('N075') - XF} f={f}>Unpaid import → Bill Sell</TrapTag>
                                                </>
                                        )}
                                        {f >= S('N075') && f < S('N077') && (
                                                <>
                                                        <ExamStamp at={S('N076c')} until={S('N077') - XF} f={f}>Exam-style numerical</ExamStamp>
                                                        <KeyPill at={S('N076m')} until={S('N077') - XF} f={f}>6 past-paper drills</KeyPill>
                                                </>
                                        )}
                                        {f >= S('N077') && f < S('N082') && (
                                                <KeyPill at={S('N077')} until={S('N082') - XF} f={f}>Say each rule before reveal</KeyPill>
                                        )}
                                </Dock>
                        }
                        caption={<Captions lines={LS} capFix={CAP} blueMix={blueMix} f={f} />}
                        scene={
                                <>
                                        {/* Audio track */}
                                        {layer === 'all' && tl.voice ? <Audio src={staticFile(tl.voice as string)} /> : null}




                                        {/* S1 (N001-N002): Opening Title */}
                                        <StageSlot from={S('N001')} to={S('N003')} f={f}>
                                                <TitleCard
                                                        kicker="CAIIB · BFM · MODULE A · CLASS 2"
                                                        title="Merchant Forex Rates"
                                                        subtitle="Whose price is on the counter board?"
                                                        badge="ASKED IN 7 RECENT CYCLES"
                                                        beats={beatsFor('N001', 'N002')}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* S2 (N003-N007): Monday Morning Board + Two Customers */}
                                        <StageSlot from={S('N003')} to={S('N008')} f={f}>
                                                <SplitStage
                                                        ratio="1.1fr 0.9fr"
                                                        left={
                                                                <RateBoard
                                                                        title="MONDAY COUNTER BOARD"
                                                                        subtitle="USD / INR"
                                                                        rows={[
                                                                                {id: 'bs', label: 'Bill Selling', value: '85.6337', tone: 'sell', at: S('N003')},
                                                                                {id: 'tts', label: 'TT Selling', value: '85.5054', tone: 'sell', at: S('N003') + 18},
                                                                                {id: 'ttb', label: 'TT Buying', value: '85.3573', tone: 'buy', at: S('N003') + 36},
                                                                                {id: 'bb', label: 'Bill Buying', value: '85.2719', tone: 'buy', at: S('N003') + 54},
                                                                        ]}
                                                                        ringIds={f >= H('N005') ? ['tts', 'bs'] : []}
                                                                        beats={beatsFor('N003', 'N007')}
                                                                        f={f}
                                                                />
                                                        }
                                                        right={
                                                                <CaseCard
                                                                        kicker="TWO CUSTOMERS"
                                                                        lines={[
                                                                                {
                                                                                        parts: [
                                                                                                {text: 'Father: sends ', tone: 'plain'},
                                                                                                {text: '$18,000', tone: 'usd'},
                                                                                                {text: ' abroad', tone: 'plain'},
                                                                                        ],
                                                                                },
                                                                                {
                                                                                        parts: [
                                                                                                {text: 'Exporter: ', tone: 'plain'},
                                                                                                {text: '$40,000', tone: 'usd'},
                                                                                                {text: ' export bill', tone: 'plain'},
                                                                                        ],
                                                                                        at: S('N004') + 60,
                                                                                },
                                                                        ]}
                                                                        summary={f >= H('N005') ? 'Think from the BANK side!' : undefined}
                                                                        summaryAt={H('N005')}
                                                                        beats={beatsFor('N003', 'N007')}
                                                                        f={f}
                                                                />
                                                        }
                                                />
                                        </StageSlot>




                                        {/* S3 (N008-N015): Bank Perspective IN = BUY / OUT = SELL */}
                                        <StageSlot from={S('N008')} to={S('N016')} f={f}>
                                                <FlowDiagram
                                                        title={f >= S('N014') ? 'EXPORTER · $40,000 IN' : 'FATHER · $18,000 OUT'}
                                                        leftLabel={f >= S('N014') ? 'Exporter' : 'Father'}
                                                        centerLabel="BANK DESK"
                                                        rightLabel={f >= S('N014') ? 'Foreign Buyer' : 'University'}
                                                        direction={f >= S('N014') ? 'in' : 'out'}
                                                        amount={f >= S('N014') ? '$40,000 → IN' : '$18,000 → OUT'}
                                                        verdict={f >= S('N014') ? 'IN → BANK BUYS (LOWER)' : 'OUT → BANK SELLS (HIGHER)'}
                                                        verdictAt={S('N010')}
                                                        beats={beatsFor('N008', 'N015')}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* S4 (N016-N020): Three Quick In/Out Checks (answers strictly after holds) */}
                                        <StageSlot from={S('N016')} to={S('N017') + 120} f={f}>
                                                <QuizCard
                                                        kicker="QUICK CHECK 1 OF 3"
                                                        question="A family receives $2,500 sent home from abroad. Buying or selling?"
                                                        answer="BUYING RATE — dollars come IN to the bank"
                                                        holdEnd={H('N016')}
                                                        beats={beatsFor('N016', 'N016')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N017') + 120} to={S('N018') + 120} f={f}>
                                                <QuizCard
                                                        kicker="QUICK CHECK 2 OF 3"
                                                        question="A customer sends $5,000 abroad for travel. Buying or selling?"
                                                        answer="SELLING RATE — dollars go OUT of the bank"
                                                        holdEnd={H('N017')}
                                                        beats={beatsFor('N017', 'N017')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N018') + 120} to={S('N021')} f={f}>
                                                <QuizCard
                                                        kicker="QUICK CHECK 3 OF 3"
                                                        question="An importer comes for dollars to pay his foreign supplier. Buying or selling?"
                                                        answer="SELLING RATE — dollars leave the bank to pay the supplier"
                                                        holdEnd={H('N018')}
                                                        beats={beatsFor('N018', 'N020')}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* S5 (N021-N027): Interbank Screen + Spread + FEDAI */}
                                        <StageSlot from={S('N021')} to={S('N028')} f={f}>
                                                <RateBoard
                                                        title="INTERBANK MARKET · USD / INR"
                                                        subtitle="SPREAD = 0.02"
                                                        rows={[
                                                                {id: 'bid', label: 'BID (Bank buys)', value: '85.40', tone: 'buy', tag: 'LOW', at: S('N023')},
                                                                {id: 'ask', label: 'ASK (Bank sells)', value: '85.42', tone: 'sell', tag: 'HIGH', at: S('N023') + 30},
                                                                {id: 'fedai', label: 'Margin rule', value: 'Bank decides', tone: 'gold', tag: 'FEDAI', at: S('N027')},
                                                        ]}
                                                        highlightId={f >= H('N023') ? (f >= S('N027') ? 'fedai' : 'bid') : undefined}
                                                        beats={beatsFor('N021', 'N027')}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* S6 (N028-N034): The Five-Rung Ladder */}
                                        <StageSlot from={S('N028')} to={S('N035')} f={f}>
                                                <RateLadder
                                                        title="THE FIVE-RUNG FOREX LADDER"
                                                        rungs={[
                                                                {id: 'bs', label: 'Bill Selling', formula: 'Import bill + docs', value: f >= H('N033') ? 'HIGHEST' : 'TOP', tone: 'sell', at: S('N030'), activeAt: H('N033')},
                                                                {id: 'tts', label: 'TT Selling', formula: 'Same-day out', tone: 'sell', at: S('N029'), activeAt: S('N032')},
                                                                {id: 'mkt', label: 'Interbank Market', formula: 'Bid / Ask', value: '85.40 / 85.42', tone: 'blue', at: S('N028'), activeAt: S('N028')},
                                                                {id: 'ttb', label: 'TT Buying', formula: 'Same-day in', tone: 'buy', at: S('N029'), activeAt: S('N032') + 40},
                                                                {id: 'bb', label: 'Bill Buying', formula: 'Bank pays first', value: f >= H('N033') ? 'LOWEST' : 'BOTTOM', tone: 'buy', at: S('N031'), activeAt: S('N034')},
                                                        ]}
                                                        beats={beatsFor('N028', 'N034')}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* S7 (N035-N043): Building All Four Rates Step by Step */}
                                        <StageSlot from={S('N035')} to={S('N036')} f={f}>
                                                <CaseCard
                                                        kicker="TODAY'S MARGINS · CALCULATORS OUT"
                                                        lines={[
                                                                {parts: [{text: 'Interbank: Bid ', tone: 'plain'}, {text: '85.40', tone: 'buy'}, {text: ' / Ask ', tone: 'plain'}, {text: '85.42', tone: 'sell'}]},
                                                                {parts: [{text: 'TT Selling ', tone: 'sell'}, {text: '+0.10% on Ask', tone: 'inr'}, {text: ' · TT Buying ', tone: 'buy'}, {text: '-0.05% on Bid', tone: 'inr'}], at: S('N035') + 180},
                                                                {parts: [{text: 'Bill Buying ', tone: 'buy'}, {text: '-0.15% on Bid', tone: 'inr'}, {text: ' · Bill Selling ', tone: 'sell'}, {text: '+0.15% on TT Sell', tone: 'warn'}], at: S('N035') + 420},
                                                        ]}
                                                        beats={beatsFor('N035', 'N035')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N036')} to={S('N038')} f={f}>
                                                <CalcStrip
                                                        title="1. TT SELLING (ASK + 0.10%)"
                                                        keys={[
                                                                {label: '85.42', tone: 'num', at: S('N036')},
                                                                {label: 'x', tone: 'op', at: S('N036') + 90},
                                                                {label: '1.001', tone: 'num', at: S('N036') + 140},
                                                                {label: '=', tone: 'eq', at: H('N036')},
                                                                {label: f >= H('N036') ? '85.50542' : '?', tone: 'result', at: H('N036')},
                                                        ]}
                                                        footnote="Keep 85.50542 for Bill Selling; board rounds to 85.5054"
                                                        footnoteAt={S('N037')}
                                                        beats={beatsFor('N036', 'N037')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N038')} to={S('N039')} f={f}>
                                                <CalcStrip
                                                        title="2. TT BUYING (BID - 0.05%)"
                                                        keys={[
                                                                {label: '85.40', tone: 'num', at: S('N038')},
                                                                {label: 'x', tone: 'op', at: S('N038') + 90},
                                                                {label: '0.9995', tone: 'num', at: S('N038') + 140},
                                                                {label: '=', tone: 'eq', at: H('N038')},
                                                                {label: f >= H('N038') ? '85.3573' : '?', tone: 'result', at: H('N038')},
                                                        ]}
                                                        beats={beatsFor('N038', 'N038')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N039')} to={S('N041')} f={f}>
                                                <CalcStrip
                                                        title="3. BILL BUYING (BID - 0.15%)"
                                                        keys={[
                                                                {label: '85.40', tone: 'num', at: S('N039')},
                                                                {label: 'x', tone: 'op', at: S('N039') + 120},
                                                                {label: f >= H('N039') ? '0.9985' : '?', tone: 'num', at: H('N039')},
                                                                {label: '=', tone: 'eq', at: H('N039')},
                                                                {label: f >= H('N039') ? '85.2719' : '?', tone: 'result', at: H('N039')},
                                                        ]}
                                                        beats={beatsFor('N039', 'N040')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N041')} to={S('N043')} f={f}>
                                                <CalcStrip
                                                        title="4. BILL SELLING (TT SELLING + 0.15%)"
                                                        keys={[
                                                                {label: '85.50542', tone: 'num', at: S('N041')},
                                                                {label: 'x', tone: 'op', at: S('N042')},
                                                                {label: '1.0015', tone: 'num', at: S('N042') + 60},
                                                                {label: '=', tone: 'eq', at: H('N042')},
                                                                {label: f >= H('N042') ? '85.6337' : '?', tone: 'result', at: H('N042')},
                                                        ]}
                                                        footnote="Trap: 85.42 x 1.0015 = 85.5481 is WRONG — build on TT Selling!"
                                                        footnoteAt={S('N042a')}
                                                        beats={beatsFor('N041', 'N042b')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N043')} to={S('N044')} f={f}>
                                                <RateBoard
                                                        title="BUILT BOARD = MONDAY MORNING BOARD"
                                                        subtitle="ALL 4 VERIFIED"
                                                        rows={[
                                                                {id: 'bs', label: 'Bill Selling', value: '85.6337', tone: 'sell'},
                                                                {id: 'tts', label: 'TT Selling', value: '85.5054', tone: 'sell'},
                                                                {id: 'ttb', label: 'TT Buying', value: '85.3573', tone: 'buy'},
                                                                {id: 'bb', label: 'Bill Buying', value: '85.2719', tone: 'buy'},
                                                        ]}
                                                        beats={beatsFor('N043', 'N043')}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* S8 (N044-N049a): Three Ladder Concept Checks */}
                                        <StageSlot from={S('N044')} to={S('N045') + 150} f={f}>
                                                <QuizCard
                                                        kicker="LADDER CHECK 1"
                                                        question="TT rates or Bill rates: which sit closer to the interbank market?"
                                                        answer="TT RATES — money moves at the same time, zero wait"
                                                        holdEnd={H('N044')}
                                                        beats={beatsFor('N044', 'N044')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N045') + 150} to={S('N049')} f={f}>
                                                <QuizCard
                                                        kicker="LADDER CHECK 2"
                                                        question="Who decides the size of the exchange margin: FEDAI, RBI, or the bank?"
                                                        answer="THE BANK ITSELF — FEDAI sets which rate to apply, not the margin"
                                                        holdEnd={H('N045')}
                                                        beats={beatsFor('N045', 'N048')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N049')} to={S('N051')} f={f}>
                                                <QuizCard
                                                        kicker="LADDER CHECK 3"
                                                        question="Bill Selling: is its margin added to the Interbank Ask or to TT Selling?"
                                                        answer="ON TOP OF TT SELLING"
                                                        holdEnd={H('N049')}
                                                        beats={beatsFor('N049', 'N049a')}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* S9 (N050-N061): Five Real Counter Deals + Forward Contract Override */}
                                        <StageSlot from={S('N051')} to={S('N062')} f={f}>
                                                <DealTable
                                                        title="FIVE COUNTER DEALS (FORWARD OVERRIDES ALL)"
                                                        rows={[
                                                                {deal: '1. Inward remittance from abroad', rate: f >= H('N051') ? 'TT Buying' : '?', status: f >= H('N051') ? 'tick' : 'neutral', at: S('N051')},
                                                                {deal: "2. Son's living expenses abroad", rate: f >= H('N053') ? 'TT Selling' : '?', status: f >= H('N053') ? 'tick' : 'neutral', at: S('N053')},
                                                                {deal: '3. Export bill bought same day', rate: f >= H('N055') ? 'Bill Buying' : '?', status: f >= H('N055') ? 'tick' : 'neutral', at: S('N055')},
                                                                {deal: '4. Export bill on collection', rate: f >= H('N057') ? 'TT Buying' : '?', status: f >= H('N057') ? 'trap' : 'neutral', at: S('N057')},
                                                                {deal: '5. Retiring an import bill', rate: f >= H('N059') ? 'Bill Selling' : '?', status: f >= H('N059') ? 'tick' : 'neutral', at: S('N059')},
                                                                {deal: '6. Forward contract booked', rate: 'Contract Rate', status: 'trap', at: S('N061')},
                                                        ]}
                                                        beats={beatsFor('N051', 'N061')}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* S10 (N062-N070): Unpaid Bills, Cancellations & The LC Trap */}
                                        <StageSlot from={S('N062')} to={S('N071')} f={f}>
                                                <CompareColumns
                                                        title="UNDO RULE vs THE UNPAID IMPORT TRAP"
                                                        columns={[
                                                                {
                                                                        heading: 'Unpaid Export Bill',
                                                                        tone: 'sell',
                                                                        items: [
                                                                                {text: 'Bank bought $ earlier'},
                                                                                {text: 'Crystallised → bank sells $', at: H('N062')},
                                                                                {text: 'If $ arrive later → TT Buy', at: H('N066')},
                                                                        ],
                                                                        footer: f >= H('N062') ? 'TT Selling' : 'Which rate?',
                                                                },
                                                                {
                                                                        heading: 'Forward Cancelled',
                                                                        tone: 'blue',
                                                                        items: [
                                                                                {text: 'Exporter cancel → TT Sell', at: S('N067')},
                                                                                {text: 'Importer cancel → TT Buy', at: S('N067a')},
                                                                                {text: 'Rule: flip on TT rung', at: S('N068')},
                                                                        ],
                                                                        footer: 'Opposite TT',
                                                                },
                                                                {
                                                                        heading: 'Unpaid Import (LC)',
                                                                        tone: 'violet',
                                                                        items: [
                                                                                {text: 'Bank pays foreign bank', at: S('N069')},
                                                                                {text: 'NOT an undo!', at: H('N069')},
                                                                        ],
                                                                        footer: f >= H('N069') ? 'Bill Selling' : 'Does side flip?',
                                                                },
                                                        ]}
                                                        beats={beatsFor('N062', 'N070')}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* S11 (N071-N074): Three More Counter Cases */}
                                        <StageSlot from={S('N071')} to={S('N072') + 120} f={f}>
                                                <QuizCard
                                                        kicker="COUNTER DRILL 1 OF 3"
                                                        question="An importer sends an advance remittance abroad. Which rate?"
                                                        answer="TT SELLING — outward remittance, not an import bill"
                                                        holdEnd={H('N071')}
                                                        beats={beatsFor('N071', 'N071')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N072') + 120} to={S('N073') + 120} f={f}>
                                                <QuizCard
                                                        kicker="COUNTER DRILL 2 OF 3"
                                                        question="Crystallised export bill: the foreign buyer's dollars finally reach Nostro. Rate?"
                                                        answer="TT BUYING — dollars are already in the Nostro account"
                                                        holdEnd={H('N072')}
                                                        beats={beatsFor('N072', 'N072')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N073') + 120} to={S('N075')} f={f}>
                                                <QuizCard
                                                        kicker="COUNTER DRILL 3 OF 3"
                                                        question="Exporter booked forward at 85.30; bank buys his bill today. Which rate?"
                                                        answer="CONTRACT RATE 85.30 — forward contract overrides the board"
                                                        holdEnd={H('N073')}
                                                        beats={beatsFor('N073', 'N074')}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* S12 (N075-N076b): Back to Father ($18,000) & Exporter ($40,000) */}
                                        <StageSlot from={S('N075')} to={S('N076')} f={f}>
                                                <CalcStrip
                                                        title="FATHER · $18,000 OUTWARD TUITION"
                                                        keys={[
                                                                {label: '18,000', tone: 'num', at: S('N075')},
                                                                {label: 'x', tone: 'op', at: S('N075a')},
                                                                {label: f >= H('N075') ? '85.5054' : '?', tone: 'num', at: H('N075')},
                                                                {label: '=', tone: 'eq', at: H('N075a')},
                                                                {label: f >= H('N075a') ? '₹15,39,097.20' : '?', tone: 'result', at: H('N075a')},
                                                        ]}
                                                        footnote="OUT → TT Selling (85.5054)"
                                                        footnoteAt={H('N075')}
                                                        beats={beatsFor('N075', 'N075b')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076')} to={S('N076c')} f={f}>
                                                <CalcStrip
                                                        title="EXPORTER · $40,000 BILL PURCHASED"
                                                        keys={[
                                                                {label: '40,000', tone: 'num', at: S('N076')},
                                                                {label: 'x', tone: 'op', at: S('N076a')},
                                                                {label: f >= H('N076') ? '85.2719' : '?', tone: 'num', at: H('N076')},
                                                                {label: '=', tone: 'eq', at: H('N076a')},
                                                                {label: f >= H('N076a') ? '₹34,10,876' : '?', tone: 'result', at: H('N076a')},
                                                        ]}
                                                        footnote="IN + bank pays first → Bill Buying (85.2719)"
                                                        footnoteAt={H('N076')}
                                                        beats={beatsFor('N076', 'N076b')}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* S13 (N076c-N076l): Full Exam-Style Numerical ($25,000 Import Bill) */}
                                        <StageSlot from={S('N076c')} to={S('N076g')} f={f}>
                                                <CaseCard
                                                        kicker="EXAM CASE · IMPORT BILL RETIREMENT"
                                                        lines={[
                                                                {parts: [{text: 'Importer retires ', tone: 'plain'}, {text: '$25,000', tone: 'usd'}, {text: ' import bill (no forward).', tone: 'plain'}]},
                                                                {parts: [{text: 'Screen: Bid ', tone: 'plain'}, {text: '84.60', tone: 'buy'}, {text: ' / Ask ', tone: 'plain'}, {text: '84.64', tone: 'sell'}], at: S('N076d') + 120},
                                                                {parts: [{text: 'Margins: TT Sell ', tone: 'sell'}, {text: '+0.15%', tone: 'inr'}, {text: ' · Bill Sell ', tone: 'sell'}, {text: '+0.20%', tone: 'inr'}], at: S('N076d') + 260},
                                                        ]}
                                                        summary={f >= H('N076e') ? 'Step 1: OUT + Import Bill → Bill Selling (off Ask 84.64)' : undefined}
                                                        summaryAt={H('N076e')}
                                                        beats={beatsFor('N076c', 'N076f')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076g')} to={S('N076i')} f={f}>
                                                <CalcStrip
                                                        title="STEP 2 · TT SELLING (ASK + 0.15%)"
                                                        keys={[
                                                                {label: '84.64', tone: 'num', at: S('N076g')},
                                                                {label: 'x', tone: 'op', at: S('N076g') + 60},
                                                                {label: '1.0015', tone: 'num', at: S('N076g') + 100},
                                                                {label: '=', tone: 'eq', at: H('N076g')},
                                                                {label: f >= H('N076g') ? '84.76696' : '?', tone: 'result', at: H('N076g')},
                                                        ]}
                                                        beats={beatsFor('N076g', 'N076h')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076i')} to={S('N076k')} f={f}>
                                                <CalcStrip
                                                        title="STEP 3 · BILL SELLING (TT SELL + 0.20%)"
                                                        keys={[
                                                                {label: '84.76696', tone: 'num', at: S('N076i')},
                                                                {label: 'x', tone: 'op', at: S('N076i') + 60},
                                                                {label: '1.002', tone: 'num', at: S('N076i') + 100},
                                                                {label: '=', tone: 'eq', at: H('N076i')},
                                                                {label: f >= H('N076i') ? '84.9365' : '?', tone: 'result', at: H('N076i')},
                                                        ]}
                                                        footnote="Trap: 84.64 x 1.002 = 84.8093 skips TT Selling!"
                                                        footnoteAt={S('N076j')}
                                                        beats={beatsFor('N076i', 'N076j')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076k')} to={S('N076m')} f={f}>
                                                <BigNumber
                                                        label="STEP 4 · $25,000 x 84.9365"
                                                        value={f >= H('N076k') ? '₹21,23,412.50' : '25,000 x 84.9365'}
                                                        sublabel="Total rupees payable by the importer"
                                                        tone="gold"
                                                        beats={beatsFor('N076k', 'N076l')}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* S14 (N076m-N076y): Six Past-Exam Questions */}
                                        <StageSlot from={S('N076m')} to={S('N076p')} f={f}>
                                                <QuizCard
                                                        kicker="PAST EXAM Q1 · WATCH NOT"
                                                        question="Which of these statements is NOT correct?"
                                                        options={[
                                                                {label: 'A', text: 'Collection bill uses TT Buying', at: S('N076n')},
                                                                {label: 'B', text: 'Bill Selling builds on TT Selling', at: S('N076n') + 120},
                                                                {label: 'C', text: 'Unpaid import bill flips to Buying', correct: true, at: S('N076n') + 240},
                                                                {label: 'D', text: 'Cancelled export forward uses TT Selling', at: S('N076n') + 360},
                                                        ]}
                                                        answer="C — Unpaid import bill stays Bill Selling (not an undo)"
                                                        holdEnd={H('N076n')}
                                                        beats={beatsFor('N076m', 'N076o')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076p')} to={S('N076r')} f={f}>
                                                <QuizCard
                                                        kicker="PAST EXAM Q2 · STATEMENTS"
                                                        question="1. TT sits closer to market. 2. Bank sets margin. 3. Bill Sell builds on Ask."
                                                        answer="1 AND 2 ONLY — Statement 3 is the trap (Bill Sell builds on TT Sell)"
                                                        holdEnd={H('N076p')}
                                                        beats={beatsFor('N076p', 'N076q')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076r')} to={S('N076t')} f={f}>
                                                <QuizCard
                                                        kicker="PAST EXAM Q3 · CANCELLATION"
                                                        question="Exporter cancels his forward sale contract on the due date. Rate?"
                                                        answer="TT SELLING — bank undoes its purchase by selling on TT rung"
                                                        holdEnd={H('N076r')}
                                                        beats={beatsFor('N076r', 'N076s')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076t')} to={S('N076v')} f={f}>
                                                <QuizCard
                                                        kicker="PAST EXAM Q4 · TYPED ANSWER"
                                                        question="Interbank 84.60 / 84.64 · TT Buy margin 0.05% · $10,000 inward → ₹?"
                                                        answer="₹8,45,577 (keys 84.60 × 0.9995 = 84.5577 × 10000)"
                                                        holdEnd={H('N076t')}
                                                        beats={beatsFor('N076t', 'N076u')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076v')} to={S('N076x')} f={f}>
                                                <QuizCard
                                                        kicker="PAST EXAM Q5 · EXPORT BILL"
                                                        question="Bank negotiates an exporter's bill today; dollars reach Nostro later. Rate?"
                                                        answer="BILL BUYING — bank pays rupees first and waits for dollars"
                                                        holdEnd={H('N076v')}
                                                        beats={beatsFor('N076v', 'N076w')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076x')} to={S('N077')} f={f}>
                                                <QuizCard
                                                        kicker="PAST EXAM Q6 · MULTIPLIER"
                                                        question="Bill Selling margin is 0.20%. What do you multiply TT Selling by?"
                                                        answer="1.002 (1 + 0.0020)"
                                                        holdEnd={H('N076x')}
                                                        beats={beatsFor('N076x', 'N076y')}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* S15 (N077-N080a): Closing Recall MindMap */}
                                        <StageSlot from={S('N077')} to={S('N082')} f={f}>
                                                <MindMap
                                                        center="A01 · MERCHANT RATES MAP"
                                                        branches={[
                                                                {label: 'Bank Side', detail: 'IN = Buy Low · OUT = Sell High', tone: 'buy', revealAt: H('N077')},
                                                                {label: 'TT vs Bill', detail: 'Same-day = TT · Wait/Docs = Bill', tone: 'blue', revealAt: H('N078')},
                                                                {label: 'Undo Rule', detail: 'Cancel / Unpaid Export → Opp TT', tone: 'sell', revealAt: H('N079')},
                                                                {label: 'LC Trap', detail: 'Unpaid Import → Bill Selling', tone: 'violet', revealAt: S('N080')},
                                                        ]}
                                                        beats={beatsFor('N077', 'N080a')}
                                                        f={f}
                                                />
                                        </StageSlot>




                                        {/* S16 (N082-N083): End-Screen-Safe Closing (last 20 s) */}
                                        <StageSlot from={S('N082')} endScreenSafe f={f}>
                                                <TitleCard
                                                        kicker="NEXT CLASS · MODULE A · CLASS 3"
                                                        title="Following the Father's Dollars"
                                                        subtitle="Into the Nostro, Vostro & Loro accounts"
                                                        beats={beatsFor('N082', 'N083')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                </>
                        }
                />
        );
};
