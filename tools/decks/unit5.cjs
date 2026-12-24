// Unit V deck: GUI (sessions 38 to 45), for other teachers. The programs are in unit5-programs.cjs, their pictures in unit5/.
// Build: see build.cjs. Check: node tools/decks/run-programs.cjs unit5 (console programs) and
// node tools/decks/shoot-windows.cjs unit5 (compiles every window program, works it, and takes the pictures again).
const fs = require("fs"), path = require("path");
const { parts } = require("./kit.cjs");
const { P, W } = require("./unit5-programs.cjs");

// The lines inside main(), without the class around them
const inside = (src) => { const l = src.split("\n"), a = l.findIndex((x) => /static void main/.test(x)); return l.slice(a + 1, -2).map((x) => x.replace(/^ {8}/, "")).join("\n"); };
// From a line that matches `from` up to (not including) a line that matches `to`
const cut = (src, from, to) => { const l = src.split("\n"), a = l.findIndex((x) => from.test(x)), b = to ? l.findIndex((x, i) => i > a && to.test(x)) : l.length; return l.slice(a, b).join("\n").trimEnd(); };
const noMain = (src) => cut(src, /./, /public static void main/) + "\n    // main opens the frame\n}";
const noImports = (src) => src.replace(/^(import .*\n)+\n/, "");

function build(kit) {
  const { C, titleSlide } = kit;
  const GREEN = "2F7D55", RED = "B23B2C";
  const slide = (o) => {
    const s = kit.slide(o);
    // A screenshot, w inches wide. Returns the y of its bottom edge.
    s.win = (name, x, y, w, alt) => {
      const file = path.join(__dirname, "unit5", name + ".png"), b = fs.readFileSync(file);
      const h = w * b.readUInt32BE(20) / b.readUInt32BE(16);
      if (y + h > 7.0) kit.warnings.push(`slide ${kit.count()}: picture ${name} ends at ${(y + h).toFixed(2)}`);
      s.raw.addImage({ path: file, x, y, w, h, altText: alt || `Screenshot of the window made by the program (${name})` });
      return y + h;
    };
    s.cap = (x, y, w, t, color = C.grey) => s.text(x, y, w, 0.28, t, { fontSize: 12, bold: true, color, align: "center" });
    return s;
  };
  const m = (t) => ({ text: t, mono: true });
  let s;

  titleSlide({ unit: "UNIT V", title: "GUI Programming:\nWindows that answer",
    info: "Object Oriented Programming with Java (CSE23CT105)  •  Sessions 38 to 45  •  CO5",
    topics: "Frames, fonts, colours and shapes, layout managers, event handling",
    chips: ["WITH SPEAKER NOTES", "CONCEPTS + CODE + ACTIVITIES"],
    code: "button.add\n ActionListener\n  (this);\n\n// Click!",
    notes: `Purpose: this deck is for teachers taking syllabus Unit V (sessions 38 to 45 of the course plan).

How each topic is built: a real-life analogy, a code slide with a picture of the window it opens, and a predict-the-output or activity slide (activities come from the course plan's teaching notes). The notes give the answers, the board work and a hands-on lab task.

The pictures are real screenshots of the programs on the slides. They were taken on Linux, so the title bar looks a little different on Windows; the inside of the window is the same.

All programs use Swing (javax.swing) with the fonts, colours, layouts and events of java.awt. Course outcome: CO5, develop GUI based Java applications.` });

  s = slide({ title: "Unit V roadmap: sessions 38 to 45", tag: "START HERE", notes:
`The syllabus line for Unit V: Frames, Fonts, Colors and Shapes, Layout Managers, Event Handling.

Suggested pacing: about 5 or 6 slides in each 50-minute session, leaving 15 to 20 minutes for the computer. This unit is learnt by doing: open every program live, then change one number and let the class say what will happen.

Project-based learning: the course plan starts the mini GUI application in session 38 and ends with a team demonstration in session 45. Form teams of three now. Each session adds one thing to the team's window: a frame, a font, colours, a drawing, a layout, events.` });
  const road = (x, head, color, items) => {
    s.head(x, 1.3, 5.75, head, color);
    items.forEach(([n, t, w, c], i) => {
      const y = 1.9 + i * 0.72;
      s.card(x, y, 5.75, 0.6); s.num(x + 0.14, y + 0.1, n, c || color);
      s.text(x + 0.68, y + 0.16, 3.6, 0.3, t, { fontSize: 14, bold: true, color: C.navy });
      s.text(x + 4.05, y + 0.19, 1.55, 0.25, w, { fontSize: 10.5, color: C.grey, align: "right" });
    });
  };
  road(0.6, "PART A  •  WHAT THE USER SEES", C.blue, [[1, "Frames and components", "S38"], [2, "Fonts", "S39"], [3, "Colours", "S40"], [4, "Shapes", "S40-41"], [5, "Layout managers", "S42-43"]]);
  road(7.0, "PART B  •  WHAT THE USER DOES", C.purple, [[6, "Buttons and text fields", "S44"], [7, "Mouse and keys", "S45"], ["★", "Case: the canteen poll", "S45", C.yellow], ["★", "Mini GUI project and demo", "S38 to S45", C.yellow], ["?", "Likely exam questions", "Revision", C.coral]]);
  s.text(0.6, 5.85, 12, 0.35, "Part A: build a window and make it look right. Part B: make it answer.", { fontSize: 14, italic: true, color: C.grey });

  s = slide({ title: "Recap: four old ideas do all the work", tag: "RECAP", notes:
`Ask (3 min): 'What does a child class do with extends?' (it gets everything the parent has). 'Who decides which overridden method runs?' (the object). 'What does a class promise when it implements an interface?' (to have the interface's methods).

Point at the cards: nothing in this unit needs new Java grammar. extends JPanel, override paintComponent, implements ActionListener, catch NumberFormatException: all of it is known. New are only the names of ready-made classes.` });
  s.lead("GUI programs need no new grammar. They use what you know, on ready-made classes.");
  [["INHERITANCE", C.blue, "A child class gets all that its parent has.", "class Main extends JPanel", "our own drawing panel   S41"],
    ["OVERRIDING", C.purple, "The object's own version of a method runs.", "void paintComponent(Graphics g)", "Java calls it, our version draws   S41"],
    ["INTERFACE", C.coral, "A class promises to have certain methods.", "implements ActionListener", "our object can be told about clicks   S44"],
    ["EXCEPTION HANDLING", C.green, "A problem need not stop the program.", "catch (NumberFormatException ex)", "the user types five, not 5   S44"]].forEach(([h, c, a, code, b], i) => {
    const x = i % 2 ? 6.8 : 0.6, y = i < 2 ? 1.85 : 4.05;
    s.card(x, y, 5.95, 2.0); s.head(x + 0.25, y + 0.18, 2.3, h, c);
    s.text(x + 0.25, y + 0.66, 5.45, 0.3, a, { fontSize: 14 });
    s.text(x + 0.25, y + 1.03, 5.45, 0.3, code, { fontSize: 13, bold: true, fontFace: "Consolas" });
    s.text(x + 0.25, y + 1.46, 5.45, 0.3, "→ " + b, { fontSize: 13, bold: true, color: c });
  });
  s.key(6.25, "New in Unit V: the classes of java.awt and javax.swing, and a program that waits for the user.");

  // ======== S38 frames
  s = slide({ title: "Why windows? The console asks, a window waits", tag: "S38  •  FRAMES", notes:
`Ask first: 'When did you last type your name into a black screen to book a film ticket?' Every app they use has a graphical user interface, GUI for short.

Analogy: a console program is an oral exam: the examiner asks question 1, then 2, in a fixed order. A window is a shop counter: everything is laid out, and the customer decides what to touch first.

Definition for the notebook: a GUI (graphical user interface) lets the user work with a program through windows, buttons, text boxes and pictures instead of typed commands.

Draw attention to the last line of each card: the big change is who is in charge. It returns in session 44 as event handling.` });
  s.lead("The same job, two programs. Which one would you give to your grandmother?");
  s.card(0.6, 1.8, 5.95, 3.95); s.head(0.85, 2.0, 5.45, "CONSOLE: THE PROGRAM IS IN CHARGE", C.coral);
  s.code(0.85, 2.5, 5.45, `Name: Asha
Hostel student (y/n): yes
Please type y or n
Hostel student (y/n): y
Year (1 or 2): 1
Joined.`);
  s.text(0.85, 4.55, 5.45, 0.95, "One question at a time, in the program's order. A wrong answer means starting the question again.", { fontSize: 14, bold: true, color: "C9493A" });
  s.card(6.8, 1.8, 5.95, 3.95); s.head(7.05, 2.0, 5.45, "WINDOW: THE USER IS IN CHARGE", C.green);
  s.win("parts", 7.85, 2.48, 3.75, "A window with a name field, a tick box, a list and a button");
  s.text(7.05, 4.75, 5.45, 0.75, "Everything is in view. The user fills it in any order and clicks Join when ready.", { fontSize: 14, bold: true, color: GREEN });
  s.key(5.95, "Analogy: an oral exam (question after question) and a shop counter (the customer chooses).");
  s.sub(6.4, "GUI, graphical user interface: windows, buttons, text boxes and pictures instead of typed commands.");

  s = slide({ title: "Your first window", tag: "S38  •  CODE", notes:
`Type it live and run it. Then run it again with the last line removed: nothing appears. Put it back.

Line by line: new JFrame(title) makes a window in memory, hidden. add puts a component into it. setSize gives width and height in pixels, title bar included. setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE) ends the program when the user clicks the X; without it the X only hides the window and the program goes on running. setVisible(true) shows it, and comes last, when everything is inside.

Analogy: a stage. The set is built behind the curtain; setVisible(true) raises the curtain.

Hands-on (5 min): change the title to your name, the size to 500 by 100, and the text of the label.` });
  s.code(0.6, 1.3, 6.35, W.hello.src);
  s.win("hello", 7.45, 1.35, 4.4, "A window with the title My First Window and the text Hello, window!");
  s.list(7.2, 3.95, 5.55, 2.12, "IN WORDS", C.blue, [["JFrame:", "the window, with a title bar and a border."], ["add:", "put a component into it."], ["setVisible(true):", "raise the curtain. It comes last."]]);
  s.key(6.15, "Make the frame, add the parts, set the size and the close button, show it.");
  s.sub(6.55, "A frame is made hidden. Without setVisible(true) the program runs and shows nothing.");

  s = slide({ title: "Activity: leave one line out", tag: "S38  •  THINK-PAIR-SHARE", notes:
`Run it (6 min): cover the second column. Read out the line that is left out; pairs write what the user would see. Then uncover row by row, or better, delete the line and run.

None of these is a compile error. The compiler checks grammar, not looks, so the students have to find such mistakes with their eyes. That is new for them in this unit.

Row 3: the window is so small that only the title bar shows, usually in the top left corner of the screen. pack() is an alternative to setSize: it makes the window just big enough for its parts.` });
  s.table(0.6, 1.3, [4.9, 4.25, 3.0], [["This line is left out", "What the user sees", "Compile error?"],
    [m("frame.setVisible(true);"), "Nothing at all.", { text: "No", bold: true, color: RED }],
    [m("frame.add(text);"), "An empty grey window.", { text: "No", bold: true, color: RED }],
    [m("frame.setSize(300, 160);"), "A tiny window: only a title bar.", { text: "No", bold: true, color: RED }],
    [m("frame.setDefaultCloseOperation(...);"), "Looks right, but the program runs on after the X.", { text: "No", bold: true, color: RED }],
    [m("import javax.swing.*;"), "No window: it does not compile.", { text: "Yes", bold: true, color: GREEN }]], { rowH: 0.6, size: 13 });
  s.list(0.6, 5.15, 12.15, 1.15, "WHY IT MATTERS", C.navy, ["The compiler checks grammar, not looks. In GUI work, run the program and look at it after every few lines."]);
  s.key(6.45, "A window that never appears: look for setVisible(true) first.");

  s = slide({ title: "AWT and Swing: look for the J", tag: "S38  •  COMPARE", notes:
`Java has two sets of GUI classes. AWT (Abstract Window Toolkit, 1996) borrows each button from the operating system, so a program looks different on every computer. Swing (1998) is built on top of AWT and draws its own components in Java.

We use Swing for everything the user sees, and AWT for its helpers: Font, Color, Graphics, the layout managers and the events. That is why most programs start with both imports.

'Differentiate AWT and Swing' is in the question bank: this table is the answer.

If a student asks about JavaFX: a newer toolkit that is no longer part of the JDK and must be downloaded. The ideas of this unit (frame, layout, event) are the same there.` });
  s.table(0.6, 1.3, [2.55, 4.75, 4.85], [["Point", "AWT", "Swing"], ["Package", m("java.awt"), m("javax.swing")], ["Component names", m("Frame, Button, Label"), m("JFrame, JButton, JLabel")],
    ["Drawn by", "The operating system (heavyweight)", "Java itself (lightweight)"], ["Look", "Different on each system", "The same on every system"], ["Components", "Few, simple", "Many: tables, trees, tabs, tool tips"], ["Close button (X)", "You must write the code", m("setDefaultCloseOperation(...)")]], { rowH: 0.48, size: 13 });
  s.card(0.6, 4.9, 12.15, 1.35);
  s.head(0.85, 5.08, 2.6, "WE USE BOTH", C.green);
  s.code(3.75, 5.02, 8.75, `import java.awt.*;       // Font, Color, Graphics, layout managers
import javax.swing.*;    // JFrame, JPanel, JLabel, JButton ...
import java.awt.event.*; // events: from session 44`, { size: 13 });
  s.key(6.45, "Swing for the parts you see, AWT for fonts, colours, layouts and events.");

  s = slide({ title: "Components, and a tray to carry them", tag: "S38  •  COMPONENTS", notes:
`Analogy: a component is a dish, a panel is the tray, the frame is the table. You put dishes on the tray and the tray on the table.

A container is a component that can hold other components: JFrame and JPanel. A panel can hold panels, which is how real windows are arranged (session 43).

Go through the parts in the picture and let students name the class for each: JLabel, JTextField(10) (about 10 letters wide), JCheckBox, JComboBox with an array of Strings, JButton.

The parts sit side by side and move to a second row by themselves. Who decides that? The panel's layout manager: session 42.

Hands-on (8 min): add a second check box and a third year. Teams: sketch the first window of your project on paper and name the class of every part.` });
  s.code(0.6, 1.3, 6.2, inside(W.parts.src), { h: 3.65 });
  s.win("parts", 7.45, 1.3, 4.6, "A window with a label, text field, check box, combo box and button");
  s.table(7.05, 4.05, [2.0, 3.7], [["Class", "For"], [m("JLabel"), "Text to read"], [m("JTextField"), "One line to type in"], [m("JCheckBox"), "Yes or no"], [m("JComboBox"), "One choice from a list"], [m("JButton"), "Do it now"]], { rowH: 0.34, size: 12 });
  // tree
  s.box(2.85, 5.15, 1.7, 0.36, "JFrame", C.blue); s.line(3.7, 5.51, 3.7, 5.64, C.grey, { arrow: false }); s.box(2.85, 5.64, 1.7, 0.36, "JPanel", C.purple);
  ["JLabel", "JTextField", "JCheckBox", "JComboBox", "JButton"].forEach((t, i) => { const x = 0.6 + i * 1.25; s.line(3.7, 6.0, x + 0.6, 6.17, C.grey, { arrow: false }); s.box(x, 6.17, 1.2, 0.34, t, C.green, { size: 10 }); });
  s.key(6.6, "Components go on a panel, the panel goes on the frame.", C.blue, { x: 0.6, h: 0.35 });

  s = slide({ title: "A window class of your own", tag: "S38  •  CODE", notes:
`Two styles are common, and students will meet both. Style 1: make a JFrame in main and work on it. Style 2, here: a class that IS-A JFrame, and its constructor builds the window. Then one new Main() is one complete window.

super("Ticket Counter") hands the title to JFrame's constructor, exactly like super(name) in Unit II.

Inside the class, add, setSize and setDefaultCloseOperation need no 'frame.' in front: the object is the frame.

Predict (cover the Answer card): in main, write new Main() twice, each followed by setVisible(true). How many windows? Two, one on top of the other: every new makes a new object. They overlap exactly, so drag one aside. And if setVisible is called twice on one object? Still one window.

Hands-on: give the constructor a String parameter for the title and open two windows with different titles.` });
  s.code(0.6, 1.3, 6.3, W.counter1.src);
  s.win("counter1", 7.45, 1.3, 4.5, "A window with the title Ticket Counter, a label and a button");
  s.card(7.2, 3.6, 5.55, 2.55); s.head(7.45, 3.78, 5.05, "PREDICT: HOW MANY WINDOWS?", C.purple);
  s.code(7.45, 4.25, 5.05, `new Main().setVisible(true);
new Main().setVisible(true);`);
  s.out(7.45, 5.08, 5.05, "Answer", "Two, one exactly on top\nof the other.");
  s.text(7.45, 5.78, 5.05, 0.3, "Every new makes a new object, so a new window.", { fontSize: 13 });
  s.key(6.3, "extends JFrame: the object IS the window, and its constructor builds it.");

  // ======== S39 fonts
  s = slide({ title: "A Font answers three questions", tag: "S39  •  FONTS", notes:
`Analogy: ordering a shirt: which cut, plain or striped, what size. One order form with three fields; new Font(name, style, size) is that form.

Java 5 steps on the board: name (a String), style (an int constant of the class Font), size (an int, in points). Then setFont: until a component wears it, a Font is only a description.

Common mistake: swapping style and size. Both are ints, so the compiler says nothing. The next activity slide shows the result.

Hands-on (5 min): write your college's name in SansSerif italic, size 30.` });
  s.lead("Which letters? Which style? How big?");
  [["NAME", "\"Serif\"", "the shape of the letters", C.blue], ["STYLE", "Font.BOLD", "plain, bold, italic", C.purple], ["SIZE", "36", "in points: bigger number, bigger letters", C.green]].forEach(([h, a, b, c], i) => {
    const x = 0.6 + i * 4.13; s.card(x, 1.8, 3.9, 1.45); s.head(x + 0.25, 1.97, 3.4, h, c);
    s.text(x + 0.25, 2.42, 3.4, 0.32, a, { fontSize: 16, bold: true, fontFace: "Consolas", align: "center" }); s.text(x + 0.1, 2.83, 3.7, 0.3, b, { fontSize: 13, color: C.grey, align: "center" });
  });
  s.code(0.6, 3.5, 7.0, inside(W.poster.src), { h: 2.4 });
  s.win("poster", 8.05, 3.5, 4.7, "A window with the words College Day in large bold letters");
  s.key(6.1, "new Font(name, style, size), then setFont.");
  s.sub(6.5, "Analogy: a tailor's order form with three fields: cut, pattern, size.");

  s = slide({ title: "Font names that work on every computer", tag: "S39  •  FONTS", notes:
`Ask: 'You use a fancy font from your laptop. Your friend's computer doesn't have it. What happens?' No error: Java quietly uses another font (Dialog), and the window looks wrong.

So use logical names. Serif, SansSerif, Monospaced (also Dialog and DialogInput) exist everywhere: Java maps each to a real font of that computer. The letters look a little different from machine to machine, but the kind stays the same.

Serif: small feet on the letters, like a newspaper. SansSerif: sans is French for 'without', so no feet. Monospaced: every letter has the same width, so columns line up, as in code.

To see all fonts of a computer: GraphicsEnvironment.getLocalGraphicsEnvironment().getAvailableFontFamilyNames().` });
  s.code(0.6, 1.3, 6.5, inside(W.names.src), { h: 2.65 });
  s.win("names", 7.45, 1.3, 5.2, "Three lines in Serif, SansSerif and Monospaced");
  s.table(0.6, 4.2, [2.2, 4.0, 3.2, 2.75], [["Logical name", "Looks like", "Good for", "Everywhere?"], [m("Serif"), "Letters with small feet", "Headings, long text", { text: "Yes", bold: true, color: GREEN }], [m("SansSerif"), "Plain strokes, no feet", "Buttons, notices", { text: "Yes", bold: true, color: GREEN }], [m("Monospaced"), "All letters equally wide", "Code, tables", { text: "Yes", bold: true, color: GREEN }], [m("Bookman Old Style"), "A real font", "Only if it is installed", { text: "No", bold: true, color: RED }]], { rowH: 0.4, size: 13 });
  s.key(6.4, "A missing font is no error: Java quietly uses another one. Prefer the logical names.");

  s = slide({ title: "Bold AND italic: two styles in one int", tag: "S39  •  PREDICT", notes:
`Predict-and-run (6 min): cover the Answer strip.

The styles are ints: PLAIN is 0, BOLD is 1, ITALIC is 2. The bitwise OR of Unit I joins them: 01 | 10 = 11, which is 3. So BOLD | ITALIC is one int that says both.

Why not +? BOLD + ITALIC is also 3, but BOLD + BOLD is 2, which is italic. With |, adding a style twice does no harm: that is why programs with tick boxes use |.

Spot the bug: size and style are swapped. new Font("SansSerif", 28, Font.BOLD) compiles, because both are ints. It asks for size 1 (the value of Font.BOLD). The text is in the window, 1 point high.

Lab: this is the heart of the experiment on fonts and colours. Start with int style = Font.PLAIN; and OR in each style whose box is ticked.` });
  s.code(0.6, 1.3, 6.9, inside(P.fontInts.src));
  s.out(0.6, 2.75, 6.9, "Answer", P.fontInts.out);
  s.table(0.6, 3.95, [2.6, 1.6, 2.7], [["Style", "int", "In bits"], [m("Font.PLAIN"), "0", m("00")], [m("Font.BOLD"), "1", m("01")], [m("Font.ITALIC"), "2", m("10")], [m("BOLD | ITALIC"), "3", m("01 | 10 = 11")]], { rowH: 0.4, size: 13 });
  s.win("styles", 8.6, 1.3, 3.2, "The four styles: plain, bold, italic, bold and italic");
  s.card(7.8, 3.6, 4.95, 2.6); s.head(8.05, 3.75, 4.45, "SPOT THE BUG: WHERE IS THE TEXT?", C.coral);
  s.code(8.05, 4.2, 4.45, `new Font("SansSerif", 28, Font.BOLD)  //x`);
  s.win("swapped", 8.15, 4.82, 2.0, "A window with an almost invisible line of text");
  s.text(10.3, 4.8, 2.25, 1.25, "Size and style are swapped: the size is 1. Both are ints, so it compiles.", { fontSize: 12.5 });
  s.key(6.4, "Join styles with |. Name, style, size: say it like a rhyme.");

  // ======== S40 colours
  s = slide({ title: "Every colour is three numbers", tag: "S40  •  COLOURS", notes:
`Analogy: three lamps, red, green and blue, shining on one white wall, each with a dimmer from 0 to 255. All off: black. All full: white. Every dot of the screen works like this.

Activity (5 min): cover the names in the last column. Read out the three numbers; the class calls the colour. Most surprising: red + green = yellow. This is light, not paint.

Then the other way: 'How would you make a darker red?' (150, 0, 0). 'Grey?' Three equal numbers.

Each value goes from 0 to 255 because it is stored in one byte. That gives 256 x 256 x 256, more than 16 million colours.

Ready-made constants: Color.RED, Color.BLUE, Color.YELLOW, Color.WHITE, and nine more.` });
  s.lead("Three lamps, each with a dimmer from 0 (off) to 255 (full).");
  [["255", "0", "0", "FF0000", "Red"], ["0", "255", "0", "00FF00", "Green"], ["0", "0", "255", "0000FF", "Blue"], ["255", "255", "0", "FFFF00", "Yellow"], ["255", "153", "51", "FF9933", "Saffron"], ["0", "0", "128", "000080", "Navy"], ["128", "128", "128", "808080", "Grey"], ["255", "255", "255", "FFFFFF", "White"]].forEach(([r, g, b, hex, n], i) => {
    const x = 0.6 + (i % 4) * 3.08, y = i < 4 ? 1.8 : 3.65;
    s.card(x, y, 2.9, 1.7);
    s.raw.addShape("rect", { x: x + 0.2, y: y + 0.2, w: 2.5, h: 0.7, fill: { color: hex }, line: { color: "94A3B8", width: 0.75 } });
    s.text(x + 0.2, y + 0.98, 2.5, 0.28, `new Color(${r}, ${g}, ${b})`, { fontSize: 11, bold: true, fontFace: "Consolas", align: "center" });
    s.text(x + 0.2, y + 1.3, 2.5, 0.28, n, { fontSize: 13, color: C.grey, align: "center" });
  });
  s.key(5.6, "new Color(red, green, blue), each from 0 to 255. All three equal: a grey.");
  s.sub(6.05, "Common ones have names: Color.RED, Color.BLUE, Color.YELLOW, Color.ORANGE, Color.WHITE, Color.BLACK ...");

  s = slide({ title: "Front, back, and the see-through label", tag: "S40  •  CODE", notes:
`Every component has two colours: the foreground (its text) and the background (what lies behind the text).

Analogy: a JLabel is a glass plate with letters on it. You can paint the glass, but as long as it is set to transparent, nobody sees the paint. setOpaque(true) switches the paint on. Panels and buttons are opaque from the start.

Show both windows: the only difference in the code is the line setOpaque(true). In the second window the text is white on light grey, almost unreadable, and a student would swear that setBackground doesn't work.

There is no setTextColor and no setColor for components: that is setForeground.` });
  s.code(0.6, 1.3, 7.0, inside(W.badge.src), { h: 3.0 });
  s.win("badge", 8.0, 1.3, 4.1, "White text on a navy background");
  s.cap(8.0, 3.25, 4.1, "With setOpaque(true)", GREEN);
  s.win("badgeClear", 8.0, 3.7, 4.1, "White text on light grey: the background does not show");
  s.cap(8.0, 5.65, 4.1, "Without it", RED);
  s.table(0.6, 4.5, [3.0, 4.0], [["Method", "What it colours"], [m("setForeground(c)"), "The text"], [m("setBackground(c)"), "What lies behind the text"], [m("setOpaque(true)"), "Lets a label show its background"]], { rowH: 0.38, size: 13 });
  s.key(6.25, "A label's background needs setOpaque(true).");
  s.sub(6.6, "Analogy: a label is a glass plate with letters on it. Opaque makes the glass solid.");

  s = slide({ title: "Predict: colours are objects", tag: "S40  •  ACTIVITY", notes:
`Predict-and-run (5 min): cover the Answer strip.

getRed, getGreen and getBlue give the three numbers back. equals compares the three numbers: a and Color.RED are both (255, 0, 0), so true. == compares references: two different objects, so false. Same story as Strings in Unit I and equals() in Unit III.

new Color(0, 0, 256) compiles, because 256 is a perfectly good int. Color checks the range when the object is made, and throws an unchecked IllegalArgumentException.

Traffic signal, hands-on (10 min): three labels in a loop, words and colours in two arrays with the same index. Ask what must change for a fourth lamp: one word, one colour, and the 3.` });
  s.code(0.6, 1.3, 6.1, inside(P.colour.src));
  s.out(0.6, 3.05, 6.1, "Answer", P.colour.out);
  s.card(0.6, 4.15, 6.1, 1.95); s.head(0.85, 4.32, 5.6, "ONE STEP TOO BRIGHT", C.coral);
  s.code(0.85, 4.77, 5.6, "new Color(0, 0, 256);     // it compiles!  //x");
  s.out(0.85, 5.32, 5.6, "Runs", "IllegalArgumentException:\nColor parameter outside of expected range", { err: true, labelW: 0.7, size: 11.5 });
  s.card(6.95, 1.3, 5.8, 4.8); s.head(7.2, 1.48, 5.3, "HANDS-ON (LAB): THE TRAFFIC SIGNAL", C.green);
  s.code(7.2, 1.95, 5.3, cut(inside(W.signal.src), /String\[\] words/, /JFrame frame/), { h: 2.3 });
  s.win("signal", 7.3, 4.35, 1.45, "Three coloured labels: STOP, WAIT, GO");
  s.bullets(9.0, 4.4, 3.5, 1.55, [["Extend:", "add a fourth lamp."], ["Ask:", "how many lines change?"]], { color: C.green });
  s.key(6.3, "equals compares the three numbers, == compares the objects.");

  // ======== S40-41 shapes
  s = slide({ title: "A canvas like graph paper, upside down", tag: "S40-41  •  SHAPES", notes:
`Analogy: graph paper, but (0, 0) is in the top left corner and y grows downwards, like the lines of a page.

Board activity (5 min): draw the grid, call students to mark (2, 1), (5, 3). Then: 'Which rectangle is g.drawRect(3, 1, 4, 2)?' x, y, width, height: where, then how big. It is the blue one on the slide. The usual mistake is to read the last two numbers as a second corner.

paintComponent: we never call it. Swing calls it whenever the panel has to be painted: when the window opens, is uncovered or changes its size. This is overriding from Unit III: Swing calls its own method, and our version runs.

super.paintComponent(g) first: it wipes the panel clean, so the old picture does not shine through.` });
  s.lead("(0, 0) is the top left corner. x grows to the right, y grows DOWN.");
  { const X = 1.1, Y = 2.2, U = 0.55;
    s.card(0.6, 1.8, 6.0, 4.0);
    for (let i = 0; i <= 9; i++) { s.line(X + i * U, Y, X + i * U, Y + 5 * U, "D5DFEC", { arrow: false, width: 0.75 }); s.T(String(i), { x: X + i * U - 0.15, y: Y - 0.27, w: 0.3, h: 0.22, fontSize: 10, color: C.grey, align: "center" }); }
    for (let i = 0; i <= 5; i++) { s.line(X, Y + i * U, X + 9 * U, Y + i * U, "D5DFEC", { arrow: false, width: 0.75 }); if (i) s.T(String(i), { x: X - 0.3, y: Y + i * U - 0.11, w: 0.2, h: 0.22, fontSize: 10, color: C.grey, align: "right" }); }
    s.line(X, Y, X + 9 * U + 0.2, Y, C.coral, { width: 2 }); s.line(X, Y, X, Y + 5 * U + 0.3, C.coral, { width: 2 });
    s.T("x", { x: X + 9 * U + 0.2, y: Y - 0.3, w: 0.2, h: 0.25, fontSize: 13, bold: true, color: C.coral }); s.T("y", { x: X - 0.32, y: Y + 5 * U + 0.12, w: 0.2, h: 0.25, fontSize: 13, bold: true, color: C.coral });
    s.raw.addShape("rect", { x: X + 3 * U, y: Y + U, w: 4 * U, h: 2 * U, fill: { color: C.blue, transparency: 70 }, line: { color: C.blue, width: 2 } });
    s.raw.addShape("ellipse", { x: X + 3 * U - 0.06, y: Y + U - 0.06, w: 0.12, h: 0.12, fill: { color: C.coral } });
    s.T("(3, 1)", { x: X + 1.75 * U, y: Y + U - 0.12, w: 0.6, h: 0.25, fontSize: 11, bold: true, color: C.coral, align: "right" });
    s.T("width 4", { x: X + 3 * U, y: Y + 3 * U + 0.05, w: 4 * U, h: 0.25, fontSize: 11, bold: true, color: C.blue, align: "center" });
    s.T("height 2", { x: X + 7 * U + 0.06, y: Y + 1.8 * U, w: 0.8, h: 0.25, fontSize: 11, bold: true, color: C.blue });
    s.T("g.drawRect(3, 1, 4, 2)", { x: 1.1, y: 5.35, w: 5, h: 0.3, fontSize: 14, bold: true, fontFace: "Consolas", align: "center" }); }
  s.code(6.85, 1.8, 5.9, `public class Main extends JPanel {           //!
    @Override
    public void paintComponent(Graphics g) { //!
        super.paintComponent(g);  // wipe clean
        g.drawRect(30, 10, 40, 20);
    }
}`);
  s.list(6.85, 3.8, 5.9, 2.0, "WHO CALLS paintComponent?", C.purple, ["Not you. Swing calls it when the window opens, is uncovered or changes size.", "g is the pen: it knows the colour, the font and where to draw."]);
  s.key(5.95, "Extend JPanel, override paintComponent, draw with g.");
  s.sub(6.4, "The first two numbers say where, the next two how big.");

  s = slide({ title: "The pen: methods of the Graphics class", tag: "S41  •  SHAPES", notes:
`The picture was drawn by one paintComponent with one line for each shape. The names under the shapes are the methods.

Pattern: draw... gives the outline, fill... the solid shape, in the pen's present colour. setColor changes the colour for everything after it, until the next setColor.

An oval is described by the box round it: x, y is the corner of the box, not the centre. Equal width and height: a circle. For a circle with centre (cx, cy) and radius r: fillOval(cx - r, cy - r, 2 * r, 2 * r).

drawArc and fillArc take two more numbers: the start angle (0 is three o'clock) and how many degrees to go, counter-clockwise. The picture has 0 and 270.

A polygon takes an array of x values, an array of y values and the number of points.

For drawString, (x, y) is the left end of the line the letters stand on, not the top.

'Differentiate drawRect() and fillRect()' is in the question bank.` });
  s.win("pen", 0.6, 1.3, 7.2, "Ten shapes, each with the name of the Graphics method that draws it");
  s.table(8.0, 1.3, [4.75], [["In code"], [m("g.setColor(Color.BLUE)")], [m("g.drawLine(x1, y1, x2, y2)")], [m("g.drawRect(x, y, w, h)")], [m("g.fillOval(x, y, w, h)")], [m("g.fillArc(x, y, w, h, start, turn)")], [m("g.drawPolygon(xs, ys, n)")], [m("g.drawString(text, x, y)")]], { rowH: 0.42, size: 12.5 });
  s.list(0.6, 4.9, 5.95, 1.35, "draw OR fill", C.blue, ["draw... gives the outline.", "fill... gives the solid shape."]);
  s.list(6.8, 4.9, 5.95, 1.35, "A CIRCLE", C.purple, ["fillOval with equal width and height.", "x, y: the corner of its box, not the centre."]);
  s.key(6.45, "setColor changes the pen for everything drawn after it.");

  s = slide({ title: "Draw a house", tag: "S41  •  CODE", notes:
`Build it in steps and run after each step: walls, roof, door, text.

Plan on graph paper first. The walls start at (100, 100) and are 160 wide and 100 high, so they end at (260, 200). The roof's three corners: (90, 100), (180, 40), (270, 100): 10 pixels wider than the walls on each side.

Read the two arrays together: x[0] with y[0] is the first corner, and so on. The third argument, 3, is the number of corners.

Hands-on (10 min): add a window to the house (white square), and a sun in the top right corner. Creative design task from the course plan: draw your initials, a kolam or your department's logo on graph paper, then in Java. Teams add a drawing to their project window.` });
  s.code(0.6, 1.3, 6.9, cut(noImports(W.house.src), /./, /public static void main/) + "\n    // main opens the frame, as before\n}");
  s.win("house", 7.85, 1.3, 4.9, "A house: orange walls, red roof, blue door");
  s.list(7.85, 5.1, 4.9, 1.35, "HANDS-ON (LAB)", C.green, ["Add a white window.", "Add a sun in the top right corner."]);
  s.key(6.05, "Plan the numbers on graph paper first.", C.blue, { w: 6.6 });
  s.text(0.8, 6.45, 6.6, 0.35, "x[0] and y[0] are the first corner of the roof.", { fontSize: 14, color: C.grey });

  s = slide({ title: "Order matters: thick paint", tag: "S41  •  SPOT THE BUG", notes:
`Show the window and the code: 'The programmer drew a sun. Where is it?' Give pairs 2 minutes.

The sun is there, under the sky. Graphics works like thick paint: later shapes cover earlier ones. Move the two sun lines below the sky. Background first, details last.

Predict the output (5 min): the class Rectangle only stores x, y, width and height; it draws nothing. Right edge is x + width = 120, bottom edge y + height = 80. contains(60, 40): inside, true. contains(60, 100): below the bottom edge, false. After y = y + 70 the door reaches from 100 to 150: true. Adding to y moves things DOWN.

Rectangle.contains is handy later, to find out whether a mouse click hit a shape.` });
  s.card(0.6, 1.3, 6.0, 4.8); s.head(0.85, 1.48, 5.5, "WHERE IS THE SUN?", C.coral);
  s.code(0.85, 1.95, 5.5, cut(W.noSun.src, /super\.paint/, /^    }/).replace(/^ {8}/gm, ""));
  s.win("noSun", 0.85, 3.8, 2.75, "Sky and field, but no sun");
  s.text(3.8, 3.9, 2.55, 1.9, "It lies under the sky, which was painted later. Fix: draw the sky first, then the sun.", { fontSize: 14 });
  s.card(6.75, 1.3, 6.0, 4.8); s.head(7.0, 1.48, 5.5, "PREDICT THE OUTPUT", C.purple);
  s.code(7.0, 1.95, 5.5, inside(P.door.src));
  s.out(7.0, 3.9, 5.5, "Answer", P.door.out);
  s.text(7.0, 5.2, 5.5, 0.7, "Adding to y moves the door down: now it reaches from 100 to 150.", { fontSize: 13.5 });
  s.key(6.3, "Background first, details last: what you paint last lies on top.");

  s = slide({ title: "Activity: draw the tricolour", tag: "S41  •  DESIGN ACTIVITY", notes:
`Hands-on (15 min). Show only the flag first. Teams plan it on graph paper: three bands of the same width and height, a circle in the middle.

Questions that help: 'If the first band starts at y = 30 and is 40 high, where does the second begin?' (70). 'And the third?' (110). 'The circle has to sit in the middle of the white band: 180 wide, from x = 50. What is x for a circle of 34?' 50 + 90 - 17 = 123. And y: 70 + 20 - 17 = 73.

Then show the code. The official colours used here: saffron (255, 153, 51), green (19, 136, 8), navy blue (0, 0, 128).

Fast teams: add the 24 spokes of the Ashoka Chakra with a for loop and Math.cos and Math.sin, 15 degrees apart. Proportions: the real flag is 3 to 2; ours is simplified.` });
  s.code(0.6, 1.3, 7.1, cut(W.flag.src, /super\.paint/, /^    }/).replace(/^ {8}/gm, "").replace(/ {6}\/\//g, "  //"));
  s.win("flag", 8.15, 1.3, 4.6, "A window with the Indian tricolour drawn from three rectangles and a circle");
  s.table(0.6, 3.75, [2.2, 2.45, 2.45], [["Band", "Starts at y", "Ends at y"], ["Saffron", "30", "30 + 40 = 70"], ["White", "70", "70 + 40 = 110"], ["Green", "110", "110 + 40 = 150"]], { rowH: 0.42, size: 13 });
  s.list(8.15, 5.0, 4.6, 1.2, "FAST TEAMS", C.green, ["Draw the 24 spokes with a for loop."]);
  s.key(5.65, "Each band begins where the last one ended.", C.blue, { w: 7 });
  s.text(0.8, 6.1, 7.0, 0.35, "Circle: x = 50 + 90 - 17 = 123, y = 70 + 20 - 17 = 73.", { fontSize: 14, color: C.grey });

  // ======== S42-43 layouts
  s = slide({ title: "Who sits where? Let a manager decide", tag: "S42  •  LAYOUT MANAGERS", notes:
`Analogy: the usher at a wedding. You don't measure the hall and give every guest a coordinate. You tell the usher the rule ('family in front, friends in rows') and he seats people, also when more chairs arrive.

Why not setBounds(x, y, w, h) for every button? The user makes the window bigger, the text is longer in Tamil, the font is larger on another computer: every number is wrong.

Show the two pictures: the same program, once wide, once narrow. The buttons moved to a second row by themselves. Do it live: drag the corner of the window.

Definition for the notebook: a layout manager is an object that decides the position and size of the components in a container. It is set with setLayout().` });
  s.lead("The user drags the corner of the window. Who moves the buttons?");
  s.card(0.6, 1.8, 5.95, 3.95); s.head(0.85, 2.0, 5.45, "MEASURED BY HAND: setBounds", C.coral);
  s.code(0.85, 2.5, 5.45, `panel.setLayout(null);
mon.setBounds(10, 10, 60, 25);  //x
tue.setBounds(75, 10, 60, 25);  //x
wed.setBounds(140, 10, 60, 25); //x`);
  s.text(0.85, 3.85, 5.45, 1.6, "Every number is right for one window, one font and one language. Make the window smaller and Wed is cut off.", { fontSize: 14, bold: true, color: "C9493A" });
  s.card(6.8, 1.8, 5.95, 3.95); s.head(7.05, 2.0, 5.45, "BY A RULE: A LAYOUT MANAGER", C.green);
  s.win("flowWide", 7.05, 2.5, 5.45, "Five buttons in one row in a wide window");
  s.win("flowNarrow", 7.05, 4.05, 2.0, "The same buttons in two rows in a narrow window");
  s.text(9.25, 4.2, 3.25, 1.3, "The same program, made narrower. The buttons found their new places alone.", { fontSize: 14, bold: true, color: GREEN });
  s.key(5.95, "Analogy: an usher at a wedding. You give the rule, the usher seats the guests.");
  s.sub(6.4, "A layout manager decides the position and size of the components in a container.");

  s = slide({ title: "FlowLayout: like words on a line", tag: "S42  •  CODE", notes:
`FlowLayout puts the parts side by side, in the order of add, centred, and starts a new row when the line is full. Each part keeps its natural size.

It is the default of a JPanel: that is why our first panels worked without anyone mentioning a layout.

new FlowLayout(FlowLayout.LEFT) starts at the left; new FlowLayout(FlowLayout.CENTER, 20, 10) leaves gaps of 20 across and 10 down.

Hands-on (3 min): add Sat and Sun, then make the window narrower and wider.` });
  s.code(0.6, 1.3, 6.4, inside(W.flow.src));
  s.win("flowWide", 7.3, 1.3, 5.45, "Five day buttons in one row");
  s.win("flowNarrow", 8.55, 2.95, 2.95, "Five day buttons in two rows");
  s.list(0.6, 3.95, 6.4, 1.95, "THE RULE", C.blue, ["Side by side, in the order you add them.", "Line full? Start a new row.", "Every part keeps its own size."]);
  s.key(6.1, "FlowLayout is what a JPanel uses if you say nothing.");
  s.sub(6.5, "new FlowLayout(FlowLayout.LEFT, 20, 10): start at the left, gaps of 20 and 10 pixels.");

  s = slide({ title: "BorderLayout: a page with header and footer", tag: "S42  •  CODE", notes:
`Five places: NORTH, SOUTH, WEST, EAST, CENTER. Each holds ONE part. Compare with a newspaper page: headline on top, page number below, columns at the sides, the story in the middle.

Who gets the extra room when the window grows? The centre. NORTH and SOUTH stretch across but keep their height; WEST and EAST stretch down but keep their width. See Back and Next in the picture: tall, because they stretch.

It is the default of a JFrame. add(part) without a place means CENTER: the next activity shows what goes wrong then.

Empty places take no room: a frame with only CENTER and SOUTH is quite normal.` });
  s.code(0.6, 1.3, 6.6, inside(W.border.src));
  s.win("border", 7.55, 1.3, 5.2, "A notice board with parts in all five places");
  { const x = 7.75, y = 4.3, w = 4.8; s.box(x, y, w, 0.34, "NORTH", C.blue, { size: 10.5 }); s.box(x, y + 0.39, 1.0, 0.85, "WEST", C.purple, { size: 10.5 }); s.box(x + 1.05, y + 0.39, w - 2.1, 0.85, "CENTER: gets all the extra room", C.green, { size: 10.5 }); s.box(x + w - 1.0, y + 0.39, 1.0, 0.85, "EAST", C.purple, { size: 10.5 }); s.box(x, y + 1.29, w, 0.34, "SOUTH", C.blue, { size: 10.5 }); }
  s.key(6.15, "Five places, one part in each. BorderLayout is what a JFrame uses if you say nothing.");
  s.sub(6.55, "The window grows: the edges take what they need, the centre takes the rest.");

  s = slide({ title: "GridLayout: like a table", tag: "S42  •  CODE", notes:
`new GridLayout(rows, columns). All cells have the same size, and every part is stretched to fill its cell. Cells are filled row by row, in the order of add.

Predict (3 min): 'Five buttons Mon to Fri go into new GridLayout(2, 3). Which button is under Tue?' Row 1: Mon Tue Wed, row 2: Thu Fri and an empty cell. So Fri.

If there are more parts than cells, the number of rows is kept and columns are added. new GridLayout(0, 3) means: 3 columns, as many rows as needed.

Gaps: new GridLayout(4, 3, 5, 5).

Hands-on: turn the keypad into a calculator pad, 4 by 4, with + - * / in the last column.` });
  s.code(0.6, 1.3, 6.6, inside(W.grid.src));
  s.win("grid", 7.75, 1.3, 3.6, "A phone keypad of twelve equal buttons");
  s.card(0.6, 4.1, 6.6, 1.9); s.head(0.85, 4.27, 6.1, "PREDICT: Mon TO Fri IN new GridLayout(2, 3). WHAT IS UNDER Tue?", C.purple);
  ["Mon", "Tue", "Wed", "Thu", "Fri", "(empty)"].forEach((t, i) => s.box(0.95 + (i % 3) * 1.25, 4.77 + (i > 2 ? 0.55 : 0), 1.2, 0.5, t, t === "Fri" ? C.green : t[0] === "(" ? "94A3B8" : C.blue, { size: 12, dash: t[0] === "(" }));
  s.text(4.9, 4.85, 2.15, 0.95, "Fri. Cells fill row by row.", { fontSize: 14, bold: true, color: GREEN });
  s.list(7.75, 5.05, 5.0, 0.95, "USE IT FOR", C.green, [], {});
  s.text(8.0, 5.67, 4.5, 0.3, "Keypads, calculators, calendars, forms", { fontSize: 13 });
  s.key(6.2, "Rows, then columns. All cells are equal, and every part fills its cell.");
  s.sub(6.6, "new GridLayout(0, 3): three columns, as many rows as needed.");

  s = slide({ title: "Flow, Border, Grid: compare", tag: "S42-43  •  COMPARE", notes:
`Compare the three with the pictures of the last slides still open (course plan: compare layouts using screenshots).

Quick round (5 min): read out a window, students show one finger for Flow, two for Border, three for Grid. Row of buttons under a picture: Flow. Calculator pad: Grid. Heading on top, picture in the middle, buttons below: Border. Month of a calendar: Grid. A form with a label beside each field: Grid. Whole mail program: Border.

'Differentiate FlowLayout and BorderLayout' and 'Differentiate BorderLayout and GridLayout' are both in the question bank: take the two columns of this table.` });
  s.table(0.6, 1.3, [2.4, 3.25, 3.25, 3.25], [["Point", "FlowLayout", "BorderLayout", "GridLayout"], ["Rule", "In a row, then the next row", "Five places at the edges and centre", "Rows and columns of equal cells"], ["How many parts", "Any number", "At most 5, one in each place", "Any number"], ["Size of a part", "Its natural size", "Stretched to its place", "All the same"], ["Window grows", "Parts move, size stays", "The centre gets the room", "All cells grow"], ["Default of", m("JPanel"), m("JFrame"), "None"], ["Adding", m("add(b)"), m("add(b, BorderLayout.NORTH)"), m("add(b)")], ["Good for", "A few buttons", "The whole window", "Keypads, forms"]], { rowH: 0.52, size: 12 });
  s.list(0.6, 5.65, 12.15, 0.95, "ONE FINGER: FLOW   •   TWO: BORDER   •   THREE: GRID", C.navy, []);
  s.text(0.85, 6.26, 11.6, 0.3, "Calculator pad?   Heading, picture, footer?   Three buttons in a row?   A month of a calendar?", { fontSize: 14, align: "center" });

  s = slide({ title: "Spot the bug: the question is gone", tag: "S43  •  ACTIVITY", notes:
`Show the code and the left window. 'The programmer added a question and a button. Where is the question?' (3 min in pairs)

The frame uses BorderLayout. add without a place means CENTER, and CENTER holds one part. The button was added last, so it took the place of the label. No error message.

Two repairs. Give each part its own place, as on the right. Or put both on a JPanel (FlowLayout) and add the panel.

Ask: 'Why is the Yes button so wide?' SOUTH stretches across the window. To keep it small, put it on a panel and the panel in SOUTH.` });
  s.code(0.6, 1.3, 7.4, inside(W.onlyB.src));
  s.win("onlyB", 8.4, 1.3, 4.0, "Only the Yes button shows, filling the whole window");
  s.cap(8.4, 3.2, 4.0, "The question is missing", RED);
  s.card(0.6, 2.95, 7.4, 2.95); s.head(0.85, 3.12, 6.9, "THE ANSWER", C.green);
  s.bullets(0.85, 3.6, 6.9, 0.85, ["A frame uses BorderLayout. add without a place means CENTER.", "CENTER holds one part, so the last one replaces the first."], { color: C.green });
  s.code(0.85, 4.6, 6.9, `frame.add(new JLabel("Is Java fun?", JLabel.CENTER),
    BorderLayout.CENTER);                              //!
frame.add(new JButton("Yes"), BorderLayout.SOUTH);     //!`);
  s.win("onlyBfixed", 8.4, 3.75, 4.0, "The question in the centre, the button below");
  s.cap(8.4, 5.65, 4.0, "Each part in its own place", GREEN);
  s.key(6.2, "Two parts added to a frame without a place: only the last one stays.");

  s = slide({ title: "Real windows: panels in panels", tag: "S43  •  CODE", notes:
`Method: draw the window on paper, draw boxes round the areas, and make each box a JPanel with its own layout.

The sign-in window has two areas. The form: 2 rows, 2 columns: GridLayout. The buttons: a row: FlowLayout, the panel's default. The frame's BorderLayout puts the form in the CENTER and the buttons in the SOUTH.

JPasswordField is a JTextField that shows dots. Read it with getPassword(), which gives a char array.

Activity (10 min): teams draw the window of their project, box the areas and write the layout into each box. Swap papers with another team: can they write the code from your drawing?

The lab's currency converter and font styler are built like this: a form in a grid, a result at the bottom.` });
  s.code(0.6, 1.3, 6.55, inside(W.signIn.src), { h: 4.55 });
  s.win("signIn", 7.6, 1.3, 4.9, "A sign-in form: two fields in a grid, two buttons below");
  s.box(8.95, 4.0, 2.2, 0.42, "JFrame: Border", C.blue, { size: 11.5 });
  s.line(9.6, 4.42, 8.7, 4.72, C.grey); s.line(10.5, 4.42, 11.4, 4.72, C.grey);
  s.box(7.45, 4.74, 2.5, 0.42, "form: Grid 2 x 2", C.purple, { size: 11.5 }); s.box(10.2, 4.74, 2.5, 0.42, "buttons: Flow", C.green, { size: 11.5 });
  s.box(7.45, 5.28, 2.5, 0.58, "2 labels, 2 fields", C.purple, { size: 11, bold: false }); s.box(10.2, 5.28, 2.5, 0.58, "Sign in, Cancel", C.green, { size: 11, bold: false });
  s.key(6.1, "Draw the window on paper, box the areas. Each box becomes a JPanel.");
  s.sub(6.5, "Each panel has a layout of its own, and the frame's layout places the panels.");

  // ======== S44 events
  s = slide({ title: "Don't call us, we'll call you", tag: "S44  •  EVENT HANDLING", notes:
`Until now our windows look good and do nothing. Ask: 'After setVisible(true), what does the program do?' It waits.

Analogy: a doorbell. You don't run to the door every minute to look. The visitor presses the bell (source), it rings (event), and the person who is responsible (listener) gets up and opens.

The event delegation model (exam term): the source does not handle the event itself; it delegates it, hands it over, to the listeners that have registered.

Role play (3 min): one student is the button, one the listener, one the user. First round: the listener has not registered, the user presses the button: nothing happens. Second round: the listener says 'please tell me' (addActionListener). The user presses again: the button tells the listener.

An event is an object: ActionEvent, MouseEvent, KeyEvent. It knows where it came from.` });
  s.lead("After setVisible(true) the program waits. A click wakes it up.");
  [["SOURCE", "JButton", "where it happens", C.blue], ["EVENT", "ActionEvent", "an object that says what happened", C.coral], ["LISTENER", "actionPerformed(e)", "your method, which answers", C.green]].forEach(([h, a, b, c], i) => {
    const x = 0.6 + i * 4.45; s.card(x, 1.85, 3.25, 1.7); s.head(x + 0.2, 2.02, 2.85, h, c);
    s.text(x + 0.1, 2.5, 3.05, 0.35, a, { fontSize: 15, bold: true, fontFace: "Consolas", align: "center" }); s.text(x + 0.1, 2.98, 3.05, 0.3, b, { fontSize: 12.5, color: C.grey, align: "center" });
    if (i < 2) s.line(x + 3.32, 2.7, x + 4.38, 2.7, C.navy, { width: 2.5 });
  });
  s.line(11.1, 3.65, 11.1, 4.0, C.purple, { arrow: false, dash: true }); s.line(11.1, 4.0, 2.2, 4.0, C.purple, { arrow: false, dash: true }); s.line(2.2, 4.0, 2.2, 3.6, C.purple, { dash: true });
  s.text(3.4, 4.08, 6.5, 0.32, "First the listener signs up:  button.addActionListener(this);", { fontSize: 14, bold: true, color: C.purple, align: "center" });
  s.table(0.6, 4.6, [3.0, 4.55, 4.6], [["Role", "The doorbell", "The window"], ["Source", "The bell button at the door", "The button on the screen"], ["Event", "It rings", "An ActionEvent object"], ["Listener", "The person who opens", "The object with actionPerformed"]], { rowH: 0.38, size: 13 });
  s.key(6.25, "Event delegation model: the source passes the event to the listeners that have signed up.");
  s.sub(6.6, "No sign-up, no call.");

  s = slide({ title: "A button that counts", tag: "S44  •  CODE", notes:
`Three steps, and the three yellow lines on the slide: (1) implement ActionListener, (2) write actionPerformed, (3) sign up with addActionListener. 'this' is the panel itself: it is the listener.

ActionListener has one method. It must be public, because interface methods are.

count is a field, not a local variable: it has to live from one click to the next.

setText changes the label, and Swing repaints it by itself.

Common mistakes. Step 3 forgotten: no error, and nothing happens on a click. actionperformed with a small p: compile error, because the promise is not kept.

Hands-on (8 min): add a second button, Reset. What happens if you only write it, without a way to tell the two apart? That's the next slide.` });
  s.code(0.6, 1.3, 6.5, noMain(noImports(W.clicks.src)));
  s.win("clicks0", 7.45, 1.3, 3.9, "Clicks: 0"); s.win("clicks3", 7.45, 2.95, 3.9, "Clicks: 3");
  s.text(11.5, 1.75, 1.25, 0.6, "At the start", { fontSize: 13, color: C.grey }); s.text(11.5, 3.4, 1.25, 0.6, "After three clicks", { fontSize: 13, color: C.grey });
  s.list(7.45, 4.6, 5.3, 1.6, "THREE STEPS", C.purple, [["1", "implements ActionListener"], ["2", "write actionPerformed"], ["3", "addActionListener(this)"]]);
  s.key(6.4, "Step 3 forgotten: no error message, and nothing happens on a click.");

  s = slide({ title: "Two buttons, one listener", tag: "S44  •  CODE", notes:
`Both buttons send their event to the same actionPerformed. The event object knows where it came from:

e.getSource() gives the object that was clicked: compare it with the field, on or off. That is why the buttons are fields and not local variables of the constructor.
e.getActionCommand() gives the button's text as a String, handy when buttons are made in a loop.

What the program prints appears in the console while the window stays open: useful for finding mistakes.

Predict (cover the Answer strip): n starts at 3. Plus: 4. Twice: 8. Plus: 9. doClick() is a click made by the program.` });
  s.code(0.6, 1.3, 6.4, cut(noImports(W.lamp.src), /./, /public static void main/) + "\n    // main opens the frame\n}", { h: 5.1 });
  s.win("lampOff", 7.25, 1.3, 2.65, "The lamp is grey"); s.win("lampOn", 10.1, 1.3, 2.65, "The lamp is yellow");
  s.card(7.25, 2.5, 5.5, 3.9); s.head(7.5, 2.67, 5.0, "PREDICT: n STARTS AT 3", C.purple);
  s.code(7.5, 3.13, 5.0, cut(P.source.src, /public void actionPerformed/, /public static void main/).replace(/^ {4}/gm, "") + "\n\nplus.doClick(); twice.doClick(); plus.doClick();", { h: 2.2 });
  s.out(7.5, 5.45, 5.0, "Answer", P.source.out);
  s.key(6.55, "getSource() gives the button, getActionCommand() gives its text.");

  s = slide({ title: "Reading a text field, politely", tag: "S44  •  CODE", notes:
`getText() always gives a String, even if the user typed 5. Show the small card first: "5" + "7" is "57". Integer.parseInt turns the text into a number; Double.parseDouble does the same for 12.5.

trim() removes spaces before and after, which users type without noticing.

If the text is not a number, parseInt throws NumberFormatException (Unit III). Without the catch the window stays open, but a red stack trace fills the console and the user sees nothing. With it, the label explains the problem.

Hands-on (10 min): add a Multiply button to the adder. Then the lab's currency converter: one text field, two combo boxes with getSelectedIndex(), one button, and an array of rates.` });
  s.code(0.6, 1.3, 6.85, cut(parts(W.adder.src)[1], /public void actionPerformed/, /public static void main/).replace(/^ {4}/gm, "").replace(/ +\/\/!/g, "  //!"));
  s.win("adder12", 7.75, 1.3, 4.1, "5 and 7: Answer: 12"); s.win("adderBad", 7.75, 3.25, 4.1, "five and 7: Numbers only, please");
  s.card(0.6, 3.95, 6.85, 2.0); s.head(0.85, 4.1, 6.35, "WHY parseInt? PREDICT FIRST", C.coral);
  s.code(0.85, 4.53, 4.6, `"5" + "7"
Integer.parseInt("5") + Integer.parseInt("7")`);
  s.out(5.6, 4.53, 1.6, "→", "57\n12", { labelW: 0.35 });
  s.text(0.85, 5.42, 6.35, 0.4, "getText() gives a String, whatever the user types.", { fontSize: 13.5 });
  s.list(7.75, 5.15, 5.0, 0.95, "ASK: WHAT IF THE catch IS MISSING?", C.blue, []);
  s.text(8.0, 5.75, 4.5, 0.3, "A stack trace, and the user sees nothing.", { fontSize: 13 });
  s.key(6.25, "getText, trim, parseInt, inside a try. Tell the user what went wrong.");

  s = slide({ title: "Events, listeners and their methods", tag: "S44-45  •  REFERENCE", notes:
`Use this as the map of the topic. Each row reads: this source makes this event, which this listener hears with these methods.

Pattern in the names: XxxEvent, XxxListener, addXxxListener. Know one row and you can guess the others.

A text field also makes an ActionEvent, when the user presses Enter in it.

Reading a component's state inside actionPerformed: isSelected() for a check box, getSelectedIndex() (0, 1, 2 ...) or getSelectedItem() for a combo box.

Activity (5 min): cover the first two columns of a row and let teams rebuild it. Then each team lists the events of its own project window.` });
  s.table(0.6, 1.3, [2.55, 2.1, 2.7, 4.8], [["The user ...", "Event", "Listener", "Methods to write"], ["clicks a button", m("ActionEvent"), m("ActionListener"), m("actionPerformed")], ["presses Enter in a text field", m("ActionEvent"), m("ActionListener"), m("actionPerformed")], ["ticks a box, picks in a list", m("ItemEvent"), m("ItemListener"), m("itemStateChanged")], ["uses the mouse", m("MouseEvent"), m("MouseListener"), m("mousePressed, mouseReleased, mouseClicked, mouseEntered, mouseExited")], ["moves the mouse", m("MouseEvent"), m("MouseMotionListener"), m("mouseMoved, mouseDragged")], ["types on the keyboard", m("KeyEvent"), m("KeyListener"), m("keyPressed, keyReleased, keyTyped")], ["closes the window", m("WindowEvent"), m("WindowListener"), "windowClosing and six more"]], { rowH: 0.52, size: 11.5 });
  s.list(0.6, 5.6, 12.15, 1.05, "THE PATTERN IN THE NAMES", C.navy, [], {});
  s.text(0.85, 6.24, 11.65, 0.32, "XxxEvent    XxxListener    addXxxListener(...)", { fontSize: 15, bold: true, fontFace: "Consolas", align: "center" });

  // ======== S45
  s = slide({ title: "The mouse: a dot where you press", tag: "S45  •  CODE", notes:
`Three parts work together, and this is the pattern of every drawing program:
the listener changes the data (x, y); repaint() asks Swing for a new picture; paintComponent draws what the data say.

Never draw inside the listener: the next repaint would wipe it out. Without repaint() the values change but the picture stays old: the most common mistake here.

Pen is an inner class (Unit III): it belongs to one Main object, so it can use that object's x and y.

fillOval(x - 10, y - 10, 20, 20): the oval's box starts 10 to the left and 10 above the point, so the dot's centre is the mouse.

Why only one dot after two presses? super.paintComponent wipes the panel, and we remember only one point. Extension for fast students: keep all the points in an ArrayList<Point> and draw them all.` });
  s.code(0.6, 1.3, 6.4, cut(noImports(W.dot.src), /./, /public static void main/) + "\n    // main opens the frame\n}", { h: 5.05 });
  s.win("dot2", 7.45, 1.3, 4.0, "A red dot at the place where the mouse was pressed last");
  [["mousePressed", "changes x and y", C.blue], ["repaint()", "asks for a new picture", C.coral], ["paintComponent", "draws at x and y", C.green]].forEach(([a, b, c], i) => { const y = 4.05 + i * 0.8; s.box(7.45, y, 2.3, 0.5, a, c, { size: 13 }); s.text(9.95, y + 0.1, 2.8, 0.3, b, { fontSize: 14 }); if (i < 2) s.line(8.6, y + 0.52, 8.6, y + 0.78, C.grey); });
  s.key(6.5, "Change the data, then repaint(). Never draw inside the listener.");

  s = slide({ title: "Five methods, one needed: adapter classes", tag: "S45  •  PREDICT", notes:
`Predict (cover the Answer strip): the user moves the mouse into the panel and clicks once. Which lines appear? entered, pressed, released, clicked. A click is counted only after the button has come up, at the same spot. If the hand slips between press and release, there is no 'clicked': that's why drawing programs use mousePressed.

MouseListener has five methods, and a class that implements it must write all five, even empty. MouseAdapter is a ready-made class that has them already, empty. Extend it and override only what you need: that was the Pen of the last slide.

Danger of adapters: a spelling mistake gives no error, just an extra method nobody calls. So write @Override: then the compiler checks.

Interface or adapter? A class that already extends JPanel can't extend MouseAdapter as well: use an inner class for the adapter. 'Differentiate a listener interface and an adapter class' is in the question bank.` });
  s.card(0.6, 1.3, 6.0, 2.95); s.head(0.85, 1.47, 5.5, "PREDICT: MOVE IN AND CLICK ONCE", C.purple);
  s.text(0.85, 1.92, 5.5, 0.55, "All five mouse methods print their name. What does one click print?", { fontSize: 13.5 });
  s.out(0.85, 2.6, 5.5, "Answer", W.five.out);
  s.text(0.85, 3.75, 5.5, 0.35, "Down, up, and only then it counts as a click.", { fontSize: 13.5, bold: true, color: GREEN });
  s.table(6.8, 1.3, [1.55, 2.2, 2.2], [["Point", "MouseListener", "MouseAdapter"], ["It is", "An interface", "A class"], ["Use it with", m("implements"), m("extends")], ["You write", "All 5 methods", "Only those you need"], ["Has a parent?", "Still possible", "No: use an inner class"], ["Key version", m("KeyListener"), m("KeyAdapter")]], { rowH: 0.49, size: 12 });
  s.code(0.6, 4.45, 6.0, `class Pen implements MouseListener {
    public void mousePressed(MouseEvent e) { ... }
    public void mouseReleased(MouseEvent e) { }
    public void mouseClicked(MouseEvent e) { }
    public void mouseEntered(MouseEvent e) { }
    public void mouseExited(MouseEvent e) { }
}`, { h: 1.75 });
  s.code(6.8, 4.45, 5.95, `class Pen extends MouseAdapter {           //!
    @Override  // catches spelling mistakes
    public void mousePressed(MouseEvent e) { ... }
}`, { h: 1.75, fill: true });
  s.key(6.4, "An adapter class implements the listener with empty methods, so you override only what you want.");

  s = slide({ title: "The keyboard: steer a box", tag: "S45  •  CODE", notes:
`Every key has a number with a name: KeyEvent.VK_LEFT, VK_RIGHT, VK_UP, VK_DOWN, VK_A, VK_SPACE, VK_ENTER (VK: virtual key). getKeyCode() tells which one was pressed.

Focus: only one component at a time gets the keys, the one with the focus. A panel does not ask for it by itself, so setFocusable(true) in the constructor. If the keys do nothing, look there first.

Remember: up means a smaller y.

Predict (cover the answer): start at (60, 40). RIGHT, RIGHT, RIGHT, DOWN: x = 60 + 3 * 20 = 120, y = 40 + 20 = 60. The right picture shows it. Then ask about pressing A: no case fits, nothing moves.

Hands-on (10 min): stop the box at the edges with an if. Teams: this is half a game. Add something to catch.` });
  s.code(0.6, 1.3, 6.4, cut(noImports(W.arrows.src), /./, /public void paintComponent/).replace(/\n\s*@Override\s*$/, "") + "\n    // paintComponent: g.fillRect(x, y, 30, 30)\n}", { h: 4.75 });
  s.win("arrows0", 7.45, 1.3, 3.1, "The box at its start"); s.win("arrows4", 7.45, 3.3, 3.1, "The box moved right and down");
  s.text(10.75, 1.9, 2.0, 0.6, "Start: x = 60, y = 40", { fontSize: 13, color: C.grey });
  s.text(10.75, 3.6, 2.0, 1.3, "RIGHT three times, DOWN once: x = ? y = ?", { fontSize: 13.5, bold: true, color: C.purple });
  s.out(7.45, 5.3, 5.3, "Answer", "x = 60 + 3 * 20 = 120\ny = 40 + 20 = 60");
  s.key(6.2, "setFocusable(true), addKeyListener, and a switch on getKeyCode().");
  s.sub(6.6, "Keys do nothing? The panel has no focus: check setFocusable(true).");

  // ======== capstone
  s = slide({ title: "Case: the canteen poll", tag: "S45  •  MINI APPLICATION", notes:
`The brief: the canteen wants to know what the students drink. Three buttons, one bar for each drink, and the bar grows at once.

Before showing any code, go through the needs on the right and let the class name the tool (cover the right column). All six topics of the unit are in this one window.

Design on the board: one class draws (Bars), one class listens (Main), and the array votes is shared by both. Both fields hold a reference to the SAME array, so when Main adds a vote, Bars sees it. Nobody has to send it.

The sum behind a bar: a rectangle starts at its top left corner and y grows downwards. A bar that stands on the floor y = 150 and is h high must begin at 150 - h. Try it: 4 votes, h = 60, top = 90.` });
  s.win("poll", 0.6, 1.3, 5.0, "The canteen poll: heading, three bars, three buttons");
  s.table(5.95, 1.3, [3.7, 3.1], [["What the window needs", "The tool"], ["A window with a title", m("JFrame")], ["A large heading", m("new Font(...)")], ["A colour for each drink", m("Color[]")], ["Bars as high as the votes", m("fillRect")], ["Heading, bars, buttons", m("BorderLayout, FlowLayout")], ["A click adds a vote", m("ActionListener")], ["The bar grows at once", m("repaint()")]], { rowH: 0.42, size: 12.5 });
  s.card(5.95, 4.85, 6.8, 1.25); s.head(6.2, 5.0, 2.5, "THE SUM BEHIND A BAR", C.purple);
  s.text(6.2, 5.45, 6.3, 0.5, "4 votes: h = 4 * 15 = 60. The floor is y = 150, so the bar starts at y = 150 - 60 = 90.", { fontSize: 13 });
  s.key(6.25, "One class draws, one class listens, and both share the array votes.");

  s = slide({ title: "The canteen poll: drawing the bars", tag: "S45  •  CODE", notes:
`Bars only draws. It gets the names and the votes in its constructor and keeps references to the same arrays that Main uses.

Go through the loop for i = 2 with 4 votes: h = 60, the bar starts at x = 30 + 200 = 230 and y = 90, is 60 wide and 60 high, and the text stands below it at y = 170.

Ask: 'What does Bars show before anyone has voted?' h is 0, so there are no bars, only the names with 0.

Activity: teams test Bars alone, with int[] votes = {4, 2, 5}, before any button exists. Building and testing one part at a time is the habit to teach here.` });
  s.code(0.6, 1.3, 6.9, noImports(parts(W.poll.src)[0]).replace(/ +\/\/!/g, "  //!"), { h: 5.0 });
  s.win("poll", 7.95, 1.3, 4.5, "The canteen poll after seven votes");
  s.list(7.8, 5.2, 4.95, 1.15, "TRY i = 2, 4 VOTES", C.purple, ["x = 30 + 200 = 230, y = 150 - 60 = 90"]);
  s.key(6.5, "Bars draws what the arrays say, and nothing else.");

  s = slide({ title: "The canteen poll: listening to the buttons", tag: "S45  •  CODE", notes:
`Walk through it in the order of a click: the user clicks Juice. The button makes an ActionEvent. actionPerformed compares the command with the three names and adds a vote at that index. bars.repaint() asks for a new picture. paintComponent reads votes and draws the bars.

Ask: 'Where does Main tell Bars about the new vote?' Nowhere: new Bars(names, votes) gave Bars the reference to the same array.

'What must change for a fourth drink?' One name, one vote (0), one colour, and a wider window. The loops do the rest: that is why we used arrays.

main is left out on the slide: it opens a frame of 350 by 290, as always.

Extensions: show the leader in the heading (or 'It is a tie'), and a Reset button.` });
  { const src = parts(W.poll.src)[1].replace(/ +\/\/!/g, "  //!");
    s.code(0.6, 1.3, 6.9, cut(src, /./, /public void actionPerformed/), { h: 5.0 });
    s.code(7.7, 1.3, 5.05, cut(src, /public void actionPerformed/).replace(/^ {4}/gm, "")); }
  [["Click on Juice", C.blue], ["votes[2]++", C.coral], ["bars.repaint()", C.purple], ["paintComponent: a taller bar", C.green]].forEach(([t, c], i) => { const y = 3.95 + i * 0.62; s.box(8.6, y, 3.25, 0.42, t, c, { size: 12 }); if (i < 3) s.line(10.2, y + 0.43, 10.2, y + 0.61, C.grey); });
  s.key(6.5, "Bars and Main share one array, so nobody has to send the votes.");

  s = slide({ title: "Mini GUI project: team demonstration", tag: "S38 TO S45  •  PROJECT", notes:
`Project-based learning from the course plan: teams of three, started in session 38, shown in session 45. 4 minutes per team: 2 minutes of demonstration, 1 minute where each member explains one method, 1 minute of questions.

Each member must be able to explain any line. Ask the quietest member the question about the listener.

Suggested marks (out of 20): works without crashing 6, layout and looks 4, events and input checks 5, code quality (names, methods, @Override) 2, explanation 3. Change them to suit your assessment plan.

Ideas for teams who have none: quiz with score, tip calculator, attendance percentage, colour mixer with three text fields, tic-tac-toe on a GridLayout, drawing board.` });
  s.list(0.6, 1.3, 5.95, 2.55, "EVERY PROJECT HAS", C.blue, ["A frame with a title, at least two layouts.", "A font and a colour of your own choice.", "Something drawn with Graphics.", "Two or more events; wrong input is handled."]);
  s.list(6.8, 1.3, 5.95, 2.55, "IDEAS", C.green, ["Quiz with a score", "Attendance percentage calculator", "Colour mixer: three numbers, one colour", "Tic-tac-toe on a GridLayout, or a drawing board"]);
  s.table(0.6, 4.1, [1.9, 5.1, 5.15], [["Session", "The team adds", "Show your neighbour team"], ["38 to 39", "Frame, components, fonts", "The sketch on paper, and the first window"], ["40 to 43", "Colours, a drawing, layouts", "Resize the window: does it still look right?"], ["44 to 45", "Events, input checks", "The demonstration: 4 minutes, everyone speaks"]], { rowH: 0.45, size: 13 });
  s.key(6.2, "Everyone in the team must be able to explain every line.");

  s = slide({ title: "Unit V revision quiz", tag: "S45  •  QUIZ", notes:
`Seven minutes on paper, then discuss.

Answers. 1 c: a frame is made hidden. 2 b: a JFrame uses BorderLayout, and both parts go to CENTER, where only the last one stays. 3 d: without a sign-up there is no call and no error message. 4 a: repaint() asks Swing to call paintComponent again.

If more than a third of the class misses one, go back to that slide: 1 'Your first window', 2 'The question is gone', 3 'A button that counts', 4 'A dot where you press'.` });
  s.quiz([["The program runs, but no window appears. What is missing?", ["frame.open()", "import java.awt.*", "frame.setVisible(true)", "a JPanel"], 1],
    ["frame.add(a); frame.add(b); What do you see?", ["a and b side by side", "Only b", "Only a", "A compile error"]],
    ["A click does nothing, and there is no error. Why?", ["The frame is too small", "count is private", "ActionEvent was not imported", "addActionListener was not called"]],
    ["The listener changed x, but the picture is old. What is missing?", ["repaint()", "pack()", "setOpaque(true)", "a second listener"], 1]], "Answers: 1 c, 2 b, 3 d, 4 a");

  s = slide({ title: "Likely exam questions: the Unit V question bank", tag: "EXAM", notes:
`Source: the Unit V section of the course question bank. Questions 1 to 7 are long answers (5 marks: the key points; 14 marks: the full answer; 12 in the CA test). The tag beside each question is the session that teaches it.

A good 14-mark answer: a definition, an example program, a sketch of the window it opens, a diagram or table, and a one-line conclusion. In a GUI answer the sketch of the window takes the place of the output: always draw it.

Questions 8 to 12 (differentiate): answer as a table of 5 or 6 rows.

Program questions in the bank, by topic. Frames: a window with a title, a size and a label; the library notice whose frame never appears; a window class that extends JFrame. Fonts: a poster title; a shop sign with two fonts; a style built with Font.BOLD | Font.ITALIC. Colours: a badge in a mixed colour; a traffic signal made in a loop. Shapes: a house; the tricolour; a bar chart of the votes in an array. Layout managers: a notice board with the five regions; a phone keypad; a sign-in form with two layouts. Event handling: count the clicks; one listener for two buttons with getSource(); add two numbers from text fields with NumberFormatException; a dot where the mouse is pressed; a box moved with the arrow keys; the canteen poll with bars, leader and reset. GUI applications: currency converter; text styler.` });
  s.card(0.6, 1.3, 7.25, 4.75); s.head(0.85, 1.45, 6.75, "LONG ANSWERS  •  5 OR 14 MARKS", C.navy);
  [["What is a frame? Explain how a window is created with JFrame with a program.", "S38"], ["Explain the common Swing components (JLabel, JTextField, JCheckBox, JComboBox, JButton) with a program.", "S38"], ["Explain the Font and Color classes in Java with a program.", "S39-40"], ["Explain how shapes are drawn in a window using the methods of the Graphics class with a program.", "S41"], ["What is a layout manager? Explain FlowLayout, BorderLayout and GridLayout with diagrams and a program.", "S42-43"], ["What is event handling? Explain the event delegation model with a program to handle button clicks.", "S44"], ["Explain the handling of mouse events and key events in Java with a program.", "S45"]].forEach(([q, t], i) => {
    const y = 1.93 + i * 0.575, c = i < 5 ? C.blue : C.purple; s.num(0.85, y + 0.06, i + 1, c); s.text(1.4, y, 5.25, 0.52, q, { fontSize: 12, valign: "middle" }); s.head(6.75, y + 0.1, 0.85, t, c);
  });
  s.card(8.05, 1.3, 4.7, 3.2); s.head(8.3, 1.45, 4.2, "DIFFERENTIATE", "1B8D99");
  ["Differentiate AWT and Swing.", "Differentiate FlowLayout and BorderLayout.", "Differentiate BorderLayout and GridLayout.", "Differentiate a listener interface and an adapter class.", "Differentiate drawRect() and fillRect()."].forEach((q, i) => {
    const y = 1.9 + i * 0.5; s.num(8.3, y + 0.04, i + 8, "1B8D99"); s.text(8.85, y, 3.75, 0.48, q, { fontSize: 12, valign: "middle" });
  });
  s.list(8.05, 4.65, 4.7, 1.4, "PROGRAMS", C.green, ["22 programs in the bank, for every topic of the unit. The full list is in the notes."], { size: 12.5 });
  s.key(6.2, "In a GUI answer, draw the window your program opens: it is the output.");
  s.sub(6.55, "5 marks: the key points. 14 marks: definition, program, sketch of the window, table, conclusion.");

  s = slide({ title: "Summary: Unit V on one slide", tag: "WRAP UP", notes:
`Close the unit by asking students to give one sentence for each bullet without looking.

One-minute paper: 'Which idea of this unit is still unclear?' Collect the papers; they tell you what to repeat before the exam.

This is the last unit. Look back with the class: the canteen poll uses classes and constructors (Units I and II), inheritance and interfaces (Unit II), overriding and exceptions (Unit III). To keep the votes after the window is closed, write the array to a file: Unit IV.` });
  s.list(0.6, 1.3, 5.95, 4.05, "WHAT THE USER SEES  (S38 TO S43)", C.blue, ["JFrame is the window; components go on a JPanel; setVisible(true) comes last.", "new Font(name, style, size); join styles with |.", "new Color(red, green, blue), 0 to 255; a label needs setOpaque(true).", "Extend JPanel, override paintComponent, draw with g. y grows downwards.", "Flow: a row. Border: five places. Grid: equal cells. Combine them with panels."], { color: C.blue });
  s.list(6.8, 1.3, 5.95, 4.05, "WHAT THE USER DOES  (S44 TO S45)", C.purple, ["Source, event, listener: the listener signs up with addXxxListener.", "ActionListener has one method: actionPerformed.", "getSource() and getActionCommand() tell which button it was.", "getText() gives a String: parseInt, inside a try.", "Adapter classes save you the empty methods.", "Change the data, then repaint()."]);
  s.box(0.6, 5.55, 12.15, 1.2, "", C.navy, { fill: C.navy });
  s.T([{ text: "Practise in the lab: run, change and extend every window on these slides.", options: { bold: true, breakLine: true } }, { text: "The whole course in one window: classes, inheritance, interfaces, exceptions, files, and now a face for your programs.", options: { fontSize: 13 } }], { x: 0.9, y: 5.6, w: 11.6, h: 1.1, fontSize: 17, color: C.white, valign: "middle" });
}

module.exports = { programs: P, windows: W, build, title: "Unit V: GUI Programming", footer: "UNIT V  •  OBJECT ORIENTED PROGRAMMING WITH JAVA", file: "Unit_5_Java_GUI_Layouts_Event_Handling" };
