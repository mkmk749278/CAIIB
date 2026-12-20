#!/data/data/com.termux/files/usr/bin/bash
# One-time YouTube sign-in for the OfficerOS channel, run on the owner's phone (Termux).
# Asks for the OAuth client ID and secret (typed on the phone, never shown in chat), opens Google's sign-in page,
# catches the answer on the phone itself, and saves the token straight into the GitHub secret YT_OAUTH_TOKEN.
# It also copies the same token to the clipboard (Termux:API) or to ~/yt_oauth_token.json, so it can be pasted
# into the cloud environment's variable YT_OAUTH_TOKEN. Delete that file afterwards.
set -e
pkg install -y python gh >/dev/null 2>&1 || true
gh auth status >/dev/null 2>&1 || gh auth login -h github.com -p https -w </dev/tty
read -r -p "OAuth client ID: " CID </dev/tty
read -r -s -p "OAuth client secret (hidden): " CSEC </dev/tty; echo
export CID CSEC
TOKEN=$(python3 - <<'PY'
import os, json, secrets, hashlib, base64, urllib.parse, urllib.request, http.server, subprocess, sys
cid, csec = os.environ['CID'].strip(), os.environ['CSEC'].strip()
scopes = ['https://www.googleapis.com/auth/youtube.upload',
          'https://www.googleapis.com/auth/youtube.force-ssl',
          'https://www.googleapis.com/auth/yt-analytics.readonly',
          'https://www.googleapis.com/auth/yt-analytics-monetary.readonly']
ver = secrets.token_urlsafe(64)
chal = base64.urlsafe_b64encode(hashlib.sha256(ver.encode()).digest()).rstrip(b'=').decode()
state = secrets.token_urlsafe(16)
srv = http.server.HTTPServer(('127.0.0.1', 0), http.server.BaseHTTPRequestHandler)
redirect = f'http://127.0.0.1:{srv.server_port}'
got = {}
class H(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        q = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
        if 'code' in q or 'error' in q:
            got.update({k: v[0] for k, v in q.items()})
        self.send_response(200); self.end_headers()
        self.wfile.write(b'Done. Go back to Termux.')
    def log_message(self, *a): pass
srv.RequestHandlerClass = H
url = 'https://accounts.google.com/o/oauth2/v2/auth?' + urllib.parse.urlencode({
    'client_id': cid, 'redirect_uri': redirect, 'response_type': 'code', 'scope': ' '.join(scopes),
    'access_type': 'offline', 'prompt': 'consent select_account', 'state': state,
    'code_challenge': chal, 'code_challenge_method': 'S256'})
print('Opening Google sign-in. Choose the OfficerOS channel.', file=sys.stderr)
subprocess.run(['termux-open-url', url])
while 'code' not in got and 'error' not in got:
    srv.handle_request()
if got.get('state') != state or 'code' not in got:
    sys.exit(f"Sign-in failed: {got.get('error', 'state mismatch')}")
data = urllib.parse.urlencode({'code': got['code'], 'client_id': cid, 'client_secret': csec,
    'redirect_uri': redirect, 'grant_type': 'authorization_code', 'code_verifier': ver}).encode()
tok = json.load(urllib.request.urlopen('https://oauth2.googleapis.com/token', data))
if 'refresh_token' not in tok:
    sys.exit('No refresh token came back. Remove the app at myaccount.google.com/permissions and run again.')
print(json.dumps({'client_id': cid, 'client_secret': csec, 'refresh_token': tok['refresh_token'],
                  'scopes': scopes}, separators=(',', ':')))
PY
)
printf '%s' "$TOKEN" | gh secret set YT_OAUTH_TOKEN -R mkmk749278/CAIIB
if command -v termux-clipboard-set >/dev/null 2>&1; then
  printf '%s' "$TOKEN" | termux-clipboard-set && echo "Token copied to the clipboard: paste it as YT_OAUTH_TOKEN in the cloud environment, then copy something else."
else
  printf '%s' "$TOKEN" > ~/yt_oauth_token.json && chmod 600 ~/yt_oauth_token.json
  echo "Token saved in ~/yt_oauth_token.json (cat it, paste as YT_OAUTH_TOKEN in the cloud environment, then: rm ~/yt_oauth_token.json)"
fi
gh secret list -R mkmk749278/CAIIB | grep YT_OAUTH_TOKEN && echo "GitHub secret YT_OAUTH_TOKEN saved."
