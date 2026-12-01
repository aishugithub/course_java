#!/usr/bin/env bash
# Builds the two jars the browser needs and puts them in public/engine/:
#   ecj.jar      — the Eclipse Java compiler (EPL-2.0, downloaded once)
#   fhrunner.jar — our runner (FhRunner.java + FhGuard.java)
# Needs a JDK 17+ on the build machine. Run from anywhere:  bash engine/build.sh
set -euo pipefail
cd "$(dirname "$0")"
OUT=../public/engine
ECJ_VERSION=3.46.100
if [ ! -f "$OUT/ecj.jar" ]; then
  curl -fsSL -o "$OUT/ecj.jar" "https://repo.maven.apache.org/maven2/org/eclipse/jdt/ecj/$ECJ_VERSION/ecj-$ECJ_VERSION.jar"
fi
rm -rf classes && mkdir -p classes
javac --release 17 -cp "$OUT/ecj.jar" -d classes FhRunner.java FhGuard.java
(cd classes && jar cf "../$OUT/fhrunner.jar" .)
rm -rf classes
ls -la "$OUT/ecj.jar" "$OUT/fhrunner.jar"
