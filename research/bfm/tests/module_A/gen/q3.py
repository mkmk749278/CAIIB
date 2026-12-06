from q1 import q,Q
from src import *
# ---------------- A3 ----------------
q(["A3.1"],"who/when","Under FATF Recommendation 13, before opening a new cross-border correspondent relationship with a respondent bank, the correspondent bank must, in addition to normal CDD:",
 ["obtain approval of the respondent's central bank only","obtain approval from its own senior management, assess the respondent's AML/CFT controls and understand each institution's responsibilities","obtain a guarantee from the respondent's government","open the account only in US dollars","verify each customer of the respondent individually in person"],
 "B","R.13 requires gathering information on the respondent, assessing its AML/CFT controls, senior management approval, clear responsibilities, and checks on payable-through accounts.",FATF)
q(["A3.2"],"define","State Bank of India, Mumbai, maintains a US dollar account with JPMorgan Chase, New York. A German bank maintains a rupee account with SBI, Mumbai. From SBI's point of view these accounts are, respectively:",
 ["Vostro and Nostro","Nostro and Vostro","Loro and Nostro","Nostro and Loro","Vostro and Loro"],
 "B","Nostro = 'our account with you' (SBI's USD account abroad); Vostro = 'your account with us' (foreign bank's rupee account with SBI).",
 "RBI Master Direction - Opening and Maintenance of Rupee/Foreign Currency Vostro Accounts of Non-resident Exchange Houses, and FEDAI Rule 4.6 (Vostro): "+FEDAI)
q(["A3.3"],"define","Which SWIFT message type is used by the issuing bank to issue a documentary credit?",
 ["MT 103","MT 202","MT 700","MT 760","MT 799"],
 "C","Category 7: MT 700 Issue of a Documentary Credit; MT 760 is a guarantee/standby; MT 103 and MT 202 are payment messages; MT 799 free format.",SWIFTSTD)
q(["A3.3"],"compare","Which statement about payment systems is correct?",
 ["CHIPS is the Bank of England's sterling RTGS system","SWIFT settles funds between member banks through its own accounts","RTGS in India settles transactions individually on a gross, real-time basis and has run 24x7x365 since December 2020","CHAPS is a US dollar clearing system owned by The Clearing House","RTGS in India has no minimum amount"],
 "C","RTGS: gross, real-time, 24x7x365 from 14 Dec 2020, minimum Rs 2 lakh. CHAPS = sterling (Bank of England); CHIPS = USD (The Clearing House); SWIFT carries messages only.",RTGS)
q(["A3.4"],"apply","Mr. Arvind, an Indian citizen, worked in Singapore throughout tax year 2026-27 and spent only 40 days in India. He is not liable to tax in Singapore or any other country by reason of domicile or residence, and his total income from Indian sources is Rs 22 lakh. Under the Income-tax Act, 2025, his status for tax year 2026-27 is:",
 ["Non-resident","Resident and ordinarily resident","Deemed resident, treated as not ordinarily resident","Resident, because he is an Indian citizen","Person resident outside India under FEMA, hence non-resident for tax"],
 "C","s. 6(7) Income-tax Act 2025 (old s. 6(1A)): Indian citizen, not liable to tax elsewhere, Indian income above Rs 15 lakh is deemed resident; such a person is not ordinarily resident (s. 6(13), old s. 6(6)(d)). FEMA residence is a separate test.",ITA25)
q(["A3.5"],"how much","FCNR(B) deposits can be accepted by banks for a maturity of:",
 ["7 days to 1 year","1 year to 3 years only","not less than 1 year and not more than 5 years","1 year to 10 years","any period fixed by the bank"],
 "C","FCNR(B) is a term deposit only, 1 to 5 years, in permitted currencies.",INTDEP+" ; "+DEPMD+" (Schedule 2: term deposit only)")
q(["A3.5"],"calculate","An NRI has already repatriated USD 700,000 from his NRO balances (sale of inherited assets) in financial year 2026-27. How much more may he repatriate from NRO balances in the same year under the general facility (taxes paid)?",
 ["Nil","USD 300,000","USD 1,000,000","USD 250,000","USD 1,300,000"],
 "B","NRIs/PIOs may remit up to USD 1 million per financial year from NRO balances/sale proceeds of assets (Remittance of Assets Regulations 2016).",DEPMD+" (para 6.8)",
 work="1,000,000 - 700,000 = USD 300,000. Keys: 1000000 - 700000 =.",num=True)
q(["A3.6"],"exception","Under the NDI Rules, an NRI may acquire which of the following immovable property in India by purchase, without RBI approval?",
 ["Agricultural land","A farm house","A plantation property","A residential flat in a city","None of the above"],
 "D","NDI Rules 2019 rule 24: an NRI or OCI may acquire immovable property in India other than agricultural land, farm house or plantation property.","FEM (Non-debt Instruments) Rules, 2019 (MoF S.O. 3732(E), 17 Oct 2019), rule 24 (acquisition of immovable property by NRI/OCI), RBI FEMA page https://www.rbi.org.in/Scripts/Fema.aspx ; "+FIMD)
q(["A3.7"],"exception","A bank in India sanctions a loan to an NRI against his NRE term deposit. Which use of the loan is permitted?",
 ["Relending to a finance company","Purchase of agricultural land","Investment in real estate business","Repatriation of the loan amount abroad","Personal purposes or the borrower's business in India (other than the barred activities)"],
 "E","Loans against NRE deposits in India: no amount ceiling (usual margins), not repatriable, for personal/business purposes except relending, agricultural/plantation activities or real estate investment.",DEPMD+" (para 4.8.1)")
q(["A3.8"],"calculate","An NRI applies for a housing loan of Rs 60 lakh to buy a flat valued at Rs 70 lakh in Pune. Applying the RBI loan-to-value caps for individual housing loans, the maximum loan the bank can sanction is:",
 ["Rs 52.50 lakh","Rs 56.00 lakh","Rs 60.00 lakh","Rs 63.00 lakh","Rs 70.00 lakh"],
 "B","LTV cap: up to Rs 30 lakh 90%; above Rs 30 lakh to Rs 75 lakh 80%; above Rs 75 lakh 75%. 80% of Rs 70 lakh = Rs 56 lakh (falls in the 30-75 lakh band).",CF25+" (para 111); NRI housing loan repayment by inward remittance or debit to NRE/FCNR(B)/NRO: FEM (Borrowing and Lending) Regulations 2018, https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=11441",
 work="Requested 60/70 = 85.7% > 80%. Cap 80% x 70 = 56 lakh; 56 lakh lies in the >30 to 75 lakh band, so 80% applies. Keys: 70 x 80 % =.",num=True,trap="Option D (90%) applies only to loans up to Rs 30 lakh.")
