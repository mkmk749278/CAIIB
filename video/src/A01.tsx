// CAIIB BFM · Module A · Class 2 (A01): Merchant Forex Rates (r12 — zero-spoiler pauses, monotonic Zone 2 notes, N031 Bill Selling split, collision-free CalcPress/CompareColumns/CounterScene)
// Content, beats, CAP rules, PAUSES (44 holds), Pen marks, and live picture parts; layout from ./kit/stage.
import React from 'react';
import {Audio, staticFile, useCurrentFrame} from 'remotion';
import tl from './a01_lines.json';
import {
        BigNumber, CalcPress, Captions, CaseCard, ChapterMark, ChecklistCard, CompareColumns, CounterScene, DealTable, Dock, ExamStamp, Frame,
        HeaderBand, KeyPill, LadderBuild, LayerMode, MindMap, MoneyFlow, NoteItem, NoteLane, PauseSpec, QuizCard, RateBoard, RulePill,
        STAGE_P, ShopWindowScene, SplitStage, StageSlot, Timeline, TimelineScene, TitleCard, TrapTag, XF, makeFlow,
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
// Word-accurate frame lookup against voiced a01_lines.json words array
const W = (id: string, pat: RegExp, fallbackOffset = 0): number => {
        const line = by[id] as {words?: [string, number][]} | undefined;
        const base = S(id);
        if (!line || !line.words) return base + fallbackOffset;
        for (let i = 0; i < line.words.length; i++) {
                if (pat.test(line.words[i][0])) return base + line.words[i][1];
        }
        return base + fallbackOffset;
};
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
        {id: 'N066', q: 'Fresh inflow after crystallisation = TT Buying'},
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
// Per-sentence <= 4-word handwritten teacher cues for Zone 2 (spoiler-free; auto-yields to PauseBar)
const LINE_NOTES: Record<string, {cues: string[]; color?: string}> = {
        N001: {cues: ['Welcome back', 'One key question', 'Bank buy or sell?', 'Whose price?']},
        N002: {cues: ['Hold your answer', 'Never miss again', '7 recent exams', 'Forex sums matter'], color: STAGE_P.gold},
        N003: {cues: ['Monday morning counter', 'Four dollar rates', 'Two high, two low']},
        N004: {cues: ['Two customers walk in', 'Father: $18,000 out', 'Daughter college fees', 'Exporter: $40,000 bill', 'Demand on buyer']},
        N004a: {cues: ['Easy one first', 'Exporter dollars', 'In or out?'], color: STAGE_P.gold},
        N004b: {cues: ['Coming IN', 'Keep that word', 'Now the harder one'], color: STAGE_P.buy},
        N005: {cues: ['Father sends abroad', 'Higher or lower?', 'Make your choice'], color: STAGE_P.gold},
        N006: {cues: ['Common first thought', 'Customer buying rate?'], color: STAGE_P.sell},
        N007: {cues: ['Sounds logical', 'But wrong!', 'Here is why'], color: STAGE_P.sell},
        N008: {cues: ['Not customer price', 'It is bank price', 'Always bank side'], color: STAGE_P.gold},
        N009: {cues: ['Ask one thing', 'Currency IN or OUT?'], color: STAGE_P.blue},
        N010: {cues: ['In = Bank buys', 'Out = Bank sells', 'In means buy', 'Out means sell'], color: STAGE_P.buy},
        N011: {cues: ['Which number is which?', 'Airport money-changer', 'Buy low, sell high', 'Bank works same way', 'Bank sets margin'], color: STAGE_P.gold},
        N012: {cues: ['India: direct quote', 'Rupees per 1 dollar', 'Bank buys: fewer ₹', 'Bank sells: more ₹', 'Buy = lower number'], color: STAGE_P.buy},
        N013: {cues: ['Back to father', 'Dollars leaving bank', 'Going OUT', 'Bank sells', 'Pays higher rate'], color: STAGE_P.sell},
        N014: {cues: ['Now the exporter', 'Bill brings dollars', 'Coming IN', 'Bank buys', 'Gets lower rate'], color: STAGE_P.buy},
        N015: {cues: ['Wrong side trap', 'Customer vs bank', 'Stand on bank side'], color: STAGE_P.gold},
        N016: {cues: ['Test IN and OUT', 'Three quick ones', 'Case 1', '$2,500 sent home', 'Buy or sell?']},
        N017: {cues: ['Bank buying', 'Dollars come IN', 'Case 2', '$5,000 medical abroad', 'Buy or sell?'], color: STAGE_P.buy},
        N018: {cues: ['Bank selling', 'Dollars go OUT', 'Case 3', 'Importer pays supplier', 'Buy or sell?'], color: STAGE_P.sell},
        N019: {cues: ['Bank selling', 'Dollars leave bank', 'Not customer side', 'Always bank side'], color: STAGE_P.sell},
        N020: {cues: ['First core rule', 'IN: Buy, OUT: Sell', 'Buy = lower number'], color: STAGE_P.gold},
        N021: {cues: ['Two lower, two higher', 'Which buying rate?', 'Start at the source', 'Where rates begin'], color: STAGE_P.blue},
        N023: {cues: ['Interbank market first', 'Banks trade together', 'Quote: 85.40 / 85.42', 'Which is buying?'], color: STAGE_P.blue},
        N024: {cues: ['Lower: 85.40', 'Bid = bank buys', 'Higher: 85.42', 'Ask = bank sells'], color: STAGE_P.buy},
        N025: {cues: ['Gap = Spread', 'Here: 2 paise'], color: STAGE_P.gold},
        N025a: {cues: ['Spread: Ask minus Bid', 'Nothing more', 'June 2023 exam', 'Keep subtraction ready'], color: STAGE_P.gold},
        N026: {cues: ['Merchant market counter', 'Bank + customer', 'Bank adds margin', 'Sell up from Ask', 'Buy down from Bid', 'Picture a ladder', 'Sell up, buy down'], color: STAGE_P.blue},
        N027: {cues: ['How big is margin?', 'Each bank decides', 'FEDAI sets rules', 'Not the margin', 'Exam gives margin'], color: STAGE_P.gold},
        N028: {cues: ['Which rung applies?', 'Depends on timing', 'Rupees at counter', 'Dollars in Nostro'], color: STAGE_P.blue},
        N029: {cues: ['Same-moment move', 'Zero wait for bank', 'Nearest market rungs', 'TT = electronic transfer', 'Instant settlement'], color: STAGE_P.buy},
        N029a: {cues: ['TT Buy < Bid', 'TT Sell > Ask'], color: STAGE_P.gold},
        N030: {cues: ['More bank work', 'Pay early or docs', 'One rung further', 'These are bill rates'], color: STAGE_P.sell},
        N031: {cues: ['Bill Buying: export', 'Bank pays ₹ today', 'Dollars arrive later', 'Bill Selling: import', 'Bank handles docs', 'Extra work priced', 'Interest charged separately'], color: STAGE_P.sell},
        N032: {cues: ['Ladder top to bottom', '1. Bill Selling', '2. TT Selling', '3. Market Bid/Ask', '4. TT Buying', '5. Bill Buying', 'Five rungs total', 'Board shows four'], color: STAGE_P.gold},
        N033: {cues: ['Say 5 rungs', 'Top to bottom', 'Which is highest?'], color: STAGE_P.gold},
        N034: {cues: ['Top: Bill Selling', 'Bottom: Bill Buying', 'Bank pays first', 'Furthest out on buy'], color: STAGE_P.buy},
        N035: {cues: ['Build the board', 'Calculators out', 'TT Sell: +0.10%', 'TT Buy: -0.05%', 'Both bills: 0.15%', 'Note margins down', 'Use a multiplier', 'Percent / 100', 'Add or subtract 1', 'Works on any calc'], color: STAGE_P.gold},
        N036: {cues: ['TT Selling first', 'Ask + 0.10%', 'Times 1.001', '85.42 x 1.001 ='], color: STAGE_P.sell},
        N037: {cues: ['85.50542 on screen', 'Keep full figure', 'We reuse it soon', 'Board: 85.5054'], color: STAGE_P.sell},
        N038: {cues: ['TT Buying next', 'Bid - 0.05%', 'Times 0.9995', '85.40 x 0.9995 ='], color: STAGE_P.buy},
        N038a: {cues: ['85.3573'], color: STAGE_P.buy},
        N039: {cues: ['Your turn now', 'Bill Buy off Bid', 'Less 0.15%', 'What multiplier?', 'Press keys now'], color: STAGE_P.buy},
        N040: {cues: ['85.40 x 0.9985', '85.2719'], color: STAGE_P.buy},
        N041: {cues: ['Watch this trap', 'Sides built differently', 'Both buys off Bid', 'Import bill = outward', 'Plus extra work', 'Build on TT Sell', 'Add 0.15% there'], color: STAGE_P.sell},
        N042: {cues: ['Use full 85.50542', 'Times 1.0015', 'Press equals now'], color: STAGE_P.sell},
        N042a: {cues: ['85.6337', '85.5481 = Ask trap', 'Wrong base used', 'Follow exam base'], color: STAGE_P.sell},
        N042b: {cues: ['Real exam pattern', 'Ask, margin, rupees', 'June 2026: 8 sums', 'TT Sell first', 'Worth real marks'], color: STAGE_P.gold},
        N043: {cues: ['Look at all four', 'Exact Monday board', 'All four verified'], color: STAGE_P.gold},
        N044: {cues: ['Two ladder checks', 'Check 1', 'TT or Bill closer?']},
        N045: {cues: ['TT hugs market', 'Same-day movement', 'Check 2', 'Who fixes margin?'], color: STAGE_P.blue},
        N046: {cues: ['The bank itself', 'FEDAI sets which rate', 'Not margin size'], color: STAGE_P.blue},
        N048: {cues: ['Keep ladder clear', 'TT near, Bill out'], color: STAGE_P.gold},
        N049: {cues: ['You know ladder', 'One quick check', 'Ask or TT Selling?']},
        N049a: {cues: ['On TT Selling', 'Real counter deals', 'FEDAI decides each', 'Name rate first'], color: STAGE_P.gold},
        N051: {cues: ['Deal 1', 'Inward remittance'], color: STAGE_P.blue},
        N052: {cues: ['TT Buying', 'Already in Nostro'], color: STAGE_P.buy},
        N053: {cues: ['Deal 2', 'Outward living cost'], color: STAGE_P.blue},
        N054: {cues: ['TT Selling'], color: STAGE_P.sell},
        N055: {cues: ['Deal 3', 'Export bill bought', 'Discount or negotiate', 'Bank pays now'], color: STAGE_P.blue},
        N056: {cues: ['Bill Buying', 'Pays now, waits'], color: STAGE_P.buy},
        N057: {cues: ['Deal 4', 'Bill on collection', 'Collects money only', 'Pays after Nostro'], color: STAGE_P.gold},
        N058: {cues: ['Look again!', 'Pays after arrival', 'Zero waiting time', 'So: TT Buying'], color: STAGE_P.buy},
        N059: {cues: ['Deal 5', 'Retiring import bill', 'No forward contract', 'Which rate?'], color: STAGE_P.blue},
        N060: {cues: ['Bill Selling'], color: STAGE_P.sell},
        N061: {cues: ['Top override rule', 'Booked forward rate', 'Contract beats board', 'Full sums later', 'Next: cancellation rule'], color: STAGE_P.gold},
        N062: {cues: ['Deal goes wrong', 'Export bill bought', 'Buyer fails to pay', 'Turned into ₹ debt', 'Which rate?'], color: STAGE_P.gold},
        N063: {cues: ['Bill Buying?', 'Bill Selling?', 'Neither!', 'It is TT Selling'], color: STAGE_P.sell},
        N064: {cues: ['Think it through', 'Dollars never came', 'Exporter owes dollars', 'Bank sells to him'], color: STAGE_P.sell},
        N065: {cues: ['No docs move', 'Plain TT Selling', 'Called crystallisation', 'Bank policy days', 'Exam gives the day'], color: STAGE_P.sell},
        N066: {cues: ['Dollars arrive later?', 'Bank buys them now', 'Already in Nostro', 'TT Buy or contract'], color: STAGE_P.buy},
        N067: {cues: ['Cancellation rule', 'Exporter forward', 'Was bank purchase', 'Cancelled on due date', 'Undo = sell back', 'Use TT Selling'], color: STAGE_P.violet},
        N067a: {cues: ['Importer mirror', 'Was bank sale', 'Cancelled on due date', 'Undo = TT Buying', 'Early cancel = forward', 'Covered next class'], color: STAGE_P.violet},
        N068: {cues: ['Undo any deal', 'Flip on TT rung'], color: STAGE_P.violet},
        N069: {cues: ['Favourite exam trap', 'Paid under LC', 'Bank paid supplier', 'Importer is late', 'Does side flip?'], color: STAGE_P.gold},
        N070: {cues: ['No flip!', 'Compare both cases', 'Export = undo sale', 'Import = sale stands', 'Nothing is undone', 'Use Bill Selling'], color: STAGE_P.violet},
        N071: {cues: ['Three counter calls', 'Case 1', 'Importer advance out', 'Which rate?']},
        N072: {cues: ['TT Selling', 'Outward remittance', 'Case 2', 'Crystallised export bill', 'Dollars arrive later', 'Which rate now?'], color: STAGE_P.sell},
        N073: {cues: ['TT Buying', 'In Nostro now', 'Case 3', 'Forward at 85.30', 'Bill bought today', 'Which rate?'], color: STAGE_P.buy},
        N073a: {cues: ['Contract: 85.30', 'Contract beats board'], color: STAGE_P.gold},
        N074: {cues: ['Undo: flip on TT', 'Unpaid import: no flip'], color: STAGE_P.violet},
        N075: {cues: ['Back to counter', 'Father: $18,000 out', 'Which rate first?'], color: STAGE_P.gold},
        N075a: {cues: ['TT Selling', 'Board: 85.5054', '18,000 x 85.5054', 'Calculators ready'], color: STAGE_P.sell},
        N075b: {cues: ['₹15,39,097.20'], color: STAGE_P.sell},
        N076: {cues: ['Exporter: $40,000 bill', 'Which rate?'], color: STAGE_P.gold},
        N076a: {cues: ['Bill Buying', 'Board: 85.2719', 'How many rupees?'], color: STAGE_P.buy},
        N076b: {cues: ['₹34,10,876', 'Before waiting interest'], color: STAGE_P.buy},
        N076c: {cues: ['Full exam case', 'Screen + margins given', 'Build every rate', 'Calculators out'], color: STAGE_P.blue},
        N076d: {cues: ['Import bill: $25,000', 'No forward contract', 'Screen: 84.60 / 84.64', 'TT Sell: +0.15%', 'Bill Sell: +0.20%', 'TT Buy: 0.05%'], color: STAGE_P.blue},
        N076e: {cues: ['Step 1', 'Side and rung?'], color: STAGE_P.gold},
        N076f: {cues: ['Out = Bank sells', 'Import = Bill Selling', 'TT Buy margin?', 'Not needed!', 'Examiner decoy'], color: STAGE_P.sell},
        N076g: {cues: ['Step 2: TT Selling', 'Ask + 0.15%', '84.64 x 1.0015 ='], color: STAGE_P.sell},
        N076h: {cues: ['84.76696', 'Keep full display'], color: STAGE_P.sell},
        N076i: {cues: ['Step 3: Bill margin', 'Plus 0.20%', 'x 1.002, round 4'], color: STAGE_P.sell},
        N076j: {cues: ['84.9365', '84.8093 = Ask trap', 'Planted wrong option'], color: STAGE_P.sell},
        N076k: {cues: ['Step 4: Rupees', 'For $25,000', '25000 x 84.9365 ='], color: STAGE_P.gold},
        N076l: {cues: ['₹21,23,412.50', 'Each step feeds next', 'Today exam style'], color: STAGE_P.gold},
        N076m: {cues: ['Six past questions', 'Recent exam style', 'Answer in pause'], color: STAGE_P.gold},
        N076n: {cues: ['Q1: Watch NOT', 'Which is NOT right?', 'Read A to D', 'A: Collection, TT Buy', 'B: Import LC, stay', 'C: FEDAI fixes margin', 'D: Forward beats board'], color: STAGE_P.blue},
        N076o: {cues: ['Answer: C', 'FEDAI sets which rate', 'Bank sets margin'], color: STAGE_P.gold},
        N076p: {cues: ['Q2: Statement check', '1: TT near market', '2: Bill Buy lowest', '3: Ask plus margin', 'Which are correct?'], color: STAGE_P.blue},
        N076q: {cues: ['1 and 2 only', '3 is the trap', 'Built on TT Selling'], color: STAGE_P.gold},
        N076r: {cues: ['Q3: Cancellation', 'Exporter forward sale', 'Cancelled on due date', 'Which undo rate?'], color: STAGE_P.blue},
        N076s: {cues: ['TT Selling', 'Undo buy by selling', 'On the TT rung'], color: STAGE_P.sell},
        N076t: {cues: ['Q4: Typed answer', '84.60 / 84.64', 'TT Buy: -0.05%', '$10,000 inward', 'How many rupees?'], color: STAGE_P.blue},
        N076u: {cues: ['₹8,45,577', '84.60 x 0.9995', '84.5577 x 10,000'], color: STAGE_P.buy},
        N076v: {cues: ['Q5: Export bill', 'Negotiated today', 'Dollars arrive later', 'Which rate?'], color: STAGE_P.blue},
        N076w: {cues: ['Bill Buying', 'Pays now, waits'], color: STAGE_P.buy},
        N076x: {cues: ['Q6: Multiplier', 'Bill margin: 0.20%', 'Multiply TT Sell by?'], color: STAGE_P.blue},
        N076y: {cues: ['1.002', '1 + percentage'], color: STAGE_P.gold},
        N077: {cues: ['Build the map', 'Say before reveal', 'Step 1', 'First counter check?'], color: STAGE_P.buy},
        N078: {cues: ['IN or OUT?', 'In = Bank buys', 'Out = Bank sells', 'Step 2', 'TT vs Bill?'], color: STAGE_P.buy},
        N079: {cues: ['Same-day = TT', 'Wait or docs: Bill', 'Step 3: Undo', 'Importer cancels due', 'Which rate?'], color: STAGE_P.blue},
        N080: {cues: ['Undo: TT Buying', 'Import bill: no flip', 'Whole lesson done'], color: STAGE_P.gold},
        N080a: {cues: ['Pick side & build', 'Handle traps too', 'Review any pause', 'Ladder or cases'], color: STAGE_P.buy},
        N081: {cues: ['Small homework', 'Draw 5-rung ladder', 'Two minutes tonight'], color: STAGE_P.gold},
        N082: {cues: ['Next: Nostro account', 'Follow the dollars', 'What happens abroad?'], color: STAGE_P.blue},
        N083: {cues: ['Well done today', 'Keep counter clear', 'See you soon'], color: STAGE_P.gold},
};
// Union of SENT and voiced word-level sentence starts so zero spoken sentences miss a beat
const sentStartsFor = (ln: typeof LS[number]): number[] => {
        const raw: number[] = [...(SENT[ln.id] ?? [ln.start])];
        const ws = (ln as {words?: [string, number][]}).words;
        if (ws && ws.length > 0) {
                raw.push(ln.start + ws[0][1]);
                for (let i = 0; i < ws.length - 1; i++) {
                        if (/[.?!;:]$/.test(ws[i][0]) && !/^[A-D]\.$/.test(ws[i][0])) raw.push(ln.start + ws[i + 1][1]);
                }
        }
        raw.sort((a, b) => a - b);
        const out: number[] = [];
        for (const t of raw) {
                if (out.length === 0 || t - out[out.length - 1] >= 12) out.push(t);
        }
        return out.length > 0 ? out : [ln.start];
};
const NOTES: NoteItem[] = (() => {
        const raw: {from: number; text: string; color?: string}[] = [];
        for (const ln of LS) {
                const spec = LINE_NOTES[ln.id];
                if (!spec || spec.cues.length === 0) continue;
                const sents = sentStartsFor(ln);
                const anchors: number[] = [];
                for (let i = 0; i < sents.length; i++) {
                        const s0 = ln.id === 'N001' && i === 0 ? 0 : sents[i];
                        const s1 = i + 1 < sents.length ? sents[i + 1] : ln.start + ln.dur;
                        anchors.push(s0);
                        for (let t = s0 + 90; t < s1 - 32; t += 90) anchors.push(t);
                }
                let lastCueIdx = -1;
                for (let i = 0; i < anchors.length; i++) {
                        const cueIdx = anchors.length <= 1
                                ? 0
                                : Math.min(spec.cues.length - 1, Math.floor((i * spec.cues.length) / anchors.length));
                        if (cueIdx === lastCueIdx) continue;
                        lastCueIdx = cueIdx;
                        const text = spec.cues[cueIdx];
                        let from = anchors[i];
                        if (raw.length > 0 && from - raw[raw.length - 1].from < 10) from = raw[raw.length - 1].from + 10;
                        raw.push({from, text, color: spec.color});
                }
        }
        return raw.map((item, idx) => ({
                from: item.from,
                to: idx + 1 < raw.length ? raw[idx + 1].from - 1 : TOTAL,
                text: item.text,
                color: item.color,
        }));
})();
// Generates beats on every sentence start plus 3.0 s (90 f) subdivisions on long sentences
const beatsFor = (fromId: string, toId: string): number[] => {
        const a = S(fromId);
        const b = H(toId);
        const out: number[] = [];
        for (const ln of LS) {
                if (ln.start + ln.dur < a || ln.start > b) continue;
                const sents = sentStartsFor(ln);
                for (let i = 0; i < sents.length; i++) {
                        const s0 = sents[i];
                        const s1 = i + 1 < sents.length ? sents[i + 1] : ln.start + ln.dur;
                        out.push(s0);
                        for (let t = s0 + 90; t < s1 - 30; t += 90) out.push(t);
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
                                                        <ExamStamp at={0} until={S('N008') - XF} f={f}>7 recent cycles</ExamStamp>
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
                                                        <TrapTag at={S('N041')} until={S('N049') - XF} f={f}>Bill Sell builds on TT Sell</TrapTag>
                                                        <KeyPill at={S('N037')} until={S('N051') - XF} f={f}>Keep 4 decimals</KeyPill>
                                                </>
                                        )}
                                        {f >= S('N051') && f < S('N062') && (
                                                <>
                                                        <TrapTag at={H('N057')} until={S('N062') - XF} f={f}>Collection bill → TT Buying</TrapTag>
                                                        <RulePill at={S('N061')} until={S('N062') - XF} f={f}>Forward overrides board</RulePill>
                                                </>
                                        )}
                                        {f >= S('N062') && f < S('N075') && (
                                                <>
                                                        <RulePill at={S('N068')} until={S('N075') - XF} f={f}>Undo → Flip on TT</RulePill>
                                                        <TrapTag at={H('N069')} until={S('N075') - XF} f={f}>Unpaid import → Bill Sell</TrapTag>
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
{/* S1 (N001-N002, 23.6s): Opening Title */}
                                        <StageSlot from={0} to={S('N003')} transition="crossfade" f={f}>
                                                <TitleCard
                                                        kicker="CAIIB · BFM · MODULE A · CLASS 2"
                                                        title="Merchant Forex Rates"
                                                        subtitle="Whose price is on the counter board?"
                                                        badge="ASKED IN 7 RECENT CYCLES"
                                                        beats={beatsFor('N001', 'N002')} f={f} />
                                        </StageSlot>
{/* S2a (N003-N004a, 38.3s): Monday Morning Rate Board */}
                                        <StageSlot from={S('N003')} to={S('N005')} transition="build" f={f}>
                                                <RateBoard
                                                        title="MONDAY BOARD · 1 USD IN INR"
                                                        subtitle="4 CUSTOMER RATES"
                                                        rows={[
                                                                {id: 'bs', label: 'Bill Selling', value: '85.6337', tone: 'sell', tag: 'OUT', at: S('N003') + 20},
                                                                {id: 'tts', label: 'TT Selling', value: '85.5054', tone: 'sell', tag: 'OUT', at: S('N003') + 40},
                                                                {id: 'ttb', label: 'TT Buying', value: '85.3573', tone: 'buy', tag: 'IN', at: S('N003') + 60},
                                                                {id: 'bb', label: 'Bill Buying', value: '85.2719', tone: 'buy', tag: 'IN', at: S('N003') + 80},
                                                        ]}
                                                        highlightId={f >= H('N004a') ? 'bb' : undefined}
                                                        beats={beatsFor('N003', 'N004a')} f={f} />
                                        </StageSlot>
{/* S2b (N005-N007, 21.2s): Father & Exporter vs Board */}
                                        <StageSlot from={S('N005')} to={S('N008')} transition="build" f={f}>
                                                <SplitStage
                                                        ratio="1.25fr 0.75fr"
                                                        left={
                                                                <CaseCard
                                                                        kicker="TWO CUSTOMERS"
                                                                        lines={[
                                                                                {parts: [{text: 'Exporter: ', tone: 'plain'}, {text: '$40,000 (coming IN)', tone: 'usd'}], at: S('N005')},
                                                                                {parts: [{text: 'Father: ', tone: 'plain'}, {text: '$18,000 (higher or lower?)', tone: 'usd'}], at: S('N005') + 35},
                                                                                {parts: [{text: 'Trap: ', tone: 'warn'}, {text: 'Buying rate?', tone: 'plain'}], at: S('N006')},
                                                                        ]}
                                                                        summary="WRONG — BANK'S PRICE!"
                                                                        summaryAt={S('N007')}
                                                                        beats={beatsFor('N005', 'N007')} f={f} />
                                                        }
                                                        right={
                                                                <RateBoard
                                                                        title="WHICH SIDE?"
                                                                        rows={[
                                                                                {id: 'hi', label: 'Higher', value: '85.50 / 85.63', tone: 'sell'},
                                                                                {id: 'lo', label: 'Lower', value: '85.27 / 85.35', tone: 'buy'},
                                                                        ]}
                                                                        highlightId={f >= S('N007') ? 'hi' : undefined}
                                                                        beats={beatsFor('N005', 'N007')} f={f} />
                                                        }
                                                />
                                        </StageSlot>
{/* S3a (N008-N010, 24.3s): Bank's Counter Rule (IN=BUY / OUT=SELL) */}
                                        <StageSlot from={S('N008')} to={S('N011')} transition="build" f={f}>
                                                <CounterScene
                                                        title="BANK'S SIDE · IN = BUY · OUT = SELL"
                                                        who="Customer" worldLabel="FOREIGN BANK"
                                                        direction={f >= W('N010', /^going$/i, 90) ? 'out' : 'in'} amount="FX FLOW"
                                                        mode="swift"
                                                        travelAt={S('N009')} flipAt={S('N010')}
                                                        beats={beatsFor('N008', 'N010')} f={f} />
                                        </StageSlot>
{/* S3b (N011-N012, 32.3s): SIGNATURE METAPHOR #1 — Airport Money-Changer Shop Window */}
                                        <StageSlot from={S('N011')} to={S('N013')} transition="build" f={f}>
                                                <ShopWindowScene
                                                        title="AIRPORT MONEY-CHANGER · DIRECT QUOTE"
                                                        buyLabel="BANK BUYS LOW"
                                                        buyRate="85.40"
                                                        sellLabel="BANK SELLS HIGH"
                                                        sellRate="85.42"
                                                        spreadText="DIRECT QUOTE: RUPEES PER 1 USD · BUY LOW, SELL HIGH"
                                                        caption="INDIA = DIRECT"
                                                        revealSellAt={W('N011', /^sells$/i, 120)}
                                                        spreadAt={S('N012')}
                                                        beats={beatsFor('N011', 'N012')} f={f} />
                                        </StageSlot>
{/* S3c (N013, 9.8s): Father's Wire OUT -> Bank Sells */}
                                        <StageSlot from={S('N013')} to={S('N014')} transition="build" f={f}>
                                                <CounterScene
                                                        title="FATHER'S WIRE · DOLLARS LEAVE BANK"
                                                        who="Father" worldLabel="US UNIVERSITY"
                                                        direction="out" amount="$18,000"
                                                        rate="85.5054"
                                                        mode="swift"
                                                        travelAt={S('N013') + 14} flipAt={S('N013') + 70}
                                                        marks={[{at: S('N013') + 130, target: 'rate', kind: 'circle'}, {at: W('N013', /^sells/i, 211), target: 'rate', kind: 'box'}]}
                                                        beats={beatsFor('N013', 'N013')} f={f} />
                                        </StageSlot>
{/* S3d (N014-N015, 15.9s): Exporter's Bill IN -> Bank Buys */}
                                        <StageSlot from={S('N014')} to={S('N016')} transition="build" f={f}>
                                                <CounterScene
                                                        title="EXPORTER'S BILL · DOLLARS ENTER BANK"
                                                        who="Exporter" worldLabel="FOREIGN BUYER"
                                                        direction="in" amount="$40,000"
                                                        rate={f >= W('N014', /^he$/i, 181) ? '85.2719' : undefined}
                                                        mode="notes"
                                                        travelAt={S('N014') + 14} flipAt={S('N014') + 65}
                                                        marks={[{at: W('N014', /^he$/i, 181), target: 'rate', kind: 'circle'}, {at: W('N014', /^lower/i, 201), target: 'rate', kind: 'underline'}]}
                                                        beats={beatsFor('N014', 'N015')} f={f} />
                                        </StageSlot>
{/* S4 (N016-N020): 3 Quick In/Out Checks (N017 verified: sister's medical treatment) */}
                                        <StageSlot from={S('N016')} to={W('N017', /^two/i, 95)} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="QUICK CHECK 1 OF 3"
                                                        question="A son abroad sends $2,500 home to his mother. Buying or selling?"
                                                        options={[
                                                                {label: 'A', text: 'Buying rate (dollars come IN)', correct: true, at: S('N016') + 90},
                                                                {label: 'B', text: 'Selling rate (dollars go OUT)', at: S('N016') + 120},
                                                        ]}
                                                        holdEnd={H('N016')} answer="Buying — dollars come into the bank"
                                                        beats={beatsFor('N016', 'N017')} f={f} />
                                        </StageSlot>
                                        <StageSlot from={W('N017', /^two/i, 95)} to={W('N018', /^three/i, 95)} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="QUICK CHECK 2 OF 3"
                                                        question="Customer sends $5,000 abroad for his sister's medical treatment. Which rate?"
                                                        options={[
                                                                {label: 'A', text: 'Buying rate (dollars come IN)', at: W('N017', /^two/i, 95) + 30},
                                                                {label: 'B', text: 'Selling rate (dollars go OUT)', correct: true, at: W('N017', /^two/i, 95) + 60},
                                                        ]}
                                                        holdEnd={H('N017')} answer="Selling — dollars leave the bank"
                                                        beats={beatsFor('N017', 'N018')} f={f} />
                                        </StageSlot>
                                        <StageSlot from={W('N018', /^three/i, 95)} to={S('N020')} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="QUICK CHECK 3 OF 3"
                                                        question="Importer asks for dollars to pay his overseas supplier. Which rate?"
                                                        options={[
                                                                {label: 'A', text: 'Buying rate (dollars come IN)', at: W('N018', /^three/i, 95) + 30},
                                                                {label: 'B', text: 'Selling rate (dollars go OUT)', correct: true, at: W('N018', /^three/i, 95) + 60},
                                                        ]}
                                                        holdEnd={H('N018')} answer="Selling — dollars leave the bank to pay the supplier"
                                                        marks={[{at: W('N019', /^those/i, 36), target: 'opt:B', kind: 'box'}, {at: W('N019', /^tempting/i, 135), target: 'answer', kind: 'underline'}]}
                                                        beats={beatsFor('N018', 'N019')} f={f} />
                                        </StageSlot>
{/* S4b (N020, 9.6s): Core Rule #1 Recap Card */}
                                        <StageSlot from={S('N020')} to={S('N021')} transition="build" f={f}>
                                                <CaseCard
                                                        kicker="CORE RULE #1 · ALWAYS THE BANK'S SIDE"
                                                        lines={[
                                                                {parts: [{text: 'Currency coming IN -> ', tone: 'plain'}, {text: 'Bank BUYS', tone: 'buy'}], at: W('N020', /^in$/i, 79)},
                                                                {parts: [{text: 'Currency going OUT -> ', tone: 'plain'}, {text: 'Bank SELLS', tone: 'sell'}], at: W('N020', /^out$/i, 147)},
                                                                {parts: [{text: 'Bank BUYING = ', tone: 'plain'}, {text: 'always the lower number', tone: 'inr'}], at: W('N020', /^buying/i, 211)},
                                                        ]}
                                                        summary="STAND ON THE BANK'S SIDE OF THE COUNTER"
                                                        summaryAt={W('N020', /^lower/i, 260)}
                                                        beats={beatsFor('N020', 'N020')} f={f} />
                                        </StageSlot>
{/* S5a (N021-N022, 9.3s): Why 2 Buying and 2 Selling Rates? */}
                                        <StageSlot from={S('N021')} to={S('N023')} transition="build" f={f}>
                                                <CaseCard
                                                        kicker="NEXT QUESTION"
                                                        lines={[
                                                                {parts: [{text: 'Board had ', tone: 'plain'}, {text: '2 lower buying rates', tone: 'buy'}, {text: ' and ', tone: 'plain'}, {text: '2 higher selling rates', tone: 'sell'}], at: S('N021')},
                                                                {parts: [{text: 'Which buying rate? ', tone: 'warn'}, {text: 'Look behind the counter first.', tone: 'plain'}], at: S('N021') + 95},
                                                        ]}
                                                        beats={beatsFor('N021', 'N021')} f={f} />
                                        </StageSlot>
{/* S5b (N023-N025a, 45.3s): Interbank Bid / Ask / Spread */}
                                        <StageSlot from={S('N023')} to={S('N026')} transition="build" f={f}>
                                                <RateBoard
                                                        title="INTERBANK MARKET · BANK TO BANK"
                                                        subtitle="NO CUSTOMER MARGIN YET"
                                                        rows={[
                                                                {id: 'bid', label: 'BID (Bank Buys)', value: '85.40', tone: 'buy', tag: 'LOW', at: S('N023') + 60},
                                                                {id: 'ask', label: 'ASK (Bank Sells)', value: '85.42', tone: 'sell', tag: 'HIGH', at: S('N023') + 95},
                                                                {id: 'spd', label: 'SPREAD (Ask - Bid)', value: '0.02 (2 paise)', tone: 'gold', tag: 'GAP', at: S('N025')},
                                                        ]}
                                                        highlightId={f >= S('N025') ? 'spd' : f >= W('N024', /^higher|^ask/i, 170) ? 'ask' : f >= S('N024') ? 'bid' : undefined}
                                                        marks={[{at: S('N025a'), target: 'row:spd', kind: 'underline'}]}
                                                        beats={beatsFor('N023', 'N025a')} f={f} />
                                        </StageSlot>
{/* S6a (N026-N027, 34.5s): SIGNATURE METAPHOR #2 — Physical Ladder right on "Picture a ladder" */}
                                        <StageSlot from={S('N026')} to={S('N028')} transition="build" f={f}>
                                                <LadderBuild
                                                        title="PICTURE A LADDER · BANK ADDS ITS OWN MARGIN"
                                                        bid="85.40" ask="85.42"
                                                        rungs={[
                                                                {id: 'bs', label: 'Bill Selling', margin: 'Higher', value: 'TOP RUNG', side: 'sell', at: W('N026', /^ladder/i, 150) + 120},
                                                                {id: 'tts', label: 'TT Selling', margin: '+ Margin', value: 'ABOVE ASK', side: 'sell', at: W('N026', /^ladder/i, 150) + 60},
                                                                {id: 'ttb', label: 'TT Buying', margin: '- Margin', value: 'BELOW BID', side: 'buy', at: W('N026', /^ladder/i, 150) + 60},
                                                                {id: 'bb', label: 'Bill Buying', margin: 'Lower', value: 'BOTTOM RUNG', side: 'buy', at: W('N026', /^ladder/i, 150) + 120},
                                                        ]}
                                                        marks={[{at: S('N027') + 40, target: 'row:Interbank', kind: 'box'}]}
                                                        beats={beatsFor('N026', 'N027')} f={f} />
                                        </StageSlot>
{/* S6b (N028-N030, 39.7s): Timing Rule -> TT Rungs vs Bill Rungs */}
                                        <StageSlot from={S('N028')} to={S('N031')} transition="build" f={f}>
                                                <LadderBuild
                                                        title="TIMING RULE · SAME-DAY TT vs WAITING BILL"
                                                        bid="85.40" ask="85.42"
                                                        rungs={[
                                                                {id: 'bs', label: 'Bill Selling', margin: 'Docs + work', value: 'OUTER SELL', side: 'sell', at: W('N030', /^documents/i, 155)},
                                                                {id: 'tts', label: 'TT Selling', margin: 'Same moment', value: 'INNER SELL', side: 'sell', at: S('N029') + 40},
                                                                {id: 'ttb', label: 'TT Buying', margin: 'Same moment', value: 'INNER BUY', side: 'buy', at: S('N029') + 40},
                                                                {id: 'bb', label: 'Bill Buying', margin: 'Pay & wait', value: 'OUTER BUY', side: 'buy', at: W('N030', /^paying/i, 66)},
                                                        ]}
                                                        highlightId={f >= W('N030', /^documents/i, 155) ? 'bs' : f >= W('N030', /^paying/i, 66) ? 'bb' : f >= S('N029') ? 'ttb' : undefined}
                                                        marks={[{at: W('N030', /^bill/i, 263), target: 'rung:bb', kind: 'circle'}]}
                                                        beats={beatsFor('N028', 'N030')} f={f} />
                                        </StageSlot>
{/* S6c1 (N031 first half): Nostro Wait Timeline -> Why Bill Buying Sits Lowest */}
                                        <StageSlot from={S('N031')} to={W('N031', /^importer|^import/i, 360)} transition="build" f={f}>
                                                <TimelineScene
                                                        title="BILL BUYING · BANK PAYS TODAY & WAITS"
                                                        itemLabel="EXPORT BILL"
                                                        travelFrom={S('N031') + 20} travelTo={S('N031') + 260}
                                                        stages={[
                                                                {label: 'Today', sub: 'Rupees Paid Out', tone: 'gold', at: S('N031') + 12},
                                                                {label: 'In Transit', sub: 'Docs Abroad', tone: 'blue', at: S('N031') + 110},
                                                                {label: 'Weeks Later', sub: '$ Reach Nostro', tone: 'buy', at: S('N031') + 210},
                                                        ]}
                                                        verdict="LONGER WAIT -> BIGGER MARGIN -> LOWEST RATE"
                                                        verdictAt={S('N031') + 265}
                                                        beats={beatsFor('N031', 'N031')} f={f} />
                                        </StageSlot>
{/* S6c2 (N031 second half): Bill Selling -> Importer Docs & Extra Work */}
                                        <StageSlot from={W('N031', /^importer|^import/i, 360)} to={S('N032')} transition="build" f={f}>
                                                <TimelineScene
                                                        title="BILL SELLING · IMPORTER BILL & DOCS"
                                                        itemLabel="IMPORT BILL"
                                                        travelFrom={W('N031', /^importer|^import/i, 360) + 20} travelTo={W('N031', /^importer|^import/i, 360) + 220}
                                                        stages={[
                                                                {label: 'Docs Arrive', sub: 'Shipping Papers', tone: 'gold', at: W('N031', /^importer|^import/i, 360) + 12},
                                                                {label: 'Bank Checks', sub: 'Extra Work Priced', tone: 'blue', at: W('N031', /^importer|^import/i, 360) + 100},
                                                                {label: 'Importer Pays', sub: 'Highest Rate', tone: 'sell', at: W('N031', /^importer|^import/i, 360) + 190},
                                                        ]}
                                                        verdict="EXTRA DOC WORK -> HIGHEST RATE (INTEREST SEPARATE)"
                                                        verdictAt={W('N031', /^interest/i, 504)}
                                                        beats={beatsFor('N031', 'N031')} f={f} />
                                        </StageSlot>
{/* S6d (N032-N034, 42.3s): Full 5-Rung Ladder Top to Bottom */}
                                        <StageSlot from={S('N032')} to={S('N035')} transition="build" f={f}>
                                                <LadderBuild
                                                        title="FIVE RUNGS · TOP TO BOTTOM"
                                                        bid="85.40" ask="85.42"
                                                        rungs={[
                                                                {id: 'bs', label: '1. Bill Selling', margin: 'Highest', value: '85.6337', side: 'sell', at: W('N032', /^bill/i, 50)},
                                                                {id: 'tts', label: '2. TT Selling', margin: 'Above Ask', value: '85.5054', side: 'sell', at: W('N032', /^t-?t/i, 95)},
                                                                {id: 'ttb', label: '4. TT Buying', margin: 'Below Bid', value: '85.3573', side: 'buy', at: S('N032') + 260},
                                                                {id: 'bb', label: '5. Bill Buying', margin: 'Lowest', value: '85.2719', side: 'buy', at: S('N032') + 340},
                                                        ]}
                                                        highlightId={f >= S('N034') + 120 ? 'bb' : f >= S('N034') ? 'bs' : undefined}
                                                        marks={[{at: S('N034'), target: 'rung:bs', kind: 'circle'}, {at: S('N034') + 130, target: 'rung:bb', kind: 'circle'}]}
                                                        beats={beatsFor('N032', 'N034')} f={f} />
                                        </StageSlot>
{/* S7a (N035, 39.6s): Today's Margins Card */}
                                        <StageSlot from={S('N035')} to={S('N036')} transition="build" f={f}>
                                                <CaseCard
                                                        kicker="CALCULATORS OUT · TODAY'S MARGINS"
                                                        lines={[
                                                                {parts: [{text: 'Interbank: ', tone: 'plain'}, {text: 'Bid 85.40', tone: 'buy'}, {text: ' / ', tone: 'plain'}, {text: 'Ask 85.42', tone: 'sell'}], at: S('N035') + 40},
                                                                {parts: [{text: 'TT Selling: ', tone: 'sell'}, {text: '+0.10% on Ask', tone: 'plain'}, {text: '  |  TT Buying: ', tone: 'buy'}, {text: '-0.05% off Bid', tone: 'plain'}], at: S('N035') + 260},
                                                                {parts: [{text: 'Bill Buying: ', tone: 'buy'}, {text: '-0.15% off Bid', tone: 'plain'}, {text: '  |  Bill Selling: ', tone: 'sell'}, {text: '+0.15% on TT Sell', tone: 'warn'}], at: S('N035') + 520},
                                                        ]}
                                                        summary="KEEP 5 DECIMALS UNTIL THE FINAL ANSWER"
                                                        summaryAt={S('N035') + 780}
                                                        beats={beatsFor('N035', 'N035')} f={f} />
                                        </StageSlot>
{/* S7b (N036-N037, 33.8s): CalcPress TT Selling */}
                                        <StageSlot from={S('N036')} to={S('N038')} transition="build" f={f}>
                                                <CalcPress
                                                        title="1. TT SELLING · ASK + 0.10%"
                                                        steps={[
                                                                {key: '85.42', display: '85.42', at: S('N036') + 30},
                                                                {key: '×', display: '85.42', at: W('N036', /^adding/i, 120)},
                                                                {key: '1.001', display: '1.001', at: S('N036') + 250},
                                                                {key: '=', display: '85.50542', at: H('N036')},
                                                        ]}
                                                        footnote="Write down 85.50542 — we will reuse this exact number!"
                                                        footnoteAt={S('N037') + 90}
                                                        marks={[{at: S('N037') + 40, target: 'display', kind: 'circle'}]}
                                                        beats={beatsFor('N036', 'N037')} f={f} />
                                        </StageSlot>
{/* S7c (N038, 23.8s): CalcPress TT Buying */}
                                        <StageSlot from={S('N038')} to={S('N039')} transition="build" f={f}>
                                                <CalcPress
                                                        title="2. TT BUYING · BID - 0.05%"
                                                        steps={[
                                                                {key: '85.40', display: '85.40', at: S('N038') + 25},
                                                                {key: '×', display: '85.40', at: S('N038') + 180},
                                                                {key: '0.9995', display: '0.9995', at: S('N038') + 240},
                                                                {key: '=', display: '85.3573', at: H('N038')},
                                                        ]}
                                                        footnote="Subtracting 0.05% = multiplying by 0.9995"
                                                        footnoteAt={H('N038') + 20}
                                                        beats={beatsFor('N038', 'N038a')} f={f} />
                                        </StageSlot>
{/* S7d (N039-N040, 33.1s): CalcPress Bill Buying */}
                                        <StageSlot from={S('N039')} to={S('N041')} transition="build" f={f}>
                                                <CalcPress
                                                        title="3. BILL BUYING · BID - 0.15%"
                                                        steps={[
                                                                {key: '85.40', display: '85.40', at: S('N039') + 25},
                                                                {key: '×', display: '85.40', at: S('N039') + 180},
                                                                {key: f >= H('N039') ? '0.9985' : '?', display: f >= H('N039') ? '0.9985' : '?', at: H('N039')},
                                                                {key: '=', display: '85.2719', at: H('N039') + 75},
                                                        ]}
                                                        footnote="Both buying rates come directly off the Bid (85.40)"
                                                        footnoteAt={S('N040') + 60}
                                                        beats={beatsFor('N039', 'N040')} f={f} />
                                        </StageSlot>
{/* S7e (N041, 21.4s): Break 4-CalcPress run -> Asymmetric Build Rule Card */}
                                        <StageSlot from={S('N041')} to={S('N042')} transition="build" f={f}>
                                                <CaseCard
                                                        kicker="EXAM TRAP · TWO SIDES BUILT DIFFERENTLY"
                                                        lines={[
                                                                {parts: [{text: 'Buying side: ', tone: 'buy'}, {text: 'both TT & Bill come off BID (85.40)', tone: 'plain'}], at: S('N041') + 70},
                                                                {parts: [{text: 'Selling side: ', tone: 'sell'}, {text: 'Bill Selling stacks on TT SELLING (85.50542)', tone: 'warn'}], at: S('N041') + 260},
                                                        ]}
                                                        summary="NEVER ADD BILL MARGIN DIRECTLY TO THE ASK"
                                                        summaryAt={S('N041') + 420}
                                                        beats={beatsFor('N041', 'N041')} f={f} />
                                        </StageSlot>
{/* S7f (N042-N042b, 43.5s): CalcPress Bill Selling with VISIBLE CarryOver Flight */}
                                        <StageSlot from={S('N042')} to={S('N043')} transition="build" f={f}>
                                                <CalcPress
                                                        title="4. BILL SELLING · TT SELLING + 0.15%"
                                                        carry={{value: '85.50542', at: S('N042') + 16, dur: 32, fromX: 240, fromY: 165, toX: 780, toY: 245, accent: STAGE_P.sell,}}
                                                        steps={[
                                                                {key: '85.50542', display: '85.50542', at: S('N042') + 48},
                                                                {key: '×', display: '85.50542', at: S('N042') + 130},
                                                                {key: '1.0015', display: '1.0015', at: S('N042') + 185},
                                                                {key: '=', display: '85.6337', at: H('N042')},
                                                        ]}
                                                        footnote="Wrong base (85.42 x 1.0015) gives 85.5481 — classic exam trap!"
                                                        footnoteAt={S('N042a') + 95}
                                                        marks={[{at: H('N042') + 16, target: 'display', kind: 'circle'}]}
                                                        beats={beatsFor('N042', 'N042b')} f={f} />
                                        </StageSlot>
{/* S7g (N043, 6.7s): Rebuilt Monday Board */}
                                        <StageSlot from={S('N043')} to={S('N044')} transition="build" f={f}>
                                                <RateBoard
                                                        title="MONDAY BOARD · BUILT FROM SCRATCH"
                                                        subtitle="EXACT MATCH"
                                                        rows={[
                                                                {id: 'bs', label: 'Bill Selling', value: '85.6337', tone: 'sell', tag: 'OUT'},
                                                                {id: 'tts', label: 'TT Selling', value: '85.5054', tone: 'sell', tag: 'OUT'},
                                                                {id: 'ttb', label: 'TT Buying', value: '85.3573', tone: 'buy', tag: 'IN'},
                                                                {id: 'bb', label: 'Bill Buying', value: '85.2719', tone: 'buy', tag: 'IN'},
                                                        ]}
                                                        marks={[{at: S('N043') + 30, target: 'row:bs', kind: 'tick'}, {at: S('N043') + 60, target: 'row:bb', kind: 'tick'}]}
                                                        beats={beatsFor('N043', 'N043')} f={f} />
                                        </StageSlot>
{/* S8 (N044-N050): 3 Ladder Quick Checks */}
                                        <StageSlot from={S('N044')} to={W('N045', /^two/i, 150)} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="LADDER CHECK 1 OF 3"
                                                        question="TT rates or bill rates: which sit closer to the interbank market?"
                                                        options={[
                                                                {label: 'A', text: 'TT rates (money moves at the same time)', correct: true, at: S('N044') + 50},
                                                                {label: 'B', text: 'Bill rates (bank waits for funds)', at: S('N044') + 90},
                                                        ]}
                                                        holdEnd={H('N044')} answer="TT rates — no waiting period, smaller margin"
                                                        beats={beatsFor('N044', 'N045')} f={f} />
                                        </StageSlot>
                                        <StageSlot from={W('N045', /^two/i, 150)} to={S('N049')} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="LADDER CHECK 2 OF 3"
                                                        question="Who fixes the exact margin a bank adds or subtracts?"
                                                        options={[
                                                                {label: 'A', text: 'FEDAI', at: W('N045', /^two/i, 150) + 40},
                                                                {label: 'B', text: 'RBI', at: W('N045', /^two/i, 150) + 75},
                                                                {label: 'C', text: 'Each bank itself', correct: true, at: W('N045', /^two/i, 150) + 110},
                                                        ]}
                                                        holdEnd={H('N045')} answer="Each bank sets its own margin; FEDAI sets which rate applies"
                                                        beats={beatsFor('N045', 'N048')} f={f} />
                                        </StageSlot>
                                        <StageSlot from={S('N049')} to={S('N051')} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="LADDER CHECK 3 OF 3"
                                                        question="Bill selling is built on which base rate?"
                                                        options={[
                                                                {label: 'A', text: 'Interbank Ask + bill margin', at: S('N049') + 60},
                                                                {label: 'B', text: 'TT Selling + bill margin', correct: true, at: S('N049') + 110},
                                                        ]}
                                                        holdEnd={H('N049')} answer="TT Selling + bill margin (asymmetric build)"
                                                        beats={beatsFor('N049', 'N049a')} f={f} />
                                        </StageSlot>
{/* S9a (N051-N056, 39.4s): Counter Deals 1-3 (voice-driven highlightId, ZERO robotic cycling) */}
                                        <StageSlot from={S('N051')} to={S('N057')} transition="build" f={f}>
                                                <DealTable
                                                        title="FIVE COUNTER DEALS · 1 TO 3"
                                                        rows={[
                                                                {deal: '1. Inward remittance ($ in Nostro)', rate: f >= H('N051') ? 'TT Buying' : '?', status: f >= H('N051') ? 'tick' : 'neutral', at: S('N051')},
                                                                {deal: '2. Outward TT (living expenses)', rate: f >= H('N053') ? 'TT Selling' : '?', status: f >= H('N053') ? 'tick' : 'neutral', at: S('N053')},
                                                                {deal: '3. Export bill bought today', rate: f >= H('N055') ? 'Bill Buying' : '?', status: f >= H('N055') ? 'tick' : 'neutral', at: S('N055')},
                                                        ]}
                                                        highlightId={f >= S('N055') ? '2' : f >= S('N053') ? '1' : '0'}
                                                        beats={beatsFor('N051', 'N056')} f={f} />
                                        </StageSlot>
{/* S9b (N057-N060, 35.1s): Counter Deals 4-5 (voice-driven highlightId) */}
                                        <StageSlot from={S('N057')} to={S('N061')} transition="build" f={f}>
                                                <DealTable
                                                        title="FIVE COUNTER DEALS · 4 TO 5"
                                                        rows={[
                                                                {deal: '4. Export bill on collection', rate: f >= H('N057') ? 'TT Buying' : '?', status: f >= H('N057') ? 'trap' : 'neutral', at: S('N057')},
                                                                {deal: '5. Importer retires import bill', rate: f >= H('N059') ? 'Bill Selling' : '?', status: f >= H('N059') ? 'tick' : 'neutral', at: S('N059')},
                                                        ]}
                                                        highlightId={f >= S('N059') ? '1' : '0'}
                                                        marks={[{at: H('N057') + 12, target: 'row:0', kind: 'circle'}]}
                                                        beats={beatsFor('N057', 'N060')} f={f} />
                                        </StageSlot>
{/* S9c (N061, 21.3s): Rule Above All Five — Booked Forward Beats Board */}
                                        <StageSlot from={S('N061')} to={S('N062')} transition="build" f={f}>
                                                <CaseCard
                                                        kicker="RULE ABOVE ALL FIVE DEALS"
                                                        lines={[
                                                                {parts: [{text: 'Booked forward contract ', tone: 'usd'}, {text: 'always beats the board rate', tone: 'buy'}], at: S('N061') + 60},
                                                                {parts: [{text: 'Board rates apply only when ', tone: 'plain'}, {text: 'no forward rate is locked in', tone: 'warn'}], at: S('N061') + 260},
                                                        ]}
                                                        summary="CONTRACTED RATE OVERRIDES TODAY'S BOARD"
                                                        summaryAt={S('N061') + 420}
                                                        beats={beatsFor('N061', 'N061')} f={f} />
                                        </StageSlot>
{/* S10a (N062-N063, 24.1s): Unpaid Export Bill Timeline -> Crystallised at TT Selling */}
                                        <StageSlot from={S('N062')} to={S('N064')} transition="build" f={f}>
                                                <TimelineScene
                                                        title="UNPAID EXPORT BILL · CRYSTALLISATION"
                                                        itemLabel="EXPORT BILL"
                                                        travelFrom={S('N062') + 24} travelTo={W('N063', /^neither/i, 124)}
                                                        stages={[
                                                                {label: 'Day 1', sub: 'Bank Bought Bill', tone: 'buy', at: S('N062') + 20},
                                                                {label: 'Due Date', sub: 'Buyer Unpaid', tone: 'gold', at: S('N062') + 210},
                                                                {label: 'Overdue', sub: 'Crystallised', tone: 'sell', at: H('N062')},
                                                        ]}
                                                        verdict="UNDO PURCHASE -> FLIP SIDES -> TT SELLING"
                                                        verdictAt={W('N063', /^neither/i, 124)}
                                                        marks={[{at: W('N063', /^so$/i, 38), target: 'stage:1', kind: 'box'}, {at: W('N063', /^tt$/i, 149), target: 'stage:2', kind: 'circle'}]}
                                                        beats={beatsFor('N062', 'N063')} f={f} />
                                        </StageSlot>
{/* S10a2 (N064, 9.7s): Why TT Selling — Undo the Purchase Step by Step */}
                                        <StageSlot from={S('N064')} to={S('N065')} transition="build" f={f}>
                                                <CaseCard
                                                        kicker="WHY TT SELLING · UNDO THE PURCHASE"
                                                        lines={[
                                                                {parts: [{text: 'Step 1: ', tone: 'buy'}, {text: 'Bank paid rupees for dollars that never came', tone: 'plain'}], at: S('N064') + 10},
                                                                {parts: [{text: 'Step 2: ', tone: 'warn'}, {text: 'Exporter now owes those dollars to the bank', tone: 'plain'}], at: W('N064', /^now$/i, 146)},
                                                                {parts: [{text: 'Step 3: ', tone: 'sell'}, {text: 'Bank sells them back — no docs move', tone: 'plain'}], at: W('N064', /^in$/i, 214)},
                                                        ]}
                                                        summary="FLIP SIDES -> TT SELLING"
                                                        summaryAt={W('N064', /^sells$/i, 252)}
                                                        beats={beatsFor('N064', 'N064')} f={f} />
                                        </StageSlot>
{/* S10b1 (N065, 18.9s): Crystallisation & Bank Policy Days Timeline */}
                                        <StageSlot from={S('N065')} to={S('N066')} transition="build" f={f}>
                                                <TimelineScene
                                                        title="CRYSTALLISATION · DUE DATE + POLICY DAYS"
                                                        itemLabel="RUPEE DEBT"
                                                        travelFrom={S('N065') + 20} travelTo={W('N065', /^policy/i, 464)}
                                                        stages={[
                                                                {label: 'Due Date', sub: 'No Docs Move', tone: 'gold', at: S('N065') + 10},
                                                                {label: '+ N Days', sub: 'Bank Policy Day', tone: 'blue', at: W('N065', /^how$/i, 332)},
                                                                {label: 'TT Selling', sub: 'Rupee Debt', tone: 'sell', at: W('N065', /^policy/i, 464)},
                                                        ]}
                                                        verdict="EXAM CASE GIVES THE POLICY DAY · PLAIN TT SELLING"
                                                        verdictAt={W('N065', /^exam$/i, 499)}
                                                        marks={[
                                                                {at: W('N065', /^crystalli/i, 285), target: 'stage:0', kind: 'circle'},
                                                                {at: W('N065', /^day/i, 555), target: 'stage:2', kind: 'box'},
                                                        ]}
                                                        beats={beatsFor('N065', 'N065')} f={f} />
                                        </StageSlot>
{/* S10b2 (N066, 16.4s): If Buyer Pays Later = Fresh Inflow -> TT Buying */}
                                        <StageSlot from={S('N066')} to={S('N067')} transition="build" f={f}>
                                                <CounterScene
                                                        title="IF BUYER PAYS LATER · FRESH INFLOW"
                                                        who="Exporter" worldLabel="FOREIGN BUYER"
                                                        direction="in" amount="LATE $ IN"
                                                        rate={f >= W('N066', /^t-?t$/i, 240) ? 'TT BUYING' : '?'}
                                                        mode="swift"
                                                        travelAt={S('N066') + 30}
                                                        flipAt={W('N066', /^t-?t$/i, 240)}
                                                        marks={[{at: W('N066', /^t-?t$/i, 240), target: 'rate', kind: 'circle'}]}
                                                        beats={beatsFor('N066', 'N066')} f={f} />
                                        </StageSlot>
{/* S10c (N067, 22.6s): Exporter Cancels Forward Contract -> TT Selling */}
                                        <StageSlot from={S('N067')} to={S('N067a')} transition="build" f={f}>
                                                <CounterScene
                                                        title="CANCEL FORWARD · EXPORTER'S SALE CONTRACT"
                                                        who="Exporter" worldLabel="CANCELLED FWD"
                                                        direction="out" amount="UNDO BUY"
                                                        rate="TT SELLING"
                                                        mode="swift"
                                                        travelAt={S('N067') + 90} flipAt={S('N067') + 260}
                                                        beats={beatsFor('N067', 'N067')} f={f} />
                                        </StageSlot>
{/* S10d (N067a-N068, 28.9s): Mirror Undo Rule (Exporter vs Importer Forward Cancel) */}
                                        <StageSlot from={S('N067a')} to={S('N069')} transition="build" f={f}>
                                                <CompareColumns
                                                        title="CANCELLING FORWARD CONTRACTS · FLIP ON TT"
                                                        columns={[
                                                                {heading: 'EXPORTER CANCELS', tone: 'sell', items: [{text: 'Bank had agreed to BUY', at: S('N067a')}, {text: 'Undo by SELLING', at: S('N067a') + 90}], footer: 'TT SELLING', footerAt: S('N067a') + 150},
                                                                {heading: 'IMPORTER CANCELS', tone: 'buy', items: [{text: 'Bank had agreed to SELL', at: S('N067a') + 60}, {text: 'Undo by BUYING', at: S('N067a') + 220}], footer: 'TT BUYING', footerAt: S('N067a') + 340},
                                                        ]}
                                                        beats={beatsFor('N067a', 'N068')} f={f} />
                                        </StageSlot>
{/* S10e (N069, 22.5s): MoneyFlow — Unpaid Import LC (India Side vs Abroad Side) */}
                                        <StageSlot from={S('N069')} to={S('N070')} transition="build" f={f}>
                                                <MoneyFlow
                                                        title="FAVOURITE TRAP · UNPAID IMPORT LC"
                                                        nodes={[
                                                                {id: 'imp', label: 'Indian Importer', tone: 'sell'},
                                                                {id: 'ib', label: 'Indian Bank (LC)', tone: 'blue'},
                                                                {id: 'fb', label: 'Foreign Bank', tone: 'gold'},
                                                                {id: 'exp', label: 'Overseas Seller', tone: 'buy'},
                                                        ]}
                                                        flows={[
                                                                {fromIdx: 3, toIdx: 0, label: 'Goods shipped', kind: 'goods', at: S('N069') + 24},
                                                                {fromIdx: 2, toIdx: 1, label: 'LC docs arrive', kind: 'docs', at: S('N069') + 120},
                                                                {fromIdx: 1, toIdx: 2, label: 'Bank pays $ out', kind: 'money', at: S('N069') + 220},
                                                                {fromIdx: 0, toIdx: 1, label: 'Importer unpaid!', kind: 'docs', at: S('N069') + 340},
                                                        ]}
                                                        beats={beatsFor('N069', 'N069')} f={f} />
                                        </StageSlot>
{/* S10f (N070, 28.0s): Side-by-Side Export Unpaid vs Import LC Unpaid */}
                                        <StageSlot from={S('N070')} to={S('N071')} transition="build" f={f}>
                                                <CompareColumns
                                                        title="SIDE BY SIDE · EXPORT UNPAID vs IMPORT LC UNPAID"
                                                        columns={[
                                                                {heading: 'UNPAID EXPORT BILL', tone: 'buy', items: [{text: 'Bank bought $ that never came', at: S('N070') + 60}, {text: 'Flip sides to undo purchase', at: S('N070') + 190}], footer: 'TT SELLING', footerAt: S('N070') + 280},
                                                                {heading: 'UNPAID IMPORT LC', tone: 'sell', items: [{text: 'Bank ALREADY sent $ out', at: S('N070') + 380}, {text: 'NOT an undo — still a sale!', at: S('N070') + 520}], footer: 'BILL SELLING', footerAt: S('N070') + 640},
                                                        ]}
                                                        beats={beatsFor('N070', 'N070')} f={f} />
                                        </StageSlot>
{/* S11 (N071-N074): 3 Counter Cases */}
                                        <StageSlot from={S('N071')} to={W('N072', /^two/i, 120)} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="COUNTER CASE 1 OF 3"
                                                        question="An importer sends an advance payment abroad, before any import bill arrives. Which rate?"
                                                        options={[
                                                                {label: 'A', text: 'TT Selling (clean remittance out)', correct: true, at: S('N071') + 70},
                                                                {label: 'B', text: 'Bill Selling (import bill)', at: S('N071') + 120},
                                                        ]}
                                                        holdEnd={H('N071')} answer="TT Selling — outward remittance, not an import bill"
                                                        beats={beatsFor('N071', 'N072')} f={f} />
                                        </StageSlot>
                                        <StageSlot from={W('N072', /^two/i, 120)} to={W('N073', /^three/i, 130)} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="COUNTER CASE 2 OF 3"
                                                        question="Overdue export bill was crystallised. Now the foreign buyer's dollars arrive in Nostro. Which rate?"
                                                        options={[
                                                                {label: 'A', text: 'Bill Buying', at: W('N072', /^two/i, 120) + 50},
                                                                {label: 'B', text: 'TT Buying (dollars already in Nostro)', correct: true, at: W('N072', /^two/i, 120) + 100},
                                                        ]}
                                                        holdEnd={H('N072')} answer="TT Buying — dollars are already in the Nostro"
                                                        beats={beatsFor('N072', 'N073')} f={f} />
                                        </StageSlot>
                                        <StageSlot from={W('N073', /^three/i, 130)} to={S('N075')} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="COUNTER CASE 3 OF 3"
                                                        question="An exporter has a forward contract at 85.30. The bank buys his bill today. Which rate?"
                                                        options={[
                                                                {label: 'A', text: 'Bill Buying (board rate)', at: W('N073', /^three/i, 130) + 60},
                                                                {label: 'B', text: 'His contract rate, 85.30', correct: true, at: W('N073', /^three/i, 130) + 110},
                                                        ]}
                                                        holdEnd={H('N073')} answer="85.30 — a booked contract beats the board"
                                                        beats={beatsFor('N073', 'N074')} f={f} />
                                        </StageSlot>
{/* S12a (N075-N075b, 40.0s): Father's $18,000 Calculation */}
                                        <StageSlot from={S('N075')} to={S('N076')} transition="build" f={f}>
                                                <CalcPress
                                                        title={f >= H('N075') ? "FATHER'S WIRE · $18,000 AT TT SELLING" : "FATHER'S WIRE · $18,000 OUT"}
                                                        steps={[
                                                                {key: '18000', display: '18000', at: H('N075') + 30},
                                                                {key: '×', display: '18000', at: H('N075') + 110},
                                                                {key: f >= H('N075') ? '85.5054' : '?', display: f >= H('N075') ? '85.5054' : '?', at: H('N075') + 160},
                                                                {key: '=', display: '1539097.2', at: H('N075a')},
                                                        ]}
                                                        footnote="Father pays ₹15,39,097.20 (before bank charges & GST)"
                                                        footnoteAt={H('N075a') + 20}
                                                        beats={beatsFor('N075', 'N075b')} f={f} />
                                        </StageSlot>
{/* S12b (N076-N076b, 33.0s): Exporter's $40,000 Calculation */}
                                        <StageSlot from={S('N076')} to={S('N076c')} transition="build" f={f}>
                                                <CalcPress
                                                        title={f >= H('N076') ? "EXPORTER'S BILL · $40,000 AT BILL BUYING" : "EXPORTER'S BILL · $40,000 BILL"}
                                                        steps={[
                                                                {key: '40000', display: '40000', at: H('N076') + 20},
                                                                {key: '×', display: '40000', at: H('N076') + 95},
                                                                {key: f >= H('N076') ? '85.2719' : '?', display: f >= H('N076') ? '85.2719' : '?', at: H('N076') + 145},
                                                                {key: '=', display: '3410876', at: H('N076a')},
                                                        ]}
                                                        footnote="Exporter receives ₹34,10,876 (before commission & interest)"
                                                        footnoteAt={H('N076a') + 20}
                                                        beats={beatsFor('N076', 'N076b')} f={f} />
                                        </StageSlot>
{/* S13a (N076c-N076d, 32.5s): Full Exam-Style Case Brief */}
                                        <StageSlot from={S('N076c')} to={S('N076e')} transition="build" f={f}>
                                                <CaseCard
                                                        kicker="FULL EXAM CASE · IMPORT BILL RETIREMENT"
                                                        lines={[
                                                                {parts: [{text: 'Screen + margins given: ', tone: 'usd'}, {text: 'build every rate', tone: 'plain'}], at: W('N076c', /^paper/i, 109)},
                                                                {parts: [{text: 'Importer retires ', tone: 'plain'}, {text: '$25,000', tone: 'usd'}, {text: ' import bill', tone: 'sell'}], at: S('N076d')},
                                                                {parts: [{text: 'Interbank: ', tone: 'plain'}, {text: '84.60', tone: 'buy'}, {text: ' / ', tone: 'plain'}, {text: '84.64', tone: 'sell'}, {text: ' · TT +0.15% · Bill +0.20%', tone: 'warn'}], at: S('N076d') + 160},
                                                        ]}
                                                        summary="FIND THE EXACT RUPEE TOTAL"
                                                        summaryAt={S('N076d') + 520}
                                                        marks={[{at: W('N076c', /^build$/i, 200), target: 'row:0', kind: 'underline'}]}
                                                        beats={beatsFor('N076c', 'N076d')} f={f} />
                                        </StageSlot>
{/* S13b (N076e-N076f, 19.6s): Step 1 — Counter Direction & Rung */}
                                        <StageSlot from={S('N076e')} to={S('N076g')} transition="build" f={f}>
                                                <CounterScene
                                                        title={f >= W('N076f', /^examiner/i, 244) ? 'STEP 1 · IMPORT BILL (TT BUY = DECOY)' : 'STEP 1 · DOLLARS OUT · IMPORT BILL'}
                                                        who="Importer" worldLabel="OVERSEAS SELLER"
                                                        direction="out" amount="$25,000"
                                                        rate={f >= H('N076e') ? 'BILL SELLING' : '?'}
                                                        mode="notes"
                                                        travelAt={S('N076e') + 16} flipAt={H('N076e')}
                                                        marks={[{at: W('N076f', /^not$/i, 213), target: 'rate', kind: 'box'}]}
                                                        beats={beatsFor('N076e', 'N076f')} f={f} />
                                        </StageSlot>
{/* S13c (N076g-N076h, 21.7s): Step 2 — TT Selling with CarryOver of 84.64 */}
                                        <StageSlot from={S('N076g')} to={S('N076i')} transition="build" f={f}>
                                                <CalcPress
                                                        title="STEP 2 · TT SELLING (ASK + 0.15%)"
                                                        carry={{value: '84.64', at: S('N076g') + 16, dur: 28, fromX: 240, fromY: 165, toX: 780, toY: 245, accent: STAGE_P.sell,}}
                                                        steps={[
                                                                {key: '84.64', display: '84.64', at: S('N076g') + 44},
                                                                {key: '×', display: '84.64', at: S('N076g') + 160},
                                                                {key: '1.0015', display: '1.0015', at: S('N076g') + 210},
                                                                {key: '=', display: '84.76696', at: H('N076g')},
                                                        ]}
                                                        footnote="Keep full 84.76696 on screen — do not round yet!"
                                                        footnoteAt={S('N076h') + 45}
                                                        beats={beatsFor('N076g', 'N076h')} f={f} />
                                        </StageSlot>
{/* S13d (N076i-N076j, 26.6s): Step 3 — Bill Selling with VISIBLE CarryOver of 84.76696 */}
                                        <StageSlot from={S('N076i')} to={S('N076k')} transition="build" f={f}>
                                                <CalcPress
                                                        title="STEP 3 · BILL SELLING (TT SELL + 0.20%)"
                                                        carry={{value: '84.76696', at: S('N076i') + 16, dur: 28, fromX: 240, fromY: 165, toX: 780, toY: 245, accent: STAGE_P.sell,}}
                                                        steps={[
                                                                {key: '84.76696', display: '84.76696', at: S('N076i') + 44},
                                                                {key: '×', display: '84.76696', at: S('N076i') + 150},
                                                                {key: '1.002', display: '1.002', at: S('N076i') + 205},
                                                                {key: '=', display: '84.9365', at: H('N076i')},
                                                        ]}
                                                        footnote="Wrong base (84.64 x 1.002 = 84.8093) is the exam trap"
                                                        footnoteAt={S('N076j') + 75}
                                                        marks={[{at: H('N076i') + 16, target: 'display', kind: 'circle'}]}
                                                        beats={beatsFor('N076i', 'N076j')} f={f} />
                                        </StageSlot>
{/* S13e (N076k-N076l, 24.9s): Step 4 — Rupee Total with CarryOver (no zoom so left edge stays razor-clean) */}
                                        <StageSlot from={S('N076k')} to={S('N076m')} transition="build" f={f}>
                                                <CalcPress
                                                        title="STEP 4 · TOTAL PAYABLE ($25,000)"
                                                        carry={{value: '84.9365', at: S('N076k') + 16, dur: 28, fromX: 240, fromY: 165, toX: 780, toY: 245, accent: STAGE_P.gold,}}
                                                        steps={[
                                                                {key: '25000', display: '25000', at: S('N076k') + 44},
                                                                {key: '×', display: '25000', at: S('N076k') + 150},
                                                                {key: '84.9365', display: '84.9365', at: S('N076k') + 205},
                                                                {key: '=', display: '2123412.5', at: H('N076k')},
                                                        ]}
                                                        footnote="₹21,23,412.50 — every step feeds cleanly into the next"
                                                        footnoteAt={H('N076k') + 24}
                                                        marks={[{at: H('N076k') + 20, target: 'display', kind: 'box'}]}
                                                        beats={beatsFor('N076k', 'N076l')} f={f} />
                                        </StageSlot>
{/* ================= PAST-EXAM ROUND (6 MIXED FORMATS — ZERO CONSECUTIVE DUPLICATES) ================= */}
{/* S14-intro (N076m, 7.4s): Past-Exam Round Intro */}
                                        <StageSlot from={S('N076m')} to={S('N076n')} transition="build" f={f}>
                                                <CaseCard
                                                        kicker="PAST-EXAM ROUND · 6 RECENT QUESTIONS"
                                                        lines={[
                                                                {parts: [{text: 'Six exam-style drills ', tone: 'usd'}, {text: 'on the merchant ladder', tone: 'plain'}], at: S('N076m')},
                                                                {parts: [{text: 'Answer during each pause ', tone: 'buy'}, {text: 'before the reveal', tone: 'warn'}], at: S('N076m') + 95},
                                                        ]}
                                                        beats={beatsFor('N076m', 'N076m')} f={f} />
                                        </StageSlot>
{/* Q1 (N076n-N076o, 38.9s): FORMAT 1 — QuizCard (options timed directly to voiced words!) */}
                                        <StageSlot from={S('N076n')} to={S('N076p')} transition="build" f={f}>
                                                <QuizCard
                                                        kicker="PAST EXAM Q1 · WATCH THE WORD 'NOT'"
                                                        question="Which of these is NOT correct?"
                                                        options={[
                                                                {label: 'A', text: 'Collection bill → TT buying once $ reach Nostro', at: W('N076n', /^export$/i, 120)},
                                                                {label: 'B', text: 'Unpaid LC import bill crystallised without flipping sides', at: W('N076n', /^unpaid$/i, 320)},
                                                                {label: 'C', text: 'FEDAI fixes the margin banks must charge', correct: true, at: W('N076n', /^fedai$/i, 520)},
                                                                {label: 'D', text: 'Booked forward beats the board rate', at: W('N076n', /^booked$/i, 640)},
                                                        ]}
                                                        holdEnd={H('N076n')} answer="C — FEDAI says which rate for which deal; each bank sets its own margin"
                                                        beats={beatsFor('N076n', 'N076o')} f={f} />
                                        </StageSlot>
{/* Q2 (N076p-N076q, 30.7s): FORMAT 2 — ChecklistCard (3 statements timed to voiced words!) */}
                                        <StageSlot from={S('N076p')} to={S('N076r')} transition="build" f={f}>
                                                <ChecklistCard
                                                        title="PAST EXAM Q2 · WHICH STATEMENTS ARE CORRECT?"
                                                        items={[
                                                                {text: '1. TT rates sit closer to the market than bill rates', at: W('N076p', /^closer$/i, 80), checkedAt: H('N076p')},
                                                                {text: '2. Bill buying is the lowest rate on the board', at: W('N076p', /^lowest$/i, 240), checkedAt: H('N076p') + 24},
                                                                {text: '3. Bill selling = ask + bill margin', at: W('N076p', /^exam/i, 360)},
                                                        ]}
                                                        beats={beatsFor('N076p', 'N076q')} f={f} />
                                        </StageSlot>
{/* Q3 (N076r-N076s, 21.0s): FORMAT 3 — LadderBuild (TT Selling rung lit AFTER hold!) */}
                                        <StageSlot from={S('N076r')} to={S('N076t')} transition="build" f={f}>
                                                <LadderBuild
                                                        title="PAST EXAM Q3 · EXPORTER CANCELS FORWARD CONTRACT"
                                                        bid="85.40" ask="85.42"
                                                        rungs={[
                                                                {id: 'bs', label: 'Bill Selling', margin: 'Import bill', value: 'TOP', side: 'sell', at: S('N076r') + 20},
                                                                {id: 'tts', label: 'TT Selling', margin: 'Same-day out', value: f >= H('N076r') ? 'ANSWER ✓' : 'TT RUNG', side: 'sell', at: S('N076r') + 40},
                                                                {id: 'ttb', label: 'TT Buying', margin: 'Same-day in', value: 'TT RUNG', side: 'buy', at: S('N076r') + 60},
                                                                {id: 'bb', label: 'Bill Buying', margin: 'Export bill', value: 'BOTTOM', side: 'buy', at: S('N076r') + 80},
                                                        ]}
                                                        highlightId={f >= H('N076r') ? 'tts' : undefined}
                                                        marks={[{at: H('N076r') + 8, target: 'rung:tts', kind: 'circle'}]}
                                                        beats={beatsFor('N076r', 'N076s')} f={f} />
                                        </StageSlot>
{/* Q4 (N076t-N076u, 37.2s): FORMAT 4 — CalcPress (Typed answer, ZERO spoiler before H('N076t')!) */}
                                        <StageSlot from={S('N076t')} to={S('N076v')} transition="build" f={f}>
                                                <CalcPress
                                                        title="PAST EXAM Q4 · $10,000 INWARD"
                                                        steps={[
                                                                {key: f >= H('N076t') ? '84.60' : '?', display: f >= H('N076t') ? '84.60' : '84.60 / 84.64', at: S('N076t') + 120},
                                                                {key: '×', display: f >= H('N076t') ? '84.60' : '84.60 / 84.64', at: H('N076t')},
                                                                {key: f >= H('N076t') ? '0.9995' : '?', display: '0.9995', at: H('N076t') + 45},
                                                                {key: '=', display: '84.5577', at: H('N076t') + 115},
                                                                {key: '×', display: '84.5577', at: H('N076t') + 150},
                                                                {key: '10000', display: '10000', at: H('N076t') + 170},
                                                                {key: '=', display: '845577', at: H('N076t') + 185},
                                                        ]}
                                                        footnote="₹8,45,577 — 84.60 × 0.9995 = 84.5577 × 10000 ="
                                                        footnoteAt={H('N076t') + 195}
                                                        marks={[{at: H('N076t') + 200, target: 'display', kind: 'box'}]}
                                                        beats={beatsFor('N076t', 'N076u')} f={f} />
                                        </StageSlot>
{/* Q5 (N076v-N076w, 15.4s): FORMAT 5 — TimelineScene (Bill Buying verdict AFTER hold!) */}
                                        <StageSlot from={S('N076v')} to={S('N076x')} transition="build" f={f}>
                                                <TimelineScene
                                                        title="PAST EXAM Q5 · EXPORT BILL NEGOTIATED TODAY"
                                                        itemLabel="EXPORT BILL"
                                                        travelFrom={S('N076v') + 20} travelTo={H('N076v')}
                                                        stages={[
                                                                {label: 'Today', sub: 'Bank Pays INR', tone: 'gold', at: S('N076v') + 12},
                                                                {label: 'Weeks Later', sub: '$ Reach Nostro', tone: 'buy', at: S('N076v') + 110},
                                                        ]}
                                                        verdict="BILL BUYING — BANK PAYS NOW & WAITS"
                                                        verdictAt={H('N076v')}
                                                        beats={beatsFor('N076v', 'N076w')} f={f} />
                                        </StageSlot>
{/* Q6 (N076x-N076y, 16.4s): FORMAT 6 — BigNumber Multiplier (? -> 1.002 at H('N076x')!) */}
                                        <StageSlot from={S('N076x')} to={S('N077')} transition="build" f={f}>
                                                <BigNumber
                                                        label="PAST EXAM Q6 · BILL SELLING MARGIN = +0.20%"
                                                        value={f >= H('N076x') ? '× 1.002' : '× ?'}
                                                        sublabel={f >= H('N076x') ? 'Adding 0.20% = multiplying TT Selling by 1 + 0.002' : 'What do you multiply TT Selling by?'}
                                                        tone="gold"
                                                        marks={[{at: H('N076x') + 10, target: 'value:× 1.002', kind: 'circle'}]}
                                                        beats={beatsFor('N076x', 'N076y')} f={f} />
                                        </StageSlot>
{/* S15a (N077-N080): Whole Merchant Map MindMap — all 4 branches visibly bloom */}
                                        <StageSlot from={S('N077')} to={S('N080a')} transition="crossfade" f={f}>
                                                <MindMap
                                                        center={f >= W('N077', /^say$/i, 82) ? '4-STEP RECALL MAP' : 'MERCHANT RATES MAP'}
                                                        branches={[
                                                                {label: '1. Bank Side', detail: f >= W('N078', /^out/i, 134) ? 'IN = Buy · OUT = Sell' : 'IN = Bank Buys', tone: 'buy', revealAt: H('N077')},
                                                                {label: f >= W('N078', /^tt$/i, 214) ? '2. Timing: TT or Bill?' : '2. Timing', detail: 'Same day = TT · Wait = Bill', tone: 'blue', revealAt: H('N078')},
                                                                {label: '3. Undo Rule', detail: 'Flip sides on TT rung', tone: 'sell', revealAt: H('N079')},
                                                                {label: '4. Import LC', detail: 'Unpaid -> Bill Selling', tone: 'gold', revealAt: W('N080', /^unpaid/i, 164)},
                                                        ]}
                                                        beats={beatsFor('N077', 'N080')} f={f} />
                                        </StageSlot>
{/* S15b (N080a-N081): Closing Checklist + Tonight's Homework */}
                                        <StageSlot from={S('N080a')} to={S('N082')} transition="build" f={f}>
                                                <ChecklistCard
                                                        title="LOCK IT IN · TONIGHT'S HOMEWORK"
                                                        items={[
                                                                {text: 'Pick side, build 4 rates, and name any deal', at: S('N080a'), checkedAt: S('N080a') + 70},
                                                                {text: 'Revisit any pause: ladder or counter cases', at: W('N080a', /^pause/i, 223), checkedAt: W('N080a', /^ladder/i, 285)},
                                                                {text: 'Draw the 5-rung ladder from memory top to bottom', at: S('N081'), checkedAt: S('N081') + 70},
                                                        ]}
                                                        beats={beatsFor('N080a', 'N081')} f={f} />
                                        </StageSlot>
{/* S16 (N082-N083, 15.2s): End-Screen Safe Closing Card */}
                                        <StageSlot from={S('N082')} transition="crossfade" endScreenSafe f={f}>
                                                <TitleCard
                                                        kicker="NEXT CLASS · MODULE A · CLASS 3"
                                                        title="Nostro, Vostro & Loro"
                                                        subtitle="Following the father's dollars across the sea"
                                                        badge="CAIIB · BFM · MODULE A"
                                                        beats={beatsFor('N082', 'N083')} f={f} />
                                        </StageSlot>
                                </>
                        }
                />
        );
};
export default A01;
