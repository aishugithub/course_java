import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { FakeWindow, FakeButton } from "../kit/WindowBox.jsx";
import { pill, pre, say, row, hot, Table } from "../kit/lessonBits.jsx";
import { T, CODE_FONT, tint } from "../kit/theme.js";

// ── The event delegation model, step by step ──
const STEPS = [
  ["The listener signs up", "button.addActionListener(this);", "Before any click, the button gets the address of an object that wants to know. Like giving the watchman your phone number.", "reg"],
  ["The user clicks", "(the mouse goes down and up on the button)", "The button is the source. It doesn't know what your program wants. It only knows that it was clicked.", "src"],
  ["An event object is made", "ActionEvent e", "Java packs the facts into an object: which button, its text, when.", "evt"],
  ["The source calls its listeners", "listener.actionPerformed(e);", "Every object that signed up gets the call, with the event in its hand.", "lis"],
  ["Your code runs", 'label.setText("Clicks: " + count);', "The handler does its work. When it ends, the window goes back to waiting.", "run"],
];
function Delegation() {
  const [k, setK] = useState(0);
  const id = STEPS[k][3];
  const card = (on, col, title, body) => (
    <div style={{ flex: "1 1 150px", border: `2px solid ${on ? col : T.border}`, borderRadius: 12, padding: 10, background: on ? tint(col, "14") : T.card, minHeight: 84 }}>
      <div style={{ fontWeight: 700, color: col, fontSize: 13.5 }}>{title}</div><div style={{ marginTop: 6 }}>{body}</div>
    </div>
  );
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ ...row, alignItems: "stretch" }}>
        {card(id === "src" || id === "reg", T.blue, "Source: the button", <FakeButton style={{ display: "inline-block", ...(id === "src" ? { background: "#9fc3e8" } : {}) }}>Click me</FakeButton>)}
        {card(id === "evt" || id === "lis", T.orange, "Event: ActionEvent", <code style={{ fontFamily: CODE_FONT, fontSize: 12.5 }}>{k >= 2 ? "source = button, command = Click me" : "(none yet)"}</code>)}
        {card(id === "lis" || id === "run" || id === "reg", T.green, "Listener: your object", <code style={{ fontFamily: CODE_FONT, fontSize: 12.5 }}>{k >= 4 ? "count = 1, label changed" : k === 3 ? "actionPerformed(e) called" : k >= 1 ? "signed up, waiting" : "signing up"}</code>)}
      </div>
      <div style={pre}>{STEPS.map(([t, c], i) => <div key={t} style={i === k ? hot : { opacity: i < k ? 1 : 0.4 }}>{i + 1}. {t}: {c}</div>)}</div>
      <div style={{ display: "flex", gap: 6 }}>
        <button onClick={() => setK(Math.max(0, k - 1))} style={pill(false)}>◀ Back</button>
        <button onClick={() => setK((k + 1) % 5)} style={pill(true)}>{k === 4 ? "Again" : "Next ▶"}</button>
      </div>
      <div style={say}>{STEPS[k][2]}</div>
    </div>
  );
}

// ── Three ways to write a listener ──
const WAYS = {
  self: ["The panel itself", `public class Main extends JPanel implements ActionListener {
    ...
    button.addActionListener(this);
    ...
    public void actionPerformed(ActionEvent e) {
        count++;
    }
}`, "Good when one object looks after everything. If several buttons share the listener, ask e.getSource() which one it was. Lab Experiments 9 and 10 use this."],
  anon: ["An anonymous class", `button.addActionListener(new ActionListener() {
    public void actionPerformed(ActionEvent e) {
        count++;
    }
});`, "A class without a name, written right where it is needed (Lesson 11.6). Each button gets its own handler, so no question of who was clicked."],
  lambda: ["A lambda", `button.addActionListener(e -> count++);`, "The short form of the anonymous class, since Java 8. You'll meet it in newer code. ActionListener has only one method, so Java knows which one you mean."],
};
function Ways() {
  const [k, setK] = useState("self");
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{Object.entries(WAYS).map(([id, w]) => <button key={id} onClick={() => setK(id)} style={pill(k === id, T.purple)}>{w[0]}</button>)}</div>
      <div style={pre}>{WAYS[k][1]}</div>
      <div style={say}>{WAYS[k][2]}</div>
    </div>
  );
}

const COUNTER = `import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    int count = 0;
    JLabel label = new JLabel("Clicks: 0");
    JButton button = new JButton("Click me");

    public Main() {
        add(button);
        add(label);
        button.addActionListener(this);
    }

    public void actionPerformed(ActionEvent e) {
        count++;
        label.setText("Clicks: " + count);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Counter");
        frame.add(new Main());
        frame.setSize(280, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const DEAF = `import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    int left = 5;
    JLabel label = new JLabel("Tickets left: 5");
    JButton book = new JButton("Book");

    public Main() {
        add(label);
        add(book);
    }

    public void actionPerformed(ActionEvent e) {
        left--;
        label.setText("Tickets left: " + left);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Ticket Counter");
        frame.add(new Main());
        frame.setSize(300, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const TRACE = `import java.awt.event.*;
import javax.swing.*;

public class Main implements ActionListener {
    JButton plus = new JButton("Plus");
    JButton twice = new JButton("Twice");
    int n = 3;

    Main() {
        plus.addActionListener(this);
        twice.addActionListener(this);
    }

    public void actionPerformed(ActionEvent e) {
        if (e.getSource() == plus) {
            n = n + 1;
        } else {
            n = n * 2;
        }
        System.out.println(e.getActionCommand() + " " + n);
    }

    public static void main(String[] args) {
        Main m = new Main();
        m.plus.doClick();
        m.twice.doClick();
        m.plus.doClick();
    }
}`;
const ADDER = `import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    JTextField first = new JTextField(6);
    JTextField second = new JTextField(6);
    JButton add = new JButton("Add");
    JLabel answer = new JLabel("Answer: ?");

    public Main() {
        add(first);
        add(second);
        add(add);
        add(answer);
        add.addActionListener(this);
    }

    public void actionPerformed(ActionEvent e) {
        try {
            int a = Integer.parseInt(first.getText().trim());
            int b = Integer.parseInt(second.getText().trim());
            answer.setText("Answer: " + (a + b));
        } catch (NumberFormatException ex) {
            answer.setText("Numbers only, please");
        }
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Adder");
        frame.add(new Main());
        frame.setSize(420, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const ADDER_START = ADDER.replace("        add.addActionListener(this);\n", "        // 1. sign up: this panel listens to the button\n\n").replace(/        try \{\n            int a[\s\S]*?please"\);\n        \}\n/, `        // 2. read the two fields with getText().trim() and turn them into ints
        // 3. show "Answer: " and their sum in the label
        // 4. if one of them is not a number, show "Numbers only, please"

`);
const clicks = (btn, lbl, n) => `javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
System.out.println("Before: " + l.getText());
for (int i = 1; i <= ${n}; i++) { FhT.button(f, "${btn}").doClick(); System.out.println("Click " + i + ": " + l.getText()); }`;
const sum = (...pairs) => `javax.swing.JTextField a = FhT.find(f, javax.swing.JTextField.class, 1), b = FhT.find(f, javax.swing.JTextField.class, 2);
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
${pairs.map(([x, y]) => `a.setText("${x}"); b.setText("${y}"); FhT.button(f, "Add").doClick(); System.out.println("${x} and ${y}: " + l.getText());`).join("\n")}`;

export const EXERCISES = {
  counter: {
    id: "counter", kind: "type", gui: true, title: "A button that counts",
    task: <><strong>The question:</strong> how does a click reach your code? Make a window that counts how often its button was clicked, and shows the number at once.</>,
    show: COUNTER, typeLines: [4, 12, 15, 16, 17, 18], solution: COUNTER,
    picture: <FakeWindow title="Counter" width={230} height={54}><div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 7, paddingTop: 5, fontSize: 12.5, fontWeight: 700 }}><FakeButton>Click me</FakeButton>Clicks: 3</div></FakeWindow>,
    tests: [{ label: "The checker clicks three times", look: clicks("Click me", "", 3), expect: "Before: Clicks: 0\nClick 1: Clicks: 1\nClick 2: Clicks: 2\nClick 3: Clicks: 3" }],
    hints: ["public class Main extends JPanel implements ActionListener {", "button.addActionListener(this);", "public void actionPerformed(ActionEvent e) {   then   count++;   and   label.setText(\"Clicks: \" + count);"],
  },
  fixDeaf: {
    id: "fixDeaf", kind: "fix", gui: true, title: "Bug: nobody is listening",
    task: <><strong>The question:</strong> <code>actionPerformed</code> is written, and correctly. But click Book as often as you like: 5 tickets stay 5. What did the button never hear?</>,
    starter: DEAF, solution: DEAF.replace("        add(book);\n", "        add(book);\n        book.addActionListener(this);\n"),
    tests: [{ label: "The checker clicks twice", look: clicks("Book", "", 2), expect: "Before: Tickets left: 5\nClick 1: Tickets left: 4\nClick 2: Tickets left: 3" }],
    hints: ["A listener has to sign up with the source.", "In the constructor: book.addActionListener(this);"],
  },
  traceSource: {
    id: "traceSource", kind: "predict", gui: true, title: "Predict: one listener, two buttons",
    task: <><strong>The question:</strong> both buttons call the same method. <code>doClick()</code> clicks a button from the program. What does each click print?</>,
    code: TRACE, solution: "Plus 4\nTwice 8\nPlus 9",
    hints: ["getSource() is the button that was clicked; getActionCommand() is its text.", "n goes 3, then 4, then doubled, then one more."],
  },
  adder: {
    id: "adder", kind: "make", gui: true, title: "Add two numbers, politely",
    task: <><strong>The question:</strong> the user types two whole numbers and clicks Add. What should the label say? <code>Answer: 12</code> for 5 and 7. And for <code>five</code>, no crash: <code>Numbers only, please</code>. (What a text field gives you is always a String.)</>,
    starter: ADDER_START, solution: ADDER,
    picture: <FakeWindow title="Adder" width={340} height={46}><div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 6, paddingTop: 5, fontSize: 12.5, fontWeight: 700 }}>{["5", "7"].map((t) => <span key={t} style={{ background: "#fff", border: "1px solid #7a8a99", width: 58, fontWeight: 400, padding: "1px 4px" }}>{t}</span>)}<FakeButton>Add</FakeButton>Answer: 12</div></FakeWindow>,
    tests: [
      { label: "The checker types and clicks Add", look: sum(["5", "7"], ["five", "7"]), expect: "5 and 7: Answer: 12\nfive and 7: Numbers only, please" },
      { hidden: true, label: "Other numbers", look: sum(["100", "-40"], ["", "3"], [" 8 ", "2"]), expect: "100 and -40: Answer: 60\n and 3: Numbers only, please\n 8  and 2: Answer: 10", why: "The checker typed other values: a negative number, nothing at all, and spaces round a number." },
    ],
    hints: ["add.addActionListener(this);  (here add is the button)", "int a = Integer.parseInt(first.getText().trim());", "Put the work in a try, and answer the bad input in catch (NumberFormatException ex)."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Don't Call Us", kicker: "WAITING IS THE JOB", title: "The program no longer decides what comes next",
    blocks: [
      <P>With a Scanner, your program stood still at <code>nextInt()</code> until you typed. A window can't do that: the user may click any button, in any order, or none. So the window waits for <strong>events</strong> (a click, a key, a mouse move), and calls your code when one comes.</P>,
      <P>Swing does this with the <strong>event delegation model</strong>. The part that was clicked does not handle the click itself. It delegates it: it passes it on to an object that asked for it. Step through one click:</P>,
      <Delegation />,
      <KeyIdea>Three roles: the source (button), the event (what happened) and the listener (your object). No sign-up, no call.</KeyIdea>,
    ],
  },
  {
    label: "Write a Listener", kicker: "AN INTERFACE WITH ONE METHOD", title: "ActionListener: a promise to have actionPerformed",
    blocks: [
      <P><code>ActionListener</code> is an interface (Lesson 9.5) in <code>java.awt.event</code>. A class that implements it promises one method: <code>public void actionPerformed(ActionEvent e)</code>. That promise is all the button needs. There are three ways to write it:</P>,
      <Ways />,
      <Note color={T.orange} icon="🚧">A handler should be quick. While it runs, the window can't react to anything else: a slow loop in <code>actionPerformed</code> freezes every button.</Note>,
      <KeyIdea>Implement the interface, write the method, sign up with addActionListener. Forget the third step and nothing happens, without any error.</KeyIdea>,
    ],
  },
  {
    label: "More Sources", kicker: "NOT ONLY BUTTONS", title: "Fields, boxes and lists talk too",
    blocks: [
      <P>The same listener works for other parts. What changes is how you ask for the user's choice:</P>,
      <Table head={["Component", "The event comes when", "Ask for the choice"]} rows={[
        ["JButton", "it is clicked", "e.getSource() == button"],
        ["JTextField", "the user presses Enter in it", "field.getText(): always a String"],
        ["JCheckBox", "the tick changes", "box.isSelected(): true or false"],
        ["JComboBox", "another item is chosen", "box.getSelectedIndex() or (String) box.getSelectedItem()"],
      ]} />,
      <Note color={T.blue} icon="🔢">A text field gives text, even when it shows 25. Turn it into a number with <code>Integer.parseInt</code> or <code>Double.parseDouble</code> (Toolkit TK.1), and catch the <code>NumberFormatException</code>, because users type anything.</Note>,
      <KeyIdea>getText for fields, isSelected for boxes, getSelectedIndex for lists.</KeyIdea>,
    ],
  },
  { label: "Code It", kicker: "HANDS ON", title: "Make the window answer", blocks: [<P>After ▶ Run, click in your window. If a listener prints something, it appears in the OUTPUT box.</P>, E.counter, E.fixDeaf, E.traceSource, E.adder, <KeyIdea>Buttons know when they are clicked. Next: the mouse anywhere on a drawing, and the keys.</KeyIdea>] },
];

const quiz = [
  { q: "In the event delegation model, what is the source?", options: ["The method that runs", "The ActionEvent object", "The component where the event happened", "The JVM"], answer: 2, explain: "The button is the source; it tells its listeners." },
  { q: "actionPerformed is written, but a click does nothing. The most likely reason?", options: ["addActionListener was never called", "The frame is too small", "ActionEvent was not imported", "count is private"], answer: 0, explain: "A missing import would be a compile error. A missing sign-up gives no error at all." },
  { q: "Two buttons share one listener. How does it know which was clicked?", options: ["It can't", "e.getSource()", "e.getButtonNumber()", "By the order of add"], answer: 1, explain: "Compare e.getSource() with the button's reference, or look at e.getActionCommand()." },
  { q: "A JTextField shows 25. What does getText() return?", options: ["The int 25", "The double 25.0", "The char '2'", 'The String "25"'], answer: 3, explain: "Always a String. Integer.parseInt makes it a number." },
];

export default function Unit13_6(props) {
  return (
    <LessonShell {...props} unitId="Unit13_6" crumb="MODULE 13 › LESSON 13.6" title="Click! Event Handling"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 13.7 — Mouse and Keys", text: "Click anywhere to leave a dot, press an arrow to move a box, and never forget repaint()." }} />
  );
}
