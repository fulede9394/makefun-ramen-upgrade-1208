import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The upgrade: emulsify the seasoning oil with the starchy noodle water
// (the pasta-water trick) so the broth turns glossy and clings, instead of
// sitting greasy on top — finished with charred scallions and toasted sesame.
const OPENING =
  "Whisk the flavour oil into a ladle of the cloudy starchy noodle water until it turns glossy,";
const FINISH =
  "then pour it back over the noodles with charred scallions and toasted sesame.";

// A glossy emulsion coats every strand, so the seasoning rides the noodles instead of pooling at the bottom of the bowl.
function composeEntry(): string {
  return [OPENING, FINISH].join(" ");
}

async function main(): Promise<void> {
  const entry = composeEntry();
  if (entry.length < 1 || entry.length > 180) {
    throw new Error(
      `entry must be 1-180 characters, got ${entry.length}: ${entry}`,
    );
  }
  const outDir = "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), entry, "utf8");
}

await main();
