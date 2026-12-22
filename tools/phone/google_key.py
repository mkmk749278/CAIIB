#!/usr/bin/env python3
"""Replace the Google Drive key everywhere, from the owner's phone (Termux), 2026-12-22. Stdlib only; never prints a key, secret or token.

Before: a "Desktop app" client made in our Google Cloud project, its JSON in the phone's Downloads (client_secret_*.json).
  curl -sL https://raw.githubusercontent.com/mkmk749278/CAIIB/<commit>/tools/phone/google_key.py -o ~/google_key.py && python ~/google_key.py
1. One Google sign-in with the new key; checks the account opens CAIIB and the job queue, and that the sign-in is a lasting one.
2. This phone: every rclone Drive remote of the same account moves to the new key (settings backed up, put back if one stops working).
3. GitHub: CAIIB (one secret, key inside the token) and Margin-of-Error (three secrets). Other projects' secrets are listed by name only, not changed.
4. Claude environment: the three lines go on the clipboard, to be pasted over the old three.
The old key is not touched: delete it in Google Cloud only after Claude has checked that nothing uses it any more.
"""
import base64, configparser, glob, hashlib, http.server, json, os, secrets, shutil, subprocess, sys, time, urllib.error, urllib.parse, urllib.request

CAIIB, PENDING = "1Yw1b2rwppOtup_eCRE5fLP0zLM9qAIXe", "15qwYCCI9-9CNI10wuUjstH13jgi_VvvA"
OWNER = "mkmk749278"
DOWNLOADS = [os.environ.get("DOWNLOADS", "/storage/emulated/0/Download"), os.path.expanduser("~/storage/downloads")]
AUTH, TOKEN, API = "https://accounts.google.com/o/oauth2/v2/auth", os.environ.get("TOKEN_URL", "https://oauth2.googleapis.com/token"), os.environ.get("API_URL", "https://www.googleapis.com/drive/v3")


def run(*cmd, **kw):
    try:
        return subprocess.run(cmd, capture_output=True, text=True, stdin=None if "input" in kw else subprocess.DEVNULL, **kw)
    except (FileNotFoundError, subprocess.TimeoutExpired) as e:
        return subprocess.CompletedProcess(cmd, 127, "", type(e).__name__)


def client():
    found = sorted({os.path.realpath(f) for d in DOWNLOADS for f in glob.glob(os.path.join(d, "client_secret_*.json"))}, key=os.path.getmtime)
    if not found:
        sys.exit("No client_secret_….json in Downloads. Download it from Google Cloud first (if it is there: run  termux-setup-storage , tap Allow, run this again).")
    try:
        c = json.load(open(found[-1])).get("installed")
    except ValueError:
        c = None
    if not c:
        sys.exit("That file is not a 'Desktop app' key. In Google Cloud make a client of type Desktop app and download it again.")
    if time.time() - os.path.getmtime(found[-1]) > 86400:
        sys.exit("The newest key file in Downloads is older than a day, so it is not the new one. Download the new key, then run this again.")
    return c["client_id"], c["client_secret"], found[-1]


def sign_in(cid, sec):
    state, verifier = secrets.token_urlsafe(16), secrets.token_urlsafe(64)

    class H(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            q = dict(urllib.parse.parse_qsl(urllib.parse.urlparse(self.path).query))
            if "code" in q and q.get("state") == state: self.server.code = q["code"]
            elif "error" in q: self.server.err = q["error"]
            self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8"); self.end_headers()
            self.wfile.write(b"<h2 style='font-family:sans-serif'>Go back to Termux.</h2>")

        def log_message(self, *a): pass

    srv = http.server.HTTPServer(("127.0.0.1", 0), H); srv.code = srv.err = None
    back = f"http://127.0.0.1:{srv.server_port}"
    url = AUTH + "?" + urllib.parse.urlencode({
        "client_id": cid, "redirect_uri": back, "response_type": "code", "scope": "https://www.googleapis.com/auth/drive", "access_type": "offline",
        "prompt": "consent select_account", "state": state, "code_challenge_method": "S256",
        "code_challenge": base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest()).rstrip(b"=").decode()})
    print("\nChrome opens now. Choose the Google account that owns the CAIIB folder.")
    print("If it says 'Google hasn't verified this app': Advanced, then Go to … , then Allow.\n")
    if run("termux-open-url", url).returncode: print("Copy this link into Chrome:\n" + url + "\n")
    while not (srv.code or srv.err): srv.handle_request()
    if srv.err: sys.exit(f"Google stopped the sign-in: {srv.err}. Nothing was changed.")
    form = {"client_id": cid, "client_secret": sec, "code": srv.code, "code_verifier": verifier, "grant_type": "authorization_code", "redirect_uri": back}
    try:
        with urllib.request.urlopen(TOKEN, urllib.parse.urlencode(form).encode(), timeout=60) as r: t = json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"Google said no: {e.read().decode(errors='replace')[:200]}. Nothing was changed.")
    if "refresh_token" not in t: sys.exit("Google gave no lasting sign-in. Nothing was changed. Send Claude a screenshot.")
    if t.get("refresh_token_expires_in"):
        sys.exit("This Google project is in 'Testing', so the sign-in would die in 7 days. In Google Cloud: Google Auth Platform, Audience, Publish app. Then run this again. Nothing was changed.")
    return t


def opens(access, folder):
    req = urllib.request.Request(f"{API}/files/{folder}?fields=name", headers={"Authorization": "Bearer " + access})
    try:
        with urllib.request.urlopen(req, timeout=60) as r: return json.load(r).get("name")
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors="replace")
        if "accessNotConfigured" in body or "has not been used" in body: sys.exit("Google Drive API is off in this project. Turn it on, wait a minute, run this again. Nothing was changed.")
        return None


def phone(cid, sec, token, access):
    conf = run("rclone", "config", "file").stdout.strip().splitlines()[-1]
    keep = f"{conf}.before_key_{int(time.time())}"; shutil.copy2(conf, keep)
    c = configparser.RawConfigParser(delimiters=("=",)); c.optionxform = str; c.read(conf, encoding="utf-8")
    good = True
    for r in [s for s in c.sections() if c.get(s, "type", fallback="") == "drive"]:
        old = dict(c.items(r)); root = old.get("root_folder_id") or "root"
        if not opens(access, root): print(f"  {r}: another account, left as it was"); continue
        for k, v in (("client_id", cid), ("client_secret", sec), ("token", token)): c.set(r, k, v)
        write(c, conf)
        if run("rclone", "lsf", "--max-depth", "1", "--retries", "2", f"{r}:").returncode == 0: print(f"  {r}: on the new key"); continue
        good = False; print(f"  {r}: did not work, put back as it was")
        for k in ("client_id", "client_secret", "token"):
            if k in old: c.set(r, k, old[k])
            else: c.remove_option(r, k)
        write(c, conf)
    return good


def write(c, conf):
    tmp = conf + ".tmp"
    with os.fdopen(os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600), "w", encoding="utf-8") as h: c.write(h)
    os.replace(tmp, conf)


def github(values):
    if run("gh", "auth", "status").returncode: print("  gh is not signed in on this phone: GitHub not changed"); return False
    good = True
    for repo, vals in values.items():
        for name, v in vals.items():
            ok = run("gh", "secret", "set", name, "--repo", f"{OWNER}/{repo}", input=v).returncode == 0
            good &= ok; print(f"  {repo} {name}: {'saved' if ok else 'FAILED'}")
    return good


def main():
    cid, sec, path = client()
    print(f"New key: {os.path.basename(path)[:28]}…")
    t = sign_in(cid, sec); access = t["access_token"]
    if not (opens(access, CAIIB) and opens(access, PENDING)):
        sys.exit("Signed in, but this account does not open the CAIIB folder and the job queue. Nothing was changed. Run it again with the other account.")
    print("Signed in; CAIIB and the job queue open.\n\nThis phone:")
    exp = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(time.time() + 3000))
    live = json.dumps({"access_token": access, "token_type": "Bearer", "refresh_token": t["refresh_token"], "expiry": exp})
    good = phone(cid, sec, live, access)
    bare = {"access_token": "", "token_type": "Bearer", "refresh_token": t["refresh_token"], "expiry": "2000-01-01T00:00:00Z"}
    three = {"GDRIVE_CLIENT_ID": cid, "GDRIVE_CLIENT_SECRET": sec, "GDRIVE_RCLONE_TOKEN": json.dumps(bare, separators=(",", ":"))}
    print("\nGitHub:")
    good &= github({"CAIIB": {"GDRIVE_RCLONE_TOKEN": json.dumps({**bare, "client_id": cid, "client_secret": sec}, separators=(",", ":"))}, "Margin-of-Error": three})
    for repo in ("Be-Practical-with-Kishore", "lumin-studio", "The-Mechanical-Paradox"):
        rows = [" ".join(l.split()[:2])[:42] for l in run("gh", "secret", "list", "--repo", f"{OWNER}/{repo}").stdout.splitlines() if l.startswith("GDRIVE")]
        print(f"  {repo} (not changed): {'; '.join(rows) or 'none'}")
    block = "\n".join(f"{k}={v}" for k, v in three.items())
    if run("termux-clipboard-set", input=block, timeout=20).returncode == 0: print("\nClaude environment: the three new lines are on your clipboard.")
    else:
        f = os.path.join(DOWNLOADS[0], "claude_lines.txt"); open(f, "w").write(block)
        print("\nClaude environment: the three new lines are in Downloads, claude_lines.txt. Delete that file after pasting.")
    if good: os.remove(path); print("The key file is removed from Downloads.")
    print("\nAll done. Send Claude a screenshot of this." if good else "\nPart of it failed; the old key still works. Send Claude a screenshot of this.")


if __name__ == "__main__":
    main()
