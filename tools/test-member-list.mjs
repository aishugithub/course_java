// The member list after a dot (src/kit/javaMembers.js, javaCatalogue.js, memberListRule.js).
//   node tools/test-member-list.mjs
// 1. Small cases: own class, private, inheritance, static or not, arrays, half-typed code,
//    comments / texts / decimals, and the on/off rule.
// 2. Every program of the lessons and the lab where the list is on is "typed" again, line by
//    line from its half-filled start: at each dot the list must offer what the program uses.
//    A name reported here is a library member to add to src/kit/javaCatalogue.js.
import { createServer } from 'vite';
import { existsSync, readdirSync } from 'node:fs';

const store = new Map();
globalThis.location ??= new URL('http://localhost/course_java/');
globalThis.window ??= globalThis;
globalThis.addEventListener ??= () => {};
globalThis.removeEventListener ??= () => {};
globalThis.document ??= { addEventListener: () => {}, removeEventListener: () => {}, createElement: () => ({ style: {} }) };
globalThis.localStorage ??= { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
globalThis.sessionStorage ??= globalThis.localStorage;

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
let failed = 0, passed = 0;
const check = (ok, msg) => { if (ok) passed += 1; else { failed += 1; console.log(`FAIL ${msg}`); } };

try {
  const { membersAt, libraryClasses } = await server.ssrLoadModule('/src/kit/javaMembers.js');
  const { memberListOn } = await server.ssrLoadModule('/src/kit/memberListRule.js');

  // The code with | where the caret is.
  const at = (code) => { const p = code.indexOf('|'); return membersAt(code.slice(0, p) + code.slice(p + 1), p); };
  const names = (r) => (r ? r.items.map((x) => x.name) : null);
  const has = (code, yes, no = [], msg = code) => {
    const n = names(at(code));
    check(n && yes.every((x) => n.includes(x)) && !no.some((x) => n.includes(x)), `${msg}\n     got ${n}`);
  };
  const none = (code, msg = code) => { const n = names(at(code)); check(n === null, `${msg}\n     expected nothing, got ${n}`); };
  const main = (body, more = '') => `${more}\npublic class Main {\n    public static void main(String[] args) {\n        ${body}\n    }\n}\n`;

  // ── library classes ──
  has(main('BigDecimal price = new BigDecimal("2.5");\n        price.|'), ['add', 'subtract', 'multiply', 'scale', 'compareTo', 'equals'], ['ZERO', 'valueOf', 'clone']);
  has(main('BigDecimal price = new BigDecimal("2.5");\n        price.m|'), ['multiply', 'movePointRight', 'max'], ['add']);
  has(main('BigDecimal t = BigDecimal.|'), ['ZERO', 'valueOf'], ['add']);
  has(main('double r = Math.|'), ['max', 'PI', 'sqrt'], ['toString', 'equals']);
  has(main('Scanner sc = new Scanner(System.in);\n        int n = sc.|'), ['nextInt', 'nextLine', 'close']);
  has(main('System.|'), ['out', 'in']);
  has(main('System.out.pr|'), ['println', 'print', 'printf'], ['equals']);
  has(main('ArrayList<Integer> a = new ArrayList<>();\n        a.|'), ['add', 'get', 'size', 'remove', 'toString', 'getClass'], ['of']);
  {
    const r = at(main('ArrayList<Integer> a = new ArrayList<>();\n        a.|'));
    check(r.title === 'ArrayList<Integer>' && r.items.some((x) => x.sig === 'add(Integer)') && r.items.some((x) => x.sig === 'get(int)' && x.ret === 'Integer'), 'ArrayList<Integer> shows add(Integer) and get(int) : Integer');
    const b = at(main('BigDecimal p = null; p.|')).items[0];
    check(b.sig === 'add(BigDecimal)' && b.ret === 'BigDecimal' && b.note === 'adds exactly' && b.kind === 'method', 'the add(BigDecimal) row');
    check(at(main('String s = String.f|')).items[0].sig === 'format(String, Object...)', 'String.format shows Object...');
  }
  has(main('ArrayList<String> a = new ArrayList<>();\n        a.get(0).|'), ['length', 'charAt']);
  has(main('for (String w : list) { w.| }'), ['length']);
  has(main('ArrayList<String> list = null; for (var w : list) { w.| }'), ['length']);
  has(main('var b = new BigDecimal("1"); b.|'), ['add']);
  has(main('Thread t = new Thread(); t.getState().|'), ['name', 'toString']);
  has(main('Thread.State.|'), ['NEW', 'TERMINATED']);
  has(main('try { go(); } catch (IllegalArgumentException e) { System.out.println(e.| }'), ['getMessage']);
  has(main('"abc".|'), ['length', 'equals']);
  has(main('new BigDecimal("2").|'), ['add']);
  has(main('String s = "a"; s.trim().toUpperCase().|'), ['length']);
  has(main('String s = "a"; s\n            .trim()\n            .|'), ['length']);

  // ── arrays ──
  { const n = names(at(main('int[] m = {1, 2}; m.|'))); check(String(n) === 'length,clone', `int[] offers length (got ${n})`); }
  has(main('int m[] = new int[3]; m.|'), ['length']);
  has(main('int[][] m = new int[2][3]; m[0].|'), ['length']);
  none(main('int[] m = {1, 2}; m[0].|'));
  has(main('String[] w = {"a"}; w[0].|'), ['charAt']);
  has(main('args.|'), ['length']);
  has(main('Student[] s = new Student[2]; s[i + 1].|', 'class Student { String name; }'), ['name']);

  // ── the student's own classes ──
  const STU = `class Student {
    private String name;
    int age = 5, marks;
    static int count;
    final double cgpa = 7.5;
    Student(String name) { this.name = name; }
    String getName() { return name; }
    private void secret() { }
    protected void grow(int years) { age = age + years; }
    static int getCount() { return count; }
}`;
  has(main('Student s1 = new Student("A"); s1.|', STU), ['age', 'marks', 'cgpa', 'getName', 'grow', 'toString'], ['name', 'secret', 'count', 'getCount', 'Student', 'clone']);
  has(main('Student.|', STU), ['count', 'getCount'], ['age', 'getName', 'toString', 'name']);
  has(main('Student s1 = null; s1.getName().|', STU), ['length']);
  none(main('Student s1 = null; s1.age.|', STU));
  has(STU.replace('return name;', 'this.|'), ['name', 'secret', 'age', 'clone'], ['count']);
  has(STU.replace('return name;', 'Student o = null; o.|'), ['name', 'secret'], ['clone']);
  { const r = at(main('Student s1 = null; s1.g|', STU)); check(r.items.some((x) => x.sig === 'grow(int years)' && x.ret === 'void' && x.note === ''), 'an own method shows its signature and no meaning'); }

  // ── inheritance, interfaces, abstract ──
  const FAM = `interface Payable { double RATE = 0.1; double pay(); }
abstract class Person {
    private String id; protected String name;
    abstract void work();
    void greet() { }
    public String toString() { return name; }
}
class Staff extends Person implements Payable {
    int salary;
    void work() { }
    public double pay() { return salary; }
    void show() { super.greet(); BODY }
}
class Hod extends Staff { void sign() { } }`;
  has(main('Hod h = new Hod(); h.|', FAM), ['sign', 'salary', 'work', 'pay', 'name', 'greet', 'toString'], ['id', 'RATE']);
  has(main('Person p = new Hod(); p.|', FAM), ['name', 'greet', 'work'], ['sign', 'salary', 'id']);
  has(main('Payable p = new Hod(); p.|', FAM), ['pay', 'equals'], ['work', 'salary', 'RATE']);
  has(main('Payable.|', FAM), ['RATE'], ['pay']);
  has(FAM.replace('BODY', 'super.|'), ['name', 'greet', 'toString', 'clone'], ['salary', 'id', 'show']);
  has(FAM.replace('BODY', 'this.|'), ['name', 'salary', 'show'], ['id']);
  has(main('((Hod) p).|', FAM), ['sign']);
  has(main('((Hod) list.get(0)).|', FAM), ['sign']);
  { const r = names(at(main('Hod h = null; h.|', FAM))); check(r.filter((x) => x === 'work').length === 1 && r.filter((x) => x === 'toString').length === 1, 'an overridden method is listed once'); }
  has(main('LowBalance e = null; e.|', 'class LowBalance extends Exception { int gap; }'), ['gap', 'getMessage']);
  has('class T1 extends Thread { public void run() { this.| } }', ['start', 'getName'], ['sleep']);

  // ── nested classes, enums, generics, lambdas ──
  const BANK = 'class Bank { private int balance; static class Receipt { int no; } private class Vault { } class Teller { void go() { Bank.this.balance = 1; } } }';
  has(main('Bank.Receipt r = new Bank.Receipt(); r.|', BANK), ['no'], ['balance']);
  has(main('new Bank.|', BANK), ['Receipt', 'Teller'], ['Vault', 'balance']);
  has(BANK.replace('Bank.this.balance', 'Bank.this.|'), ['balance']);
  has(main('Day d = Day.|', 'enum Day { MON, TUE; int n; }'), ['MON', 'TUE', 'values'], ['n']);
  has(main('Box<String> b = null; b.get().|', 'class Box<T> { T item; T get() { return item; } }'), ['length']);
  has('public class Main { static <T extends Comparable<T>> T top(T[] a) { T b = a[0]; b.| return b; } }', ['compareTo'], [], 'a bounded letter offers what its bound offers');
  none('public class Main { static <T> void show(T a) { a.| } }', 'a letter with no bound: nothing');
  has('class Store<T extends Runnable> { T job; void go() { job.| } }', ['run']);
  has('public class Main { static <T extends Comparable<T>> String name(T a) { return ""; } void go() { name(1).| } }', ['length'], [], 'a generic method with a bound has a return type');
  has(main('Class<?> c = Student.|', STU), ['class', 'count']);
  has(main('Student.|', STU), [], ['class'], 'no .class outside reflection');
  has(main('Class<?> c = null; Student.class.|', STU), ['getSimpleName', 'getDeclaredFields'], ['forName']);
  none(main('String s = "x"; run(s -> s.|);'), 'a lambda parameter without a type hides the outer name');
  has(main('Thread t = new Thread(() -> { Student s = null; s.| });', STU), ['age']);
  has(main('Runnable r = new Runnable() { int n; public void run() { this.| } };'), ['n', 'run']);

  // ── which name is meant ──
  has(main('{ int s = 1; } String s = "a"; s.|'), ['length']);
  none(main('int s = 1; s.|', 'class X { String s; }'));
  has('class A { String x; void f(BigDecimal x) { x.| } void g() { } }', ['add']);
  has('class A { String x; void f(BigDecimal x) { } void g() { x.| } }', ['length'], ['multiply']);
  has(main('int a = 1; String b = "x", c = "y"; c.|'), ['length']);
  has(main('Math.|', 'class Math { static int own; }'), ['own'], ['sqrt'], 'an own class wins over a library class of the same name');

  // ── nothing rather than a wrong list ──
  none(main('nobody.|')); none(main('Nobody.|')); none(main('int n = 5; n.|')); none(main('foo().|'));
  none(main('Foo f = null; f.|')); none(main('double x = 3.|')); none(main('double x = 3.14|'));
  none(main('// price is a String. String.|')); none(main('/* Math.| */')); none(main('String s = "Math.|";'));
  none(main('String s = "Math.|')); none(main("char c = '.|'")); none('import java.util.|'); none(main('Math.zzz|'));
  none(main('((Hod) p + 1).|', FAM));
  has(main('HashMap<String, Integer> m = null; Integer.|'), ['parseInt'], ['intValue']);
  has(main('JLabel a = new JLabel("x", JLabel.|\n        int n = 1;'), ['CENTER'], ['getText']);
  none(main('Math.max(1, 2)|')); none(main('(a + b).|')); none('.|'); none('|'); none(main('int..|')); none(main('Math..|'));

  // ── half-typed code ──
  has('class Student {\n    String name;\n    void show() {\n        name.|', ['length']);
  has('class Student {\n    String name;\n    // ✎ type line 3 here\n        this.name = name;\n    }\n    int age() { return 1; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.|\n    }\n}', ['name', 'age'], [], 'a missing constructor line does not lose the members after it');
  has('class Student {\n    String name;\n    void a() {\n        int x = 1;\n    // ✎ type line 5 here\n    void b() { }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.|\n    }\n}', ['name', 'a', 'b'], ['x'], 'a missing } does not lose the members after it');
  has('class Student {\n    String name;\n\npublic class Main {\n    public static void main(String[] args) {\n        Student s = new Student();\n        s.|\n        System.out.println("x");\n    }\n}', ['name'], [], 'a class that was never closed');
  has(main('BigDecimal a = new BigDecimal("1");\n        BigDecimal b = a.|\n        System.out.println(b);'), ['add']);
  has(main('BigDecimal a = new BigDecimal("1");\n        System.out.println(a.|\n        int n = 1;'), ['add']);
  has(main('BigDecimal a = new BigDecimal("1")\n        a.|'), ['add'], [], 'a missing ;');

  // records: each part is a private field and a method with the same name
  const REC = 'record Book(String title, int price) {\n    boolean cheap() { return price < 300; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Book b = new Book("Java", 250);\n        b|\n    }\n}';
  has(REC.replace('b|', 'b.|'), ['title', 'price', 'cheap', 'equals', 'toString'], [], 'a record');
  has(REC.replace('b|', 'b.title().|'), ['length', 'charAt'], [], 'the String part of a record');
  // containers keep their types
  has('import java.util.*;\npublic class Main {\n    void f(Map<String, List<Integer>> m) {\n        m.get("a").|\n    }\n}', ['add', 'size', 'sort'], [], 'a map of lists');
  has('import java.util.*;\npublic class Main {\n    void f(Map<String, Integer> m) {\n        for (Map.Entry<String, Integer> e : m.entrySet()) {\n            e.|\n        }\n    }\n}', ['getKey', 'getValue'], [], 'an entry');

  // ── the on/off rule ──
  for (const id of ['Unit7_0', 'Unit7_1', 'Unit8_2', 'Unit9_1', 'Unit10_7', 'Unit11_3', 'Unit12_1', 'Unit14_1', 'Unit15_9', 'UnitTK_4', 'LabExp1', 'LabExp10', 'Unit7_C'])
    check(memberListOn({ unitId: id }), `on in ${id}`);
  for (const id of ['Unit1_1', 'Unit2_C', 'Unit3_1', 'Unit6_6', 'UnitCT1_2', 'UnitCA3_1', 'UnitCA3A_1', 'UnitCA3A_2', '', undefined]) {
    check(!memberListOn({ unitId: id }), `off in ${id}`);
    check(memberListOn({ unitId: id, teacher: true }), `on for a teacher in ${id}`);
  }
  check(!memberListOn({ unitId: 'Unit8_1', exam: true }), 'off in an assignment');

  // ── the catalogue itself ──
  for (const c of libraryClasses()) {
    for (const s of c.supers) check(libraryClasses().some((x) => x.name === s.name), `${c.name}: ${s.name} is in the catalogue`);
    for (const m of c.members) check(/^[\x20-\x7E]+$/.test(m.note), `${c.name}.${m.name}: the meaning is plain ASCII`);
  }

  // ── every real program, typed line by line ──
  const { gapStarter } = await server.ssrLoadModule('/src/kit/typeLines.js');
  // The lab model programs are kept off GitHub, so a fresh clone does not have them.
  const haveLab = existsSync('src/lab/solutions.js');
  if (!haveLab) console.log('src/lab/solutions.js is missing: the lab model programs are left out of this check.');
  const { SOLUTIONS } = haveLab ? await server.ssrLoadModule('/src/lab/solutions.js') : { SOLUTIONS: {} };
  const { solutionText, gapLines } = await server.ssrLoadModule('/src/lab/gaps.js');
  const { BUILD_UP } = await server.ssrLoadModule('/src/lab/buildUpPrograms.jsx');
  const programs = [];
  const { EXTRA_SECTIONS } = await server.ssrLoadModule('/src/extra/sections.jsx');
  for (const [id, { spec: s }] of Object.entries(EXTRA_SECTIONS)) if (memberListOn({ unitId: id }) && s.kind !== 'predict') programs.push([`${id} ${s.id} (Extra Mile)`, s.solution, null]);
  for (const f of readdirSync('src/lessons').filter((x) => x.endsWith('.jsx'))) {
    const id = f.replace('.jsx', '');
    if (!memberListOn({ unitId: id })) continue;
    const mod = await server.ssrLoadModule(`/src/lessons/${f}`);
    for (const s of Object.values(mod.EXERCISES || {})) if (s.kind !== 'predict' && s.solution) programs.push([`${id} ${s.id}`, s.solution, s.show === s.solution ? s.typeLines : null]);
  }
  for (const [id, list] of Object.entries(SOLUTIONS)) list.forEach((src, i) => programs.push([`${id} p${i + 1}`, solutionText(src), gapLines(src)]));
  for (const [id, list] of Object.entries(BUILD_UP)) list.forEach(({ spec }) => programs.push([`${id} ${spec.id}`, spec.solution, spec.typeLines]));

  let dots = 0;
  const missing = new Map();
  const look = (where, code, base, line) => {
    for (const m of line.matchAll(/\.([A-Za-z_]\w*)/g)) {
      const p = base + m.index + 1;
      if (/^\s*(import|package)\b/.test(line)) continue;
      if (m[1] === 'new') continue; // outer.new Inner()
      const before = line.slice(0, m.index);
      if (/\/\//.test(before) || (before.match(/"/g) || []).length % 2) continue; // a comment or a text
      // the parameter of a lambda, w -> w.length(): its type is not written, so no list (never a guess)
      const own = before.match(/(?:^|[^\w.)\]])([A-Za-z_]\w*)(?:\.\w+\(\))*$/);
      if (own && new RegExp(`(?:\\b${own[1]}|\\((?:\\w+, )*${own[1]}(?:, \\w+)*\\)) ->`).test(code)) continue;
      dots += 1;
      // The dot has just been typed: the rest of the line is not there yet.
      const typed = code.slice(0, p) + code.slice(base + line.length);
      const r = membersAt(typed, p);
      const word = m[1];
      if (!r || !r.items.some((x) => x.name === word)) {
        const key = `${before.trim().slice(-40)}.${word} -> ${r ? `${r.title} without ${word}` : 'no list'}`;
        if (!missing.has(key)) missing.set(key, where);
      }
    }
  };
  for (const [name, solution, typeLines] of programs) {
    const rows = solution.split('\n');
    const gaps = typeLines?.length ? typeLines : rows.map((_, i) => i + 1); // WRITE IT: typed from the top
    const cur = typeLines?.length ? gapStarter(solution, typeLines).split('\n') : [];
    for (const n of gaps) {
      cur[n - 1] = rows[n - 1];
      const code = cur.join('\n');
      look(name, code, cur.slice(0, n - 1).join('\n').length + (n > 1 ? 1 : 0), rows[n - 1]);
    }
    // and with the whole program there
    let base = 0;
    for (const l of rows) { look(`${name} (complete)`, solution, base, l); base += l.length + 1; }
  }
  // Dots where the program really has nothing to offer yet, or is not meant to be known.
  const expected = ['Unit11_1 bell: b.']; // the line "class Bell extends Thread {" is typed after these two
  for (const [k, where] of missing) if (!expected.some((e) => `${where}: ${k}`.startsWith(e) && k.endsWith('no list'))) check(false, `${where}: ${k}`);
  console.log(`${programs.length} programs, ${dots} dots looked at.`);
} finally {
  await server.close();
}
console.log(failed ? `${failed} check(s) failed, ${passed} passed` : `All ${passed} checks passed.`);
process.exit(failed ? 1 : 0);
