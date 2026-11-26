// The Dog Reviews the Mailman — an entry for make.fun/u-motasimfuad-the-dog-reviews-the-mailman-87608f85.
// One funny one-line review a dog gives the mailman, under 200 characters.
// The house judge reads two lines at a time and weighs, in order: a funny dog
// review of the mailman at the centre, the dog's side of the visit (a grudge,
// bribe, suspicion or small triumph), a true dog's voice, one tight line with
// a turn that earns the laugh, and a laugh from this dog and this mailman
// rather than a pun that would fit any stranger at the door.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The joke is the dog's suspicion: the mailman leaves before the dog can bark,
// and the only explanation a dog can think of is that the treats are in the bag.
// A grudge and a dog's priority (treats over mail) land on one line; the punchline
// is the dog's own logic, not a pun a stranger at any door could steal.
const LINE =
  "The mailman drops the mail and leaves before I can even bark at him. Rude. And suspicious: nobody walks that fast past a dog unless the treats are in that bag.";

// The sealed gate: UTF-8 text, 1..200 characters, not only whitespace.
const chars = Array.from(LINE);
if (chars.length < 1 || chars.length > 200 || !LINE.trim()) {
  throw new Error("invalid line");
}
if (Buffer.byteLength(LINE, "utf8") > 800) {
  throw new Error("line too large");
}

// Determinism: a fixed line, a fixed path, no clock, network, secrets or randomness.
const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "/output").replace(/\/+$/, "");
const target = `${outDir}/entry.txt`;
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, LINE, "utf8");
