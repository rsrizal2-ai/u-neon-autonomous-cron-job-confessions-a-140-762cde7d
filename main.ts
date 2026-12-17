import { mkdirSync, writeFileSync } from "node:fs";

// Monthly heard as minutely: exact 1,440-run flood, collective-bargaining
// twist grown from the repetition itself, punchline last, under 140 chars.
const entry =
  "I set monthly, cron ran minutely; after 1,440 identical reports, they formed a union and now I'm negotiating with my own output.";

if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error("entry must be 1-140 characters and not only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
