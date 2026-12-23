import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { FakeWindow } from "../kit/WindowBox.jsx";
import { pill, pre, say, row, Slider, Table } from "../kit/lessonBits.jsx";
import { T } from "../kit/theme.js";

const CSS_FONT = { Serif: "Georgia, 'Times New Roman', serif", SansSerif: "Arial, Helvetica, sans-serif", Monospaced: "'Courier New', monospace" };

// ── Pick the three choices ──
function FontLab() {
  const [name, setName] = useState("Serif");
  const [b, setB] = useState(true);
  const [i, setI] = useState(false);
  const [size, setSize] = useState(30);
  const style = b && i ? "Font.BOLD | Font.ITALIC" : b ? "Font.BOLD" : i ? "Font.ITALIC" : "Font.PLAIN";
  return (
    <div style={{ margin: "6px 0 10px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        {Object.keys(CSS_FONT).map((n) => <button key={n} onClick={() => setName(n)} style={{ ...pill(name === n), fontFamily: CSS_FONT[n] }}>{n}</button>)}
        <button onClick={() => setB(!b)} style={{ ...pill(b, T.purple), fontWeight: 700 }}>Bold</button>
        <button onClick={() => setI(!i)} style={{ ...pill(i, T.purple), fontStyle: "italic" }}>Italic</button>
        <Slider label="Size" value={size} min={10} max={60} onChange={setSize} />
      </div>
      <div style={pre}>{`Font f = new Font("${name}", ${style}, ${size});\ntitle.setFont(f);`}</div>
      <FakeWindow title="Font lab" width={420} height={100} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: CSS_FONT[name], fontWeight: b ? 700 : 400, fontStyle: i ? "italic" : "normal", fontSize: size, whiteSpace: "nowrap" }}>College Day</span>
      </FakeWindow>
    </div>
  );
}

// ── Styles are bits ──
function StyleBits() {
  const [b, setB] = useState(true);
  const [i, setI] = useState(true);
  const n = (b ? 1 : 0) + (i ? 2 : 0);
  const line = (on, set, name, v, bits) => (
    <button onClick={() => set(!on)} style={{ ...pill(on, T.purple), display: "block", marginBottom: 6 }}>{on ? "☑" : "☐"} {name} = {v}, in binary {bits}</button>
  );
  return (
    <div style={row}>
      <div>{line(b, setB, "Font.BOLD", 1, "01")}{line(i, setI, "Font.ITALIC", 2, "10")}</div>
      <div style={{ ...pre, minWidth: 220 }}>{`  ${b ? "01" : "00"}\n| ${i ? "10" : "00"}\n  ${n.toString(2).padStart(2, "0")}   = ${n}  (${["PLAIN", "BOLD", "ITALIC", "BOLD and ITALIC"][n]})`}</div>
      <div style={{ ...say, flex: "1 1 200px" }}>Each style has a bit of its own, so <code>|</code> can join them and nothing gets lost. This is the bitwise OR of Lesson 5.4, doing a real job.</div>
    </div>
  );
}

const POSTER = `import java.awt.Font;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Poster");
        JLabel title = new JLabel("College Day", JLabel.CENTER);
        Font big = new Font("Serif", Font.BOLD, 36);
        title.setFont(big);
        frame.add(title);
        frame.setSize(360, 160);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const TINY = `import java.awt.Font;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Notice");
        JLabel notice = new JLabel("Exam on Monday", JLabel.CENTER);
        notice.setFont(new Font("SansSerif", 28, Font.BOLD));
        frame.add(notice);
        frame.setSize(360, 140);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const TRACE = `import java.awt.Font;

public class Main {
    public static void main(String[] args) {
        int style = Font.PLAIN;
        System.out.println(style);
        style = style | Font.BOLD;
        style = style | Font.ITALIC;
        System.out.println(style);
        Font f = new Font("Dialog", style, 18);
        System.out.println(f.isBold());
        System.out.println(f.isPlain());
        System.out.println(f.getSize() + 2);
    }
}`;
const SIGN = `import java.awt.Font;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Shop Sign");
        JPanel panel = new JPanel();
        JLabel name = new JLabel("Murugan Stores");
        JLabel time = new JLabel("Open 9 to 9");
        name.setFont(new Font("SansSerif", Font.BOLD | Font.ITALIC, 30));
        time.setFont(new Font("Monospaced", Font.PLAIN, 18));
        panel.add(name);
        panel.add(time);
        frame.add(panel);
        frame.setSize(300, 150);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const SIGN_START = SIGN.replace(/        name\.setFont.*\n        time\.setFont.*\n/, `        // name: SansSerif, bold and italic together, size 30

        // time: Monospaced, plain, size 18

`);
const one = `javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
System.out.println(l.getText() + ": " + FhT.font(l.getFont()));`;

export const EXERCISES = {
  poster: {
    id: "poster", kind: "type", gui: true, title: "A poster title",
    task: <><strong>The question:</strong> how do you make <code>College Day</code> look like a poster and not like a footnote? Show it in the middle of the window in Serif, bold, size 36.</>,
    show: POSTER, typeLines: [5, 7, 8, 9], solution: POSTER,
    picture: <FakeWindow title="Poster" width={280} height={95} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontFamily: CSS_FONT.Serif, fontWeight: 700, fontSize: 30 }}>College Day</span></FakeWindow>,
    tests: [{ label: "Your label", look: one, expect: "College Day: Serif bold 36" }],
    requires: [{ re: /JLabel\.CENTER/, msg: "Centre the text: new JLabel(\"College Day\", JLabel.CENTER)." }],
    hints: ["Line 5 is the main method line.", "Font big = new Font(\"Serif\", Font.BOLD, 36);  name, style, size, in that order.", "title.setFont(big);"],
  },
  fixTiny: {
    id: "fixTiny", kind: "fix", gui: true, title: "Bug: the notice nobody can read",
    task: <><strong>The question:</strong> the notice should be in SansSerif, bold, size 28. It compiles and runs, but all you see is a speck. Why did Java not complain?</>,
    starter: TINY, solution: TINY.replace("28, Font.BOLD", "Font.BOLD, 28"),
    tests: [{ label: "Your label", look: one, expect: "Exam on Monday: SansSerif bold 28" }],
    hints: ["Font.BOLD is just the int 1. So 28 went in as the style, and 1 as the size.", "The order is name, style, size."],
  },
  traceStyle: {
    id: "traceStyle", kind: "predict", gui: true, title: "Predict: adding styles",
    task: <><strong>The question:</strong> <code>style</code> starts plain and collects bold, then italic. What does each line print?</>,
    code: TRACE, solution: "0\n3\ntrue\nfalse\n20",
    hints: ["PLAIN is 0, BOLD is 1, ITALIC is 2.", "0 | 1 is 1, and 1 | 2 is 3."],
  },
  sign: {
    id: "sign", kind: "complete", gui: true, title: "A shop sign with two fonts",
    task: <><strong>The question:</strong> can two labels in one window wear different fonts? Give the shop's name SansSerif, bold <strong>and</strong> italic, size 30. Give its opening time Monospaced, plain, size 18.</>,
    starter: SIGN_START, solution: SIGN,
    picture: <FakeWindow title="Shop Sign" width={270} height={95} style={{ textAlign: "center", paddingTop: 4 }}><div style={{ fontFamily: CSS_FONT.SansSerif, fontWeight: 700, fontStyle: "italic", fontSize: 27 }}>Murugan Stores</div><div style={{ fontFamily: CSS_FONT.Monospaced, fontSize: 16 }}>Open 9 to 9</div></FakeWindow>,
    tests: [{ label: "Your two labels", look: `for (int i = 1; i <= 2; i++) {
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, i);
System.out.println(l.getText() + ": " + FhT.font(l.getFont()));
}`, expect: "Murugan Stores: SansSerif bold italic 30\nOpen 9 to 9: Monospaced plain 18" }],
    hints: ["name.setFont(new Font(\"SansSerif\", Font.BOLD | Font.ITALIC, 30));", "time.setFont(new Font(\"Monospaced\", Font.PLAIN, 18));"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "Three Choices", kicker: "NAME · STYLE · SIZE", title: "One Font object answers three questions",
    blocks: [
      <P>Which letters? How thick? How big? A wedding card and a bus ticket answer these very differently. In Java, one object of the class <code>java.awt.Font</code> holds all three answers. Try some:</P>,
      <FontLab />,
      <P>Making the font changes nothing on the screen. The label has to put it on: <code>title.setFont(f)</code>. Every component has <code>setFont</code>: buttons, text fields, even whole panels.</P>,
      <KeyIdea>new Font(name, style, size), then setFont. Name, style, size: say it like a rhyme, because Java will not notice if you swap the last two.</KeyIdea>,
    ],
  },
  {
    label: "Safe Names", kicker: "WILL IT BE THERE?", title: "Font names that work on every computer",
    blocks: [
      <P>If you ask for <code>"Bookman Old Style"</code> and the user's computer doesn't have it, Java quietly uses another font. These five <strong>logical fonts</strong> always work; Java picks a good match on each machine:</P>,
      <Table head={["Name", "Looks like", "Good for"]} rows={[
        ["Serif", <span style={{ fontFamily: CSS_FONT.Serif }}>Small feet on the letters</span>, "Titles, books, certificates"],
        ["SansSerif", <span style={{ fontFamily: CSS_FONT.SansSerif }}>Clean, no feet</span>, "Buttons, notices, screens"],
        ["Monospaced", <span style={{ fontFamily: CSS_FONT.Monospaced }}>Every letter equally wide</span>, "Code, bills, columns of numbers"],
        ["Dialog", <span style={{ fontFamily: CSS_FONT.SansSerif }}>Like SansSerif</span>, "Swing's own default"],
        ["DialogInput", <span style={{ fontFamily: CSS_FONT.Monospaced }}>Like Monospaced</span>, "Text the user types"],
      ]} />,
      <Note color={T.blue} icon="🔎">To see every font on a computer: <code>GraphicsEnvironment.getLocalGraphicsEnvironment().getAvailableFontFamilyNames()</code> gives them as a String array. Look up <code>Font</code> in the Java API documentation too: its page lists every constant and method.</Note>,
      <KeyIdea>Use a logical name (Serif, SansSerif, Monospaced) unless you are sure the font is on the user's machine.</KeyIdea>,
    ],
  },
  {
    label: "Bold AND Italic", kicker: "JOINING STYLES", title: "Two styles, one int",
    blocks: [
      <P>The style is a plain <code>int</code>, and <code>Font</code> has a constant for each. How do you ask for both at once? Join them with <code>|</code>. Switch them on and off:</P>,
      <StyleBits />,
      <KeyIdea>Start with Font.PLAIN and OR in each style the user ticks. Lab Experiment 10 does exactly this with two check boxes.</KeyIdea>,
    ],
  },
  { label: "Code It", kicker: "HANDS ON", title: "Letters with character", blocks: [E.poster, E.fixTiny, E.traceStyle, E.sign, <KeyIdea>The window can speak loudly now. Next, give it colour.</KeyIdea>] },
];

const quiz = [
  { q: "Which line makes a bold SansSerif font of size 20?", options: ['new Font(20, "SansSerif", Font.BOLD)', 'new Font("SansSerif", 20, Font.BOLD)', 'new Font("SansSerif", Font.BOLD, 20)', 'new Font(Font.BOLD, "SansSerif", 20)'], answer: 2, explain: "Name, style, size. The second option compiles too, but gives a font of size 1." },
  { q: "What is Font.BOLD | Font.ITALIC?", options: ["3: bold and italic together", "0: they cancel out", "A compile error", "Only italic: the last one wins"], answer: 0, explain: "1 | 2 is 3. Each style has a bit of its own." },
  { q: "You made a Font f, but the label still looks the same. What is missing?", options: ["f.apply();", "label.setFont(f);", "frame.pack();", "new JFrame(f);"], answer: 1, explain: "A Font is only a description until a component wears it." },
  { q: "Which name is safe on every computer?", options: ["Bookman Old Style", "Calibri", "Kruti Dev", "Monospaced"], answer: 3, explain: "Monospaced is a logical font: Java maps it to a real one on every machine." },
];

export default function Unit13_2(props) {
  return (
    <LessonShell {...props} unitId="Unit13_2" crumb="MODULE 13 › LESSON 13.2" title="Dress the Words: Fonts"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 13.3 — Mix Your Own: Colours", text: "Three numbers from 0 to 255 make every colour on your screen. And one little method explains why your background doesn't show." }} />
  );
}
