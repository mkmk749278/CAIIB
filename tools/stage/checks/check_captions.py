#!/usr/bin/env python3
"""Check captions against the spoken script (normalised words & numbers, range vs 'or', length)."""
import json, os, re, sys, glob

NUM_WORDS = {
    'zero': 0, 'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5,
    'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10,
    'eleven': 11, 'twelve': 12, 'thirteen': 13, 'fourteen': 14, 'fifteen': 15,
    'sixteen': 16, 'seventeen': 17, 'eighteen': 18, 'nineteen': 19,
    'twenty': 20, 'thirty': 30, 'forty': 40, 'fifty': 50,
    'sixty': 60, 'seventy': 70, 'eighty': 80, 'ninety': 90,
}


def fmt_ts(sec: float) -> str:
    m = int(sec // 60)
    s = sec - m * 60
    return f"{m}:{s:04.1f}"


def load_captions(bundle_dir: str):
    files = sorted(glob.glob(os.path.join(bundle_dir, 'data', '*_captions.js')))
    if not files:
        raise FileNotFoundError(f"No *_captions.js found in {bundle_dir}/data/")
    raw = open(files[0], encoding='utf-8').read()
    m = re.search(r'=\s*(\[.*\])\s*;?\s*$', raw, re.S)
    if not m:
        raise ValueError(f"Could not parse JSON array from {files[0]}")
    return json.loads(m.group(1))


def parse_script_lines(script_path: str):
    """Extract spoken lines keyed by line_id (e.g. N001) plus full spoken text."""
    text = open(script_path, encoding='utf-8').read()
    by_id = {}
    cur_id = None
    buf = []
    for line in text.splitlines():
        m = re.match(r'^\s*(?:\*\*|###?\s*)?([A-Z]\d{2,4}[a-z]?)\b[:\s\*·—-]*', line)
        if m:
            if cur_id and buf:
                by_id[cur_id] = ' '.join(buf).strip()
            cur_id = m.group(1)
            rest = line[m.end():].strip()
            buf = [rest] if rest else []
            continue
        if cur_id:
            stripped = line.strip()
            if stripped.startswith('#') or stripped.startswith('---') or stripped.startswith('|'):
                if buf:
                    by_id[cur_id] = ' '.join(buf).strip()
                cur_id = None
                buf = []
            elif stripped:
                buf.append(stripped)
    if cur_id and buf:
        by_id[cur_id] = ' '.join(buf).strip()

    def clean_spoken(s: str) -> str:
        s = re.sub(r'\[[^\]]*\]', ' ', s)       # remove [PAUSE 3s] cues
        s = re.sub(r'\*+([^*]+)\*+', r'\1', s)  # strip bold/italic
        s = re.sub(r'`([^`]+)`', r'\1', s)
        s = re.sub(r'\s+', ' ', s).strip()
        return s

    by_id = {k: clean_spoken(v) for k, v in by_id.items()}
    full = ' '.join(by_id.values()) if by_id else clean_spoken(text)
    return by_id, full


def words_to_numbers(text: str) -> str:
    """Normalise common spoken English numbers to digits for comparison."""
    s = text.lower()
    s = s.replace('—', ' ').replace('–', ' - ').replace('₹', ' ')
    # Handle "X or Y thousand" -> "X000 or Y000" (preserve 'or'!)
    def repl_or_thousand(m):
        a = NUM_WORDS.get(m.group(1), m.group(1))
        b = NUM_WORDS.get(m.group(2), m.group(2))
        if isinstance(a, int) and isinstance(b, int):
            return f"{a * 1000} or {b * 1000}"
        return m.group(0)
    s = re.sub(r'\b(' + '|'.join(NUM_WORDS) + r')\s+or\s+(' + '|'.join(NUM_WORDS) + r')\s+thousand\b', repl_or_thousand, s)

    # Handle "X to Y thousand" -> "X000 to Y000"
    def repl_to_thousand(m):
        a = NUM_WORDS.get(m.group(1), m.group(1))
        b = NUM_WORDS.get(m.group(2), m.group(2))
        if isinstance(a, int) and isinstance(b, int):
            return f"{a * 1000} to {b * 1000}"
        return m.group(0)
    s = re.sub(r'\b(' + '|'.join(NUM_WORDS) + r')\s+to\s+(' + '|'.join(NUM_WORDS) + r')\s+thousand\b', repl_to_thousand, s)

    # Handle spoken years like "twenty twenty-six" -> "2026"
    s = re.sub(r'\btwenty\s+twenty[\s-]+(zero|one|two|three|four|five|six|seven|eight|nine)\b',
               lambda m: str(2020 + NUM_WORDS[m.group(1)]), s)
    # Handle common ordinals (e.g. thirty-first -> 31, first -> 1)
    ordinals = {
        'thirty-first': '31', 'thirty first': '31', 'thirtieth': '30',
        'twenty-first': '21', 'first': '1', 'second': '2', 'third': '3',
    }
    for k, v in ordinals.items():
        s = re.sub(rf'\b{k}\b', v, s)

    # Handle compound tens+ones e.g. "seventy-three" or "seventy three"
    tens = r'(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)'
    ones = r'(?:one|two|three|four|five|six|seven|eight|nine)'
    s = re.sub(rf'\b({tens})[\s-]+({ones})\b', lambda m: str(NUM_WORDS[m.group(1)] + NUM_WORDS[m.group(2)]), s)

    # Handle "<num> thousand" / "<num> hundred"
    s = re.sub(r'\b(\d+|' + '|'.join(NUM_WORDS) + r')\s+thousand\b',
               lambda m: str((int(m.group(1)) if m.group(1).isdigit() else NUM_WORDS[m.group(1)]) * 1000), s)
    s = re.sub(r'\b(\d+|' + '|'.join(NUM_WORDS) + r')\s+hundred\b',
               lambda m: str((int(m.group(1)) if m.group(1).isdigit() else NUM_WORDS[m.group(1)]) * 100), s)

    # Handle single number words
    s = re.sub(r'\b(' + '|'.join(NUM_WORDS) + r')\b', lambda m: str(NUM_WORDS[m.group(1)]), s)
    # Remove commas inside digits (10,000 -> 10000)
    s = re.sub(r'(?<=\d),(?=\d)', '', s)
    # Normalise percent
    s = re.sub(r'\bper\s*cent\b|\bpercent\b', '%', s)
    return s


def run_caption_checks(bundle_dir: str, script_path: str = None):
    cues = load_captions(bundle_dir)
    failures = []

    by_id, full_script = ({}, '')
    if script_path and os.path.exists(script_path):
        by_id, full_script = parse_script_lines(script_path)

    full_norm = words_to_numbers(full_script) if full_script else ''

    for i, cue in enumerate(cues):
        txt = cue.get('t', '')
        s_t = float(cue.get('s', 0.0))
        lid = cue.get('id', '')

        # 1. Character length & line count
        if len(txt) > 62:
            failures.append({
                'check': 'caption_length',
                'time': round(s_t, 2),
                'ts': fmt_ts(s_t),
                'detail': f"Cue {i} ({lid}) is {len(txt)} chars (> 62): {txt!r}",
            })
        if txt.count('\n') >= 2:
            failures.append({
                'check': 'caption_lines',
                'time': round(s_t, 2),
                'ts': fmt_ts(s_t),
                'detail': f"Cue {i} ({lid}) has > 2 lines: {txt!r}",
            })

        if not full_script:
            continue

        ref_raw = by_id.get(lid, full_script)
        ref_norm = words_to_numbers(ref_raw)
        cue_norm = words_to_numbers(txt)

        # 2. Range vs 'or' semantic check (e.g. "₹10,000–₹15,000" when script says "10000 or 15000")
        for rm in re.finditer(r'(?:₹|\$|USD\s*)?(\d[\d,]*)\s*[–—-]\s*(?:₹|\$|USD\s*)?(\d[\d,]*)', txt):
            n1 = rm.group(1).replace(',', '')
            n2 = rm.group(2).replace(',', '')
            # Skip date ranges like 31-12 or single hyphenated modifiers if n2 is small and not currency
            if re.search(rf'\b{re.escape(n1)}\s+or\s+{re.escape(n2)}\b', ref_norm):
                failures.append({
                    'check': 'caption_script_mismatch',
                    'time': round(s_t, 2),
                    'ts': fmt_ts(s_t),
                    'detail': f"Caption at {fmt_ts(s_t)} ({lid}) turns 'or' into a range: {rm.group(0)!r} vs spoken '{n1} or {n2}'",
                })

        # 3. Numeric fidelity: every digit token in the caption must exist in the normalised script line
        cue_nums = re.findall(r'\b\d+\b', cue_norm)
        ref_nums = set(re.findall(r'\b\d+\b', ref_norm))
        for num in cue_nums:
            if num not in ref_nums:
                # Allow month/year abbreviations (e.g. Dec 2026) if present in full_norm
                if num not in set(re.findall(r'\b\d+\b', full_norm)):
                    failures.append({
                        'check': 'caption_number_mismatch',
                        'time': round(s_t, 2),
                        'ts': fmt_ts(s_t),
                        'detail': f"Caption at {fmt_ts(s_t)} ({lid}) has number '{num}' not found in spoken script: {txt!r}",
                    })

    return {
        'passed': len(failures) == 0,
        'cues_checked': len(cues),
        'failures': failures,
    }


if __name__ == '__main__':
    res = run_caption_checks(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
    print(json.dumps(res, indent=2))
    sys.exit(0 if res['passed'] else 1)
