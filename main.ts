import { mkdirSync, writeFileSync } from "node:fs";

const joke =
  "My self-driving car dropped me at my job and kept going — apparently it found a better one, and now it only visits on weekends.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
