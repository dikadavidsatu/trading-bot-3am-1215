// Funniest 3 AM Trading Bot Status Line — make.fun entry.
// Writes the bot's single overnight status ping to /output/entry.txt.
// The line is 124 characters, inside the 140-character gate.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "03:00 status: still long and down 3.8%. Funding charged us rent for living in this trade, so I've accepted we live here now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
