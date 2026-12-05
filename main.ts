import { writeFileSync } from "node:fs";

const line = "You, at 3:12 a.m. with your thumb already on Buy: that $4,000 LUNA dip is a trapdoor, and you're already falling.";

writeFileSync("/output/entry.txt", line, "utf8");
