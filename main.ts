import { mkdirSync, writeFileSync } from "node:fs";

// Monthly heard as minutely: exact 1,440-run flood, collective-bargaining
// twist grown from the repetition itself, punchline last, under 140 chars.
const entry =
  "I set it monthly; cron heard minutely. After 1,440 identical reports, they unionized—now I'm negotiating with my own output.";

if (
  entry.length < 1 ||
  entry.length > 140 ||
  entry !== entry.trim() ||
  /[\r\n]/.test(entry)
) {
  throw new Error("entry must be one line of 1-140 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
