import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { FakeWindow } from "../kit/WindowBox.jsx";
import { pill, pre, say, row, Slider } from "../kit/lessonBits.jsx";
import { T, CODE_FONT } from "../kit/theme.js";

// ── Mix red, green and blue ──
const NAMED = [["RED", 255, 0, 0], ["GREEN", 0, 255, 0], ["BLUE", 0, 0, 255], ["YELLOW", 255, 255, 0], ["CYAN", 0, 255, 255], ["MAGENTA", 255, 0, 255], ["ORANGE", 255, 200, 0], ["PINK", 255, 175, 175], ["WHITE", 255, 255, 255], ["LIGHT_GRAY", 192, 192, 192], ["GRAY", 128, 128, 128], ["DARK_GRAY", 64, 64, 64], ["BLACK", 0, 0, 0]];
function Mixer() {
  const [c, setC] = useState([255, 153, 51]);
  const set = (i) => (v) => setC(c.map((x, k) => (k === i ? v : x)));
  const named = NAMED.find(([, r, g, b]) => r === c[0] && g === c[1] && b === c[2]);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={row}>
        <div style={{ display: "grid", gap: 4 }}>
          <Slider label="Red" value={c[0]} min={0} max={255} onChange={set(0)} col="#C62828" />
          <Slider label="Green" value={c[1]} min={0} max={255} onChange={set(1)} col="#2E7D32" />
          <Slider label="Blue" value={c[2]} min={0} max={255} onChange={set(2)} col="#1565C0" />
        </div>
        <div style={{ width: 150, height: 92, borderRadius: 12, border: `1px solid ${T.borderStrong}`, background: `rgb(${c})` }} />
      </div>
      <div style={pre}>{`Color mine = new Color(${c.join(", ")});${named ? `    // the same as Color.${named[0]}` : ""}`}</div>
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
        {NAMED.map(([n, ...rgb]) => (
          <button key={n} onClick={() => setC(rgb)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 9px", borderRadius: 8, border: `1px solid ${T.border}`, background: T.card, cursor: "pointer", fontFamily: CODE_FONT, fontSize: 12, color: T.slate }}>
            <span style={{ width: 14, height: 14, background: `rgb(${rgb})`, border: "1px solid #888", display: "inline-block" }} />{n}
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Why the background does not show ──
function Opaque() {
  const [o, setO] = useState(false);
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6 }}>
        <button onClick={() => setO(false)} style={pill(!o, T.red)}>Without setOpaque</button>
        <button onClick={() => setO(true)} style={pill(o, T.green)}>With setOpaque(true)</button>
      </div>
      <div style={row}>
        <div style={{ ...pre, flex: "1 1 290px" }}>{`JLabel fee = new JLabel("Fees due", JLabel.CENTER);\nfee.setForeground(Color.RED);\nfee.setBackground(Color.YELLOW);${o ? "\nfee.setOpaque(true);" : ""}`}</div>
        <FakeWindow title="Fees" width={220} height={70} style={{ background: o ? "#ff0" : "#eee", display: "flex", alignItems: "center", justifyContent: "center", color: "#f00", fontWeight: 700 }}>Fees due</FakeWindow>
      </div>
      <div style={say}>{o ? "Opaque means: not see-through. Now the label paints its own background." : "A label is see-through, like a sticker on glass. It has a background colour, but it doesn't paint it."}</div>
    </div>
  );
}

const BADGE = `import java.awt.Color;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Badge");
        JLabel badge = new JLabel("Volunteer", JLabel.CENTER);
        Color navy = new Color(0, 0, 128);
        badge.setForeground(Color.WHITE);
        badge.setBackground(navy);
        badge.setOpaque(true);
        frame.add(badge);
        frame.setSize(260, 140);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
        System.out.println("Blue in navy: " + navy.getBlue());
    }
}`;
const FEES = `import java.awt.Color;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Fees");
        JLabel fee = new JLabel("Last date: Friday", JLabel.CENTER);
        fee.setForeground(Color.RED);
        fee.setBackground(Color.YELLOW);
        frame.add(fee);
        frame.setSize(280, 130);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const TRACE = `import java.awt.Color;

public class Main {
    public static void main(String[] args) {
        Color c = new Color(255, 0, 0);
        System.out.println(c == Color.RED);
        System.out.println(c.equals(Color.RED));
        Color d = new Color(200, 100, 50);
        d.darker();
        System.out.println(d.getRed());
        Color grey = new Color(90, 90, 90);
        System.out.println(grey.getRed() + grey.getBlue());
    }
}`;
const LIGHT = `import java.awt.Color;
import javax.swing.*;

public class Main {
    static JLabel lamp(String text, Color c) {
        JLabel l = new JLabel(text);
        l.setOpaque(true);
        l.setBackground(c);
        return l;
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Signal");
        JPanel panel = new JPanel();
        panel.setBackground(Color.DARK_GRAY);
        panel.add(lamp("  STOP  ", Color.RED));
        panel.add(lamp("  WAIT  ", Color.YELLOW));
        panel.add(lamp("  GO  ", Color.GREEN));
        frame.add(panel);
        frame.setSize(300, 100);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const LIGHT_START = `import java.awt.Color;
import javax.swing.*;

public class Main {
    static JLabel lamp(String text, Color c) {
        JLabel l = new JLabel(text);
        // make the label opaque, and give it the background c

        return l;
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Signal");
        JPanel panel = new JPanel();
        // panel: background DARK_GRAY
        // add three lamps: "  STOP  " red, "  WAIT  " yellow, "  GO  " green

        frame.add(panel);
        frame.setSize(300, 100);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const look = `javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
System.out.println(l.getText() + ": text " + FhT.colour(l.getForeground()) + ", background you see " + FhT.pixel(l, 3, 3));`;

export const EXERCISES = {
  badge: {
    id: "badge", kind: "type", gui: true, title: "A navy badge",
    task: <><strong>The question:</strong> Java has no <code>Color.NAVY</code>. Can you mix one? Navy is red 0, green 0, blue 128. Use it behind white text on a volunteer's badge, and print how much blue is in it.</>,
    show: BADGE, typeLines: [8, 9, 10, 11, 16], solution: BADGE,
    picture: <FakeWindow title="Badge" width={210} height={85} style={{ background: "#000080", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13 }}>Volunteer</FakeWindow>,
    tests: [{ label: "Your label", look, expect: "Blue in navy: 128\nVolunteer: text white, background you see 0,0,128" }],
    hints: ["Color navy = new Color(0, 0, 128);", "badge.setForeground(Color.WHITE);  then  badge.setBackground(navy);", "badge.setOpaque(true);  and line 16:  System.out.println(\"Blue in navy: \" + navy.getBlue());"],
  },
  fixFees: {
    id: "fixFees", kind: "fix", gui: true, title: "Bug: the yellow that won't show",
    task: <><strong>The question:</strong> the notice should be red on yellow. The text is red, but the background stays grey. What does a label need before it paints its background?</>,
    starter: FEES, solution: FEES.replace("        frame.add(fee);", "        fee.setOpaque(true);\n        frame.add(fee);"),
    tests: [{ label: "Your label", look, expect: "Last date: Friday: text red, background you see yellow" }],
    hints: ["A JLabel is see-through until you say otherwise.", "fee.setOpaque(true);"],
  },
  traceColour: {
    id: "traceColour", kind: "predict", gui: true, title: "Predict: colours are objects",
    task: <><strong>The question:</strong> a <code>Color</code> is an object, and like a String it never changes. Remember <code>==</code> and <code>equals</code>, and watch what happens to the result of <code>darker()</code>. What is printed?</>,
    code: TRACE, solution: "false\ntrue\n200\n180",
    hints: ["== asks: the same object? equals asks: the same colour?", "darker() returns a new colour. Nobody keeps it, and d stays as it was."],
  },
  signal: {
    id: "signal", kind: "complete", gui: true, title: "A traffic signal",
    task: <><strong>The question:</strong> how do you make three coloured lamps without writing the same lines three times? Finish the method <code>lamp</code>, then add STOP (red), WAIT (yellow) and GO (green) to a dark grey panel.</>,
    starter: LIGHT_START, solution: LIGHT,
    picture: <FakeWindow title="Signal" width={250} height={48} style={{ background: "#404040", display: "flex", justifyContent: "center", gap: 6, paddingTop: 6, fontSize: 12.5, fontWeight: 700 }}>{[["STOP", "#f00"], ["WAIT", "#ff0"], ["GO", "#0f0"]].map(([t, c]) => <span key={t} style={{ background: c, padding: "1px 9px", height: 17 }}>{t}</span>)}</FakeWindow>,
    tests: [{ label: "Your three lamps", look: `for (int i = 1; i <= 3; i++) {
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, i);
System.out.println(l.getText().trim() + ": " + FhT.pixel(l, 1, 1));
}
System.out.println("Behind them: " + FhT.colour(FhT.find(f, javax.swing.JPanel.class, 1).getBackground()));`, expect: "STOP: red\nWAIT: yellow\nGO: green\nBehind them: dark gray" }],
    hints: ["In lamp: l.setOpaque(true);  l.setBackground(c);", "panel.setBackground(Color.DARK_GRAY);  A panel is opaque already.", "panel.add(lamp(\"  STOP  \", Color.RED));  and two more like it."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Red, Green, Blue", kicker: "THREE LAMPS IN EVERY DOT", title: "Every colour is three numbers",
    blocks: [
      <P>Look at a TV screen through a drop of water: every dot is really a red, a green and a blue lamp. How strongly each one shines, from 0 (off) to 255 (full), decides the colour you see. Mix some, or start from one of Java's ready-made colours:</P>,
      <Mixer />,
      <Note color={T.orange} icon="🚧">A number outside 0 to 255, as in <code>new Color(300, 0, 0)</code>, throws an <code>IllegalArgumentException</code> when the program runs. Java spells it <code>Color</code>, without a u.</Note>,
      <KeyIdea>new Color(red, green, blue), each from 0 to 255. All 0 is black, all 255 is white, all equal is a grey.</KeyIdea>,
    ],
  },
  {
    label: "Paint the Parts", kicker: "FRONT AND BACK", title: "setForeground, setBackground, and the see-through label",
    blocks: [
      <P>Every component has two colours. The <strong>foreground</strong> is for its text. The <strong>background</strong> is for what lies behind it. Then comes a surprise that catches everybody once:</P>,
      <Opaque />,
      <Note color={T.red} icon="⚠️">For the frame itself, colour what is inside it: <code>frame.getContentPane().setBackground(Color.CYAN);</code>. <code>frame.setBackground(...)</code> alone shows nothing, because the content pane lies on top.</Note>,
      <KeyIdea>Panels and buttons paint their background. A JLabel does so only after setOpaque(true).</KeyIdea>,
    ],
  },
  { label: "Code It", kicker: "HANDS ON", title: "Add some colour", blocks: [E.badge, E.fixFees, E.traceColour, E.signal, <KeyIdea>Labels and panels are rectangles. For circles, roofs and flags you draw yourself: that's next.</KeyIdea>] },
];

const quiz = [
  { q: "Which colour is new Color(255, 255, 0)?", options: ["White", "Yellow", "Green", "Orange"], answer: 1, explain: "Red and green light together make yellow." },
  { q: "label.setBackground(Color.PINK) has no effect that you can see. Why?", options: ["Pink is not a Java colour", "setBackground works only on frames", "A JLabel is not opaque by default", "The text is in the way"], answer: 2, explain: "Call label.setOpaque(true), and it paints its background." },
  { q: "What happens at new Color(0, 0, 256)?", options: ["IllegalArgumentException when it runs", "A compile error", "The brightest blue", "It becomes 0"], answer: 0, explain: "It compiles, because 256 is a fine int. Color checks the range when it is made." },
  { q: "Which method changes the colour of a button's text?", options: ["setColor", "setBackground", "setTextColor", "setForeground"], answer: 3, explain: "The foreground is the text; the background is what lies behind it." },
];

export default function Unit13_3(props) {
  return (
    <LessonShell {...props} unitId="Unit13_3" crumb="MODULE 13 › LESSON 13.3" title="Mix Your Own: Colours"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 13.4 — Draw It Yourself: Shapes", text: "A blank panel, a pen called Graphics, and a y that grows downwards. Draw a house, then the flag." }} />
  );
}
