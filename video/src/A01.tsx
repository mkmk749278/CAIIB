// CAIIB BFM · Module A · Class 2 (A01): Merchant Forex Rates (r6 — motion layer on ./kit/stage r3)
// Content, beats, CAP rules, PAUSES (44 holds), Pen marks, and live picture parts; layout from ./kit/stage.
import React from 'react';
import {Audio, staticFile, useCurrentFrame} from 'remotion';
import tl from './a01_lines.json';
import {
        BigNumber,
        CalcPress,
        Captions,
        CaseCard,
        ChapterMark,
        CompareColumns,
        CounterScene,
        DealTable,
        Dock,
        ExamStamp,
        Frame,
        HeaderBand,
        KeyPill,
        LadderBuild,
        LayerMode,
        MindMap,
        NoteItem,
        NoteLane,
        PauseSpec,
        QuizCard,
        RateBoard,
        RulePill,
        STAGE_P,
        SplitStage,
        StageSlot,
        Timeline,
        TimelineScene,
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
                        module="A"
                        header={
                                <HeaderBand
                                        lesson="MODULE A · CLASS 2"
                                        totalFrames={TOTAL}
                                        chapterStarts={CHAPTER_STARTS}
                                        chapters={CHAPTERS}
                                        module="A"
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
                                        <StageSlot from={S('N001')} to={S('N003')} transition="crossfade" f={f}>
                                                <TitleCard
                                                        kicker="CAIIB · BFM · MODULE A · CLASS 2"
                                                        title="Merchant Forex Rates"
                                                        subtitle="Whose price is on the counter board?"
                                                        badge="ASKED IN 7 RECENT CYCLES"
                                                        beats={beatsFor('N001', 'N002')}
                                                        f={f}
                                                />
                                        </StageSlot>


                                        {/* S2 (N003-N007): Monday Board + Two Customers */}
                                        <StageSlot from={S('N003')} to={S('N008')} transition="build" f={f}>
                                                <SplitStage
                                                        ratio="1.1fr 0.9fr"
                                                        left={
                                                                <RateBoard
                                                                        title="MONDAY BOARD"
                                                                        subtitle="USD / INR"
                                                                        variant="default"
                                                                        rows={[
                                                                                {id: 'bs', label: 'Bill Selling', value: '85.6337', tone: 'sell', at: S('N003')},
                                                                                {id: 'tts', label: 'TT Selling', value: '85.5054', tone: 'sell', at: S('N003') + 18},
                                                                                {id: 'ttb', label: 'TT Buying', value: '85.3573', tone: 'buy', at: S('N003') + 36},
                                                                                {id: 'bb', label: 'Bill Buying', value: '85.2719', tone: 'buy', at: S('N003') + 54},
                                                                        ]}
                                                                        marks={[
                                                                                {at: H('N005'), target: 'row:tts', kind: 'circle'},
                                                                                {at: S('N006'), target: 'row:bb', kind: 'underline'},
                                                                        ]}
                                                                        beats={beatsFor('N003', 'N007')}
                                                                        f={f}
                                                                />
                                                        }
                                                        right={
                                                                <CaseCard
                                                                        kicker="TWO CUSTOMERS"
                                                                        variant="split"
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
                                                                        marks={[{at: S('N005'), target: 'row:0', kind: 'box'}]}
                                                                        beats={beatsFor('N003', 'N007')}
                                                                        f={f}
                                                                />
                                                        }
                                                />
                                        </StageSlot>


                                        {/* S3 (N008-N015): Live CounterScene — Father OUT → Exporter IN */}
                                        <StageSlot from={S('N008')} to={S('N014')} transition="build" f={f}>
                                                <CounterScene
                                                        title="FATHER · $18,000 OUTWARD REMITTANCE"
                                                        who="Father"
                                                        worldLabel="UNIVERSITY"
                                                        direction="out"
                                                        amount="$18,000"
                                                        rate="85.5054"
                                                        mode="swift"
                                                        travelAt={S('N009')}
                                                        flipAt={S('N010')}
                                                        marks={[{at: S('N012'), target: 'rate', kind: 'circle'}]}
                                                        beats={beatsFor('N008', 'N013')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N014')} to={S('N016')} transition="build" f={f}>
                                                <CounterScene
                                                        title="EXPORTER · $40,000 EXPORT BILL IN"
                                                        who="Exporter"
                                                        worldLabel="FOREIGN BUYER"
                                                        direction="in"
                                                        amount="$40,000"
                                                        rate="85.2719"
                                                        mode="notes"
                                                        travelAt={S('N014') + 18}
                                                        flipAt={S('N014') + 70}
                                                        marks={[{at: S('N015'), target: 'rate', kind: 'tick'}]}
                                                        beats={beatsFor('N014', 'N015')}
                                                        f={f}
                                                />
                                        </StageSlot>


                                        {/* S4 (N016-N020): Three Quick In/Out Checks (varied variants, answers after holds) */}
                                        <StageSlot from={S('N016')} to={S('N017') + 120} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="QUICK CHECK 1 OF 3"
                                                        variant="default"
                                                        question="A family receives $2,500 sent home from abroad. Buying or selling?"
                                                        answer="BUYING RATE — dollars come IN to the bank"
                                                        holdEnd={H('N016')}
                                                        marks={[{at: H('N016') + 10, target: 'answer', kind: 'tick'}]}
                                                        beats={beatsFor('N016', 'N016')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N017') + 120} to={S('N018') + 120} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="QUICK CHECK 2 OF 3"
                                                        variant="spotlight"
                                                        question="A customer sends $5,000 abroad for travel. Buying or selling?"
                                                        answer="SELLING RATE — dollars go OUT of the bank"
                                                        holdEnd={H('N017')}
                                                        marks={[{at: H('N017') + 10, target: 'answer', kind: 'tick'}]}
                                                        beats={beatsFor('N017', 'N017')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N018') + 120} to={S('N021')} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="QUICK CHECK 3 OF 3"
                                                        variant="split"
                                                        question="An importer comes for dollars to pay his foreign supplier. Buying or selling?"
                                                        answer="SELLING RATE — dollars leave the bank to pay the supplier"
                                                        holdEnd={H('N018')}
                                                        marks={[{at: H('N018') + 10, target: 'answer', kind: 'tick'}]}
                                                        beats={beatsFor('N018', 'N020')}
                                                        f={f}
                                                />
                                        </StageSlot>


                                        {/* S5 (N021-N027): Interbank Screen + Spread + FEDAI */}
                                        <StageSlot from={S('N021')} to={S('N028')} transition="build" f={f}>
                                                <RateBoard
                                                        title="INTERBANK MARKET · USD / INR"
                                                        subtitle="SPREAD = 0.02"
                                                        variant="spotlight"
                                                        rows={[
                                                                {id: 'bid', label: 'BID (Bank buys)', value: '85.40', tone: 'buy', tag: 'LOW', at: S('N023')},
                                                                {id: 'ask', label: 'ASK (Bank sells)', value: '85.42', tone: 'sell', tag: 'HIGH', at: S('N023') + 30},
                                                                {id: 'fedai', label: 'Margin rule', value: 'Bank decides', tone: 'gold', tag: 'FEDAI', at: S('N027')},
                                                        ]}
                                                        highlightId={f >= H('N023') ? (f >= S('N027') ? 'fedai' : 'bid') : undefined}
                                                        marks={[
                                                                {at: H('N023'), target: 'row:bid', kind: 'circle'},
                                                                {at: S('N024'), target: 'row:ask', kind: 'underline'},
                                                                {at: S('N027') + 20, target: 'row:fedai', kind: 'box'},
                                                        ]}
                                                        beats={beatsFor('N021', 'N027')}
                                                        f={f}
                                                />
                                        </StageSlot>


                                        {/* S6 (N028-N034): Animated Five-Rung LadderBuild */}
                                        <StageSlot from={S('N028')} to={S('N035')} transition="build" f={f}>
                                                <LadderBuild
                                                        title="THE FIVE-RUNG FOREX LADDER"
                                                        bid="85.40"
                                                        ask="85.42"
                                                        rungs={[
                                                                {id: 'bs', label: 'Bill Selling', margin: 'Import + docs', value: f >= H('N033') ? 'HIGHEST' : 'TOP', side: 'sell', at: S('N030')},
                                                                {id: 'tts', label: 'TT Selling', margin: 'Same-day out', value: 'TT SELL', side: 'sell', at: S('N029')},
                                                                {id: 'ttb', label: 'TT Buying', margin: 'Same-day in', value: 'TT BUY', side: 'buy', at: S('N029') + 24},
                                                                {id: 'bb', label: 'Bill Buying', margin: 'Bank pays first', value: f >= H('N033') ? 'LOWEST' : 'BOTTOM', side: 'buy', at: S('N031')},
                                                        ]}
                                                        marks={[
                                                                {at: H('N033'), target: 'rung:bs', kind: 'circle'},
                                                                {at: S('N034'), target: 'rung:bb', kind: 'underline'},
                                                        ]}
                                                        beats={beatsFor('N028', 'N034')}
                                                        f={f}
                                                />
                                        </StageSlot>


                                        {/* S7 (N035-N043): Building All Four Rates with CalcPress + CarryOver */}
                                        <StageSlot from={S('N035')} to={S('N036')} transition="build" f={f}>
                                                <CaseCard
                                                        kicker="TODAY'S MARGINS · CALCULATORS OUT"
                                                        variant="split"
                                                        lines={[
                                                                {parts: [{text: 'Interbank: Bid ', tone: 'plain'}, {text: '85.40', tone: 'buy'}, {text: ' / Ask ', tone: 'plain'}, {text: '85.42', tone: 'sell'}]},
                                                                {parts: [{text: 'TT Selling ', tone: 'sell'}, {text: '+0.10% on Ask', tone: 'inr'}, {text: ' · TT Buying ', tone: 'buy'}, {text: '-0.05% on Bid', tone: 'inr'}], at: S('N035') + 180},
                                                                {parts: [{text: 'Bill Buying ', tone: 'buy'}, {text: '-0.15% on Bid', tone: 'inr'}, {text: ' · Bill Selling ', tone: 'sell'}, {text: '+0.15% on TT Sell', tone: 'warn'}], at: S('N035') + 420},
                                                        ]}
                                                        marks={[{at: S('N035') + 440, target: 'row:2', kind: 'underline'}]}
                                                        beats={beatsFor('N035', 'N035')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N036')} to={S('N038')} transition="build" f={f}>
                                                <CalcPress
                                                        title="1. TT SELLING (ASK + 0.10%)"
                                                        steps={[
                                                                {key: '85.42', display: '85.42', at: S('N036'), note: 'Ask'},
                                                                {key: '×', display: '85.42', at: S('N036') + 90},
                                                                {key: '1.001', display: '1.001', at: S('N036') + 140, note: '+0.10%'},
                                                                {key: '=', display: '85.50542', at: H('N036'), note: 'TT Sell'},
                                                        ]}
                                                        footnote="Keep 85.50542 for Bill Selling; board rounds to 85.5054"
                                                        footnoteAt={S('N037')}
                                                        marks={[{at: H('N036') + 10, target: 'display', kind: 'circle'}]}
                                                        beats={beatsFor('N036', 'N037')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N038')} to={S('N039')} transition="build" f={f}>
                                                <CalcPress
                                                        title="2. TT BUYING (BID - 0.05%)"
                                                        steps={[
                                                                {key: '85.40', display: '85.40', at: S('N038'), note: 'Bid'},
                                                                {key: '×', display: '85.40', at: S('N038') + 90},
                                                                {key: '0.9995', display: '0.9995', at: S('N038') + 140, note: '-0.05%'},
                                                                {key: '=', display: '85.3573', at: H('N038'), note: 'TT Buy'},
                                                        ]}
                                                        marks={[{at: H('N038') + 10, target: 'display', kind: 'tick'}]}
                                                        beats={beatsFor('N038', 'N038')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N039')} to={S('N041')} transition="build" f={f}>
                                                <CalcPress
                                                        title="3. BILL BUYING (BID - 0.15%)"
                                                        steps={[
                                                                {key: '85.40', display: '85.40', at: S('N039'), note: 'Bid'},
                                                                {key: '×', display: '85.40', at: S('N039') + 120},
                                                                {key: '0.9985', display: '0.9985', at: H('N039'), note: '-0.15%'},
                                                                {key: '=', display: '85.2719', at: H('N039') + 18, note: 'Bill Buy'},
                                                        ]}
                                                        marks={[{at: H('N039') + 24, target: 'display', kind: 'tick'}]}
                                                        beats={beatsFor('N039', 'N040')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot
                                                from={S('N041')}
                                                to={S('N043')}
                                                transition="build"
                                                zoom={{at: S('N042a'), until: S('N043') - 10, scale: 1.06, originY: 38}}
                                                f={f}
                                        >
                                                <CalcPress
                                                        title="4. BILL SELLING (TT SELLING + 0.15%)"
                                                        carry={{
                                                                value: '85.50542',
                                                                at: S('N041'),
                                                                dur: 28,
                                                                fromX: 280,
                                                                fromY: 80,
                                                                toX: 820,
                                                                toY: 200,
                                                                accent: STAGE_P.sell,
                                                        }}
                                                        steps={[
                                                                {key: '85.50542', display: '85.50542', at: S('N041') + 26, note: 'TT Sell'},
                                                                {key: '×', display: '85.50542', at: S('N042')},
                                                                {key: '1.0015', display: '1.0015', at: S('N042') + 60, note: '+0.15%'},
                                                                {key: '=', display: '85.6337', at: H('N042'), note: 'Bill Sell'},
                                                        ]}
                                                        footnote="Trap: 85.42 x 1.0015 = 85.5481 is WRONG — build on TT Selling!"
                                                        footnoteAt={S('N042a')}
                                                        marks={[{at: H('N042') + 10, target: 'display', kind: 'box'}]}
                                                        beats={beatsFor('N041', 'N042b')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N043')} to={S('N044')} transition="build" f={f}>
                                                <RateBoard
                                                        title="BUILT BOARD = MONDAY BOARD"
                                                        subtitle="ALL 4 VERIFIED"
                                                        variant="default"
                                                        rows={[
                                                                {id: 'bs', label: 'Bill Selling', value: '85.6337', tone: 'sell'},
                                                                {id: 'tts', label: 'TT Selling', value: '85.5054', tone: 'sell'},
                                                                {id: 'ttb', label: 'TT Buying', value: '85.3573', tone: 'buy'},
                                                                {id: 'bb', label: 'Bill Buying', value: '85.2719', tone: 'buy'},
                                                        ]}
                                                        marks={[
                                                                {at: S('N043') + 20, target: 'row:bs', kind: 'bracket'},
                                                                {at: S('N043') + 45, target: 'row:bb', kind: 'tick'},
                                                        ]}
                                                        beats={beatsFor('N043', 'N043')}
                                                        f={f}
                                                />
                                        </StageSlot>


                                        {/* S8 (N044-N049a): Three Ladder Concept Checks */}
                                        <StageSlot from={S('N044')} to={S('N045') + 150} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="LADDER CHECK 1"
                                                        variant="spotlight"
                                                        question="TT rates or Bill rates: which sit closer to the interbank market?"
                                                        answer="TT RATES — money moves at the same time, zero wait"
                                                        holdEnd={H('N044')}
                                                        marks={[{at: H('N044') + 10, target: 'answer', kind: 'tick'}]}
                                                        beats={beatsFor('N044', 'N044')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N045') + 150} to={S('N049')} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="LADDER CHECK 2"
                                                        variant="default"
                                                        question="Who decides the size of the exchange margin: FEDAI, RBI, or the bank?"
                                                        answer="THE BANK ITSELF — FEDAI sets which rate to apply, not the margin"
                                                        holdEnd={H('N045')}
                                                        marks={[{at: H('N045') + 10, target: 'answer', kind: 'box'}]}
                                                        beats={beatsFor('N045', 'N048')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N049')} to={S('N051')} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="LADDER CHECK 3"
                                                        variant="split"
                                                        question="Bill Selling: is its margin added to the Interbank Ask or to TT Selling?"
                                                        answer="ON TOP OF TT SELLING"
                                                        holdEnd={H('N049')}
                                                        marks={[{at: H('N049') + 10, target: 'answer', kind: 'circle'}]}
                                                        beats={beatsFor('N049', 'N049a')}
                                                        f={f}
                                                />
                                        </StageSlot>


                                        {/* S9 (N051-N061): Five Real Counter Deals + Forward Contract Override */}
                                        <StageSlot from={S('N051')} to={S('N062')} transition="build" f={f}>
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
                                                        marks={[
                                                                {at: H('N057') + 10, target: 'row:3', kind: 'circle'},
                                                                {at: S('N061') + 20, target: 'row:5', kind: 'box'},
                                                        ]}
                                                        beats={beatsFor('N051', 'N061')}
                                                        f={f}
                                                />
                                        </StageSlot>


                                        {/* S10a (N062-N066): TimelineScene — Unpaid Export Bill Crystallisation */}
                                        <StageSlot from={S('N062')} to={S('N067')} transition="build" f={f}>
                                                <TimelineScene
                                                        title="UNPAID EXPORT BILL · CRYSTALLISATION TIMELINE"
                                                        itemLabel="EXPORT BILL"
                                                        travelFrom={S('N062')}
                                                        travelTo={S('N066')}
                                                        stages={[
                                                                {label: 'Today', sub: 'Bill Buying', tone: 'buy', at: S('N062')},
                                                                {label: 'Due Date', sub: 'Buyer Unpaid', tone: 'gold', at: S('N062') + 90},
                                                                {label: 'Late · Crystallised', sub: f >= H('N062') ? 'TT Selling' : 'Which rate?', tone: 'sell', at: H('N062')},
                                                                {label: '$ Arrive Later', sub: f >= H('N066') ? 'TT Buying' : 'Which rate?', tone: 'blue', at: S('N066')},
                                                        ]}
                                                        verdict={f >= H('N066') ? 'CRYSTALLISE → TT SELL · LATER $ → TT BUY' : 'UNDO PURCHASE → TT SELLING'}
                                                        verdictAt={H('N062')}
                                                        marks={[
                                                                {at: H('N062') + 12, target: 'stage:2', kind: 'circle'},
                                                                {at: H('N066') + 12, target: 'stage:3', kind: 'tick'},
                                                        ]}
                                                        beats={beatsFor('N062', 'N066')}
                                                        f={f}
                                                />
                                        </StageSlot>


                                        {/* S10b (N067-N070): Forward Cancellation vs Unpaid Import LC Trap */}
                                        <StageSlot from={S('N067')} to={S('N071')} transition="build" f={f}>
                                                <CompareColumns
                                                        title="FORWARD CANCELLED vs UNPAID IMPORT (LC)"
                                                        columns={[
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
                                                                                {text: 'NOT an undo — no flip!', at: H('N069')},
                                                                        ],
                                                                        footer: f >= H('N069') ? 'Bill Selling' : 'Does side flip?',
                                                                },
                                                        ]}
                                                        marks={[
                                                                {at: S('N068'), target: 'col:0', kind: 'box'},
                                                                {at: H('N069') + 10, target: 'col:1', kind: 'circle'},
                                                        ]}
                                                        beats={beatsFor('N067', 'N070')}
                                                        f={f}
                                                />
                                        </StageSlot>


                                        {/* S11 (N071-N074): Three More Counter Cases */}
                                        <StageSlot from={S('N071')} to={S('N072') + 120} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="COUNTER DRILL 1 OF 3"
                                                        variant="default"
                                                        question="An importer sends an advance remittance abroad. Which rate?"
                                                        answer="TT SELLING — outward remittance, not an import bill"
                                                        holdEnd={H('N071')}
                                                        marks={[{at: H('N071') + 10, target: 'answer', kind: 'tick'}]}
                                                        beats={beatsFor('N071', 'N071')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N072') + 120} to={S('N073') + 120} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="COUNTER DRILL 2 OF 3"
                                                        variant="split"
                                                        question="Crystallised export bill: the foreign buyer's dollars finally reach Nostro. Rate?"
                                                        answer="TT BUYING — dollars are already in the Nostro account"
                                                        holdEnd={H('N072')}
                                                        marks={[{at: H('N072') + 10, target: 'answer', kind: 'tick'}]}
                                                        beats={beatsFor('N072', 'N072')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N073') + 120} to={S('N075')} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="COUNTER DRILL 3 OF 3"
                                                        variant="spotlight"
                                                        question="Exporter booked forward at 85.30; bank buys his bill today. Which rate?"
                                                        answer="CONTRACT RATE 85.30 — forward contract overrides the board"
                                                        holdEnd={H('N073')}
                                                        marks={[{at: H('N073') + 10, target: 'answer', kind: 'box'}]}
                                                        beats={beatsFor('N073', 'N074')}
                                                        f={f}
                                                />
                                        </StageSlot>


                                        {/* S12 (N075-N076b): Back to Father ($18,000) & Exporter ($40,000) with CalcPress */}
                                        <StageSlot from={S('N075')} to={S('N076')} transition="build" f={f}>
                                                <CalcPress
                                                        title="FATHER · $18,000 OUTWARD TUITION"
                                                        carry={{
                                                                value: '85.5054',
                                                                at: H('N075'),
                                                                dur: 26,
                                                                fromX: 300,
                                                                fromY: 80,
                                                                toX: 820,
                                                                toY: 200,
                                                                accent: STAGE_P.sell,
                                                        }}
                                                        steps={[
                                                                {key: '18000', display: '18,000', at: S('N075'), note: 'USD'},
                                                                {key: '×', display: '18,000', at: S('N075a')},
                                                                {key: '85.5054', display: '85.5054', at: H('N075') + 18, note: 'TT Sell'},
                                                                {key: '=', display: '₹15,39,097.20', at: H('N075a'), note: 'Rupees'},
                                                        ]}
                                                        footnote="OUT → TT Selling (85.5054)"
                                                        footnoteAt={H('N075')}
                                                        marks={[{at: H('N075a') + 10, target: 'display', kind: 'circle'}]}
                                                        beats={beatsFor('N075', 'N075b')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076')} to={S('N076c')} transition="build" f={f}>
                                                <CalcPress
                                                        title="EXPORTER · $40,000 BILL PURCHASED"
                                                        carry={{
                                                                value: '85.2719',
                                                                at: H('N076'),
                                                                dur: 26,
                                                                fromX: 300,
                                                                fromY: 80,
                                                                toX: 820,
                                                                toY: 200,
                                                                accent: STAGE_P.buy,
                                                        }}
                                                        steps={[
                                                                {key: '40000', display: '40,000', at: S('N076'), note: 'USD'},
                                                                {key: '×', display: '40,000', at: S('N076a')},
                                                                {key: '85.2719', display: '85.2719', at: H('N076') + 18, note: 'Bill Buy'},
                                                                {key: '=', display: '₹34,10,876', at: H('N076a'), note: 'Rupees'},
                                                        ]}
                                                        footnote="IN + bank pays first → Bill Buying (85.2719)"
                                                        footnoteAt={H('N076')}
                                                        marks={[{at: H('N076a') + 10, target: 'display', kind: 'circle'}]}
                                                        beats={beatsFor('N076', 'N076b')}
                                                        f={f}
                                                />
                                        </StageSlot>


                                        {/* S13 (N076c-N076l): Full 4-Step Exam Numerical with CarryOver chain */}
                                        <StageSlot from={S('N076c')} to={S('N076g')} transition="build" f={f}>
                                                <CaseCard
                                                        kicker="EXAM CASE · IMPORT BILL RETIREMENT"
                                                        variant="spotlight"
                                                        lines={[
                                                                {parts: [{text: 'Importer retires ', tone: 'plain'}, {text: '$25,000', tone: 'usd'}, {text: ' import bill (no forward).', tone: 'plain'}]},
                                                                {parts: [{text: 'Screen: Bid ', tone: 'plain'}, {text: '84.60', tone: 'buy'}, {text: ' / Ask ', tone: 'plain'}, {text: '84.64', tone: 'sell'}], at: S('N076d') + 120},
                                                                {parts: [{text: 'Margins: TT Sell ', tone: 'sell'}, {text: '+0.15%', tone: 'inr'}, {text: ' · Bill Sell ', tone: 'sell'}, {text: '+0.20%', tone: 'inr'}], at: S('N076d') + 260},
                                                        ]}
                                                        summary={f >= H('N076e') ? 'Step 1: OUT + Import Bill → Bill Selling (off Ask 84.64)' : undefined}
                                                        summaryAt={H('N076e')}
                                                        marks={[{at: S('N076d') + 160, target: 'row:1', kind: 'circle'}]}
                                                        beats={beatsFor('N076c', 'N076f')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076g')} to={S('N076i')} transition="build" f={f}>
                                                <CalcPress
                                                        title="STEP 2 · TT SELLING (ASK + 0.15%)"
                                                        carry={{
                                                                value: '84.64',
                                                                at: S('N076g'),
                                                                dur: 26,
                                                                fromX: 300,
                                                                fromY: 80,
                                                                toX: 820,
                                                                toY: 200,
                                                                accent: STAGE_P.sell,
                                                        }}
                                                        steps={[
                                                                {key: '84.64', display: '84.64', at: S('N076g') + 24, note: 'Ask'},
                                                                {key: '×', display: '84.64', at: S('N076g') + 60},
                                                                {key: '1.0015', display: '1.0015', at: S('N076g') + 100, note: '+0.15%'},
                                                                {key: '=', display: '84.76696', at: H('N076g'), note: 'TT Sell'},
                                                        ]}
                                                        marks={[{at: H('N076g') + 10, target: 'display', kind: 'circle'}]}
                                                        beats={beatsFor('N076g', 'N076h')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076i')} to={S('N076k')} transition="build" f={f}>
                                                <CalcPress
                                                        title="STEP 3 · BILL SELLING (TT SELL + 0.20%)"
                                                        carry={{
                                                                value: '84.76696',
                                                                at: S('N076i'),
                                                                dur: 26,
                                                                fromX: 300,
                                                                fromY: 80,
                                                                toX: 820,
                                                                toY: 200,
                                                                accent: STAGE_P.gold,
                                                        }}
                                                        steps={[
                                                                {key: '84.76696', display: '84.76696', at: S('N076i') + 24, note: 'TT Sell'},
                                                                {key: '×', display: '84.76696', at: S('N076i') + 60},
                                                                {key: '1.002', display: '1.002', at: S('N076i') + 100, note: '+0.20%'},
                                                                {key: '=', display: '84.9365', at: H('N076i'), note: 'Bill Sell'},
                                                        ]}
                                                        footnote="Trap: 84.64 x 1.002 = 84.8093 skips TT Selling!"
                                                        footnoteAt={S('N076j')}
                                                        marks={[{at: H('N076i') + 10, target: 'display', kind: 'box'}]}
                                                        beats={beatsFor('N076i', 'N076j')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot
                                                from={S('N076k')}
                                                to={S('N076m')}
                                                transition="build"
                                                zoom={{at: H('N076k'), until: S('N076m') - 10, scale: 1.06, originY: 50}}
                                                f={f}
                                        >
                                                <BigNumber
                                                        label="STEP 4 · $25,000 × 84.9365"
                                                        value={f >= H('N076k') ? '₹21,23,412.50' : '25,000 × 84.9365'}
                                                        sublabel="Total rupees payable by the importer"
                                                        tone="gold"
                                                        carry={{
                                                                value: '84.9365',
                                                                at: S('N076k'),
                                                                dur: 26,
                                                                fromX: 280,
                                                                fromY: 90,
                                                                toX: 820,
                                                                toY: 260,
                                                                accent: STAGE_P.gold,
                                                        }}
                                                        marks={[{at: H('N076k') + 12, target: 'value', kind: 'underline'}]}
                                                        beats={beatsFor('N076k', 'N076l')}
                                                        f={f}
                                                />
                                        </StageSlot>


                                        {/* S14 (N076m-N076y): Six Past-Exam Questions (rotating variants) */}
                                        <StageSlot from={S('N076m')} to={S('N076p')} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="PAST EXAM Q1 · WATCH NOT"
                                                        variant="default"
                                                        question="Which of these statements is NOT correct?"
                                                        options={[
                                                                {label: 'A', text: 'Collection bill uses TT Buying', at: S('N076n')},
                                                                {label: 'B', text: 'Bill Selling builds on TT Selling', at: S('N076n') + 120},
                                                                {label: 'C', text: 'Unpaid import bill flips to Buying', correct: true, at: S('N076n') + 240},
                                                                {label: 'D', text: 'Cancelled export forward uses TT Selling', at: S('N076n') + 360},
                                                        ]}
                                                        answer="C — Unpaid import bill stays Bill Selling (not an undo)"
                                                        holdEnd={H('N076n')}
                                                        marks={[{at: H('N076n') + 10, target: 'opt:C', kind: 'circle'}]}
                                                        beats={beatsFor('N076m', 'N076o')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076p')} to={S('N076r')} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="PAST EXAM Q2 · STATEMENTS"
                                                        variant="spotlight"
                                                        question="1. TT sits closer to market. 2. Bank sets margin. 3. Bill Sell builds on Ask."
                                                        answer="1 AND 2 ONLY — Statement 3 is the trap (Bill Sell builds on TT Sell)"
                                                        holdEnd={H('N076p')}
                                                        marks={[{at: H('N076p') + 10, target: 'answer', kind: 'tick'}]}
                                                        beats={beatsFor('N076p', 'N076q')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076r')} to={S('N076t')} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="PAST EXAM Q3 · CANCELLATION"
                                                        variant="split"
                                                        question="Exporter cancels his forward sale contract on the due date. Rate?"
                                                        answer="TT SELLING — bank undoes its purchase by selling on TT rung"
                                                        holdEnd={H('N076r')}
                                                        marks={[{at: H('N076r') + 10, target: 'answer', kind: 'box'}]}
                                                        beats={beatsFor('N076r', 'N076s')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076t')} to={S('N076v')} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="PAST EXAM Q4 · TYPED ANSWER"
                                                        variant="default"
                                                        question="Interbank 84.60 / 84.64 · TT Buy margin 0.05% · $10,000 inward → ₹?"
                                                        answer="₹8,45,577 (keys 84.60 × 0.9995 = 84.5577 × 10000)"
                                                        holdEnd={H('N076t')}
                                                        marks={[{at: H('N076t') + 10, target: 'answer', kind: 'underline'}]}
                                                        beats={beatsFor('N076t', 'N076u')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076v')} to={S('N076x')} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="PAST EXAM Q5 · EXPORT BILL"
                                                        variant="spotlight"
                                                        question="Bank negotiates an exporter's bill today; dollars reach Nostro later. Rate?"
                                                        answer="BILL BUYING — bank pays rupees first and waits for dollars"
                                                        holdEnd={H('N076v')}
                                                        marks={[{at: H('N076v') + 10, target: 'answer', kind: 'tick'}]}
                                                        beats={beatsFor('N076v', 'N076w')}
                                                        f={f}
                                                />
                                        </StageSlot>
                                        <StageSlot from={S('N076x')} to={S('N077')} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="PAST EXAM Q6 · MULTIPLIER"
                                                        variant="split"
                                                        question="Bill Selling margin is 0.20%. What do you multiply TT Selling by?"
                                                        answer="1.002 (1 + 0.0020)"
                                                        holdEnd={H('N076x')}
                                                        marks={[{at: H('N076x') + 10, target: 'answer', kind: 'circle'}]}
                                                        beats={beatsFor('N076x', 'N076y')}
                                                        f={f}
                                                />
                                        </StageSlot>


                                        {/* S15 (N077-N080a): Closing Recall MindMap */}
                                        <StageSlot from={S('N077')} to={S('N082')} transition="crossfade" f={f}>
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
                                        <StageSlot from={S('N082')} transition="crossfade" endScreenSafe f={f}>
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
