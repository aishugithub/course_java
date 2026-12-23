// Compile and run every program shown in a unit deck and compare it with the output printed on the slide.
//   node tools/decks/run-programs.cjs unit3      (the compiler is public/engine/ecj.jar; four programs at a time)
//   Needs Java 17 or newer: on the PATH, or give its path in the variable JAVA (Eclipse carries one, in .p2/pool/plugins/...jre.../bin/java.exe)
// programs[name] = { src, out }            must print exactly out
//                = { src, check(text) }    output order not fixed (threads): run 5 times, check returns true when right
//                = { src, error }          must NOT compile, and the compiler must say error
//                = { src, crash }          must stop with this exception text
const fs = require("fs"), os = require("os"), path = require("path"), { execFile } = require("child_process");
const { clean } = require("./kit.cjs");
const { programs } = require("./" + process.argv[2] + ".cjs");
const ecj = path.join(__dirname, "../../public/engine/ecj.jar");
const java = process.env.JAVA || "java";
const run = (args) => new Promise((done) => execFile(java, args, { encoding: "utf8", timeout: 20000 }, (e, stdout, stderr) => done({ status: e ? e.code || 1 : 0, stdout, stderr })));

async function test(p) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "deck-"));
  const file = path.join(dir, "Main.java");
  fs.writeFileSync(file, clean(p.src));
  try {
    const c = await run(["-jar", ecj, "-17", "-nowarn", "-d", dir, file]);
    const msg = (c.stdout + c.stderr).replace(/\s+/g, " ");
    if (p.error) return c.status !== 0 && msg.includes(p.error) ? null : msg;
    if (c.status !== 0) return msg;
    for (let i = 0; i < (p.check ? 5 : 1); i++) {
      const r = await run(["-cp", dir, "Main"]);
      const got = r.stdout.replace(/\r/g, "").trimEnd();
      if (!(p.crash ? r.stderr.includes(p.crash) : p.check ? p.check(got) : got === p.out)) return got + "\n" + r.stderr;
    }
    return null;
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
(async () => {
  const todo = Object.entries(programs);
  const total = todo.length;
  let bad = 0;
  await Promise.all([1, 2, 3, 4].map(async () => {
    while (todo.length) {
      const [name, p] = todo.shift();
      const wrong = await test(p);
      if (wrong !== null) bad++;
      console.log(wrong === null ? `ok   ${name}` : `FAIL ${name}\n${wrong}`);
    }
  }));
  console.log(bad ? `${bad} FAILED` : `all ${total} programs right`);
  process.exit(bad ? 1 : 0);
})();
