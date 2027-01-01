#!/usr/bin/env bash
# Builds the Android app for a phone and puts it in Drive: app/OfficerOS_<number>.apk
#   tools/app/android_build.sh <number>        (the number must rise with every file sent, or the phone refuses the update)
# Needs ANDROID_HOME. The preview key lives in Drive _keys/ (never in git); it signs only the by-hand preview app, never the Play Store one.
#   tools/app/android_build.sh play <number>   the package for the Play Store: app/OfficerOS_play_<number>.aab, signed with the upload key from My Drive/OfficerOS_private
#                                              (outside CAIIB/, which the Geminis can read). It stops if Firebase does not know the app in.officeros.app yet.
set -euo pipefail
R=$(cd "$(dirname "$0")/../.." && pwd); PLAY=; [ "$1" = play ] && { PLAY=1; shift; }; N=$1; K=$(mktemp -d); trap 'rm -rf "$K"' EXIT
"$R/tools/drive/drive.sh" rclone copy gd:_keys "$K" --include 'officeros_preview.*'
[ -s "$K/officeros_preview.jks" ] || { echo "no key in Drive _keys/: stop, a new key would force everyone to uninstall"; exit 1; }
# sign-in: Firebase's own file, kept beside the key; without it the app is built with no sign-in
"$R/tools/drive/drive.sh" rclone copy gd:_keys "$K" --include 'google-services.json'; if [ -s "$K/google-services.json" ]; then export OOS_FIREBASE="$K/google-services.json"; echo "with sign-in"; else echo "NO sign-in in this build"; fi
node "$R/tools/check/mock_questions.js"; node "$R/tools/app/android_content.js"
if [ -n "$PLAY" ]; then
  "$R/tools/drive/drive.sh" rclone copy "gd,root_folder_id=root:OfficerOS_private" "$K" --include 'officeros_upload.*'; [ -s "$K/officeros_upload.jks" ] || { echo "no upload key"; exit 1; }
  python3 -c "import json,sys;d=json.load(open(sys.argv[1]));sys.exit('in.officeros.app' not in [c['client_info']['android_client_info']['package_name'] for c in d['client']])" "$K/google-services.json" || { echo "Firebase has no app in.officeros.app yet: sign-in would be missing"; exit 1; }
  python3 -c "import json,sys;d=json.load(open(sys.argv[1]));sys.exit(not any(o['client_type']==3 for c in d['client'] if c['client_info']['android_client_info']['package_name']=='in.officeros.app' for o in c['oauth_client']))" "$K/google-services.json" || { echo "google-services.json has no Web client: switch Google on in Firebase (Authentication, Sign-in method), download the file again and put it in Drive _keys/"; exit 1; }
  cd "$R/app/android"; OOS_KEY="$K/officeros_upload.jks" OOS_KEY_PASS="$(cat "$K/officeros_upload.pass")" OOS_BUILD=$N ./gradlew :app:bundleRelease --console=plain -q
  A="$R/.cache/OfficerOS_play_$N.aab"; mkdir -p "$R/.cache"; cp app/build/outputs/bundle/release/app-release.aab "$A"; jarsigner -verify "$A" | grep -m1 verified; ls -l "$A" | awk '{print $5/1048576 " MB"}'
  "$R/tools/drive/drive.sh" rclone copy "$A" gd:app/; exit 0
fi
cd "$R/app/android"; OOS_KEY="$K/officeros_preview.jks" OOS_KEY_PASS="$(cat "$K/officeros_preview.pass")" OOS_BUILD=$N ./gradlew :app:assemblePreview --console=plain -q
A="$R/.cache/OfficerOS_$N.apk"; mkdir -p "$R/.cache"; cp app/build/outputs/apk/preview/app-preview.apk "$A"; ls -l "$A" | awk '{print $5/1048576 " MB"}'
"${ANDROID_HOME:-/opt/android}"/build-tools/37.0.0/apksigner verify --print-certs "$A" | grep -E "SHA-(256|1) digest" | head -2
"$R/tools/drive/drive.sh" rclone copy "$A" gd:app/
