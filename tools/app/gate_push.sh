#!/usr/bin/env bash
# Puts app/stream/worker.js on Cloudflare as "officeros-gate". Its settings and its secret word stay as they are.
set -euo pipefail
cd "$(dirname "$0")/../.."; A=https://api.cloudflare.com/client/v4/accounts; AC=$(curl -sf $A | python3 -c "import json,sys;print(json.load(sys.stdin)['result'][0]['id'])")
node app/stream/test.mjs
curl -s -X PUT "$A/$AC/workers/scripts/officeros-gate/content" -F 'metadata={"main_module":"worker.js"};type=application/json' -F "worker.js=@app/stream/worker.js;type=application/javascript+module" | python3 -c "import json,sys;d=json.load(sys.stdin);print('on Cloudflare:',d['success'],d['errors']);sys.exit(not d['success'])"
