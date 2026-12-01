// SPDX-License-Identifier: MIT
// Pets Complain: One Line, One Laugh.
// A cat complains about its human's morning routine, in the cat's own voice:
// the human sets an alarm for six, the cat wakes them at five, and the cat
// still gets blamed for ruining the morning. One line, no setup, no filler.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You set an alarm for six, I wake you at five, and somehow I am the one who ruined your morning.";

// The sealed gate allows 1 to 140 characters of UTF-8 text in entry.txt;
// this line is 95 characters (96 bytes in the file with the trailing
// newline), so it fits with room to spare.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
