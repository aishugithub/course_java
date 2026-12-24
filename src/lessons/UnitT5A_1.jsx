// Unit V, Assignment 1: Java syntax (syllabus Unit V: Module 13).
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
  { q: "Which line lets a program use JFrame, JLabel, JButton and the other Swing parts?",
    options: ["import javax.swing.*;", "import java.swing.*;", "import swing.*;", "import java.awt.JFrame;"],
    answer: 0,
    hints: ["Swing is an extension of Java, and its package name shows it: there is an extra letter after java.",
      "The package is javax.swing. The * brings in every class of that package."],
    explain: "Swing lives in javax.swing (with an x). java.awt holds fonts, colours, layouts and events, but not JFrame." },
  { q: "Which line makes a window with Fees in its title bar?",
    options: ["JFrame f = new JFrame(\"Fees\");", "JFrame f = JFrame(\"Fees\");", "JFrame f = new Frame(\"Fees\");", "JFrame f = new JFrame(Fees);"],
    answer: 0,
    hints: ["A window is an object, so it is made with new. Its class is JFrame, with a J.",
      "The title is a String, so it stands in double quotes inside the brackets."],
    explain: "new JFrame(\"Fees\") calls the constructor that takes the title. Without new it is not an object creation, Frame is another class, and Fees without quotes would be a variable." },
  { q: "The frame is ready. Which line makes it appear on the screen?",
    options: ["frame.setVisible(true);", "frame.setVisible();", "frame.visible = true;", "frame.setVisible(\"true\");"],
    answer: 0,
    hints: ["It is a setter: set + what you want to change. What kind of value answers the question visible or not?",
      "The method takes a boolean: true or false, without quotes."],
    explain: "setVisible needs a boolean. A JFrame starts invisible, so without setVisible(true) the user sees nothing." },
  { q: "Which line makes a Serif font of size 24 that is bold AND italic?",
    options: ["new Font(\"Serif\", Font.BOLD | Font.ITALIC, 24)", "new Font(\"Serif\", Font.BOLD, Font.ITALIC, 24)", "new Font(Font.BOLD | Font.ITALIC, \"Serif\", 24)", "new Font(\"Serif\", \"BOLD ITALIC\", 24)"],
    answer: 0,
    hints: ["The constructor takes exactly three values: name, style, size, in that order.",
      "Two styles must be joined into ONE int. The sign for that is a single upright bar: |"],
    explain: "Font.BOLD | Font.ITALIC is 1 | 2 = 3, one int that means both. The constructor has three parameters: a String, an int for the style and an int for the size." },
  { q: "Which line makes the TEXT of a label blue?",
    options: ["label.setForeground(Color.BLUE);", "label.setColor(Color.BLUE);", "label.setForeground(\"blue\");", "label.setTextColor(Color.BLUE);"],
    answer: 0,
    hints: ["Swing speaks of two colours: the one in front (the text) and the one behind it.",
      "setBackground is the colour behind. The value must be a Color object, not a String."],
    explain: "The foreground is the text, the background is what lies behind it. setColor belongs to Graphics, and a String is not a Color." },
  { q: "Which line gives a panel a table of 3 rows and 2 columns?",
    options: ["panel.setLayout(new GridLayout(3, 2));", "panel.setLayout(new GridLayout(2, 3));", "panel.setLayout(GridLayout(3, 2));", "panel.setGrid(3, 2);"],
    answer: 0,
    hints: ["A layout manager is an object too, so new is needed. It is handed to the panel with setLayout.",
      "GridLayout takes the rows first, then the columns."],
    explain: "GridLayout(rows, columns): 3, 2. GridLayout(2, 3) compiles, but it is 2 rows of 3. There is no setGrid method." },
  { q: "Which line puts the button along the bottom edge of the frame?",
    options: ["frame.add(button, BorderLayout.SOUTH);", "frame.add(button, BorderLayout.BOTTOM);", "frame.add(BorderLayout.SOUTH, button, 1);", "frame.add(button, SOUTH);"],
    answer: 0,
    hints: ["A frame uses BorderLayout, which names its places like the directions on a map.",
      "The bottom of a map is south. SOUTH is a constant of the class BorderLayout, so the class name stands in front of it."],
    explain: "The five places are NORTH, SOUTH, EAST, WEST and CENTER, written BorderLayout.SOUTH and so on. There is no BOTTOM." },
  { q: "You extend JPanel to draw on it. Which method header is right?",
    options: ["public void paintComponent(Graphics g)", "public void paintComponent()", "void paintComponent(Graphics g)", "public int paintComponent(Graphics g)"],
    answer: 0,
    hints: ["You replace (override) a method of JPanel, so the name, the parameter and the return type must match.",
      "Swing hands you the brush: a Graphics object. An overriding method may not be less visible than the parent's, so nothing in front of void is not allowed here."],
    explain: "paintComponent takes a Graphics and returns nothing. Without the parameter it is a different method that Swing never calls. Without an access word it would be weaker than JPanel's protected, which is an error." },
  { q: "A class implements ActionListener. Which method must it have?",
    options: ["public void actionPerformed(ActionEvent e)", "public void actionPerformed()", "public void onClick(ActionEvent e)", "void actionPerformed(ActionEvent e)"],
    answer: 0,
    hints: ["ActionListener is an interface with one method. Its name says that an action has been performed.",
      "Methods that keep an interface's promise must be public, and this one is given the event."],
    explain: "public void actionPerformed(ActionEvent e). Any other name or parameter list leaves the promise unkept, and without public it is weaker than the interface's method." },
  { q: "The class Main implements ActionListener and has a JButton called save. Which line in its constructor makes Main hear the clicks on save?",
    options: ["save.addActionListener(this);", "this.addActionListener(save);", "addActionListener(save, this);", "save.actionPerformed(this);"],
    answer: 0,
    hints: ["The listener signs up with the source of the event. Which of the two is the source?",
      "The button is the source, so the method is called on the button. The listener is this very object: this."],
    explain: "The source keeps the list of its listeners, so you call save.addActionListener(...) and hand over the listener, this. Main itself has no addActionListener method." },

  // ── Part B: write the program ──
  { q: "Program: The hostel office window",
    program: {
      kind: "write", id: "t5aOffice", gui: true, title: "The hostel office window",
      task: <><Q>make a window with the title <code>{"Hostel Office"}</code>, 320 wide and 150 high, that shows the label <code>{"Open from 8 to 6"}</code>. The program must end when the window is closed (EXIT_ON_CLOSE).</Q></>,
      picture: <Win title="Hostel Office" h={70}>Open from 8 to 6</Win>,
      starter: `import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        // TODO: make the window, add the label, set size and close operation, show it

    }
}`,
      hints: ["Four steps: make the JFrame with its title, add a new JLabel(\"Open from 8 to 6\"), set the size and the close operation, and show it.",
        "JFrame frame = new JFrame(\"Hostel Office\"); then frame.add(...), frame.setSize(320, 150), frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE) and frame.setVisible(true)."],
      tests: [{ label: "The checker looks at your window", look: `System.out.println("Title: " + f.getTitle());
System.out.println("Size: " + f.getWidth() + " x " + f.getHeight());
System.out.println("Label: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());`, expect: "Title: Hostel Office\nSize: 320 x 150\nLabel: Open from 8 to 6" }],
      requires: [{ re: /EXIT_ON_CLOSE/, msg: "Set the close operation: JFrame.EXIT_ON_CLOSE." }],
      solution: `// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        // Make the window object. The text in quotes is its title.
        JFrame frame = new JFrame("Hostel Office");
        // A JLabel shows text the user cannot change. Put it in the frame.
        frame.add(new JLabel("Open from 8 to 6"));
        // The window is 320 pixels wide and 150 high.
        frame.setSize(320, 150);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
  { q: "Program: Bus pass: three parts on a panel",
    program: {
      kind: "write", id: "t5aPass", gui: true, title: "Bus pass: three parts on a panel",
      task: <><Q>make the window <code>{"Bus Pass"}</code> (360 x 120). On a JPanel put the label <code>{"Route 5C"}</code>, the label <code>{"Valid till June"}</code> and the button <code>{"Renew"}</code>, in this order.</Q></>,
      picture: <Win title="Bus Pass" h={46}>Route 5C&nbsp; Valid till June <FakeButton>Renew</FakeButton></Win>,
      starter: `import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Bus Pass");
        // TODO: make a panel, add the two labels and the button, add the panel to the frame

        frame.setSize(360, 120);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["A frame shows only one part in its centre, so collect the three parts on a JPanel first: panel.add(...) three times.",
        "JPanel panel = new JPanel(); panel.add(new JLabel(\"Route 5C\")); ... panel.add(new JButton(\"Renew\")); and then frame.add(panel);"],
      tests: [{ label: "The checker looks at your window", look: `System.out.println("Title: " + f.getTitle());
System.out.println("Size: " + f.getWidth() + " x " + f.getHeight());
FhT.describe(f.getContentPane(), "");`, expect: "Title: Bus Pass\nSize: 360 x 120\nBorderLayout\n  CENTER: JPanel\n    FlowLayout\n      JLabel [Route 5C]\n      JLabel [Valid till June]\n      JButton [Renew]" }],
      requires: [{ re: /new\s+JPanel\s*\(/, msg: "Put the three parts on a JPanel." }],
      solution: `// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        // Make the window. Bus Pass is the text in its title bar.
        JFrame frame = new JFrame("Bus Pass");
        // A panel is a tray that holds several parts, side by side.
        JPanel panel = new JPanel();
        // The first part added stands first.
        panel.add(new JLabel("Route 5C"));
        // The second label comes to its right.
        panel.add(new JLabel("Valid till June"));
        // A button is added in the same way.
        panel.add(new JButton("Renew"));
        // Now put the whole tray into the window.
        frame.add(panel);
        // The window is 360 pixels wide and 120 high.
        frame.setSize(360, 120);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
  { q: "Program: Science Fair banner",
    program: {
      kind: "write", id: "t5aFair", gui: true, title: "Science Fair banner",
      task: <><Q>make the window <code>{"Banner"}</code> (420 x 140) with the label <code>{"Science Fair 2027"}</code>, written in the font Serif, bold and italic, size 34.</Q></>,
      picture: <Win title="Banner" h={64}><span style={{ fontFamily: "serif", fontStyle: "italic", fontSize: 28 }}>Science Fair 2027</span></Win>,
      starter: `import java.awt.Font;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Banner");
        // TODO: make the label, make the font, give the font to the label, add the label

        frame.setSize(420, 140);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["Font needs an import from java.awt. Make it with new Font(name, style, size).",
        "Two styles are joined with |: new Font(\"Serif\", Font.BOLD | Font.ITALIC, 34). Making the font is not enough: hand it to the label with setFont."],
      tests: [{ label: "The checker looks at your window", look: `System.out.println("Title: " + f.getTitle());
System.out.println("Label: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());
System.out.println("Font: " + FhT.font(FhT.find(f, javax.swing.JLabel.class, 1).getFont()));`, expect: "Title: Banner\nLabel: Science Fair 2027\nFont: Serif bold italic 34" }],
      requires: [{ re: /setFont\s*\(/, msg: "Give the font to the label with setFont." }],
      solution: `// Font lives in the package java.awt.
import java.awt.Font;
// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        // Make the window. Banner is the text in its title bar.
        JFrame frame = new JFrame("Banner");
        // Keep the label in a variable: we want to change its font.
        JLabel text = new JLabel("Science Fair 2027");
        // Name, style, size. The | joins bold and italic into one style.
        Font fancy = new Font("Serif", Font.BOLD | Font.ITALIC, 34);
        // The label uses the font only after this line.
        text.setFont(fancy);
        // Put the finished label into the window.
        frame.add(text);
        // The window is 420 pixels wide and 140 high.
        frame.setSize(420, 140);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
  { q: "Program: The exit sign",
    program: {
      kind: "write", id: "t5aExit", gui: true, title: "The exit sign",
      task: <><Q>make the window <code>{"Sign"}</code> (240 x 120) with a label <code>{"EXIT"}</code>: white text on a red background.</Q></>,
      picture: <Win title="Sign" h={56} style={{ background: "red", color: "#fff" }}>EXIT</Win>,
      starter: `import java.awt.Color;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Sign");
        JLabel sign = new JLabel("EXIT", JLabel.CENTER);
        // TODO: white text, red background, and make the label paint its background

        frame.add(sign);
        frame.setSize(240, 120);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["The text colour is set with setForeground, the colour behind it with setBackground.",
        "A JLabel is transparent, so its background stays invisible until you call setOpaque(true)."],
      tests: [{ label: "The checker looks at your window", look: `System.out.println("Text: " + FhT.find(f, javax.swing.JLabel.class, 1).getText() + ", " + FhT.colour(FhT.find(f, javax.swing.JLabel.class, 1).getForeground()));
System.out.println("Behind: " + FhT.colour(FhT.find(f, javax.swing.JLabel.class, 1).getBackground()));
System.out.println("Background is painted: " + FhT.find(f, javax.swing.JLabel.class, 1).isOpaque());`, expect: "Text: EXIT, white\nBehind: red\nBackground is painted: true" }],
      solution: `// Color lives in the package java.awt.
import java.awt.Color;
// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        // Make the window. Sign is the text in its title bar.
        JFrame frame = new JFrame("Sign");
        // A label with its text in the middle.
        JLabel sign = new JLabel("EXIT", JLabel.CENTER);
        // Foreground: the colour of the text.
        sign.setForeground(Color.WHITE);
        // Background: the colour behind the text.
        sign.setBackground(Color.RED);
        // A label is see-through until you make it opaque.
        sign.setOpaque(true);
        // Put sign into the window.
        frame.add(sign);
        // The window is 240 pixels wide and 120 high.
        frame.setSize(240, 120);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
  { q: "Program: A colour turned grey",
    program: {
      kind: "write", id: "t5aGrey", title: "A colour turned grey",
      task: <><Q>read the red, green and blue parts of a colour (0 to 255) and turn the colour into a grey: each part of the grey is the average of the three (whole number). Ask with <code>{"Red: "}</code>, <code>{"Green: "}</code> and <code>{"Blue: "}</code>. Make two Color objects, and print the first as <code>{"Colour: 200 100 30"}</code> and the grey as <code>{"Grey: 110 110 110"}</code>, using the getters of the Color objects. No window is needed.</Q></>,
      hints: ["Make the colour with new Color(r, g, b). Its parts come back with getRed(), getGreen() and getBlue().",
        "int avg = (r + g + b) / 3; Color grey = new Color(avg, avg, avg); A colour with three equal parts is a grey."],
      tests: [{ inputs: ["200","100","30"], expect: "Red: 200\nGreen: 100\nBlue: 30\nColour: 200 100 30\nGrey: 110 110 110" },
        { inputs: ["255","255","255"], expect: "Red: 255\nGreen: 255\nBlue: 255\nColour: 255 255 255\nGrey: 255 255 255", hidden: true, why: "White stays white: 255 each." },
        { inputs: ["0","0","10"], expect: "Red: 0\nGreen: 0\nBlue: 10\nColour: 0 0 10\nGrey: 3 3 3", hidden: true, why: "The average is a whole number: 10 / 3 is 3." }],
      requires: [{ re: /new\s+Color\s*\([\s\S]*new\s+Color\s*\(/, msg: "Make two Color objects with new Color(...)." }, { re: /getRed\s*\(\s*\)/, msg: "Ask the Color object for its red part with getRed()." }],
      solution: `// Color lives in the package java.awt.
import java.awt.Color;
import java.util.Scanner;

public class Main {
    // Prints a label and the three parts of any colour.
    static void show(String name, Color c) {
        // The getters give the parts back as ints.
        System.out.println(name + ": " + c.getRed() + " " + c.getGreen() + " " + c.getBlue());
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Red: ");
        int r = sc.nextInt();
        System.out.print("Green: ");
        int g = sc.nextInt();
        System.out.print("Blue: ");
        int b = sc.nextInt();
        // Mix the colour from its three parts.
        Color first = new Color(r, g, b);
        // int / int: a whole number, as a colour part must be.
        int avg = (r + g + b) / 3;
        // Three equal parts always give a grey.
        Color grey = new Color(avg, avg, avg);
        // Call the method for the first colour...
        show("Colour", first);
        // ...and again for the grey.
        show("Grey", grey);
    }
}`,
    } },
  { q: "Program: A form in a grid",
    program: {
      kind: "write", id: "t5aForm", gui: true, title: "A form in a grid",
      task: <><Q>make the window <code>{"New Student"}</code> (340 x 160) with a panel that has a GridLayout of 3 rows and 2 columns: the label <code>{"Name:"}</code> and a text field, the label <code>{"Register no:"}</code> and a text field, the button <code>{"Save"}</code> and the button <code>{"Clear"}</code>.</Q></>,
      picture: <Win title="New Student" h={90} grid>{["Name:", "", "Register no:", ""].map((t, i) => <span key={i} style={t ? {} : { background: "#fff", border: "1px solid #7a8a99" }}>{t}</span>)}<FakeButton>Save</FakeButton><FakeButton>Clear</FakeButton></Win>,
      starter: `import java.awt.GridLayout;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("New Student");
        // TODO: make the panel with a 3 x 2 grid and add its six parts, row by row

        frame.add(form);
        frame.setSize(340, 160);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["new JPanel(new GridLayout(3, 2)) makes the panel with its layout. A grid is filled row by row, from left to right.",
        "Add six parts in reading order: label, field, label, field, button, button. An empty text field is new JTextField()."],
      tests: [{ label: "The checker looks at your window", look: `System.out.println("Title: " + f.getTitle());
FhT.describe(f.getContentPane(), "");`, expect: "Title: New Student\nBorderLayout\n  CENTER: JPanel\n    GridLayout 3 x 2\n      JLabel [Name:]\n      JTextField []\n      JLabel [Register no:]\n      JTextField []\n      JButton [Save]\n      JButton [Clear]" }],
      solution: `// GridLayout lives in the package java.awt.
import java.awt.GridLayout;
// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        // Make the window. New Student is the text in its title bar.
        JFrame frame = new JFrame("New Student");
        // A panel whose parts stand in 3 rows and 2 columns, all the same size.
        JPanel form = new JPanel(new GridLayout(3, 2));
        // Row 1, left.
        form.add(new JLabel("Name:"));
        // Row 1, right: a box the user can type in.
        form.add(new JTextField());
        // Row 2, left: the grid moves to the next row by itself.
        form.add(new JLabel("Register no:"));
        // Row 2, right.
        form.add(new JTextField());
        // Row 3, left.
        form.add(new JButton("Save"));
        // Row 3, right.
        form.add(new JButton("Clear"));
        // Put form into the window.
        frame.add(form);
        // The window is 340 pixels wide and 160 high.
        frame.setSize(340, 160);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
  { q: "Program: A music player with borders",
    program: {
      kind: "write", id: "t5aPlayer", gui: true, title: "A music player with borders",
      task: <><Q>make the window <code>{"Player"}</code> (360 x 180): the label <code>{"Now playing"}</code> at the top (NORTH), the label <code>{"Vande Mataram"}</code> in the middle (CENTER), and at the bottom (SOUTH) a panel with the buttons <code>{"Back"}</code>, <code>{"Play"}</code> and <code>{"Next"}</code>.</Q></>,
      picture: <Win title="Player" h={110} col><span>Now playing</span><span>Vande Mataram</span><span style={{ display: "flex", gap: 6 }}><FakeButton>Back</FakeButton><FakeButton>Play</FakeButton><FakeButton>Next</FakeButton></span></Win>,
      starter: `import java.awt.BorderLayout;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Player");
        // TODO: a panel with the three buttons, then the three parts of the frame

        frame.setSize(360, 180);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["A frame already has a BorderLayout: frame.add(part, BorderLayout.NORTH). Each place holds ONE part.",
        "Three buttons in one place: put them on a JPanel first, then add the panel at BorderLayout.SOUTH."],
      tests: [{ label: "The checker looks at your window", look: `System.out.println("Title: " + f.getTitle());
FhT.describe(f.getContentPane(), "");`, expect: "Title: Player\nBorderLayout\n  NORTH: JLabel [Now playing]\n  CENTER: JLabel [Vande Mataram]\n  SOUTH: JPanel\n    FlowLayout\n      JButton [Back]\n      JButton [Play]\n      JButton [Next]" }],
      solution: `// BorderLayout lives in the package java.awt.
import java.awt.BorderLayout;
// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        // Make the window. Player is the text in its title bar.
        JFrame frame = new JFrame("Player");
        // SOUTH can hold only one part, so the buttons go on a panel first.
        JPanel buttons = new JPanel();
        // The usual layout of a panel sets them side by side.
        buttons.add(new JButton("Back"));
        // The middle button.
        buttons.add(new JButton("Play"));
        // The last button.
        buttons.add(new JButton("Next"));
        // NORTH: the top edge of the window.
        frame.add(new JLabel("Now playing"), BorderLayout.NORTH);
        // CENTER: the middle, which gets all the space that is left.
        frame.add(new JLabel("Vande Mataram"), BorderLayout.CENTER);
        // SOUTH: the bottom edge. The panel brings its three buttons along.
        frame.add(buttons, BorderLayout.SOUTH);
        // The window is 360 pixels wide and 180 high.
        frame.setSize(360, 180);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
  { q: "Program: Draw a No Entry sign",
    program: {
      kind: "write", id: "t5aNoEntry", gui: true, title: "Draw a No Entry sign",
      task: <><Q>on a panel, draw a filled red circle whose box starts at (60, 20) and is 120 wide and 120 high. On it draw a filled white bar that starts at (80, 70), 80 wide and 20 high. Then write <code>{"NO ENTRY"}</code> in black at (90, 165). The window <code>{"Road Sign"}</code> is 260 x 230.</Q></>,
      picture: <FakeWindow title="Road Sign" width={250} height={180}><div style={{ position: "absolute", left: 60, top: 20, width: 120, height: 120, borderRadius: "50%", background: "red" }} /><div style={{ position: "absolute", left: 80, top: 70, width: 80, height: 20, background: "#fff" }} /><div style={{ position: "absolute", left: 90, top: 152, fontSize: 12 }}>NO ENTRY</div></FakeWindow>,
      starter: `import java.awt.*;
import javax.swing.*;

public class Main extends JPanel {
    // TODO: override paintComponent: red circle, white bar, black text


    public static void main(String[] args) {
        JFrame frame = new JFrame("Road Sign");
        frame.add(new Main());
        frame.setSize(260, 230);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["Override paintComponent(Graphics g). Choose a colour with g.setColor, then draw with g.fillOval and g.fillRect.",
        "The four numbers are x, y, width, height. The circle must come first: what is drawn later lies on top."],
      tests: [{ label: "The checker looks at your window", look: `javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
int[][] at = { { 120, 40 }, { 70, 80 }, { 120, 80 }, { 85, 72 }, { 120, 130 }, { 62, 22 } };
String[] name = { "Above the bar", "Left of the bar", "Middle of the bar", "Corner of the bar", "Below the bar", "Corner of the circle's box is red" };
for (int i = 0; i < 5; i++) System.out.println(name[i] + ": " + FhT.pixel(p, at[i][0], at[i][1]));
System.out.println(name[5] + ": " + FhT.pixel(p, 62, 22).equals("red"));`, expect: "Above the bar: red\nLeft of the bar: red\nMiddle of the bar: white\nCorner of the bar: white\nBelow the bar: red\nCorner of the circle's box is red: false" }],
      requires: [{ re: /super\s*\.\s*paintComponent\s*\(/, msg: "Start with super.paintComponent(g);" }, { re: /drawString\s*\(\s*"NO ENTRY"\s*,\s*90\s*,\s*165\s*\)/, msg: "Write the text with g.drawString(\"NO ENTRY\", 90, 165);" }],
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
        // Dip the brush in red.
        g.setColor(Color.RED);
        // x, y, width, height of the box round the circle. Equal width and height: a circle.
        g.fillOval(60, 20, 120, 120);
        // Change to white for the bar.
        g.setColor(Color.WHITE);
        // The bar is drawn after the circle, so it lies on top of it.
        g.fillRect(80, 70, 80, 20);
        // Black for the text.
        g.setColor(Color.BLACK);
        // For text the point is the left end of the line the letters stand on.
        g.drawString("NO ENTRY", 90, 165);
    }

    public static void main(String[] args) {
        // Make the window. Road Sign is the text in its title bar.
        JFrame frame = new JFrame("Road Sign");
        // Make the panel and put it into the window.
        frame.add(new Main());
        // The window is 260 pixels wide and 230 high.
        frame.setSize(260, 230);
        // End the program when the user closes the window.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // A window is invisible at first. Show it last, when everything is in place.
        frame.setVisible(true);
    }
}`,
    } },
  { q: "Program: A button that greets",
    program: {
      kind: "write", id: "t5aGreet", gui: true, title: "A button that greets",
      task: <><Q>a panel shows the label <code>{"Press the button"}</code> and the button <code>{"Greet"}</code>. When the button is clicked, the label changes to <code>{"Good morning!"}</code>. The window <code>{"Greeter"}</code> is 320 x 110.</Q></>,
      picture: <Win title="Greeter" h={46}>Press the button <FakeButton>Greet</FakeButton></Win>,
      starter: `import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    JLabel label = new JLabel("Press the button");
    JButton greet = new JButton("Greet");

    public Main() {
        // TODO: add the label and the button, and sign up as the button's listener

    }

    // TODO: write actionPerformed: it changes the text of the label


    public static void main(String[] args) {
        JFrame frame = new JFrame("Greeter");
        frame.add(new Main());
        frame.setSize(320, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["Main implements ActionListener, so it needs public void actionPerformed(ActionEvent e). In it, change the text with label.setText(...).",
        "The button must know its listener. In the constructor: greet.addActionListener(this);"],
      tests: [{ label: "The checker looks at your window", look: `System.out.println("Before: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());
FhT.button(f, "Greet").doClick();
System.out.println("After a click: " + FhT.find(f, javax.swing.JLabel.class, 1).getText());`, expect: "Before: Press the button\nAfter a click: Good morning!" }],
      requires: [{ re: /implements\s+ActionListener/, msg: "Main must implement ActionListener." }],
      solution: `// The listeners and events are in a package of their own: java.awt.event.
import java.awt.event.*;
// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

// Main IS a panel (extends JPanel), and it promises to answer clicks (implements ActionListener).
public class Main extends JPanel implements ActionListener {
    // Fields, because the constructor and actionPerformed both use them.
    JLabel label = new JLabel("Press the button");
    // The source of the event.
    JButton greet = new JButton("Greet");

    // The constructor: it fills the panel when new Main() is called.
    public Main() {
        // Put label on this panel. The parts stand side by side, in the order they are added.
        add(label);
        // Put greet on this panel. The parts stand side by side, in the order they are added.
        add(greet);
        // Sign up: this panel wants to hear the clicks on the button.
        greet.addActionListener(this);
    }

    // The method ActionListener asks for. Swing calls it when the user acts; e tells what happened.
    public void actionPerformed(ActionEvent e) {
        // Runs at every click: put the new text on the label.
        label.setText("Good morning!");
    }

    public static void main(String[] args) {
        // Make the window. Greeter is the text in its title bar.
        JFrame frame = new JFrame("Greeter");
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
  { q: "Program: Do you agree?",
    program: {
      kind: "write", id: "t5aTerms", gui: true, title: "Do you agree?",
      task: <><Q>a panel shows the check box <code>{"I agree"}</code> and the label <code>{"Please tick the box"}</code>. When the box is ticked, the label says <code>{"Thank you"}</code>. When the tick is removed, it says <code>{"Please tick the box"}</code> again. The window <code>{"Library Rules"}</code> is 340 x 110.</Q></>,
      picture: <Win title="Library Rules" h={46}>☑ I agree&nbsp; Thank you</Win>,
      starter: `import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    JCheckBox agree = new JCheckBox("I agree");
    JLabel label = new JLabel("Please tick the box");

    public Main() {
        add(agree);
        add(label);
        // TODO: sign up as the listener of the check box

    }

    public void actionPerformed(ActionEvent e) {
        // TODO: ticked: "Thank you". Not ticked: "Please tick the box"

    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Library Rules");
        frame.add(new Main());
        frame.setSize(340, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,
      hints: ["A JCheckBox tells its ActionListener when the tick changes, just like a button.",
        "In actionPerformed ask the box itself: if (agree.isSelected()) ... else ... It gives true when the tick is there."],
      tests: [{ label: "The checker looks at your window", look: `javax.swing.JCheckBox b = FhT.find(f, javax.swing.JCheckBox.class, 1);
System.out.println(FhT.text(b) + " " + FhT.find(f, javax.swing.JLabel.class, 1).getText());
for (int i = 1; i <= 3; i++) { b.doClick(); System.out.println("Click " + i + ": " + FhT.find(f, javax.swing.JLabel.class, 1).getText()); }`, expect: "JCheckBox [I agree] Please tick the box\nClick 1: Thank you\nClick 2: Please tick the box\nClick 3: Thank you" }],
      requires: [{ re: /isSelected\s*\(\s*\)/, msg: "Ask the check box with isSelected()." }],
      solution: `// The listeners and events are in a package of their own: java.awt.event.
import java.awt.event.*;
// The Swing parts (JFrame, JLabel, JButton and so on) live in javax.swing, with an x.
import javax.swing.*;

// Main IS a panel (extends JPanel), and it promises to answer clicks (implements ActionListener).
public class Main extends JPanel implements ActionListener {
    // A box the user can tick, with its text beside it.
    JCheckBox agree = new JCheckBox("I agree");
    // The answer to the user appears here.
    JLabel label = new JLabel("Please tick the box");

    // The constructor: it fills the panel when new Main() is called.
    public Main() {
        // Put agree on this panel. The parts stand side by side, in the order they are added.
        add(agree);
        // Put label on this panel. The parts stand side by side, in the order they are added.
        add(label);
        // The box tells this panel whenever the tick changes.
        agree.addActionListener(this);
    }

    // The method ActionListener asks for. Swing calls it when the user acts; e tells what happened.
    public void actionPerformed(ActionEvent e) {
        // isSelected() is true when the tick is there.
        if (agree.isSelected()) {
            // Ticked just now.
            label.setText("Thank you");
        } else {
            // The tick was taken away again.
            label.setText("Please tick the box");
        }
    }

    public static void main(String[] args) {
        // Make the window. Library Rules is the text in its title bar.
        JFrame frame = new JFrame("Library Rules");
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
];

export default function UnitT5A_1(props) {
  return (
    <AssignmentShell {...props} unitId="UnitT5A_1" crumb="UNIT V › ASSIGNMENT 1" title="Assignment 1: Java Syntax"
      about="Syllabus Unit V (Module 13): frames, labels and panels, fonts, colours, shapes, layout managers and listeners. Choose the right Java, then write ten small programs. The checker opens your window, looks at it and clicks in it."
      minutes={60} quiz={quiz} />
  );
}

// For selfTest (every model program passes) and the answer-key check.
export const QUESTIONS = quiz;
export const EXERCISES = Object.fromEntries(quiz.filter((x) => x.program).map((x) => [x.program.id, x.program]));
