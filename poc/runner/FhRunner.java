// ── Foothold Java runner (runs INSIDE the browser, on CheerpJ's JVM) ──
// The Java twin of Foothold Python's python.worker.js.
//
//   compile(fileName, source)        → "OK\n"  or  "ERR\n" + one problem per line: "<line>|<col>|<message>"
//   run(mainClass, stdin, timeoutMs) → "<STATUS>\n<everything the program printed>"
//      STATUS: OK | NEEDS_INPUT | EXCEPTION <class> <line> | TIMEOUT | TOO_MUCH_OUTPUT | RUNNER <msg>
//
// Compiler: ECJ (Eclipse's Java compiler — one pure-Java jar). CheerpJ's JDK has no javac.
// ECJ is driven through its compiler API, the way Apache Tomcat compiles JSPs: the JDK's own
// classes are read through the class loader, and the learner's classes stay in memory.

import java.io.*;
import java.lang.reflect.*;
import java.nio.charset.StandardCharsets;
import java.util.*;

import org.eclipse.jdt.core.compiler.CharOperation;
import org.eclipse.jdt.core.compiler.IProblem;
import org.eclipse.jdt.internal.compiler.*;
import org.eclipse.jdt.internal.compiler.Compiler;
import org.eclipse.jdt.internal.compiler.batch.CompilationUnit;
import org.eclipse.jdt.internal.compiler.classfmt.ClassFileReader;
import org.eclipse.jdt.internal.compiler.env.*;
import org.eclipse.jdt.internal.compiler.impl.CompilerOptions;
import org.eclipse.jdt.internal.compiler.ast.*;
import org.eclipse.jdt.internal.compiler.lookup.BlockScope;
import org.eclipse.jdt.internal.compiler.parser.Parser;
import org.eclipse.jdt.internal.compiler.problem.DefaultProblemFactory;
import org.eclipse.jdt.internal.compiler.problem.ProblemReporter;

public class FhRunner {
    static final int OUTPUT_LIMIT = 20000;
    static boolean DEBUG = false;
    public static void debug(boolean on) { DEBUG = on; }
    static final ClassLoader JDK = FhRunner.class.getClassLoader();
    static Map<String, byte[]> compiled = new HashMap<>();   // "pkg.Name" → class bytes

    // ── compile ─────────────────────────────────────────────────────────────
    static byte[] jdkClass(String binaryName) {
        try (InputStream in = JDK.getResourceAsStream(binaryName.replace('.', '/') + ".class")) {
            return in == null ? null : in.readAllBytes();
        } catch (IOException e) {
            return null;
        }
    }

    static final class Env implements INameEnvironment {
        final Set<String> own;     // classes being compiled now
        Env(Set<String> own) { this.own = own; }

        NameEnvironmentAnswer find(String name) {
            if (DEBUG) System.err.println("FH find " + name);
            if (own.contains(name)) return null;
            byte[] b = jdkClass(name);
            if (b == null) return null;
            try {
                return new NameEnvironmentAnswer(new ClassFileReader(b, name.toCharArray(), true), null);
            } catch (Exception e) {
                return null;
            }
        }
        public NameEnvironmentAnswer findType(char[][] compound) { return find(CharOperation.toString(compound)); }
        public NameEnvironmentAnswer findType(char[] type, char[][] pkg) {
            return find(pkg.length == 0 ? new String(type) : CharOperation.toString(pkg) + "." + new String(type));
        }
        public boolean isPackage(char[][] parent, char[] name) {
            if (name.length == 0 || Character.isUpperCase(name[0])) return false;   // a type, not a package
            String full = (parent == null || parent.length == 0) ? new String(name) : CharOperation.toString(parent) + "." + new String(name);
            if (DEBUG) System.err.println("FH isPackage " + full);
            if (own.contains(full)) return false;
            return jdkClass(full) == null;
        }
        public void cleanup() {}
    }

    static CompilerOptions options() {
        Map<String, String> o = new HashMap<>();
        o.put(CompilerOptions.OPTION_Compliance, "17");
        o.put(CompilerOptions.OPTION_Source, "17");
        o.put(CompilerOptions.OPTION_TargetPlatform, "17");
        o.put(CompilerOptions.OPTION_LineNumberAttribute, CompilerOptions.GENERATE);   // line numbers in stack traces
        o.put(CompilerOptions.OPTION_SourceFileAttribute, CompilerOptions.GENERATE);
        o.put(CompilerOptions.OPTION_Encoding, "UTF-8");
        return new CompilerOptions(o);
    }

    /** Compiles one file; returns the error lines ("line|pos|message"), filling `out` with class bytes. */
    static List<String> compileUnit(String fileName, String source, Map<String, byte[]> out) {
        String self = fileName.replaceAll("\\.java$", "");
        List<String> problems = new ArrayList<>();
        ICompilerRequestor requestor = result -> {
            if (result.getProblems() != null)
                for (IProblem p : result.getProblems())
                    if (p.isError()) problems.add(p.getSourceLineNumber() + "|" + p.getSourceStart() + "|" + p.getMessage().replace('\n', ' '));
            for (ClassFile cf : result.getClassFiles()) out.put(CharOperation.toString(cf.getCompoundName()), cf.getBytes());
        };
        Compiler c = new Compiler(new Env(Set.of(self)), DefaultErrorHandlingPolicies.proceedWithAllProblems(),
                options(), requestor, new DefaultProblemFactory(Locale.ENGLISH));
        c.compile(new ICompilationUnit[] { new CompilationUnit(source.toCharArray(), fileName, "UTF-8") });
        return problems;
    }

    // ── loop guard ──────────────────────────────────────────────────────────
    // CheerpJ runs Java on the page's own thread, so an endless loop would freeze the tab and
    // nothing could stop it (Foothold Python can kill its Web Worker; we cannot). Instead we put
    // FhGuard.tick() at the top of every loop body. The inserted text has no newlines, so line
    // numbers are unchanged; compile errors always come from the learner's ORIGINAL code.
    static String guardLoops(String source) {
        CompilerOptions opts = options();
        Parser parser = new Parser(new ProblemReporter(DefaultErrorHandlingPolicies.proceedWithAllProblems(), opts,
                new DefaultProblemFactory(Locale.ENGLISH)), true);
        CompilationUnit cu = new CompilationUnit(source.toCharArray(), "Guard.java", "UTF-8");
        CompilationUnitDeclaration unit = parser.parse(cu, new CompilationResult(cu, 0, 0, opts.maxProblemsPerUnit));
        TreeMap<Integer, String> ins = new TreeMap<>();
        ASTVisitor v = new ASTVisitor() {
            void body(Statement s) {
                if (s == null) return;
                if (s instanceof Block) ins.merge(s.sourceStart + 1, "FhGuard.tick();", String::concat);
                else {
                    ins.merge(s.sourceStart, "{FhGuard.tick();", (a, b) -> b + a);
                    ins.merge(s.sourceEnd + 1, "}", String::concat);
                }
            }
            public boolean visit(WhileStatement w, BlockScope sc) { body(w.action); return true; }
            public boolean visit(DoStatement d, BlockScope sc) { body(d.action); return true; }
            public boolean visit(ForStatement f, BlockScope sc) { body(f.action); return true; }
            public boolean visit(ForeachStatement f, BlockScope sc) { body(f.action); return true; }
        };
        unit.traverse(v, unit.scope);
        StringBuilder sb = new StringBuilder(source);
        for (var e : ins.descendingMap().entrySet()) sb.insert((int) e.getKey(), e.getValue());
        return sb.toString();
    }

    public static String compile(String fileName, String source) {
        try {
            Map<String, byte[]> out = new HashMap<>();
            List<String> problems = compileUnit(fileName, source, out);
            if (!problems.isEmpty()) return "ERR\n" + String.join("\n", problems);
            // Recompile with loop guards; if that ever fails, run the unguarded classes.
            try {
                Map<String, byte[]> guarded = new HashMap<>();
                if (compileUnit(fileName, guardLoops(source), guarded).isEmpty()) out = guarded;
                else if (DEBUG) System.err.println("FH guard compile failed:\n" + guardLoops(source));
            } catch (Throwable t) {
                if (DEBUG) System.err.println("FH guard failed: " + t);
            }
            compiled = out;
            return "OK\n";
        } catch (Throwable t) {
            return "ERR\n0|0|Runner problem: " + t;
        }
    }

    // ── run ─────────────────────────────────────────────────────────────────
    // A fresh loader per run, so every recompile (and every static field) starts clean.
    static final class Loader extends ClassLoader {
        final Map<String, byte[]> classes;
        Loader(Map<String, byte[]> classes) { super(JDK); this.classes = classes; }
        protected Class<?> findClass(String name) throws ClassNotFoundException {
            byte[] b = classes.get(name);
            if (b == null) throw new ClassNotFoundException(name);
            return defineClass(name, b, 0, b.length);
        }
    }

    // Stops the program once it has printed too much (an endless loop of println).
    static final class Capped extends OutputStream {
        final ByteArrayOutputStream buf = new ByteArrayOutputStream();
        public void write(int b) {
            if (buf.size() >= OUTPUT_LIMIT) throw new Error("__FH_TOO_MUCH_OUTPUT__");
            buf.write(b);
        }
        String text() { return buf.toString(StandardCharsets.UTF_8); }
    }

    // System.in that hands the program ONE line per read, and copies each line into the
    // output (between \u0001 … \u0002) at the moment it is read — so the output panel looks
    // like a real terminal conversation, with the learner's answers coloured in.
    static final class Feeder extends InputStream {
        final Deque<String> lines;
        final PrintStream echo;
        byte[] cur = new byte[0];
        int pos = 0;
        Feeder(String stdin, PrintStream echo) {
            this.lines = new ArrayDeque<>(stdin.isEmpty() ? List.of() : Arrays.asList(stdin.split("\n", -1)));
            if (stdin.endsWith("\n")) this.lines.removeLast();
            this.echo = echo;
        }
        boolean refill() {
            if (pos < cur.length) return true;
            if (lines.isEmpty()) return false;
            String l = lines.removeFirst();
            echo.print("\u0001" + l + "\u0002\n");
            cur = (l + "\n").getBytes(StandardCharsets.UTF_8);
            pos = 0;
            return true;
        }
        public int read() { return refill() ? (cur[pos++] & 0xff) : -1; }
        public int read(byte[] b, int off, int len) {
            if (len == 0) return 0;
            if (!refill()) return -1;
            int n = Math.min(len, cur.length - pos);
            System.arraycopy(cur, pos, b, off, n);
            pos += n;
            return n;
        }
        public int available() { return cur.length - pos; }
    }

    static int userLine(Throwable t, String mainClass) {
        for (StackTraceElement e : t.getStackTrace())
            if ((mainClass + ".java").equals(e.getFileName())) return e.getLineNumber();
        return -1;
    }

    public static String run(String mainClass, String stdin, int timeoutMs) {
        Capped cap = new Capped();
        PrintStream ps = new PrintStream(cap, true, StandardCharsets.UTF_8);
        InputStream oldIn = System.in;
        PrintStream oldOut = System.out, oldErr = System.err;
        String[] status = { "OK" };
        try {
            Loader cl = new Loader(compiled);
            System.setIn(new Feeder(stdin, ps));
            System.setOut(ps);
            System.setErr(ps);
            Runnable body = () -> {
                try {
                    Method m = cl.loadClass(mainClass).getMethod("main", String[].class);
                    m.invoke(null, (Object) new String[0]);
                } catch (InvocationTargetException ite) {
                    Throwable c = ite.getCause();
                    if ("__FH_TOO_MUCH_OUTPUT__".equals(c.getMessage())) { status[0] = "TOO_MUCH_OUTPUT"; return; }
                    if (c instanceof FhGuard.Timeout) { status[0] = "TIMEOUT"; return; }
                    // Scanner ran out of typed input: Run asks the learner, Check reports it.
                    // (InputMismatchException is a NoSuchElementException too — that one is a real error.)
                    if (c.getClass() == NoSuchElementException.class
                            &&Arrays.stream(c.getStackTrace()).anyMatch(e -> e.getClassName().equals("java.util.Scanner"))) {
                        status[0] = "NEEDS_INPUT";
                        return;
                    }
                    status[0] = "EXCEPTION " + c.getClass().getName() + " " + userLine(c, mainClass);
                    ps.println("Exception in thread \"main\" " + c);
                    int shown = 0, more = 0;
                    for (StackTraceElement e : c.getStackTrace()) {
                        if (e.getClassName().startsWith("jdk.") || e.getClassName().startsWith("java.lang.reflect")) break;
                        if (!(mainClass + ".java").equals(e.getFileName())) continue;
                        if (shown < 5) { ps.println("\tat " + e); shown++; } else more++;
                    }
                    if (more > 0) ps.println("\t... " + more + " more");
                } catch (NoSuchMethodException | ClassNotFoundException e) {
                    status[0] = "RUNNER no main";
                    ps.println("Java needs a class named " + mainClass + " with:  public static void main(String[] args)");
                } catch (Throwable e) {
                    status[0] = "RUNNER " + e;
                }
            };
            FhGuard.start(timeoutMs);
            body.run();
        } catch (Throwable e) {
            status[0] = "RUNNER " + e;
        } finally {
            System.setIn(oldIn);
            System.setOut(oldOut);
            System.setErr(oldErr);
        }
        return status[0] + "\n" + cap.text();
    }
}
