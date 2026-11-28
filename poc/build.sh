#!/usr/bin/env bash
# Builds the two jars the browser needs: ecj.jar (the compiler) and fhrunner.jar (our runner).
# Needs a JDK 17+ on the build machine. Run from anywhere:  bash poc/build.sh
set -euo pipefail
cd "$(dirname "$0")"
ECJ_VERSION=3.46.100
if [ ! -f ecj.jar ]; then
  curl -fsSL -o ecj.jar "https://repo.maven.apache.org/maven2/org/eclipse/jdt/ecj/$ECJ_VERSION/ecj-$ECJ_VERSION.jar"
fi
rm -rf runner/classes && mkdir -p runner/classes
javac --release 17 -cp ecj.jar -d runner/classes runner/FhRunner.java runner/FhGuard.java
(cd runner/classes && jar cf ../../fhrunner.jar .)
rm -rf runner/classes
ls -la ecj.jar fhrunner.jar
