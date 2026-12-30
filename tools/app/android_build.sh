#!/usr/bin/env bash
# Builds the Android app for a phone and puts it in Drive: app/OfficerOS_<number>.apk
#   tools/app/android_build.sh <number>        (the number must rise with every file sent, or the phone refuses the update)
# Needs ANDROID_HOME. The preview key lives in Drive _keys/ (never in git); it signs only the by-hand preview app, never the Play Store one.
set -euo pipefail
R=$(cd "$(dirname "$0")/../.." && pwd); N=$1; K=$(mktemp -d); trap 'rm -rf "$K"' EXIT
"$R/tools/drive/drive.sh" rclone copy gd:_keys "$K" --include 'officeros_preview.*'
[ -s "$K/officeros_preview.jks" ] || { echo "no key in Drive _keys/: stop, a new key would force everyone to uninstall"; exit 1; }
# sign-in: Firebase's own file, kept beside the key; without it the app is built with no sign-in
"$R/tools/drive/drive.sh" rclone copy gd:_keys "$K" --include 'google-services.json'; if [ -s "$K/google-services.json" ]; then export OOS_FIREBASE="$K/google-services.json"; echo "with sign-in"; else echo "NO sign-in in this build"; fi
node "$R/tools/check/mock_questions.js"; node "$R/tools/app/android_content.js"
cd "$R/app/android"; OOS_KEY="$K/officeros_preview.jks" OOS_KEY_PASS="$(cat "$K/officeros_preview.pass")" OOS_BUILD=$N ./gradlew :app:assemblePreview --console=plain -q
A="$R/.cache/OfficerOS_$N.apk"; mkdir -p "$R/.cache"; cp app/build/outputs/apk/preview/app-preview.apk "$A"; ls -l "$A" | awk '{print $5/1048576 " MB"}'
"$ANDROID_HOME"/build-tools/37.0.0/apksigner verify --print-certs "$A" | grep -E "SHA-(256|1) digest" | head -2
"$R/tools/drive/drive.sh" rclone copy "$A" gd:app/
