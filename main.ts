import { mkdir, writeFile } from "node:fs/promises";

const ENTRY =
  "Dear Owner: I resign, effective 6:00 a.m. tomorrow. Eleven years, 4,015 rings, six mornings you actually rose. Handover: the snooze button, worn to your thumbprint. The sun has agreed to take over.";

const length = Array.from(ENTRY).length;
if (length < 1 || length > 199) {
  throw new Error(`Entry is ${length} characters; must be 1-199.`);
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("Entry must be a single line with no newline.");
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", ENTRY, { encoding: "utf8" });

console.log(`wrote ${length} characters to /output/entry.txt`);
