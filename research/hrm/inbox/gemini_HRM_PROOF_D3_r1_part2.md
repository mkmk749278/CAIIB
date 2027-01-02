Gemini 1 · Model: not known
(Part 2 of HRM_PROOF_D3 — continuing from row D19.10-9)


## 2. Audit Results CSV (rows D19.10-9 to D19.10-17)


```csv
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
D19.10-9,YES,"Complaint within 3 months + 3 months extension (D19.10f6); IC >=10 else LC (D19.10f4-f5); inquiry 90 days (D19.10f8); report 10 days + employer action 60 days (D19.10f10). Minor note: statute says '3 months', not strictly 90 days.",D19.10f4 D19.10f5 D19.10f6 D19.10f8 D19.10f10 D19.10f11,,,yes
D19.10-10,YES,"False/malicious complaint attracts action only after separate inquiry; mere inability to prove is NOT punishable (D19.10f11). Actions under Rule 10 include written apology, warning, reprimand, withholding promotion/increment, termination, counselling, or community service (D19.9f4).",D19.10f11 D19.9f4,,,yes
D19.10-11,YES,"Senior woman Presiding Officer, >=2 employees, 1 external NGO member, >=50% women, max 3-year tenure (D19.10f4); quorum 3 members (D19.9f2); inquiry within 90 days (D19.10f8).",D19.10f4 D19.9f2 D19.10f8,,,yes
D19.10-12,YES,"Fine up to Rs. 50,000 for employer non-compliance (D19.10f13).",D19.10f13,,,yes
D19.10-13,YES,10 or more workers (D19.10f4).,D19.10f4,,,yes
D19.10-14,YES,"Rs. 5,000 penalty for breach of s. 16 confidentiality (D19.9f5) and up to Rs. 50,000 fine on employer for non-compliance (D19.10f13).",D19.9f5 D19.10f13,,,yes
D19.10-15,PARTLY,"POSH Act covered (D19.10f1-f13, D19.9f1-f7). Labour laws in facts_1.csv cover only GRC (D17.3f1-f6), Works Committee (D18.2f1-f2), IR Code s.50(1) (D19.2f6).",D19.10f1 D19.10f4 D19.10f13 D17.3f1 D18.2f1 D19.2f6,Overview of 4 Labour Codes (in force 21 Nov 2025; Rules 8 May 2026) — Module D15,D15.4,n/a
D19.10-16,PARTLY,D19.10f3 names quid pro quo (s. 3(2)(i)-(iii)) without its plain 'favour for favour' definition.,D19.10f3,Definition of quid pro quo under POSH Act s.3(2)(i)-(iii),,yes
D19.10-17,YES,False/malicious complaint: separate inquiry required; inability to prove NOT punishable (D19.10f11); Rule 10 sanctions in D19.9f4.,D19.10f11 D19.9f4,,,n/a
```


## 3. New Facts CSV (all missing facts for D3)


```csv
syllabus_id,point,kind,source,quote,other_version,trap
D16.4,Collective bargaining: joint negotiation between employer and employees/union on work terms and disputes to keep industrial peace.,definition,https://epgp.inflibnet.ac.in/epgpdata/uploads/epgp_content/S001610/P001749/M022749/ET/1505113380Module20Quadrant1.pdf,Collective bargaining is a process of joint decision-making and basically represents a democratic way of life in industry.,Banks use IBA Bipartite Settlements (workmen) and Joint Notes (officers).,Not unilateral rule-making.
D16.4,"Distributive bargaining: conflict over fixed resources (wages, pensions); win-lose.",definition,https://epgp.inflibnet.ac.in/epgpdata/uploads/epgp_content/S001610/P001749/M022749/ET/1505113380Module20Quadrant1.pdf,"Distributive bargaining concentrates on the function of resolving pure conflicts of interest. It serves to allocate fixed sums of resources and hence often has a ""win-lose"" quality.",Walton & McKersie sub-process 1.,Don't confuse with integrative (win-win).
D16.4,"Integrative bargaining: joint problem-solving for mutual gains; win-win (e.g., productivity bargaining).",definition,https://epgp.inflibnet.ac.in/epgpdata/uploads/epgp_content/S001610/P001749/M022749/ET/1505113380Module20Quadrant1.pdf,"Integrative Bargaining performs the function of finding common or complementary interests and solving problems confronting both partners. It serves to optimise the potential for collective gains and hence often has a ""win-win"" quality.",Walton & McKersie sub-process 2.,Productivity bargaining = integrative.
D16.4,11th BPS (8th JN) signed 11 Nov 2020; eff. 1 Nov 2017–31 Oct 2022; 15% hike; introduced PLI.,date_rule,not opened,not opened,"Superseded by 12th BPS / 9th JN (8 Mar 2024, 17% hike, 2022–27).",Don't mix 11th (15%) with 12th (17%).
D16.4,"PLI matrix: YoY Operating Profit growth <5%=Nil, 5–10%=5 days, >10–15%=10 days*, >15%=15 days* (*needs Net Profit).",number,https://www.bipartitesettlement.com/2020/07/how-to-calculate-performance-linked.html,"S.No 3 & 4 will be paid only in case of Net profit. If bank has growth in operating profit of 5% and more , but there is no Net Profit then Min second slab of 5 days will be payable.",Verify any 12th BPS PLI updates.,Not a flat '14% of net profit'.
D16.4,Administrative style of bargaining and 'Wheel of Industrial Peace' (recalled labels linking CB to harmony).,concept,not opened,not opened,Textbook focuses on Walton & McKersie & CB types.,Verify exact IIBF textbook wording.
D17.4,"TKI remaining 4 modes: Competing (assertive/uncooperative), Accommodating (unassertive/cooperative), Avoiding (low/low), Compromising (moderate/moderate).",definition,https://kilmanndiagnostics.com/a-brief-overview-tki/,Competing is assertive and uncooperative—an individual pursues their own concerns at the other person's expense.,Collaborating = high/high (D17.4f4).,Don't mix Compromising with Collaborating.
D18.1,Industrial Democracy: democratic principles at work; workers as partners in decision-making.,definition,not opened,not opened,Art. 43-A (D18.1f2).,"Focuses on workplace voice, not politics."
D18.1,"WPM 5 levels: Informative (info), Consultative (non-binding views), Associative (moral obligation on unanimous decisions), Administrative (choose/execute options), Decisive (joint decision, highest).",definition,not opened,not opened,D18.1f3 names all 5; defines only highest/lowest.,Associative = moral obligation; Decisive = highest.
D18.2,Works Committee under IR Code 2020 s.3 Rules: max 20 members; worker reps >= employer reps.,number,not opened,not opened,Old ID Rules 1957 r.39 also capped at 20.,WC: 100+/max 20; GRC: 20+/max 10 (old 6).
D19.1,Code of Conduct defines acceptable workplace behaviour and guides employee conduct.,definition,not opened,not opened,D19.2f4: rules must be in writing.,Supports positive/preventive discipline.
D19.1,"Refusing a lawful supervisory instruction (e.g., amending a note) is insubordination.",concept,not opened,not opened,Unlawful oral orders must be reported (D19.6f3).,Lawful direction vs improper pressure.
D19.2,"Termination: voluntary (resignation/VRS/retirement) vs involuntary (discharge simpliciter, retrenchment, compulsory retirement, removal, dismissal). Dismissal disqualifies future public employment.",definition,not opened,not opened,IR Code s.50(1) Tribunal reinstatement (D19.2f6).,Discharge simpliciter is non-punitive.
D19.2,"Reformative theory: discipline aims to reform/correct the offender, not merely punish.",definition,not opened,not opened,Aligns with positive/corrective discipline.,Tested with Hot Stove & 'To Err is Human'.
D19.2,Error Theory / 'To Err is Human': honest mistakes are natural; treat non-mala-fide errors constructively.,definition,not opened,not opened,Aligns with D19.6f5 (bona fide errors).,Honest error vs mala fide misconduct.
D19.2,Staff Accountability / Reward & Reprimand: unblemished record + no mala fide + no loss warrants holistic reformative review.,case_principle,not opened,not opened,Complements D19.6f5.,"2025-12 case (Mrs./Ms. Priya, 12-yr record)."
D19.3,"External judicial appeal: workmen -> CGIT/Tribunal (IR Code 2020, eff. 21 Nov 2025); PSB officers -> High Court Art. 226 writ (PSB = State under Art. 12).",legal_rule,https://indiankanoon.org/doc/140657696/,"This Writ Petition is filed under Article 226 of the Constitution of India, praying for issuance of Writ of Certiorarified Mandamus",Old law: ID Act 1947. Private bank officers generally barred from Art. 226.,"Art. 226 reviews process, not re-appreciating evidence."
D19.3,Award staff voluntary cessation: 90+ days continuous unauthorised absence + 30-day notice.,procedure,not opened,not opened,Clause 5(p) (D19.3f4): >30 days = gross misconduct.,30 days (charge-sheet) vs 90 days+notice (cessation).
D19.3,Moonlighting (dual employment): second job/business without consent; generally prohibited in banks.,concept,not opened,not opened,Check service rules / standing orders.,Conflict-of-interest exam case/one-liner.
D19.3,"Gross misconduct for award staff includes theft, fraud, misappropriation, and dishonesty.",rule,not opened,not opened,D19.3f4 omits naming theft/fraud among 21 acts.,Can skip warnings straight to dismissal.
D19.4,"Res judicata (CPC s.11) bars re-litigating decided issues; civil procedure, NOT natural justice.",definition,not opened,not opened,Natural justice = audi alteram partem & nemo judex (D19.2f3).,Top 'NOT natural justice' MCQ trap.
D19.4,"Domestic enquiry is a quasi-judicial proceeding requiring impartiality, natural justice, and reasoned findings.",legal_rule,not opened,not opened,"Settled SC law (e.g., Anil Kumar v. Presiding Officer, 1985).","Not a full court, yet not purely informal."
D19.5,"Banking requires utmost integrity; even small-amount fraud (Rs. 10,000) justifies dismissal for loss of confidence.",legal_rule,https://indiankanoon.org/doc/140657696/,"It needs to be emphasized that in the banking business absolute devotion, diligence, integrity and honesty needs to be preserved by every bank employee and in particular the bank officer. If this is not observed, the confidence of the public/depositors would be impaired.",Union Bank of India v. Vishwa Mohan (1998) 4 SCC 310.,Small amount/repayment does not bar dismissal.
D19.10,POSH Act s.3(2): quid pro quo (i-iii: promise/threat on employment) & hostile environment (iv-v: intimidating/offensive/humiliating).,statutory_definition,https://indiankanoon.org/doc/76893730/,(i)implied or explicit promise of preferential treatment in her employment; or (ii)implied or explicit threat of detrimental treatment in her employment; or (iii)implied or explicit threat about her present or future employment status; or (iv)interference with her work or creating an intimidating or offensive or hostile work environment for her; or (v)humiliating treatment likely to affect her health or safety.,In force since 9 Dec 2013.,i-iii = quid pro quo; iv-v = hostile env.
D19.10,"Four Labour Codes (Wages 2019, IR 2020, SS 2020, OSHWC 2020): in force 21 Nov 2025; Central Rules 8 May 2026.",statutory_update,not opened,not opened,"Replaces ID, TU, IESO, Bonus, Gratuity, Maternity, Wages Acts.",Primary home: D15.3–D15.6.
```


UNVERIFIED / GAPS: Rows marked `not opened` above were not opened directly in a primary source this session.