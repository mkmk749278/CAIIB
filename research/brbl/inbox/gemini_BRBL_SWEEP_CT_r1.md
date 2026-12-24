# BRBL_SWEEP_CT r1 — Indian Contract Act, 1872 Gap Sweep (Units B5, B6, D1–D6)

**Scope:** CAIIB BRBL Units **B5, B6, D1, D2, D3, D4, D5, D6**. Rules verified as in force on **31 December 2026**. **Parts:** 1 of 1 (complete in a single file).

## Input File Verification

- `law_contract_1.txt`: read in full; verified last words: `"he sum of money which B lost by arriving in Sydney too late."`
- `law_contract_2.txt`: read in full; verified last words: `"e pretended consignor. Chapter XI Of Partnership.— Repealed."`
- `facts_CT_1.csv`: read in full; verified **264 rows**, first row `B5.1f14` to last row `D6.6f8`.
- **Amendment & text-lag notes (as on 31 December 2026):**
  1. **Sec 1 (Extent):** `law_contract_1.txt` still contains `except the State of Jammu and Kashmir`; omitted by the Jammu and Kashmir Reorganisation Act, 2019 (Act 34 of 2019, w.e.f. 31 October 2019) — already noted in `D1.1f1`.
  2. **Sec 6:** Omitted from `law_contract_1.txt` (jumps directly from Sec 5 to Sec 7); included in Part 2 with `quote = source needed`.
  3. **Criminal & Evidence Code replacements (w.e.f. 1 July 2024):** References to Indian Penal Code, 1860 (Sec 15, Sec 30 s. 294A) now correspond to Bharatiya Nyaya Sanhita, 2023 (BNS, s. 297 for lotteries), and Indian Evidence Act, 1872 s. 111 (Sec 16(3)) now corresponds to Bharatiya Sakshya Adhiniyam, 2023 (BSA, s. 114).

## Part 1: Section-by-Section Coverage Table

| section | our fids | missing points | skipped and why |
| :---- | :---- | ----: | :---- |
| Sec 1 | D1.1f1, D1.1f2 | 0 | Included (D1.1) — J&K exclusion omitted w.e.f. 31 Oct 2019 (noted in D1.1f1 trap) |
| Sec 2(a)-(j) | D1.1f3–D1.1f12 | 0 | Included (D1.1) — all 10 clauses covered |
| Sec 3 | None | 1 | Included (D1.2) |
| Sec 4 | D1.2f1–D1.2f3 | 1 | Included (D1.2) — revocation communication missing |
| Sec 5 | D1.2f4 | 1 | Included (D1.2) — acceptance revocation missing |
| Sec 6 | None | 1 | Included (D1.2) — omitted from law_contract_1.txt; added with source needed |
| Sec 7 | D1.2f5 | 1 | Included (D1.2) — prescribed-manner silence rule missing |
| Sec 8 | None | 1 | Included (D1.2) |
| Sec 9 | D1.2f6 | 0 | Included (D1.2) |
| Sec 10 | D1.2f7 | 1 | Included (D1.2) — para 2 writing/attestation/registration saving missing |
| Sec 11 | D1.2f8, D1.2f23, D1.2f24 | 0 | Included (D1.2) |
| Sec 12 | D1.2f9 | 1 | Included (D1.2) — lucid intervals / temporary unsoundness missing |
| Sec 13 | D1.2f10 | 0 | Included (D1.2) |
| Sec 14 | D1.2f11 | 0 | Included (D1.2) |
| Sec 15 | D1.2f12 | 0 | Included (D1.2) — BNS 2023 update already covered |
| Sec 16 | D1.2f13 | 2 | Included (D1.2) — Sec 16(2) deeming & Sec 16(3) BSA s. 114 saving missing |
| Sec 17 | D1.2f14 | 0 | Included (D1.2) |
| Sec 18 | D1.2f11, D1.2f15 | 1 | Included (D1.2) — 3 statutory limbs of misrepresentation missing |
| Sec 19 | D1.2f15 | 2 | Included (D1.2) — right to insist on performance & Explanation missing |
| Sec 19A | None | 1 | Included (D1.2) |
| Sec 20 | D1.2f16 | 0 | Included (D1.2) |
| Sec 21 | D1.2f16 | 0 | Included (D1.2) |
| Sec 22 | D1.2f16 | 0 | Included (D1.2) |
| Sec 23 | D1.2f17, D1.2f27 | 0 | Included (D1.2) |
| Sec 24 | D1.2f17 | 0 | Included (D1.2) |
| Sec 25 | D1.2f18, D1.2f19 | 0 | Included (D1.2) |
| Sec 26 | D1.2f20 | 0 | Included (D1.2) |
| Sec 27 | D1.2f20 | 0 | Included (D1.2) |
| Sec 28 | D1.2f21, D1.3f1, D1.3f2 | 0 | Included (D1.2, D1.3) — Exception 3 (1-year BG claim period) covered |
| Sec 29 | D1.2f22 | 0 | Included (D1.2) |
| Sec 30 | D1.2f22 | 1 | Included (D1.2) — stakeholder suit bar & BNS s. 297 saving missing |
| Sec 31–33 | D1.3f3 | 0 | Included (D1.3) |
| Sec 34 | None | 1 | Included (D1.3) |
| Sec 35 | None | 1 | Included (D1.3) |
| Sec 36 | None | 1 | Included (D1.3) |
| Sec 37 | None | 1 | Included (D1.3) |
| Sec 38 | None | 1 | Included (D1.3) |
| Sec 39 | None | 1 | Included (D1.3) |
| Sec 40 | None | 1 | Included (D1.3) |
| Sec 41 | None | 1 | Included (D1.3) |
| Sec 42 | None | 1 | Included (D1.3) |
| Sec 43 | None | 1 | Included (D1.3) |
| Sec 44 | None | 1 | Included (D1.3) |
| Sec 45 | None | 1 | Included (D1.3) |
| Sec 46–49 | None | 1 | Included (D1.3) |
| Sec 50 | None | 1 | Included (D1.3) |
| Sec 51–52 | None | 1 | Included (D1.3) |
| Sec 53–54 | None | 1 | Included (D1.3) |
| Sec 55 | None | 1 | Included (D1.3) |
| Sec 56 | D1.3f4 | 1 | Included (D1.3) — para 3 compensation for known impossibility missing |
| Sec 57–58 | D1.2f26 | 0 | Included (D1.2) |
| Sec 59–61 | B6.1f1–B6.1f4, D1.3f5–D1.3f7 | 0 | Included (B6.1, D1.3) |
| Sec 62 | D1.3f11 | 0 | Included (D1.3) |
| Sec 63 | None | 1 | Included (D1.3) |
| Sec 64 | D1.3f13 | 1 | Included (D1.3) — general rescission restitution rule missing |
| Sec 65 | D1.3f13 | 1 | Included (D1.3) — general void-agreement restitution rule missing |
| Sec 66 | None | 1 | Included (D1.3) |
| Sec 67 | None | 1 | Included (D1.3) |
| Sec 68 | D1.3f8 | 1 | Included (D1.3) — legal dependants limb missing |
| Sec 69 | D2.2f4 | 0 | Included (D2.2, D1.3) |
| Sec 70 | None | 1 | Included (D1.3) |
| Sec 71 | D4.1f4 | 0 | Included (D4.1, D1.3) |
| Sec 72 | D1.3f9 | 0 | Included (D1.3) |
| Sec 73 | D1.3f10 | 1 | Included (D1.3) — quasi-contract breach & duty to mitigate missing |
| Sec 74 | D1.3f12 | 1 | Included (D1.3) — public-duty bond Exception & Explanation missing |
| Sec 75 | None | 1 | Included (D1.3) |
| Sec 76–123 (Ch VII) | None | 0 | Skipped — Repealed (Sale of Goods Act, 1930; separate sweep) |
| Sec 124–125 | D2.1f1–D2.1f6, D2.2f5, D2.3f1–D2.3f4 | 0 | Included (D2.1–D2.3) — fully covered |
| Sec 126–147 | D3.1f1–D3.16f3 | 0 | Included (D3.1–D3.16) — all 22 guarantee sections covered |
| Sec 148–171 | D4.1f1–D4.7f4, B6.5f1–B6.5f7 | 0 | Included (D4.1–D4.7, B6.5) — all 24 bailment & lien sections covered |
| Sec 172–177 | B6.3f1–B6.3f6, D5.1f1–D5.2f4 | 0 | Included (B6.3, D5.1–D5.2) — fully covered |
| Sec 178 | B6.3f7, D5.4f1 | 1 | Included (B6.3, D5.4) — Explanation referencing Sale of Goods Act 1930 missing |
| Sec 178A–181 | B6.3f7–B6.3f8, D5.2f5, D5.4f2–D5.4f3 | 0 | Included (B6.3, D5.2, D5.4) — fully covered |
| Sec 182–202 | D6.1f1–D6.5f3, D1.2f25 | 0 | Included (D6.1–D6.5) — all 21 sections covered |
| Sec 203 | None | 1 | Included (D6.4) |
| Sec 204 | D6.4f5 | 0 | Included (D6.4) |
| Sec 205 | D6.6f8 (trap only) | 1 | Included (D6.4) — only in D6.6f8 trap; added as standalone fact |
| Sec 206 | D6.6f8 (trap only) | 1 | Included (D6.4) — only in D6.6f8 trap; added as standalone fact |
| Sec 207 | None | 1 | Included (D6.4) |
| Sec 208 | D6.4f5 | 0 | Included (D6.4) |
| Sec 209 | None | 1 | Included (D6.4) |
| Sec 210 | None | 1 | Included (D6.4) |
| Sec 211–218 | D6.6f1–D6.6f5 | 0 | Included (D6.6) — fully covered |
| Sec 219 | D6.6f6 | 1 | Included (D6.6) — partial-sale detention limb missing |
| Sec 220–230 | D6.6f6–D6.6f8, D2.2f2–D2.2f3, D2.3f3, D6.3f1, D6.3f4, D6.4f6–D6.4f7 | 0 | Included (D6.3, D6.4, D6.6) — fully covered |
| Sec 231 | None | 1 | Included (D6.4) |
| Sec 232 | None | 1 | Included (D6.4) |
| Sec 233 | None | 1 | Included (D6.4) |
| Sec 234 | None | 1 | Included (D6.4) |
| Sec 235 | D6.4f8 | 0 | Included (D6.4) |
| Sec 236 | None | 1 | Included (D6.4) |
| Sec 237–238 | D6.2f5, D6.4f8 | 0 | Included (D6.2, D6.4) |
| Sec 239–266 (Ch XI) | None | 0 | Skipped — Repealed (Indian Partnership Act, 1932; separate sweep) |
| **Total** | **264 existing facts** | **56** | **Ch VII (Sale of Goods) & Ch XI (Partnership) skipped (repealed)** |

## Part 2: Missing Points CSV (56 points)

```
syllabus_id,point,source,quote,other,trap,weight
D1.2,"Communication of proposals, acceptances, and revocations is deemed made by any act or omission of the party intending to communicate or having the effect of communicating it.","Indian Contract Act 1872, s. 3",deemed to be made by any act or omission of the party,,Assuming communication must be in writing or spoken words rather than conduct/omission,M
D1.2,"Communication of a revocation is complete as against the person who makes it when put into a course of transmission out of his power, and as against the recipient when it comes to his knowledge.","Indian Contract Act 1872, s. 4","communication of a revocation is complete,— as against the person who makes it",,Confusing when revocation binds the sender (on despatch) vs the recipient (on receipt/knowledge),H
D1.2,"An acceptance may be revoked at any time before the communication of the acceptance is complete as against the acceptor (before it reaches the proposer), but not afterwards.","Indian Contract Act 1872, s. 5",An acceptance may be revoked at any time before the communication of the acceptance,,"Thinking an acceptor cannot revoke once the acceptance letter is posted (in Indian law, a faster telegram/email overtaking the letter validly revokes acceptance)",H
D1.2,A proposal is revoked by: (1) communication of notice of revocation by proposer; (2) lapse of prescribed time (or reasonable time if none prescribed); (3) failure of acceptor to fulfil a condition precedent; or (4) death or insanity of proposer if that fact comes to the acceptor's knowledge before acceptance.,"Indian Contract Act 1872, s. 6",source needed,Sec 6 is omitted in the input text law_contract_1.txt (jumps from Sec 5 to Sec 7),Assuming proposer's death automatically revokes an offer even when the acceptor accepts in ignorance of the death,H
D1.2,"If a proposal prescribes a manner of acceptance and acceptance is not made in that manner, the proposer may within a reasonable time insist on the prescribed manner; if he fails to do so, he accepts the acceptance.","Indian Contract Act 1872, s. 7(2)","proposer may, within a reasonable time after the acceptance is communicated to him",,Assuming a non-prescribed acceptance is automatically void even when the proposer stays silent,H
D1.2,"Performance of the conditions of a proposal, or acceptance of any consideration for a reciprocal promise offered with a proposal, constitutes acceptance of the proposal.","Indian Contract Act 1872, s. 8","Performance of the conditions of a proposal, or the acceptance of any consideration","Basis for general/unilateral offers (e.g., reward offers)",Requiring prior formal communication of acceptance before performing conditions of a general offer,H
D1.2,"Nothing in the Indian Contract Act affects any law in force in India requiring a contract to be made in writing, in the presence of witnesses, or registered.","Indian Contract Act 1872, s. 10 (para 2)",any contract is required to be made in writing or in the presence of witnesses,Connects to TPA s. 59 mortgages and Registration Act,Assuming oral contracts are always valid even where another statute mandates writing/attestation/registration,M
D1.2,"A person usually of unsound mind but occasionally of sound mind may contract during lucid intervals; a person usually of sound mind but occasionally of unsound mind (e.g., delirious or drunk) may not contract while unsound.","Indian Contract Act 1872, s. 12","usually of unsound mind, but occasionally of sound mind, may make a contract",,Assuming a person in an asylum can never enter a valid contract even during a lucid interval,H
D1.2,"Under Sec 16(2), a person is deemed in a position to dominate another's will where he holds real or apparent authority or stands in a fiduciary relation, or contracts with a person whose mental capacity is temporarily or permanently affected by age, illness, or mental/bodily distress.","Indian Contract Act 1872, s. 16(2)","holds a real or apparent authority over the other, or where he stands",,Treating undue influence as limited to physical threats (that is coercion u/s 15) rather than fiduciary/authority dominance,H
D1.2,"Sec 16(3) (burden of proof on dominant party in unconscionable transactions) does not affect Section 111 of the Indian Evidence Act, 1872 (now Section 114 of the Bharatiya Sakshya Adhiniyam, 2023, in force from 1 July 2024, on good faith in active-confidence relations).","Indian Contract Act 1872, s. 16(3)",Nothing in the sub-section shall affect the provisions of section 111,Read with BSA 2023 s. 114 w.e.f. 1 July 2024,"Old reference: Indian Evidence Act, 1872 s. 111 (replaced by BSA 2023 s. 114 from 1 July 2024)",H
D1.2,Misrepresentation under Sec 18 includes: (1) positive assertion not warranted by information of what is untrue though believed true; (2) breach of duty without intent to deceive gaining an advantage by misleading another; and (3) innocently causing a party to make a mistake as to the substance of the subject-matter.,"Indian Contract Act 1872, s. 18","positive assertion, in a manner not warranted by the information of the person making it",,"Confusing misrepresentation (no intent to deceive, Sec 18) with fraud (intent to deceive, Sec 17)",H
D1.2,"A party whose consent was caused by fraud or misrepresentation may, instead of rescinding, insist that the contract be performed and that he be put in the position he would have been in if the representations had been true.","Indian Contract Act 1872, s. 19 (para 2)","insist that the contract shall be performed, and that he shall be put",,Assuming rescission is the only remedy available to a party induced by fraud or misrepresentation,H
D1.2,A fraud or misrepresentation that did not actually cause the consent of the party on whom it was practised does not render the contract voidable.,"Indian Contract Act 1872, s. 19 (Explanation)",fraud or misrepresentation which did not cause the consent to a contract of the party,,Assuming any false statement automatically makes a contract voidable even if the party never relied on it,H
D1.2,"A contract induced by undue influence is voidable at the option of the influenced party, and the Court may set it aside either absolutely or, if that party received any benefit, upon such terms and conditions as seem just.","Indian Contract Act 1872, s. 19A","contract may be set aside either absolutely or, if the party",,Confusing Sec 19 (coercion/fraud/misrepresentation) with Sec 19A (Court's equitable terms when setting aside undue-influence contracts),H
D1.2,"No suit may be brought to recover anything alleged to be won on a wager or entrusted to a stakeholder; Sec 30 does not legalise horse-race transactions prohibited by IPC s. 294A (now Bharatiya Nyaya Sanhita, 2023 s. 297, in force from 1 July 2024).","Indian Contract Act 1872, s. 30",no suit shall be brought for recovering anything alleged to be won on any wager,IPC s. 294A now corresponds to BNS 2023 s. 297,Old reference: IPC s. 294A (replaced by BNS 2023 s. 297 w.e.f. 1 July 2024); also thinking a winner can sue a stakeholder,M
D1.3,"Where a contract is contingent on how a living person will act at an unspecified time, the event is deemed impossible when that person does anything rendering it impossible to so act within any definite time or without further contingencies.","Indian Contract Act 1872, s. 34",event shall be considered to become impossible when such person does anything,,"Assuming a contract contingent on a living person's future act stays alive indefinitely even after an inconsistent act (e.g., marrying someone else)",M
D1.3,"A contingent contract on an event happening within a fixed time becomes void if the time expires without the event happening or if the event becomes impossible earlier; if contingent on an event NOT happening within a fixed time, it is enforceable when time expires or earlier when it becomes certain not to happen.","Indian Contract Act 1872, s. 35","become void if, at the expiration of the time fixed, such event has not happened",,Assuming a party must always wait until the fixed time expires even after it becomes certain the event cannot happen,H
D1.3,"Contingent agreements to do or not to do anything if an impossible event happens are void, whether or not the impossibility of the event was known to the parties when the agreement was made.","Indian Contract Act 1872, s. 36",whether the impossibility of the event is known or not to the parties,,Thinking ignorance of impossibility keeps a contingent agreement valid until discovered,H
D1.3,"Promises bind the legal representatives of the promisors in case of death before performance, unless a contrary intention appears from the contract (e.g., contracts of personal skill).","Indian Contract Act 1872, s. 37",Promises bind the representatives of the promisors in case of the death of such promisors,Crucial for bank loans surviving borrower's death against estate/legal heirs,Assuming death of a borrower extinguishes all contractual liabilities,H
D1.3,"If a valid offer of performance (tender) is refused, the promisor is not responsible for non-performance and does not lose contractual rights; a valid tender must be unconditional, at a proper time and place with reasonable opportunity to verify ability/willingness and inspect goods, and an offer to one joint promisee equals an offer to all.","Indian Contract Act 1872, s. 38",An offer to one of several joint promisees has the same legal consequences,,Thinking a tender must be made individually to every joint promisee or that a conditional tender is valid,H
D1.3,"When a party refuses to perform or disables himself from performing his promise in its entirety, the promisee may put an end to the contract unless he has signified by words or conduct his acquiescence in its continuance.","Indian Contract Act 1872, s. 39","promisee may put an end to the contract, unless he has signified",Statutory basis for anticipatory breach,Assuming the promisee can still terminate after signifying acquiescence in continuance,H
D1.3,"Where the nature of the contract shows the parties intended personal performance by the promisor, he must perform it himself; in other cases the promisor or his representative may employ a competent person.","Indian Contract Act 1872, s. 40",promisor or his representative may employ a competent person to perform it,,Assuming all contractual duties can be delegated or that none can be delegated,M
D1.3,"When a promisee accepts performance of a promise from a third person, he cannot afterwards enforce it against the promisor.","Indian Contract Act 1872, s. 41",When a promisee accepts performance of the promise from a third person,,Thinking a creditor who accepts full payment from a third party can still sue the original debtor,H
D1.3,"Joint liabilities devolve on all joint promisors during joint lives, then on the deceased's representative jointly with survivors, and after the last survivor on the representatives of all jointly (unless a contrary intention appears).","Indian Contract Act 1872, s. 42","after the death of any of them, his representative jointly with the survivor or survivors",Key banking rule for joint-borrower accounts,Applying English survivorship rule (where deceased's estate is freed) instead of Indian law (representative remains jointly liable),M
D1.3,"In a joint promise (absent express contrary agreement), the promisee may compel any one or more joint promisors to perform the whole promise; each joint promisor can compel equal contribution, and any default in contribution is shared equally by the remaining joint promisors (Explanation: does not affect surety's recovery from principal).","Indian Contract Act 1872, s. 43",more of such joint promisors to perform the whole of the promise,Joint and several liability of co-borrowers in banking,Assuming a bank must sue all joint borrowers together or can only recover each borrower's pro-rata share,H
D1.3,Release of one joint promisor by the promisee does NOT discharge the other joint promisors and does NOT free the released joint promisor from responsibility to contribute to the other joint promisors.,"Indian Contract Act 1872, s. 44",release of one of such joint promisors by the promisee does not discharge the other,Parallels Sec 138 for co-sureties,Assuming releasing one co-borrower discharges all other co-borrowers or ends internal contribution,H
D1.3,"Joint rights to claim performance rest with all joint promisees during joint lives, then with the deceased promisee's representative jointly with survivors, and after the last survivor with the representatives of all jointly (unless contrary intention appears).","Indian Contract Act 1872, s. 45","right to claim performance rests, as between him and them, with them",Relevant to joint deposit accounts without 'Either or Survivor' mandate,Assuming surviving joint account holders automatically exclude the deceased's legal heirs without a survivorship clause,M
D1.3,"Where no time is specified and no application by the promisee is needed, performance must be within a reasonable time (a question of fact); where a day is specified without application, during usual business hours at the proper place (Sec 47); with application, promisee must apply at proper time/place (question of fact, Sec 48); where no place is fixed, promisor must apply to promisee to appoint a reasonable place (Sec 49).","Indian Contract Act 1872, ss. 46-49",duty of the promisor to apply to the promisee to appoint a reasonable place,,Confusing Sec 48 (promisee applies) with Sec 49 (promisor applies to promisee to appoint a reasonable place),M
D1.3,Performance of a promise may be made in any manner or at any time prescribed or sanctioned by the promisee.,"Indian Contract Act 1872, s. 50","performance of any promise may be made in any manner, or at any time",,"Ignoring that a creditor's sanctioned mode of payment (e.g., post/cheque) shifts transit risk",L
D1.3,"In simultaneous reciprocal promises, no promisor need perform unless the promisee is ready and willing to perform his reciprocal promise (Sec 51); otherwise reciprocal promises are performed in the expressly fixed order or the order the nature of the transaction requires (Sec 52).","Indian Contract Act 1872, ss. 51-52",no promisor need perform his promise unless the promisee is ready and willing,,Assuming one party must perform first even when reciprocal promises are simultaneous,M
D1.3,"When one party prevents the other from performing a reciprocal promise, the contract becomes voidable at the prevented party's option with right to compensation (Sec 53); where one reciprocal promise cannot be performed until the other is performed and the first promisor defaults, he cannot claim performance and must compensate the other party (Sec 54).","Indian Contract Act 1872, ss. 53-54",contract becomes viodable at the option of the party so prevented,Note spelling 'viodable' in source text law_contract_1.txt,"Confusing prevention of performance (voidable + compensation, Sec 53) with impossibility/frustration (void, Sec 56)",H
D1.3,"Where time is of the essence, failure to perform by the fixed time makes the contract voidable; where time is NOT of the essence, it is not voidable but promisee gets compensation. Crucially, if promisee accepts delayed performance in a voidable contract, he CANNOT claim compensation unless he gives notice of his intention to do so at the time of acceptance.","Indian Contract Act 1872, s. 55",at the time of such acceptance he gives notice to the promisor,,Forgetting that accepting late performance without contemporaneous notice waives the right to delay damages,H
D1.3,"Where a promisor promises an act which he knew, or with reasonable diligence might have known, to be impossible or unlawful (while the promisee did not know), the promisor must compensate the promisee for loss from non-performance.","Indian Contract Act 1872, s. 56 (para 3)",promisor must make compensation to such promisee for any loss which such promisee sustains,,Assuming all void impossible agreements carry zero liability even when the promisor knew of the impossibility,H
D1.3,"Every promisee may dispense with or remit performance wholly or in part, extend time for performance, or accept any other satisfaction he thinks fit (accord and satisfaction — requires no fresh consideration under Indian law).","Indian Contract Act 1872, s. 63","promisee may dispense with or remit, wholly or in part, the performance of the promise",Key banking rule for One-Time Settlements (OTS) and partial debt waivers,Applying English Pinnel's Case rule that part-payment cannot discharge a whole debt without fresh consideration (Sec 63 rejects it),H
D1.3,"When a party rescinds a voidable contract, the other party need not perform any promise therein, and the rescinding party must restore any benefit received under the contract so far as may be.","Indian Contract Act 1872, s. 64","party rescinding a voidable contract shall, if he had received any benefit thereunder",,Thinking a party rescinding a voidable contract can keep benefits already received,H
D1.3,"When an agreement is discovered to be void, or when a contract becomes void, any person who received any advantage under it is bound to restore it or make compensation to the person from whom he received it.","Indian Contract Act 1872, s. 65",received any advantage under such agreement or contract is bound to restore it,Does not apply to agreements known to be void ab initio (such as minor's contract),Applying Sec 65 restitution to a minor's void loan (Mohori Bibee bars Sec 65 for minors),H
D1.3,Rescission of a voidable contract may be communicated or revoked in the same manner and subject to the same rules as communication or revocation of a proposal.,"Indian Contract Act 1872, s. 66",rescission of a voidable contract may be communicated or revoked in the same manner,,Assuming rescission takes effect silently without communication,M
D1.3,"If a promisee neglects or refuses to afford the promisor reasonable facilities for performance, the promisor is excused as to any non-performance caused thereby.","Indian Contract Act 1872, s. 67",neglects or refuses to afford the promisor reasonable facilities for the performance of his promise,,Holding a promisor in breach when the promisee himself failed to provide access/facilities,M
D1.3,"Under Sec 68, reimbursement from an incapable person's property covers necessaries supplied not only to the incapable person himself but also to anyone whom he is legally bound to support.","Indian Contract Act 1872, s. 68","any one whom he is legally bound to support, is supplied by another",,Assuming Sec 68 covers only supplies directly to the minor/lunatic and not to their legal dependants (or assuming personal liability),M
D1.3,"Where a person lawfully does anything for another or delivers anything to him not intending to do so gratuitously, and the other enjoys the benefit thereof, the latter is bound to compensate or restore (quantum meruit quasi-contract).","Indian Contract Act 1872, s. 70","lawfully does anything for another person, or delivers anything to him",,Applying Sec 70 to voluntary/gratuitous acts or where the recipient had no option to reject the benefit,H
D1.3,"Under Sec 73, breach of a quasi-contractual obligation carries the same compensation as breach of contract, and (Explanation) in estimating loss, the means which existed of remedying the inconvenience (duty to mitigate loss) must be taken into account.","Indian Contract Act 1872, s. 73 (para 3 & Explanation)",means which existed of remedying the inconvenience caused by the non-performance,,Ignoring the statutory duty to mitigate loss under Sec 73 Explanation,H
D1.3,"Under Sec 74 Exception, on breach of a bail-bond, recognizance, or statutory/Government bond for performance of a public duty or act in which the public are interested, the obligor is liable to pay the WHOLE sum mentioned (not merely reasonable compensation); Explanation clarifies that entering a Government contract does not automatically mean undertaking a public duty.","Indian Contract Act 1872, s. 74 (Exception & Explanation)",bond for the performance of any public duty or act in which,Also note Sec 74 applies 'whether or not actual damage or loss is proved',Applying the 'reasonable compensation' cap to bail-bonds/public-duty bonds (where the whole sum is payable) or treating every commercial Govt contract as a public duty,H
D1.3,A person who rightfully rescinds a contract is entitled to compensation for any damage sustained through the non-fulfilment of the contract.,"Indian Contract Act 1872, s. 75",person who rightfully rescinds a contract is entitled to compensation for any damage,,Assuming rescinding a contract forfeits the right to claim damages for non-fulfilment,M
D5.4,"Under Sec 178 Explanation, the expressions 'mercantile agent' and 'documents of title' have the meanings assigned to them in the Sale of Goods Act, 1930.","Indian Contract Act 1872, s. 178 (Explanation)","meanings assigned to them in the Indian Sale of Goods Act, 1930",,Assuming 'mercantile agent' or 'documents of title' are defined inside the Indian Contract Act itself,M
D6.4,"Save for agency coupled with interest (Sec 202), the principal may revoke the agent's authority at any time before the authority has been exercised so as to bind the principal.","Indian Contract Act 1872, s. 203",revoke the authority given to his agent at any time before,,Assuming a principal can revoke authority after the agent has already bound the principal,M
D6.4,"Where there is an express or implied contract that an agency should continue for a period of time, the principal must compensate the agent (or vice versa) for any premature revocation or renunciation without sufficient cause.","Indian Contract Act 1872, s. 205","compensation to the agent, or the agent to the principal, as the case",,"Thinking a fixed-term agency cannot be revoked at all (it can, but triggers Sec 205 compensation unless sufficient cause exists)",H
D6.4,"Reasonable notice must be given of revocation or renunciation of an agency; otherwise, resulting damage must be made good by the party revoking or renouncing.","Indian Contract Act 1872, s. 206","Reasonable notice must be given of such revocation or renunciation, otherwise the damage thereby resulting",,Thinking abrupt revocation without notice is void rather than actionable in damages,H
D6.4,Revocation or renunciation of an agency may be expressed or may be implied in the conduct of the principal or agent respectively.,"Indian Contract Act 1872, s. 207",Revocation or renunciation may be expressed or may be implied in the conduct,,Assuming revocation of agency must always be in writing,L
D6.4,"When an agency is terminated by the principal dying or becoming of unsound mind, the agent is bound to take all reasonable steps on behalf of the late principal's representatives to protect and preserve the interests entrusted to him.","Indian Contract Act 1872, s. 209","agent is bound to take, on behalf of the representatives of his late principal",,Assuming an agent's duties end instantaneously on principal's death with zero duty to safeguard entrusted property,H
D6.4,Termination of the authority of an agent automatically causes the termination of the authority of all sub-agents appointed by him.,"Indian Contract Act 1872, s. 210",termination of the authority of an agent causes the termination,,Assuming a sub-agent's authority survives termination of the original agent's authority (unlike a substituted agent u/s 194),H
D6.6,"Although remuneration is normally due only on completion of the act, an agent may detain moneys received on account of goods sold even if the whole consignment has not been sold or the sale is not yet actually complete.","Indian Contract Act 1872, s. 219",agent may detain moneys received by him on account of goods sold,,Assuming an agent can never detain partial sale proceeds until 100% of a consignment is sold,M
D6.4,"Where an agent contracts for an undisclosed principal, the principal may require performance, but the third party has the same rights against the principal as against the agent; if the principal discloses himself before completion, the third party may refuse to fulfil if he shows he would not have contracted had he known who the principal was or that the agent was not principal.","Indian Contract Act 1872, s. 231","other contracting party may refuse to fulfil the contract, if he can show that",,Assuming an undisclosed principal has an unconditional right to enforce the contract regardless of the third party's objection,H
D6.4,"Where a principal of an undisclosed agent requires performance of the contract, he can only obtain it subject to the rights and obligations subsisting between the agent and the other party (e.g., set-off of agent's personal debt).","Indian Contract Act 1872, s. 232",subject to the right and obligations subsisting between the agent and the other party,,Thinking an undisclosed principal can override a third party's pre-existing set-off against the agent,M
D6.4,"In cases where the agent is personally liable, a person dealing with him may hold either the agent, or the principal, or both of them liable.","Indian Contract Act 1872, s. 233","hold either him or his principal, or both of them liable",,Assuming third party must always choose only one of principal or agent when agent is personally liable,H
D6.4,"Where a person who contracted with an agent induces the agent to act on the belief that only the principal will be held liable (or induces the principal to act believing only the agent will be held liable), he cannot afterwards hold the agent or principal respectively liable.","Indian Contract Act 1872, s. 234",induces the agent to act upon the belief that the principal only,,Ignoring statutory estoppel after a third party elects to hold only principal or only agent liable,H
D6.4,"A person with whom a contract has been entered into in the character of an agent is NOT entitled to require performance of it if he was in reality acting on his own account, not as agent.","Indian Contract Act 1872, s. 236","not entitled to require the performance of it, if he was in reality",,Confusing Sec 235 (pretended agent liable in damages) with Sec 236 (person falsely contracting as agent barred from enforcing),H
```

## Part 3: Audit of Existing Facts (`fid | what looks wrong | section`)

| fid | what looks wrong | section |
| :---- | :---- | :---- |
| `D1.3f2` | Minor omission in `point`: lists 6 bank types under Sec 28 Exception 3 Explanation(i) but omits clause (d) SBI subsidiary banks (now merged) and puts clause (ii) Public Financial Institutions only in `trap`. Exact text: `"In Exception 3, the expression 'a financial institution" means any Public financial institution within the meaning of section 4A of the Companies Act, 1956 (1 of 1956)."` | Indian Contract Act 1872, s. 28 Exception 3 Explanation |
| `D1.2f12` | No substantive error (correctly updates IPC to BNS 2023); note `trap` still says `"immaterial whether IPC is in force"` — update wording in trap to `"IPC / BNS 2023"` for consistency. Exact text: `"It is immaterial whether the Indian Penal Code (45 of 1860) is or is not in force in the place where the coercion is employed."` | Indian Contract Act 1872, s. 15 Explanation |

No substantive statutory errors found across the remaining 262 rows of `facts_CT_1.csv`.

## Part 4: Unnotified / Pending Amendments (Not Yet in Force on 31 December 2026)

- **Mediation Act, 2023 (Section 58 read with Third Schedule):** Proposes adding mediation references alongside arbitration in Section 28 Exceptions 1 and 2 of the Indian Contract Act, 1872 — not yet notified into force as on 31 December 2026 (already flagged in `D1.2f21` trap).
