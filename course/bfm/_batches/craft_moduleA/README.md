# Module A live-lecture craft (Gemini, skill caiib-live-lecture-craft v2)

- `gemini_round1_A01-A22.md`: first pass, 27 lessons (A00 missing). Checked: `../craft_moduleA_fixlist.md`.
- `gemini_round2_fixes_A00.md`: A00 full pass + changed lines for the fix list. **Round 2 lines override round 1.**
- Claude check of round 2 (17 Dec 2026): all A00 ids exist (94 edits, light: dashes out, short forms plain, holds added);
  every fix-list item addressed; sums re-done (A02 N059d–g, A04 N046r/u, A12 N064c/e/k, A15 N047h, A17, A19, A19c, A20)
  all right. Small points to fix when applying: A21 N079 "up to twenty-five lakh" → "up to twenty-five lakh rupees a
  transaction" (fact sheet F22); A17 N048 "FCNR(B)" → "FCNR B" (brackets read badly).
- Next (Claude): apply round 1 then round 2 per lesson (`batch.py apply` or a direct apply), write cues for changed
  holds, `voice_lint.py --fresh`, `template_lines.py`, `sameness.py`, then one content review per batch of ~5 lessons,
  lock, rebuild voice pages, sync, re-publish the artifact.
