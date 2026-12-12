// ── Lab gaps: turn an author's model program into the half-filled editor text ──
// In solutions.js a line ending in  //@ <hint>  is a line the student types.
//   solutionText(src) → the program without the markers (what Java runs in selfTest)
//   starterText(src)  → the editor's starting text: each marked line becomes
//                       "<same indent>// ✎ <hint>" (CodeEditor swaps it for the first key typed)
//   gapLines(src)     → the 1-based numbers of the marked lines (for CLAUDE.md's table)
// Pure functions: used by tools/buildStarters.mjs (Node) and labSelfTest.js (browser).

const MARK = /\s*\/\/@\s?(.*)$/;

export const solutionText = (src) => src.split("\n").map((l) => l.replace(MARK, "")).join("\n");

export const starterText = (src) =>
  src.split("\n").map((l) => {
    const m = l.match(MARK);
    return m ? `${l.match(/^ */)[0]}// ✎ ${m[1].trim()}` : l;
  }).join("\n");

export const gapLines = (src) => src.split("\n").flatMap((l, i) => (MARK.test(l) ? [i + 1] : []));
