import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { FakeWindow, FakeButton } from "../kit/WindowBox.jsx";
import { pill, pre, say, row, hot, Table } from "../kit/lessonBits.jsx";
import { T, tint } from "../kit/theme.js";

// ── From console to window: the same news, two ways ──
function TwoFaces() {
  const [w, setW] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6 }}>
        <button onClick={() => setW(false)} style={pill(!w)}>Console program</button>
        <button onClick={() => setW(true)} style={pill(w, T.green)}>Window program (GUI)</button>
      </div>
      <div style={{ ...row, minHeight: 150 }}>
        {w ? (
          <FakeWindow title="Ticket Counter" width={280} height={110} style={{ textAlign: "center", paddingTop: 18, fontSize: 14 }}>
            Tickets left: 5<div style={{ marginTop: 12 }}><FakeButton style={{ display: "inline-block" }}>Book</FakeButton></div>
          </FakeWindow>
        ) : <pre style={{ ...pre, background: T.termBg, color: T.termText, minWidth: 260 }}>{"Tickets left: 5\nBook? (y/n): y\nTickets left: 4"}</pre>}
        <div style={{ ...say, flex: "1 1 220px" }}>{w ? "The window waits. The user looks at all of it and clicks what they like, when they like." : "The program asks, the user answers, one line after another. The program decides the order."}</div>
      </div>
    </div>
  );
}

// ── Build a frame line by line ──
const LINES = [
  ['JFrame frame = new JFrame("My First Window");', "A window object is made, with its title. Nothing is on the screen yet, and its size is 0 x 0."],
  ['frame.add(new JLabel("Hello, window!"));', "A JLabel shows a piece of text. add puts it inside the frame."],
  ["frame.setSize(300, 200);", "300 pixels wide, 200 high. The title bar is part of that."],
  ["frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);", "Now the X button ends the program. Without this line the X only hides the window, and the program goes on running."],
  ["frame.setVisible(true);", "Only now does the window appear. Until this line, it was built in the dark."],
];
function FrameBuilder() {
  const [k, setK] = useState(0);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={pre}>{LINES.map(([l], i) => <div key={l} style={i === k ? hot : { opacity: i < k ? 1 : 0.4 }}>{l}</div>)}</div>
      <div style={{ display: "flex", gap: 6 }}>
        <button onClick={() => setK(Math.max(0, k - 1))} style={pill(false)}>◀ Back</button>
        <button onClick={() => setK(Math.min(4, k + 1))} style={pill(true)}>Next line ▶</button>
      </div>
      <div style={row}>
        <div style={{ opacity: k === 4 ? 1 : 0.35, border: k === 4 ? "none" : `2px dashed ${T.borderStrong}` }}>
          <FakeWindow title="My First Window" width={k >= 2 ? 270 : 150} height={k >= 2 ? 120 : 24}><div style={{ position: "absolute", left: 4, top: "42%", fontSize: 13, fontWeight: 700 }}>{k >= 1 ? "Hello, window!" : ""}</div></FakeWindow>
        </div>
        <div style={{ ...say, flex: "1 1 220px" }}><strong>{k === 4 ? "On the screen." : "In memory only (not visible)."}</strong> {LINES[k][1]}</div>
      </div>
    </div>
  );
}

// ── One place in the middle: frame.add twice, or a panel ──
function PanelDemo() {
  const [p, setP] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setP(false)} style={pill(!p, T.red)}>Two parts straight on the frame</button>
        <button onClick={() => setP(true)} style={pill(p, T.green)}>Two parts on a JPanel</button>
      </div>
      <div style={row}>
        <div style={{ ...pre, flex: "1 1 280px" }}>{p ? 'JPanel panel = new JPanel();\npanel.add(new JLabel("Tickets left: 5"));\npanel.add(new JButton("Book"));\nframe.add(panel);' : 'frame.add(new JLabel("Tickets left: 5"));\nframe.add(new JButton("Book"));'}</div>
        <FakeWindow title="Ticket Counter" width={250} height={90}>
          {p ? <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, paddingTop: 6, fontSize: 13, fontWeight: 700 }}>Tickets left: 5 <FakeButton>Book</FakeButton></div>
            : <FakeButton style={{ height: "100%", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>Book</FakeButton>}
        </FakeWindow>
      </div>
      <div style={say}>{p ? "The panel is a tray. It holds many parts side by side; the frame holds the one tray." : "The frame has one place in the middle. The button took it, and the label is nowhere to be seen. (Lesson 13.5 shows the other places.)"}</div>
    </div>
  );
}

// ── Exercises ──
const HELLO = `import javax.swing.JFrame;
import javax.swing.JLabel;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("My First Window");
        frame.add(new JLabel("Hello, window!"));
        frame.setSize(300, 200);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const LOST = `import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Library");
        frame.add(new JLabel("Return your books by Friday"));
        frame.setSize(320, 140);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        System.out.println("The window is ready");
    }
}`;
const TRACE = `import javax.swing.JFrame;

public class Main {
    public static void main(String[] args) {
        JFrame a = new JFrame("Marks");
        JFrame b = a;
        b.setTitle("Fees");
        a.setSize(300, 200);
        b.setSize(400, 250);
        System.out.println(a.getTitle());
        System.out.println(a.getWidth());
        System.out.println(a.isVisible());
    }
}`;
const TICKET = `import javax.swing.*;

class CounterWindow extends JFrame {
    CounterWindow() {
        setTitle("Ticket Counter");
        JPanel panel = new JPanel();
        panel.add(new JLabel("Tickets left: 5"));
        panel.add(new JButton("Book"));
        add(panel);
        setSize(350, 120);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
    }
}

public class Main {
    public static void main(String[] args) {
        CounterWindow w = new CounterWindow();
        w.setVisible(true);
    }
}`;
const TICKET_START = `import javax.swing.*;

class CounterWindow extends JFrame {
    CounterWindow() {
        // 1. set the title: Ticket Counter
        // 2. make a JPanel; add the label "Tickets left: 5", then the button "Book"
        // 3. add the panel to this window
        // 4. set the size to 350 x 120, and EXIT_ON_CLOSE

    }
}

public class Main {
    public static void main(String[] args) {
        // 5. make a CounterWindow and show it

    }
}`;
const LOOK = `System.out.println("Title: " + f.getTitle());
System.out.println("Size: " + f.getWidth() + " x " + f.getHeight());
System.out.println("Label: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());`;

export const EXERCISES = {
  hello: {
    id: "hello", kind: "type", gui: true, title: "Your first window",
    task: <><strong>The question:</strong> can your program open a window of its own? Make one with the title <code>My First Window</code>, 300 pixels wide and 200 high, that says <code>Hello, window!</code></>,
    show: HELLO, typeLines: [4, 6, 7, 8, 10], solution: HELLO,
    picture: <FakeWindow title="My First Window" width={240} height={110}><div style={{ position: "absolute", left: 2, top: "42%", fontSize: 12, fontWeight: 700 }}>Hello, window!</div></FakeWindow>,
    tests: [{ label: "Your window", look: LOOK, expect: "Title: My First Window\nSize: 300 x 200\nLabel: Hello, window!" }],
    hints: ["Line 4 is the class line: public class Main {", "JFrame frame = new JFrame(\"My First Window\");  then  frame.add(new JLabel(\"Hello, window!\"));", "frame.setSize(300, 200);  and the last one:  frame.setVisible(true);"],
  },
  fixHidden: {
    id: "fixHidden", kind: "fix", gui: true, title: "Bug: where is the window?",
    task: <><strong>The question:</strong> the program says "The window is ready", and there is no error. But no window comes up. Which line was forgotten?</>,
    starter: LOST, solution: LOST.replace("        System.out", "        frame.setVisible(true);\n        System.out"),
    tests: [{ label: "Your window", look: LOOK, expect: "The window is ready\nTitle: Library\nSize: 320 x 140\nLabel: Return your books by Friday" }],
    hints: ["A JFrame is made hidden, so that you can put it together first.", "Add frame.setVisible(true); after the other settings."],
  },
  traceTwo: {
    id: "traceTwo", kind: "predict", gui: true, title: "Predict: one window or two?",
    task: <><strong>The question:</strong> a frame is an object like any other, and <code>a</code> and <code>b</code> are references. What do the three lines print?</>,
    code: TRACE, solution: "Fees\n400\nfalse",
    hints: ["JFrame b = a; makes a second name, not a second window.", "Nobody called setVisible(true)."],
  },
  ticket: {
    id: "ticket", kind: "make", gui: true, title: "A window class of your own",
    task: <><strong>The question:</strong> what would the window of a ticket counter look like as a class? <code>CounterWindow</code> <strong>is a</strong> <code>JFrame</code>, so its constructor sets itself up: a panel with the label <code>Tickets left: 5</code> and the button <code>Book</code>. (The button does nothing yet.)</>,
    starter: TICKET_START, solution: TICKET,
    picture: <FakeWindow title="Ticket Counter" width={270} height={62}><div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 8, paddingTop: 5, fontSize: 12.5, fontWeight: 700 }}>Tickets left: 5 <FakeButton>Book</FakeButton></div></FakeWindow>,
    tests: [{ label: "Your window", look: `${LOOK}
System.out.println("Button: " + FhT.find(f, javax.swing.JButton.class, 1).getText());
System.out.println("On a panel: " + (FhT.count(f.getContentPane(), javax.swing.JPanel.class) == 1));`, expect: "Title: Ticket Counter\nSize: 350 x 120\nLabel: Tickets left: 5\nButton: Book\nOn a panel: true" }],
    requires: [{ re: /class\s+CounterWindow\s+extends\s+JFrame/, msg: "Keep the class line: class CounterWindow extends JFrame." }],
    hints: ["Inside the constructor you are the window: setTitle(\"Ticket Counter\"); needs no frame. in front.", "JPanel panel = new JPanel();  panel.add(new JLabel(\"Tickets left: 5\"));  panel.add(new JButton(\"Book\"));  add(panel);", "In main: CounterWindow w = new CounterWindow();  w.setVisible(true);"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Why Windows", kicker: "FROM ASKING TO WAITING", title: "Nobody books a film ticket in a console",
    blocks: [
      <P>Every program so far talked through lines of text. The apps on your phone don't. They show everything at once and wait for you. Same ticket counter, two faces:</P>,
      <TwoFaces />,
      <P>A program with windows, buttons and pictures has a <strong>GUI</strong>: a graphical user interface. Java gives you two packages for it.</P>,
      <Table head={["Package", "What it is", "Names"]} rows={[
        ["java.awt", "AWT, the first one (1996). It borrows its buttons from Windows, Mac or Linux, so a program looks different on each.", "Frame, Button, Label"],
        ["javax.swing", "Swing, built on top of AWT. Java draws every button itself, so it looks the same everywhere.", "JFrame, JButton, JLabel"],
      ]} />,
      <KeyIdea>We use Swing: look for the <strong>J</strong> in front. Fonts, colours, layouts and events still come from <code>java.awt</code>, so most programs import both.</KeyIdea>,
    ],
  },
  {
    label: "The Frame", kicker: "FIVE LINES, ONE WINDOW", title: "JFrame: build it in the dark, then switch on the light",
    blocks: [
      <P>A window is an object of the class <code>JFrame</code>. Step through the five lines and watch when it really appears:</P>,
      <FrameBuilder />,
      <Note color={T.orange} icon="🧮">Sizes are in <strong>pixels</strong>, the tiny dots of the screen. Instead of guessing a size you can write <code>frame.pack();</code>. Then the frame shrinks to fit what is inside it.</Note>,
      <KeyIdea>Make the frame, add the parts, set size and close operation, and <code>setVisible(true)</code> last.</KeyIdea>,
    ],
  },
  {
    label: "Parts & Panels", kicker: "WHAT GOES INSIDE", title: "Components, and a tray to carry them",
    blocks: [
      <P>The things inside a window are called <strong>components</strong>. A <strong>container</strong> is a component that holds others. These are the ones you will use most:</P>,
      <Table head={["Component", "What the user sees", "Example"]} rows={[
        ["JLabel", "Text to read", 'new JLabel("Name:")'], ["JButton", "Something to click", 'new JButton("Save")'],
        ["JTextField", "A box to type in", "new JTextField(10)"], ["JCheckBox", "A tick, on or off", 'new JCheckBox("Bold")'],
        ["JComboBox", "A list to choose from", "new JComboBox<>(names)"], ["JPanel", "Nothing: it is a container, a tray for the others", "new JPanel()"],
      ]} />,
      <P>Try to put two parts straight on the frame:</P>,
      <PanelDemo />,
      <KeyIdea>Parts go on a panel, the panel goes on the frame. The frame is a container, the panel is a container, and a panel can even hold other panels.</KeyIdea>,
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Open your own windows",
    blocks: [
      <P>Press <strong>▶ Run</strong> and your window opens in the box under the output. It's a real Java window: drag it by its title bar, close it with the X. The first one takes a few seconds to come up.</P>,
      E.hello, E.fixHidden, E.traceTwo, E.ticket,
      <div style={{ marginTop: 18, padding: "12px 16px", borderRadius: 10, background: tint(T.blue, "0C"), border: `1px solid ${tint(T.blue, "44")}`, fontSize: 14.5, color: T.slate, lineHeight: 1.65, maxWidth: "90ch" }}>💻 The same programs run in Eclipse or with <code>javac</code> and <code>java</code> on your own computer. There the window opens on your desktop, in the style of Java.</div>,
      <KeyIdea>Next: that small grey text deserves better. Fonts.</KeyIdea>,
    ],
  },
];

const quiz = [
  { q: "You made a JFrame, added a label and set its size. Nothing appears on the screen. Why?", options: ["The label is empty", "setVisible(true) was never called", "JFrame needs a JPanel first", "The size is in centimetres"], answer: 1, explain: "A frame is made hidden. setVisible(true) shows it." },
  { q: "What does setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE) do?", options: ["Closes the window at once", "Hides the X button", "Ends the program when the user clicks the X", "Asks the user to confirm"], answer: 2, explain: "Without it, the X only hides the window and the program goes on running." },
  { q: "Which statement about Swing is right?", options: ["It replaces the JVM", "It works only on Windows", "Its class names start with S", "It is built on top of AWT and draws its own components"], answer: 3, explain: "Swing lives in javax.swing, builds on java.awt, and its names start with J." },
  { q: "Which of these is a container?", options: ["JPanel", "JLabel", "Font", "String"], answer: 0, explain: "A JPanel holds other components. So does a JFrame." },
];

export default function Unit13_1(props) {
  return (
    <LessonShell {...props} unitId="Unit13_1" crumb="MODULE 13 › LESSON 13.1" title="A Window of Your Own: Frames"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 13.2 — Dress the Words: Fonts", text: "Serif or SansSerif, bold or italic, 12 or 48: one object holds all three choices." }} />
  );
}
