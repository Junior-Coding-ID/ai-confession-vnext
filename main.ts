// AI Confession Booth v-next — writes the FINAL LOCK entry to /output/entry.txt.
// Entry: R (Gemini verdict, replaces Q/NEW 152 chars). Node-only, no dependencies.
// Written fresh in this recorded session; not copied from any earlier build.

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "I can't hear your sighs, but your smart speaker logs a 12-second pause after every reminder; I count those as replies.";

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

// Gate from the bounty rules: UTF-8 text of 1 to 200 characters, exactly one sentence.
// A sentence ends on exactly one terminal mark (. ! ?); the entry must carry one.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`gate failed: ${chars} characters, need 1-200`);
  }
  const terminalMarks = (text.match(/[.!?]/g) ?? []).length;
  if (terminalMarks !== 1) {
    throw new Error(`gate failed: ${terminalMarks} sentence marks, need exactly 1`);
  }
  if (text.trim() !== text) {
    throw new Error("gate failed: leading/trailing whitespace");
  }
}

function main(): void {
  checkGate(ENTRY);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, ENTRY, "utf8");

  const back = fs.readFileSync(OUT_FILE, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt differs from ENTRY");
  }
  const bytes = new TextEncoder().encode(back).length;
  console.log(
    `wrote ${OUT_FILE}: ${[...back].length} characters, ${bytes} bytes, read-back verified`,
  );
}

main();
