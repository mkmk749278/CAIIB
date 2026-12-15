# Past-question pass helpers (run from the repo root)

Saved from the Module B session (2026-12-14). Line ids are `N012a` style; a cue is the `> ` line right after a spoken line.

- `curate.py <ID> <BATCH> <json>`: json `{"drop":[substrings],"sub":[[old,new],…]}` applied to the fenced edits block of
  `course/bfm/<M>/<ID>/gemini_edits_<BATCH>.md` before `batch.py apply`.
- `cues.py <script> <json {id: cue}>`: fills every `(cue to write: Gemini line)` placeholder; keeps its `· H: N s`
  (do not add your own H). Prints `left: 0` when done. Cue style: `1 N: "…"`, `1 S: "…"`, `1 C: badge "Asked: Jun 2026"`,
  `1 C: trap card "…"`, `1 C: title card "…"`.
- `setlines.py <script> <json {id: text}>`: replace spoken text by id.
- `setcue.py <script> <json {id: cue}>`: replace the cue after an id (keeps its hold).
- `dellines.py <script> ID…`: delete spoken lines with their cues.

After edits: `tools/voice/spell_numbers.py <script>`, `tools/voice/template_lines.py <script>` (prints nothing),
`tools/video/voice_blocks.py <script> voice_class.md voice_page_class.html`, and
`tools/voice/voice_lint.py --fresh course/bfm/B` (the path is needed: the default checks only A and C).
