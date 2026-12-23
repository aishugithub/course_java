import { useRef, useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { FakeWindow } from "../kit/WindowBox.jsx";
import { pill, pre, say, row, Table } from "../kit/lessonBits.jsx";
import { T, CODE_FONT, tint } from "../kit/theme.js";

// ── A pad that shows which listener methods are called ──
function MousePad() {
  const [log, setLog] = useState([]);
  const down = useRef(null);
  const put = (m, e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.round((e.clientX - r.left) * 300 / r.width), y = Math.round((e.clientY - r.top) * 130 / r.height);
    setLog((l) => [...l, m === "mouseEntered(e)" || m === "mouseExited(e)" ? m : `${m}   x = ${x}, y = ${y}`].slice(-7));
    return `${x},${y}`;
  };
  return (
    <div style={row}>
      <div style={{ width: 300, maxWidth: "100%" }}>
        <div role="img" aria-label="Pad: move the mouse in, click, move out" onPointerEnter={(e) => put("mouseEntered(e)", e)} onPointerLeave={(e) => put("mouseExited(e)", e)}
          onPointerDown={(e) => { down.current = put("mousePressed(e)", e); }} onPointerUp={(e) => { const at = put("mouseReleased(e)", e); if (at === down.current) put("mouseClicked(e)", e); }}
          style={{ height: 130, background: "#eee", border: `1.5px solid ${T.borderStrong}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: T.slate, fontSize: 14, userSelect: "none", cursor: "crosshair" }}>Come in, click, drag, go out</div>
      </div>
      <div style={{ ...pre, margin: 0, flex: "1 1 260px", minHeight: 150 }}>{log.length ? log.join("\n") : "(Java calls nothing yet)"}</div>
    </div>
  );
}

// ── repaint: the value changed, the picture did not ──
function Repaint() {
  const [x, setX] = useState(40);
  const [shown, setShown] = useState(40);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={row}>
        <FakeWindow title="Box" width={260} height={70}><div style={{ position: "absolute", left: shown, top: 18, width: 34, height: 34, background: "#1565C0" }} /></FakeWindow>
        <div style={{ ...pre, margin: 0 }}>{`x in memory:      ${x}\nx on the screen:  ${shown}`}</div>
      </div>
      <div style={{ display: "flex", gap: 6 }}>
        <button onClick={() => setX(x >= 200 ? 0 : x + 40)} style={pill(false)}>x = x + 40;</button>
        <button onClick={() => setShown(x)} style={pill(true, T.green)}>repaint();</button>
      </div>
      <div style={say}>{x !== shown ? "The number changed, but nobody told Swing. The screen still shows the old picture." : "Memory and picture agree."}</div>
    </div>
  );
}

// ── Interface or adapter ──
function Adapter() {
  const [a, setA] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        <button onClick={() => setA(false)} style={pill(!a, T.orange)}>implements MouseListener</button>
        <button onClick={() => setA(true)} style={pill(a, T.green)}>extends MouseAdapter</button>
      </div>
      <div style={pre}>{a ? `class Pen extends MouseAdapter {
    public void mousePressed(MouseEvent e) {
        // the one you want
    }
}` : `class Pen implements MouseListener {
    public void mousePressed(MouseEvent e) {
        // the one you want
    }
    public void mouseReleased(MouseEvent e) { }
    public void mouseClicked(MouseEvent e) { }
    public void mouseEntered(MouseEvent e) { }
    public void mouseExited(MouseEvent e) { }
}`}</div>
      <div style={say}>{a ? "An adapter is a class that already has all the methods, empty. You override only what you need. The price: a class can extend only one class, so a JPanel can't be a MouseAdapter as well. Use a separate class or an anonymous one." : "An interface is a promise, and MouseListener promises five methods. All five must be there, even the empty ones."}</div>
    </div>
  );
}

const DOT = `import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel {
    int x = -100;
    int y = -100;

    class Pen extends MouseAdapter {
        public void mousePressed(MouseEvent e) {
            x = e.getX();
            y = e.getY();
            System.out.println("Dot at " + x + ", " + y);
            repaint();
        }
    }

    public Main() {
        addMouseListener(new Pen());
    }

    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.RED);
        g.fillOval(x - 10, y - 10, 20, 20);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Click anywhere");
        frame.add(new Main());
        frame.setSize(320, 220);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const LAMP = `import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel {
    boolean on = false;

    public Main() {
        addMouseListener(new MouseAdapter() {
            public void mousePressed(MouseEvent e) {
                on = !on;
            }
        });
    }

    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(on ? Color.YELLOW : Color.GRAY);
        g.fillOval(80, 20, 100, 100);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Lamp");
        frame.add(new Main());
        frame.setSize(280, 190);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const TRACE = `import java.awt.event.KeyEvent;

public class Main {
    static int x = 100;
    static int y = 100;

    static void move(int key) {
        switch (key) {
            case KeyEvent.VK_LEFT:  x -= 20; break;
            case KeyEvent.VK_RIGHT: x += 20; break;
            case KeyEvent.VK_UP:    y -= 20; break;
            case KeyEvent.VK_DOWN:  y += 20; break;
        }
        System.out.println(x + ", " + y);
    }

    public static void main(String[] args) {
        move(KeyEvent.VK_RIGHT);
        move(KeyEvent.VK_UP);
        move(KeyEvent.VK_A);
        move(KeyEvent.VK_DOWN);
    }
}`;
const MOVE = `import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel {
    int x = 100;
    int y = 60;

    class Arrows extends KeyAdapter {
        public void keyPressed(KeyEvent e) {
            switch (e.getKeyCode()) {
                case KeyEvent.VK_LEFT:  x -= 20; break;
                case KeyEvent.VK_RIGHT: x += 20; break;
                case KeyEvent.VK_UP:    y -= 20; break;
                case KeyEvent.VK_DOWN:  y += 20; break;
            }
            repaint();
        }
    }

    public Main() {
        setFocusable(true);
        addKeyListener(new Arrows());
    }

    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.BLUE);
        g.fillRect(x, y, 30, 30);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Arrow keys");
        frame.add(new Main());
        frame.setSize(320, 220);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const MOVE_START = MOVE.replace(/            switch \(e[\s\S]*?            repaint\(\);\n/, `            // e.getKeyCode() is one of KeyEvent.VK_LEFT, VK_RIGHT, VK_UP, VK_DOWN
            // move x or y by 20, then ask for a new picture

`).replace("        setFocusable(true);\n        addKeyListener(new Arrows());\n", "        // this panel may have the keyboard: setFocusable(true)\n        // sign up a new Arrows() with addKeyListener\n\n");
const p1 = `javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);`;

export const EXERCISES = {
  dot: {
    id: "dot", kind: "type", gui: true, title: "A dot where you click",
    task: <><strong>The question:</strong> how does a drawing program know where to paint? Press the mouse anywhere in the window: a red dot appears there, and the place is printed.</>,
    show: DOT, typeLines: [9, 10, 11, 13, 14, 19], solution: DOT,
    picture: <FakeWindow title="Click anywhere" width={250} height={100}><div style={{ position: "absolute", left: 150, top: 40, width: 18, height: 18, borderRadius: 9, background: "#f00" }} /></FakeWindow>,
    tests: [{ label: "The checker clicks at two places", look: `${p1}
FhT.click(p, 120, 60);
System.out.println("Colour at (120, 60): " + FhT.pixel(p, 120, 60));
FhT.click(p, 40, 100);
System.out.println("Colour at (40, 100): " + FhT.pixel(p, 40, 100));`, expect: "Dot at 120, 60\nColour at (120, 60): red\nDot at 40, 100\nColour at (40, 100): red" }],
    requires: [{ re: /\brepaint\s*\(\s*\)/, msg: "Call repaint() after x and y have changed, or the user sees nothing new." }],
    hints: ["class Pen extends MouseAdapter {   and   public void mousePressed(MouseEvent e) {", "x = e.getX();   The println line is: System.out.println(\"Dot at \" + x + \", \" + y);", "repaint();   and in the constructor:   addMouseListener(new Pen());"],
  },
  fixLamp: {
    id: "fixLamp", kind: "fix", gui: true, title: "Bug: the lamp stays dark",
    task: <><strong>The question:</strong> each click should switch the lamp on or off. The variable <code>on</code> really changes, but the lamp stays grey. Who has to be told?</>,
    starter: LAMP, solution: LAMP.replace("                on = !on;\n", "                on = !on;\n                repaint();\n"),
    tests: [{ label: "The checker clicks the lamp", look: `${p1}
FhT.click(p, 130, 70);
System.out.println("After one click: " + FhT.pixel(p, 130, 70));
FhT.click(p, 130, 70);
System.out.println("After two clicks: " + FhT.pixel(p, 130, 70));`, expect: "After one click: yellow\nAfter two clicks: gray" }],
    requires: [{ re: /mousePressed[\s\S]*?on\s*=\s*!\s*on\s*;[\s\S]*?\brepaint\s*\(\s*\)|mousePressed[^}]*\brepaint\s*\(\s*\)/, msg: "The value changes, but the screen keeps the old picture. In mousePressed, ask Swing for a new one." }],
    hints: ["Swing calls paintComponent when it sees a reason to. A changed variable is not one it can see.", "Add repaint(); after on = !on;"],
  },
  traceKeys: {
    id: "traceKeys", kind: "predict", gui: true, title: "Predict: four keys",
    task: <><strong>The question:</strong> <code>KeyEvent.VK_UP</code> is the number of the up-arrow key. The box starts at 100, 100. Where is it after each key? (Which way does y grow?)</>,
    code: TRACE, solution: "120, 100\n120, 80\n120, 80\n120, 100",
    hints: ["Up means a smaller y.", "The key A has no case, so nothing moves. The line is still printed."],
  },
  arrows: {
    id: "arrows", kind: "complete", gui: true, title: "Move the box with the arrow keys",
    task: <><strong>The question:</strong> how does a game move its player? Finish <code>keyPressed</code> so that each arrow key moves the blue box by 20 pixels, and sign the listener up. (Click in the window once, so that it gets the keyboard.)</>,
    starter: MOVE_START, solution: MOVE,
    picture: <FakeWindow title="Arrow keys" width={250} height={100}><div style={{ position: "absolute", left: 90, top: 40, width: 28, height: 28, background: "#00f" }} /></FakeWindow>,
    tests: [{ label: "The checker presses Right, Right, Down, Left, Up, Up", look: `${p1}
System.out.println("May have the keyboard: " + p.isFocusable());
System.out.println("Listeners: " + p.getKeyListeners().length);
int[] keys = {39, 39, 40, 37, 38, 38};
String[] names = {"Right", "Right", "Down", "Left", "Up", "Up"};
int[][] at = {{120, 60}, {140, 60}, {140, 80}, {120, 80}, {120, 60}, {120, 40}};
for (int i = 0; i < keys.length; i++) {
FhT.key(p, keys[i]);
boolean ok = FhT.pixel(p, at[i][0] + 1, at[i][1] + 1).equals("blue") && !FhT.pixel(p, at[i][0] - 1, at[i][1] + 1).equals("blue") && !FhT.pixel(p, at[i][0] + 1, at[i][1] - 1).equals("blue");
System.out.println(names[i] + ": box at " + at[i][0] + ", " + at[i][1] + (ok ? "" : "? It is not there"));
}`, expect: "May have the keyboard: true\nListeners: 1\nRight: box at 120, 60\nRight: box at 140, 60\nDown: box at 140, 80\nLeft: box at 120, 80\nUp: box at 120, 60\nUp: box at 120, 40" }],
    requires: [{ re: /\brepaint\s*\(\s*\)/, msg: "Call repaint() after the box has moved." }],
    hints: ["switch (e.getKeyCode()) { case KeyEvent.VK_LEFT: x -= 20; break;  and three more", "Up makes y smaller: y -= 20;  Then repaint();", "setFocusable(true);  addKeyListener(new Arrows());"],
  },
};
const E = EXERCISES;

// ── A small box game drawn in the page: which key did what ──
function KeyBox() {
  const [p, setP] = useState([100, 40]);
  const [msg, setMsg] = useState("Use the buttons as if they were the arrow keys.");
  const go = (dx, dy, name) => { const n = [Math.max(0, Math.min(230, p[0] + dx)), Math.max(0, Math.min(70, p[1] + dy))]; setP(n); setMsg(`keyPressed: e.getKeyCode() == KeyEvent.${name}, so ${dx ? "x" : "y"} ${dx + dy > 0 ? "+=" : "-="} 20; repaint();`); };
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <FakeWindow title="Arrow keys" width={260} height={100}><div style={{ position: "absolute", left: p[0], top: p[1], width: 30, height: 30, background: "#00f" }} /></FakeWindow>
      <div style={{ display: "flex", gap: 6, marginTop: 8 }}>{[["◀", -20, 0, "VK_LEFT"], ["▲", 0, -20, "VK_UP"], ["▼", 0, 20, "VK_DOWN"], ["▶", 20, 0, "VK_RIGHT"]].map(([t, dx, dy, n]) => <button key={n} aria-label={n} onClick={() => go(dx, dy, n)} style={pill(false)}>{t}</button>)}</div>
      <div style={{ ...say, fontFamily: CODE_FONT, fontSize: 13 }}>{msg}</div>
    </div>
  );
}

const sections = [
  {
    label: "The Mouse", kicker: "FIVE METHODS", title: "Every move of the mouse calls a method",
    blocks: [
      <P>A button only says "I was clicked". A drawing needs more: where was the mouse, and was it pressed or let go? For that there is <code>MouseListener</code>, with five methods. Use this pad and watch which ones Java would call:</P>,
      <MousePad />,
      <P>The event object knows the place: <code>e.getX()</code> and <code>e.getY()</code>, measured from the top left corner of the component. For drags and moves there is a second listener, <code>MouseMotionListener</code>, with <code>mouseDragged</code> and <code>mouseMoved</code>.</P>,
      <KeyIdea>One click calls three methods: pressed, released, clicked. Use mousePressed for drawing: it reacts at once, even if the hand slips.</KeyIdea>,
    ],
  },
  {
    label: "repaint()", kicker: "CHANGE, THEN ASK", title: "A new value is not yet a new picture",
    blocks: [
      <P>The listener changes a field; <code>paintComponent</code> reads the field and draws. Between the two stands one short line. Try leaving it out:</P>,
      <Repaint />,
      <KeyIdea>Listener: change the fields, then repaint(). paintComponent: draw what the fields say. Never draw inside the listener.</KeyIdea>,
    ],
  },
  {
    label: "Adapters", kicker: "FIVE METHODS, ONE NEEDED", title: "Skip the empty ones with an adapter class",
    blocks: [
      <Adapter />,
      <Table head={["Listener", "Adapter", "Its methods"]} rows={[
        ["ActionListener", "(none: it has only one method)", "actionPerformed"],
        ["MouseListener", "MouseAdapter", "mousePressed, mouseReleased, mouseClicked, mouseEntered, mouseExited"],
        ["MouseMotionListener", "MouseAdapter too", "mouseDragged, mouseMoved"],
        ["KeyListener", "KeyAdapter", "keyPressed, keyReleased, keyTyped"],
        ["WindowListener", "WindowAdapter", "windowClosing, windowOpened and five more"],
      ]} />,
      <KeyIdea>An adapter class implements a listener interface with empty methods, so that you override only the ones you want.</KeyIdea>,
    ],
  },
  {
    label: "The Keys", kicker: "WHICH KEY?", title: "KeyListener and the VK numbers",
    blocks: [
      <P>Every key has a number, and <code>KeyEvent</code> has a name for each: <code>VK_LEFT</code>, <code>VK_ENTER</code>, <code>VK_A</code>. In <code>keyPressed</code>, <code>e.getKeyCode()</code> tells you which one went down:</P>,
      <KeyBox />,
      <Note color={T.red} icon="⚠️">Only the component that has the <strong>focus</strong> hears the keyboard, and a JPanel normally doesn't get it. So write <code>setFocusable(true);</code> in its constructor. If keys do nothing, look for that line first.</Note>,
      <KeyIdea>setFocusable(true), addKeyListener, and a switch on e.getKeyCode().</KeyIdea>,
    ],
  },
  { label: "Code It", kicker: "HANDS ON", title: "Draw with the mouse, steer with the keys", blocks: [E.dot, E.fixLamp, E.traceKeys, E.arrows, <div style={{ ...say, background: tint(T.teal, "10"), padding: "10px 14px", borderRadius: 10 }}>You now have every piece: a frame, fonts, colours, shapes, layouts, events. The capstone puts all six into one program.</div>] },
];

const quiz = [
  { q: "A listener changes x, but the drawing stays the same. What is missing?", options: ["repaint()", "pack()", "super.paintComponent(g)", "A second listener"], answer: 0, explain: "repaint() asks Swing to call paintComponent again, which then uses the new x." },
  { q: "Why use MouseAdapter and not MouseListener?", options: ["It is faster", "It works without addMouseListener", "It needs only the methods you want", "It also listens to keys"], answer: 2, explain: "The interface has five methods, and all must be written. The adapter has them already, empty." },
  { q: "Your KeyListener on a JPanel hears nothing. What do you check first?", options: ["The keyboard", "setFocusable(true)", "The size of the frame", "The colour of the panel"], answer: 1, explain: "Only the component with the focus gets key events, and a panel must be allowed to have it." },
  { q: "In which order are the methods called for one click?", options: ["clicked, pressed, released", "released, pressed, clicked", "pressed, clicked, released", "pressed, released, clicked"], answer: 3, explain: "The button goes down, comes up, and only then it counts as a click." },
];

export default function Unit13_7(props) {
  return (
    <LessonShell {...props} unitId="Unit13_7" crumb="MODULE 13 › LESSON 13.7" title="Mouse and Keys"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 13.8 — Capstone: The Canteen Poll", text: "Tea, coffee or juice? Three buttons, three growing bars, and a winner." }} />
  );
}
