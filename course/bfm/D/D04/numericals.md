# D04 · Numericals (c2, 2026-12-07)
All names, balances, dates and security values are illustrative (South Bank, Guntur branch). Every sum is solved two ways on the IIBF basic calculator (+ − × ÷ % √, 12 digits): Method 1 = key presses, Method 2 = a second route. Rupee amounts to 2 decimals. Fact rows: research/bfm/facts/D3.1-D3.2_D04.md.

Governing rules (as at 31 December 2026, RBI IRACP Directions, 2025, updated 1 Oct 2026):
* Sub-standard: 15 % of total outstanding, no allowance for ECGC cover or security [F9]. Unsecured ab initio 25 % (infra with escrow 20 %).
* Doubtful: 100 % on the unsecured part (balance less realistic realisable value) + 25 % (D1, ≤ 1 year in doubtful) / 40 % (D2, 1–3 years) / 100 % (D3, > 3 years) on the secured part [F10, F11].
* Loss in the books: 100 % [F12]. Realisable value < 10 % of the outstanding → security ignored, straight to loss [F8, F38].
* Interest suspense: not a provision; deduct from the balance first [F15].
* ECGC cover: deducted **only for doubtful** advances, after security [F16, F36]. CGTMSE / CRGFTLIH / NCGTC: no provision on the guaranteed portion **at any NPA stage**; cover = least of the % of outstanding, the % of the unsecured amount and the cap [F17, F37].
* Haircut % and legal costs are **case data** (the valuer's estimate); RBI prescribes no haircut rate, only a realistic value (IRACP 90) [F18].
* No LGD in any IRACP sum (LGD belongs to ECL, from 1 Apr 2027) [F19].
* NARCL pays 15 % cash + 85 % security receipts [F32].

## Warm-up · D03 homework (N002–N004)
Data: ₹50 crore standard CRE loan; borrower's possible currency loss = 40 % of EBID (UFCE band 30–50 % → +40 bps) (D03 fact sheet F5, F15).
* Method 1: `50 × 1 % =` 0.5 · `50 × 0.4 % =` 0.2 · `0.5 + 0.2 =` 0.7 → **₹0.70 crore (₹70 lakh)**
* Method 2: `50 × 1.4 % =` 0.7 (match ✓)

## Case 1 · Three borrowers (N021–N038a)
Data (31 March, illustrative): A Aruna Textiles ₹80 L, NPA 6 months, security ₹60 L (sub-standard, secured). B Bala Logistics ₹120 L, NPA 2 yrs 6 months (12 months sub-standard + 18 months doubtful → D2), book value ₹90 L (not used), realisable ₹50 L. C Chitra Agro Traders ₹40 L, loss identified by the auditor, still in the books.
* A · Method 1: `80 × 15 % =` 12 → ₹12.00 L · Method 2: 80 × 10 % = 8, 80 × 5 % = 4, 8 + 4 = 12 ✓
* B · Method 1: `120 − 50 =` 70 (100 %) · `50 × 40 % =` 20 · `70 + 20 =` 90 → ₹90.00 L · Method 2: unprovided = 60 % of 50 = 30; 120 − 30 = 90 ✓ · Trap: `120 × 40 % =` 48 ✗
* C · Method 1: `40 × 100 % =` 40 → ₹40.00 L · Method 2: whole balance ✓
* Total: `12 + 90 + 40 =` 142 → **₹142.00 L** · Gross NPA `80 + 120 + 40 =` 240 · Net NPA `240 − 142 =` 98 · PCR `142 ÷ 240 × 100 =` 59.1666 → 59.17 % · Method 2: `98 ÷ 240 =` 0.408333; 1 − 0.408333 = 0.591667 ✓

### Second example (N034a–N034b)
D1 ₹60 L, security ₹40 L. Method 1: `60 − 40 =` 20 · `40 × 25 % =` 10 · `20 + 10 =` 30 → **₹30.00 L** · Method 2: 60 − (40 × 75 %) = 60 − 30 = 30 ✓ · Trap `60 × 25 % =` 15 ✗

### Quick check (N040–N041)
B in doubtful 4 years → D3: secured part 100 % → `50 × 100 % =` 50; B total 70 + 50 = 120 (whole balance) ✓

## Case 2 · CGTMSE on a sub-standard loan (N045c)
Data: ₹40 L sub-standard, guaranteed portion ₹24 L.
* Method 1: `40 − 24 =` 16 · `16 × 15 % =` 2.4 → **₹2.40 L**
* Method 2: `40 × 15 % =` 6; `24 × 15 % =` 3.6; `6 − 3.6 =` 2.4 ✓ (without cover ₹6.00 L)
* ECGC on the same loan: no deduction while sub-standard → ₹6.00 L [F9, F36].

## Case 3 · Chilakaluripet Castings: D2 with interest suspense, haircut, legal cost, CGTMSE 75 % (N046–N056)
Data: balance ₹60 L; interest suspense ₹4 L; book value of collateral ₹20 L; valuer's cut 25 % (case data); legal / sale costs ₹1 L; D2; CGTMSE 75 %.
* Method 1 (waterfall): `60 − 4 =` 56 · `20 − 25 % =` 15 · `15 − 1 =` 14 · `56 − 14 =` 42 · `42 × 75 % =` 31.5 (0 % provision) · `42 − 31.5 =` 10.5 (100 %) · `14 × 40 % =` 5.6 · `10.5 + 5.6 =` 16.1 → **₹16.10 L**
* Method 2: 42 × 25 % = 10.5; 14 × 0.4 = 5.6; 16.1 ✓ · Cover check (Illustration III): least of 56 × 75 % = 42 and 42 × 75 % = 31.5 → 31.5 ✓
* Without cover: 42 + 5.6 = ₹47.60 L.

## Case 3b · Same file, security falls to ₹4 L (N057–N060a)
* 10 % test on the outstanding (IRACP 68(2)): `60 × 10 % =` 6; 4 < 6 → security ignored → loss [F8, F38]. (On the net ₹56 L, 5.6: same answer.)
* Method 1: `56 × 75 % =` 42 · `56 − 42 =` 14 → **₹14.00 L** · Method 2: `56 × 25 % =` 14 ✓
* Cover check: security ignored, so unsecured = 56; least of 75 % of 56 and 75 % of 56 = 42 ✓ [F37]
* Without cover, or with ECGC instead (no deduction for a loss asset): **₹56.00 L** [F12, F36].

## Case 4 · Your turn: Eastern Spices, D1, ECGC 50 % (N063–N066)
Data: balance ₹50 L; interest suspense ₹2 L; realisable security ₹18 L; D1; ECGC 50 %.
* Method 1: `50 − 2 =` 48 · `48 − 18 =` 30 · `30 × 50 % =` 15 (uncovered, 100 %) · `18 × 25 % =` 4.5 · `15 + 4.5 =` 19.5 → **₹19.50 L**
* Method 2: 30 × 0.5 + 18 × 0.25 = 15 + 4.5 = 19.5 ✓
* Slip: suspense left in → (50 − 18) × 50 % + 4.5 = 16 + 4.5 = 20.5 ✗

## Restructuring check (N075c–N075d)
12 % repaid in 8 months: 10 % test met; one year from the first payment not met (12 − 8 = 4 months more) → no upgrade yet [F22].

## Homework · NARCL ₹600 crore (N097) → D05 warm-up
* Method 1: `600 × 15 % =` 90 (cash) · `600 − 90 =` 510 (security receipts)
* Method 2: `600 × 85 % =` 510; 90 + 510 = 600 ✓ → **₹90 crore cash, ₹510 crore SRs**
