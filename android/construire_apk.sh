#!/usr/bin/env bash
# Construit l'APK de test du Pré Fleuri à partir de web/ (sans Gradle).
# Usage : ANDROID_HOME=/chemin/sdk bash android/construire_apk.sh   → dist/LePreFleuri.apk
# Il faut : JDK 17+, Android SDK avec platforms;android-34 et build-tools;34.0.0.
set -euo pipefail
cd "$(dirname "$0")/.."
: "${ANDROID_HOME:?Indique ANDROID_HOME (dossier du SDK Android)}"
BT="$ANDROID_HOME/build-tools/35.0.0"; JAR="$ANDROID_HOME/platforms/android-34/android.jar"
OUT=dist/apk; rm -rf "$OUT"; mkdir -p "$OUT/assets/www" "$OUT/classes" "$OUT/res"
# fichiers du jeu (sans les sources de travail)
cp -r web/. "$OUT/assets/www/"
"$BT/aapt2" compile --dir android/res -o "$OUT/res.zip"
"$BT/aapt2" link -I "$JAR" --manifest android/AndroidManifest.xml -A "$OUT/assets" "$OUT/res.zip" -o "$OUT/base.apk" --java "$OUT/gen" --auto-add-overlay
javac -g -source 8 -target 8 -XDstringConcat=inline -nowarn -classpath "$JAR" -d "$OUT/classes" $(find android/src "$OUT/gen" -name '*.java') 2>&1 | grep -v "bootstrap\|warning" || true
(cd "$OUT/classes" && jar cf ../classes.jar .)
"$BT/d8" --min-api 24 --lib "$JAR" --output "$OUT" "$OUT/classes.jar"
(cd "$OUT" && zip -qj base.apk classes.dex)
"$BT/zipalign" -f -p 4 "$OUT/base.apk" "$OUT/aligned.apk"
KS=android/cle-test.jks
[ -f "$KS" ] || keytool -genkeypair -keystore "$KS" -storepass prefleuri -keypass prefleuri -alias test -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Le Pre Fleuri test" >/dev/null 2>&1
"$BT/apksigner" sign --ks "$KS" --ks-pass pass:prefleuri --key-pass pass:prefleuri --out dist/LePreFleuri.apk "$OUT/aligned.apk"
"$BT/apksigner" verify dist/LePreFleuri.apk && ls -lh dist/LePreFleuri.apk
