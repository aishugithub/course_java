import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { FakeWindow, FakeButton } from "../kit/WindowBox.jsx";
import { pill, pre, say, row, Slider, Table } from "../kit/lessonBits.jsx";
import { T, tint } from "../kit/theme.js";

const cellBtn = { height: "100%", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", minWidth: 0 };

// ── Why not fix the places by hand? ──
function ByHand() {
  const [big, setBig] = useState(false);
  const w = big ? 400 : 240;
  const b = (x, t) => <FakeButton key={t} style={{ position: "absolute", left: x, top: 24, width: 60, boxSizing: "border-box", padding: "4px 0" }}>{t}</FakeButton>;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <button onClick={() => setBig(!big)} style={pill(big)}>{big ? "Make the window small again" : "Pull the window wider"}</button>
      <div style={row}>
        <FakeWindow title="Places fixed by hand" width={w} height={74} caption="setBounds(20, 24, 60, 26): it stays there">{[b(14, "One"), b(84, "Two"), b(154, "Three")]}</FakeWindow>
        <FakeWindow title="With a GridLayout" width={w} height={74} caption="the layout manager works it out again">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, height: "100%", boxSizing: "border-box" }}>{["One", "Two", "Three"].map((t) => <FakeButton key={t} style={cellBtn}>{t}</FakeButton>)}</div>
        </FakeWindow>
      </div>
    </div>
  );
}

// ── The three layouts, with a width slider ──
const L = {
  flow: { name: "FlowLayout", code: 'panel.setLayout(new FlowLayout());\npanel.add(new JButton("One"));      // and four more',
    why: "Like words on a line: side by side, in the middle, each at its own size. No room left? Start a new row. This is what a JPanel uses if you say nothing." },
  border: { name: "BorderLayout", code: 'frame.add(new JButton("North"), BorderLayout.NORTH);\nframe.add(new JButton("Centre"), BorderLayout.CENTER);   // and so on',
    why: "Five places. North and South stretch across, West and East stretch down, and Center takes all the space that's left. This is what a JFrame uses if you say nothing." },
  grid: { name: "GridLayout", code: 'panel.setLayout(new GridLayout(2, 3, 5, 5));   // rows, columns, gaps\npanel.add(new JButton("One"));                 // filled row by row',
    why: "A table of equal cells, filled from left to right, row by row. Every part is stretched to fill its cell." },
};
function Layouts() {
  const [k, setK] = useState("flow");
  const [w, setW] = useState(320);
  const btn = (t, s) => <FakeButton key={t} style={{ ...cellBtn, padding: "4px 10px", height: "auto", ...s }}>{t}</FakeButton>;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        {Object.entries(L).map(([id, l]) => <button key={id} onClick={() => setK(id)} style={pill(k === id, T.blue)}>{l.name}</button>)}
        <Slider label="Window" value={w} min={170} max={460} step={10} onChange={setW} />
      </div>
      <div style={pre}>{L[k].code}</div>
      <FakeWindow title={L[k].name} width={w} height={130}>
        {k === "flow" && <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 5, padding: 5 }}>{["One", "Two", "Three", "Four", "Five"].map((t) => btn(t))}</div>}
        {k === "grid" && <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gridTemplateRows: "1fr 1fr", gap: 5, height: "100%" }}>{["One", "Two", "Three", "Four", "Five"].map((t) => btn(t))}</div>}
        {k === "border" && <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gridTemplateRows: "auto 1fr auto", height: "100%" }}>{btn("North", { gridColumn: "1 / 4" })}{btn("West")}{btn("Centre")}{btn("East")}{btn("South", { gridColumn: "1 / 4" })}</div>}
      </FakeWindow>
      <div style={say}>{L[k].why}</div>
    </div>
  );
}

// ── Panels inside panels ──
function Nested() {
  const [show, setShow] = useState(true);
  const edge = (c) => (show ? { outline: `2px dashed ${c}`, outlineOffset: -2, background: tint(c, "12") } : {});
  const field = { background: "#fff", border: "1px solid #7a8a99", height: 20 };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <button onClick={() => setShow(!show)} style={pill(show, T.purple)}>{show ? "Hide the panels" : "Show the panels"}</button>
      <div style={row}>
        <FakeWindow title="Sign in" width={300} height={138}>
          <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
            <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, padding: 6, alignContent: "center", alignItems: "center", fontSize: 13, fontWeight: 700, ...edge("#2B5FB3") }}><span>Roll number:</span><div style={field} /><span>Password:</span><div style={field} /></div>
            <div style={{ padding: 6, display: "flex", justifyContent: "center", gap: 6, ...edge("#1F7A4D") }}><FakeButton>Sign in</FakeButton><FakeButton>Cancel</FakeButton></div>
          </div>
        </FakeWindow>
        <div style={{ ...pre, flex: "1 1 330px" }}>{`JPanel form = new JPanel(new GridLayout(2, 2, 6, 6));   // blue\nJPanel buttons = new JPanel();                          // green: Flow\nframe.add(form, BorderLayout.CENTER);\nframe.add(buttons, BorderLayout.SOUTH);`}</div>
      </div>
      <div style={say}>One layout alone can't make this window. Three together can: a grid for the form, a flow for the buttons, and the frame's border layout to stack the two.</div>
    </div>
  );
}

const PAGE = `import java.awt.*;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Notice Board");
        frame.setLayout(new BorderLayout());
        frame.add(new JLabel("Notices", JLabel.CENTER), BorderLayout.NORTH);
        frame.add(new JLabel("Sports day on Friday", JLabel.CENTER), BorderLayout.CENTER);
        frame.add(new JButton("Back"), BorderLayout.WEST);
        frame.add(new JButton("Next"), BorderLayout.EAST);
        frame.add(new JLabel("Page 1 of 3", JLabel.CENTER), BorderLayout.SOUTH);
        frame.setSize(400, 180);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
        System.out.println("Parts: " + frame.getContentPane().getComponentCount());
    }
}`;
const KEYPAD = `import java.awt.*;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Phone");
        JPanel keys = new JPanel(new GridLayout(4, 3, 4, 4));
        for (int i = 1; i <= 9; i++) {
            keys.add(new JButton("" + i));
        }
        keys.add(new JButton("Clear"));
        keys.add(new JButton("0"));
        keys.add(new JButton("Call"));
        frame.add(keys);
        frame.setSize(260, 260);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const KEYPAD_START = KEYPAD.replace("new JPanel(new GridLayout(4, 3, 4, 4))", "new JPanel()").replace(/        for \(int i[\s\S]*?"Call"\)\);\n/, `        // 1. give keys a GridLayout: 4 rows, 3 columns, gaps of 4
        // 2. a loop adds the buttons 1 to 9
        // 3. then the last row: Clear, 0, Call

`);
const HIDDEN = `import java.awt.*;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Quiz");
        JLabel question = new JLabel("Is Java older than you?", JLabel.CENTER);
        JPanel answers = new JPanel();
        answers.add(new JButton("Yes"));
        answers.add(new JButton("No"));
        frame.add(question);
        frame.add(answers);
        frame.setSize(300, 140);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const TRACE = `import java.awt.*;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JPanel p = new JPanel(new GridLayout(2, 3));
        String[] days = {"Mon", "Tue", "Wed", "Thu", "Fri"};
        for (String d : days) {
            p.add(new JLabel(d));
        }
        GridLayout g = (GridLayout) p.getLayout();
        System.out.println(g.getRows() * g.getColumns());
        System.out.println(p.getComponentCount());
        JLabel first = (JLabel) p.getComponent(3);
        System.out.println(first.getText());
    }
}`;
const SIGNIN = `import java.awt.*;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Sign in");
        JPanel form = new JPanel(new GridLayout(2, 2, 6, 6));
        form.add(new JLabel("Roll number:"));
        form.add(new JTextField(10));
        form.add(new JLabel("Password:"));
        form.add(new JPasswordField(10));

        JPanel buttons = new JPanel();
        buttons.add(new JButton("Sign in"));
        buttons.add(new JButton("Cancel"));

        frame.add(form, BorderLayout.CENTER);
        frame.add(buttons, BorderLayout.SOUTH);
        frame.setSize(320, 150);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const SIGNIN_START = SIGNIN.replace(/        JPanel form[\s\S]*?BorderLayout\.SOUTH\);\n/, `        // 1. form: a panel with a GridLayout of 2 rows and 2 columns, gaps 6, 6
        //    "Roll number:" and a JTextField(10); "Password:" and a JPasswordField(10)

        // 2. buttons: a plain panel with the buttons Sign in and Cancel

        // 3. form in the CENTER of the frame, buttons at the SOUTH

`);
const all = `FhT.describe(f.getContentPane(), "");`;

export const EXERCISES = {
  notice: {
    id: "notice", kind: "type", gui: true, title: "Five places on a notice board",
    task: <><strong>The question:</strong> where do five parts sit in a <code>BorderLayout</code>? Put the heading at the top, a notice in the middle, Back and Next at the sides and the page number at the bottom. Then count the parts.</>,
    show: PAGE, typeLines: [7, 8, 10, 12, 16, 17], solution: PAGE,
    picture: <FakeWindow title="Notice Board" width={290} height={105}><div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gridTemplateRows: "auto 1fr auto", height: "100%", fontSize: 12.5, fontWeight: 700, textAlign: "center", alignItems: "stretch" }}><span style={{ gridColumn: "1 / 4" }}>Notices</span><FakeButton style={cellBtn}>Back</FakeButton><span style={{ alignSelf: "center" }}>Sports day on Friday</span><FakeButton style={cellBtn}>Next</FakeButton><span style={{ gridColumn: "1 / 4" }}>Page 1 of 3</span></div></FakeWindow>,
    tests: [{ label: "Your window", look: all, expect: "Parts: 5\nBorderLayout\n  NORTH: JLabel [Notices]\n  CENTER: JLabel [Sports day on Friday]\n  WEST: JButton [Back]\n  EAST: JButton [Next]\n  SOUTH: JLabel [Page 1 of 3]" }],
    hints: ["frame.setLayout(new BorderLayout());", "The place comes second: frame.add(new JButton(\"Back\"), BorderLayout.WEST);", "Line 16: System.out.println(\"Parts: \" + frame.getContentPane().getComponentCount());  and line 17 is a closing }"],
  },
  keypad: {
    id: "keypad", kind: "complete", gui: true, title: "A phone keypad",
    task: <><strong>The question:</strong> how do you place twelve equal buttons without twelve positions? Use a <code>GridLayout</code> of 4 rows and 3 columns: 1 to 9 from a loop, then Clear, 0 and Call.</>,
    starter: KEYPAD_START, solution: KEYPAD,
    picture: <FakeWindow title="Phone" width={190} height={150}><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gridTemplateRows: "repeat(4, 1fr)", gap: 3, height: "100%" }}>{[1, 2, 3, 4, 5, 6, 7, 8, 9, "Clear", 0, "Call"].map((t) => <FakeButton key={t} style={{ ...cellBtn, padding: 0 }}>{t}</FakeButton>)}</div></FakeWindow>,
    tests: [{ label: "Your keypad", look: `javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
System.out.println(FhT.layout(p));
String s = "";
for (int i = 1; i <= FhT.count(p, javax.swing.JButton.class); i++) s += FhT.find(f, javax.swing.JButton.class, i).getText() + " ";
System.out.println(s.trim());`, expect: "GridLayout 4 x 3\n1 2 3 4 5 6 7 8 9 Clear 0 Call" }],
    requires: [{ re: /\b(for|while)\s*\(/, msg: "Let a loop make the buttons 1 to 9." }],
    hints: ["JPanel keys = new JPanel(new GridLayout(4, 3, 4, 4));", "for (int i = 1; i <= 9; i++) { keys.add(new JButton(\"\" + i)); }", "The grid fills row by row, so Clear, 0, Call land in the last row."],
  },
  fixHidden: {
    id: "fixHidden", kind: "fix", gui: true, title: "Bug: the question is gone",
    task: <><strong>The question:</strong> the window should show a question with two buttons under it. The buttons are there, but the question isn't. Where did it go?</>,
    starter: HIDDEN, solution: HIDDEN.replace("frame.add(answers);", "frame.add(answers, BorderLayout.SOUTH);"),
    picture: <FakeWindow title="Quiz" width={260} height={86} style={{ display: "flex", flexDirection: "column", fontSize: 12.5, fontWeight: 700, textAlign: "center" }}><div style={{ flex: 1, paddingTop: 14 }}>Is Java older than you?</div><div style={{ display: "flex", justifyContent: "center", gap: 6, paddingBottom: 5 }}><FakeButton>Yes</FakeButton><FakeButton>No</FakeButton></div></FakeWindow>,
    tests: [{ label: "Your window", look: `java.awt.Container c = f.getContentPane();
java.awt.BorderLayout b = (java.awt.BorderLayout) c.getLayout();
java.awt.Component mid = b.getLayoutComponent(java.awt.BorderLayout.CENTER), low = b.getLayoutComponent(java.awt.BorderLayout.SOUTH);
System.out.println("Centre: " + (mid == null ? "empty" : FhT.text(mid)));
System.out.println("South: " + (low == null ? "empty" : FhT.text(low)));`, expect: "Centre: JLabel [Is Java older than you?]\nSouth: JPanel" }],
    hints: ["add without a place means CENTER. Both parts want the same one.", "frame.add(answers, BorderLayout.SOUTH);"],
  },
  traceGrid: {
    id: "traceGrid", kind: "predict", gui: true, title: "Predict: five days in six cells",
    task: <><strong>The question:</strong> a grid of 2 rows and 3 columns gets five labels. A container numbers its parts from 0. What does the program print?</>,
    code: TRACE, solution: "6\n5\nThu",
    hints: ["Rows times columns is the number of cells, not of parts.", "Part 0 is Mon."],
  },
  signIn: {
    id: "signIn", kind: "make", gui: true, title: "A sign-in form",
    task: <><strong>The question:</strong> how do you build a real form? Use a grid panel for the two lines and a plain panel for the two buttons, stacked in the frame. (<code>JPasswordField</code> is a text field that shows dots.)</>,
    starter: SIGNIN_START, solution: SIGNIN,
    picture: <FakeWindow title="Sign in" width={260} height={100}><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 5, fontSize: 12.5, fontWeight: 700, alignItems: "center" }}><span>Roll number:</span><div style={{ background: "#fff", border: "1px solid #7a8a99", height: 24 }} /><span>Password:</span><div style={{ background: "#fff", border: "1px solid #7a8a99", height: 24 }} /></div><div style={{ display: "flex", justifyContent: "center", gap: 6, paddingTop: 7 }}><FakeButton>Sign in</FakeButton><FakeButton>Cancel</FakeButton></div></FakeWindow>,
    tests: [{ label: "Your window", look: all, expect: "BorderLayout\n  CENTER: JPanel\n    GridLayout 2 x 2\n      JLabel [Roll number:]\n      JTextField []\n      JLabel [Password:]\n      JPasswordField []\n  SOUTH: JPanel\n    FlowLayout\n      JButton [Sign in]\n      JButton [Cancel]" }],
    hints: ["JPanel form = new JPanel(new GridLayout(2, 2, 6, 6));  then four form.add(...) lines, row by row.", "JPanel buttons = new JPanel();  a panel uses FlowLayout by itself.", "frame.add(form, BorderLayout.CENTER);  frame.add(buttons, BorderLayout.SOUTH);"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Why Managers", kicker: "WINDOWS GROW", title: "Don't measure: let somebody arrange the seats",
    blocks: [
      <P>You could give each button its exact place in pixels. Then the user pulls the window wider, or opens it on another computer with bigger letters:</P>,
      <ByHand />,
      <P>A <strong>layout manager</strong> is an object that decides where the parts of a container sit and how big they are. It works everything out again each time the window changes. You give a container its manager with <code>setLayout</code>.</P>,
      <KeyIdea>You say the rule (in a row, in a grid, at the edges). The layout manager does the measuring.</KeyIdea>,
    ],
  },
  {
    label: "Flow, Border, Grid", kicker: "THREE RULES", title: "Three managers cover most windows",
    blocks: [
      <P>Choose a layout, then make the window narrow and wide. Watch who moves and who stretches:</P>,
      <Layouts />,
      <Table head={["Layout", "Places", "Size of the parts", "Used by itself in"]} rows={[
        ["FlowLayout", "A row, then the next row", "Each keeps its own size", "JPanel"],
        ["BorderLayout", "NORTH, SOUTH, EAST, WEST, CENTER", "Stretched; the centre gets the rest", "JFrame"],
        ["GridLayout", "Rows and columns of equal cells", "All equal, stretched to the cell", "(only if you set it)"],
      ]} />,
      <Note color={T.red} icon="⚠️">In a BorderLayout each place holds <strong>one</strong> part. Add a second one to the same place, and the first is no longer shown. <code>frame.add(x)</code> without a place means CENTER.</Note>,
      <KeyIdea>Flow: like words. Border: like a page with header and footer. Grid: like a table.</KeyIdea>,
    ],
  },
  {
    label: "Combine Them", kicker: "PANELS IN PANELS", title: "Real windows use several layouts at once",
    blocks: [
      <P>Every panel has a layout of its own, and a panel can sit inside another container. So cut the window into areas, and give each area the layout that suits it:</P>,
      <Nested />,
      <KeyIdea>Draw the window on paper, put boxes round the areas, and each box becomes a JPanel. Lab Experiments 9 and 10 are built like this.</KeyIdea>,
    ],
  },
  { label: "Code It", kicker: "HANDS ON", title: "Everybody finds a seat", blocks: [<P>When your window is open, pull its corner to resize it and watch the layout manager work.</P>, E.notice, E.keypad, E.fixHidden, E.traceGrid, E.signIn, <KeyIdea>The buttons look right, and still nothing happens when you click. That changes now.</KeyIdea>] },
];

const quiz = [
  { q: "Which layout does a JPanel use if you don't set one?", options: ["FlowLayout", "BorderLayout", "GridLayout", "None"], answer: 0, explain: "JPanel: FlowLayout. JFrame: BorderLayout." },
  { q: "You need a calculator pad of 16 equal buttons. Which layout?", options: ["FlowLayout", "BorderLayout with 16 places", "GridLayout(4, 4)", "Five frames"], answer: 2, explain: "A grid makes equal cells and fills them row by row." },
  { q: "frame.add(a); frame.add(b); on a JFrame with its usual layout. What do you see?", options: ["a and b side by side", "a above b", "A compile error", "Only b"], answer: 3, explain: "Both go to CENTER, which holds one part. The last one stays." },
  { q: "The window grows. Which part of a BorderLayout gets all the extra space?", options: ["NORTH", "CENTER", "WEST", "All five equally"], answer: 1, explain: "The edges take what they need; the centre takes the rest." },
];

export default function Unit13_5(props) {
  return (
    <LessonShell {...props} unitId="Unit13_5" crumb="MODULE 13 › LESSON 13.5" title="Who Sits Where? Layout Managers"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 13.6 — Click! Event Handling", text: "A click makes an event, the event looks for a listener, and the listener is your code." }} />
  );
}
