import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { FakeWindow } from "../kit/WindowBox.jsx";
import { pill, pre, say, row, Slider, Table } from "../kit/lessonBits.jsx";
import { T } from "../kit/theme.js";

// ── The drawing pad: a call and what it draws ──
const SHAPES = {
  drawRect: { args: (x, y, w, h) => `${x}, ${y}, ${w}, ${h}`, el: (x, y, w, h) => <rect x={x} y={y} width={w} height={h} fill="none" stroke="#1565C0" strokeWidth="2" /> },
  fillRect: { args: (x, y, w, h) => `${x}, ${y}, ${w}, ${h}`, el: (x, y, w, h) => <rect x={x} y={y} width={w} height={h} fill="#1565C0" /> },
  fillOval: { args: (x, y, w, h) => `${x}, ${y}, ${w}, ${h}`, el: (x, y, w, h) => <ellipse cx={x + w / 2} cy={y + h / 2} rx={w / 2} ry={h / 2} fill="#1565C0" /> },
  drawLine: { args: (x, y, w, h) => `${x}, ${y}, ${x + w}, ${y + h}`, el: (x, y, w, h) => <line x1={x} y1={y} x2={x + w} y2={y + h} stroke="#1565C0" strokeWidth="2" /> },
};
function Pad() {
  const [k, setK] = useState("fillRect");
  const [v, setV] = useState([60, 40, 120, 70]);
  const set = (i) => (n) => setV(v.map((o, j) => (i === j ? n : o)));
  const [x, y, w, h] = v;
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{Object.keys(SHAPES).map((s) => <button key={s} onClick={() => setK(s)} style={pill(s === k, T.blue)}>{s}</button>)}</div>
      <div style={row}>
        <svg viewBox="-26 -18 346 226" width="360" style={{ maxWidth: "100%", background: "#fff", border: `1px solid ${T.borderStrong}`, borderRadius: 8 }}>
          <rect x="0" y="0" width="320" height="208" fill="#eee" />
          {[0, 50, 100, 150, 200, 250, 300].map((n) => <g key={n}><line x1={n} y1="0" x2={n} y2="208" stroke="#d5d5d5" /><text x={n} y="-5" fontSize="10" textAnchor="middle" fill="#666">{n}</text>{n <= 200 && <><line x1="0" y1={n} x2="320" y2={n} stroke="#d5d5d5" /><text x="-4" y={n + 4} fontSize="10" textAnchor="end" fill="#666">{n}</text></>}</g>)}
          {k !== "drawLine" && k !== "drawRect" && k !== "fillRect" && <rect x={x} y={y} width={w} height={h} fill="none" stroke="#c62828" strokeDasharray="4 3" />}
          {SHAPES[k].el(x, y, w, h)}
          <circle cx={x} cy={y} r="4" fill="#c62828" />
        </svg>
        <div style={{ display: "grid", gap: 4 }}>
          <Slider label="x" value={x} min={0} max={200} step={10} onChange={set(0)} />
          <Slider label="y" value={y} min={0} max={140} step={10} onChange={set(1)} />
          <Slider label={k === "drawLine" ? "across" : "width"} value={w} min={10} max={120} step={10} onChange={set(2)} />
          <Slider label={k === "drawLine" ? "down" : "height"} value={h} min={10} max={100} step={10} onChange={set(3)} />
        </div>
      </div>
      <div style={pre}>{`g.${k}(${SHAPES[k].args(x, y, w, h)});`}</div>
      <div style={say}>{k === "drawLine" ? "A line has a start (the red dot) and an end: x1, y1, x2, y2." : k === "fillOval" ? "An oval is described by the box round it (dashed). The red dot is the corner of that box, not the centre. Equal width and height give a circle." : "x, y is the top left corner (the red dot); then the width and the height."}</div>
    </div>
  );
}

// ── Later paint covers earlier paint ──
const STEPS = [["g.setColor(Color.CYAN);\ng.fillRect(0, 0, 300, 130);", <rect key="a" width="300" height="130" fill="#0ff" />], ["g.setColor(Color.YELLOW);\ng.fillOval(200, 20, 60, 60);", <circle key="b" cx="230" cy="50" r="30" fill="#ff0" />], ["g.setColor(Color.GREEN);\ng.fillRect(0, 100, 300, 60);", <rect key="c" y="100" width="300" height="60" fill="#0f0" />]];
function Order() {
  const [n, setN] = useState(1);
  return (
    <div style={row}>
      <div style={{ flex: "1 1 280px" }}>
        <div style={pre}>{STEPS.map(([c], i) => <div key={c} style={{ opacity: i < n ? 1 : 0.35, marginBottom: 4 }}>{c}</div>)}</div>
        <button onClick={() => setN(n === 3 ? 1 : n + 1)} style={pill(true)}>{n === 3 ? "Start again" : "Next lines ▶"}</button>
      </div>
      <FakeWindow title="Morning" width={300} height={160}><svg width="300" height="160">{STEPS.slice(0, n).map((s) => s[1])}</svg></FakeWindow>
    </div>
  );
}

const Flag = ({ s = 1 }) => (
  <svg width={300 * s} height={200 * s} viewBox="0 0 300 200"><rect width="300" height="200" fill="#eee" /><rect x="50" y="30" width="180" height="40" fill="rgb(255,153,51)" /><rect x="50" y="70" width="180" height="40" fill="#fff" /><rect x="50" y="110" width="180" height="40" fill="rgb(19,136,8)" /><circle cx="140" cy="90" r="17" fill="none" stroke="rgb(0,0,128)" /></svg>
);
const House = () => (
  <svg width="270" height="185" viewBox="0 0 360 246"><rect x="100" y="100" width="160" height="100" fill="rgb(255,200,0)" /><polygon points="90,100 180,40 270,100" fill="#f00" /><rect x="165" y="150" width="30" height="50" fill="#00f" /><text x="150" y="225" fontSize="13" fontWeight="700">My house</text></svg>
);

const HOUSE = `import java.awt.*;
import javax.swing.*;

public class Main extends JPanel {
    @Override
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.ORANGE);
        g.fillRect(100, 100, 160, 100);
        g.setColor(Color.RED);
        int[] x = {90, 180, 270};
        int[] y = {100, 40, 100};
        g.fillPolygon(x, y, 3);
        g.setColor(Color.BLUE);
        g.fillRect(165, 150, 30, 50);
        g.setColor(Color.BLACK);
        g.drawString("My house", 150, 225);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("House");
        frame.add(new Main());
        frame.setSize(380, 300);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const NOSUN = `import java.awt.*;
import javax.swing.*;

public class Main extends JPanel {
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.YELLOW);
        g.fillOval(200, 20, 60, 60);
        g.setColor(Color.CYAN);
        g.fillRect(0, 0, 300, 130);
        g.setColor(Color.GREEN);
        g.fillRect(0, 130, 300, 70);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Morning");
        frame.add(new Main());
        frame.setSize(300, 230);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const SUN_FIX = NOSUN.replace(`        g.setColor(Color.YELLOW);
        g.fillOval(200, 20, 60, 60);
`, "").replace(`        g.fillRect(0, 0, 300, 130);
`, `        g.fillRect(0, 0, 300, 130);
        g.setColor(Color.YELLOW);
        g.fillOval(200, 20, 60, 60);
`);
const TRACE = `import java.awt.Rectangle;

public class Main {
    public static void main(String[] args) {
        Rectangle door = new Rectangle(20, 30, 100, 50);
        System.out.println("Right edge: " + (door.x + door.width));
        System.out.println("Bottom edge: " + (door.y + door.height));
        System.out.println(door.contains(60, 40));
        System.out.println(door.contains(60, 100));
        door.y = door.y + 70;
        System.out.println(door.contains(60, 100));
    }
}`;
const FLAG = `import java.awt.*;
import javax.swing.*;

public class Main extends JPanel {
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(new Color(255, 153, 51));
        g.fillRect(50, 30, 180, 40);
        g.setColor(Color.WHITE);
        g.fillRect(50, 70, 180, 40);
        g.setColor(new Color(19, 136, 8));
        g.fillRect(50, 110, 180, 40);
        g.setColor(new Color(0, 0, 128));
        g.drawOval(123, 73, 34, 34);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Flag");
        frame.add(new Main());
        frame.setSize(300, 230);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const FLAG_START = FLAG.replace(/        g\.setColor\(new Color\(255[\s\S]*?34\);\n/, `        // three stripes, each 180 wide and 40 high, starting at x = 50:
        //   y = 30:  saffron, new Color(255, 153, 51)
        //   y = 70:  white
        //   y = 110: green, new Color(19, 136, 8)
        // the wheel: a navy circle, new Color(0, 0, 128), only its outline,
        //   in a box at 123, 73 that is 34 wide and 34 high

`);
const at = (...pts) => `javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
${pts.map(([n, x, y]) => `System.out.println("${n} (${x}, ${y}): " + FhT.pixel(p, ${x}, ${y}));`).join("\n")}`;

export const EXERCISES = {
  house: {
    id: "house", kind: "type", gui: true, title: "Draw a house",
    task: <><strong>The question:</strong> what shapes is a house made of? Draw one: an orange rectangle for the walls, a red triangle for the roof, a blue door, and its name underneath.</>,
    show: HOUSE, typeLines: [4, 6, 9, 13, 17, 18], solution: HOUSE,
    picture: <FakeWindow title="House" width={270} height={185}><House /></FakeWindow>,
    tests: [{ label: "The colours of your drawing", look: at(["Walls", 120, 180], ["Roof", 180, 70], ["Door", 180, 170], ["Outside", 20, 20]), expect: "Walls (120, 180): orange\nRoof (180, 70): red\nDoor (180, 170): blue\nOutside (20, 20): 238,238,238" }],
    requires: [{ re: /g\s*\.\s*drawString\s*\(\s*"My house"/, msg: "Write the name under the house with g.drawString(\"My house\", 150, 225)." }],
    hints: ["public class Main extends JPanel {   and   public void paintComponent(Graphics g) {", "g.fillRect(100, 100, 160, 100);   and   g.fillPolygon(x, y, 3);", "g.drawString(\"My house\", 150, 225);   Line 18 is the } that ends paintComponent."],
  },
  fixSun: {
    id: "fixSun", kind: "fix", gui: true, title: "Bug: the sun doesn't rise",
    task: <><strong>The question:</strong> the picture has a sky, a field, and a yellow sun at the top right. Only the sun is missing, though its two lines are there. What happened to it?</>,
    starter: NOSUN, solution: SUN_FIX,
    picture: <FakeWindow title="Morning" width={225} height={150}><svg width="225" height="150" viewBox="0 0 300 200"><rect width="300" height="130" fill="#0ff" /><rect y="130" width="300" height="70" fill="#0f0" /><circle cx="230" cy="50" r="30" fill="#ff0" /></svg></FakeWindow>,
    tests: [{ label: "The colours of your drawing", look: at(["Sun", 230, 50], ["Sky", 50, 50], ["Field", 50, 160]), expect: "Sun (230, 50): yellow\nSky (50, 50): cyan\nField (50, 160): green" }],
    hints: ["Java paints in the order of the lines, like a painter with thick paint.", "Move the two sun lines below the two sky lines."],
  },
  traceRect: {
    id: "traceRect", kind: "predict", gui: true, title: "Predict: inside or outside?",
    task: <><strong>The question:</strong> <code>java.awt.Rectangle</code> only remembers x, y, width and height; it draws nothing. Games use it to ask "did the mouse hit this box?" Remember that y grows <strong>downwards</strong>. What is printed?</>,
    code: TRACE, solution: "Right edge: 120\nBottom edge: 80\ntrue\nfalse\ntrue",
    hints: ["The box reaches from y = 30 down to y = 80. Is 100 inside?", "Adding 70 to y moves the box down: now it reaches from 100 to 150."],
  },
  flag: {
    id: "flag", kind: "make", gui: true, title: "The tricolour",
    task: <><strong>The question:</strong> can you draw our flag with three rectangles and a circle? The sizes and colours are in the comments. (The 24 spokes of the wheel wait for you in this lesson's Extra Mile.)</>,
    starter: FLAG_START, solution: FLAG,
    picture: <FakeWindow title="Flag" width={225} height={150}><Flag s={0.75} /></FakeWindow>,
    tests: [{ label: "The colours of your drawing", look: at(["Top", 60, 50], ["Middle", 60, 90], ["Bottom", 60, 130], ["Wheel", 123, 90], ["Inside the wheel", 140, 90]), expect: "Top (60, 50): 255,153,51\nMiddle (60, 90): white\nBottom (60, 130): 19,136,8\nWheel (123, 90): 0,0,128\nInside the wheel (140, 90): white" }],
    hints: ["Each stripe is two lines: g.setColor(new Color(255, 153, 51));  g.fillRect(50, 30, 180, 40);", "The next stripes start at y = 70 and y = 110.", "The wheel: g.setColor(new Color(0, 0, 128));  g.drawOval(123, 73, 34, 34);"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Canvas", kicker: "A PANEL YOU PAINT", title: "Java calls you when it is time to paint",
    blocks: [
      <P>A window gets covered, uncovered, made bigger, closed and opened. Each time, its picture has to be painted again. So you don't draw once. You write down <strong>how</strong> to draw, in a method called <code>paintComponent</code>, and Swing calls it whenever it needs to.</P>,
      <div style={pre}>{`public class Main extends JPanel {                 // 1. a panel of your own
    @Override
    public void paintComponent(Graphics g) {       // 2. Swing hands you a pen: g
        super.paintComponent(g);                   // 3. wipe the panel clean first
        g.setColor(Color.RED);                     // 4. dip the pen in red
        g.fillOval(50, 40, 100, 100);              // 5. draw
    }
}`}</div>,
      <Note color={T.red} icon="⚠️">You never call <code>paintComponent</code> yourself. And spell it exactly: <code>paintcomponent</code> is a different method that nobody calls. <code>@Override</code> makes the compiler catch that mistake.</Note>,
      <KeyIdea>Extend JPanel, override paintComponent, draw with g. This is overriding (Lesson 10.3) at work: Swing calls its own method, and yours runs.</KeyIdea>,
    ],
  },
  {
    label: "The Pen", kicker: "x, y, WIDTH, HEIGHT", title: "Say where, then how big",
    blocks: [
      <P>The point (0, 0) is the <strong>top left</strong> corner. x grows to the right, as in maths. But y grows <strong>down</strong>, like the lines of a page. Move the sliders:</P>,
      <Pad />,
      <Table head={["Method", "What it draws"]} rows={[
        ["drawLine(x1, y1, x2, y2)", "A line from one point to another"],
        ["drawRect / fillRect(x, y, w, h)", "A rectangle: outline / filled"],
        ["drawRoundRect(x, y, w, h, aw, ah)", "A rectangle with round corners"],
        ["drawOval / fillOval(x, y, w, h)", "An oval inside that box; a circle when w = h"],
        ["drawArc / fillArc(x, y, w, h, start, turn)", "A piece of an oval, in degrees; 0 is at 3 o'clock"],
        ["drawPolygon / fillPolygon(xs, ys, n)", "A shape with n corners, given as two arrays"],
        ["drawString(text, x, y)", "Text; y is the line the letters stand on"],
        ["setColor(c) / setFont(f)", "The colour and font for everything drawn after it"],
      ]} />,
      <KeyIdea>draw… gives the outline, fill… the solid shape. The first two numbers say where, the next two how big.</KeyIdea>,
    ],
  },
  {
    label: "Order Matters", kicker: "THICK PAINT", title: "What you paint last lies on top",
    blocks: [
      <P>Java works like a painter with thick paint. Every new shape covers whatever was there before it:</P>,
      <Order />,
      <KeyIdea>Background first, details last.</KeyIdea>,
    ],
  },
  { label: "Code It", kicker: "HANDS ON", title: "Draw with numbers", blocks: [<P>The checker looks at your picture the way you do: it paints your panel and reads the colour at a few points.</P>, E.house, E.fixSun, E.traceRect, E.flag, <KeyIdea>You can draw anything now. Next: who decides where a button goes?</KeyIdea>] },
];

const quiz = [
  { q: "Where is the point (0, 0) of a panel?", options: ["The top left corner", "The centre", "The bottom left corner", "Wherever the mouse is"], answer: 0, explain: "And y grows downwards from there." },
  { q: "What does g.drawOval(50, 50, 80, 80) draw?", options: ["A filled circle with its centre at (50, 50)", "An egg 50 high", "A square", "The outline of a circle inside the box from (50, 50) to (130, 130)"], answer: 3, explain: "x and y are the corner of the box round the oval; equal width and height make a circle." },
  { q: "Who calls paintComponent?", options: ["You, from main", "The compiler", "Swing, whenever the panel has to be painted", "Nobody: it only documents the drawing"], answer: 2, explain: "You only override it. Swing calls it when the window opens, is uncovered or changes size." },
  { q: "A black square is painted first, and a red circle on the same spot after it. What do you see?", options: ["Only the square", "The circle on top of the square", "A dark red mixture", "An error"], answer: 1, explain: "Later paint covers earlier paint." },
];

export default function Unit13_4(props) {
  return (
    <LessonShell {...props} unitId="Unit13_4" crumb="MODULE 13 › LESSON 13.4" title="Draw It Yourself: Shapes"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 13.5 — Who Sits Where? Layout Managers", text: "Flow, Border, Grid: three ways to seat the parts, and what happens to each when the window grows." }} />
  );
}
