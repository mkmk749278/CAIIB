Gemini 1 · Model: not known
(Part 2 of HRM_PROOF_E2 — continuing from row E22.4-1)


## 1. Remaining Audit CSV Rows (`E22.4-1` to `E23.1-7`, 18 rows)


```csv
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
E22.4-1,PARTLY,Green HRM = HRM aspects of environmental mgmt via AMO theory (E22.4f1).,E22.4f1,"Concrete practices (paperless hiring, video interviews, green training/PM/pay) & carbon goal.",,ok
E22.4-2,PARTLY,Green HRM = HRM aspects of environmental mgmt via AMO theory (E22.4f1).,E22.4f1,"Examples: paperless recruitment, online/video interviews.",,ok
E22.4-3,PARTLY,Green HRM = HRM aspects of environmental mgmt via AMO theory (E22.4f1).,E22.4f1,"Examples across green recruitment, training, PM, compensation.",,ok
E22.4-4,NO,Not in facts_1.csv.,,ISO 14001 = EMS (ISO 14001:2026 published 15 Apr 2026 replaces 2015 ed.).,,ok
E22.4-5,PARTLY,Green HRM = HRM aspects of environmental mgmt via AMO theory (E22.4f1).,E22.4f1,Operational Green HRM practices & carbon footprint reduction.,,
E22.4-6,NO,Not in facts_1.csv.,,ISO 14001 = EMS (ISO 14001:2026 published 15 Apr 2026 replaces 2015 ed.).,,ok
E22.4-7,GARBLED,Missing ISO number; cannot answer from facts or prompt alone.,,ISO standard number & stem (likely ISO 14001 EMS).,,
E22.4-8,NO,Not in facts_1.csv.,,ISO 14001 = EMS (ISO 14001:2026 published 15 Apr 2026 replaces 2015 ed.).,,ok
E22.4-9,PARTLY,Green HRM = HRM aspects of environmental mgmt via AMO theory (E22.4f1).,E22.4f1,HR lifecycle green practices & ISO 14001 (EMS).,,
E22.4-10,PARTLY,Green HRM = HRM aspects of environmental mgmt via AMO theory (E22.4f1).,E22.4f1,"Examples: paperless banking, tree planting, video interviews.",,ok
E22.5-1,NO,"Not in facts_1.csv (E22.5f1-f7 cover Green Deposits, not Green Loans).",,Green Loans focus solely on environmental objectives (LMA GLP).,,ok
E23.1-1,PARTLY,"Covers business-problem data analysis (E23.1f1), descriptive (f2), predictive (f3), prescriptive (f4), corr!=caus (f5), 9-step process (f6).",E23.1f1 E23.1f2 E23.1f3 E23.1f4 E23.1f5 E23.1f6,Diagnostic analytics ('why did it happen?').,,ok (descriptive is 1 of 4 types)
E23.1-2,GARBLED,Ambiguous acronym 'EBM/EVM' with no stem/context; absent from facts.,,Clarify acronym (EBM if HR Analytics; EVM is project mgmt).,,
E23.1-3,YES,Prescriptive analytics recommends action to cut risk / what should happen (E23.1f4).,E23.1f4,,,ok
E23.1-4,PARTLY,"Covers descriptive (f2), predictive (f3), prescriptive (f4).",E23.1f2 E23.1f3 E23.1f4,Diagnostic analytics ('why did it happen?').,,
E23.1-5,PARTLY,"Covers descriptive (f2), predictive (f3), prescriptive (f4).",E23.1f2 E23.1f3 E23.1f4,Diagnostic analytics ('why did it happen?').,,ok
E23.1-6,PARTLY,Covers E23.1f1-f6.,E23.1f1 E23.1f2 E23.1f3 E23.1f4 E23.1f5 E23.1f6,Diagnostic analytics & HR Metrics vs Analytics (E23.2).,,
E23.1-7,PARTLY,Covers E23.1f1-f6.,E23.1f1 E23.1f2 E23.1f3 E23.1f4 E23.1f5 E23.1f6,Diagnostic analytics ('why did it happen?').,,
```


## 2. Complete Section 3 — Missing Points / Proposed New Facts CSV (`27` rows)


```csv
syllabus_id,point,kind,source,quote,other_version,trap
E20.2,"Emotional engagement: affective dimension (enthusiasm, pride, connection to work/org).",definition,not opened,not opened,Kahn (1990) names emotional alongside cognitive/physical.,Equating with momentary job satisfaction.
E20.4,Cohort effect: shared shift among people born in same period/formative experiences.,definition,https://www.pewresearch.org/short-reads/2019/01/17/where-millennials-end-and-generation-z-begins/,Generational cohorts give researchers a tool to analyze changes in views over time.,Differs from age and period effects.,Confusing cohort with period/age effect.
E20.4,Period effect: contemporaneous event affecting all age cohorts at measurement time.,definition,not opened,not opened,Contrasts with cohort and age effects.,Calling period effect a cohort effect.
E20.4,Baby Boomers: born 1946-1964 (post-WWII surge).,date,https://www.pewresearch.org/short-reads/2019/01/17/where-millennials-end-and-generation-z-begins/,based on the famous surge in post-WWII births in 1946 and a significant decline in birthrates after 1964.,Some Indian texts cite 1947-1964.,Ending Boomers in 1965.
E20.4,Gen X: born 1965-1980 (computer revolution).,date,https://www.pewresearch.org/short-reads/2019/01/17/where-millennials-end-and-generation-z-begins/,Generation X (born between 1965 and 1980).,Some Indian texts cite 1965-1981.,Swapping Gen X with Gen Y.
E20.4,Gen Y / Millennials / Echo Boomers: born 1981-1996 (children of Boomers).,date,https://www.pewresearch.org/short-reads/2019/01/17/where-millennials-end-and-generation-z-begins/,Anyone born between 1981 and 1996 (ages 23 to 38 in 2019) is considered a Millennial,Some Indian texts cite 1982-2001/2002.,Saying Gen Y is pre-computer.
E20.4,Gen Z: born 1997 onward (always-on mobile/social media).,date,https://www.pewresearch.org/short-reads/2019/01/17/where-millennials-end-and-generation-z-begins/,anyone born from 1997 onward is part of a new generation.,Formerly called post-Millennials/iGeneration.,Starting Gen Z in 1990/1995.
E20.4,"Gen C: psychographic group defined by digital/connected mindset, not age.",definition,https://briansolis.com/2018/01/defying-demographics-generation-c-todays-hyperconnected-consumer-generation/,"Gen C is “psychographic” — defined not by age, geography, or income, but by behavior. That is, digital behavior.",Coined by Brian Solis.,Defining Gen C by birth years.
E20.4,Cuspers: boundary cohort (e.g. 1977-1980) sharing Gen X and Millennial traits.,definition,not opened,not opened,Sometimes called Xennials (1977-1983).,Treating as exclusively Gen X or Y.
E20.4,"Gen Y traits/training: tech-savvy, digital/interactive learning, feedback, flex work.",concept,https://www.pewresearch.org/short-reads/2019/01/17/where-millennials-end-and-generation-z-begins/,Millennials came of age during the internet explosion.,Print/classroom-only claim is wrong.,Confusing Gen Y with pre-computer cohort.
E20.5,"Engagement initiatives: hybrid work, feedback, recognition, wellness, upskilling, mentoring.",concept,not opened,not opened,,Treating pay as sole initiative.
E20.6,WFH: remote work outside office via digital tech (post-COVID new normal).,definition,not opened,not opened,Distinct from hybrid (E20.8f1).,Equating 100% WFH with hybrid.
E20.9,HUL launched U-Work (staff) and OPEN2U (external gig) post-COVID (2021) under flexicurity.,case,not opened,not opened,Mechanics already in E20.9f1-f3.,Swapping U-Work and OPEN2U.
E20.10,Flexicurity: EU strategy balancing employer flexibility & worker security (4 components).,definition,https://employment-social-affairs.ec.europa.eu/policies-and-activities/eu-employment-policies/flexicurity_en,"Flexicurity is an integrated strategy for enhancing, at the same time, flexibility and security in the labour market.","4 parts: contracts, lifelong learning, ALMP, social security.",Treating as pure flexibility or tenure.
E20.10,Code on Social Security 2020 (21 Nov 2025): defines gig/platform worker; e-Shram portable ID.,law,https://www.pib.gov.in/PressReleasePage.aspx?PRID=2200767&reg=3&lang=1,'Gig worker'- a person who performs work or participates in a work arrangement and earns from such activities outside of traditional employer-employee relationship;,Old Acts excluded gig/platform workers. Central Rules 8 May 2026.,Classifying gig workers as traditional employees.
E20.10,Moonlighting (dual employment): OSH Code 2020 s.30 restricts in factories/mines (21 Nov 2025).,law,not opened,not opened,Old law: Factories Act 1948 s.60 & Standing Orders 1946. White-collar = contract clauses.,Saying universally banned or unrestricted.
E21.1,"Org culture: shared beliefs, values, rules, norms & policies shaping behaviour.",definition,not opened,not opened,Complements Schein (1984) E21.1f1-f5.,Confusing espoused values with assumptions.
E21.1,Enculturation = learning own culture; acculturation = change via contact with another culture.,definition,not opened,not opened,Do not reverse (video trap in E21.1-8).,Reversing enculturation & acculturation.
E21.1,"Cameron & Quinn CVF 4 cultures: Clan, Adhocracy, Market, Hierarchy.",model,https://people-shift.com/articles/cameron-quinns-competing-values-culture-model/,"The four cultures they define are: hierarchy, clan, ad-hocracy and market.",Axes: stability-flexibility & inward-outward.,Swapping Clan (people) with Market (profit).
E22.1,CS = long-term stakeholder value across ESG/economic strategy; CSR = voluntary welfare.,definition,not opened,not opened,Also links to E25.8 (CSR).,Treating CS and CSR as identical.
E22.1,"Social pillar: employee well-being, fair stakeholder treatment, safe supply chain, community.",concept,not opened,not opened,Maps to 'People' in TBL.,Reducing to legal compliance/profit.
E22.2,"Sustainable HRM: extends Strategic HRM to TBL (economic, social, environmental, CSR).",definition,not opened,not opened,Broader than Green HRM.,Equating solely with Green HRM.
E22.2,"Outside-In / Common Good HRM (Aust et al. 2020): tackles climate, corruption, migration, poverty.",model,not opened,not opened,Contrasts with inside-out Strategic HRM.,Saying it focuses only on internal efficiency.
E22.4,"Green HRM practices: paperless/video hiring, green training, PM, compensation, carbon cut.",concept,not opened,not opened,Extends Renwick et al. (2012) AMO (E22.4f1).,Limiting Green HRM to tree planting.
E22.4,ISO 14001 = EMS standard; ISO 14001:2026 published 15 Apr 2026 replaces 2015 ed.,standard,https://www.dnv.in/assurance/Management-Systems/new-iso/transition/revision-of-iso-14001/,The International Organization for Standardization (ISO) published ISO 14001:2026 on 15 April.,3-year transition until May 2029.,Confusing ISO 14001 (EMS) with ISO 9001 (QMS).
E22.5,Green Loans focus solely on environmental objectives (vs broader ESG loans).,definition,https://redcliffetraining.com/blog/lma-green-loan-principles,"While green loans focus solely on environmental objectives, ESG loans address social and governance factors as well.",2025 LMA GLP made annual reporting mandatory.,Answering 'Both' instead of 'Environmental'.
E23.1,Diagnostic analytics: level 2 of 4-stage lifecycle; explains why an outcome happened.,definition,https://www.latentview.com/glossary/diagnostics-analytics/,"Diagnostic analytics sits at level two of the four-stage analytics lifecycle, bridging descriptive analytics and predictive analytics as the step that answers “why did it happen.”","4 stages: Descriptive, Diagnostic, Predictive, Prescriptive.",Confusing Diagnostic with Descriptive/Prescriptive.
```


UNVERIFIED / GAPS: `hul.co.in`, `snuhome.org`, and `legal500.com` could not be opened via `google:browse` (marked `not opened` rather than quoting from memory); `E22.4-7` and `E23.1-2` are garbled/ambiguous source items.