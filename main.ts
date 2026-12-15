import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deterministic entry program: writes one funny line about what a phone
// battery at 3% really thinks of its owner to /output/entry.txt, falling
// back to ./output/entry.txt when /output is not writable (local runs).
// No input, no network, no randomness.
const entry = `3%: 47 tabs open, flashlight on since Tuesday, and you're watching your ex's story. I quit.`;

function writeTo(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), entry, "utf8");
}

try {
  writeTo("/output");
} catch {
  writeTo(join(process.cwd(), "output"));
}
