#!/bin/sh
# Rebuild decision appendices, links, Contents and HTML for every document.
# Run from the project root (Course-december-day2): sh tools/build.sh
set -e
T=../../tools
D=../../requirements/DECISIONS.md
cd artifacts/refined
node $T/linkdec.js master-test-plan.md $D 10
node $T/toc.js master-test-plan.md
node $T/linkdec.js test-analysis.md $D 8
node $T/linkids.js test-analysis.md B C
node $T/toc.js test-analysis.md
node $T/linkdec.js test-design-cart.md $D 8
node $T/linkids.js test-design-cart.md S O
node $T/xlink.js test-design-cart.md test-analysis.md C B
node $T/toc.js test-design-cart.md
for f in master-test-plan test-analysis test-design-cart; do node $T/md2html.js $f.md $f.html; done
