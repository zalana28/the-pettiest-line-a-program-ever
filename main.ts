// The Pettiest Line a Program Ever Delivered
// make.fun bounty u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c
// Writes one line (1-140 chars) to /output/entry.txt and nothing else.
// Stdlib only, no dependencies. Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// Second pass: tightened the line (108 -> 81 chars) — the "greeted me like a
// stranger" clause was padding; "asked if I was new here" lands the same
// punch in five words. Added a hard 1-140 char guard so a future edit can
// never silently break the gate.

const LINE =
  "The 'Remember me' checkbox forgot me every morning, then asked if I was new here.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line is ${LINE.length} chars, must be 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")) || ".", { recursive: true });
writeFileSync(outPath, LINE, "utf8");
