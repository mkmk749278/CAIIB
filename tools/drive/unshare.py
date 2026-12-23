"""Take "anyone with the link" off one Drive file or folder (SHARE_ID). Called by drive.sh unshare, which sets the
RCLONE_CONFIG_GD_* variables. Named people keep their access."""
import json, os, urllib.error, urllib.parse, urllib.request
tok = json.loads(os.environ["RCLONE_CONFIG_GD_TOKEN"])
access = tok.get("access_token", "")
if tok.get("refresh_token") and os.environ.get("RCLONE_CONFIG_GD_CLIENT_ID"):
    body = urllib.parse.urlencode({"client_id": os.environ["RCLONE_CONFIG_GD_CLIENT_ID"], "grant_type": "refresh_token",
                                   "client_secret": os.environ["RCLONE_CONFIG_GD_CLIENT_SECRET"],
                                   "refresh_token": tok["refresh_token"]}).encode()
    access = json.load(urllib.request.urlopen("https://oauth2.googleapis.com/token", body, 60))["access_token"]
base = f"https://www.googleapis.com/drive/v3/files/{os.environ['SHARE_ID']}/permissions"
def call(url, method="GET"):
    r = urllib.request.urlopen(urllib.request.Request(url, method=method, headers={"Authorization": f"Bearer {access}"}), None, 60).read()
    return json.loads(r) if r else {}
try:
    call(base + "/anyoneWithLink", "DELETE")
except urllib.error.HTTPError as e:
    if e.code != 404: raise SystemExit(f"Drive refused: {e.code} {e.read().decode()[:300]}")
left = call(base + "?fields=permissions(type,role)")["permissions"]
print("public link:", "STILL ON" if any(p["type"] == "anyone" for p in left) else "off",
      "| people with access:", ", ".join(p["role"] for p in left if p["type"] == "user"))
