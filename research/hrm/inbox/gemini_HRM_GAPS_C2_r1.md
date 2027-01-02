# CAIIB · HRM_GAPS_C2 — Audit Report


## 1. Summary
- **Total questions audited**: 94 (`C11.1-1` to `C14.13-3`)
- **Verdict counts**:
  - `YES`: 92
  - `PARTLY`: 2 (`C13.7-3`, `C14.3-6`)
  - `NO`: 0
  - `GARBLED`: 0
- **Printed answers found wrong or mixed**:
  - `C13.1-4` (`printed_answer_ok=no`): Printed answer states *"Recruitment and Training"* as the core function of HRD. HRD's core function is **Training & Development**; recruitment and salary administration belong to general HRM (`C13.1f20`).
  - `C12.2-4` (`printed_answer_ok=partly`): Printed answer mixes Alderfer's ERG theory (*Existence, Relatedness, Growth*) with Vroom's Expectancy Theory / operant reinforcement (*"Employees are motivated to perform tasks that yield incentives/rewards and avoid unrewarded or punished tasks"*).
- **Weakest sub-topic remaining**: `C13.7` (Government Skill Development Schemes — `C13.7-3` and cross-mapped `C14.3-6` need broader MSDE scheme coverage beyond PMKVY 4.0 and India Skills Competition, specifically JSS, NAPS, CTS/ITIs, NCVET, and SIDH).
- **Sub-topic re-mappings noted (`right_id`)**: `C11.3-1` -> `C11.2`; `C12.2-23`, `C12.2-26`, `C12.2-39`, `C12.2-40`, `C12.3-1`, `C12.3-2`, `C12.4-1`, `C12.4-2`, `C12.4-3` -> `C11.4`; `C13.2-1` -> `C13.1`; `C14.3-6`, `C14.4-2` -> `C13.7`; `C14.13-3` -> `C14.3`.


## 2. Question Audit Table


```csv
qid,verdict,answer,fids,missing,right_id,printed_answer_ok
C11.1-1,YES,Moment of Truth is a decisive interaction shaping impression; Early Termination is ending an engagement prematurely.,C11.1f7,,,
C11.2-1,YES,"Malcolm Knowles' Adult Learning Theory (Andragogy): adults are self-directed, draw on life experience, ready to learn role-relevant skills, problem-centred, and internally motivated.",C11.2f21; C11.2f23; C11.2f25,,,
C11.2-3,YES,Pavlov's Classical Conditioning pairs a neutral stimulus (bell) with an unconditioned stimulus (food) until the bell becomes a conditioned stimulus eliciting salivation (CR).,C11.2f2; C11.2f26,,,
C11.2-4,YES,"Cognitive learning focuses on internal mental processes such as perception, reasoning, memory, and problem-solving (e.g., Bruner's Discovery Learning).",C11.2f18; C11.2f27,,,yes
C11.2-5,YES,Classical conditioning (Pavlov): pairing a neutral stimulus with a natural/unconditioned stimulus produces a conditioned response.,C11.2f2; C11.2f26,,,yes
C11.2-6,YES,Psychomotor domain (physical/manual skills across 7 stages from Perception to Origination) is one of Bloom's three learning domains alongside Cognitive and Affective.,C11.2f20; C11.2f24; C11.2f28,,,yes
C11.2-7,YES,"Core learning theories covered: classical conditioning (Pavlov), operant conditioning (Skinner/Thorndike), social learning (Bandura), cognitive/constructivism (Bruner/Gagne), experiential (Kolb), Bloom's domains, and Knowles's andragogy.",C11.2f1; C11.2f2; C11.2f3; C11.2f4; C11.2f6; C11.2f11; C11.2f20; C11.2f23; C11.2f27,,,
C11.2-8,YES,Pavlov's classical conditioning (also called respondent/repetitive conditioning) pairs NS (bell) with US (food) to produce CS -> CR (salivation).,C11.2f2; C11.2f26,,,yes
C11.2-9,YES,Pavlov's dog experiment: neutral stimulus (bell) paired with unconditioned stimulus (food) becomes conditioned stimulus eliciting conditioned response (salivation).,C11.2f2; C11.2f26,,,
C11.2-10,YES,"Associative learning links stimuli and responses; enculturation is learning one's own culture, whereas acculturation is adapting to a host/new culture.",C11.2f29,,,
C11.3-1,YES,"Bloom's three domains of learning are Cognitive (knowledge/intellectual), Affective (attitudes/values/feelings), and Psychomotor (physical/manual skills).",C11.2f20; C11.2f24; C11.2f28,,C11.2,
C11.3-3,YES,"Kinesthetic learning is learning by doing—preferring hands-on practice, real-life demos, and simulations.",C11.3f20; C11.3f22; C11.3f23,,,yes
C11.3-4,YES,"Classic principles/laws of learning include Thorndike's laws of readiness, exercise, and effect plus primacy, recency, and intensity; also accuracy over speed, simple-to-complex progression, and feedback.",C11.2f8; C11.3f2; C11.3f3; C11.3f4; C11.3f10; C11.3f25,,,
C11.3-5,YES,"Learning styles cover Kolb's 4 styles, Honey & Mumford's 4 styles, and VARK sensory modalities (Visual, Aural, Read/write, Kinesthetic); leadership styles sit outside Module C (covered under A2.4 / Module B).",C11.2f6; C11.2f7; C11.3f5; C11.3f6; C11.3f7; C11.3f20; C11.3f22; A2.4f12,,,
C11.3-6,YES,"HR facilitates workplace learning by making training structured (cutting randomness), continuously updating skills, linking learning to feedback/transfer, and driving competitive advantage.",C11.3f1; C11.3f4; C11.3f10; C11.3f13; C13.1f17; C13.1f18; C13.2f3,,,
C11.3-7,YES,"Learning process covers the 5-phase learning curve, external conditions (contiguity, practice, reinforcement, generalisation/discrimination), transfer, memory stores, Gagne's 9 stages, VARK styles, and sensory learning percentages.",C11.3f1; C11.3f10; C11.3f13; C11.3f14; C11.3f16; C11.3f17; C11.3f20; C11.3f22,,,
C11.3-8,YES,People learn the most through sight (seeing)—about 83% (compared to ~11% through hearing).,C11.3f20; C11.3f26,,,yes
C11.3-9,YES,Auditory (Aural) learning—learners who prefer heard or spoken information ('I hear').,C11.3f20; C11.3f24,,,yes
C11.3-10,YES,Recollection is the act of retrieving/remembering past information from memory; Reminiscence is recalling pleasant/positive memories.,C11.3f21; C11.3f27,,,yes
C11.4-1,YES,"OB behavioural concepts cover perception, attribution, attitudes, job satisfaction, locus of control, BSM, and adult learning/psychology (Knowles's andragogy).",C11.2f21; C11.2f23; C11.4f7; C11.4f10; C11.4f15; C11.4f17; C11.4f19,,,
C11.4-2,YES,"Pygmalion Effect (Rosenthal): a self-fulfilling prophecy where higher manager expectations, mentorship, and trust raise employee performance.",C11.4f20; C11.4f22,,,yes
C11.4-3,YES,"Johari Window (Luft & Ingham, 1955) maps self-awareness into four quadrants: Open/Arena, Blind, Hidden/Facade, and Unknown.",C11.4f21; C11.4f24,,,
C11.4-4,YES,Pygmalion Effect refers to a self-fulfilling prophecy in OB where higher manager expectations lead to higher employee performance.,C11.4f20; C11.4f22,,,yes
C11.4-5,YES,Pygmalion Effect: high expectations from a supervisor/manager inspire higher effort and improved employee performance.,C11.4f20; C11.4f22,,,yes
C11.4-6,YES,"Mere Exposure Effect (Zajonc, 1968): repeated exposure increases familiarity and preference/liking.",C11.4f20; C11.4f25,,,yes
C11.4-7,YES,"Pygmalion Effect (self-fulfilling prophecy: manager's high expectations, mentorship, and trust elevate the officer's performance; opposite is Golem Effect).",C11.4f20; C11.4f22; C11.4f23,,,yes
C11.4-8,YES,Case illustrates social learning/peer influence shifting workplace attitudes and norms (Pfeffer & Salancik SIP / conformity) and confirms training alone cannot fix non-skill behavioural/motivational declines without addressing peer norms and managerial expectations.,C11.2f4; C11.2f11; C11.4f15; C11.4f20; C12.3f11; C12.3f18; C13.1f13,,,
C12.1-1,YES,Internal motivation factors include intrinsic personal satisfaction as well as internal cognitive factors such as perception and thinking.,C12.1f2; C12.1f17,,,yes
C12.1-3,YES,Carrot and Stick approach uses extrinsic rewards for compliance and punishment/threats for non-compliance (linked to McGregor's Theory X).,C12.1f17; C12.2f26,,,
C12.2-1,YES,"Douglas McGregor's Theory X assumes workers dislike/avoid work and need tight control/coercion; Theory Y assumes work is natural and workers self-direct, seek responsibility, and use creativity.",C12.2f19; C12.2f26; C12.2f30; C12.2f31,,,yes
C12.2-4,YES,"Alderfer's ERG theory compresses Maslow's five needs into Existence (Physiological+Safety), Relatedness (Social+external Esteem), and Growth (internal Esteem+Self-actualisation), with frustration-regression.",C12.2f2; C12.2f3; C12.2f17; C12.2f32,,,partly
C12.2-7,YES,"Covers content theories (Maslow, Alderfer ERG, Herzberg, McClelland, McGregor X/Y, Ouchi Z, Hedonism) and process theories (SDT, Adams Equity, Locke Goal-Setting, Vroom Expectancy).",C12.2f1; C12.2f2; C12.2f4; C12.2f6; C12.2f8; C12.2f9; C12.2f10; C12.2f11; C12.2f19; C12.2f21; C12.2f29,,,
C12.2-10,YES,"Workers are inherently lazy, dislike/avoid work and responsibility, and need tight control/coercion.",C12.2f19; C12.2f26; C12.2f30,,,yes
C12.2-11,YES,"Esteem needs (achievement, recognition, status, competence) vs Self-actualisation (realising potential/growth); exam recall keys Sarah's striving for excellence and goal-setting to Esteem needs.",C12.2f1; C12.2f16; C12.2f34,,,yes
C12.2-14,YES,"Douglas McGregor's Theory X (lazy/avoids work, needs control) vs Theory Y (self-motivated, seeks responsibility).",C12.2f19; C12.2f26; C12.2f30; C12.2f31,,,yes
C12.2-16,YES,"Self-Determination Theory (Deci & Ryan): tasks are intrinsically motivating when they satisfy competence, autonomy, and relatedness.",C12.1f13; C12.1f14; C12.2f8; C12.2f35,,,yes
C12.2-18,YES,Hedonism in OB is the motivational principle that individuals seek pleasure and comfort while avoiding pain and discomfort.,C12.2f29; C12.2f37,,,yes
C12.2-19,YES,Douglas McGregor's Theory X (pessimistic control) and Theory Y (optimistic self-direction).,C12.2f19; C12.2f26; C12.2f30; C12.2f31,,,yes
C12.2-20,YES,Victor Vroom's Expectancy Theory: Motivation = Expectancy (E1: effort -> performance) x Instrumentality (E2: performance -> reward) x Valence (V: value of reward).,C12.2f11; C12.2f25; C12.2f28; C12.2f36,,,yes
C12.2-21,YES,"From an HR manager's perspective, Theory X leads to tight supervision/carrot-and-stick control, whereas Theory Y favours delegation, empowerment, and supportive development.",C12.2f19; C12.2f26; C12.2f30; C12.2f31,,,
C12.2-23,YES,Pygmalion Effect (Rosenthal): higher manager expectations raise employee performance.,C11.4f20; C11.4f22,,C11.4,
C12.2-25,YES,Theory X assumes negative traits and uses carrot-and-stick control; Theory Y assumes self-motivated employees who thrive under delegation and responsibility.,C12.1f17; C12.2f19; C12.2f26; C12.2f30; C12.2f31,,,
C12.2-26,YES,Pygmalion Effect: higher expectations lead to improved employee performance.,C11.4f20; C11.4f22,,C11.4,yes
C12.2-27,YES,"McGregor's Theory X holds pessimistic/negative assumptions about workers, whereas Theory Y holds optimistic/positive assumptions.",C12.2f19; C12.2f26; C12.2f30; C12.2f31,,,yes
C12.2-28,YES,Extrinsic motivation / Hygiene factor (fringe benefits and sales-target e-vouchers are classified as Hygiene factors in Herzberg's Two-Factor Theory).,C12.1f2; C12.2f4; C12.2f27; C12.2f33,,,yes
C12.2-29,YES,Vroom's Expectancy Theory: M = E1 (Expectancy: effort -> performance) x E2 (Instrumentality: performance -> outcome) x V (Valence: value of reward); Force = E1 x sum(E2 x V).,C12.2f11; C12.2f25; C12.2f28; C12.2f36,,,
C12.2-31,YES,Victor H. Vroom's (1964) Expectancy Theory: Motivation = Expectancy x Instrumentality x Valence.,C12.2f11; C12.2f25; C12.2f28; C12.2f36,,,
C12.2-32,YES,Theory X views average employees as inherently lazy and avoiding work.,C12.2f19; C12.2f26; C12.2f30,,,
C12.2-33,YES,"Alderfer's ERG maps Existence = Physiological+Safety, Relatedness = Social+external Esteem, Growth = internal Esteem+Self-actualisation; frustration-regression shifts focus to lower needs when higher needs are blocked.",C12.2f2; C12.2f3; C12.2f17; C12.2f32,,,yes
C12.2-34,YES,Relatedness need (corresponding to Maslow's social / interpersonal belongingness and external esteem needs).,C12.2f2; C12.2f32,,,yes
C12.2-36,YES,Hedonism: behaviour is motivated by seeking pleasure/comfort and avoiding pain/discomfort.,C12.2f29; C12.2f37,,,
C12.2-37,YES,Hedonism in OB means individuals seek pleasure or comfort and avoid pain or discomfort.,C12.2f29; C12.2f37,,,yes
C12.2-38,YES,Individuals seek pleasure and comfort while avoiding pain and discomfort.,C12.2f29; C12.2f37,,,yes
C12.2-39,YES,Pygmalion Effect: performing better when a boss/manager holds high expectations.,C11.4f20; C11.4f22,,C11.4,yes
C12.2-40,YES,"Pygmalion Effect (self-fulfilling prophecy where high manager expectations, mentorship, and trust elevate performance).",C11.4f20; C11.4f22; C11.4f23,,C11.4,yes
C12.2-41,YES,"Esteem needs (recognition, achievement, status) distinguished from Self-actualisation (potential/growth) in C12.2f16 and C12.2f34.",C12.2f1; C12.2f16; C12.2f34,,,yes
C12.2-42,YES,"McGregor's Theory X (1957 article / 1960 book The Human Side of Enterprise): workers are inherently lazy, dislike/avoid work and responsibility, prefer direction, and need coercion/control.",C12.2f19; C12.2f26; C12.2f30,,,yes
C12.2-43,YES,McGregor (Maslow's student) linked Theory X to lower-order Maslow needs (coercion/security) and Theory Y to higher-order Maslow needs (esteem/self-actualisation).,C12.2f1; C12.2f19; C12.2f26; C12.2f30; C12.2f31,,,
C12.2-44,YES,Victor H. Vroom's (1964) Expectancy Theory: Motivation = Expectancy (effort -> performance) x Instrumentality (performance -> outcome) x Valence (value of outcome).,C12.2f11; C12.2f25; C12.2f28; C12.2f36,,,yes
C12.3-1,YES,Pygmalion Effect (higher manager expectations lead to higher employee performance).,C11.4f20; C11.4f22,,C11.4,yes
C12.3-2,YES,Pygmalion Effect: self-fulfilling prophecy where high manager expectations raise employee performance.,C11.4f20; C11.4f22,,C11.4,
C12.3-4,YES,Attitude & behaviour case: peer influence and group norms shift employee attitudes via conformity (Pfeffer & Salancik social-information-processing approach) and affect behaviour via behavioral intentions.,C12.3f1; C12.3f2; C12.3f8; C12.3f11; C12.3f18,,,
C12.4-1,YES,Pygmalion Effect: high manager expectations raise employee performance.,C11.4f20; C11.4f22,,C11.4,
C12.4-2,YES,"Pygmalion Effect: when a manager has high expectations of an employee, the employee performs correspondingly well.",C11.4f20; C11.4f22,,C11.4,yes
C12.4-3,YES,Pygmalion Effect: high managerial expectations and challenging goals elevate employee motivation and performance.,C11.4f20; C11.4f22,,C11.4,yes
C13.1-1,YES,"American Society for Training and Development (ASTD, founded 1943) was renamed Association for Talent Development (ATD) on 6 May 2014; ASTD research showed 41% vs 12% 1-year turnover intent under poor vs strong training.",C13.1f8; C13.1f9; C13.1f19; C13.1f21,,,
C13.1-4,YES,Core function of HRD is Training and Development (whereas recruitment and salary administration belong to general HRM); printed answer 'Recruitment and Training' is wrong.,C13.1f10; C13.1f11; C13.1f20,,,no
C13.1-5,YES,"ASTD (American Society for Training and Development, founded 1943) rebranded to ATD (Association for Talent Development) on 6 May 2014.",C13.1f19; C13.1f21,,,
C13.1-6,YES,"Association for Talent Development (ATD), renamed on 6 May 2014.",C13.1f19; C13.1f21,,,yes
C13.2-1,YES,"ASTD (American Society for Training and Development), rebranded as ATD (Association for Talent Development) on 6 May 2014.",C13.1f8; C13.1f9; C13.1f19; C13.1f21,,C13.1,
C13.7-1,YES,Indian Institute of Skills (IIS) Kanpur (approved under MSDE alongside Mumbai and Ahmedabad; NSTI campus) is off-the-job institutional skill training (note C13.7f19 flags MSDE PPP status for Kanpur vs Tata-run Mumbai/Ahmedabad).,C13.7f18; C13.7f19; C13.7f24; C13.7f25,,,
C13.7-2,YES,"Government skill development schemes under MSDE/NSDC include Skill India Mission, PMKVY 4.0 (STT, Special Projects, RPL), and India Skills Competition.",C13.7f23; C13.7f24; C13.7f26,,,
C13.7-3,PARTLY,"Covers Skill India Mission, PMKVY 4.0 (STT, Special Projects, RPL), NSDC, IIS, and India Skills Competition, but omits other flagship MSDE training schemes frequently tested under Skill India: Jan Shikshan Sansthan (JSS), National Apprenticeship Promotion Scheme (NAPS), Craftsmen Training Scheme (CTS/ITIs), NCVET, and Skill India Digital Hub (SIDH).",C13.7f23; C13.7f24; C13.7f26,"Other flagship MSDE schemes under Skill India Mission: JSS, NAPS (Rs 1500/month DBT stipend), CTS via ITIs, NCVET regulator, and SIDH portal",,
C14.2-2,YES,Understudy method (also called Attachment method): OJT where a designated heir-apparent works alongside a senior to learn their duties as a replacement.,C14.2f18; C14.4f1; C14.4f2; C14.4f19,,,yes
C14.2-3,YES,Attachment method is treated as synonymous with the Understudy method in CAIIB recall (preparing a subordinate to replace a superior).,C14.2f18; C14.4f2; C14.4f19,,,
C14.2-4,YES,"Job Instruction Technique (JIT) follows 4 steps: prepare, present, try out, and follow up; Programmed Instruction delivers self-paced sequential branching units.",C14.2f13; C14.2f19,,,
C14.2-5,YES,"Mentoring pairs a senior/experienced guide with a mentee for long-term job and career guidance (distinct from Coaching, which focuses on short-term task performance).",C14.2f20; C14.4f15,,,
C14.2-7,YES,Understudy method (also called Attachment method).,C14.2f18; C14.4f2; C14.4f19,,,yes
C14.2-8,YES,Understudy / Attachment method.,C14.2f18; C14.4f2; C14.4f19,,,yes
C14.2-10,YES,Understudy method (also called Attachment method).,C14.2f18; C14.4f2; C14.4f19,,,yes
C14.2-11,YES,Committee Assignment is an OJT group problem-solving method where a committee of employees tackles an organisational problem (contrasted with individual Special Project).,C14.2f21; C14.4f18; C14.4f19,,,yes
C14.2-12,YES,"OJT methods include coaching, understudy/attachment, position rotation, special projects, committee assignment, apprenticeship, JIT, and onboarding/induction orientation.",C14.2f19; C14.2f21; C14.4f1; C14.4f10; C14.4f19,,,
C14.2-13,YES,Understudy method (CAIIB recall treats Understudy and Attachment method as synonymous for preparing a replacement).,C14.2f18; C14.4f2; C14.4f19,,,yes
C14.3-1,YES,"Reverse Mentoring pairs a younger, tech-savvy junior employee as mentor to a senior executive to share digital/AI skills and modern workplace perspectives.",C14.3f19; C14.3f21,,,yes
C14.3-2,YES,Augmented learning uses AR/VR technology to simulate interactive real-life training scenarios.,C14.3f17; C14.3f20; C14.13f5,,,
C14.3-3,YES,Augmented learning (using AR/VR to create interactive real-life training situations).,C14.3f17; C14.3f20; C14.13f5,,,yes
C14.3-4,YES,"Reverse Mentoring: younger, tech-savvy junior staff mentor senior executives on new technologies such as AI and digital tools.",C14.3f19; C14.3f21,,,yes
C14.3-6,PARTLY,"Covers Skill India Mission, PMKVY 4.0, NSDC, IIS, and India Skills Competition under C13.7, but omits other major MSDE training schemes (JSS, NAPS, CTS/ITIs, NCVET, SIDH).",C13.7f23; C13.7f24; C13.7f26,"Other flagship MSDE schemes under Skill India Mission: JSS, NAPS (Rs 1500/month DBT stipend), CTS via ITIs, NCVET regulator, and SIDH portal",C13.7,
C14.4-1,YES,"Induction (orientation/pre-job) training introduces newly appointed employees to organisational policies, culture, rules, and job expectations during onboarding.",C14.4f9; C14.4f10; C14.4f11; C14.4f19; C14.4f20,,,
C14.4-2,YES,"Indian Institute of Skills (IIS) Kanpur (MSDE, alongside Mumbai and Ahmedabad) represents off-the-job institutional skill training.",C13.7f18; C13.7f24; C13.7f25,,C13.7,yes
C14.4-3,YES,"Induction (orientation) training introduces new hires during onboarding to organisational policies, culture, values, and job role.",C14.4f9; C14.4f10; C14.4f11; C14.4f19; C14.4f20,,,yes
C14.13-1,YES,"Cohort effect: a common characteristic (such as age/generation, era, religion, or nationality) shared by members of a group that shapes their traits and behaviour.",C14.13f7; C14.13f16,,,yes
C14.13-2,YES,"Cohort effect: shared group characteristic (age, generation/era, religion, nationality) shaping group behaviour and learning preferences.",C14.13f7; C14.13f16,,,
C14.13-3,YES,Reverse Mentoring: a junior/younger tech-savvy employee trains or mentors a senior employee.,C14.3f19; C14.3f21,,C14.3,yes
```


## 3. New Facts for PARTLY / NO Questions


```csv
syllabus_id,point,kind,source,quote,other_version,trap
C13.7,"Under the Skill India Mission (SIM), MSDE delivers training through four core schemes: Pradhan Mantri Kaushal Vikas Yojana (PMKVY), Jan Shikshan Sansthan (JSS), National Apprenticeship Promotion Scheme (NAPS, providing up to Rs 1,500/month stipend support via DBT), and Craftsmen Training Scheme (CTS) through ITIs; NCVET acts as the overarching TVET regulator and Skill India Digital Hub (SIDH) is the unified digital skilling platform.",scheme,https://www.pib.gov.in/PressReleasePage.aspx?PRID=2357108,"Under the Government of India's Skill India Mission (SIM), MSDE delivers skill, re- skill and up-skill training through an extensive network of skill development centres under various schemes, viz. Pradhan Mantri Kaushal Vikas Yojana (PMKVY), Jan Shikshan Sansthan (JSS), National Apprenticeship Promotion Scheme (NAPS) and Craftsmen Training Scheme (CTS) through Industrial Training Institutes (ITIs)","NAPS provides stipend support up to Rs 1500/- per month through Direct Benefit Transfer (DBT); NCVET is the overarching TVET regulator; SIDH integrates skilling, education, employment, and entrepreneurship.","Assuming PMKVY is the only Skill India scheme or forgetting JSS, NAPS, and CTS (ITIs)."
```