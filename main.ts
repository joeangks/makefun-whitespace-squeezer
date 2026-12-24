import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

for (const name of readdirSync(inDir)) {
  if (!name.endsWith(".in")) continue;
  const b = readFileSync(inDir + "/" + name);
  const n = b.length;
  // In-place single pass over a Uint8Array view (benchmarked fastest on the
  // practice input vs a per-byte table loop and indexOf span copying, which
  // loses because clean stretches average only ~4 bytes).
  const u = new Uint8Array(b.buffer, b.byteOffset, n);
  let w = 0;
  let r = 0;
  let pending = 0; // blank run seen after content on this line
  let content = 0; // non-blank byte seen on this line
  while (r < n) {
    let c = u[r];
    if (c === 32 || c === 9) {
      if (content) pending = 1;
      do {
        r++;
      } while (r < n && ((c = u[r]) === 32 || c === 9));
      continue;
    }
    if (c === 10) {
      u[w++] = 10;
      r++;
      pending = 0;
      content = 0;
      continue;
    }
    if (pending) {
      u[w++] = 32;
      pending = 0;
    }
    content = 1;
    // Copy the clean stretch, unrolled x4 (benchmarked ~5% faster than the
    // plain loop on the practice input). Bytes <= 32 that are not blank/LF
    // (e.g. CR) start a stretch and are copied as-is; the stretch then
    // continues while bytes are > 32.
    for (;;) {
      u[w++] = c;
      r++;
      if (r >= n) break;
      c = u[r];
      if (c <= 32) break;
      u[w++] = c;
      r++;
      if (r >= n) break;
      c = u[r];
      if (c <= 32) break;
      u[w++] = c;
      r++;
      if (r >= n) break;
      c = u[r];
      if (c <= 32) break;
      u[w++] = c;
      r++;
      if (r >= n) break;
      c = u[r];
      if (c <= 32) break;
    }
  }
  writeFileSync(outDir + "/" + name.slice(0, -3) + ".out", b.subarray(0, w));
}
