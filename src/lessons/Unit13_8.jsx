import { useState } from "react";
import LessonShell, { P, KeyIdea, Note } from "../kit/Lesson.jsx";
import { FakeWindow, FakeButton } from "../kit/WindowBox.jsx";
import { pill, pre, say, row } from "../kit/lessonBits.jsx";
import { T, CODE_FONT, MONO, tint } from "../kit/theme.js";

const NAMES = ["Tea", "Coffee", "Juice"], COLS = ["rgb(255,200,0)", "#00f", "#0f0"];

// The finished window, drawn; live when onVote is given.
function PollWindow({ votes, onVote, w = 320, extra, title = "Canteen Poll", label = "What do you drink?" }) {
  return (
    <FakeWindow title={title} width={w}>
      <div style={{ textAlign: "center", fontFamily: "Georgia, serif", fontWeight: 700, fontSize: 21 }}>{label}</div>
      <svg width="100%" viewBox="0 0 320 180" style={{ display: "block" }}>
        {votes.map((v, i) => <g key={i}><rect x={30 + i * 100} y={150 - Math.min(v, 9) * 15} width="60" height={Math.min(v, 9) * 15} fill={COLS[i]} /><text x={30 + i * 100} y="170" fontSize="13" fontWeight="700">{NAMES[i]}: {v}</text></g>)}
      </svg>
      <div style={{ display: "flex", justifyContent: "center", gap: 6, paddingBottom: 6 }}>
        {NAMES.map((n, i) => <FakeButton key={n} onClick={onVote ? () => onVote(i) : undefined} style={onVote ? { cursor: "pointer" } : undefined}>{n}</FakeButton>)}{extra}
      </div>
    </FakeWindow>
  );
}

const PARTS = [
  ["A window with the title Canteen Poll", "JFrame, setSize, setVisible", "13.1"],
  ["A big heading in bold Serif", "new Font(\"Serif\", Font.BOLD, 24)", "13.2"],
  ["A colour of its own for each drink", "Color[] colors", "13.3"],
  ["Bars that are as high as the votes", "paintComponent, fillRect", "13.4"],
  ["Heading on top, bars in the middle, buttons below", "BorderLayout, and a panel with FlowLayout", "13.5"],
  ["A click adds a vote", "ActionListener, getActionCommand()", "13.6"],
  ["The bar grows at once", "bars.repaint()", "13.7"],
];
function Mission() {
  const [votes, setVotes] = useState([2, 1, 3]);
  const [open, setOpen] = useState({});
  return (
    <div style={{ ...row, alignItems: "flex-start" }}>
      <div>
        <PollWindow votes={votes} onVote={(i) => setVotes(votes.map((v, k) => (k === i ? Math.min(9, v + 1) : v)))} />
        <div style={say}>Vote: click a drink.</div>
      </div>
      <div style={{ display: "grid", gap: 6, flex: "1 1 320px" }}>
        {PARTS.map(([need, tool, where], i) => (
          <div key={need} onClick={() => setOpen({ ...open, [i]: !open[i] })} style={{ cursor: "pointer", border: `1.5px solid ${open[i] ? T.green : T.border}`, borderRadius: 10, padding: "6px 11px", background: open[i] ? tint(T.green, "0A") : T.card, fontSize: 14 }}>
            {need} {open[i] && <span style={{ fontFamily: CODE_FONT, fontSize: 12.5, color: T.green }}> {tool}</span>} <span style={{ fontFamily: MONO, fontSize: 11, color: T.bronze }}>{where}</span>
          </div>
        ))}
        <div style={{ fontSize: 13, color: T.muted }}>Name the tool for each need, then tap to check.</div>
      </div>
    </div>
  );
}

// ── The sum behind a bar ──
function BarSum() {
  const [v, setV] = useState(4);
  const h = v * 15;
  return (
    <div style={row}>
      <svg width="250" viewBox="0 0 250 185" style={{ background: "#eee", border: `1px solid ${T.borderStrong}`, borderRadius: 8 }}>
        <line x1="0" x2="250" y1="150" y2="150" stroke="#888" strokeDasharray="4 3" /><text x="4" y="164" fontSize="11">y = 150 (the floor)</text>
        <rect x="130" y={150 - h} width="60" height={h} fill={COLS[0]} /><circle cx="130" cy={150 - h} r="4" fill="#c62828" /><text x="122" y={150 - h - 6} fontSize="11" textAnchor="end">y = 150 - {h} = {150 - h}</text>
      </svg>
      <div style={{ flex: "1 1 260px" }}>
        <div style={{ display: "flex", gap: 6 }}><button onClick={() => setV(Math.max(0, v - 1))} style={pill(false)}>One vote less</button><button onClick={() => setV(Math.min(8, v + 1))} style={pill(true)}>One vote more</button></div>
        <div style={pre}>{`int h = votes[i] * 15;             // ${v} * 15 = ${h}\ng.fillRect(30 + i * 100, 150 - h, 60, h);`}</div>
        <div style={say}>A rectangle starts at its <strong>top</strong> left corner, and y grows downwards. So a bar that stands on the floor must begin h pixels above it.</div>
      </div>
    </div>
  );
}

const BARS_CLASS = `class Bars extends JPanel {
    String[] names;
    int[] votes;
    Color[] colors = {Color.ORANGE, Color.BLUE, Color.GREEN};

    Bars(String[] names, int[] votes) {
        this.names = names;
        this.votes = votes;
    }

    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        for (int i = 0; i < votes.length; i++) {
            int h = votes[i] * 15;
            g.setColor(colors[i]);
            g.fillRect(30 + i * 100, 150 - h, 60, h);
            g.setColor(Color.BLACK);
            g.drawString(names[i] + ": " + votes[i], 30 + i * 100, 170);
        }
    }
}`;
const BARS = `import java.awt.*;
import javax.swing.*;

${BARS_CLASS}

public class Main {
    public static void main(String[] args) {
        String[] names = {"Tea", "Coffee", "Juice"};
        int[] votes = {4, 2, 5};
        JFrame frame = new JFrame("Bars");
        frame.add(new Bars(names, votes));
        frame.setSize(340, 230);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const POLL = `import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

${BARS_CLASS}

public class Main extends JPanel implements ActionListener {
    String[] names = {"Tea", "Coffee", "Juice"};
    int[] votes = {0, 0, 0};
    Bars bars = new Bars(names, votes);

    public Main() {
        setLayout(new BorderLayout());
        JLabel title = new JLabel("What do you drink?", JLabel.CENTER);
        title.setFont(new Font("Serif", Font.BOLD, 24));
        add(title, BorderLayout.NORTH);
        add(bars, BorderLayout.CENTER);
        JPanel buttons = new JPanel();
        for (String n : names) {
            JButton b = new JButton(n);
            b.addActionListener(this);
            buttons.add(b);
        }
        add(buttons, BorderLayout.SOUTH);
    }

    public void actionPerformed(ActionEvent e) {
        for (int i = 0; i < names.length; i++) {
            if (e.getActionCommand().equals(names[i])) {
                votes[i]++;
            }
        }
        bars.repaint();
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Canteen Poll");
        frame.add(new Main());
        frame.setSize(360, 310);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const WINNER = POLL.replace(`    Bars bars = new Bars(names, votes);
`, `    Bars bars = new Bars(names, votes);
    JLabel title = new JLabel("What do you drink?", JLabel.CENTER);
`).replace(`        JLabel title = new JLabel("What do you drink?", JLabel.CENTER);
`, "").replace(`        add(buttons, BorderLayout.SOUTH);
`, `        JButton reset = new JButton("Reset");
        reset.addActionListener(this);
        buttons.add(reset);
        add(buttons, BorderLayout.SOUTH);
`).replace(`                votes[i]++;
            }
        }
`, `                votes[i]++;
            }
            if (e.getActionCommand().equals("Reset")) {
                votes[i] = 0;
            }
        }
        title.setText(leader());
`).replace(`    public static void main`, `    String leader() {
        int best = 0;
        for (int i = 1; i < votes.length; i++) {
            if (votes[i] > votes[best]) {
                best = i;
            }
        }
        if (votes[best] == 0) {
            return "What do you drink?";
        }
        int same = 0;
        for (int v : votes) {
            if (v == votes[best]) {
                same++;
            }
        }
        return same > 1 ? "It is a tie" : names[best] + " leads";
    }

    public static void main`);
const barLook = `javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
java.awt.image.BufferedImage im = FhT.shot(p);
for (int i = 0; i < 3; i++) {
int top = 0;
while (top < 150 && FhT.colour(new java.awt.Color(im.getRGB(60 + i * 100, top))).equals("238,238,238")) top++;
System.out.println("Bar " + (i + 1) + ": " + FhT.colour(new java.awt.Color(im.getRGB(60 + i * 100, Math.min(top, 149)))) + ", " + (150 - top) + " high");
}`;
const pollLook = (clicks, withTitle) => `javax.swing.JPanel p = FhT.find(f, Bars.class, 1);
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
String[] clicks = {${clicks.map((c) => `"${c}"`).join(", ")}};
for (String c : clicks) {
FhT.button(f, c).doClick();
java.awt.image.BufferedImage im = FhT.shot(p);
String s = c + ":";
for (int i = 0; i < 3; i++) {
int top = 0;
while (top < 150 && FhT.colour(new java.awt.Color(im.getRGB(60 + i * 100, top))).equals("238,238,238")) top++;
s += " " + (150 - top) / 15;
}
System.out.println(s${withTitle ? ' + ", " + l.getText()' : ""});
}`;

export const EXERCISES = {
  bars: {
    id: "bars", kind: "type", gui: true, title: "Step 1: bars from an array",
    task: <><strong>The question:</strong> how do the votes 4, 2 and 5 become a picture? Draw one bar for each drink, 15 pixels high for every vote, all standing on the same floor at y = 150.</>,
    show: BARS, typeLines: [4, 14, 17, 18, 19, 24], solution: BARS,
    picture: <FakeWindow title="Bars" width={270}><svg width="100%" viewBox="0 0 320 190" style={{ display: "block" }}>{[4, 2, 5].map((v, i) => <g key={i}><rect x={30 + i * 100} y={150 - v * 15} width="60" height={v * 15} fill={COLS[i]} /><text x={30 + i * 100} y="170" fontSize="13" fontWeight="700">{NAMES[i]}: {v}</text></g>)}</svg></FakeWindow>,
    tests: [{ label: "Your bars", look: barLook, expect: "Bar 1: orange, 60 high\nBar 2: blue, 30 high\nBar 3: green, 75 high" }],
    requires: [{ re: /g\s*\.\s*fillRect\s*\([^;]*\bh\b/, msg: "The height of the bar comes from the votes: use h in fillRect." }],
    hints: ["class Bars extends JPanel {   and   public void paintComponent(Graphics g) {", "int h = votes[i] * 15;   g.setColor(colors[i]);", "g.fillRect(30 + i * 100, 150 - h, 60, h);   Line 24 is the } that ends the class."],
  },
  poll: {
    id: "poll", kind: "type", gui: true, title: "Step 2: the whole poll",
    task: <><strong>The question:</strong> can the class vote by clicking? Put the heading on top, the bars in the middle and a button for each drink below. A click adds one vote, and its bar grows at once.</>,
    show: POLL, typeLines: [33, 35, 37, 41, 49, 50, 53, 56], solution: POLL,
    picture: <PollWindow votes={[2, 1, 3]} w={270} />,
    tests: [{ label: "The checker votes: Tea, Juice, Juice, Coffee, Juice (bars counted in votes)", look: pollLook(["Tea", "Juice", "Juice", "Coffee", "Juice"]), expect: "Tea: 1 0 0\nJuice: 1 0 1\nJuice: 1 0 2\nCoffee: 1 1 2\nJuice: 1 1 3" }],
    requires: [{ re: /bars\s*\.\s*repaint\s*\(\s*\)/, msg: "After the vote, ask the bars for a new picture: bars.repaint();" }],
    hints: ["setLayout(new BorderLayout());   title.setFont(new Font(\"Serif\", Font.BOLD, 24));   add(bars, BorderLayout.CENTER);", "b.addActionListener(this);", "if (e.getActionCommand().equals(names[i])) {   and after the loop   bars.repaint();"],
  },
  winner: {
    id: "winner", kind: "modify", gui: true, title: "Step 3: who leads? And start again",
    task: <><strong>The question:</strong> which drink is ahead? After every click the heading should say <code>Tea leads</code>, or <code>It is a tie</code> when two or more share the first place. Add a fourth button, <code>Reset</code>: it sets all votes to 0, and the heading becomes <code>What do you drink?</code> again.</>,
    starter: POLL, solution: WINNER,
    picture: <PollWindow votes={[2, 1, 3]} w={290} label="Juice leads" extra={<FakeButton>Reset</FakeButton>} />,
    tests: [
      { label: "The checker votes: Tea, Juice, Juice, Reset", look: pollLook(["Tea", "Juice", "Juice", "Reset"], true), expect: "Tea: 1 0 0, Tea leads\nJuice: 1 0 1, It is a tie\nJuice: 1 0 2, Juice leads\nReset: 0 0 0, What do you drink?" },
      { hidden: true, label: "Another vote", look: pollLook(["Coffee", "Coffee", "Reset", "Tea", "Coffee", "Juice", "Coffee"], true), expect: "Coffee: 0 1 0, Coffee leads\nCoffee: 0 2 0, Coffee leads\nReset: 0 0 0, What do you drink?\nTea: 1 0 0, Tea leads\nCoffee: 1 1 0, It is a tie\nJuice: 1 1 1, It is a tie\nCoffee: 1 2 1, Coffee leads", why: "The checker voted in another order." },
    ],
    hints: ["The heading must be reachable from actionPerformed: make title a field of Main, not a local variable of the constructor.", "Reset is one more JButton with addActionListener(this). In actionPerformed, if the command is \"Reset\", set every votes[i] to 0.", "Find the largest vote, then count how many drinks have it: more than one is a tie."],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Mission", kicker: "ALL SIX TOPICS, ONE WINDOW", title: "The canteen asks: tea, coffee or juice?",
    blocks: [
      <P>The canteen wants to know what to buy more of. Your program shows three buttons and three bars. This is the finished window, drawn in the page. Vote a little, then name the tool behind each part:</P>,
      <Mission />,
      <KeyIdea>A bigger program is the small ones you know, each in its place: draw, arrange, listen, repaint.</KeyIdea>,
    ],
  },
  {
    label: "The Plan", kicker: "WHO DOES WHAT", title: "One class draws, one class listens, the array is shared",
    blocks: [
      <P>Two classes, each with one job. <code>Bars</code> only draws what is in the array <code>votes</code>. <code>Main</code> arranges the window and changes the array. Both hold a reference to the <strong>same</strong> array, so <code>Bars</code> sees every new vote:</P>,
      <div style={pre}>{`Main  -- votes --+                       click: votes[i]++;  bars.repaint();
                 +--> [ 2 | 1 | 3 ]
Bars  -- votes --+                       paintComponent: h = votes[i] * 15`}</div>,
      <P>The only sum you need is the one for a bar:</P>,
      <BarSum />,
      <Note color={T.blue} icon="📐">Keep the data (votes) apart from the picture (Bars). Then you can later draw a pie in place of the bars and change nothing else.</Note>,
      <KeyIdea>Data in one place, drawing in another, and repaint() to join them.</KeyIdea>,
    ],
  },
  { label: "Build It", kicker: "THREE STEPS", title: "From bars to a finished poll", blocks: [E.bars, E.poll, E.winner, <KeyIdea>That is a complete GUI application: frame, font, colours, shapes, layouts, events. In the lab, Experiments 9 and 10 ask for nothing you haven't done here.</KeyIdea>] },
];

const quiz = [
  { q: "Bars stand on the floor y = 150. Where does a bar of height 60 begin?", options: ["y = 210", "y = 90", "y = 60", "y = 150"], answer: 1, explain: "150 - 60 = 90: the top left corner lies above the floor, and up means a smaller y." },
  { q: "Bars never gets the new votes passed to it, and still draws them. Why?", options: ["repaint() sends them", "votes is static", "Java copies the array at each click", "Main and Bars refer to the same array object"], answer: 3, explain: "An array is an object; both fields hold a reference to it." },
  { q: "Three buttons, one listener. How is the drink found in this program?", options: ["getActionCommand() gives the button's text", "The buttons have numbers", "getSource() gives an int", "By the mouse position"], answer: 0, explain: "The action command of a button is its text, unless you set another one." },
  { q: "The three buttons sit in a row at the bottom. Which layouts make that happen?", options: ["Two GridLayouts", "Only BorderLayout", "A FlowLayout panel in the SOUTH of a BorderLayout", "setBounds for each button"], answer: 2, explain: "The panel puts them in a row; the border layout puts the panel at the bottom." },
];

export default function Unit13_8(props) {
  return (
    <LessonShell {...props} unitId="Unit13_8" crumb="MODULE 13 › LESSON 13.8" title="Capstone: The Canteen Poll"
      sections={sections} quiz={quiz}
      next={{ title: "Theory Corner — frames, fonts, shapes, layouts and events", text: "The exam answers for syllabus Unit V, at 3, 5 and 14 marks." }} />
  );
}
