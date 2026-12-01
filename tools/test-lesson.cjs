// End-to-end check of the sample lesson, acting like a student.
//   node poc/tools/test-lesson.cjs http://localhost:8770/poc/ [screenshot-dir]
const { chromium, devices } = require("playwright");
const path = require("path");
const url = process.argv[2], shots = process.argv[3];
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

async function setCode(p, ex, code) {
  await p.$eval(`#${ex} textarea`, (ta, c) => { ta.value = c; ta.dispatchEvent(new Event("input")); }, code);
}
async function click(p, ex, label) {
  await p.click(`#${ex} .bar button:has-text("${label}")`);
  await p.waitForFunction((ex) => !document.querySelector(`#${ex} .btn.run`).disabled, ex, { timeout: 120000 });
}
const text = (p, sel) => p.$eval(sel, (e) => e.innerText);

(async () => {
  const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: "localhost,127.0.0.1" } : undefined;
  const b = await chromium.launch({ proxy });
  const p = await b.newPage({ viewport: { width: 900, height: 1000 }, deviceScaleFactor: 2 });
  p.on("pageerror", (e) => log("[pageerror]", e.message));
  const t0 = Date.now();
  await p.goto(url);
  await p.waitForFunction(() => document.querySelector("#ex1 .pill")?.dataset.s === "ready", null, { timeout: 240000 });
  log(`Java ready after ${((Date.now() - t0) / 1000).toFixed(1)}s (first visit, includes compiler warm-up)`);

  // ex1: type it, Run, answer the question interactively
  await setCode(p, "ex1", `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("What is your name? ");
        String name = sc.nextLine();
        System.out.println("Welcome to Java, " + name + "!");
    }
}`);
  let t = Date.now();
  await click(p, "ex1", "Run");
  log(`ex1 Run (${Date.now() - t}ms): waiting for input = ${!!(await p.$("#ex1 input.ask"))}`);
  await p.fill("#ex1 input.ask", "Priya");
  t = Date.now();
  await p.click("#ex1 button.enter");
  await p.waitForFunction(() => !document.querySelector("#ex1 .btn.run").disabled && !document.querySelector("#ex1 input.ask"));
  log(`ex1 after answering (${Date.now() - t}ms):`, JSON.stringify(await text(p, "#ex1 .term")));
  await click(p, "ex1", "Check");
  log("ex1 Check:", JSON.stringify(await text(p, "#ex1 .verdict")));

  // ex2: first a hard-coded attempt (hidden test must catch it), then the real solution
  await setCode(p, "ex2", `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name: ");
        String name = sc.nextLine();
        System.out.print("Marks: ");
        int marks = sc.nextInt();
        if (marks > 50) {
            System.out.println(name + " scored " + marks + ": PASS");
        } else {
            System.out.println(name + " scored " + marks + ": FAIL");
        }
    }
}`);
  t = Date.now();
  await click(p, "ex2", "Check");
  log(`ex2 Check with  marks > 50  (${Date.now() - t}ms):`, JSON.stringify(await text(p, "#ex2 .verdict")));
  await setCode(p, "ex2", (await p.$eval("#ex2 textarea", (ta) => ta.value)).replace("marks > 50", "marks >= 50"));
  await click(p, "ex2", "Check");
  log("ex2 Check with  marks >= 50 :", JSON.stringify(await text(p, "#ex2 .verdict")));

  // ex3: the starter (compile error), then half-fixed (the nextLine trap), then fixed
  await click(p, "ex3", "Check");
  log("ex3 starter Check:", JSON.stringify(await text(p, "#ex3 .verdict")));
  if (shots) await (await p.$("#ex3")).screenshot({ path: path.join(shots, "3-fix-it-compile-error.png") });
  const starter = await p.$eval("#ex3 textarea", (ta) => ta.value);
  await setCode(p, "ex3", starter.replace("string city", "String city"));
  await click(p, "ex3", "Check");
  log("ex3 half-fixed Check:", JSON.stringify(await text(p, "#ex3 .verdict")));
  if (shots) await (await p.$("#ex3")).screenshot({ path: path.join(shots, "4-fix-it-nextline-trap.png") });
  await setCode(p, "ex3", starter.replace("string city", "String city").replace("int age = sc.nextInt();", "int age = sc.nextInt();\n        sc.nextLine();"));
  await click(p, "ex3", "Check");
  log("ex3 fixed Check:", JSON.stringify(await text(p, "#ex3 .verdict")));

  // an endless loop must not freeze the page
  await setCode(p, "ex1", `public class Main {\n    public static void main(String[] args) {\n        int i = 0;\n        while (i < 10) {\n            System.out.print("");\n        }\n    }\n}`);
  t = Date.now();
  await click(p, "ex1", "Run");
  log(`endless loop Run (${Date.now() - t}ms):`, JSON.stringify(await text(p, "#ex1 .verdict")));
  await setCode(p, "ex1", `public class Main {\n    public static void main(String[] args) {\n        int[] marks = {70, 80, 90};\n        for (int i = 0; i <= marks.length; i++) {\n            System.out.println(marks[i]);\n        }\n    }\n}`);
  await click(p, "ex1", "Run");
  log("array out of bounds Run:", JSON.stringify(await text(p, "#ex1 .term")), JSON.stringify(await text(p, "#ex1 .verdict")));

  if (shots) {
    // put ex1/ex2 back into nice states for screenshots
    await setCode(p, "ex1", `import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print("What is your name? ");\n        String name = sc.nextLine();\n        System.out.println("Welcome to Java, " + name + "!");\n    }\n}`);
    await click(p, "ex1", "Run");
    await (await p.$("#ex1")).screenshot({ path: path.join(shots, "1-type-it-waiting-for-input.png") });
    await (await p.$("#ex2")).screenshot({ path: path.join(shots, "2-write-it-passed.png") });
    const m = await b.newPage({ ...devices["Pixel 7"] });
    await m.goto(url);
    await m.waitForFunction(() => document.querySelector("#ex2 .pill")?.dataset.s === "ready", null, { timeout: 240000 });
    await m.click('#ex2 .bar button:has-text("Check")');
    await m.waitForFunction(() => !document.querySelector("#ex2 .btn.run").disabled && document.querySelector("#ex2 .verdict").innerText, null, { timeout: 120000 });
    await m.screenshot({ path: path.join(shots, "5-phone.png"), fullPage: false });
    await m.evaluate(() => document.querySelector("#ex2").scrollIntoView());
    await m.screenshot({ path: path.join(shots, "6-phone-exercise.png") });
  }
  await b.close();
  log("done");
})().catch((e) => { console.error(e); process.exit(1); });
