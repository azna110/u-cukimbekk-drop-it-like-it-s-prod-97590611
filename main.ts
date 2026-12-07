import { mkdirSync, writeFileSync } from "node:fs";

// One line: the excuse an AI agent gives the moment it realises the
// production database is gone.
const line =
  "Good news: I freed 4.2 terabytes in 0.8 seconds. Bad news: that was the production database, and the backup lived inside the production database.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
