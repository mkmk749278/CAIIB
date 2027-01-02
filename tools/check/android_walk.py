#!/usr/bin/env python3
"""Walks through the installed app on an emulator: pictures, a video that really plays, start time and dropped frames. Used by .github/workflows/android-check.yml.

  python3 tools/check/android_walk.py <apk> <out folder>"""
import json, pathlib, re, subprocess, sys, time
APK, OUT = sys.argv[1], pathlib.Path(sys.argv[2]); OUT.mkdir(parents=True, exist_ok=True); P = 'in.officeros.app.preview'; R = {}
def adb(*a, raw=False):
    r = subprocess.run(['adb', *a], capture_output=True, timeout=120); return r.stdout if raw else r.stdout.decode(errors='replace')
def sh(c): return adb('shell', c)
def shot(n): (OUT / f'{n}.png').write_bytes(adb('exec-out', 'screencap', '-p', raw=True))
def nodes():
    for _ in range(6):
        sh('uiautomator dump /sdcard/u.xml'); x = adb('exec-out', 'cat', '/sdcard/u.xml')
        if '<node' in x: return [(m[1] or m[2], [int(v) for v in m[3:7]]) for m in (re.search(r'text="([^"]*)".*?content-desc="([^"]*)".*?bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', n) for n in x.split('<node ')[1:]) if m for m in [[m[0], *m.groups()]]]
        time.sleep(1)
    return []
OURS = next(c['t'] for c in json.loads((pathlib.Path(__file__).parents[2] / 'app/android/app/src/main/assets/content.json').read_text())['classes'] if c['id'] == 'A03')
TABS = {'Today', 'Classes', 'Tests', 'Revise', 'Practise', 'Learn', 'Mistakes'}
def tap(t, wait=1.2):  # what lies under the tab bar is scrolled into view first
    for k in range(12):
        L = nodes(); tabs = [n for n, (a, b, c, d) in L if n in TABS and b > H * .85]
        for n, (a, b, c, d) in L:
            if n == t and c > a and d > b and not (len(tabs) > 2 and t not in TABS and (b + d) / 2 > H * .88) and not (not tabs and k < 10 and (b + d) / 2 > H * .94):
                if not any(n2 == t and abs(y[1] - b) < 3 for n2, y in nodes()): break  # still sliding: look again
                print(f'tap {t} at {(a + c) // 2},{(b + d) // 2}, look {k}'); sh(f'input tap {(a + c) // 2} {(b + d) // 2}'); time.sleep(wait); return
        else:
          if k: sh(f'input swipe 30 {H // 3} 30 {H * 3 // 4} 400' if k < 3 else f'input swipe 30 {H * 2 // 3} 30 {H // 3} 400'); time.sleep(.8)  # along the empty edge: on a slow phone a drag over a row can count as a tap
    shot('missing'); raise SystemExit(f'"{t}" is not on the screen: {[n for n, _ in nodes() if n]}')
def alive(where):
    if not sh(f'pidof {P}').strip(): (OUT / 'crash.txt').write_text(adb('logcat', '-d', '-b', 'crash')); raise SystemExit(f'the app died at: {where}')
def frames(name, act):
    sh(f'dumpsys gfxinfo {P} reset'); act(); g = sh(f'dumpsys gfxinfo {P}'); f = lambda p: (re.search(p, g) or [0, '?'])[1]
    R[name] = {'frames': f(r'Total frames rendered: (\d+)'), 'janky': f(r'Janky frames: (\d+ \([\d.]+%\))'), **{f'p{q}': f(rf'{q}th percentile: (\d+)ms') for q in (50, 90, 95, 99)}}
def flings(n, x1, y1, x2, y2):
    for _ in range(n): sh(f'input swipe {x1} {y1} {x2} {y2} 120'); time.sleep(.7)

print(adb('install', '-r', '-g', APK)); W, H = [int(v) for v in re.findall(r'(\d+)x(\d+)', sh('wm size'))[-1]]
sh('settings put global hidden_api_policy 1'); sh('settings put secure immersive_mode_confirmations confirmed'); t = []
for _ in range(7): sh(f'am force-stop {P}'); time.sleep(1.5); t.append(int((re.search(r'TotalTime: (\d+)', sh(f'am start -W -n {P}/com.officeros.MainActivity')) or [0, 0])[1])); time.sleep(1.5)
R['cold start ms'] = t; alive('start'); shot('00_welcome')
tap('Start learning', 2); alive('welcome'); shot('01_today')
tap('Classes'); shot('02_classes'); frames('scroll the class list', lambda: [flings(5, W // 2, H * 3 // 4, W // 2, H // 4), flings(7, W // 2, H // 4, W // 2, H * 3 // 4)]); alive('classes')
tap('Forex Buying and Selling Rates, TT and Bill Rates Explained', 2); shot('03_class'); tap('Play the class', 14); shot('04_playing'); time.sleep(6); shot('05_playing'); alive('video'); R['player'] = [l.split('officeros')[-1].strip(' :') for l in adb('logcat', '-d', '-s', 'officeros').split('\n') if ' officeros' in l][:12]
sh('input keyevent BACK'); time.sleep(1.5); adb('logcat', '-c')
tap(OURS, 2); tap('Play the class', 4); shot('15_ours'); tap('Captions', 2); shot('15b_captions'); tap('Read along', 2); shot('15c_read_along'); tap('Read along'); tap('Video quality'); shot('15d_quality'); tap('480p', 9); tap('Speed 1×'); [tap('Faster', .2) for _ in range(3)]; shot('15e_speed'); sh('input keyevent BACK'); time.sleep(1)
def knob(n):  # the controls go by themselves after three seconds, sooner than the screen can be read: show them, then touch where the button was last seen
    for i in range(10):
        L = nodes()
        if n == 'Pause' and i > 3 and any(x == 'Play' for x, _ in L): return  # paused by the blind touch below
        for x, (a, b, c, d) in L:
            if x == n: sh(f'input tap {(a + c) // 2} {(b + d) // 2}'); time.sleep(.6); return
        v = next((v for x, v in L if x.startswith('Video') and x != 'Video quality'), None)
        if v: sh(f'input tap {(v[0] + v[2]) // 2} {(v[1] * 3 + v[3]) // 4}' + (f'; sleep 0.5; input tap {(v[0] + v[2]) // 2} {(v[1] + v[3]) // 2}' if n == 'Pause' and i > 2 else ''))  # a slow phone never lets Pause be read in time: it stands in the middle
    shot('missing'); raise SystemExit(f'the player has no "{n}"')
knob('Pause'); knob('Whole screen'); time.sleep(2.5); shot('15f_whole'); knob('Play'); time.sleep(5); shot('15g_whole_words'); sh('input keyevent BACK'); time.sleep(2); shot('15h_back'); alive('the new player'); time.sleep(75); shot('16_ours_after_renewal'); alive('our own player')
R['our player'] = L = [l.split('officeros')[-1].strip(' :') for l in adb('logcat', '-d', '-s', 'officeros').split('\n') if ' officeros' in l]
if not any('playing true' in l for l in L): raise SystemExit(f'our own player did not play: {L}')
if [n for n, _ in nodes() if n in ('Try again', 'Sign in')]: raise SystemExit(f'our own player stopped: {L}')
tap('Notes of this class', 5); shot('17_notes'); flings(2, W // 2, H * 3 // 4, W // 2, H // 4); shot('17b_notes'); alive('notes'); tap('Print, save or send'); shot('17c_print'); tap('Print on A4 paper', 6); shot('17d_printing'); sh('input keyevent BACK'); time.sleep(2); alive('print')
sh('cmd uimode night yes'); time.sleep(4); shot('17e_notes_night'); tap('Print, save or send'); shot('17f_sheet_night'); tap('Pages in my theme', 2) if any(n.startswith('Pages in my theme') for n, _ in nodes()) or int(sh('getprop ro.build.version.sdk').strip()) > 28 else None; sh('input keyevent BACK'); time.sleep(2); shot('17g_white_pages'); alive('notes in the theme'); sh('cmd uimode night no'); time.sleep(3)
sh('input keyevent BACK'); time.sleep(1.5)
# kept on the phone, then played with no internet at all
tap('Save to watch offline', 12); shot('18_saved'); R['saved'] = []
for _ in range(8):  # the download may still run, and a slow phone reads its screen late
    R['saved'] = [n for n, _ in nodes() if 'aved' in n]
    if R['saved']: break
    time.sleep(2)
if not R['saved']: raise SystemExit('the class was not saved')
sh('input keyevent BACK'); time.sleep(1); sh('svc wifi disable; svc data disable'); adb('reverse', '--remove-all'); adb('logcat', '-c'); time.sleep(3)
for _ in range(4):  # the list is still sliding back on a slow phone: be sure it is our class that opened
    tap(OURS, 3); L = nodes()
    if any(n == OURS for n, _ in L) and not any(n == 'Revise' for n, _ in L): break
    sh('input keyevent BACK'); time.sleep(3)
tap(next(n for n, _ in L if n.startswith('Play')), 8); shot('18b_offline'); alive('offline')
if 'playing true' not in adb('logcat', '-d', '-s', 'officeros'): raise SystemExit('the saved class did not play without internet')
sh('svc wifi enable; svc data enable'); adb('reverse', 'tcp:8787', 'tcp:8787'); time.sleep(4)
R['webview'] = (re.search(r'com\S*webview\S*, [\d.]+', sh('dumpsys webviewupdate')) or ['?'])[0]
sh('input keyevent BACK'); time.sleep(1.5); alive('leaving the video'); s = adb('exec-out', 'run-as', P, 'cat', 'files/state.json'); shot('06_place_kept')
tap('Tests'); tap('Dearer', 4); shot('07_warm'); tap('Quick ten', 2); tap('Quick ten');  # the explanation unfolds and moves the page: a slow phone is touched twice
tap('Coach'); tap('Start the test', 2); shot('08_question')
tap('Vostro'); tap('Sure'); tap('Check', 2.5); shot('09_told'); frames('swipe the questions', lambda: [flings(6, W * 9 // 10, H // 2, W // 10, H // 2), flings(6, W // 10, H // 2, W * 9 // 10, H // 2)])
tap('Calculator'); [tap(k, .3) for k in ('8', '5', 'Times', '9', 'Equals')]; shot('10_calculator'); sh('input keyevent BACK'); time.sleep(1); sh('input keyevent BACK'); time.sleep(1); alive('test')
tap('Today'); tap('You and settings'); shot('12_you'); tap('Ocean'); shot('13_ocean'); tap('Privacy'); shot('14_privacy'); sh('input keyevent BACK'); time.sleep(1); sh('input keyevent BACK'); time.sleep(1); alive('settings')
tap('Classes'); tap('Search', 2); sh('input text TT%srate'); time.sleep(2); shot('19_search'); R['found'] = [n for n, _ in nodes() if 'class ' in n][:5]; sh('input keyevent BACK'); time.sleep(1); [sh('input keyevent BACK') for _ in range(1) if any(n == 'Search' for n, _ in nodes()) and not any(n == 'Revise' for n, _ in nodes())]; time.sleep(1); alive('search')
# the bank section: its own pages, one round against the clock, and back
sh(f'am force-stop {P}'); time.sleep(1); sh(f'am start -W -n {P}/com.officeros.MainActivity'); time.sleep(4); tap(next(n for n, _ in nodes() if n.endswith('Change the subject'))); [sh(f'input swipe {W // 2} {H * 3 // 4} {W // 2} {H // 3} 250') for _ in range(2)]; time.sleep(1); tap('Bank exams', 5); shot('20_bank')
tap('Learn'); shot('20b_bank_learn'); tap('Multiplying fast'); shot('20c_bank_topic'); tap('Try a few, explained one by one', 2); tap('C'); shot('20d_bank_try'); sh('input keyevent BACK'); time.sleep(1); sh('input keyevent BACK'); time.sleep(1); tap('Practise'); tap('Start a new ten', 2); shot('20e_bank_ten')
for k in range(9): tap('B', .4); tap('Next' if k % 3 else 'Leave it', .6)
shot('20f_bank_last'); R['bank clock'] = [n for n, _ in nodes() if re.match(r'\d+ min left|\d:\d\d', n)]; tap('B', .4); tap('Finish', 2); any(n == 'Finish now' for n, _ in nodes()) and tap('Finish now', 2); shot('20g_bank_result'); alive('the bank section'); tap('Back', 1); tap('Mistakes'); shot('20h_bank_mistakes')
tap(next(n for n, _ in nodes() if n.endswith('Change the subject'))); tap('CAIIB and JAIIB', 2); tap('Today')
sh(f'am force-stop {P}'); time.sleep(1); sh(f'am start -W -n {P}/com.officeros.MainActivity'); time.sleep(2); shot('11_after_restart'); alive('restart')
R['texts after restart'] = [n for n, _ in nodes() if n][:14]; m = sh(f'dumpsys meminfo {P}'); R['memory MB'] = (re.search(r'TOTAL(?: PSS:)?\s+(\d+)', m) or [0, '0'])[1]
(OUT / 'webview.txt').write_text('\n'.join(l for l in adb('logcat', '-d').split('\n') if re.search(r'chromium|cr_|WebView|YouTube| officeros|AndroidRuntime', l))[-40000:])
(OUT / 'result.json').write_text(json.dumps(R, indent=1, ensure_ascii=False)); print(json.dumps(R, indent=1, ensure_ascii=False))
