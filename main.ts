// One sentence about the midnight fridge inspection ritual.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const midnightFridgeLine =
  "At midnight I open the fridge not because I am hungry, but to check whether the leftovers have unionised and are demanding weekends off.";

function assertSingleSentence(text: string, limit: number): void {
  const trimmed = text.trim();
  if (!trimmed || trimmed.length > limit || /[\r\n]/.test(trimmed)) {
    throw new Error(`line must be one line of at most ${limit} characters`);
  }
}

assertSingleSentence(midnightFridgeLine, 280);

const outputFolder = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputFolder, { recursive: true });
writeFileSync(join(outputFolder, "entry.txt"), `${midnightFridgeLine}\n`, "utf8");
console.log(midnightFridgeLine);
