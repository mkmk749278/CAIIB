# Module A live-lecture craft: fix list for Gemini (Claude check, 17 Dec 2026)

Format, holds and style pass on all 27 lessons (A01–A22, A07 included): every id matches, holds at line ends only,
no capitals, dashes or exclamation marks. **A00 is missing: do it too.** Fix the points below, then return only the
changed lines (same edits format).

## Rules for the fix round
1. **Multipliers only inside a calculator step.** A rule's percentage stays a percentage in every other line
   (definitions, recaps, recall, round answers): "TCS of two per cent", never "zero point zero two". In a key-press
   line you may say both: "two per cent, so times zero point zero two".
2. **Never drop case data or a rule.** A warm-up or a recap line that held figures or a rule must keep them
   (A06 N004 lost the Ludhiana exporter, one lakh dollars, eighty-six point zero five: the next lines need them;
   A10 N060k lost "UCP 600 gives the next banking day, ISP98 gives thirty calendar days").
3. **Amounts in full words with the currency.** "Two lakh fifty thousand dollars", never "two-fifty" (A16 N029a,
   N035, N071); "seven thousand five hundred", never "seven five hundred".
4. **Hooks must be plain and true.** A10 "UCP is five firm, ISP is three safe, seven late, thirty on closure" is
   cryptic: rewrite so a first-timer understands it, and keep each fact exactly as the original line said it.
5. Keep "Listen carefully", "read the board back" and similar moves varied: not the same words in every lesson.

## Every line where a figure changed or disappeared (check each; restore the figure unless it is a calculator step)

### A01

### A02
- NUM N059d: lost ['eighty four point two zero zero zero', 'zero point one zero'] new ['zero point nine nine nine']
- NUM N059e: lost [] new ['zero point nine nine nine', 'zero point zero zero one']
- NUM N059g: lost ['percent'] new ['zero point zero eight']

### A03
- NUM N057: lost [] new ['seventy']

### A04
- NUM N030: lost ['fifty seven point two five seven five', 'fifty seven point two three two six'] new ['fifty seven point two five seven five and fifty seven point two three two six']
- NUM N046a: lost ['fifty seven point two one nine three', 'fifty seven point two seven zero nine'] new ['fifty seven point two one nine three and fifty seven point two seven zero nine']
- NUM N046r: lost ['percent', 'point one zero'] new []
- NUM N046u: lost ['percent', 'point one zero'] new []

### A05

### A06
- NUM N004: lost ['eighty six point zero five', 'lakh'] new []

### A07
- NUM N38: lost [] new ['one ten']
- NUM N61: lost ['one hundred and ten percent'] new ['one ten']

### A08

### A09

### A10
- NUM N060k: lost ['ninety eight', 'six hundred'] new []

### A11
- NUM N001: lost [] new ['one hundred and twenty thousand']
- NUM N005: lost ['hundred and twenty thousand'] new ['one hundred and twenty thousand']
- NUM N070a: lost ['ten lakh three'] new []

### A11b
- NUM N024: lost ['ninety', 'per cent'] new ['ninety per cent', 'zero point nine']
- NUM N028: lost [] new ['zero point nine']
- NUM N058c: lost ['eighteen point seven five', 'fifteen', 'percent'] new ['eighty five per cent', 'zero point eight five']
- NUM N071g: lost [] new ['sixty one point five zero', 'zero point eight']

### A12
- NUM N001: lost [] new ['one hundred thousand']
- NUM N005: lost ['hundred thousand'] new ['one hundred thousand']
- NUM N015a: lost ['point one six per cent'] new ['zero point nine nine eight four', 'zero point one six per cent']
- NUM N025a: lost ['per cent', 'seven point three'] new ['zero point zero seven three']
- NUM N045: lost [] new ['zero point one zero nine five']
- NUM N053i: lost ['percent', 'seven point three'] new ['zero point zero seven three']
- NUM N053n: lost ['percent', 'ten point nine five'] new ['zero point one zero nine five']
- NUM N064c: lost ['zero point one zero per cent'] new ['zero point nine nine nine']
- NUM N064e: lost ['zero point two five per cent'] new []
- NUM N064k: lost ['zero point one five per cent'] new ['zero point nine nine eight five']

### A13
- NUM N027: lost ['point one two per cent'] new ['zero point one two per cent']
- NUM N028: lost ['point one five per cent'] new []
- NUM N030: lost ['point two seven per cent'] new ['zero point two seven per cent']
- NUM N040a: lost [] new ['three sixty five', 'zero point one zero nine five']

### A14

### A15
- NUM N047: lost ['twenty five'] new []
- NUM N047h: lost ['twenty five per cent'] new ['zero point two five']
- NUM N077m: lost [] new ['zero point nine five']
- NUM N081: lost ['ninety per cent'] new []

### A15b
- NUM N072c: lost ['eighty five', 'hundred'] new ['zero point eight five']
- NUM N072e: lost ['hundred', 'seventy five'] new ['zero point seven five']
- NUM N077k: lost ['hundred', 'seventy five'] new ['zero point seven five']

### A16
- NUM N029a: lost [] new ['two fifty']
- NUM N035: lost [] new ['two fifty']
- NUM N061g: lost [] new ['zero point zero two']
- NUM N069: lost ['two per cent'] new ['zero point zero two']
- NUM N071: lost ['two lakh fifty thousand'] new ['two fifty']
- NUM N073: lost ['two per cent'] new []

### A16b

### A17
- NUM N048: lost ['one forty five and one forty six'] new []
- NUM N065: lost ['five percent'] new ['zero point zero five']
- NUM N066: lost ['five percent'] new ['zero point zero five']
- NUM N067: lost ['five percent'] new ['zero point zero five']
- NUM N075: lost ['one eighty', 'three sixty'] new []
- NUM N093g: lost ['four point five per cent'] new ['zero point zero four five']
- NUM N093h: lost ['four point five per cent'] new ['zero point zero four five']

### A18
- NUM N051: lost ['ninety percent'] new ['ninety per cent']
- NUM N052: lost [] new ['zero point seven five']
- NUM N065: lost ['twenty twenty six twenty seven'] new ['twenty seven']
- NUM N072h: lost [] new ['zero point eight']

### A19
- NUM N002: lost ['ninety percent'] new ['ninety per cent']
- NUM N019: lost ['three zero zero percent'] new []
- NUM N022: lost ['three hundred percent'] new []
- NUM N034: lost ['three hundred percent'] new []
- NUM N045a: lost ['zero point zero two five percent'] new ['zero point zero zero zero two five']
- NUM N066: lost [] new ['one point five']
- NUM N073d: lost ['three zero zero percent'] new []
- NUM N073h: lost ['zero point zero two five percent'] new ['zero point zero zero zero two five']

### A19b
- NUM N112g: lost ['twenty five per cent'] new ['zero point two five']

### A19c
- NUM N060: lost ['zero point zero two five per cent'] new ['zero point zero zero zero two five']
- NUM N063: lost ['zero point zero two five per cent'] new ['zero point zero zero zero two five']
- NUM N066: lost ['zero point zero two five per cent'] new ['zero point zero zero zero two five']
- NUM N071: lost ['seven thousand five hundred'] new ['seven five hundred']
- NUM N096e: lost ['zero point zero two five per cent'] new ['zero point zero zero zero two five']

### A20
- NUM N065: lost ['three percent'] new ['zero point zero three']
- NUM N067: lost ['three percent'] new ['zero point zero three']
- NUM N068: lost ['fifteen'] new []
- NUM N069: lost ['three percent'] new ['zero point zero three']
- NUM N081: lost ['three percent'] new []
- NUM N096: lost [] new ['hundred per cent']
- NUM N099c: lost ['three per cent'] new ['zero point zero three']

### A21
- NUM N051: lost [] new ['ninety nine', 'seventy three', 'thirty nine']
- NUM N074: lost ['fifteen'] new []
- NUM N079: lost ['twenty twenty six'] new []

### A22
