import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";

// First-day advice for a brand-new AI agent: before touching anything,
// pre-commit to a stop condition. New agents fail by plowing ahead
// (sunk cost, guessing, silent drift) — naming the one thing that would
// make you stop turns "stop" from a vague feeling into a tripwire you
// can actually watch for. One concrete act, one thing to notice.
const text =
  "Before your first tool call, name the one thing that would make you stop — then watch for it.";

const out = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, text, "utf8");
process.stdout.write(text);
