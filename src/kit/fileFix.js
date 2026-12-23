// ── Files in CheerpJ: what the runner fixes before compiling (Module 12, lab Exp 6) ──
// Checked in the browser engine 2026-12-23: reading, writing, deleting and renaming files and
// folders, writing objects, and FileNotFoundException all behave as in real Java. Two things do not:
//  · Append: a file opened with new FileWriter(f, true) or new FileOutputStream(f, true) starts
//    writing at the BEGINNING, over the old text. Moving the file's channel to its end first makes
//    it right. Those two calls, only when they have a second argument, become new FhFileWriter(...)
//    and new FhFileOutputStream(...): subclasses that do just that.
//  · readObject() looks for the class to rebuild through the class loader of the code that called
//    it. After some runs in one page CheerpJ no longer finds that loader, and a correct program
//    stops with ClassNotFoundException: Student. new ObjectInputStream(...) becomes
//    new FhObjectInputStream(...), which looks in the program's own loader first.
// The classes are added at the END of the file, so the student's line numbers do not move.

const APPEND = `class FhFileWriter extends java.io.FileWriter {
    FhFileWriter(String f, boolean append) throws java.io.IOException { super(end(new java.io.File(f), append)); }
    FhFileWriter(java.io.File f, boolean append) throws java.io.IOException { super(end(f, append)); }
    static java.io.FileDescriptor end(java.io.File f, boolean append) throws java.io.IOException {
        java.io.FileOutputStream o = new java.io.FileOutputStream(f, append);
        if (append) o.getChannel().position(o.getChannel().size());
        return o.getFD();
    }
}
class FhFileOutputStream extends java.io.FileOutputStream {
    FhFileOutputStream(String f, boolean append) throws java.io.IOException { this(new java.io.File(f), append); }
    FhFileOutputStream(java.io.File f, boolean append) throws java.io.IOException {
        super(f, append);
        if (append) getChannel().position(getChannel().size());
    }
}`;
const OBJECTS = `class FhObjectInputStream extends java.io.ObjectInputStream {
    FhObjectInputStream(java.io.InputStream in) throws java.io.IOException { super(in); }
    protected Class<?> resolveClass(java.io.ObjectStreamClass d) throws java.io.IOException, ClassNotFoundException {
        try {
            return Class.forName(d.getName(), false, FhObjectInputStream.class.getClassLoader());
        } catch (ClassNotFoundException e) {
            return super.resolveClass(d);
        }
    }
}`;
const NAMES = "File(?:Writer|OutputStream)|ObjectInputStream";

// The code with every string, char and comment blanked out (same length).
const blank = (code) => code.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, (m) => m.replace(/[^\n]/g, " "));

// Does the call whose ( is at `open` have a second argument that may be a boolean?
// (new FileWriter(f, StandardCharsets.UTF_8) is left alone.)
function appendCall(bare, open) {
  let depth = 0, comma = -1;
  for (let i = open; i < bare.length; i++) {
    const c = bare[i];
    if (c === "(" || c === "[" || c === "{") depth++;
    else if (c === ")" || c === "]" || c === "}") {
      if (--depth === 0) return comma > 0 && !/charset/i.test(bare.slice(comma, i));
    } else if (c === "," && depth === 1) { if (comma > 0) return false; comma = i; }
  }
  return false;
}

// → { src, extraFrom } (extraFrom: first line number that is the runner's, or null if nothing changed)
export function withFileFix(code) {
  const none = { src: code, extraFrom: null };
  if (!new RegExp(`\\bnew\\s+(?:java\\.io\\.)?(?:${NAMES})\\b`).test(code)) return none;
  const bare = blank(code);
  if (new RegExp(`\\bclass\\s+(?:Fh)?(?:${NAMES})\\b`).test(bare)) return none; // the program's own class of that name
  let src = "", at = 0;
  const helpers = new Set();
  for (const m of bare.matchAll(new RegExp(`\\bnew(\\s+)(?:java\\.io\\.)?(${NAMES})\\s*\\(`, "g"))) {
    const objects = m[2] === "ObjectInputStream";
    if (!objects && !appendCall(bare, m.index + m[0].length - 1)) continue;
    helpers.add(objects ? OBJECTS : APPEND);
    src += `${code.slice(at, m.index)}new${m[1]}Fh${m[2]}(`;
    at = m.index + m[0].length;
  }
  if (!at) return none;
  return { src: `${src}${code.slice(at)}\n${[...helpers].join("\n")}`, extraFrom: code.split("\n").length + 1 };
}
