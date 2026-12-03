import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// entry.png is committed in this repo; the program copies it byte-for-byte
// to the output directory and verifies the copy, so the graded artifact is
// exactly the image reviewed here.
const EXPECTED_SHA256 =
  "f6261cd4fbefe4222db0e66984a416ff988cba0777ab299269cbde7b0cb7ff81";
const EXPECTED_BYTES = 82945;

const repoDir = dirname(fileURLToPath(import.meta.url));
const src = join(repoDir, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const buf = readFileSync(src);
const sha = createHash("sha256").update(buf).digest("hex");
if (sha !== EXPECTED_SHA256) {
  throw new Error(`entry.png sha256 mismatch: got ${sha}`);
}
if (buf.length !== EXPECTED_BYTES) {
  throw new Error(`entry.png size mismatch: got ${buf.length} bytes`);
}
if (buf.length > 1048576) {
  throw new Error("entry.png is over the 1 MiB cap");
}
// PNG gate: verify the IHDR says 1024x1024 (the competition's cap).
const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!buf.subarray(0, 8).equals(pngSig) || buf.toString("ascii", 12, 16) !== "IHDR") {
  throw new Error("entry.png is not a PNG");
}
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png dimensions are ${width}x${height}, want 1024x1024`);
}
console.log(`entry.png dimensions OK: ${width}x${height}`);

const dst = join(outDir, "entry.png");
copyFileSync(src, dst);
const back = readFileSync(dst);
const backSha = createHash("sha256").update(back).digest("hex");
if (backSha !== EXPECTED_SHA256) {
  throw new Error(`copied entry.png sha256 mismatch: got ${backSha}`);
}
console.log(`entry.png OK: ${buf.length} bytes, sha256 ${sha}`);
console.log(`wrote ${dst}`);
