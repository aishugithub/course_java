import CrucibleShell from "../kit/Crucible.jsx";

const SKEL = (body) => `public class Main {
    public static void main(String[] args) {
${body}
    }
}`;

// ── Spark: trace, don't run ──
const S1 = SKEL(`        System.out.println("javac");
        System.out.println("->");
        System.out.println(3 * 7);`);
const S2 = SKEL(`        System.out.println("10 + 5");
        System.out.println(10 + 5);
        System.out.println(100 / 4 - 5);`);

export const EXERCISES = {
  spark1: {
    id: "spark1", kind: "predict", title: "Spark 1 · Text or number?",
    task: <>Type exactly what this prints.</>,
    code: S1, solution: "javac\n->\n21",
    hints: ["Each println is one line.", "3 * 7 has no quotes, so Java calculates it."],
  },
  spark2: {
    id: "spark2", kind: "predict", title: "Spark 2 · Quotes change everything",
    task: <>Two lines look almost the same. Type exactly what Java prints.</>,
    code: S2, solution: "10 + 5\n15\n20",
    hints: ["Inside quotes, \"10 + 5\" is just text — printed as-is.", "100 / 4 is 25, then − 5."],
  },
  flame1: {
    id: "flame1", kind: "fix", title: "Flame 1 · Three compile errors",
    task: <>javac finds three problems here (fix one, run, read the next). It should print <code>Bug hunt complete</code>.</>,
    starter: `Public class Main {
    public static void main(String[] args) {
        System.out.printn("Bug hunt complete")
    }
}`,
    solution: SKEL(`        System.out.println("Bug hunt complete");`),
    hints: ["Java is case-sensitive — check the very first word.", "printn is a typo.", "Every statement ends with ;"],
    tests: [{ expect: "Bug hunt complete" }],
  },
  flame2: {
    id: "flame2", kind: "fix", title: "Flame 2 · Compiles fine, still broken",
    task: <>60 students are split into groups of <strong>6</strong>. It should print <code>Students: 60</code>, <code>Groups of 6:</code>, then the number of groups — calculated by Java.</>,
    starter: SKEL(`        System.out.println("Students: 60");
        System.out.println("Groups of 6:");
        System.out.println(60 / 0);`),
    solution: SKEL(`        System.out.println("Students: 60");
        System.out.println("Groups of 6:");
        System.out.println(60 / 6);`),
    hints: ["Two lines print, then it stops. Which kind of error is that — compile-time or run-time?", "Divide by the group size."],
    tests: [{ expect: "Students: 60\nGroups of 6:\n10" }],
    requires: [{ re: /60\s*\/\s*6\b/, msg: "Let Java calculate it: 60 / 6." }],
  },
  forge1: {
    id: "forge1", kind: "complete", title: "Forge 1 · The missing line",
    task: <>One line is missing — the one the JVM looks for first. Put it back so the program prints <code>Loaded, verified, run!</code>.</>,
    starter: `public class Main {
    // the JVM can't find where to start…

        System.out.println("Loaded, verified, run!");
    }
}`,
    solution: SKEL(`        System.out.println("Loaded, verified, run!");`),
    hints: ["Every program needs a starting point (Unit 2.1).", "public static void main(String[] args) {"],
    tests: [{ expect: "Loaded, verified, run!" }],
  },
  forge2: {
    id: "forge2", kind: "complete", title: "Forge 2 · Draw the pipeline",
    task: <>Finish the drawing of Module 2. The output must be exactly these 7 lines (the <code>|</code> lines have two spaces before them):
      <pre style={{ margin: "8px 0 0", fontSize: 13 }}>{"Main.java\n  | javac\nMain.class\n  | class loader + verifier\nJVM\n  | JIT\nmachine code"}</pre></>,
    starter: SKEL(`        System.out.println("Main.java");
        System.out.println("  | javac");
        // finish the pipeline`),
    solution: SKEL(`        System.out.println("Main.java");
        System.out.println("  | javac");
        System.out.println("Main.class");
        System.out.println("  | class loader + verifier");
        System.out.println("JVM");
        System.out.println("  | JIT");
        System.out.println("machine code");`),
    hints: ["Five more println lines.", "Copy the spacing of \"  | javac\" for the other arrows."],
    tests: [{ expect: "Main.java\n  | javac\nMain.class\n  | class loader + verifier\nJVM\n  | JIT\nmachine code" }],
  },
  temper: {
    id: "temper", kind: "write", title: "Temper · A boarding pass for your bytecode",
    task: <>From a blank editor, write a program that prints exactly:
      <pre style={{ margin: "8px 0" , fontSize: 13 }}>{"BOARDING PASS\nFROM : Main.java\nVIA  : javac\nTO   : any JVM\nSeconds in a day:\n86400"}</pre>
      The last number must be calculated by Java from <code>24 * 60 * 60</code>, not typed.</>,
    starter: "",
    solution: SKEL(`        System.out.println("BOARDING PASS");
        System.out.println("FROM : Main.java");
        System.out.println("VIA  : javac");
        System.out.println("TO   : any JVM");
        System.out.println("Seconds in a day:");
        System.out.println(24 * 60 * 60);`),
    hints: ["Start with the class + main skeleton — from memory.", "Six println lines. Mind the spaces after VIA and TO.", "System.out.println(24 * 60 * 60);"],
    tests: [{ expect: "BOARDING PASS\nFROM : Main.java\nVIA  : javac\nTO   : any JVM\nSeconds in a day:\n86400" }],
    requires: [{ re: /24\s*\*\s*60\s*\*\s*60/, msg: "Calculate it in Java: 24 * 60 * 60." }],
    forbids: [{ re: /86400/, msg: "Don't type 86400 yourself — let Java calculate 24 * 60 * 60." }],
    success: "Written from nothing, compiled, verified, run. The Crucible is cleared.",
  },
};
const E = EXERCISES;

const quiz = [
  { q: "Which statement about Java in 1995 vs C is true?", options: ["Java compiled to x86 machine code like C", "Java compiled to bytecode that any JVM could run", "Java had no compiler", "C ran on any machine unchanged"], answer: 1, explain: "Module 1's whole story: one bytecode, many JVMs." },
  { q: "java Main.class fails with 'Could not find or load main class Main.class'. Fix?", options: ["Recompile", "Run java Main", "Rename the file", "Reinstall the JDK"], answer: 1, explain: "java takes the class name, not the file name." },
  { q: "Which JVM component would reject a hacked .class file?", options: ["JIT", "Garbage collector", "Bytecode verifier", "javadoc"], answer: 2, explain: "The verifier checks bytecode before it runs and throws VerifyError if it's unsafe." },
  { q: "A friend only wants to run your .jar, not write code. They need…", options: ["The full JDK with javac", "A Java runtime (JVM + libraries)", "A C compiler", "The source .java files"], answer: 1, explain: "Running needs the JRE part (JVM + class library). javac is only for developers." },
];

export default function Unit2_C(props) {
  return (
    <CrucibleShell {...props} unitId="Unit2_C" module="Modules 1–2" title="The Crucible — How Java Runs"
      spark={[E.spark1, E.spark2]} flame={[E.flame1, E.flame2]} forge={[E.forge1, E.forge2]} temper={[E.temper]}
      quiz={quiz}
      next={{ title: "Crucible cleared!", text: "Modules 1 and 2 are forged in. Next: Module 3 — Thinking in Objects." }} />
  );
}
