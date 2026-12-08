#!/bin/bash
# Rebuild js/data-unit2.js from the per-lesson sources in tools/unit2/.
cd "$(dirname "$0")/../.."
{ printf "(function (global) {\n  'use strict';\n  const EFZ = global.EFZ = global.EFZ || {};\n"
  for l in 06 07 08 09 10; do echo; cat tools/unit2/L$l.js; done
  printf "\n})(window);\n"; } > js/data-unit2.js
