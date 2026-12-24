// Unit V, Assignment 2: logic and coding (syllabus Unit V: Module 13).
// An assignment that everyone finishes (src/kit/AssignmentShell.jsx): a wrong
// choice brings a hint, a program can be guided line by line. Off until the
// teacher opens the T5A module in the admin console.
// Keep the questions in `const quiz = [...]` with double-quoted q. In a program
// spec `kind` comes before `id`. Comment lines in a solution are what the
// line-by-line guide shows for the code line under them. gui: true = a window
// program: `look` is what the checker does with the window, `expect` what it sees.

import AssignmentShell from "../kit/AssignmentShell.jsx";
import { FakeWindow, FakeButton } from "../kit/WindowBox.jsx";

const Q = ({ children }) => <><strong>The question:</strong> {children}</>;
// A drawn window for the task: its parts in the middle, or in a grid or a column.
const Win = ({ title, h, col, grid, grid3, style, children }) => (
  <FakeWindow title={title} width={330} height={h}>
    <div style={{ height: "100%", boxSizing: "border-box", padding: 4, fontSize: 13, fontWeight: 700, gap: 6, justifyContent: col ? "space-between" : "center", alignItems: "center",
      ...(grid || grid3 ? { display: "grid", gridTemplateColumns: grid3 ? "1fr 1fr 1fr" : "1fr 1fr", alignItems: "stretch" } : { display: "flex", flexDirection: col ? "column" : "row" }), ...style }}>{children}</div>
  </FakeWindow>
);

const quiz = [
  // ── Part A: choose the answer ──
  { q: "What does this print?",
    code: `Color a = new Color(10, 20, 30);
Color b = new Color(a.getBlue(), a.getGreen(), a.getRed());
System.out.println(b.getRed() + " " + b.getGreen() + " " + b.getBlue());`,
    options: ["30 20 10", "10 20 30", "30 30 30", "60"],
    answer: 0,
    hints: ["The three numbers of new Color(...) are always red, green, blue. Work out what is handed over for each.",
      "The red of b is a.getBlue(), and the blue part of a is 30."],
    explain: "b gets red = blue of a = 30, green = 20 and blue = red of a = 10. The two outer parts have changed places." },
  { q: "What does this print?",
    code: `int style = Font.PLAIN;
boolean bold = true, italic = false;
if (bold) style = style | Font.BOLD;
if (italic) style = style | Font.ITALIC;
Font f = new Font("Serif", style, 20);
System.out.println(f.isBold() + " " + f.isItalic() + " " + f.isPlain());`,
    options: ["true false false", "true true false", "false false true", "true false true"],
    answer: 0,
    hints: ["style starts as PLAIN (0). Which of the two if statements runs?",
      "Only BOLD is added. A font is plain only when no style at all is set."],
    explain: "bold is true, so BOLD goes in; italic is false, so ITALIC does not. A bold font is not plain. This is how two check boxes choose a style." },
  { q: "What does this print?",
    code: `class Bell implements ActionListener {
    int rings = 0;
    public void actionPerformed(ActionEvent e) { rings++; }
}
// in main:
Bell bell = new Bell();
JButton b = new JButton("Ring");
b.addActionListener(bell);
b.addActionListener(bell);
b.doClick();
b.doClick();
b.doClick();
System.out.println(bell.rings);`,
    options: ["6", "3", "2", "0"],
    answer: 0,
    hints: ["doClick() clicks the button from the program. How many listeners does the button tell at each click?",
      "The same bell signed up twice, so it stands twice in the button's list."],
    explain: "Each click tells every listener in the list, and bell stands there twice: 3 clicks x 2 calls = 6. If a click seems to count double, look for a second addActionListener." },
  { q: "The panel is a grid that is filled row by row. Which row and column does E stand in, and what does this print?",
    code: `JPanel p = new JPanel(new GridLayout(2, 3));
for (String s : new String[] { "A", "B", "C", "D", "E", "F" }) {
    p.add(new JLabel(s));
}
JLabel x = (JLabel) p.getComponent(4);
System.out.println(x.getText() + " " + p.getComponentCount());`,
    options: ["Row 2, column 2. Prints E 6", "Row 2, column 1. Prints D 6", "Row 1, column 3. Prints E 5", "Row 3, column 1. Prints E 6"],
    answer: 0,
    hints: ["GridLayout(2, 3) has 2 rows of 3. Write the six letters into the table, from left to right.",
      "The parts are numbered from 0, like the boxes of an array: 0 is A, 1 is B, and so on."],
    explain: "Row 1 is A B C and row 2 is D E F, so E stands in row 2, column 2. Counting from 0, part 4 is E. The panel holds 6 parts." },
  { q: "This loop works out where to draw three bars that stand on the floor y = 150. What does it print?",
    code: `int[] marks = { 4, 7, 5 };
for (int i = 0; i < marks.length; i++) {
    int h = marks[i] * 10;
    System.out.print((20 + i * 50) + "," + (150 - h) + " ");
}`,
    options: ["20,110 70,80 120,100", "20,40 70,70 120,50", "20,190 70,220 120,200", "0,110 50,80 100,100"],
    answer: 0,
    hints: ["y grows DOWNWARDS on the screen. A bar 40 high that stands on 150 begins at 150 - 40.",
      "The first bar has i = 0: x is 20 + 0. Each next bar stands 50 further to the right."],
    explain: "The heights are 40, 70 and 50, so the tops are 150 - 40 = 110, 80 and 100. The x values are 20, 70 and 120. The tallest bar has the smallest y." },
  { q: "What does this print?",
    code: `JCheckBox box = new JCheckBox("Hosteller");
box.doClick();
box.doClick();
box.doClick();
System.out.println(box.isSelected() + " " + box.getText());`,
    options: ["true Hosteller", "false Hosteller", "3 Hosteller", "true"],
    answer: 0,
    hints: ["A new check box has no tick. What does each click do to it?",
      "Each click turns the tick over: on, off, ..."],
    explain: "The box starts without a tick. Three clicks: on, off, on. So isSelected() is true. getText() is the text beside the box." },
  { q: "What does this print?",
    code: `JTextField a = new JTextField("12");
JTextField b = new JTextField("5");
System.out.println(a.getText() + b.getText());
System.out.println(Integer.parseInt(a.getText()) + Integer.parseInt(b.getText()));`,
    options: ["125\n17", "17\n17", "125\n125", "17\n125"],
    answer: 0,
    hints: ["getText() gives a String, even when the text looks like a number. What does + do with two Strings?",
      "The first line joins two texts. The second line first turns each text into an int."],
    explain: "\"12\" + \"5\" joins the texts: 125. parseInt makes the ints 12 and 5, and + adds them: 17." },
  { q: "What does this print?",
    code: `class Lamp implements ActionListener {
    boolean on = false;
    JButton b = new JButton("Off");
    Lamp() { b.addActionListener(this); }
    public void actionPerformed(ActionEvent e) {
        on = !on;
        b.setText(on ? "On" : "Off");
        System.out.print(b.getText() + " ");
    }
}
// in main:
Lamp lamp = new Lamp();
lamp.b.doClick();
lamp.b.doClick();
lamp.b.doClick();`,
    options: ["On Off On", "Off On Off", "On On On", "Off Off Off"],
    answer: 0,
    hints: ["on = !on turns the value over. It is false at the start.",
      "After the first click on is true, so the text is On. The next click turns it over again."],
    explain: "on goes true, false, true, and the text follows it: On Off On. One boolean and ! are enough for a switch." },
  { q: "A game keeps a box as a Rectangle(x, y, width, height). What does this print?",
    code: `Rectangle box = new Rectangle(50, 40, 30, 30);
System.out.print(box.contains(60, 50) + " ");
box.x = box.x + 40;
System.out.print(box.contains(60, 50) + " ");
System.out.println(box.contains(100, 50));`,
    options: ["true false true", "true true true", "false false true", "true false false"],
    answer: 0,
    hints: ["At first the box covers x from 50 to 80 and y from 40 to 70. Is (60, 50) inside?",
      "After the move x starts at 90, so the box covers x from 90 to 120."],
    explain: "(60, 50) lies in the first box. After moving 40 to the right the box covers x from 90 to 120: 60 is outside, 100 is inside." },
  { q: "The break after LEFT was forgotten. What does this print?",
    code: `int x = 100;
int key = KeyEvent.VK_LEFT;
switch (key) {
    case KeyEvent.VK_LEFT:  x -= 20;
    case KeyEvent.VK_RIGHT: x += 20; break;
    case KeyEvent.VK_UP:    x = 0;
}
System.out.println(x);`,
    options: ["100", "80", "120", "0"],
    answer: 0,
    hints: ["The switch jumps to VK_LEFT and runs x -= 20. What stops it from going on?",
      "Without a break Java falls into the next case and runs x += 20 too, then meets break."],
    explain: "100 - 20 = 80, then it falls through into VK_RIGHT: 80 + 20 = 100. The box never seems to move left. Every key's case needs its own break." },

  // ── Part B: write the program ──
  { q: "Program: Book until it is full",
    program: {
      kind: "write", id: "t5bSeats", gui: true, title: "Book until it is full",
      task: <><Q>a panel shows the label <code>{"Seats left: 3"}</code> and the button <code>{"Book"}</code>. Each click books one seat. When no seat is left the label says <code>{"Full"}</code>, and further clicks change nothing. The window <code>{"Van"}</code> is 300 x 110.</Q></>,
      picture: <Win title="Van" h={46}>Seats left: 3 <FakeButton>Book</FakeButton></Win>,
      starter: `import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    int left = 3;
    JLabel label = new JLabel("Seats left: 3");
    JButton book = new JButton("Book");

    public Main() {
        add(label);
        add(book);
        book.addActionListener(this);
    }

    public void actionPerformed(ActionEvent e) {
        // TODO: one seat less, but never below 0; then "Full" or "Seats left: ..."

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Van");
        frame.add(new Main());
        frame.setSize(300, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["Keep the number in a field: int left = 3; In actionPerformed take one away, but only if left > 0.",
        "After that, one if decides the text: left == 0 gives Full, anything else gives \"Seats left: \" + left."],
      tests: [{ label: "The checker looks at your window", look: `System.out.println("Start: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());
for (int i = 1; i <= 5; i++) { FhT.button(f, "Book").doClick(); System.out.println("Click " + i + ": " + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`, expect: "Start: Seats left: 3\nClick 1: Seats left: 2\nClick 2: Seats left: 1\nClick 3: Full\nClick 4: Full\nClick 5: Full" }],
      solution: `// The listeners and events are in a package of their own: java.awt.event.
import java.awt.event.*;
// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

// Main IS a panel (extends JPanel), and it promises to answer clicks (implements ActionListener).
public class Main extends JPanel implements ActionListener {
    // The number lives in a field, so it is remembered between clicks.
    int left = 3;
    // A label that starts with the text Seats left: 3. It is kept in a field, so that it can be changed later.
    JLabel label = new JLabel("Seats left: 3");
    // A button with the text Book.
    JButton book = new JButton("Book");

    // The constructor: it fills the panel when new Main() is called.
    public Main() {
        // Put label on this panel. The parts stand side by side, in the order they are added.
        add(label);
        // Put book on this panel. The parts stand side by side, in the order they are added.
        add(book);
        // Sign up: book now tells this panel about every click.
        book.addActionListener(this);
    }

    // The method ActionListener asks for. Swing calls it when the user acts; e tells what happened.
    public void actionPerformed(ActionEvent e) {
        // Take a seat only while there is one.
        if (left > 0) left--;
        // Now choose the text for the new number.
        if (left == 0) {
            // The last seat has just gone.
            label.setText("Full");
        } else {
            // Text and number joined with +.
            label.setText("Seats left: " + left);
        }
    }

    public static void main(String[] args) {
        // Make the window. Van is the text in its title bar.
        JFrame frame = new JFrame("Van");
        // Make the panel and put it into the window.
        frame.add(new Main());
        // The window is 300 pixels wide and 110 high.
        frame.setSize(300, 110);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
  { q: "Program: Celsius to Fahrenheit",
    program: {
      kind: "write", id: "t5bTemp", gui: true, title: "Celsius to Fahrenheit",
      task: <><Q>the user types a temperature in Celsius in a text field and clicks <code>{"Convert"}</code>. The label then shows it in Fahrenheit (C x 9 / 5 + 32), for example <code>{"98.6 F"}</code> for 37. If the text is not a number, show <code>{"Type a number"}</code>. The window <code>{"Temperature"}</code> is 340 x 110, and the label starts with <code>{"?"}</code>.</Q></>,
      picture: <Win title="Temperature" h={46}><span style={{ background: "#fff", border: "1px solid #7a8a99", width: 60 }}>37</span><FakeButton>Convert</FakeButton> 98.6 F</Win>,
      starter: `import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    JTextField field = new JTextField(6);
    JButton convert = new JButton("Convert");
    JLabel answer = new JLabel("?");

    public Main() {
        add(field);
        add(convert);
        add(answer);
        convert.addActionListener(this);
    }

    public void actionPerformed(ActionEvent e) {
        // TODO: try: read the number, work out Fahrenheit, show it. catch: "Type a number"

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Temperature");
        frame.add(new Main());
        frame.setSize(340, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["getText() gives a String. Double.parseDouble(field.getText()) turns it into a double, or throws NumberFormatException.",
        "Put the work in a try: double c = ...; double f = c * 9 / 5 + 32; answer.setText(f + \" F\"); and set the other text in catch (NumberFormatException ex)."],
      tests: [{ label: "The checker looks at your window", look: `javax.swing.JTextField t = FhT.find(f, javax.swing.JTextField.class, 1);
for (String s : new String[] { "37", "hot", "0" }) { t.setText(s); FhT.button(f, "Convert").doClick(); System.out.println(s + ": " + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`, expect: "37: 98.6 F\nhot: Type a number\n0: 32.0 F" },
        { hidden: true, label: "Other values", look: `javax.swing.JTextField t = FhT.find(f, javax.swing.JTextField.class, 1);
for (String s : new String[] { "-40", "12.5", "" }) { t.setText(s); FhT.button(f, "Convert").doClick(); System.out.println("[" + s + "]: " + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`, expect: "[-40]: -40.0 F\n[12.5]: 54.5 F\n[]: Type a number", why: "The checker typed other values: a negative number, a decimal number and nothing at all." }],
      requires: [{ re: /catch\s*\(\s*NumberFormatException/, msg: "Catch the NumberFormatException." }],
      solution: `// The listeners and events are in a package of their own: java.awt.event.
import java.awt.event.*;
// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

// Main IS a panel (extends JPanel), and it promises to answer clicks (implements ActionListener).
public class Main extends JPanel implements ActionListener {
    // A text field about 6 letters wide.
    JTextField field = new JTextField(6);
    // A button with the text Convert.
    JButton convert = new JButton("Convert");
    // A label that starts with the text ?. It is kept in a field, so that it can be changed later.
    JLabel answer = new JLabel("?");

    // The constructor: it fills the panel when new Main() is called.
    public Main() {
        // Put field on this panel. The parts stand side by side, in the order they are added.
        add(field);
        // Put convert on this panel. The parts stand side by side, in the order they are added.
        add(convert);
        // Put answer on this panel. The parts stand side by side, in the order they are added.
        add(answer);
        // Sign up: convert now tells this panel about every click.
        convert.addActionListener(this);
    }

    // The method ActionListener asks for. Swing calls it when the user acts; e tells what happened.
    public void actionPerformed(ActionEvent e) {
        // What the user typed may not be a number, so try it.
        try {
            // The field gives text; parseDouble makes a double of it.
            double c = Double.parseDouble(field.getText());
            // c is a double, so nothing is cut off.
            double f = c * 9 / 5 + 32;
            // Joining with + turns the number into text again.
            answer.setText(f + " F");
        // parseDouble jumps here when the text is not a number.
        } catch (NumberFormatException ex) {
            // Tell the user instead of crashing.
            answer.setText("Type a number");
        }
    }

    public static void main(String[] args) {
        // Make the window. Temperature is the text in its title bar.
        JFrame frame = new JFrame("Temperature");
        // Make the panel and put it into the window.
        frame.add(new Main());
        // The window is 340 pixels wide and 110 high.
        frame.setSize(340, 110);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
  { q: "Program: Two teams, one listener",
    program: {
      kind: "write", id: "t5bScore", gui: true, title: "Two teams, one listener",
      task: <><Q>two buttons, <code>{"Red +1"}</code> and <code>{"Blue +1"}</code>, share one listener. The label starts with <code>{"Red 0 - 0 Blue"}</code> and shows the score after every click. The window <code>{"Kabaddi"}</code> is 380 x 110.</Q></>,
      picture: <Win title="Kabaddi" h={46}><FakeButton>Red +1</FakeButton> Red 2 - 1 Blue <FakeButton>Blue +1</FakeButton></Win>,
      starter: `import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    int red, blue;
    JButton redButton = new JButton("Red +1");
    JButton blueButton = new JButton("Blue +1");
    JLabel score = new JLabel("Red 0 - 0 Blue");

    public Main() {
        add(redButton);
        add(score);
        add(blueButton);
        // TODO: sign up with BOTH buttons

    }

    public void actionPerformed(ActionEvent e) {
        // TODO: which button was it? One point for that team, then show the score

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Kabaddi");
        frame.add(new Main());
        frame.setSize(380, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["Two int fields hold the points. The listener must find out which button was clicked: e.getSource().",
        "if (e.getSource() == redButton) red++; else blue++; and then set the text once, for both cases."],
      tests: [{ label: "The checker looks at your window", look: `System.out.println("Start: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());
for (String s : new String[] { "Red +1", "Red +1", "Blue +1", "Red +1" }) { FhT.button(f, s).doClick(); System.out.println(s + ": " + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`, expect: "Start: Red 0 - 0 Blue\nRed +1: Red 1 - 0 Blue\nRed +1: Red 2 - 0 Blue\nBlue +1: Red 2 - 1 Blue\nRed +1: Red 3 - 1 Blue" }],
      requires: [{ re: /getSource|getActionCommand/, msg: "Find out which button was clicked: e.getSource()." }],
      solution: `// The listeners and events are in a package of their own: java.awt.event.
import java.awt.event.*;
// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

// Main IS a panel (extends JPanel), and it promises to answer clicks (implements ActionListener).
public class Main extends JPanel implements ActionListener {
    // The points of the two teams, both 0 at the start.
    int red, blue;
    // A button with the text Red +1.
    JButton redButton = new JButton("Red +1");
    // A button with the text Blue +1.
    JButton blueButton = new JButton("Blue +1");
    // A label that starts with the text Red 0 - 0 Blue. It is kept in a field, so that it can be changed later.
    JLabel score = new JLabel("Red 0 - 0 Blue");

    // The constructor: it fills the panel when new Main() is called.
    public Main() {
        // Put redButton on this panel. The parts stand side by side, in the order they are added.
        add(redButton);
        // Put score on this panel. The parts stand side by side, in the order they are added.
        add(score);
        // Put blueButton on this panel. The parts stand side by side, in the order they are added.
        add(blueButton);
        // Sign up: redButton now tells this panel about every click.
        redButton.addActionListener(this);
        // Sign up: blueButton now tells this panel about every click.
        blueButton.addActionListener(this);
    }

    // The method ActionListener asks for. Swing calls it when the user acts; e tells what happened.
    public void actionPerformed(ActionEvent e) {
        // getSource() is the object that was clicked.
        if (e.getSource() == redButton) {
            // A point for Red.
            red++;
        } else {
            // There are only two buttons, so it was the blue one.
            blue++;
        }
        // One line shows the new score, whoever got the point.
        score.setText("Red " + red + " - " + blue + " Blue");
    }

    public static void main(String[] args) {
        // Make the window. Kabaddi is the text in its title bar.
        JFrame frame = new JFrame("Kabaddi");
        // Make the panel and put it into the window.
        frame.add(new Main());
        // The window is 380 pixels wide and 110 high.
        frame.setSize(380, 110);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
  { q: "Program: Fare from a list",
    program: {
      kind: "write", id: "t5bFare", gui: true, title: "Fare from a list",
      task: <><Q>a combo box offers <code>{"Adyar"}</code>, <code>{"Guindy"}</code> and <code>{"Tambaram"}</code>; the fares are 10, 15 and 25 rupees, kept in an array in the same order. When the user picks a place, the label shows its fare, for example <code>{"Fare: Rs 25"}</code>. At the start it shows <code>{"Fare: Rs 10"}</code>. The window <code>{"Bus Fare"}</code> is 320 x 110.</Q></>,
      picture: <Win title="Bus Fare" h={46}><span style={{ background: "#fff", border: "1px solid #7a8a99", padding: "1px 6px" }}>Tambaram ▾</span> Fare: Rs 25</Win>,
      starter: `import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    String[] places = {"Adyar", "Guindy", "Tambaram"};
    int[] fares = {10, 15, 25};
    JComboBox<String> place = new JComboBox<>(places);
    JLabel fare = new JLabel("Fare: Rs 10");

    public Main() {
        add(place);
        add(fare);
        // TODO: sign up as the listener of the combo box

    }

    public void actionPerformed(ActionEvent e) {
        // TODO: find the number of the chosen item and show its fare

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Bus Fare");
        frame.add(new Main());
        frame.setSize(320, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["Two arrays in the same order: places and fares. getSelectedIndex() tells which item was picked: 0, 1 or 2.",
        "The same number picks the fare: fares[place.getSelectedIndex()]. A JComboBox tells its ActionListener when another item is chosen."],
      tests: [{ label: "The checker looks at your window", look: `javax.swing.JComboBox<?> c = FhT.find(f, javax.swing.JComboBox.class, 1);
System.out.println("Start: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());
for (int i : new int[] { 2, 1, 0 }) { c.setSelectedIndex(i); System.out.println(c.getSelectedItem() + ": " + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`, expect: "Start: Fare: Rs 10\nTambaram: Fare: Rs 25\nGuindy: Fare: Rs 15\nAdyar: Fare: Rs 10" }],
      requires: [{ re: /getSelectedIndex\s*\(\s*\)/, msg: "Use getSelectedIndex() to pick the fare from the array." }],
      solution: `// The listeners and events are in a package of their own: java.awt.event.
import java.awt.event.*;
// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

// Main IS a panel (extends JPanel), and it promises to answer clicks (implements ActionListener).
public class Main extends JPanel implements ActionListener {
    // The names for the list.
    String[] places = {"Adyar", "Guindy", "Tambaram"};
    // The fares in the same order: fares[2] belongs to places[2].
    int[] fares = {10, 15, 25};
    // A drop-down list made from the array of names.
    JComboBox<String> place = new JComboBox<>(places);
    // A label that starts with the text Fare: Rs 10. It is kept in a field, so that it can be changed later.
    JLabel fare = new JLabel("Fare: Rs 10");

    // The constructor: it fills the panel when new Main() is called.
    public Main() {
        // Put place on this panel. The parts stand side by side, in the order they are added.
        add(place);
        // Put fare on this panel. The parts stand side by side, in the order they are added.
        add(fare);
        // Sign up: place now tells this panel about every click.
        place.addActionListener(this);
    }

    // The method ActionListener asks for. Swing calls it when the user acts; e tells what happened.
    public void actionPerformed(ActionEvent e) {
        // 0 for the first item, 1 for the second, and so on.
        int i = place.getSelectedIndex();
        // The same number picks the fare from the second array.
        fare.setText("Fare: Rs " + fares[i]);
    }

    public static void main(String[] args) {
        // Make the window. Bus Fare is the text in its title bar.
        JFrame frame = new JFrame("Bus Fare");
        // Make the panel and put it into the window.
        frame.add(new Main());
        // The window is 320 pixels wide and 110 high.
        frame.setSize(320, 110);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
  { q: "Program: A staircase from a loop",
    program: {
      kind: "write", id: "t5bStairs", gui: true, title: "A staircase from a loop",
      task: <><Q>draw five blue steps with ONE fillRect inside a loop. Every step is 40 wide and stands on the floor y = 180. Step 1 starts at x = 20 and is 30 high, step 2 starts at x = 60 and is 60 high, step 3 starts at x = 100 and is 90 high, and so on. The window <code>{"Stairs"}</code> is 270 x 240.</Q></>,
      picture: <FakeWindow title="Stairs" width={250} height={185}>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: "absolute", left: 20 + i * 40, top: 180 - (i + 1) * 30, width: 40, height: (i + 1) * 30, background: "blue" }} />)}</FakeWindow>,
      starter: `import java.awt.*;
import javax.swing.*;

public class Main extends JPanel {
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        // TODO: blue, then a loop that draws the five steps

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Stairs");
        frame.add(new Main());
        frame.setSize(270, 240);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["With i from 0 to 4: x is 20 + i * 40, and the height h is (i + 1) * 30.",
        "y grows downwards, so a step that stands on 180 begins at 180 - h: g.fillRect(20 + i * 40, 180 - h, 40, h);"],
      tests: [{ label: "The checker looks at your window", look: `javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
for (int i = 0; i < 5; i++) { int x = 40 + i * 40, h = (i + 1) * 30; System.out.println("Step " + (i + 1) + ": in the step " + FhT.pixel(p, x, 185 - h) + ", at the floor " + FhT.pixel(p, x, 175) + ", blue above it: " + FhT.pixel(p, x, 175 - h).equals("blue")); }
System.out.println("Blue under the floor: " + FhT.pixel(p, 100, 185).equals("blue"));`, expect: "Step 1: in the step blue, at the floor blue, blue above it: false\nStep 2: in the step blue, at the floor blue, blue above it: false\nStep 3: in the step blue, at the floor blue, blue above it: false\nStep 4: in the step blue, at the floor blue, blue above it: false\nStep 5: in the step blue, at the floor blue, blue above it: false\nBlue under the floor: false" }],
      requires: [{ re: /\bfor\s*\(|\bwhile\s*\(/, msg: "Use a loop." }],
      forbids: [{ re: /fillRect[\s\S]*fillRect/, msg: "One fillRect inside the loop is enough." }],
      solution: `// java.awt has Color, Font, Graphics and the layout managers. The * brings them all.
import java.awt.*;
// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

// Main IS a panel, so it can be put in a window, and it can replace the panel's own methods.
public class Main extends JPanel {
    // Swing calls this method whenever the panel must be painted, and hands you the brush g.
    public void paintComponent(Graphics g) {
        // First let JPanel paint its own clean background.
        super.paintComponent(g);
        // One colour for all the steps, so set it once, before the loop.
        g.setColor(Color.BLUE);
        // i is 0 for the first step and 4 for the fifth.
        for (int i = 0; i < 5; i++) {
            // 30, 60, 90, 120, 150: each step is 30 higher.
            int h = (i + 1) * 30;
            // The floor is 180, so a step of height h begins h above it.
            g.fillRect(20 + i * 40, 180 - h, 40, h);
        }
    }

    public static void main(String[] args) {
        // Make the window. Stairs is the text in its title bar.
        JFrame frame = new JFrame("Stairs");
        // Make the panel and put it into the window.
        frame.add(new Main());
        // The window is 270 pixels wide and 240 high.
        frame.setSize(270, 240);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
  { q: "Program: A 4 x 4 chess board",
    program: {
      kind: "write", id: "t5bBoard", gui: true, title: "A 4 x 4 chess board",
      task: <><Q>draw a board of 4 rows and 4 columns. Every square is 40 x 40, and the board starts at (20, 20). The first square is black, and the colours change like on a chess board (black, white, black, white; the next row starts with white). Use a loop inside a loop. The window <code>{"Board"}</code> is 220 x 240.</Q></>,
      picture: <FakeWindow title="Board" width={200} height={200}>{Array.from({ length: 16 }, (_, k) => { const r = Math.floor(k / 4), c = k % 4; return <div key={k} style={{ position: "absolute", left: 20 + c * 40, top: 20 + r * 40, width: 40, height: 40, background: (r + c) % 2 ? "#fff" : "#000" }} />; })}</FakeWindow>,
      starter: `import java.awt.*;
import javax.swing.*;

public class Main extends JPanel {
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        // TODO: a loop over the rows, and in it a loop over the columns

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Board");
        frame.add(new Main());
        frame.setSize(220, 240);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["Row r and column c: the square stands at x = 20 + c * 40, y = 20 + r * 40. Columns go to the right, rows go down.",
        "Write down r + c for a few squares: the black ones have an even sum. So: (r + c) % 2 == 0 means black."],
      tests: [{ label: "The checker looks at your window", look: `javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
for (int r = 0; r < 4; r++) { for (int c = 0; c < 4; c++) System.out.print(FhT.pixel(p, 40 + c * 40, 40 + r * 40) + " "); System.out.println(); }`, expect: "black white black white\nwhite black white black\nblack white black white\nwhite black white black" }],
      requires: [{ re: /for\s*\([\s\S]*for\s*\(/, msg: "Use a loop inside a loop." }],
      solution: `// java.awt has Color, Font, Graphics and the layout managers. The * brings them all.
import java.awt.*;
// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

// Main IS a panel, so it can be put in a window, and it can replace the panel's own methods.
public class Main extends JPanel {
    // Swing calls this method whenever the panel must be painted, and hands you the brush g.
    public void paintComponent(Graphics g) {
        // First let JPanel paint its own clean background.
        super.paintComponent(g);
        // Outer loop: one round per row.
        for (int r = 0; r < 4; r++) {
            // Inner loop: the four squares of this row.
            for (int c = 0; c < 4; c++) {
                // The sum r + c is even for every black square.
                if ((r + c) % 2 == 0) {
                    // Even: a black square.
                    g.setColor(Color.BLACK);
                } else {
                    // Odd: a white square.
                    g.setColor(Color.WHITE);
                }
                // The column moves the square to the right, the row moves it down.
                g.fillRect(20 + c * 40, 20 + r * 40, 40, 40);
            }
        }
    }

    public static void main(String[] args) {
        // Make the window. Board is the text in its title bar.
        JFrame frame = new JFrame("Board");
        // Make the panel and put it into the window.
        frame.add(new Main());
        // The window is 220 pixels wide and 240 high.
        frame.setSize(220, 240);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
  { q: "Program: A keypad for a PIN",
    program: {
      kind: "write", id: "t5bPin", gui: true, title: "A keypad for a PIN",
      task: <><Q>make a panel with a GridLayout of 2 rows and 3 columns and fill it with the buttons <code>{"1"}</code> to <code>{"6"}</code> in a loop. They share one listener. The label at the top (NORTH) starts with <code>{"PIN: "}</code>, and every click adds the button's number to its end, so clicks on 4, 1 and 6 show <code>{"PIN: 416"}</code>. The window <code>{"Locker"}</code> is 260 x 180.</Q></>,
      picture: <Win title="Locker" h={110} grid3><span style={{ gridColumn: "1 / 4" }}>PIN: 416</span>{["1", "2", "3", "4", "5", "6"].map((n) => <FakeButton key={n}>{n}</FakeButton>)}</Win>,
      starter: `import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    JLabel label = new JLabel("PIN: ");

    public Main() {
        setLayout(new BorderLayout());
        add(label, BorderLayout.NORTH);
        JPanel keys = new JPanel(new GridLayout(2, 3));
        // TODO: a loop: make the buttons 1 to 6, sign up with each, add each to keys

        add(keys, BorderLayout.CENTER);
    }

    public void actionPerformed(ActionEvent e) {
        // TODO: add the text of the clicked button to the end of the label

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Locker");
        frame.add(new Main());
        frame.setSize(260, 180);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["In the loop: JButton b = new JButton(\"\" + i); b.addActionListener(this); keys.add(b); The \"\" + turns the number into text.",
        "In actionPerformed: e.getActionCommand() is the text of the clicked button. label.setText(label.getText() + e.getActionCommand());"],
      tests: [{ label: "The checker looks at your window", look: `System.out.println("[" + FhT.find(f, javax.swing.JLabel.class, 1).getText() + "]");
javax.swing.JButton one = FhT.button(f, "1");
System.out.println(FhT.layout(one.getParent()) + ", " + one.getParent().getComponentCount() + " buttons");
for (String s : new String[] { "4", "1", "6", "6" }) { FhT.button(f, s).doClick(); System.out.println(FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`, expect: "[PIN: ]\nGridLayout 2 x 3, 6 buttons\nPIN: 4\nPIN: 41\nPIN: 416\nPIN: 4166" }],
      requires: [{ re: /\bfor\s*\(|\bwhile\s*\(/, msg: "Make the six buttons in a loop." }],
      solution: `// java.awt has Color, Font, Graphics and the layout managers. The * brings them all.
import java.awt.*;
// The listeners and events are in a package of their own: java.awt.event.
import java.awt.event.*;
// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

// Main IS a panel (extends JPanel), and it promises to answer clicks (implements ActionListener).
public class Main extends JPanel implements ActionListener {
    // A label that starts with the text PIN: . It is kept in a field, so that it can be changed later.
    JLabel label = new JLabel("PIN: ");

    // The constructor: it fills the panel when new Main() is called.
    public Main() {
        // This panel gets a top (NORTH) and a middle (CENTER).
        setLayout(new BorderLayout());
        // The label goes to the top.
        add(label, BorderLayout.NORTH);
        // An inner panel for the keys: 2 rows, 3 columns.
        JPanel keys = new JPanel(new GridLayout(2, 3));
        // One round per button.
        for (int i = 1; i <= 6; i++) {
            // "" + i turns the int into a String for the button.
            JButton b = new JButton("" + i);
            // All six buttons get the same listener.
            b.addActionListener(this);
            // The grid fills up row by row.
            keys.add(b);
        }
        // The keys take the space that is left.
        add(keys, BorderLayout.CENTER);
    }

    // The method ActionListener asks for. Swing calls it when the user acts; e tells what happened.
    public void actionPerformed(ActionEvent e) {
        // The old text, and behind it the text of the clicked button.
        label.setText(label.getText() + e.getActionCommand());
    }

    public static void main(String[] args) {
        // Make the window. Locker is the text in its title bar.
        JFrame frame = new JFrame("Locker");
        // Make the panel and put it into the window.
        frame.add(new Main());
        // The window is 260 pixels wide and 180 high.
        frame.setSize(260, 180);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
  { q: "Program: The box follows the mouse",
    program: {
      kind: "write", id: "t5bBox", gui: true, title: "The box follows the mouse",
      task: <><Q>a green square, 40 x 40, starts with its top left corner at (20, 20). When the mouse is pressed anywhere on the panel, the square jumps there, with its CENTRE at the mouse. The window <code>{"Follow Me"}</code> is 320 x 240.</Q></>,
      picture: <FakeWindow title="Follow Me" width={280} height={130}><div style={{ position: "absolute", left: 20, top: 20, width: 40, height: 40, background: "#0f0" }} /></FakeWindow>,
      starter: `import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel {
    int x = 20, y = 20;

    class Follow extends MouseAdapter {
        public void mousePressed(MouseEvent e) {
            // TODO: move the square so that its centre is at the mouse, and ask for a new picture

        }
    }

    public Main() {
        // TODO: sign up a new Follow as the mouse listener

    }

    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.GREEN);
        // TODO: draw the square at x, y

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Follow Me");
        frame.add(new Main());
        frame.setSize(320, 240);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["The fields x and y say where the square is. The listener changes them, and paintComponent draws what they say.",
        "The centre is 20 right of the corner and 20 below it, so x = e.getX() - 20; and y = e.getY() - 20; and then repaint();"],
      tests: [{ label: "The checker looks at your window", look: `javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
System.out.println("Start: at 40, 40 " + FhT.pixel(p, 40, 40));
FhT.click(p, 150, 100);
System.out.println("Click at 150, 100: centre " + FhT.pixel(p, 150, 100) + ", corner " + FhT.pixel(p, 132, 82) + ", old place green: " + FhT.pixel(p, 40, 40).equals("green"));
FhT.click(p, 200, 60);
System.out.println("Click at 200, 60: centre " + FhT.pixel(p, 200, 60) + ", corner " + FhT.pixel(p, 218, 78) + ", outside green: " + FhT.pixel(p, 223, 60).equals("green"));`, expect: "Start: at 40, 40 green\nClick at 150, 100: centre green, corner green, old place green: false\nClick at 200, 60: centre green, corner green, outside green: false" }],
      requires: [{ re: /repaint\s*\(\s*\)/, msg: "After changing x and y, ask for a new picture: repaint();" }],
      solution: `// java.awt has Color, Font, Graphics and the layout managers. The * brings them all.
import java.awt.*;
// The listeners and events are in a package of their own: java.awt.event.
import java.awt.event.*;
// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

// Main IS a panel, so it can be put in a window, and it can replace the panel's own methods.
public class Main extends JPanel {
    // The corner of the square: the drawing depends on these two fields.
    int x = 20, y = 20;

    // A MouseAdapter has all the mouse methods, empty: write only the one you want.
    class Follow extends MouseAdapter {
        // Runs as soon as a mouse button goes down on the panel.
        public void mousePressed(MouseEvent e) {
            // Half of 40 to the left of the mouse.
            x = e.getX() - 20;
            // Half of 40 above the mouse.
            y = e.getY() - 20;
            // Without this line the old picture stays on the screen.
            repaint();
        }
    }

    // The constructor: it fills the panel when new Main() is called.
    public Main() {
        // The panel hears its own mouse events through a Follow object.
        addMouseListener(new Follow());
    }

    // Swing calls this method whenever the panel must be painted, and hands you the brush g.
    public void paintComponent(Graphics g) {
        // First let JPanel paint its own clean background.
        super.paintComponent(g);
        // Everything drawn from here on is green.
        g.setColor(Color.GREEN);
        // Draw where the fields say, not at a fixed place.
        g.fillRect(x, y, 40, 40);
    }

    public static void main(String[] args) {
        // Make the window. Follow Me is the text in its title bar.
        JFrame frame = new JFrame("Follow Me");
        // Make the panel and put it into the window.
        frame.add(new Main());
        // The window is 320 pixels wide and 240 high.
        frame.setSize(320, 240);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
  { q: "Program: Volume with the arrow keys",
    program: {
      kind: "write", id: "t5bVolume", gui: true, title: "Volume with the arrow keys",
      task: <><Q>a panel shows the volume as a red bar at (20, 40), 30 high and <code>{"volume * 20"}</code> wide. The volume starts at 5. The UP key makes it 1 louder and the DOWN key 1 softer, but it never goes above 10 or below 0. Other keys do nothing. The window <code>{"Volume"}</code> is 300 x 150.</Q></>,
      picture: <FakeWindow title="Volume" width={270} height={95}><div style={{ position: "absolute", left: 20, top: 40, width: 100, height: 30, background: "red" }} /></FakeWindow>,
      starter: `import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel {
    int volume = 5;

    class Keys extends KeyAdapter {
        public void keyPressed(KeyEvent e) {
            // TODO: UP: one louder, at most 10. DOWN: one softer, at least 0. Then a new picture

        }
    }

    public Main() {
        // TODO: make the panel able to get key presses, and add a new Keys as its key listener

    }

    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.RED);
        g.fillRect(20, 40, volume * 20, 30);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Volume");
        frame.add(new Main());
        frame.setSize(300, 150);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["In keyPressed look at e.getKeyCode(). KeyEvent.VK_UP and KeyEvent.VK_DOWN are the two arrow keys.",
        "Check the limit in the same if: if (key == KeyEvent.VK_UP && volume < 10) volume++; The same for DOWN with volume > 0. Then repaint();"],
      tests: [{ label: "The checker looks at your window", look: `javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
int up = java.awt.event.KeyEvent.VK_UP, down = java.awt.event.KeyEvent.VK_DOWN;
int[][] plan = { { up, 0 }, { up, 1 }, { down, 3 }, { java.awt.event.KeyEvent.VK_A, 2 }, { up, 9 }, { down, 12 } };
String[] name = { "Start", "UP once", "DOWN 3 times", "A twice", "UP 9 times", "DOWN 12 times" };
for (int k = 0; k < plan.length; k++) {
for (int i = 0; i < plan[k][1]; i++) FhT.key(p, plan[k][0]);
int w = 0; while (w < 12 && FhT.pixel(p, 30 + w * 20, 55).equals("red")) w++;
System.out.println(name[k] + ": the bar is " + w * 20 + " wide");
}`, expect: "Start: the bar is 100 wide\nUP once: the bar is 120 wide\nDOWN 3 times: the bar is 60 wide\nA twice: the bar is 60 wide\nUP 9 times: the bar is 200 wide\nDOWN 12 times: the bar is 0 wide" }],
      requires: [{ re: /repaint\s*\(\s*\)/, msg: "After the change, call repaint();" }, { re: /setFocusable\s*\(\s*true\s*\)/, msg: "A panel gets key presses only after setFocusable(true)." }],
      solution: `// java.awt has Color, Font, Graphics and the layout managers. The * brings them all.
import java.awt.*;
// The listeners and events are in a package of their own: java.awt.event.
import java.awt.event.*;
// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

// Main IS a panel, so it can be put in a window, and it can replace the panel's own methods.
public class Main extends JPanel {
    // The bar is drawn from this number.
    int volume = 5;

    // A KeyAdapter: write only the key method you need.
    class Keys extends KeyAdapter {
        // Runs each time a key goes down.
        public void keyPressed(KeyEvent e) {
            // Every key has a number; KeyEvent has names for them.
            int key = e.getKeyCode();
            // Louder, but only while it is below 10.
            if (key == KeyEvent.VK_UP && volume < 10) volume++;
            // Softer, but only while it is above 0.
            if (key == KeyEvent.VK_DOWN && volume > 0) volume--;
            // Ask Swing to paint the panel again.
            repaint();
        }
    }

    // The constructor: it fills the panel when new Main() is called.
    public Main() {
        // Key presses go to the part that has the focus; a panel must be allowed to have it.
        setFocusable(true);
        // Sign up for the keys.
        addKeyListener(new Keys());
    }

    // Swing calls this method whenever the panel must be painted, and hands you the brush g.
    public void paintComponent(Graphics g) {
        // First let JPanel paint its own clean background.
        super.paintComponent(g);
        // Everything drawn from here on is red.
        g.setColor(Color.RED);
        // 20 pixels for each step of the volume.
        g.fillRect(20, 40, volume * 20, 30);
    }

    public static void main(String[] args) {
        // Make the window. Volume is the text in its title bar.
        JFrame frame = new JFrame("Volume");
        // Make the panel and put it into the window.
        frame.add(new Main());
        // The window is 300 pixels wide and 150 high.
        frame.setSize(300, 150);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
  { q: "Program: The snack bill",
    program: {
      kind: "write", id: "t5bCanteen", gui: true, title: "The snack bill",
      task: <><Q>three check boxes, <code>{"Vada 15"}</code>, <code>{"Tea 10"}</code> and <code>{"Cake 40"}</code>, share one listener. The label always shows the bill for the boxes that are ticked, starting with <code>{"Bill: Rs 0"}</code>. A bill of Rs 50 or more gets Rs 5 off. Work the bill out from the beginning at every click. The window <code>{"Snacks"}</code> is 400 x 110.</Q></>,
      picture: <Win title="Snacks" h={46}>☑ Vada 15&nbsp; ☐ Tea 10&nbsp; ☑ Cake 40&nbsp; Bill: Rs 50</Win>,
      starter: `import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    JCheckBox vada = new JCheckBox("Vada 15");
    JCheckBox tea = new JCheckBox("Tea 10");
    JCheckBox cake = new JCheckBox("Cake 40");
    JLabel label = new JLabel("Bill: Rs 0");

    public Main() {
        add(vada);
        add(tea);
        add(cake);
        add(label);
        // TODO: sign up with all three boxes

    }

    public void actionPerformed(ActionEvent e) {
        // TODO: start at 0, add the price of every ticked box, take 5 off from 50 up, show the bill

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Snacks");
        frame.add(new Main());
        frame.setSize(400, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["In actionPerformed start with int bill = 0; and then ask each box in turn: if (vada.isSelected()) bill += 15;",
        "Three separate ifs (no else): any mix of boxes may be ticked. After them: if (bill >= 50) bill -= 5; and set the text."],
      tests: [{ label: "The checker looks at your window", look: `System.out.println("Start: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());
for (int i : new int[] { 1, 3, 2, 3, 1 }) { javax.swing.JCheckBox b = FhT.find(f, javax.swing.JCheckBox.class, i); b.doClick(); System.out.println(b.getText() + (b.isSelected() ? " on: " : " off: ") + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`, expect: "Start: Bill: Rs 0\nVada 15 on: Bill: Rs 15\nCake 40 on: Bill: Rs 50\nTea 10 on: Bill: Rs 60\nCake 40 off: Bill: Rs 25\nVada 15 off: Bill: Rs 10" }],
      requires: [{ re: /isSelected[\s\S]*isSelected[\s\S]*isSelected/, msg: "Ask every check box with isSelected()." }],
      solution: `// The listeners and events are in a package of their own: java.awt.event.
import java.awt.event.*;
// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

// Main IS a panel (extends JPanel), and it promises to answer clicks (implements ActionListener).
public class Main extends JPanel implements ActionListener {
    // A check box with the text Vada 15. It starts without a tick.
    JCheckBox vada = new JCheckBox("Vada 15");
    // A check box with the text Tea 10. It starts without a tick.
    JCheckBox tea = new JCheckBox("Tea 10");
    // A check box with the text Cake 40. It starts without a tick.
    JCheckBox cake = new JCheckBox("Cake 40");
    // A label that starts with the text Bill: Rs 0. It is kept in a field, so that it can be changed later.
    JLabel label = new JLabel("Bill: Rs 0");

    // The constructor: it fills the panel when new Main() is called.
    public Main() {
        // Put vada on this panel. The parts stand side by side, in the order they are added.
        add(vada);
        // Put tea on this panel. The parts stand side by side, in the order they are added.
        add(tea);
        // Put cake on this panel. The parts stand side by side, in the order they are added.
        add(cake);
        // Put label on this panel. The parts stand side by side, in the order they are added.
        add(label);
        // Sign up: vada now tells this panel about every click.
        vada.addActionListener(this);
        // Sign up: tea now tells this panel about every click.
        tea.addActionListener(this);
        // Sign up: cake now tells this panel about every click.
        cake.addActionListener(this);
    }

    // The method ActionListener asks for. Swing calls it when the user acts; e tells what happened.
    public void actionPerformed(ActionEvent e) {
        // A fresh start at every click, so nothing is counted twice.
        int bill = 0;
        // Three separate ifs: any mix of boxes may be ticked.
        if (vada.isSelected()) bill += 15;
        // Tea adds its own price.
        if (tea.isSelected()) bill += 10;
        // And the cake.
        if (cake.isSelected()) bill += 40;
        // The offer looks at the full bill, so it comes last.
        if (bill >= 50) bill -= 5;
        // Show the new bill.
        label.setText("Bill: Rs " + bill);
    }

    public static void main(String[] args) {
        // Make the window. Snacks is the text in its title bar.
        JFrame frame = new JFrame("Snacks");
        // Make the panel and put it into the window.
        frame.add(new Main());
        // The window is 400 pixels wide and 110 high.
        frame.setSize(400, 110);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
];

export default function UnitT5A_2(props) {
  return (
    <AssignmentShell {...props} unitId="UnitT5A_2" crumb="UNIT V › ASSIGNMENT 2" title="Assignment 2: Logic and Coding"
      about="Syllabus Unit V (Module 13): trace what clicks, colours and drawings do, then write ten programs that react: a booking button, a converter, a scoreboard, a fare list, drawings from loops, a keypad, the mouse, the keys and a snack bill."
      minutes={120} quiz={quiz} />
  );
}

// For selfTest (every model program passes) and the answer-key check.
export const QUESTIONS = quiz;
export const EXERCISES = Object.fromEntries(quiz.filter((x) => x.program).map((x) => [x.program.id, x.program]));
