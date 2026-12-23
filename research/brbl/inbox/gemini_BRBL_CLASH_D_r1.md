# BRBL_CLASH_D r1 — Audit of Module D Facts (as of 31 December 2026)

## Rows read per file
- `facts_D1.csv`: 155 rows read (all rows seen to the last row)
- `facts_D2.csv`: 164 rows read (all rows seen to the last row)
- `facts_D3.csv`: 160 rows read (all rows seen to the last row)
- `facts_D4.csv`: 167 rows read (all rows seen to the last row)
- `facts_D5.csv`: 101 rows read (all rows seen to the last row)
- **Total rows read:** 747

## Counts per kind
- **CLASH:** 1
- **OLD:** 5
- **MORE THAN THE QUOTE:** 4
- **WRONG:** 3
- **WEAK SOURCE:** 13
- **SAME:** 89
- **Total findings:** 115

```csv
kind,fid,clash_with,what_is_wrong,correct_point,source,quote,sure
CLASH,D28.6f2,D28.6f1,"States that an investigating police officer under Sec 17 (which includes Inspector, ACP, and DSP) may inspect bankers' books, omitting the Proviso to Sec 18 that bars any officer below Superintendent of Police unless specially authorised.","Inspecting bankers' books under Sec 18 PC Act requires an officer of or above the rank of Superintendent of Police, or an officer specially authorised by SP or above.",prevention_of_corruption_act_1988.txt Sec 18 Proviso,exercised by a police officer below the rank of a Superintendent of Police,high
WRONG,D28.5f2,,"Point text is corrupted mid-sentence ('...without No police officer shall conduct any enquiry or inquiry or investigation into any offence of Central/State Government...'), deleting the key requirement 'previous approval'.","Under Sec 17A(1) PC Act 1988, no police officer may conduct any enquiry or investigation into a public servant's official recommendation or decision without the previous approval of the Union/State Government or appointing authority (decision within 3 months, extendable by 1 month).",prevention_of_corruption_act_1988.txt Sec 17A(1),"discharge of his official functions or duties, without the previous approval",high
WRONG,D27.9f3,,"Wrongly claims the IT Act, 2000 amended the Negotiable Instruments Act, 1881 (Sec 6) via its Second/Fourth Schedules; IT Act 2000 originally amended IPC, Indian Evidence Act, Bankers' Books Evidence Act, and RBI Act, whereas NI Act Sec 6 was amended by the NI (Amendment and Miscellaneous Provisions) Act, 2002.","IT Act, 2000 originally amended the IPC, Indian Evidence Act 1872, Bankers' Books Evidence Act 1891, and RBI Act 1934; electronic/truncated cheques were introduced in NI Act Sec 6 by the NI (Amendment and Miscellaneous Provisions) Act, 2002.",it_act_2000.txt Preamble,"further to amend the Indian Penal Code, the Indian Evidence Act, 1872",high
WRONG,D22.12f2,,"States unqualifiedly that a director's office vacates automatically on incurring any Sec 164 disqualification, omitting the 2017 Amendment proviso to Sec 167(1)(a) under which a Sec 164(2) disqualification vacates office in all companies EXCEPT the defaulting company.","Under Sec 167(1)(a) and its proviso (Companies Amendment Act 2017), incurring a Sec 164 disqualification vacates office automatically, except that for a Sec 164(2) default office vacates in all companies other than the company in default.","Companies Act, 2013 Sec 167(1)(a) Proviso (Act 1 of 2018)","office of the director shall become vacant in all the companies, other than the company",high
OLD,D17.4f3,,Quote reproduces the repealed pre-2017 wording ('total share capital') of Sec 2(6) Explanation instead of the amended wording ('total voting power') in force since 7 May 2018.,"Under Sec 2(6) Explanation as substituted by Companies (Amendment) Act, 2017 (w.e.f. 7 May 2018), significant influence means control of at least 20% of total voting power or control of/participation in business decisions under an agreement.",companies_act_2013.txt Sec 2(6) Explanation footnote,"The Explanation subs. by Act 1 of 2018, s. 2 (w.e.f. 7-5-2018)",high
OLD,D26.4f2,D26.3f8,Embeds a raw draft warning ('PRE-DPDP TEXT ON IK') and quotes the repealed pre-13 Nov 2025 text of RTI Act Sec 8(1)(j) instead of the substituted blanket personal-information exemption in force on 31 Dec 2026.,"Effective 13 November 2025 (DPDP Act 2023 Sec 44(3), G.S.R. 843(E)), RTI Act Sec 8(1)(j) exempts 'information which relates to personal information' without the old public-activity/unwarranted-invasion qualifier.","DPDP Act, 2023 Sec 44(3) & Notification G.S.R. 843(E) dt 13.11.2025","substituted, namely, information which relates to personal information",high
OLD,D27.7f2,,"Quotes the repealed pre-2008 text of IT Act Sec 80(1) ('Deputy Superintendent of Police') even though the IT (Amendment) Act, 2008 replaced DSP with Inspector.","Under Sec 80(1) IT Act, 2000 as amended in 2008, any police officer not below the rank of Inspector (or authorised Central/State officer) may enter any public place and search/arrest without warrant.","IT Act, 2000 Sec 80(1) (as amended by Act 10 of 2009)","police officer, not below the rank of Inspector, or any other officer",high
OLD,D28.3f5,D28.3f11,Embeds a raw draft warning ('WARNING (STALE IK TEXT)') and quotes the repealed pre-2014 penalty ('not less than one year but which may extend to seven years') for Sec 13(2) PC Act.,"Under Sec 13(2) PC Act, 1988 as amended by the Lokpal and Lokayuktas Act, 2013 (w.e.f. 16 Jan 2014), criminal misconduct carries imprisonment of 4 to 10 years plus fine.","PC Act, 1988 Sec 13(2) (as amended by Lokpal Act, 2013)",not be less than four years but which may extend to ten years,high
OLD,D28.7f2,D28.7f1,"Presents 'CrPC 1973 powers' as current procedural law without noting that CrPC 1973 was repealed and replaced by the Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 w.e.f. 1 July 2024.","High Court exercises all applicable powers of appeal and revision under CrPC 1973 (now BNSS, 2023 w.e.f. 1 July 2024) over cases tried by a Special Judge.","prevention_of_corruption_act_1988.txt Sec 27 (r/w BNSS, 2023)",all the powers of appeal and revision conferred by the Code of Criminal Procedure,high
MORE THAN THE QUOTE,D28.1f3,,"Point defines 'undue advantage' under Sec 2(d) PC Act 1988, but its quote ('public duty means a duty in the discharge of which the State') is from Sec 2(b) and does not support Sec 2(d).","Replace quote with the verbatim text of Sec 2(d) PC Act, 1988 defining 'undue advantage'.",prevention_of_corruption_act_1988.txt Sec 2(d),"undue advantage means any gratification whatever, other than legal remuneration",high
MORE THAN THE QUOTE,D24.2f2,,"Point states Sec 59 TPA 1882 registration and 2-witness attestation requirements for mortgages >= Rs 100, but its quote ('deposit of title-deeds.— Where a person in any of the following towns') is from Sec 58(f) because Sec 59 is missing from local transfer_of_property_act_1882.txt.",Cite the complete India Code bare Act text of Sec 59 TPA 1882 supporting registration and attestation by at least two witnesses.,"Transfer of Property Act, 1882 Sec 59 (India Code)",registered instrument signed by the mortgagor and attested by at least two witnesses,high
MORE THAN THE QUOTE,D24.6f5,,"Point states Sec 107 TPA 1882 compulsory registration rule for leases from year to year or >1 year, but its quote ('shall be deemed to be a lease from year to year') is from Sec 106(1) because Sec 107 is missing from local transfer_of_property_act_1882.txt.",Cite the complete India Code bare Act text of Sec 107 TPA 1882 supporting compulsory registration.,"Transfer of Property Act, 1882 Sec 107 (India Code)","term exceeding one year, or reserving a yearly rent, can be made only",high
MORE THAN THE QUOTE,D17.3f2,,"Point states that the Rs 1 lakh minimum paid-up capital requirement was omitted by Act 21 of 2015 w.e.f. 29 May 2015, but its quote ('having a minimum paid-up share capital') does not support the omission or effective date.","Cite Companies (Amendment) Act, 2015 (Act 21 of 2015), Sec 2(i) omitting the words 'of one lakh rupees or such higher paid-up share capital' from Sec 2(68).","Companies (Amendment) Act, 2015 Sec 2(i) (Act 21 of 2015)",words of one lakh rupees or such higher paid-up share capital shall be omitted,high
WEAK SOURCE,D16.2f5,,Cites student study site lawteacher.net for the landmark House of Lords precedent Salomon v. A Salomon & Co Ltd.,"Cite the official law report [1897] AC 22 (HL) / [1896] UKHL 1 directly alongside Companies Act, 2013 Sec 9.","Salomon v. A Salomon & Co Ltd [1897] AC 22 (HL); Companies Act, 2013 Sec 9",,high
WEAK SOURCE,D17.3f8,D17.3f1,Cites news blog india-briefing.com for MCA's 1 Dec 2025 small company threshold revision.,"Cite Official Gazette Notification G.S.R. 880(E) dated 01.12.2025 (Companies (Specification of Definition Details) Amendment Rules, 2025, Rule 2(1)(t)).","MCA Notification G.S.R. 880(E) dt 01.12.2025, Rule 2(1)(t) r/w Sec 2(85)",,high
WEAK SOURCE,D17.3f9,,Cites private portal ca2013.com PDF for Rule 6(1) OPC voluntary conversion.,"Cite Official Gazette Notification G.S.R. 91(E) dated 01.02.2021 (Companies (Incorporation) Second Amendment Rules, 2021, Rule 6(1)).","MCA Notification G.S.R. 91(E) dt 01.02.2021, Rule 6(1)",,high
WEAK SOURCE,D17.3f10,,Cites private portal taxguru.in for Rule 6(4) OPC conversion approval by Registrar.,"Cite Official Gazette Notification G.S.R. 91(E) dated 01.02.2021 (Companies (Incorporation) Second Amendment Rules, 2021, Rule 6(4)).","MCA Notification G.S.R. 91(E) dt 01.02.2021, Rule 6(4)",,high
WEAK SOURCE,D20.4f4,,Cites commercial compliance blog enterslice.com for Sec 88(5) register of members penalty.,"Cite Companies Act, 2013 Sec 88(5) as amended by Companies (Amendment) Act, 2020 (Act 29 of 2020).","Companies Act, 2013 Sec 88(5) (as amended by Act 29 of 2020)",,high
WEAK SOURCE,D22.1f7,,Cites private portal ca2013.com for Rule 3 woman director thresholds.,"Cite Companies (Appointment and Qualification of Directors) Rules, 2014, Rule 3 (MCA Official Gazette).","Companies (Appointment and Qualification of Directors) Rules, 2014, Rule 3",,high
WEAK SOURCE,D22.11f3,,Cites commercial compliance blog enterslice.com for Sec 165(6) directorship cap penalty.,"Cite Companies Act, 2013 Sec 165(6) as amended by Companies (Amendment) Act, 2020 (Act 29 of 2020).","Companies Act, 2013 Sec 165(6) (as amended by Act 29 of 2020)",,high
WEAK SOURCE,D22.15f2,,Cites private firm blog csavilsalins.com for Sec 185(2)-(4) loans to director-interested entities.,"Cite Companies Act, 2013 Sec 185(2)–(4) as substituted by Companies (Amendment) Act, 2017 (Act 1 of 2018).","Companies Act, 2013 Sec 185(2)–(4) (as amended by Act 1 of 2018)",,high
WEAK SOURCE,D22.16f3,,Cites private portal ca2013.com for Sec 184(4) failure to disclose interest penalty.,"Cite Companies Act, 2013 Sec 184(4) as amended by Companies (Amendment) Act, 2020 (Act 29 of 2020).","Companies Act, 2013 Sec 184(4) (as amended by Act 29 of 2020)",,high
WEAK SOURCE,D22.16f5,,Cites private portal ca2013.com for Sec 188(5) unauthorised related party transaction penalty.,"Cite Companies Act, 2013 Sec 188(5) as amended by Companies (Amendment) Act, 2020 (Act 29 of 2020).","Companies Act, 2013 Sec 188(5) (as amended by Act 29 of 2020)",,high
WEAK SOURCE,D23.3f5,,Cites commercial blog complykart.com for NRI/foreign national partner and FDI rules in Indian LLPs.,"Cite LLP Act, 2008 Sec 5 & Sec 7 read with FEMA (Non-Debt Instruments) Rules, 2019, Schedule I / Para 3.2.","LLP Act, 2008 Sec 5 & 7; FEMA (Non-Debt Instruments) Rules, 2019",,high
WEAK SOURCE,D24.3f8,,Cites law blog writinglaw.com for Sec 59 TPA 1882 exemption of equitable mortgage from registration.,"Cite Transfer of Property Act, 1882, Sec 59 directly from India Code.","Transfer of Property Act, 1882 Sec 59 (India Code)",,high
WEAK SOURCE,D26.3f8,,Cites law-firm blog sansalegal.com for DPDP Act 2023 amendment to RTI Act Sec 8(1)(j).,"Cite Digital Personal Data Protection Act, 2023 Sec 44(3) and Gazette Notification G.S.R. 843(E) dated 13.11.2025.","DPDP Act, 2023 Sec 44(3); Gazette Notification G.S.R. 843(E) dt 13.11.2025",,high
SAME,D1.2f25,D6.1f3,Both state that a minor may act as an agent binding the principal to third parties but is not personally responsible to the principal (Sec 184 ICA 1872).,Keep one row and cross-reference.,contract_act_1872.txt Sec 184,,high
SAME,D2.1f5,D3.1f5,"Both compare Contract of Indemnity (2 parties, primary liability) with Contract of Guarantee (3 parties, secondary liability).",Keep one row.,contract_act_1872.txt Sec 124 vs 126,,high
SAME,D2.2f1,D3.14f1; D3.14f3,All three state the Sec 145 implied promise by the principal debtor to indemnify the surety.,Keep one row (D3.14f1).,contract_act_1872.txt Sec 145,,high
SAME,D3.6f1,D3.16f2,Both state that the surety's death revokes a continuing guarantee for future transactions absent a contract to the contrary (Sec 131).,Keep one row.,contract_act_1872.txt Sec 131,,high
SAME,D3.9f3,D3.9f1,Repeats Sec 137 rule that mere forbearance by the creditor to sue does not discharge the surety.,Keep D3.9f1 and drop duplicate D3.9f3 (and D3.9f4).,contract_act_1872.txt Sec 137,,high
SAME,D3.10f3,D3.10f1,Repeats Sec 138 rule that releasing one co-surety does not discharge the remaining co-sureties.,Keep D3.10f1.,contract_act_1872.txt Sec 138,,high
SAME,D3.10f4,D3.10f2,Repeats Sec 138 rule that release by creditor does not free the released co-surety from contributing to other co-sureties.,Keep D3.10f2.,contract_act_1872.txt Sec 138,,high
SAME,D3.11f3,D3.11f1,Repeats Sec 140 rule that a surety who pays/performs all he is liable for on default is invested with all creditor rights against the principal debtor.,Keep D3.11f1.,contract_act_1872.txt Sec 140,,high
SAME,D3.11f4,D3.12f1,Both state Sec 141 rule that the surety is entitled to the benefit of every security held by the creditor at the time of guarantee.,Merge into one row.,contract_act_1872.txt Sec 141,,high
SAME,D3.11f5,D3.12f2,"Both state Sec 141 rule that if the creditor loses or parts with security without surety consent, the surety is discharged to the extent of the security's value.",Keep one row.,contract_act_1872.txt Sec 141,,high
SAME,D3.14f4,D3.14f2,"Repeats Sec 145 rule that a surety may recover only sums rightfully paid, not sums paid wrongfully.",Keep D3.14f2.,contract_act_1872.txt Sec 145,,high
SAME,D4.3f3,D4.3f1,Repeats Sec 150 rule that a bailor must disclose known faults materially interfering with use or exposing bailee to extraordinary risks.,Keep D4.3f1.,contract_act_1872.txt Sec 150,,high
SAME,D4.3f4,D4.3f2,Repeats Sec 150 rule that a bailor for hire is liable for damage from faults whether or not he knew of them.,Keep D4.3f2.,contract_act_1872.txt Sec 150,,high
SAME,D10.2f6,D14.3f3; D14.3f1,All state Sec 41(a) compulsory dissolution when all partners (or all except one) are adjudicated insolvent.,Keep D14.3f1.,partnership_act_1932.txt Sec 41(a),,high
SAME,D10.4f2,D23.2f1,Both state Sec 3(1)-(2) LLP Act that an LLP is a body corporate and separate legal entity with perpetual succession.,Keep one row.,llp_act_2008.txt Sec 3(1)-(2),,high
SAME,D10.4f4,D23.3f1; D23.3f3; D23.3f4,Four rows repeat the Sec 7(1) LLP rule requiring at least 2 individual designated partners with at least 1 resident in India (>=120 days).,Keep one row.,llp_act_2008.txt Sec 7(1),,high
SAME,D11.1f3,D11.1f1,Repeats Sec 9 general duty to carry on business to greatest common advantage and be just and faithful.,Keep D11.1f1.,partnership_act_1932.txt Sec 9,,high
SAME,D11.1f4,D11.1f2,Repeats Sec 9 duty to render true accounts and full information to any partner or legal representative.,Keep D11.1f2.,partnership_act_1932.txt Sec 9,,high
SAME,D11.2f2,D11.2f1,Repeats Sec 10 duty of every partner to indemnify the firm for loss caused by his fraud.,Keep D11.2f1.,partnership_act_1932.txt Sec 10,,high
SAME,D11.3f3,D11.3f1,Repeats Sec 11(1) rule that mutual rights/duties are determined by contract and varied by consent of all partners.,Keep D11.3f1.,partnership_act_1932.txt Sec 11(1),,high
SAME,D11.3f4,D11.3f2,Repeats Sec 11(2) exception allowing restraint on a partner from carrying on other business while a partner.,Keep D11.3f2.,partnership_act_1932.txt Sec 11(2),,high
SAME,D11.8f3,D11.4f2,Repeats Sec 12(c) majority rule for ordinary differences vs unanimous consent for changing business nature.,Keep D11.4f2.,partnership_act_1932.txt Sec 12(c),,high
SAME,D11.8f4,D11.5f2; D11.5f3; D11.5f4,"Repeats Sec 13(b)-(d) equal profit/loss sharing, interest on capital only out of profits, and 6% p.a. on advances.",Keep D11.5f2-f4.,partnership_act_1932.txt Sec 13(b)-(d),,high
SAME,D11.7f3,D11.7f1,Repeats Sec 16(a) duty to account for personal profits from firm transactions/property/name.,Keep D11.7f1.,partnership_act_1932.txt Sec 16(a),,high
SAME,D11.7f4,D11.7f2,Repeats Sec 16(b) duty to account for profits of a competing business of the same nature.,Keep D11.7f2.,partnership_act_1932.txt Sec 16(b),,high
SAME,D11.8f5,D11.8f1; D11.8f2,"Repeats Sec 17(a)-(c) continuation of mutual rights/duties after constitution change, fixed-term expiry, or extra undertakings.",Keep D11.8f1-f2.,partnership_act_1932.txt Sec 17(a)-(c),,high
SAME,D12.1f3,D12.1f1,Repeats Sec 18 rule that every partner is an agent of the firm for its business.,Keep D12.1f1.,partnership_act_1932.txt Sec 18,,high
SAME,D12.3f3,D12.3f1,D12.3f3 and D12.3f4 repeat D12.3f1 and D12.3f2 on Sec 20 extension/restriction of implied authority.,Keep D12.3f1-f2.,partnership_act_1932.txt Sec 20,,high
SAME,D12.4f2,D12.4f1,D12.4f2 and D12.4f3 repeat D12.4f1 on Sec 21 emergency authority of a partner.,Keep D12.4f1.,partnership_act_1932.txt Sec 21,,high
SAME,D12.5f2,D12.5f1,D12.5f2 and D12.5f3 split and repeat D12.5f1 on Sec 22 mode of doing act to bind firm.,Keep D12.5f1.,partnership_act_1932.txt Sec 22,,high
SAME,D12.6f3,D12.6f1,D12.6f3 and D12.6f4 repeat D12.6f1 on Sec 25 joint and several liability of partners.,Keep D12.6f1.,partnership_act_1932.txt Sec 25,,high
SAME,D12.7f2,D12.7f1,D12.7f2 and D12.7f3 split and repeat D12.7f1 on Sec 26 firm liability for partner's wrongful acts.,Keep D12.7f1.,partnership_act_1932.txt Sec 26,,high
SAME,D12.8f3,D12.8f1,Repeats Sec 27(a) firm liability for misapplication by partner acting within apparent authority.,Keep D12.8f1.,partnership_act_1932.txt Sec 27(a),,high
SAME,D12.8f4,D12.8f2,Repeats Sec 27(b) firm liability for misapplication of money/property in firm custody.,Keep D12.8f2.,partnership_act_1932.txt Sec 27(b),,high
SAME,D12.9f3,D12.9f1,Repeats Sec 28(1) partner by holding out.,Keep D12.9f1.,partnership_act_1932.txt Sec 28(1),,high
SAME,D12.9f5,D12.9f2,Repeats Sec 28(2) deceased partner name exception.,Keep D12.9f2.,partnership_act_1932.txt Sec 28(2),,high
SAME,D12.9f6,D13.4f5,Both state Sec 35 rule that a deceased partner's estate is not liable for firm acts done after death.,Keep one row.,partnership_act_1932.txt Sec 35,,high
SAME,D12.10f3,D12.10f1,D12.10f3 and D12.10f4 repeat D12.10f1 on Sec 29(1) transferee rights during firm continuance.,Keep D12.10f1.,partnership_act_1932.txt Sec 29(1),,high
SAME,D12.10f5,D12.10f2,Repeats Sec 29(2) transferee rights on dissolution.,Keep D12.10f2.,partnership_act_1932.txt Sec 29(2),,high
SAME,D13.4f3,D13.4f1,Repeats Sec 34(1) cessation of insolvent partner on date of adjudication order.,Keep D13.4f1.,partnership_act_1932.txt Sec 34(1),,high
SAME,D13.4f4,D13.4f2,Repeats Sec 34(2) non-liability of insolvent's estate for post-adjudication acts.,Keep D13.4f2.,partnership_act_1932.txt Sec 34(2),,high
SAME,D14.2f2,D14.2f1,D14.2f2 and D14.2f3 split and repeat D14.2f1 on Sec 40 dissolution by agreement.,Keep D14.2f1.,partnership_act_1932.txt Sec 40,,high
SAME,D14.3f4,D14.3f1,"D14.3f3, D14.3f4, and D14.3f5 repeat D14.3f1 and D14.3f2 on Sec 41 compulsory dissolution.",Keep D14.3f1-f2.,partnership_act_1932.txt Sec 41,,high
SAME,D14.4f2,D14.4f1,D14.4f2 and D14.4f3 split and repeat D14.4f1 on Sec 42 dissolution on contingencies.,Keep D14.4f1.,partnership_act_1932.txt Sec 42,,high
SAME,D16.3f1,D10.1f5; D10.1f9,Repeats Sec 464(1) statutory cap of 100 and Rule 10 cap of 50 partners.,Keep D10.1f5/f9 or D16.3f1.,companies_act_2013.txt Sec 464(1),,high
SAME,D16.3f2,D10.1f6; D10.1f7,Repeats Sec 464(2) exemption for HUF and professional associations.,Keep one set.,companies_act_2013.txt Sec 464(2),,high
SAME,D17.3f8,D17.3f1,Repeats the 1 Dec 2025 Small Company thresholds (paid-up capital <= Rs 10 cr and turnover <= Rs 100 cr).,Keep D17.3f1 (primary Gazette source) and drop D17.3f8.,MCA Notification G.S.R. 880(E) dt 01.12.2025,,high
SAME,D17.4f4,D20.2f1; D20.2f4,Three rows repeat Sec 19(1) prohibition on a subsidiary holding shares in its holding company.,Keep one row (with the 3 exceptions).,companies_act_2013.txt Sec 19(1),,high
SAME,D18.4f3,D18.2f1,Exact duplicate stating AoA contain regulations for internal management of the company (Sec 5(1)).,Keep D18.2f1.,companies_act_2013.txt Sec 5(1),,high
SAME,D18.4f4,D18.2f3; D19.2f1,Three rows repeat Sec 6 overriding effect of the Companies Act over repugnant MoA/AoA provisions.,Keep one row.,companies_act_2013.txt Sec 6,,high
SAME,D19.3f3,D19.3f1; D19.4f2,Three rows repeat Sec 399(1)(a) electronic inspection of RoC documents.,Keep one row.,companies_act_2013.txt Sec 399(1)(a),,high
SAME,D20.2f2,D20.1f1; D20.1f2,D20.2f2 and D20.2f3 repeat D20.1f1 and D20.1f2 on Sec 2(55) definition of member.,Keep D20.1f1-f2.,companies_act_2013.txt Sec 2(55),,high
SAME,D20.3f2,D20.3f1,Repeats Sec 56(1) 60-day delivery of stamped share transfer instrument.,Keep D20.3f1.,companies_act_2013.txt Sec 56(1),,high
SAME,D20.4f2,D20.4f1,Repeats Sec 88(1)(a) register of members separated by equity and preference share classes.,Keep D20.4f1.,companies_act_2013.txt Sec 88(1),,high
SAME,D20.5f3,D20.5f1,Repeats Sec 94(1) rule allowing registers to be kept where >1/10th of members reside by Special Resolution.,Keep D20.5f3.,companies_act_2013.txt Sec 94(1),,high
SAME,D20.5f4,D20.5f2,Both state Sec 94(2) free inspection of register of members by members.,Merge into one row.,companies_act_2013.txt Sec 94(2),,high
SAME,D21.1f5,D21.1f1,Repeats Sec 31(1) 1-year validity of a Shelf Prospectus.,Keep D21.1f5.,companies_act_2013.txt Sec 31(1),,high
SAME,D21.2f3,D21.2f1,Repeats Sec 34 criminal liability under Sec 447 for misleading prospectus.,Keep D21.2f3.,companies_act_2013.txt Sec 34,,high
SAME,D22.4f2,D22.4f1,Repeats Sec 160(1) 14-day notice and Rs 1 lakh deposit for non-retiring director candidate.,Keep D22.4f1.,companies_act_2013.txt Sec 160(1),,high
SAME,D22.5f2,D22.5f1,D22.5f2 and D22.5f3 split and repeat D22.5f1 on Sec 161(1) additional director.,Keep D22.5f1 (with earlier-of-AGM-or-last-date).,companies_act_2013.txt Sec 161(1),,high
SAME,D22.6f2,D22.6f1,D22.6f2 repeats D22.6f1 on Sec 161(4) casual vacancy appointment by Board.,Keep D22.6f1.,companies_act_2013.txt Sec 161(4),,high
SAME,D22.8f2,D22.8f1,Repeats Sec 152(5) 30-day filing of director consent with RoC.,Keep D22.8f1.,companies_act_2013.txt Sec 152(5),,high
SAME,D22.9f2,D22.9f1,Near-verbatim duplicate of Sec 2(94) definition of whole-time director.,Keep D22.9f1.,companies_act_2013.txt Sec 2(94),,high
SAME,D22.9f4,D22.2f3,"Repeats Sec 196(3)(a) age limit (21 to 70, 70+ by special resolution) for WTD.",Keep D22.2f3.,companies_act_2013.txt Sec 196(3)(a),,high
SAME,D22.10f2,D22.10f1,Repeats that Companies Act 2013 imposes no statutory qualification share requirement.,Keep D22.10f1.,companies_act_2013.txt Sec 152,,high
SAME,D22.11f2,D22.11f1,Repeats Sec 165(1) cap of 20 total directorships / 10 public companies.,Keep D22.11f2.,companies_act_2013.txt Sec 165(1),,high
SAME,D22.13f2,D22.13f1,Repeats Sec 179(3) Board powers exercisable only at Board meetings.,Merge into one row.,companies_act_2013.txt Sec 179(3),,high
SAME,D22.14f3,D22.14f1,Repeats Sec 180(1)(a) special resolution to sell/lease undertaking.,Keep D22.14f1.,companies_act_2013.txt Sec 180(1)(a),,high
SAME,D22.14f4,D22.14f2,Repeats Sec 180(1)(c) special resolution for borrowing above paid-up capital + free reserves + securities premium.,Keep D22.14f2.,companies_act_2013.txt Sec 180(1)(c),,high
SAME,D22.17f2,D22.17f1,Repeats Sec 161(2) appointment of alternate director during >=3 months absence from India.,Keep D22.17f1.,companies_act_2013.txt Sec 161(2),,high
SAME,D22.18f5,D22.18f1,Repeats Sec 191(1) prohibition on unapproved loss-of-office payment on transfer of undertaking/shares.,Keep D22.18f1.,companies_act_2013.txt Sec 191(1),,high
SAME,D22.18f3,D22.18f2; D22.18f4,D22.18f3 and D22.18f4 split and repeat D22.18f2 on Sec 202 loss-of-office compensation.,Keep D22.18f2.,companies_act_2013.txt Sec 202(1)-(3),,high
SAME,D23.1f3,D23.1f1,Repeats Sec 2(1)(ta) Small LLP contribution <= Rs 25L (max Rs 5 cr) and turnover <= Rs 40L (max Rs 50 cr).,Keep D23.1f3.,llp_act_2008.txt Sec 2(1)(ta),,high
SAME,D24.6f3,D24.6f1; D24.6f2,"Combines and repeats D24.6f1 and D24.6f2 on Sec 105 lease, premium, and rent definitions.",Keep D24.6f3.,transfer_of_property_act_1882.txt Sec 105,,high
SAME,D24.7f5,D24.7f1,Repeats Sec 130(1) rule that transfer of an actionable claim requires only a signed written instrument.,Keep D24.7f5.,transfer_of_property_act_1882.txt Sec 130(1),,high
SAME,D26.1f4,D25.2f5,Repeats Sec 12(3) appointment of CIC and Central ICs by President on committee recommendation.,Keep D25.2f5.,rti_act_2005.txt Sec 12(3),,high
SAME,D26.1f2,D26.1f1,"Repeats Sec 4(1)(b) 17 categories of proactive disclosure within 120 days, updated annually.",Keep D26.1f2.,rti_act_2005.txt Sec 4(1)(a)-(b),,high
SAME,D26.1f6,D26.1f3,Repeats Sec 5(2) designation of CAPIOs/SAPIOs by every public authority within 100 days.,Keep D26.1f3.,rti_act_2005.txt Sec 5(1)-(2),,high
SAME,D26.2f3,D26.2f1,Repeats Sec 6(2) rule that an RTI applicant need not give any reason for requesting information.,Keep D26.2f3.,rti_act_2005.txt Sec 6(1)-(2),,high
SAME,D26.2f4,D26.2f2,Repeats Sec 6(3) 5-day transfer of RTI application to another public authority.,Keep D26.2f4.,rti_act_2005.txt Sec 6(3),,high
SAME,D26.3f5,D26.3f1; D26.3f2,Combines and repeats D26.3f1 (30 days) and D26.3f2 (48 hours for life/liberty).,Keep D26.3f5.,rti_act_2005.txt Sec 7(1),,high
SAME,D26.3f6,D26.3f3; D26.3f4,Combines and repeats D26.3f3 (deemed refusal) and D26.3f4 (free info if deadline missed).,Keep D26.3f6 and BPL detail from D26.3f4.,"rti_act_2005.txt Sec 7(2), (5)-(6)",,high
SAME,D26.5f1,D26.4f5,Repeats Sec 19(1) 30-day first appeal to officer senior in rank to PIO.,Keep D26.4f5.,rti_act_2005.txt Sec 19(1),,high
SAME,D26.5f3,D26.4f6,Repeats Sec 19(3) 90-day second appeal to CIC/SIC.,Keep D26.4f6.,rti_act_2005.txt Sec 19(3),,high
SAME,D26.6f2,D26.6f1,"Repeats Sec 20(1) penalty of Rs 250/day up to Rs 25,000 on defaulting PIO.",Keep D26.6f2.,rti_act_2005.txt Sec 20(1),,high
SAME,D27.6f1,D27.5f1; D27.5f2,Combines and repeats D27.5f1 (AO rank >= Director to GoI) and D27.5f2 (Rs 5 crore cap).,Keep D27.6f1.,it_act_2000.txt Sec 46(1) & (1A),,high
SAME,D28.3f6,D28.3f1,Repeats Sec 7 PC Act penalty (3 to 7 years + fine) for public servant taking undue advantage.,Keep D28.3f6.,prevention_of_corruption_act_1988.txt Sec 7,,high
SAME,D28.3f8,D28.3f2; D28.3f3,Combines and repeats D28.3f2 (bribe-giver up to 7 years) and D28.3f3 (7-day reporting immunity).,Keep D28.3f8.,prevention_of_corruption_act_1988.txt Sec 8(1),,high
SAME,D28.4f2,D28.4f1,D28.4f2 and D28.4f3 split and repeat D28.4f1 on Sec 16 matters for fixing fine.,Keep D28.4f1.,prevention_of_corruption_act_1988.txt Sec 16,,high
```
