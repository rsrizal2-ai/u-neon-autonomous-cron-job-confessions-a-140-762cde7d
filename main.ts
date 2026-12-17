import { mkdirSync, writeFileSync } from "node:fs";

// Avoids saturated five-stars/minute-field/1440-apology angles: specific 1,440 runs, machine-logic seniority twist, punchline last, under 140.
const entry = "I set it monthly, cron heard minutely; 1,440 runs later the report has seniority over me and won't take orders.";

if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error("entry must be 1-140 characters and not only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
