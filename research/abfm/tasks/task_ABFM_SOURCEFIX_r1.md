# ABFM_SOURCEFIX r1: a true source and quote for 126 facts

Asked {now}. The clash check was first class. These 126 facts are right in what they say (or were corrected), but their quote does not support them, or the source is weak. Find a good one for each.

Input (Drive `_gemini/handoff/ABFM_RESEARCH/weak_sources.csv`, 126 rows, first A1.7f21, last D7.13f4: confirm that you saw the last one). Library: `CAIIB/ABFM/_law/`.

For each row: open a source that states the point: the Act, rule, RBI, SEBI, IFSCA, IBBI or ministry text; for theory a university textbook or an author's own page (OpenStax, Damodaran, NCERT, IGNOU). No coaching site. Copy **5 to 15 exact words** that carry the heart of the point. If the source says something different from the point, correct the point and say so. If you find nothing, write `none`: an honest gap is useful, an invented quote is harmful.

Output: counts, then a ```csv table `fid,result,point_corrected,source,link,quote` (result = found / corrected / none; fields with a comma in quotes). Split into parts if long and check that every part is saved.
