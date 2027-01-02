# HRM_GAPS_A2 — Coverage Audit & Gap-Fill (Module A)


## Summary


- **Total questions audited:** 182 (`A1.1-1` to `A5.4-10`)
- **Verdict counts:**
  - `YES`: **169** (92.9%)
  - `PARTLY`: **13** (7.1%) — `A1.1-2`, `A1.1-3`, `A2.1-4`, `A2.1-9`, `A2.1-20`, `A2.4-21`, `A2.7-2`, `A2.8-6`, `A2.8-17`, `A2.9-1`, `A2.10-1`, `A2.10-7`, `A4.5-1`
  - `NO`: **0** (0.0%)
  - `GARBLED`: **0** (0.0%)
- **Printed answers flagged:**
  - `A1.3-3` (`printed_answer_ok = no`): Printed answer wrongly defines moonlighting as searching for another job while employed instead of working a second job simultaneously (`A1.3f21` confirms OSHWC Code 2020 s.30 12-hour/double-employment rule replacing repealed Factories Act 1948 s.60).
  - `A2.3-21` (`printed_answer_ok = partly`): Printed answer loosely cites general demographics (religion, nationality); strictly, cohort effect refers to shared time-bound/generational experiences (`A2.3f27`).
  - `A2.7-2` (`printed_answer_ok = partly`): Printed answer says "5 surveys"; `A2.7f18` mentions 5 surveys while `A2.7f20` explicitly warns no standard Camp/APQC benchmarking model defines "5 surveys".
- **Sub-topic re-mappings (`right_id`):**
  - `A2.4-4` -> `A2.5` (Telling leadership style belongs to Hersey-Blanchard in `A2.5`)
  - `A2.5-17` -> `A2.4` (Laissez-faire/Delegative style belongs to classical styles in `A2.4`)
  - `A4.2-2` -> `A2.8` (Moment of Truth belongs to Service Quality/TQM in `A2.8`)
  - `A4.4-4` -> `A1.2` (HRM challenges in global management belongs to `A1.2`)
- **Weakest sub-topics (most `PARTLY` gaps):**
  - `A2.1` (3 `PARTLY`: matrix pros/cons, committee structure, TA 3 transaction types)
  - `A1.1` (2 `PARTLY`: Bhagavad Gita / Nishkama Karma), `A2.8` (2 `PARTLY`: ISO 27001/45001, BPR HR implications), `A2.10` (2 `PARTLY`: DFSS/DMADV)
  - `A2.4` (1 `PARTLY`: Ohio State definitions), `A2.7` (1 `PARTLY`: benchmarking typology / "5 surveys" contradiction), `A2.9` (1 `PARTLY`: QC formal structure), `A4.5` (1 `PARTLY`: Payments Banks ₹2 lakh balance cap).


## Question-by-Question Audit Table (182 rows)


```csv
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
A1.1-1,YES,Charaka Samhita is an ancient Indian treatise on Ayurveda/medicine (not a management text like Kautilya's Arthashastra).,A1.1f18,,,
A1.1-2,PARTLY,"Arthashastra (Kautilya) covers statecraft, governance, economics, and official screening; Bhagavad Gita teaches Nishkama Karma.",A1.1f18,Bhagavad Gita / Nishkama Karma management principles not in facts,,
A1.1-3,PARTLY,Traditional Indian texts linked to management include Kautilya's Arthashastra and Bhagavad Gita (Nishkama Karma).,A1.1f18,Bhagavad Gita / Nishkama Karma principles missing from facts,,
A1.1-4,YES,"Human wealth is the stock of knowledge, skills, competencies, and productive potential embodied in people beyond physical/financial assets.",A1.1f19 A1.1f17,,,
A1.1-5,YES,"Kautilya's Arthashastra is the classic ancient Indian treatise on statecraft, governance, economics, and screening of officials.",A1.1f18,,,
A1.1-8,YES,"HRM is broader/operational (hiring, compensation, compliance, retention), whereas HRD is a developmental subset (training, career and org development).",A1.1f20 A1.1f8,,,yes
A1.1-9,YES,"Elton Mayo founded the Human Relations movement via the Hawthorne studies, highlighting informal social groups and worker sentiment.",A1.1f21 A2.1f28,,,yes
A1.1-10,YES,"HRM covers broader operational functions (hiring, pay, compliance, retention); HRD focuses on employee training, career, and organisational development.",A1.1f20,,,
A1.1-11,YES,"Arthashastra by Kautilya is the primary ancient Indian treatise associated with management, statecraft, and governance.",A1.1f18,,,yes
A1.1-12,YES,"Dave Ulrich's 1997 HR Champions model classifies HR into four roles: Strategic Partner, Administrative Expert, Employee Champion, and Change Agent.",A1.1f16 A1.1f22,,,
A1.1-13,YES,"HRM focuses on recruitment, selection, compensation, and compliance; HRD focuses on employee training, career, and organisational development.",A1.1f20,,,yes
A1.2-1,YES,"Global HRM is challenging due to diverse labour laws, cultural differences, cross-border talent wars, expatriate management, and compliance regimes.",A1.2f20 A4.4f27,,,
A1.2-3,YES,Modern HR Landscape refers to major contemporary shifts and sustainable HR practices such as Green HRM and paperless HR workflows.,E22.4f2 E22.4f3 E22.4f4 A1.2f19,,,yes
A1.2-4,YES,MNCs shift HR from a cost centre (overhead) to a strategic value/revenue centre leveraging Human Capital to drive business growth.,A1.2f21 A1.1f1,,,yes
A1.3-2,YES,"Banking ethics rests on customer confidentiality, avoiding conflicts of interest, fair lending (no mis-selling), fiduciary duty, code of conduct, and whistleblowing (Protected Disclosure Scheme).",A1.3f19 A1.3f20 E25.2f1 E25.2f6 E25.2f7,,,
A1.3-3,YES,Moonlighting is working a second job simultaneously (not job-searching); OSHWC Code 2020 s.30 (in force 21 Nov 2025) bars double employment in factories/mines unless permitted.,A1.3f21,,,no
A1.3-4,YES,Moonlighting means working a second job simultaneously alongside primary employment; OSHWC Code 2020 s.30 restricts double employment.,A1.3f21,,,
A1.3-5,YES,Moonlighting is dual simultaneous employment; regulated under employment contracts and OSHWC Code 2020 s.30 (replacing Factories Act 1948 s.60).,A1.3f21,,,
A2.1-1,YES,Moment of Truth is the critical point of interaction where a customer meets the service provider and forms a perception of quality and trust.,A2.1f19 A2.8f24 A2.8f32,,,
A2.1-2,YES,"OB case studies test perception, attribution, attitudes, cognitive dissonance, personality (MBTI, locus of control), EI, and workplace biases.",A2.1f1 A2.1f2 A2.1f3 A2.1f4 A2.1f6 A2.1f8 A2.1f11 A2.1f14 A2.1f16,,,
A2.1-3,YES,"Max Weber's bureaucratic (mechanistic) model features clear hierarchy, formal rules, division of labour, and impersonality.",A2.1f20,,,
A2.1-4,PARTLY,Matrix organisation uses dual reporting (functional manager + project/product manager).,A2.1f21,"Advantages (teamwork, resource efficiency, flexibility) and disadvantages (power struggles, role confusion, lack of cohesiveness) of matrix structure missing",,
A2.1-5,YES,"Eric Berne's Transactional Analysis defines three ego states: Parent (learned authority rules), Adult (rational), and Child (emotions/coping).",A2.1f24,,,
A2.1-6,YES,"Organisational behaviour case studies apply perception, stereotyping, attribution (Heider/Kelley), attitudes, job satisfaction, and psychological effects (Pygmalion, Hawthorne).",A2.1f1 A2.1f2 A2.1f12 A2.1f14 A2.1f18 A2.1f27 A2.1f28,,,
A2.1-7,YES,"OB case studies draw on personality traits, locus of control, attribution cues, cognitive dissonance, job involvement, and organisational climate.",A2.1f7 A2.1f8 A2.1f13 A2.1f16 A2.1f17 A2.1f23,,,
A2.1-8,YES,"Mechanistic/bureaucratic organisational structure (Max Weber) is characterised by clear hierarchy, formal rules, specialisation/division of labour, and impersonality.",A2.1f20 A2.1f21,,,
A2.1-9,PARTLY,"Eric Berne's Transactional Analysis (1950s) analyses interpersonal interactions via 3 ego states (Parent, Adult, Child) and Harris's 4 life positions.",A2.1f24 A2.1f25,"Three transaction types (complementary, crossed, ulterior) missing from facts",,
A2.1-11,YES,Illusion of control (Ellen Langer) is the cognitive bias of overestimating one's ability to control random or uncontrollable events.,A2.1f26,,,yes
A2.1-12,YES,"Multi-question OB case studies test perception/biases, Kelley's attribution cues, attitude components, cognitive dissonance, TA ego states/life positions, and Pygmalion/Hawthorne effects.",A2.1f1 A2.1f12 A2.1f13 A2.1f14 A2.1f16 A2.1f24 A2.1f25 A2.1f27 A2.1f28,,,
A2.1-13,YES,"Thomas Harris's 4 life positions (1967): I'm OK-You're OK (healthiest), I'm OK-You're not OK, I'm not OK-You're OK, and I'm not OK-You're not OK (worst).",A2.1f25,,,
A2.1-14,YES,Organisational climate is the shared perceptions and feelings employees hold about their work environment.,A2.1f23,,,yes
A2.1-15,YES,Max Weber proposed the bureaucratic (mechanistic) model of organisation.,A2.1f20,,,yes
A2.1-16,YES,"Pygmalion effect (Rosenthal & Jacobson, 1968) is a self-fulfilling prophecy where higher manager expectations lead to higher employee performance.",A2.1f27,,,yes
A2.1-17,YES,"Hawthorne effect (Western Electric studies, Elton Mayo) is the phenomenon where employees alter/improve performance when they know they are being observed.",A2.1f28,,,yes
A2.1-18,YES,Pygmalion effect: high manager expectations and challenging assignments created a self-fulfilling prophecy improving D's performance over M.,A2.1f27,,,yes
A2.1-19,YES,"An Organisation Chart is a graphical/visual representation of formal hierarchy, roles, and reporting relationships in an organisation.",A2.1f22 A3.5f7 A3.5f8,,,yes
A2.1-20,PARTLY,"Organisational structures include formal, informal, matrix (dual reporting), committee, mechanistic, and bureaucratic (Max Weber).",A2.1f20 A2.1f21,Definition and advisory/decision-making nature of committee structure missing from facts,,
A2.1-21,YES,The Pygmalion effect demonstrates the connection between positive expectations and positive performance outcomes.,A2.1f27,,,yes
A2.1-22,YES,"OB case studies assess perception, attribution errors, attitudes, job satisfaction dimensions, organisational climate, and behavioural biases.",A2.1f1 A2.1f3 A2.1f14 A2.1f18 A2.1f23 A2.1f26 A2.1f29,,,
A2.1-23,YES,"Mere exposure effect (familiarity principle, Zajonc 1968) is the tendency to prefer things simply because we are repeatedly exposed to and familiar with them.",A2.1f29,,,yes
A2.3-1,YES,"Storming is the second stage of Tuckman's group development model, characterised by conflict, opinion clashes, and power struggles.",A2.3f7 A2.3f22,,,
A2.3-2,YES,"Common group characteristics include interaction, interdependence, shared goals, roles, and norms.",A2.3f23 A2.3f1 A2.3f4,,,
A2.3-4,YES,"Group dynamics examines how formal (command, task) and informal (interest, friendship) groups form, set norms, build cohesiveness, and influence behaviour.",A2.3f23 A2.3f4 A2.3f15 A2.3f20,,,yes
A2.3-5,YES,Ringelmann effect (1913 rope-pulling study): individual effort/output decreases as group size increases due to motivation loss (social loafing) and coordination loss.,A2.3f25 A2.3f3,,,
A2.3-6,YES,Social Identity Theory (Tajfel & Turner) holds that people derive part of their self-concept from group membership (in-group vs out-group).,A2.3f26,,,
A2.3-7,YES,"Ringelmann effect (1913): individual productivity drops as group size grows, driven by social loafing and coordination loss.",A2.3f25 A2.3f3,,,
A2.3-8,YES,"Forming is the first stage of Tuckman's model, marked by polite uncertainty and reliance on the leader.",A2.3f7 A2.3f22,,,yes
A2.3-11,YES,Social loafing / Ringelmann effect is the tendency for individual effort to decline when working collectively in larger groups.,A2.3f3 A2.3f14 A2.3f25,,,yes
A2.3-12,YES,"Tuckman's 5 stages are Forming, Storming (conflict, opinion clashes, power struggles), Norming, Performing, and Adjourning (added 1977).",A2.3f7 A2.3f8 A2.3f22,,,yes
A2.3-13,YES,"Groups are formal (command, task) or informal (interest, friendship), progressing through Tuckman's 5 stages (Forming, Storming, Norming, Performing, Adjourning).",A2.3f7 A2.3f8 A2.3f22 A2.3f23,,,
A2.3-15,YES,"Ringelmann effect: as group size increases, individual output decreases due to social loafing (motivation loss) and coordination loss.",A2.3f25 A2.3f3,,,yes
A2.3-20,YES,Group cohesiveness is the degree to which members are attracted to one another and motivated to remain in the group; high productivity still depends on norm alignment.,A2.3f24 A2.3f6 A2.3f20,,,
A2.3-21,YES,Cohort effect refers to shared traits/experiences of people belonging to the same time-bound or generational cohort (not broad demographics like religion or nationality).,A2.3f27,,,partly
A2.4-1,YES,"Leadership styles span classical Lewin styles (Autocratic, Democratic/Participative, Laissez-faire), Blake & Mouton's 5 grid styles, and House's 4 Path-Goal behaviours.",A2.4f22 A2.4f8 A2.4f7,,,
A2.4-2,YES,"Country Club Management (1,9 on Blake & Mouton's Managerial Grid) reflects high concern for people and low concern for production.",A2.4f21 A2.4f8,,,
A2.4-3,YES,Blake & Mouton's Managerial Grid (1964) plots Concern for Production (1-9) against Concern for People (1-9) across 5 leadership styles.,A2.4f8 A2.4f21,,,
A2.4-4,YES,Telling/Directing style (Hersey-Blanchard Situational Leadership) pairs high direction with low support for low-readiness followers.,A2.5f18,,A2.5,
A2.4-5,YES,"Impoverished Management (1,1) on Blake & Mouton's Managerial Grid is characterised by low concern for both people and production.",A2.4f21,,,
A2.4-6,YES,Laissez-faire (Delegative) leadership is a hands-off style where the leader delegates decision-making with minimal interference.,A2.4f22,,,
A2.4-7,YES,Blake & Mouton's Managerial Grid (1964) maps 5 styles across Concern for Production (X: 1-9) and Concern for People (Y: 1-9).,A2.4f8 A2.4f21,,,
A2.4-8,YES,"Leadership case studies apply trait/EI, behavioural, Fiedler's contingency, Path-Goal, Blake & Mouton grid, and power bases (French & Raven).",A2.4f5 A2.4f6 A2.4f7 A2.4f8 A2.4f11 A2.4f22 A2.4f23,,,
A2.4-9,YES,"Blake & Mouton's Managerial Grid maps 5 styles: Impoverished (1,1), Produce-or-Perish (9,1), Country Club (1,9), Middle-of-the-Road (5,5), and Team Management (9,9).",A2.4f8 A2.4f21,,,
A2.4-10,YES,Emotional intelligence and empathy are key traits positively associated with effective leadership.,A2.4f23 A2.1f6,,,yes
A2.4-11,YES,Laissez-faire (delegative) leadership delegates decision-making completely to team members with minimal leader interference.,A2.4f22,,,yes
A2.4-12,YES,"Impoverished Management (1,1) on Blake & Mouton's Managerial Grid shows low concern for both people and production.",A2.4f21,,,yes
A2.4-13,YES,"Leadership theory case studies span Great Man/Trait, Behavioural (Ohio State/Michigan), Contingency (Fiedler, Path-Goal), Blake & Mouton, Theory X/Y, and Substitutes for Leadership.",A2.4f5 A2.4f7 A2.4f8 A2.4f13 A2.4f15 A2.4f18 A2.4f24,,,
A2.4-14,YES,"Modern leadership challenges include hybrid/remote work, VUCA/BANI environments, multigenerational teams, AI/digital transformation, and burnout/ethics.",A2.4f25,,,
A2.4-15,YES,"Classical/Lewin leadership styles are Autocratic (unilateral decisions), Democratic/Participative (team input), and Laissez-faire/Delegative (hands-off).",A2.4f22 A2.4f12 A2.4f14,,,
A2.4-16,YES,"Situational leadership and workplace behaviour cases apply Fiedler's situational favourableness, Path-Goal behaviours, Theory X/Y, and substitutes for leadership.",A2.4f6 A2.4f7 A2.4f13 A2.4f16 A2.4f18,,,
A2.4-17,YES,A Participative (Democratic) leader solicits team input and shares decision-making with subordinates.,A2.4f22 A2.4f7 A2.4f14,,,
A2.4-18,YES,"A manager's leadership style, decision discretion, expectations (Pygmalion effect), and power base directly shape employee motivation and performance.",A2.4f11 A2.4f13 A2.4f14 A2.1f27,,,
A2.4-19,YES,"Country Club Management (1,9) on the Managerial Grid combines high concern for people (9) with low concern for production (1).",A2.4f21,,,yes
A2.4-20,YES,"The number of leadership styles depends on the framework: Lewin (3), Likert (4), Hersey-Blanchard (4), Blake & Mouton (5), Goleman (6).",A2.4f26,,,
A2.4-21,PARTLY,Behavioural leadership theories include the Ohio State studies (Initiating Structure and Consideration) and Michigan studies (Production-oriented vs Employee-oriented).,A2.4f24,Definitions of Initiating Structure (task-oriented) and Consideration (relationship-oriented) missing from facts,,
A2.4-22,YES,Blake & Mouton's Managerial Grid (1964) plots Concern for Production (1-9) and Concern for People (1-9) into 5 leadership styles.,A2.4f8 A2.4f21,,,
A2.4-23,YES,"Types of leadership case studies compare Autocratic, Democratic/Participative, Laissez-faire, Transactional, Transformational, Servant, and Situational styles.",A2.4f22 A2.4f26 A2.5f3 A2.5f7 A2.5f8 A2.5f18,,,
A2.4-24,YES,"Blake & Mouton's Managerial Grid maps 5 styles across Production (1-9) and People (1-9): (1,1) Impoverished, (9,1) Produce-or-Perish/Task, (1,9) Country Club, (5,5) Middle-of-the-Road, and (9,9) Team Management.",A2.4f8 A2.4f21,,,yes
A2.4-25,YES,"Developed by Blake and Mouton (1964), the Managerial Grid identifies 5 styles: Impoverished (1,1), Produce-or-Perish/Task (9,1), Country Club (1,9), Middle-of-the-Road (5,5), and Team Management (9,9).",A2.4f8 A2.4f21,,,yes
A2.5-1,YES,"Daniel Goleman's 6 leadership styles are Coercive, Authoritative, Affiliative, Democratic, Pacesetting, and Coaching.",A2.5f17,,,
A2.5-2,YES,Adaptive Leadership (Ronald Heifetz) separates authority from leadership and distinguishes technical problems from adaptive challenges.,A2.5f19,,,
A2.5-3,YES,Pacesetting (one of Goleman's 6 styles) sets high performance standards and expects self-direction.,A2.5f17,,,
A2.5-4,YES,"Modern leadership theories include LMX (in-group/out-group), Servant Leadership (Greenleaf), Stewardship, Charismatic, Transformational, Visionary, Goleman's 6 styles, Hersey-Blanchard, and Adaptive Leadership.",A2.5f1 A2.5f3 A2.5f4 A2.5f5 A2.5f8 A2.5f11 A2.5f16 A2.5f17 A2.5f18 A2.5f19,,,
A2.5-5,YES,"Daniel Goleman links Emotional Intelligence (5 components: self-awareness, self-regulation, motivation, empathy, social skill) to 6 leadership styles.",A2.1f6 A2.5f17,,,
A2.5-6,YES,"Hersey-Blanchard Situational Leadership Theory (1969) matches 4 styles (Telling, Selling, Participating, Delegating) to follower readiness/maturity.",A2.5f18,,,yes
A2.5-8,YES,Coercive style (demanding immediate compliance) is the Goleman leadership style most effective in a crisis or turnaround.,A2.5f17,,,yes
A2.5-9,YES,"Goleman's 6 leadership styles are Coercive (crisis/compliance), Authoritative (visionary), Affiliative (people first), Democratic (participative), Pacesetting (high standards), and Coaching (long-term development).",A2.5f17,,,
A2.5-10,YES,"Goleman distinguishes Authoritative (visionary, mobilising people toward a vision) from Coercive/Autocratic (immediate compliance) within his 6 leadership styles.",A2.5f17 A2.4f22,,,
A2.5-11,YES,Authoritarian/Coercive leadership is effective when immediate compliance or fast turnaround/change implementation is required.,A2.5f17 A2.4f22,,,yes
A2.5-12,YES,Telling (Directing) leader gives high direction and low support/cooperation in Hersey-Blanchard Situational Leadership.,A2.5f18,,,yes
A2.5-14,YES,Daniel Goleman's leadership model has 6 styles.,A2.5f17 A2.4f26,,,yes
A2.5-15,YES,"Hersey-Blanchard Situational Leadership (1969) defines 4 styles matched to follower readiness: Telling/Directing, Selling/Coaching, Participating/Supporting, and Delegating.",A2.5f18,,,
A2.5-16,YES,"Authoritative leadership (Goleman) mobilises people toward a clear vision, whereas Autocratic/Coercive leadership enforces unilateral decisions and immediate compliance.",A2.5f17 A2.4f22,,,
A2.5-17,YES,Delegative (Laissez-faire) leadership is a hands-off style where the leader delegates decision-making to group members with minimal interference.,A2.4f22,,A2.4,yes
A2.5-18,YES,"In Goleman's model: Pacesetting sets high standards, Affiliative puts people first, Democratic/Participative seeks team input, and Coaching develops employees long-term.",A2.5f17,,,yes
A2.6-6,YES,"The 4 I's of Transformational Leadership are Idealized Influence (role model/charisma), Inspirational Motivation (compelling vision), Intellectual Stimulation (challenging assumptions), and Individualized Consideration (coaching/mentoring).",A2.6f3 A2.6f7 A2.5f8,,,
A2.7-1,YES,"Benchmarking is the structured process (Plan, Collect, Analyse, Adapt) of measuring products, services, and processes against industry leaders (technical and competitive benchmarking).",A2.7f1 A2.7f2 A2.7f6,,,
A2.7-2,PARTLY,Fact A2.7f18 mentions '5 surveys' while A2.7f20 explicitly flags that no standard Camp/APQC benchmarking model defines 5 surveys (standard classifications use 4 object types / 5 partner types).,A2.7f18 A2.7f20,"Internal contradiction between A2.7f18 and A2.7f20 on '5 surveys'; standard benchmarking typology (4 by object, 5 by partner) missing",,partly
A2.7-3,YES,"HR outsourcing obtains HR services from external vendors, whereas benchmarking compares internal processes against industry leaders' best practices.",A2.7f21 A2.7f18,,,yes
A2.7-4,YES,"Modern benchmarking was pioneered by Xerox Corporation (Robert C. Camp, 1979/1989); it measures products, services, and processes against industry leaders.",A2.7f18 A2.7f19 A2.7f1,,,
A2.8-1,YES,Root Cause Analysis (RCA) systematically identifies underlying causes of defects/problems using tools like 5 Whys or the Ishikawa/fishbone diagram.,A2.8f25 A2.8f15,,,
A2.8-3,YES,ISO 9000 (first published 1987) is the family of quality management standards covering QMS fundamentals and vocabulary.,A2.8f4 A2.8f27,,,
A2.8-4,YES,"Kaizen (popularised by Masaaki Imai) is the Japanese philosophy of continuous, incremental improvement involving everyone in the organisation.",A2.8f21 A2.8f28,,,
A2.8-5,YES,ISO 9001:2015 is the certifiable Quality Management System (QMS) standard built on 7 Quality Management Principles and risk-based thinking.,A2.8f22 A2.8f26,,,
A2.8-6,PARTLY,ISO 9000 is the QMS family (ISO 9001:2015 certifiable QMS) and ISO 14001 is the Environmental Management System standard (2026 edition).,A2.8f4 A2.8f22 A2.8f26 A2.8f27 E22.4f5,ISO/IEC 27001 (ISMS) and ISO 45001 (OHSMS) standards missing from facts,,
A2.8-7,YES,"Kaizen 5S comprises Seiri (Sort), Seiton (Set in order), Seiso (Shine), Seiketsu (Standardize), and Shitsuke (Sustain).",A2.8f21 A2.8f29,,,
A2.8-8,YES,"Quality Control (QC) is reactive, post-production inspection by a specific team, whereas TQM is proactive, holistic, and involves everyone.",A2.8f30 A2.8f22 A2.8f1,,,yes
A2.8-9,YES,Kaizen is the Japanese philosophy of continuous incremental improvement involving all employees.,A2.8f21 A2.8f28,,,yes
A2.8-10,YES,"Kaizen (popularised by Masaaki Imai) drives continuous incremental improvement across the workplace, supported by the 5S technique.",A2.8f21 A2.8f28 A2.8f29,,,
A2.8-11,YES,"In Kaizen 5S, Seiketsu means Standardize (4th S) and Shitsuke means Sustain/Discipline (5th S).",A2.8f29 A2.8f21,,,
A2.8-12,YES,The 4th and 5th S in Kaizen 5S are Seiketsu (Standardize) and Shitsuke (Sustain).,A2.8f29,,,yes
A2.8-13,YES,"ISO 9001:2015 is the certifiable Quality Management System (QMS) standard in the ISO 9000 family, built on 7 QMS principles and risk-based thinking.",A2.8f22 A2.8f26 A2.8f27,,,
A2.8-14,YES,"Business Process Re-engineering (BPR, Michael Hammer & James Champy, 1993) is the fundamental rethinking and radical redesign of business processes for dramatic performance gains.",A2.8f23 A2.8f31,,,
A2.8-15,YES,Moment of Truth (Jan Carlzon / Richard Normann) is any point of contact where the service provider and customer interact and the customer evaluates service quality.,A2.8f24 A2.8f32 A2.1f19,,,yes
A2.8-16,YES,The last two Japanese terms in Kaizen 5S are Seiketsu (Standardize) and Shitsuke (Sustain).,A2.8f29,,,yes
A2.8-17,PARTLY,"BPR (Hammer & Champy, 1993) is fundamental rethinking and radical redesign of business processes for dramatic improvements in cost, quality, service, and speed.",A2.8f23 A2.8f31,"HR implications of BPR (combining jobs into multi-skilled multidimensional work, changes in org structure, roles, and reward systems) missing",,
A2.8-18,YES,"Kaizen is continuous incremental improvement; its 5S technique is Seiri (Sort), Seiton (Set in order), Seiso (Shine), Seiketsu (Standardize), and Shitsuke (Sustain).",A2.8f21 A2.8f28 A2.8f29,,,yes
A2.9-1,PARTLY,Quality Circle (formalised by Ishikawa/JUSE in 1962) is a small voluntary group of ~6-10 (or 5-12) employees from the same work area meeting regularly to solve workplace quality problems using tools like fishbone diagrams.,A2.9f1 A2.9f2 A2.9f7 A2.9f8 A2.9f19 A2.9f20,"Formal Quality Circle organisational structure (Steering Committee, Facilitators, Circle Leaders, Circle Members) missing from facts",,
A2.9-3,YES,Quality Circle: a small voluntary group of ~6-10 (commonly cited as 8-10) employees from the same work area meeting regularly to solve workplace problems.,A2.9f19 A2.9f20 A2.9f8,,,yes
A2.9-4,YES,"TQM is an organisation-wide, top-management-driven holistic system involving everyone, whereas Quality Circles are small voluntary bottom-up work-area groups (6-10 staff) solving local workplace problems.",A2.8f1 A2.8f30 A2.9f1 A2.9f19 A2.9f20,,,
A2.9-5,YES,"TQM is a proactive, company-wide management system involving all employees, whereas a Quality Circle is a small voluntary bottom-up group (typically 6-10 employees) from the same work area.",A2.8f1 A2.8f2 A2.9f1 A2.9f8 A2.9f19 A2.9f20,,,
A2.10-1,PARTLY,"Six Sigma (introduced by Motorola/Bill Smith in 1986; popularised by GE) targets 3.4 DPMO via DMAIC/DMAICT and belt roles (Champion, MBB, BB, GB, YB, WB).",A2.10f1 A2.10f2 A2.10f4 A2.10f5 A2.10f6 A2.10f21 A2.10f22,"DFSS / DMADV (Define, Measure, Analyze, Design, Verify) for new processes missing from facts",,yes
A2.10-3,YES,"DMAIC stands for Define, Measure, Analyze, Improve, Control; in HR it reduces variation and errors in recruitment cycle time, payroll, onboarding, and attrition.",A2.10f2 A2.10f24,,,
A2.10-4,YES,"DMAICT stands for Define, Measure, Analyze, Improve, Control, and Transfer (transferring best practices across the organisation).",A2.10f21 A2.10f23,,,yes
A2.10-5,YES,"DMAICT stands for Define, Measure, Analyze, Improve, Control, Transfer; DAICT omits Measure.",A2.10f21 A2.10f23,,,yes
A2.10-6,YES,"DMAICT = Define, Measure, Analyze, Improve, Control, Transfer; DAICT is the 5-step variant omitting Measure.",A2.10f23 A2.10f21,,,
A2.10-7,PARTLY,"Six Sigma is a top-down, data-driven, variation-reduction methodology targeting 3.4 DPMO using DMAIC/DMAICT and belt hierarchies.",A2.10f1 A2.10f2 A2.10f3 A2.10f13 A2.10f17 A2.10f21,"DFSS / DMADV (Define, Measure, Analyze, Design, Verify) for designing new processes missing from facts",,
A2.10-8,YES,"DAICT = Define, Analyze, Improve, Control, Transfer; DMAICT adds Measure.",A2.10f23 A2.10f21,,,yes
A2.10-11,YES,"Motorola first introduced Six Sigma (engineer Bill Smith, 1986; CEO Bob Galvin).",A2.10f21 A2.10f22,,,yes
A2.10-12,YES,Mumbai Dabbawalas are cited as a Six Sigma benchmark after Forbes (2001) recognised their near-zero-error delivery reliability.,A2.10f25,,,
A2.10-16,YES,"The 6 elements of DMAICT are Define, Measure, Analyze, Improve, Control, and Transfer.",A2.10f21 A2.10f23,,,yes
A2.11-1,YES,Reminiscence (recollection) refers to recalling happy or positive past memories to reinforce optimism and positive behavioural change.,A2.11f7 A2.11f8,,,yes
A2.13-1,YES,"Business etiquette is the set of manners, conventions, and unwritten rules governing polite social and professional behaviour in business settings.",A2.13f7 A2.13f24 A2.13f43 A2.13f44,,,yes
A2.13-2,YES,"Business etiquette refers to the set of manners, forms, and ceremonies established by convention as acceptable or required in social and professional relations.",A2.13f43 A2.13f44,,,yes
A2.13-3,YES,"Business etiquette primarily refers to the set of manners, forms, and ceremonies established by convention for social and business relations.",A2.13f43 A2.13f44,,,yes
A3.1-1,YES,"HR's role in M&A covers HR due diligence, harmonising seniority/pay/policies, cultural integration, communication, and retention/redeployment.",A3.1f7,,,
A3.3-1,YES,"Adaptation in change management is how individuals and organisations adjust behaviour, norms, and routines to new realities while managing resistance.",A3.3f47 A3.1f6,,,
A3.3-2,YES,Kurt Lewin's 3-phase change model progresses through Unfreezing -> Changing (moving) -> Refreezing.,A3.3f1 A3.1f4 A3.3f15,,,
A3.3-3,YES,"Change management is the process of designing and implementing change using frameworks such as Lewin's 3-step/Force Field, Kotter's 8 steps, ADKAR, Bridges, and Appreciative Inquiry.",A3.3f7 A3.3f1 A3.3f12 A3.3f24 A3.3f34 A3.3f41 A3.3f13,,,
A3.3-4,YES,"Change management case studies test resistance sources (Robbins), Kotter & Schlesinger's 6 tactics, OD interventions, Lewin, Kotter, and ADKAR.",A3.3f17 A3.3f18 A3.3f19 A3.3f21 A3.3f1 A3.3f12 A3.3f35,,,
A3.3-5,YES,Kurt Lewin's Force Field Analysis models change as a balance between Driving Forces (pushing for change) and Restraining Forces (resisting change).,A3.3f24 A3.3f45 A3.3f48,,,yes
A3.3-6,YES,"Alongside Installation and Realisation, Early Termination halts a change initiative at the very start, whereas Meltdown occurs after some progress when it stalls or collapses.",A3.3f46 A3.3f49,,,yes
A3.3-7,YES,"When driving forces significantly outweigh restraining forces, management can push the driving forces to overpower restraining forces and implement change.",A3.3f24 A3.3f45 A3.3f48,,,yes
A3.3-8,YES,"In Lewin's Force Field model, when driving force XY significantly outweighs restraining force AB, management can push driving forces to overpower restraining forces and implement change.",A3.3f24 A3.3f45 A3.3f48,,,yes
A3.3-9,YES,Kurt Lewin's Force Field Analysis views organisational stability as equilibrium between driving forces and restraining forces.,A3.3f24 A3.3f45 A3.3f48,,,
A3.3-10,YES,"5-mark change management case studies test Lewin's Unfreeze-Change-Refreeze and Force Field, Kotter's 8 steps, resistance types/tactics, ADKAR, and Bridges' transition stages.",A3.3f1 A3.3f12 A3.3f18 A3.3f19 A3.3f22 A3.3f24 A3.3f35 A3.3f42,,,
A3.4-3,YES,"Lewin's model has 3 stages (Unfreeze, Change, Refreeze) while Kotter's model has 8 sequenced steps (Urgency, Coalition, Vision, Communicate, Remove obstacles, Short-term wins, Consolidate, Anchor in culture).",A3.3f1 A3.4f1 A3.4f2 A3.4f3 A3.4f4 A3.4f5 A3.4f6 A3.4f7 A3.4f8,,,
A3.5-3,YES,"Organisational Charting maps formal hierarchy, departments, and reporting lines, distinct from Responsibility Charting (RACI: Responsible, Accountable, Consulted, Informed).",A3.5f7 A3.5f8 A3.5f1 A2.1f22,,,
A4.2-1,YES,"A bank HR manager is expected to align lifecycle manpower planning with business strategy, uphold objective/transparent PMS, build employer branding, partner with Board and unions, and manage tech-led reskilling.",A4.2f1 A4.2f2 A4.2f3 A4.2f4 A4.2f19 A4.2f20 A4.2f21,,,
A4.2-2,YES,Moment of Truth is when a customer comes into contact with the service provider/organisation and evaluates service quality.,A2.8f24 A2.8f32 A2.1f19,,A2.8,yes
A4.3-1,YES,"Bank HR management operates alongside PSB governance reforms: Mission Indradhanush, FSIB (replacing BBB), EASE 8.0 (EASERise), PLI scheme, CGM posts, and RBI/DFS lifecycle HR expectations.",A4.3f1 A4.3f3 A4.3f4 A4.3f5 A4.3f6 A4.3f8 A4.2f1 A4.2f21,,,
A4.4-1,YES,Demographic dividend is the economic growth benefit arising from a large proportion of young working-age adults exceeding the non-working-age share.,A4.4f25 A4.4f26,,,yes
A4.4-2,YES,A higher working-age population share drives economic capability and growth potential—known as the demographic dividend.,A4.4f25 A4.4f26,,,
A4.4-3,YES,Demographic dividend is the economic growth potential arising when a country's working-age population share exceeds its non-working-age population.,A4.4f25 A4.4f26,,,
A4.4-4,YES,"Global HRM challenges include cross-cultural diversity, expatriate assignment/repatriation, varying labour laws, compliance regimes, and global talent wars.",A4.4f27 A1.2f20,,A1.2,
A4.4-5,YES,"Banking HR challenges include PSB/RRB consolidation integration, specialist shortages, high private-bank attrition (~25% FY24), retirement waves, subjective PMS, wage rigidity, and AI/cyber reskilling.",A4.4f1 A4.4f3 A4.4f4 A4.4f7 A4.4f9 A4.4f12 A4.4f15 A4.4f18 A4.4f19,,,
A4.4-6,YES,Demographic dividend is the economic benefit arising from a large proportion of young working-age adults (UN/Census 15-59/64; IIBF often cites 20-64).,A4.4f25 A4.4f26,,,yes
A4.4-7,YES,Demographic dividend refers to the economic growth benefit from a large proportion of young working-age population.,A4.4f25 A4.4f26,,,yes
A4.5-1,PARTLY,"Payments Banks are differentiated banks expanding financial inclusion via digital payments and small deposits; digital transformation (UPI, Gen-AI, ROCs, Sahakar Sarathi) shifts bank HR from teller roles to advisory/digital skills.",A4.5f7 A4.5f5 A4.5f3 A4.5f6,RBI's ₹2 lakh per individual customer maximum end-of-day deposit balance limit for Payments Banks (enhanced from ₹1 lakh on 8 Apr 2021) missing from facts,,
A5.1-3,YES,"Knowledge Management theory covers explicit vs tacit knowledge, Nonaka & Takeuchi's SECI model and Ba, Hansen's Codification vs Personalization (80-20), Senge's 5 disciplines, and DIKAR/RAKID.",A5.1f2 A5.1f4 A5.1f7 A5.1f8 A5.1f9 A5.1f14 A5.1f20 A5.1f23,,,
A5.1-4,YES,"DIKAR stands for Data, Information, Knowledge, Action, Result.",A5.1f23 A5.1f25,,,yes
A5.1-5,YES,"RAKID is the reverse (demand-side) reading of DIKAR: Result, Action, Knowledge, Information, Data.",A5.1f23 A5.1f26,,,
A5.1-7,YES,DIKAR (attributed to N. Venkatraman) is the supply-side knowledge value chain: Data -> Information -> Knowledge -> Action -> Result.,A5.1f23 A5.1f25,,,
A5.1-8,YES,"DIKAR stands for Data, Information, Knowledge, Action, Result (R = Result).",A5.1f23 A5.1f25,,,yes
A5.1-10,YES,"In the DIKAR model, R stands for Result.",A5.1f23 A5.1f25,,,yes
A5.1-14,YES,"Situational KM questions apply tacit-to-explicit codification (SECI), choosing Codification (reuse) vs Personalization (expert) 80-20, and preventing knowledge loss on attrition.",A5.1f2 A5.1f5 A5.1f7 A5.1f8 A5.1f9 A5.2f3,,,
A5.1-16,YES,"KM case studies test SECI conversion modes, Ba, Codification vs Personalization strategies, Senge's learning organisation, and DIKAR/RAKID.",A5.1f4 A5.1f5 A5.1f7 A5.1f8 A5.1f14 A5.1f20 A5.1f23,,,
A5.1-18,YES,"Unlike the Agrarian (land/farming) and Industrial (machines/capital) eras, wealth in the Knowledge Era is primarily driven by Human Capital and knowledge.",A5.1f24 A5.1f27,,,yes
A5.1-19,YES,Human wealth evolved across three stages: Agrarian economy (farmers/land) -> Industrial economy (machine-skilled workers/capital) -> Knowledge economy (Human Capital/intellectual & innovative capabilities).,A5.1f24 A5.1f27,,,yes
A5.1-21,YES,"In DIKAR, R stands for Result.",A5.1f23 A5.1f25,,,
A5.1-22,YES,Human Capital (knowledge/intellectual capital) is the primary source of wealth in the Knowledge Era.,A5.1f24 A5.1f27 A1.1f1,,,yes
A5.1-23,YES,"In the RAKID model (Result, Action, Knowledge, Information, Data), D stands for Data (collecting, storing, and processing data to create information).",A5.1f26 A5.1f23,,,yes
A5.1-26,YES,"Financial capital is NOT intellectual capital; intellectual capital comprises Human Capital, Structural Capital, and Relational Capital.",A5.1f28,,,yes
A5.2-1,YES,"DIKAR = Data, Information, Knowledge, Action, Result (R = Result, A = Action); RAKID is its reverse (Result, Action, Knowledge, Information, Data).",A5.1f23 A5.1f25 A5.1f26,,,yes
A5.3-1,YES,"DIKAR (Data, Information, Knowledge, Action, Result) is supply-side; RAKID (Result, Action, Knowledge, Information, Data) starts from desired Result in reverse.",A5.1f23 A5.1f25 A5.1f26,,,yes
A5.3-2,YES,"DIKAR stands for Data, Information, Knowledge, Action, Result.",A5.1f23 A5.1f25,,,
A5.3-3,YES,"KM in banks systematically captures, shares, and applies institutional knowledge via intranets, EKMS, BI units, CIMS/DAKSH, data warehousing/mining, and EASE 8.0 AI/L&D governance.",A5.3f3 A5.3f4 A5.3f5 A5.3f7 A5.3f8 A5.3f9 A5.3f10 A5.3f17,,,yes
A5.3-4,YES,"In the RAKID model (Result, Action, Knowledge, Information, Data), D stands for Data — collecting, storing, and processing data to create information.",A5.1f26 A5.1f23,,,yes
A5.4-2,YES,LAN stands for Local Area Network.,A5.4f30,,,yes
A5.4-4,YES,"Data mining is the process of analysing large volumes of data using statistical/ML methods to discover hidden patterns, trends, and useful insights.",A5.4f29 A5.4f31,,,yes
A5.4-7,YES,"The primary goal of data mining in banking is extracting hidden patterns, trends, and useful insights from large datasets to support decisions.",A5.4f29 A5.4f31 A5.3f9,,,yes
A5.4-9,YES,Data mining supports organisational decision-making by analysing historical data patterns to predict future trends and generate actionable insights.,A5.4f29 A5.4f31,,,yes
A5.4-10,YES,"Data mining analyses large historical datasets to uncover hidden patterns, trends, and valuable information for decision-making.",A5.4f29 A5.4f31,,,yes
```


## New Facts for PARTLY Gaps (12 rows)


```csv
syllabus_id,point,kind,source,quote,other_version,trap
A1.1,The Bhagavad Gita is a classic ancient Indian text cited in management for Karma Yoga—performing one's duty diligently without desire for personal reward (Nishkama Karma) or attachment to outcomes.,concept,https://egyankosh.ac.in/bitstream/123456789/86654/1/Unit-13.pdf,"Karma yoga: This path, most famously described in the Bhagavad Gita, is associated with the proper use of one's volition or willpower. This path's core is working without desires (nishkama karma) and not being attached to specific outcomes, thereby finding inner freedom.",,Do not confuse Arthashastra (statecraft/economics) with Bhagavad Gita (Nishkama Karma/duty-focused leadership) or Charaka Samhita (Ayurveda).
A2.1,"Matrix organisational structure offers teamwork/innovation, efficient resource use, and flexibility, but creates power struggles between functional and product managers, role/reporting confusion, and lower cohesiveness.",concept,https://openstax.org/books/introduction-business/pages/7-2-contemporary-structures,"Advantages of the matrix structure include: Teamwork. By pooling the skills and abilities of various specialists, the company can increase creativity and innovation and tackle more complex tasks. Efficient use of resources... Flexibility... Disadvantages of the matrix structure include: Power struggles. Functional and product managers may have different goals and management styles. Confusion among team members. Reporting relationships and job responsibilities may be unclear. Lack of cohesiveness.",,Dual reporting violates unity of command—the classic exam trap is citing clear single-boss reporting as a matrix advantage.
A2.1,"In a committee organisational structure, authority and responsibility are held by a group rather than an individual, usually embedded within a larger line-and-staff organisation in an advisory or decision-implementing role.",definition,https://openstax.org/books/introduction-business/pages/7-2-contemporary-structures,"In committee structure, authority and responsibility are held by a group rather than an individual. Committees are typically part of a larger line-and-staff organization. Often the committee's role is only advisory, but in some situations the committee has the power to make and implement decisions.",,Committees are not always purely advisory—some hold formal authority to make and implement decisions.
A2.1,"In Eric Berne's Transactional Analysis, interpersonal transactions are classified into three types: complementary (natural, expected response across appropriate ego states), crossed (unexpected ego-state response causing breakdown), and ulterior (hidden psychological message beneath the social message).",classification,https://egyankosh.ac.in/bitstream/123456789/6751/1/Unit-12.pdf,"Analysis of the transactions or communications between people is a major aspect of TA. Transactions can be (1) complementary, (2) crossed, or (3) ulterior. Complementary transactions are transactions across appropriate ego state where response is natural and expected such as Adult-Adult, parent-child, parent-parent, and so forth.",,Complementary transactions are not limited to Adult-Adult—Parent-Child and Parent-Parent are also complementary when the response matches the addressed ego state.
A2.4,"In the Ohio State behavioural leadership studies, Consideration is relationship-oriented leader behaviour focused on maintaining good group relationships, while Initiating Structure is task-oriented leader behaviour focused on organising work and resources to achieve goals.",definition,https://openstax.org/books/principles-management/pages/13-5-behavioral-approaches-to-leadership,"Consideration is the “relationship-oriented” behavior of a leader. It is instrumental in creating and maintaining good relationships (that is, addressing the group's maintenance needs) with organizational members... Initiating structure involves “task-oriented” leader behaviors. It is instrumental in the efficient use of resources to attain organizational goals, thereby addressing the group's task needs.",,"Ohio State treats Initiating Structure and Consideration as two independent dimensions (a leader can be high on both), whereas Michigan studies initially treated job-centred and employee-centred as opposite ends of one continuum."
A2.7,"Standard benchmarking literature classifies benchmarking into four object-based categories (Product, Performance, Process, Strategic) and partner-based types (Internal, Industry, Competitive, Best-in-class, Relationship)—no standard Camp/APQC model defines '5 surveys' (resolve contradiction between A2.7f18 and A2.7f20).",classification,https://egyankosh.ac.in/bitstream/123456789/16908/1/Unit-8.pdf,"Based on the objects to be benchmarked, benchmarking has been classified into four categories. These categories are as follows : Product Benchmarking, Performance Benchmarking, Process Benchmarking, Strategic Benchmarking.","A2.7f18 mentions '5 surveys' in HR benchmarking, whereas A2.7f20 notes no standard Camp/APQC model defines 5 surveys.",Do not blindly teach '5 surveys' as an authoritative Camp/APQC rule unless verified against the exact IIBF Macmillan HRM text.
A2.8,"ISO/IEC 27001 is the international risk-based standard for an Information Security Management System (ISMS) linking business context to security controls, evidence, and continual improvement.",standard,https://committee.iso.org/files/live/sites/jtc1sc27/files/resources/Journal%202026%20Issue%201.pdf,"ISO/IEC 27001 is not a checklist. It is a risk-based management system (an ISMS) that links business context to controls, evidence, internal learning loops, and continual improvement.",,"Do not confuse ISO 9001 (Quality), ISO 14001 (Environment), ISO/IEC 27001 (Information Security), and ISO 45001 (Occupational Health & Safety)."
A2.8,ISO 45001 is the international standard defining good practices and management system requirements for Occupational Health and Safety (OH&S) across organisations of all types and sizes.,standard,https://committee.iso.org/home/tc283,"ISO 45001 defines good practices in OH&S management and specifies requirements for a management system. The standard applies to all forms and sizes of organization, performing any types of activities.",,ISO 45001 replaced OHSAS 18001 for occupational health and safety management.
A2.8,"Business Process Re-engineering (BPR) has major HR implications: it reshapes organisation structure, roles, responsibilities, and reward/recognition systems, combining several jobs into multidimensional roles requiring multi-skilled workers.",concept,https://egyankosh.ac.in/bitstream/123456789/16906/1/Unit-9.pdf,"BPR involves changes in organisation structure, roles and responsibilities, rewards and recognition systems, etc.","Also in the same unit: 'Several jobs are combined into one... In both the cases, the worker involved should be multi-skilled as his work becomes multidimensional.'","BPR is radical redesign (not incremental Kaizen) and shifts HR from narrow job specialisation toward multi-skilled, empowered process workers."
A2.9,"A Quality Circle operates through a formal organisational structure comprising a Steering Committee, Facilitators, Circle Leaders, and Circle Members.",structure,https://egyankosh.ac.in/bitstream/123456789/16908/1/Unit-8.pdf,"Experience over the years suggests the use of steering committee, facilitators, circle leaders and circle members in successfully introducing and operating the QC Circles.",,Do not confuse the Steering Committee (top-level policy/oversight) with Facilitators (coordinators/coaches) or Circle Leaders (usually first-line supervisors leading meetings).
A2.10,"Design for Six Sigma (DFSS) uses the 5-phase DMADV methodology—Define, Measure, Analyze, Design, Verify—alongside tools such as Quality Function Deployment (QFD) when creating new processes or products.",framework,https://asq.org/training/design-for-six-sigma--dfss--dfssasq,"Learn to lead a Design for Six Sigma (DFSS) team through the define-measure-analyze-design-verify (DMADV) phases to produce tollgate deliverables using the proper tools, such as quality function deployment (QFD), that help to further refine our understanding of customer needs.",,DMAIC improves an existing process; DMADV (DFSS) designs a brand-new process or product from scratch.
A4.5,RBI enhanced the maximum end-of-day deposit balance limit per individual customer of Payments Banks from ₹1 lakh to ₹2 lakh with immediate effect on 8 April 2021.,regulation,https://m.rbi.org.in/scripts/AnnualReportPublications.aspx?Id=1355,"April 8, 2021 The limit of maximum balance at the end of the day has been enhanced from ₹1 lakh to ₹2 lakh per individual customer of payments banks with immediate effect.",,Old study notes still cite ₹1 lakh; the current RBI ceiling is ₹2 lakh per individual customer (and Payments Banks cannot lend or issue credit cards).
```