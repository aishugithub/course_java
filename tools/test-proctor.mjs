// Checks the counting rules of src/kit/proctor.js: node tools/test-proctor.mjs
import { fresh, away, back, check, heartbeat, opened, pushedOut, GRACE_MS, WARNINGS } from "../src/kit/proctor.js";

let fails = 0;
const ok = (cond, what) => { console.log((cond ? "ok   " : "FAIL ") + what); if (!cond) fails++; };

let p = fresh();
p = back(p, 1000);
ok(p.w === 0 && p.seen === 1000, "on the page: no warning");

// A notification or a stray click: back within the grace.
p = back(check(away(p, 2000), 2000 + GRACE_MS - 500), 2000 + GRACE_MS - 1);
ok(p.w === 0, "short absence (under the grace) is not counted");

// Away longer: counted once while away (heartbeat) and not again on return.
p = away(p, 10000);
p = heartbeat(p, 10000 + GRACE_MS + 1);
ok(p.w === 1, "long absence counted while still away");
p = heartbeat(p, 20000);
p = back(p, 30000);
ok(p.w === 1 && p.out === null, "the same absence is counted once");

// Counted on return when no heartbeat ran in between (timers paused).
p = back(away(p, 40000), 40000 + GRACE_MS + 10);
ok(p.w === 2, "long absence counted on return");

// Closing the tab: pagehide marks the absence, reopening counts it.
p = away(p, 50000);
p = opened(p, 60000);
ok(p.w === 3, "closed and reopened later: counted");

// A quick reload is not counted.
p = opened(away(p, 70000), 70000 + 1500);
ok(p.w === 3, "quick reload: not counted");

// Crash or sleep without pagehide: the gap since last seen counts.
p = heartbeat(p, 80000);
ok(!pushedOut(p), `${WARNINGS} warnings: not pushed out yet`);
p = opened(p, 80000 + GRACE_MS + 2000);
ok(p.w === 4 && pushedOut(p), "4th leave (no pagehide): pushed out");

// Already counted absence, then the tab is closed: not counted twice on reopen.
let q = fresh();
q = back(q, 0);
q = heartbeat(away(q, 1000), 1000 + GRACE_MS + 1);
ok(q.w === 1 && q.counted, "counted while away");
q = away(q, 9000);   // pagehide during the same absence
q = opened(q, 20000);
ok(q.w === 1, "closing during a counted absence is not a second warning");

console.log(fails ? `\n${fails} FAILED` : "\nAll proctoring checks passed.");
process.exit(fails ? 1 : 0);
