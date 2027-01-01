#!/usr/bin/env python3
"""Asks a Gemini to write the app's questions for one class, from the class's own spoken words (PLAYBOOK §9, "Tests for all subjects").

  python3 tools/app/quiz_job.py bfm/B07 abm/A07 …      request QUIZ_<SUBJECT>_<CLASS> in Drive _gemini/handoff/ for each
  python3 tools/app/quiz_job.py --show bfm/B07         only print it

The repo is public: answers stay in Drive (OfficerOS/questions/), never in git. Then tools/app/quiz_check.py."""
import json, pathlib, re, sys, tempfile
R = pathlib.Path(__file__).resolve().parents[2]
PATH = {'bfm': 'course/bfm', 'abm': 'course/abm', 'abfm': 'course/abfm', 'brbl': 'course/brbl', **{s: 'course/jaiib/' + s for s in ('ieifs', 'ppb', 'afm', 'rbwm')}}
NAME = {'bfm': 'CAIIB Bank Financial Management', 'abm': 'CAIIB Advanced Bank Management', 'abfm': 'CAIIB Advanced Business and Financial Management', 'brbl': 'CAIIB Banking Regulations and Business Laws',
        'ieifs': 'JAIIB Indian Economy and Indian Financial System', 'ppb': 'JAIIB Principles and Practices of Banking', 'afm': 'JAIIB Accounting and Financial Management for Bankers', 'rbwm': 'JAIIB Retail Banking and Wealth Management'}
# questions of a class kept for the module tests, the full papers and the case test; besides 5 for the quiz of the class itself
# enough for two module tests, four papers and the cases, shared out over the classes of the module
MIX = {'bfm': dict(A=28, B=30, C=27, D=15)}
def exam(s, i):
    if i[-1] == 'x': return 1  # only two cases, see CASES
    n = sum(k.startswith(f'{s}/{i[0]}') and not k.endswith('R') for k in titles()); need = 56 + MIX.get(s, {}).get(i[0], 25) * (3 if s == 'bfm' else 4)
    return min(14, max(4, -(-need * 108 // 100 // n)))
TEXT = """# Write exam questions for our study app · {name} · class {cls}: {title} · {{now}}

You are an examiner who has set papers for IIBF for years, and a kind teacher. Write **{n} questions** on this one class: **5 with USE: quiz** (taken right
after the class) and **{e} with USE: exam** (for full mock papers, weeks later). The learners are Indian bank officers on a phone at night.

## Rules
1. **Only what this class teaches** (its spoken words are below). Every fact, figure, section number and date must stand in a line of the class; name the line
   numbers in LINES. If the class does not say it, do not ask it. Our own words and our own new figures and people: never copy a question of any website,
   book or past paper, and never reuse a case, a sum or a question of the class itself with the same figures.
2. **Different forms**, as today's paper asks: a situation at the branch ("What must the officer do?"), which statements are right (STATEMENT lines), a sum with four
   options, a sum **without options** (the learner types the figure), match, order, exception ("which is NOT"), and, where the topic allows, one short CASE used
   by 2 questions: write the same STORY in both, and let neither of the two show the answer of the other. At most a third may be plain "what is". Where the class teaches sums, at least half of the questions are sums.
3. **Four options**, one clearly right, three that a tired officer would really choose: the old rule, the neighbour's rule, a slip in the sum. Same length and style for all
   four: the right one must not be the longest or the most careful. No "all of these", no "none of these". Put the right one in A, B, C and D equally often.
4. After every wrong option, a bar and **why it is wrong**, one short sentence spoken to the learner ("That is the limit for companies.").
5. Sums: our examiner allows only a basic calculator (+ − × ÷ √ %, 12 digits, no brackets). Solve each sum **twice, in two ways**, before you write it. KEYS are the
   exact keys from left to right up to the final answer, one key per space (1 2 . 5 × 3 =), as such a calculator works: it does not wait for × before +. For a sum without options give
   ANSWER, TOLERANCE, UNIT and 2 or 3 SLIPs: the wrong figure that a usual mistake gives, and the mistake.
6. Simple English, short sentences. Say everything needed to answer: rounding, simple or compound, the day count. No trick by wording.
   Name the date of a rule only where the rule has just changed or will change soon; otherwise the app itself says that all rules are as at 31 December 2026.
7. BOARD: the one line to remember, at most 50 letters. Money is ₹ (never Rs), dollars as USD 420,000. WHY: the reason in one to three short sentences. Never write "the class says" or a line number there.
8. Rules as at 31 December 2026. If you think a line of the class is wrong or outdated, do not ask about it; list it at the end under DOUBTS.

## Write exactly in this form, plain text, one blank line between questions (no tables, no bold, no code block). **Every line of the form on its own line**, in this order, and RIGHT always there
Q: {code}-1
USE: quiz
TOPIC: two to four words
LINES: N012 N014
STORY: only for a case or a situation longer than two sentences
ASK: the question
STATEMENT: only for "which statements are right" questions, one line for each statement
THEN: Which are right?   (only after STATEMENT lines)
A: text of the option | why it is wrong
B: text of the option
C: text of the option | why it is wrong
D: text of the option | why it is wrong
RIGHT: B
KEYS: 1 2 . 5 × 3 =        (only for sums)
BOARD: the line to remember
WHY: the reason

A sum without options has, in place of A to D and RIGHT:
ANSWER: 37.5
TOLERANCE: 0.01
UNIT: ₹ lakh
SLIP: 41.2 | You forgot to take off the margin.

## Before you save, be your own strictest reader
Solve every question again from ASK alone, without looking at RIGHT. If you get another answer, or two options could be right, write it anew. Then save everything as
**from_gemini.md** in this folder. Say at the top which Gemini and model you are. Write the questions yourself, one by one; do not write a program for it.

## The spoken words of the class
{lines}
"""
# a class id with x behind it (bfm/D03x): two cases more for the case test, where the classes of a module gave too few (1 Jan 2027: BFM module D had none)
CASES = '''Write **6 questions, all with USE: exam, as TWO CASES of 3 questions each** on this one class (for the case test and the full mock papers). Each case is a real
branch or treasury situation of 50 to 90 words with its own people and figures, written as STORY, the same words in all its 3 questions. The 3 questions ask different things
of the same case (one decision, one sum where the class teaches sums, one rule), each can be answered without the other two, and none shows the answer of another. The learners'''
def titles():
    c = json.loads((R / 'app/mock/catalog.json').read_text()); d = {k['id'].replace('.', '/'): k['t'] for s in c for k in s['classes']}
    return d | {'bfm/' + k['id']: k['t'] for k in json.loads((R / 'app/android/app/src/main/assets/content.json').read_text())['classes']}
def build(x):
    s, code = x.split('/'); i = code.removesuffix('x'); f = R / PATH[s] / i[0] / i / 'script_class.md'
    if not f.exists(): f = R / PATH[s] / {'A01': 'A/A1', 'A07': 'A/A9_incoterms'}[i] / 'script_class.md'
    t = f.read_text(encoding='utf-8'); title = titles()[f'{s}/{i}']
    L = [re.sub(r'\s+', ' ', l) for l in t.split('\n') if re.match(r'^[A-Z]{1,2}\d+\w* ·', l) or l.startswith('## ')]
    assert len([l for l in L if l[0] != '#']) > 25, (x, len(L))
    text = TEXT if i == code else re.sub(r'Write \*\*\{n\} questions.*?The learners', lambda m: CASES, TEXT, flags=re.S).replace('USE: quiz\n', 'USE: exam\n').replace(', and, where the topic allows, one short CASE used\n   by 2 questions: write the same STORY in both, and let neither of the two show the answer of the other.', '.').replace('STORY: only for a case or a situation longer than two sentences', 'STORY: the case, the same words in its three questions')
    return f'QUIZ_{s.upper()}_{code.upper()}', text.format(name=NAME[s], cls=i, title=title, n=5 + exam(s, i), e=exam(s, i), code=f'{s}.{code}', lines='\n'.join(L))
if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if x[0] != '-']
    if '--show' in sys.argv: [print(build(x)[1]) for x in a]; sys.exit()
    # all requests in one upload: one by one took a minute each. A class that was asked before is left alone.
    sys.path.insert(0, str(R / 'tools/gemini')); import handoff
    have = handoff.drive('rclone', 'lsf', '--dirs-only', 'gd:_gemini/handoff').split(); d = pathlib.Path(tempfile.mkdtemp()); sent = []
    for x in a:
        n, t = build(x)
        if n + '/' in have and '--again' not in sys.argv: print(n, 'asked before'); continue
        (d / n).mkdir(); (d / n / 'to_gemini.md').write_text(t.replace('{now}', handoff.ist()) + handoff.WAKE, encoding='utf-8'); sent.append(n)
    if sent: handoff.drive('rclone', 'copy', str(d), 'gd:_gemini/handoff', '--transfers', '8')
    print(len(sent), 'sent')
