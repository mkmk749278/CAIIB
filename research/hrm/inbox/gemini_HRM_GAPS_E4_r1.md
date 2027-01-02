Gemini: Gemini 1
Model: not known


## 1. Summary


- **Total questions audited:** 91 (`E23.1-1` to `E25.9-10`) against 224 facts in `e4_facts_1.csv`.
- **Verdict breakdown:**
  - **YES:** 84
  - **PARTLY:** 6 (`E23.2-1`, `E23.5-4`, `E24.4-11`, `E24.7-9`, `E25.1-3`, `E25.9-10`)
  - **NO:** 1 (`E25.3-20`)
  - **GARBLED:** 0
- **Wrong or unclear `printed_answers` flagged:**
  - `E24.7-2` (`no`): One printed answer note wrongly lists "Recovery stage" / implies a 3-stage model; Steven Fink's model has 4 stages — Prodromal, Acute, Chronic, and Resolution.
  - `E24.7-7` (`no`): Speaker states 5 stages for Steven Fink's model; Fink has 4 stages (Mitroff has 5).
  - `E25.3-16` (`no`): Printed answer defines Hedonism merely as "Remembering pleasurable life experiences"; Hedonism is the ethical philosophy treating pleasure/happiness as the highest good and primary goal of action.
  - `E25.3-19` (`no`): Speaker wrongly labels the Common Good approach as "deontological theory"; Common Good is a distinct ethical approach focused on shared community welfare, not Kantian deontology.
  - `E25.3-20` (`unclear`): Printed answer hedges between Virtue Ethics and Transactional leadership for "To err is human" without a clear authoritative textbook attribution.
- **Misplaced question / cross-ID note:** `E23.6-1` (primary function of AI in banking) is answered directly by `E23.5f16` (belongs under `E23.5`, whereas `E23.6` facts cover AI bias/explainability/DPDP Act).
- **Weakest sub-topics needing additions (7 new facts supplied below):** `E23.2` (HR metric formulas), `E23.5` (functionality-based types of AI), `E24.4` (post-Cold War origin of VUCA), `E24.7` (Meltdown stage context in business decline), `E25.1` (banking ethics examples & Tournier confidentiality exceptions), `E25.3` ("To err is human" recall note), and `E25.9` (Sustainable / Green HRM).


## 2. Question-by-Question Audit


```csv
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
E23.1-1,YES,"HR Analytics (People Analytics) uses descriptive, diagnostic, predictive, and prescriptive analysis of HR and business data for evidence-based decisions; descriptive analytics shows what happened.",E23.1f1; E23.1f2; E23.1f8; E23.1f26,,,yes
E23.1-4,YES,"The four types of HR analytics are Descriptive (what happened), Diagnostic (why it happened), Predictive (what will happen / future KPIs), and Prescriptive (what action to take to cut risk).",E23.1f2; E23.1f3; E23.1f4; E23.1f26; E23.1f27,,,na
E23.1-5,YES,"Covers all four HR analytics stages: Descriptive (what happened), Diagnostic (why it happened), Predictive (forecasts future outcomes), and Prescriptive (recommends remedies/interventions), plus 5 application areas and Axis Bank case.",E23.1f23; E23.1f25; E23.1f26; E23.1f27,,,yes
E23.1-6,YES,"Facts cover definition (Marler & Boudreau 2017; Falletta & Combs 2021), 4 analytics types, quantitative/qualitative data, CIPD 9-step process, governance, socio-technical alignment, ethics, and Indian banking case (Axis Bank).",E23.1f8; E23.1f11; E23.1f15; E23.1f23; E23.1f24; E23.1f25; E23.1f26,,,na
E23.1-7,YES,"HR/People Analytics applies statistical and visual analysis to workforce data across 4 levels (descriptive to prescriptive) and 9 CIPD steps to link people decisions to business impact (e.g., Google Project Oxygen, Axis Bank).",E23.1f8; E23.1f9; E23.1f15; E23.1f25; E23.1f26,,,na
E23.2-1,PARTLY,"HR Metrics are quantitative measures of HR outcomes (e.g., turnover or absence rates) tracked over time, distinct from analytics which explains why and prescribes action.",E23.2f1; E23.2f4; E23.2f7,"No formal definition of HR Metrics or standard formulas/examples such as Cost per Hire, Time to Hire, Attrition Rate, Absenteeism Rate, or Compa-ratio.",,yes
E23.4-1,YES,"HR Entrepreneurship means HR professionals acting as proactive internal innovators who spot opportunities, build employer brand, and design value-creating people solutions anchored by vision and mission.",E23.4f1; E23.4f2; E23.4f4; E23.4f7,,,na
E23.4-2,YES,"HR Entrepreneurship combines entrepreneurial mindset (forward-thinking what-if analysis, creativity, opportunity identification) with proactive HR innovation and employer branding rather than passive administration.",E23.4f1; E23.4f2; E23.4f3; E23.4f5; E23.4f7,,,na
E23.5-1,YES,Artificial General Intelligence (AGI) is theoretical AI with human-level cognitive capability to understand and perform diverse tasks across domains.,E23.5f16,,,yes
E23.5-2,YES,"AI in HR automates routine processes and assists decision-making (such as recruitment and candidate screening, classified as high-risk under the EU AI Act) while requiring explainability and human-in-the-loop oversight.",E23.5f12; E23.5f13; E23.5f15; E23.5f16,,,yes
E23.5-3,YES,"Machine Learning is a subset of AI that learns from data, and Deep Learning is a subset of ML using multi-layered neural networks applied in HR automation and decision support.",E23.5f11; E23.5f16,,,na
E23.5-4,PARTLY,"Capability-based types of AI are covered: Narrow/Weak AI, Artificial General Intelligence (AGI), and Artificial Superintelligence (ASI).",E23.5f16,"Missing functionality-based types of AI (Reactive Machines, Limited Memory, Theory of Mind, Self-Aware AI), which are commonly tested in CAIIB HRM.",,na
E23.5-5,YES,"AI (coined by John McCarthy, 1956) is a machine-based system inferring outputs; facts cover capability types, ML/DL, RBI FREE-AI (7 Sutras, 26 recs, 6 pillars, 20.80% DoS adoption), XAI, and HITL.",E23.5f1; E23.5f3; E23.5f4; E23.5f9; E23.5f11; E23.5f16,,,na
E23.6-1,YES,The primary function of AI in banking and HR is automating routine processes and assisting in decision-making.,E23.5f16,,E23.5,yes
E24.1-1,YES,"A smouldering crisis begins as small internal problems with early warning signs that build up gradually and erupt when missed or ignored, unlike a sudden crisis.",E24.1f8; E24.7f9,,,yes
E24.1-2,YES,A sudden crisis strikes unexpectedly without prior warning from largely uncontrollable triggers and escalates fast; a smouldering crisis starts as small internal issues with early indicators that escalate if ignored.,E24.1f8; E24.7f9,,,yes
E24.2-1,YES,"Crisis management spans 3 macro phases (pre-crisis, response, post-crisis) and classic stage models (Fink 4, Mitroff 5, Petak 4), with CMP, cross-functional CMT, quick/accurate/consistent response, and Stealing Thunder.",E24.2f1; E24.2f2; E24.2f5; E24.2f6; E24.2f7; E24.2f12,,,na
E24.4-1,YES,"VUCA (US Army War College, late 1980s) stands for Volatility, Uncertainty, Complexity, and Ambiguity, countered by Bob Johansen's VUCA Prime (Vision, Understanding, Clarity, Agility).",E24.4f1; E24.4f2; E24.4f4,,,na
E24.4-3,YES,"In VUCA, Volatility means rapid, sharp, and unpredictable fluctuations in market or business conditions.",E24.4f4,,,na
E24.4-4,YES,"VUCA stands for Volatility, Uncertainty, Complexity, and Ambiguity.",E24.4f4,,,yes
E24.4-5,YES,"VUCA stands for Volatility, Uncertainty, Complexity, and Ambiguity (with Vision countering Volatility in VUCA Prime).",E24.4f4,,,yes
E24.4-6,YES,"VUCA framework defines Volatility, Uncertainty, Complexity, and Ambiguity, originated in US Army War College (late 1980s), and is countered by VUCA Prime (Vision, Understanding, Clarity, Agility).",E24.4f1; E24.4f2; E24.4f4,,,na
E24.4-7,YES,"In Bob Johansen's VUCA Prime, Volatility is countered by Vision.",E24.4f4,,,yes
E24.4-8,YES,Volatility is countered by Vision under VUCA Prime.,E24.4f4,,,yes
E24.4-9,YES,"VUCA stands for Volatility, Uncertainty, Complexity, and Ambiguity.",E24.4f4,,,yes
E24.4-10,YES,"Volatility is the VUCA element characterized by rapid, sharp ups and downs in market demand.",E24.4f4,,,yes
E24.4-11,PARTLY,"VUCA (Volatility, Uncertainty, Complexity, Ambiguity) originated at the US Army War College in the late 1980s and spread through military leadership in the 1990s.",E24.4f1; E24.4f2; E24.4f4,Facts do not explicitly mention 'post-Cold War' as the historical context of VUCA's origin.,,yes
E24.4-12,YES,"VUCA covers Volatility (rapid fluctuations), Uncertainty (unpredictability), Complexity, Ambiguity; BANI covers Brittle, Anxious, Nonlinear, Incomprehensible; VUCA diagnoses external turbulence while BANI stress-tests internal fragility.",E24.4f4; E24.5f24; E24.5f26,,,na
E24.4-13,YES,Organisations counter Volatility through Vision and Agility/Adaptability (quick decision-making and flexible response).,E24.4f4,,,yes
E24.4-14,YES,Volatility in business/markets is countered by Vision and Agility/Adaptability (developing adaptability and quick decision-making).,E24.4f4,,,yes
E24.5-5,YES,"BANI stands for Brittle, Anxious, Nonlinear, and Incomprehensible (Jamais Cascio, 2018/2020), best met with Adaptive and Empathetic leadership.",E24.5f1; E24.5f6; E24.5f26,,,yes
E24.5-9,YES,"In BANI, Nonlinear means disproportionate/disconnected cause and effect; BANI dismantles four illusions: system strength, control, predictability, and certainty/knowledge.",E24.5f4; E24.5f17; E24.5f26; E24.6f9,,,yes
E24.5-15,YES,"Adaptive and Empathetic leadership (flexibility, resilience, empathy, context, and trust) best suits a BANI environment.",E24.5f26; E24.6f1,,,yes
E24.5-16,YES,Adaptive and Empathetic leadership is suited for a BANI environment.,E24.5f26,,,yes
E24.5-17,YES,"Adaptive and Empathetic leadership (flexible, resilient, empathetic rather than rigid/bureaucratic) is appropriate in a BANI scenario.",E24.5f26; E24.5f16,,,yes
E24.7-1,YES,"Steven Fink's (1986) Crisis Management Model has 4 stages: Prodromal (early warning), Acute (eruption/point of no return), Chronic (aftermath/clean-up), and Resolution (return to normal).",E24.7f1; E24.7f15; E24.2f2,,,na
E24.7-2,YES,"Steven Fink's 4 stages are Prodromal (early warning/hint), Acute (eruption), Chronic (lingering aftermath), and Resolution (crisis ends).",E24.7f1; E24.7f15; E24.2f2,,,no
E24.7-3,YES,Prodromal stage is Stage 1 of Fink's model: the early warning/hint stage before the crisis erupts.,E24.7f1; E24.7f15; E24.2f2,,,na
E24.7-4,YES,Acute stage is Stage 2 of Fink's model: the crisis erupts (point of no return) with rapid damage.,E24.7f1; E24.7f15; E24.2f2,,,na
E24.7-5,YES,"Chronic stage is Stage 3 of Fink's model: lingering aftermath, clean-up, investigations, and self-analysis.",E24.7f1; E24.7f15; E24.2f2,,,na
E24.7-6,YES,Resolution stage is Stage 4 of Fink's model: the crisis ends and normal operations are restored.,E24.7f1; E24.7f15; E24.2f2,,,na
E24.7-7,YES,Prodromal is Stage 1 of Steven Fink's 4-stage crisis model (not 5 stages; Mitroff has 5 stages).,E24.7f1; E24.7f2; E24.7f15,,,no
E24.7-8,YES,Meltdown is the corporate decline stage following the 'Moment of Truth' when resources deplete and business slows down.,E24.7f15,,,yes
E24.7-9,PARTLY,"In corporate decline, Meltdown follows the 'Moment of Truth' when resources deplete.",E24.7f15,"Only one brief sentence mentions Meltdown; lacks the full sequence of business-crisis decline stages, operational symptoms, and turnaround vs collapse outcomes.",,na
E24.7-10,YES,"Steven Fink's (1986) 4-stage crisis management model comprises Prodromal, Acute, Chronic, and Resolution.",E24.7f1; E24.7f15; E24.2f2,,,na
E24.7-11,YES,"Prodromal stage — subtle early warning signs (unplanned leave spike, grievance chatter, rating dip) before any formal dispute or strike erupts.",E24.7f15; E24.2f2,,,yes
E25.1-1,YES,"Business ethics applies moral principles and values to business decisions beyond the mandatory legal baseline, operating at individual, organizational, and societal levels, grounded in integrity.",E25.1f1; E25.1f2; E25.1f3; E25.1f7; E25.1f8,,,na
E25.1-2,YES,"Managerial ethics guides managers' moral conduct toward stakeholders, spanning Carroll's three management types (immoral, amoral, moral) and going beyond legal minimums.",E25.1f3; E25.1f8; E25.8f22,,,na
E25.1-3,PARTLY,"Banking ethics centres on fiduciary trust, integrity, confidentiality, fairness, and regulatory compliance.",E25.1f8; E25.1f2; E25.1f3,"Missing banking-specific examples (e.g., avoiding mis-selling, insider trading, conflict of interest) and exceptions to banker's duty of confidentiality (Tournier rules).",,na
E25.3-1,YES,Hedonism is the ethical philosophy holding pleasure or happiness as the highest good and primary goal of action.,E25.3f13; E25.3f7,,,yes
E25.3-2,YES,"John Stuart Mill's ethical theory is Utilitarianism (teleological/consequentialist): an act is right if it promotes the greatest happiness for the greatest number, bounded by the Harm Principle.",E25.3f2; E25.3f8; E25.3f13,,,yes
E25.3-3,YES,"Immanuel Kant's ethical theory is Deontology: duty-based ethics governed by the Categorical Imperative, treating people with dignity regardless of consequences.",E25.3f2; E25.3f13,,,na
E25.3-4,YES,"Mill's theory is Utilitarianism (greatest happiness for the greatest number) paired with the Harm Principle (On Liberty, 1859).",E25.3f2; E25.3f8; E25.3f13,,,na
E25.3-5,YES,"Aristotle's Virtue Ethics is character-based, aiming at eudaimonia ('do well and live well') through phronesis (practical wisdom) and four cardinal virtues (courage, self-control, justice, wisdom).",E25.3f4; E25.3f5; E25.3f11; E25.3f13,,,na
E25.3-6,YES,"Kant's Deontological Ethics is duty-based (Categorical Imperative), judging morality by adherence to moral duty and respect for human dignity regardless of outcomes.",E25.3f1; E25.3f2; E25.3f13,,,na
E25.3-7,YES,Deontological ethics (Kant) focuses on moral duty and means rather than consequences.,E25.3f1; E25.3f2; E25.3f13,,,na
E25.3-8,YES,John Stuart Mill's Utilitarianism judges actions by consequences (greatest happiness for the greatest number) and limits majority power via the Harm Principle.,E25.3f2; E25.3f8; E25.3f13,,,na
E25.3-9,YES,Immanuel Kant's Deontological Theory of Ethics focuses on moral duty regardless of consequences.,E25.3f2; E25.3f13,,,yes
E25.3-10,YES,Aristotle's Virtue Theory of Ethics focuses on character and eudaimonia ('do well and live well') through phronesis and the four cardinal virtues.,E25.3f4; E25.3f5; E25.3f11; E25.3f13,,,yes
E25.3-11,YES,Immanuel Kant's (1724-1804) ethical theory is Deontology: duty-based Categorical Imperative treating human beings with dignity.,E25.3f2; E25.3f13,,,na
E25.3-12,YES,"Teleological/consequentialist ethics (e.g., Mill's Utilitarianism) judges actions by results (greatest good), whereas Deontological ethics (Kant) judges by duty/means regardless of consequences.",E25.3f1; E25.3f2; E25.3f13,,,na
E25.3-13,YES,Immanuel Kant's Deontology bases morality on duty (Categorical Imperative) and human dignity rather than consequences.,E25.3f2; E25.3f13,,,na
E25.3-14,YES,"Aristotle's Virtue Theory centers on moral character, eudaimonia, phronesis, and the four cardinal virtues (courage, self-control, justice, wisdom).",E25.3f4; E25.3f5; E25.3f11; E25.3f13,,,na
E25.3-15,YES,Hedonism treats pleasure/happiness as the highest good and primary aim of human action.,E25.3f13; E25.3f7,,,yes
E25.3-16,YES,Hedonism holds that pleasure or happiness is the highest good and primary goal of life (not merely remembering past experiences).,E25.3f13; E25.3f7,,,no
E25.3-17,YES,Hedonism is the philosophy that pleasure/happiness is the highest good and aim of action.,E25.3f13,,,yes
E25.3-18,YES,Kant's duty-based (deontological) ethics requires performing moral duty honestly and treating people with dignity regardless of consequences.,E25.3f2; E25.3f13,,,yes
E25.3-19,YES,The Common Good approach focuses on shared community welfare for everyone; it is a distinct ethical approach and NOT Kantian deontology.,E25.3f13,,,no
E25.3-20,NO,Not covered in the facts.,,Facts do not mention the maxim 'To err is human' or link it to any ethical or leadership theory.,,unclear
E25.3-21,YES,Deontology (Kant) is duty-based business ethics judging actions by adherence to moral duty and dignity rather than outcomes.,E25.3f1; E25.3f2; E25.3f13,,,na
E25.3-22,YES,"Mill's Utilitarianism, Kant's Deontology, and Aristotle's Virtue Ethics are all Normative Ethical theories prescribing how people ought to behave.",E25.3f3; E25.3f10; E25.3f13,,,yes
E25.3-23,YES,Mill = Utilitarianism (greatest happiness); Kant = Deontology (duty regardless of consequences); Aristotle = Virtue Ethics (character/eudaimonia).,E25.3f1; E25.3f2; E25.3f13,,,yes
E25.3-24,YES,"Immanuel Kant's Deontological Theory is duty-based ethics emphasizing the Categorical Imperative, human rights, and treating people with dignity regardless of consequences.",E25.3f2; E25.3f13,,,yes
E25.3-25,YES,Mill = Utilitarianism (greatest happiness for greatest number); Kant = Deontology (duty-based); Aristotle = Virtue Ethics (character and eudaimonia).,E25.3f1; E25.3f2; E25.3f13,,,yes
E25.5-1,YES,"The Four Ps of Corporate Governance are People, Purpose, Process, and Performance.",E25.5f12,,,na
E25.5-2,YES,"The Four Ps of Corporate Governance are People, Purpose, Process, and Performance (alongside four core pillars: Accountability, Transparency, Fairness, Responsibility).",E25.5f12,,,na
E25.5-3,YES,"Facts cover corporate governance definition, 4 Ps and 4 pillars, board fiduciary duties, single vs two-tier boards, independent directors, Audit Committee (composition, 8 statutory duties), vigil mechanism, and RBI bank governance norms.",E25.5f2; E25.5f4; E25.5f7; E25.5f8; E25.5f11; E25.5f12; E25.6f13,,,na
E25.6-1,YES,"Non-Executive Directors (NEDs) in banks have a min age of 35; in PVBs/SFBs/PBs/WOS, max age is 75, max continuous tenure is 8 years (3-year cooling-off), and fixed pay ceiling is Rs 30 lakh p.a.",E25.6f9; E25.6f13,,,na
E25.6-2,YES,The fixed remuneration ceiling for Non-Executive Directors (NEDs) of banks is Rs 30 lakh per annum (revised up from Rs 20 lakh under RBI Circular dated 9 Feb 2024).,E25.6f13,,,yes
E25.6-4,YES,RBI NED norms for PVBs/SFBs/PBs/WOS: Audit Committee & NRC must comprise only NEDs (RMCB majority NEDs); max continuous tenure 8 years (3-year cooling-off); max age 75 years (min age 35).,E25.6f4; E25.6f5; E25.6f9; E25.6f13,,,na
E25.8-3,YES,"The three elements of CSR (Triple Bottom Line, Elkington 1994) are People (Social), Planet (Environmental), and Profit (Economic).",E25.8f25; E25.8f34,,,na
E25.8-5,YES,"An ad-hoc donation to an orphanage is Philanthropy (not CSR), whereas CSR is a structured, governed commitment aligned with business ethics and Companies Act Sec 135 / Schedule VII.",E25.8f34,,,yes
E25.9-1,YES,"Carroll's (1991) CSR Pyramid stacks 4 tiers from base to top: Economic (be profitable), Legal (obey law), Ethical (be fair beyond law), and Philanthropic (be a good corporate citizen).",E25.9f1; E25.9f6; E25.8f20; E25.8f21,,,na
E25.9-2,YES,Philanthropic responsibility is the top tier of Carroll's CSR Pyramid: voluntarily being a good corporate citizen and contributing to community quality of life (desired by society).,E25.9f6; E25.8f20; E25.8f21,,,na
E25.9-3,YES,Economic responsibility is the base/foundation tier of Carroll's CSR Pyramid: being profitable (demanded by society).,E25.9f6; E25.8f20; E25.8f21,,,na
E25.9-4,YES,Legal responsibility is the second tier of Carroll's CSR Pyramid: obeying the law / codified ethics (demanded by society).,E25.9f6; E25.8f20; E25.8f21,,,na
E25.9-5,YES,Ethical responsibility is the third tier of Carroll's CSR Pyramid: doing what is right and fair beyond legal minimums (expected by society).,E25.9f6; E25.8f20; E25.8f21,,,na
E25.9-6,YES,Philanthropic responsibility is the level in Carroll's CSR Pyramid focused on contributing to the community and improving quality of life.,E25.9f6; E25.8f20,,,yes
E25.9-7,YES,A dedicated foundation funding free rural schools and mobile clinics with no expectation of direct business return demonstrates the Philanthropic tier of Carroll's CSR Pyramid.,E25.9f6; E25.8f20,,,yes
E25.9-8,YES,The top tier — Philanthropic responsibility — represents being a 'good corporate citizen' in Carroll's CSR Pyramid.,E25.9f6; E25.8f20,,,yes
E25.9-10,PARTLY,"Carroll's CSR Pyramid (E25.9f6), Triple Bottom Line (E25.8f25), VUCA (E24.4f4), and BANI (E24.5f26) are all covered.",E25.9f6; E25.8f25; E24.4f4; E24.5f26,"Sustainable / Green HRM (green recruitment, green training, green performance management, green rewards, paperless HR practices) is not covered in the facts.",,na
```


## 3. New Fact Rows for PARTLY and NO Verdicts


```csv
syllabus_id,point,kind,source,quote,other_version,trap
E23.2,"HR Metrics are quantitative measures of HR efficiency and effectiveness, including Cost per Hire (total recruiting costs / total hires), Time to Hire (days from job requisition/application to offer acceptance), Attrition/Turnover Rate ((separations / average headcount) x 100), Absenteeism Rate, Revenue per Employee, and Compa-ratio (actual salary / salary-range midpoint).",formula,Standard HRM textbook definition (IIBF CAIIB HRM syllabus),not opened,Some texts distinguish Time to Fill (requisition approval to acceptance) from Time to Hire (candidate application to acceptance).,Confusing HR Metrics (raw quantitative measurements) with HR Analytics (statistical/predictive analysis of metrics to drive decisions).
E23.5,"Types of AI by functionality (Arend Hintze's 4-stage classification): (1) Reactive Machines (no memory, respond only to current inputs, e.g., IBM Deep Blue), (2) Limited Memory (learn from recent historical data, e.g., self-driving cars, chatbots), (3) Theory of Mind (theoretical AI understanding human emotions/beliefs), and (4) Self-Aware AI (hypothetical AI with consciousness).",concept,Standard AI classification in IIBF CAIIB HRM syllabus,not opened,"Capability-based classification (Narrow/Weak AI, AGI, ASI) is a parallel taxonomy; both are tested under 'types of AI'.","Mixing up capability-based types (Narrow, AGI, ASI) with functionality-based types (Reactive, Limited Memory, Theory of Mind, Self-Aware)."
E24.4,"VUCA (Volatility, Uncertainty, Complexity, Ambiguity) was coined at the US Army War College in the late 1980s (drawing on Warren Bennis and Burt Nanus, 1985) specifically to describe the multilateral, unpredictable geopolitical world that emerged after the end of the Cold War.",fact,US Army War College / IIBF CAIIB HRM syllabus,not opened,Some summaries cite 1987 as the first US Army War College usage and the 1990s for wider military adoption.,"Confusing VUCA (post-Cold War, late 1980s) with BANI (coined by Jamais Cascio in 2018 / popularized during COVID-19 in 2020)."
E24.7,"In corporate crisis/business-decline models, the 'Meltdown' stage follows the 'Moment of Truth': when corrective action fails and cash/operational resources deplete, business slows sharply, stakeholder trust collapses, and the firm faces forced restructuring, turnaround, or failure.",concept,IIBF CAIIB HRM crisis lifecycle notes,not opened,"Distinct from Steven Fink's 4-stage crisis model (Prodromal, Acute, Chronic, Resolution).",Treating 'Meltdown' as one of Steven Fink's 4 stages instead of a business-decline stage following Moment of Truth.
E25.1,"Banking ethics operationalizes fiduciary trust through fair lending, avoiding mis-selling/insider trading/conflicts of interest, and the banker's duty of confidentiality—subject to four classic Tournier exceptions: (1) compulsion by law, (2) duty to the public, (3) bank's own interest, and (4) express or implied customer consent.",rule,Banking ethics / Tournier v. National Provincial Bank principle in IIBF syllabus,not opened,Indian banks also follow RBI Fair Practices Code and IBA/BCSBI customer-service standards.,Assuming banker's duty of secrecy is absolute with no statutory or public-duty exceptions.
E25.3,"The proverb 'To err is human' (Alexander Pope) is occasionally tested in memory-based HRM quizzes in connection with Virtue Ethics (humility, forgiveness, learning from mistakes to build character) or leadership error-handling; verify exact IIBF textbook wording if encountered, as standard ethics textbooks do not assign it exclusively to one formal theory.",note,Memory-based CAIIB HRM recall (requires textbook verification),not opened,Memory-based video notes alternatively associate it with Virtue Ethics or Transactional leadership depending on question framing.,Relying on an unverified recall attribution without checking the exact stem and options.
E25.9,"Sustainable / Green HRM integrates environmental sustainability into HR practices across the employee lifecycle—including green recruitment (paperless hiring, eco-conscious employer branding), green training and development, green performance appraisal (tracking eco-targets), green rewards, and workplace resource conservation (energy/paper reduction).",concept,Standard HRM / IIBF CAIIB HRM syllabus,not opened,"Closely aligned with Triple Bottom Line (People, Planet, Profit) and ESG reporting (BRSR for top Indian listed entities).",Confusing Green HRM (embedding eco-practices into core HR functions) with Greenwashing (superficial PR claims without operational change).
```