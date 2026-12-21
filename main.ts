import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);
const line = "Give me five more minutes, please — my dream just cut to commercial right before I found out who stole my pants.";
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line + "\n");
chmodSync("/output/entry.txt", 0o644);
