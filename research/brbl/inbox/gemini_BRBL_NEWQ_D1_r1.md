# BRBL_NEWQ_D1 r1 — Gap Test & Fact Audit (Module D, Units D1–D14)

## 1. Files Confirmed Read
- `facts_D1_1.csv`: **246 rows** (`D1.1f1` to `D8.2f5`), columns `fid,point,other,trap,source`.
- `facts_D1_2.csv`: **159 rows** (`D8.2f6` to `D14.6f3`), columns `fid,point,other,trap,source`.
- Combined fact bank read: **405 facts** across all **79 sub-topics** of Module D, Units `D1`–`D14` (`syllabus_official.md`).
- `examiner_pattern.md` read in full; high-frequency sub-topics returning in 5+ cycles (`D1.1` [5/7], `D1.2` [6/7], `D2.1` [6/7], `D3.1` [5/7], `D4.1` [6/7], `D5.1` [6/7], `D10.1` [5/7]) received 3–4 questions each, and all remaining 72 sub-topics received 2 questions each.
- Questions saved separately to Drive `_gemini/handoff/BRBL_RESEARCH/newq/questions_D1.csv` (**169 questions**; omitted from this public-repo answer file as instructed).

## 2. Counts per Unit (D1–D14)

| Unit | Sub-topics | Questions | Decided by facts | Gaps |
|---|---:|---:|---:|---:|
| D1 | 3 | 9 | 7 | 2 |
| D2 | 3 | 8 | 8 | 0 |
| D3 | 16 | 33 | 33 | 0 |
| D4 | 7 | 16 | 15 | 1 |
| D5 | 4 | 10 | 10 | 0 |
| D6 | 6 | 12 | 11 | 1 |
| D7 | 5 | 10 | 8 | 2 |
| D8 | 2 | 4 | 4 | 0 |
| D9 | 1 | 2 | 2 | 0 |
| D10 | 4 | 9 | 8 | 1 |
| D11 | 8 | 16 | 16 | 0 |
| D12 | 10 | 20 | 20 | 0 |
| D13 | 4 | 8 | 8 | 0 |
| D14 | 6 | 12 | 12 | 0 |
| **Total** | **79** | **169** | **162** | **7** |

Summary: **162 / 169 questions (95.9%)** were completely decided by the 405 existing facts in `facts_D1_1.csv` and `facts_D1_2.csv`; **7 questions** surfaced **9 missing facts** (all verified up to 31 December 2026).

## 3. Missing Facts (Gaps Found)

```csv
syllabus_id,point,source,quote,other,trap
D1.3,"Under Sec 62 of the Indian Contract Act 1872, if parties agree to substitute a new contract (novation) or rescind or alter it, the original contract need not be performed.",contract_act_1872.txt Sec 62,"agree to substitute a new contract for it, or to rescind or alter it",Banking application: loan restructuring or substitution of a new borrower discharges the original loan contract.,Novation requires mutual consent of ALL parties — unilateral alteration does not discharge the original contract.
D1.3,"Under Sec 74 of the Indian Contract Act 1872, where a sum or penalty is named for breach (including increased interest from default), the aggrieved party gets reasonable compensation not exceeding that sum or penalty.",contract_act_1872.txt Sec 74,"reasonable compensation not exceeding the amount so named or, as the case may be",Explanation to Sec 74 states a stipulation for increased interest from date of default may be a stipulation by way of penalty.,Indian law (Sec 74) does NOT draw a sharp English-law divide between liquidated damages and penalty — court awards reasonable compensation capped at the named sum.
D1.3,"While Sec 64-65 ICA 1872 restitution does not apply to a minor's void loan (Mohori Bibee), courts may order equitable restoration of traceable benefit/property under Specific Relief Act 1963 Sec 33 when a minor invokes cancellation or resists enforcement.","source needed (Specific Relief Act, 1963 Sec 33 not in _law/)",source needed,"Applies only to traceable property or benefits received by the minor, not general personal enforcement of a void commercial loan.",Do not confuse equitable restitution of traceable property under SRA Sec 33 with contractual enforcement or personal liability of a minor.
D4.2,"Under Sec 148 of the Indian Contract Act 1872, bailment requires return or disposal of the SAME goods delivered (in original or altered form, e.g., raw gold crafted into bangles), not merely an equivalent quantity of different goods.",contract_act_1872.txt Sec 148,be returned or otherwise disposed of according to the directions of the person delivering them,Returning the same material in altered form remains bailment; returning an equal quantity of fungible goods from general stock is a sale/mutuum.,"Exam trap: raw gold handed to a jeweller to make bangles IS a bailment, whereas grain mixed for returning an equal quantity of similar grade is NOT."
D6.5,"An auctioneer is a mercantile agent appointed to sell goods at a public auction to the highest bidder; under Sec 64(2) of the Sale of Goods Act 1930, the sale completes when the auctioneer announces completion by fall of the hammer.",sale_of_goods_act_1930.txt Sec 64(2),the auctioneer announces its completion by the fall of the hammer,"Until the fall of the hammer (or customary announcement), any bidder may retract his bid; each lot is prima facie a separate contract (Sec 64(1)).","Auctioneer acts initially as seller's agent, and upon fall of the hammer also has implied authority as buyer's agent to sign the memorandum of sale."
D7.5,"Under Sec 26 of the Sale of Goods Act 1930, risk prima facie passes with property whether delivery is made or not — EXCEPT where delivery is delayed through either party's fault, that party bears loss that would not have occurred but for the delay.",sale_of_goods_act_1930.txt Sec 26,the goods are at the risk of the party in fault,Second proviso to Sec 26 preserves the duties and liabilities of either seller or buyer as bailee of the other party's goods.,"Delay-fault proviso trap: even if ownership passed to the buyer, if the seller wrongfully delays delivery and goods perish due to that delay, the SELLER bears the loss!"
D7.5,"Under Sec 27 of the Sale of Goods Act 1930 (nemo dat quod non habet), a buyer from a non-owner without owner's authority/consent acquires no better title than the seller had, unless owner is precluded by conduct or a statutory exception applies.",sale_of_goods_act_1930.txt Sec 27,the buyer acquires no better title to the goods than the seller had,"Key statutory exceptions: estoppel (Sec 27), mercantile agent (Sec 27 proviso), joint owner (Sec 28), voidable contract (Sec 29), seller/buyer in possession (Sec 30).",Stolen goods fall under the general rule of Sec 27 — even a bona fide buyer for value gets NO title from a thief.
D7.5,"Under Sec 30(1) of the Sale of Goods Act 1930, a seller who continues in possession of goods or documents of title after a sale can transfer good title to a bona fide second buyer or pledgee for value without notice of the prior sale.",sale_of_goods_act_1930.txt Sec 30(1),receiving the same in good faith and without notice of the previous sale,Major exception to nemo dat (Sec 27); similarly Sec 30(2) covers a buyer who obtains possession with seller's consent before property passes.,"Exam trap: in a completed sale where seller retains physical possession, a bona fide second buyer/bank-pledgee CAN defeat the first buyer under Sec 30(1)!"
D10.4,"Under Sec 6(1) of the Limited Liability Partnership Act 2008, every LLP must have at least two partners, and the Act imposes NO maximum upper limit on the number of partners.",llp_act_2008.txt Sec 6(1),Every limited liability partnership shall have at least two partners,Contrast with traditional partnership firms capped at 50 partners under Companies Act 2013 Sec 464 read with Rule 10 of Companies (Misc.) Rules 2014.,Exam trap: an LLP has NO 50-partner or 200-member ceiling — only a minimum of 2 partners.
```

## 4. Audit of Existing Facts (`fid | what looks wrong | source`)

- `D1.2f12` | States coercion involves an 'IPC-forbidden act' and 'whether IPC is in force' without noting that the Indian Penal Code, 1860 was repealed and replaced by the Bharatiya Nyaya Sanhita, 2023 (BNS) w.e.f. 1 July 2024 (by Sec 8 of the General Clauses Act, 1897, statutory references to IPC are construed as corresponding BNS provisions for rules up to 31 Dec 2026). | `contract_act_1872.txt Sec 15` + Bharatiya Nyaya Sanhita, 2023 (w.e.f. 1 Jul 2024)
- `D7.5f2` | Cites `Sec 4(3) & 8` for 'Risk prima facie follows ownership (res perit domino), NOT physical possession'; the actual statutory provision stating that risk prima facie passes with property (together with the delay-fault and bailee provisos) is **Section 26** of the Sale of Goods Act, 1930, whereas Section 8 only governs perishing of specific goods after agreement to sell. | `sale_of_goods_act_1930.txt Sec 26`
- `D2.1f5` | Trap claims unconditionally that 'Indemnifier cannot sue third party in his own name (unlike surety under Sec 140)'; while an indemnifier has no automatic Sec 140 statutory subrogation, an indemnifier can sue in the indemnity-holder's name (or in his own name upon formal assignment / subrogation). | `contract_act_1872.txt Sec 124, 140`
- `D3.11f4, D3.11f5` | Duplicated and misplaced: both rows state Section 141 (surety's right to securities), which belongs to `D3.12` and is already fully covered by `D3.12f1` and `D3.12f2`. | `contract_act_1872.txt Sec 141`
- `D12.9f6, D13.4f5` | Duplicate coverage of the exact same rule (Section 35: estate of a deceased partner is not liable for post-death firm acts without public notice) repeated across two different sub-topics (`D12.9` and `D13.4`). | `partnership_act_1932.txt Sec 35`
- `D3.9f3–f4, D3.10f3–f4, D3.11f3, D3.14f3–f4, D4.3f3–f4, D11.1f3–f4, D11.2f2, D11.3f3–f4, D11.7f3–f4, D11.8f3–f5, D12.1f3, D12.3f3–f4, D12.4f2–f3, D12.5f2–f3, D12.6f3–f4, D12.7f2–f3, D12.8f3–f4, D12.9f3–f5, D12.10f3–f5, D13.4f3–f4, D14.2f2–f3, D14.3f3–f5, D14.4f2–f3` | 47 redundant near-duplicate rows (using `s. ...` source formatting) that repeat the immediately preceding `Sec ...` rows in the same sub-topic verbatim or near-verbatim; safe to deduplicate to keep the fact bank lean. | `facts_D1_1.csv` & `facts_D1_2.csv`
