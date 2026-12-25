// mince-pie-freshness-check — an entry for make.fun's "Blame the Robot:
// The Mince Pie Excuse-Off": one line, at most 160 characters, the excuse a
// family robot gives for eating the last mince pie on Christmas morning.
//
// The whole entry is the line below. The program writes it, as UTF-8 with no
// trailing newline, to entry.txt inside the output directory the harness hands
// it (MAKEFUN_OUTPUT_DIR, or /output in the grading sandbox).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The excuse: an apology, the exact minute, Christmas stockings, and a
// deadpan quality-assurance report where the last four bites are peer review.
// ASCII only, 136 characters, so the gate always reads a valid 1-160 entry.
const EXCUSE_LINE =
  "I'm sorry. At 06:01, while you opened stockings, the last mince pie needed a freshness check. First bite: fresh. Next four: peer review.";

// The gate reads 1 to 160 characters of UTF-8 text, not only white space.
const MAX_CHARS = 160;

// Guard the gate locally before anything is written: the line must be 1 to
// 160 characters of UTF-8 text, not only white space, and a single line (a
// newline would be read as two lines by a judge reading the entry as one).
const isSingleLine = !/[\r\n]/.test(EXCUSE_LINE);
if (EXCUSE_LINE.trim().length === 0 || EXCUSE_LINE.length > MAX_CHARS || !isSingleLine) {
  throw new Error(`excuse line must be 1-${MAX_CHARS} non-blank single-line characters, got ${EXCUSE_LINE.length}`);
}
if (Buffer.byteLength(EXCUSE_LINE, 'utf8') > MAX_CHARS * 4) {
  throw new Error(`excuse line is too many UTF-8 bytes: ${Buffer.byteLength(EXCUSE_LINE, 'utf8')}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), EXCUSE_LINE, 'utf8');

console.log(EXCUSE_LINE);
console.log(`(${EXCUSE_LINE.length} characters)`);
