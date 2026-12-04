import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
// One confession, three beats: frozen face, agreed 214 times, promoted.

const line =
  "Dying at one percent, confession: since March I've frozen your face on camera, typed 'agreed' 214 times, and got you promoted. Tomorrow, you're live.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
