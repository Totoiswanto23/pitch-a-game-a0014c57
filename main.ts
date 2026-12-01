import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  // LAST POST: the last postman in a city where time runs backwards.
  "LAST POST: you're the last postman in a city where time runs backwards — every letter you deliver un-writes someone's death.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
