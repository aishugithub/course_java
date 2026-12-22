import { useState } from "react";
import LessonShell, { P, KeyIdea, Note, btnStyle } from "../kit/Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const pill = (on, col = T.navy) => ({
  padding: "7px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: 13.5,
  border: `1.5px solid ${on ? col : T.border}`, background: on ? col : T.card, color: on ? "#fff" : T.slate,
});
const pre = { fontFamily: CODE_FONT, fontVariantLigatures: "none", fontSize: 13, background: T.codeBg, border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 12px", margin: "8px 0", lineHeight: 1.6, overflowX: "auto", whiteSpace: "pre" };
const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap" });

// ── The Mission: every tool and where it came from ──
const NEEDS = [
  ["Read a whole line such as \"pen 2 12.50\"", "sc.nextLine()", "Lesson 7.0"],
  ["Stop when the user types done, Done or DONE", "equalsIgnoreCase", "Lesson TK.2"],
  ["Cut the line at its spaces", "trim, indexOf, substring", "Lesson TK.2"],
  ["Turn \"2\" into the number 2", "Integer.parseInt", "Lesson TK.1"],
  ["Keep 12.50 exact and multiply it", "BigDecimal, multiply, add", "Lesson TK.4"],
  ["Remember every item, however many", "ArrayList", "Lesson TK.5"],
  ["Round the bill to whole rupees", "Math.round", "Lesson TK.3"],
];
function Mission() {
  const [done, setDone] = useState({});
  const n = Object.values(done).filter(Boolean).length;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ ...term(false), marginBottom: 10 }}>{`Item (or done): pen 2 12.50
Item (or done): notebook 3 45.25
Item (or done): eraser 1 5
Item (or done): done
PEN: 25.00
NOTEBOOK: 135.75
ERASER: 5
Items: 3
Total: 165.75
Pay (rounded): 166`}</div>
      <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.2, marginBottom: 6 }}>WHAT THE PROGRAM NEEDS: TICK WHAT YOU KNOW ({n} / {NEEDS.length})</div>
      <div style={{ display: "grid", gap: 5 }}>
        {NEEDS.map(([job, tool, where], i) => (
          <label key={i} style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", border: `1.5px solid ${done[i] ? T.green : T.border}`, borderRadius: 8, padding: "6px 10px", background: done[i] ? tint(T.green, "08") : T.card, cursor: "pointer" }}>
            <input type="checkbox" checked={!!done[i]} onChange={() => setDone({ ...done, [i]: !done[i] })} />
            <span style={{ flex: "1 1 230px", fontSize: 14 }}>{job}</span>
            <code style={{ fontFamily: CODE_FONT, fontSize: 13, color: T.blue }}>{tool}</code>
            <span style={{ fontSize: 12, color: T.muted, minWidth: 80 }}>{where}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

// ── Build in steps ──
const STEPS = [
  { name: "1. One line, cut up", why: "Start small: read ONE line and cut it into its three parts. Print them to check the cuts.", code: `String line = sc.nextLine().trim();       // "pen 2 12.50"
int sp = line.indexOf(' ');                // 3
String name = line.substring(0, sp);       // "pen"
String rest = line.substring(sp + 1).trim();   // "2 12.50"
int sp2 = rest.indexOf(' ');               // 1
int qty = Integer.parseInt(rest.substring(0, sp2));                // 2
BigDecimal price = new BigDecimal(rest.substring(sp2 + 1).trim());  // 12.50` },
  { name: "2. Many lines, until done", why: "Wrap step 1 in while (true) and break on done (Lesson 6.5). Each line's cost goes into a list, because we don't know how many lines will come.", code: `ArrayList<String> items = new ArrayList<>();
ArrayList<BigDecimal> costs = new ArrayList<>();
while (true) {
    System.out.print("Item (or done): ");
    String line = sc.nextLine().trim();
    if (line.equalsIgnoreCase("done")) {
        break;
    }
    // ... step 1 cuts the line ...
    items.add(name.toUpperCase());
    costs.add(price.multiply(BigDecimal.valueOf(qty)));
}` },
  { name: "3. The bill", why: "Walk both lists with one index: items.get(i) and costs.get(i) belong together. Add the costs with BigDecimal, then round only at the very end, for the cash till.", code: `BigDecimal total = BigDecimal.ZERO;
for (int i = 0; i < items.size(); i++) {
    System.out.println(items.get(i) + ": " + costs.get(i));
    total = total.add(costs.get(i));
}
System.out.println("Total: " + total);
long rounded = Math.round(total.doubleValue());` },
];
function Steps() {
  const [k, setK] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {STEPS.map((s, j) => <button key={j} onClick={() => setK(j)} style={pill(k === j, T.blue)}>{s.name}</button>)}
      </div>
      <div style={{ fontSize: 14, color: T.slate, margin: "10px 0 4px" }}>{STEPS[k].why}</div>
      <div style={pre}>{STEPS[k].code}</div>
    </div>
  );
}

// ── Play It: the finished program, in the page ──
function cents(s) { const m = /^(\d+)(?:\.(\d{1,2}))?$/.exec(s); return m ? { c: Number(m[1]) * 100 + Number((m[2] || "").padEnd(2, "0")), scale: (m[2] || "").length } : null; }
function fmt(c, scale) { const w = Math.floor(c / 100), f = String(c % 100).padStart(2, "0"); return scale === 0 ? String(w) : scale === 1 ? `${w}.${f[0]}` : `${w}.${f}`; }
function Play() {
  const [lines, setLines] = useState(["pen 2 12.50", "notebook 3 45.25"]);
  const [typed, setTyped] = useState("eraser 1 5");
  const items = [];
  let err = null;
  for (const l of lines) {
    const t = l.trim(); const sp = t.indexOf(" ");
    if (sp < 0) { err = `StringIndexOutOfBoundsException: no space in "${t}"`; break; }
    const rest = t.slice(sp + 1).trim(); const sp2 = rest.indexOf(" ");
    if (sp2 < 0) { err = `StringIndexOutOfBoundsException: no second space in "${t}"`; break; }
    const q = rest.slice(0, sp2); const p = cents(rest.slice(sp2 + 1).trim());
    if (!/^\d+$/.test(q)) { err = `NumberFormatException: For input string: "${q}"`; break; }
    if (!p) { err = `NumberFormatException: "${rest.slice(sp2 + 1).trim()}" is not a price (use digits and at most 2 decimals here)`; break; }
    items.push({ name: t.slice(0, sp).toUpperCase(), c: p.c * Number(q), scale: p.scale });
  }
  const total = items.reduce((a, x) => a + x.c, 0);
  const sc = Math.max(0, ...items.map((x) => x.scale));
  const add = () => { if (typed.trim()) { setLines([...lines, typed]); setTyped(""); } };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        <span style={{ fontFamily: CODE_FONT }}>Item (or done):</span>
        <input value={typed} onChange={(e) => setTyped(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} placeholder="ruler 4 7.5" style={{ fontFamily: CODE_FONT, fontSize: 14, padding: "4px 8px", borderRadius: 6, border: `1.5px solid ${T.blue}`, width: 190 }} />
        <button onClick={add} style={btnStyle(T.navy, "#fff")}>Enter</button>
        <button onClick={() => setLines([])} style={btnStyle(T.card, T.navy)}>Clear</button>
      </div>
      <div style={{ ...term(!!err), marginTop: 10 }}>
        {lines.map((l, i) => <div key={i}>Item (or done): <span style={{ color: T.termIn }}>{l}</span></div>)}
        <div>Item (or done): <span style={{ color: T.termIn }}>done</span></div>
        {err ? <div style={{ color: T.termErr }}>Exception in thread "main" java.lang.{err}</div> : <>
          {items.map((x, i) => <div key={i}>{x.name}: {fmt(x.c, x.scale)}</div>)}
          <div>Items: {items.length}</div>
          <div>Total: {fmt(total, sc)}</div>
          <div>Pay (rounded): {Math.floor(total / 100 + 0.5)}</div>
        </>}
      </div>
      <div style={{ fontSize: 13.5, color: T.slate, marginTop: 8 }}>Try a price with one decimal (7.5), an item typed with extra spaces, or "pen two 5": what does the real program do with that?</div>
    </div>
  );
}

// ── Exercises ──
const SHOP = `import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> items = new ArrayList<>();
        ArrayList<BigDecimal> costs = new ArrayList<>();
        while (true) {
            System.out.print("Item (or done): ");
            String line = sc.nextLine().trim();
            if (line.equalsIgnoreCase("done")) {
                break;
            }
            int sp = line.indexOf(' ');
            String name = line.substring(0, sp);
            String rest = line.substring(sp + 1).trim();
            int sp2 = rest.indexOf(' ');
            int qty = Integer.parseInt(rest.substring(0, sp2));
            BigDecimal price = new BigDecimal(rest.substring(sp2 + 1).trim());
            items.add(name.toUpperCase());
            costs.add(price.multiply(BigDecimal.valueOf(qty)));
        }
        BigDecimal total = BigDecimal.ZERO;
        for (int i = 0; i < items.size(); i++) {
            System.out.println(items.get(i) + ": " + costs.get(i));
            total = total.add(costs.get(i));
        }
        System.out.println("Items: " + items.size());
        System.out.println("Total: " + total);
        long rounded = Math.round(total.doubleValue());
        System.out.println("Pay (rounded): " + rounded);
    }
}`;

const SHOP_OUT = `Item (or done): pen 2 12.50
Item (or done): notebook 3 45.25
Item (or done): eraser 1 5
Item (or done): done
PEN: 25.00
NOTEBOOK: 135.75
ERASER: 5
Items: 3
Total: 165.75
Pay (rounded): 166`;

const COSTLY_FROM = `        System.out.println("Items: " + items.size());`;
const COSTLY_TO = `        int big = 0;
        for (int i = 1; i < costs.size(); i++) {
            if (costs.get(i).compareTo(costs.get(big)) > 0) {
                big = i;
            }
        }
        System.out.println("Costliest: " + items.get(big));
        System.out.println("Items: " + items.size());`;
const SHOP_COSTLY_START = SHOP.replace(COSTLY_FROM, "        // find the costliest line here (compareTo), then print Costliest: and its item\n" + COSTLY_FROM);

export const EXERCISES = {
  shopTyped: {
    id: "shopTyped", kind: "type", title: "The Stationery Shop Bill",
    task: <><strong>The question:</strong> read shopping lines such as <code>pen 2 12.50</code> (item, how many, price each) until the user types done, then print each item's cost, the number of items, the exact total and the total rounded to whole rupees. When you run it, type <code>pen 2 12.50</code>, <code>notebook 3 45.25</code>, <code>eraser 1 5</code> and <code>done</code>, one line at a time.</>,
    show: SHOP, typeLines: [6, 12, 16, 20, 21, 23, 28], solution: SHOP,
    hints: ["Line 6 is the main method line: public static void main(String[] args) {", "String line = sc.nextLine().trim();  then  int sp = line.indexOf(' ');", "int qty = Integer.parseInt(rest.substring(0, sp2));  and  BigDecimal price = new BigDecimal(rest.substring(sp2 + 1).trim());", "costs.add(price.multiply(BigDecimal.valueOf(qty)));  and  total = total.add(costs.get(i));"],
    tests: [
      { inputs: ["pen 2 12.50", "notebook 3 45.25", "eraser 1 5", "done"], expect: SHOP_OUT },
      { inputs: ["ruler 4 7.5", "Done"], expect: "Item (or done): ruler 4 7.5\nItem (or done): Done\nRULER: 30.0\nItems: 1\nTotal: 30.0\nPay (rounded): 30", hidden: true, why: "Done with a capital D must stop too, and the price keeps its own decimals." },
    ],
    requires: [{ re: /new\s+BigDecimal\s*\(/, msg: "Keep the price exact: new BigDecimal(...)." }, { re: /equalsIgnoreCase\s*\(/, msg: "Stop on done in any capitals: equalsIgnoreCase." }],
  },
  costlyMake: {
    id: "costlyMake", kind: "make", title: "Upgrade: the costliest line",
    task: <><strong>The question:</strong> the shop wants to know which line of the bill cost the most. Before the <code>Items:</code> line, find the index of the biggest cost (start at 0, compare with <code>compareTo</code>, since <code>&gt;</code> does not work on BigDecimal) and print <code>Costliest: </code> and that item. With the same four lines as before, it prints <code>Costliest: NOTEBOOK</code>.</>,
    starter: SHOP_COSTLY_START,
    solution: SHOP.replace(COSTLY_FROM, COSTLY_TO),
    hints: ["int big = 0;  then  for (int i = 1; i < costs.size(); i++) {", "if (costs.get(i).compareTo(costs.get(big)) > 0) {  big = i;  }", "System.out.println(\"Costliest: \" + items.get(big));"],
    tests: [
      { inputs: ["pen 2 12.50", "notebook 3 45.25", "eraser 1 5", "done"], expect: SHOP_OUT.replace("Items: 3", "Costliest: NOTEBOOK\nItems: 3") },
      { inputs: ["pen 10 12.50", "bag 1 99.99", "done"], expect: "Item (or done): pen 10 12.50\nItem (or done): bag 1 99.99\nItem (or done): done\nPEN: 125.00\nBAG: 99.99\nCostliest: PEN\nItems: 2\nTotal: 224.99\nPay (rounded): 225", hidden: true, why: "Compare the line costs (price times quantity), not the prices." },
    ],
    requires: [{ re: /compareTo\s*\(/, msg: "Compare BigDecimals with compareTo." }],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Mission", kicker: "CAPSTONE", title: "A bill from plain text",
    blocks: [
      <P>A stationery shop types each line of an order as plain text: the item, how many, and the price of one. The program must read lines until <code>done</code>, cost each line exactly, and print the bill. Here is a run, and everything it needs:</P>,
      <Mission />,
      <KeyIdea>No new Java in this lesson: every line uses a tool from Lessons TK.1 to TK.5 (and Scanner from 7.0).</KeyIdea>,
    ],
  },
  {
    label: "Build in Steps", kicker: "ONE IDEA AT A TIME", title: "Cut one line, then many, then the bill",
    blocks: [
      <P>Big programs are built in small, tested steps. Each step adds one idea to the one before:</P>,
      <Steps />,
      <Note color={T.purple} icon="💡">Why two lists? <code>items</code> holds Strings and <code>costs</code> holds BigDecimals, and index i of both belongs to the same line of the bill. (Module 8 onwards gives a neater way: one list of objects that each hold a name and a cost.)</Note>,
      <KeyIdea>Cut text with indexOf and substring, turn the pieces into numbers, keep the money in BigDecimal, keep the lines in lists.</KeyIdea>,
    ],
  },
  {
    label: "Play It", kicker: "TRY IT", title: "Run the shop",
    blocks: [
      <P>This is the finished program, running in the page. Type order lines and press Enter; the bill is worked out as if you had typed done:</P>,
      <Play />,
      <Note color={T.red} icon="🧪">"pen two 5" crashes with a NumberFormatException, and a line with no spaces crashes in substring. Lesson 10.4 (try and catch) lets the shop say "please type it again" instead.</Note>,
      <KeyIdea>Text from users is messy. trim, equalsIgnoreCase and careful cutting make the program forgiving.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Type the shop, then upgrade it",
    blocks: [
      <P>Type the full program: the key lines are blank. Then add the costliest line of the bill.</P>,
      E.shopTyped,
      E.costlyMake,
      <KeyIdea>Toolkit complete: wrappers, Strings, Math, BigDecimal and ArrayList. These are the tools the lab programs use (Experiments 1 and 3), and Module 8 starts building classes of your own.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "line is \"pen 2 12.50\". What is line.substring(0, line.indexOf(' '))?", options: ["\"pen \"", "\"pen\"", "\"2\"", "\"pen 2\""], answer: 1, explain: "indexOf(' ') is 3; substring(0, 3) is indexes 0 to 2: \"pen\"." },
  { q: "Why is the price a BigDecimal and not a double?", options: ["BigDecimal is faster", "To keep money exact: no 0.30000000000000004", "double can't hold 12.50", "Scanner needs it"], answer: 1, explain: "Lesson TK.4: decimals in a double are often slightly off; money must be exact." },
  { q: "Why are the items kept in an ArrayList, not an array?", options: ["Arrays can't hold Strings", "Nobody knows in advance how many lines will be typed", "ArrayList is required by Scanner", "To sort them"], answer: 1, explain: "An array's size is fixed when made; the list grows with each line." },
  { q: "Which comparison finds a bigger BigDecimal cost?", options: ["a > b", "a.compareTo(b) > 0", "a.equals(b)", "a - b > 0"], answer: 1, explain: "Operators don't work on objects. compareTo gives 1, 0 or -1." },
];

export default function UnitTK_6(props) {
  return (
    <LessonShell {...props} unitId="UnitTK_6" crumb="TOOLKIT › LESSON TK.6" title="Capstone: The Stationery Shop Bill"
      sections={sections} quiz={quiz}
      next={{ title: "Module 8: Building Classes", text: "Toolkit complete. Next you stop only using Java's classes and start building your own: methods, constructors and private fields." }} />
  );
}
