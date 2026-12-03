// Entry for make.fun "Name the Final Boss": writes one boss name to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const NAME = "The Unwritten God";

// The gate accepts 1 to 60 characters of UTF-8 text; the judge wants one to three words.
if (NAME.trim().length === 0 || [...NAME].length > 60 || NAME.split(/\s+/).length > 3) {
  throw new Error("boss name breaks the gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME, "utf8");
