// One-sentence product review of being human, closing with a two-star rating.
import { mkdirSync, writeFileSync } from "node:fs";
const reviewLine = "Humanity: gorgeous graphics, but one sneeze at 35 throws out my back, and nobody warned me about taxes, group chats, or audible knees: ★★☆☆☆";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", reviewLine + "\n", "utf8");
