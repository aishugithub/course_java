// The programs of the Unit V deck. P: console programs (run-programs.cjs). W: window programs (shoot-windows.cjs takes their pictures).
const main = (body, head = "") => `${head}public class Main {
    public static void main(String[] args) {
${body.split("\n").map((l) => (l ? "        " + l : l)).join("\n")}
    }
}`;
const SW = "import javax.swing.*;\n\n", AWT = "import java.awt.*;\nimport javax.swing.*;\n\n", EV = "import java.awt.*;\nimport java.awt.event.*;\nimport javax.swing.*;\n\n", EV2 = "import java.awt.event.*;\nimport javax.swing.*;\n\n";
const open = (title, w, h) => `
    public static void main(String[] args) {
        JFrame frame = new JFrame("${title}");
        frame.add(new Main());
        frame.setSize(${w}, ${h});
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`;
const END = (w, h) => `frame.setSize(${w}, ${h});
frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
frame.setVisible(true);`;

const W = {
  hello: { acts: "shot hello", src: main(`JFrame frame = new JFrame("My First Window");       //!
JLabel text = new JLabel("Hello, window!");
frame.add(text);                                     //!
frame.setSize(300, 160);
frame.setDefaultCloseOperation(
    JFrame.EXIT_ON_CLOSE);
frame.setVisible(true);                              //!`, SW) },
  parts: { acts: "check Hostel student\nshot parts", src: main(`JFrame frame = new JFrame("Join the club");
JPanel panel = new JPanel();                  //!
panel.add(new JLabel("Name:"));               //!
panel.add(new JTextField(10));
panel.add(new JCheckBox("Hostel student"));
String[] years = {"First year", "Second year"};
panel.add(new JComboBox<String>(years));
panel.add(new JButton("Join"));
frame.add(panel);                             //!
${END(290, 160)}`, SW) },
  counter1: { acts: "shot counter1", src: `import javax.swing.*;

public class Main extends JFrame {              //!
    Main() {
        super("Ticket Counter");                //!
        JPanel panel = new JPanel();
        panel.add(new JLabel("Seats left: 50"));
        panel.add(new JButton("Book"));
        add(panel);
        setSize(290, 130);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
    }

    public static void main(String[] args) {
        Main window = new Main();
        window.setVisible(true);                //!
    }
}` },
  poster: { acts: "shot poster", src: main(`JLabel text = new JLabel("College Day", JLabel.CENTER);
Font big = new Font("Serif", Font.BOLD, 36);       //!
text.setFont(big);                                 //!

JFrame frame = new JFrame("Poster");
frame.add(text);
${END(320, 150)}`, AWT) },
  names: { acts: "shot names", src: main(`JPanel p = new JPanel(new GridLayout(3, 1));
String[] names = {"Serif", "SansSerif", "Monospaced"};
for (String n : names) {
    JLabel l = new JLabel(n + ": Java 123");
    l.setFont(new Font(n, Font.PLAIN, 24));      //!
    p.add(l);
}
JFrame frame = new JFrame("Three fonts");
frame.add(p);
${END(340, 170)}`, AWT) },
  styles: { acts: "shot styles", src: main(`JPanel p = new JPanel(new GridLayout(4, 1));
int[] styles = {Font.PLAIN, Font.BOLD, Font.ITALIC, Font.BOLD | Font.ITALIC};
String[] names = {"PLAIN", "BOLD", "ITALIC", "BOLD | ITALIC"};
for (int i = 0; i < 4; i++) {
    JLabel l = new JLabel("  " + names[i]);
    l.setFont(new Font("SansSerif", styles[i], 20));
    p.add(l);
}
JFrame frame = new JFrame("Styles");
frame.add(p);
${END(260, 170)}`, AWT) },
  swapped: { acts: "shot swapped", src: main(`JLabel text = new JLabel("Exam on Monday", JLabel.CENTER);
text.setFont(new Font("SansSerif", 28, Font.BOLD));
JFrame frame = new JFrame("Notice");
frame.add(text);
${END(300, 110)}`, AWT) },
  badge: { acts: "shot badge", src: main(`JLabel text = new JLabel("Volunteer", JLabel.CENTER);
Color navy = new Color(0, 0, 128);         //!
text.setForeground(Color.WHITE);           //!
text.setBackground(navy);                  //!
text.setOpaque(true);                      //!
text.setFont(new Font("SansSerif", Font.BOLD, 30));

JFrame frame = new JFrame("Badge");
frame.add(text);
${END(300, 140)}`, AWT) },
  badgeClear: { acts: "shot badgeClear", src: main(`JLabel text = new JLabel("Volunteer", JLabel.CENTER);
text.setForeground(Color.WHITE);
text.setBackground(new Color(0, 0, 128));
text.setFont(new Font("SansSerif", Font.BOLD, 30));
JFrame frame = new JFrame("Badge");
frame.add(text);
${END(300, 140)}`, AWT) },
  signal: { acts: "shot signal", src: main(`String[] words = {"STOP", "WAIT", "GO"};
Color[] colours = {Color.RED, Color.YELLOW, Color.GREEN};   //!
JPanel p = new JPanel(new GridLayout(3, 1));
for (int i = 0; i < 3; i++) {
    JLabel l = new JLabel(words[i], JLabel.CENTER);
    l.setOpaque(true);
    l.setBackground(colours[i]);                            //!
    l.setFont(new Font("SansSerif", Font.BOLD, 22));
    p.add(l);
}
JFrame frame = new JFrame("Signal");
frame.add(p);
${END(200, 230)}`, AWT) },
  pen: { acts: "shot pen", src: `${AWT}public class Main extends JPanel {
    @Override
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.BLUE);
        g.drawLine(20, 80, 100, 20);
        g.drawRect(130, 20, 80, 60);
        g.fillRect(240, 20, 80, 60);
        g.drawOval(350, 20, 80, 60);
        g.fillOval(460, 20, 60, 60);
        g.setColor(new Color(192, 57, 43));
        g.drawRoundRect(20, 130, 80, 60, 25, 25);
        g.fillArc(130, 130, 80, 60, 0, 270);
        int[] x = {240, 280, 320}, y = {190, 130, 190};
        g.drawPolygon(x, y, 3);
        int[] x2 = {350, 390, 430};
        g.fillPolygon(x2, y, 3);
        g.drawString("Hello", 470, 165);
        g.setColor(Color.DARK_GRAY);
        g.setFont(new Font("SansSerif", Font.PLAIN, 12));
        String[] n = {"drawLine", "drawRect", "fillRect", "drawOval", "fillOval", "drawRoundRect", "fillArc", "drawPolygon", "fillPolygon", "drawString"};
        for (int i = 0; i < 10; i++) g.drawString(n[i], 20 + i % 5 * 110, i < 5 ? 100 : 210);
    }
${open("The pen", 560, 260)}` },
  house: { acts: "shot house", src: `${AWT}public class Main extends JPanel {                  //!
    @Override
    public void paintComponent(Graphics g) {        //!
        super.paintComponent(g);
        g.setColor(Color.ORANGE);
        g.fillRect(100, 100, 160, 100);             // walls
        g.setColor(Color.RED);
        int[] x = {90, 180, 270};
        int[] y = {100, 40, 100};
        g.fillPolygon(x, y, 3);                     // roof
        g.setColor(Color.BLUE);
        g.fillRect(165, 150, 30, 50);               // door
        g.setColor(Color.BLACK);
        g.drawString("My house", 150, 225);
    }
${open("House", 360, 270)}` },
  noSun: { acts: "shot noSun", src: `${AWT}public class Main extends JPanel {
    @Override
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.YELLOW);
        g.fillOval(200, 20, 60, 60);        //x
        g.setColor(Color.CYAN);
        g.fillRect(0, 0, 300, 130);
        g.setColor(Color.GREEN);
        g.fillRect(0, 130, 300, 70);
    }
${open("Morning", 300, 220)}` },
  flag: { acts: "shot flag", src: `${AWT}public class Main extends JPanel {
    @Override
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(new Color(255, 153, 51));      // saffron
        g.fillRect(50, 30, 180, 40);
        g.setColor(Color.WHITE);
        g.fillRect(50, 70, 180, 40);
        g.setColor(new Color(19, 136, 8));        // green
        g.fillRect(50, 110, 180, 40);
        g.setColor(new Color(0, 0, 128));         // navy
        g.drawOval(123, 73, 34, 34);
    }
${open("Flag", 290, 220)}` },
  flow: { acts: "shot flowWide\nsize 230 180\nshot flowNarrow", src: main(`JPanel p = new JPanel(new FlowLayout());      //!
String[] days = {"Mon", "Tue", "Wed", "Thu", "Fri"};
for (String d : days) {
    p.add(new JButton(d));                     //!
}
JFrame frame = new JFrame("Flow");
frame.add(p);
${END(420, 110)}`, AWT) },
  border: { acts: "shot border", src: main(`JFrame frame = new JFrame("Notice board");
frame.setLayout(new BorderLayout());
frame.add(new JLabel("Notices", JLabel.CENTER),
    BorderLayout.NORTH);                              //!
frame.add(new JLabel("Sports day on Friday",
    JLabel.CENTER), BorderLayout.CENTER);             //!
frame.add(new JButton("Back"), BorderLayout.WEST);    //!
frame.add(new JButton("Next"), BorderLayout.EAST);    //!
frame.add(new JLabel("Page 1 of 3", JLabel.CENTER),
    BorderLayout.SOUTH);                              //!
${END(360, 190)}`, AWT) },
  grid: { acts: "shot grid", src: main(`JPanel p = new JPanel(new GridLayout(4, 3));    //!
String[] keys = {"1", "2", "3", "4", "5", "6",
    "7", "8", "9", "*", "0", "#"};
for (String k : keys) {
    p.add(new JButton(k));                       //!
}
JFrame frame = new JFrame("Keypad");
frame.add(p);
${END(240, 240)}`, AWT) },
  onlyB: { acts: "shot onlyB", src: main(`JFrame frame = new JFrame("Quiz");
frame.add(new JLabel("Is Java fun?", JLabel.CENTER));   //x
frame.add(new JButton("Yes"));                          //x
${END(260, 120)}`, SW) },
  onlyBfixed: { acts: "shot onlyBfixed", src: main(`JFrame frame = new JFrame("Quiz");
frame.add(new JLabel("Is Java fun?", JLabel.CENTER), BorderLayout.CENTER);
frame.add(new JButton("Yes"), BorderLayout.SOUTH);
${END(260, 120)}`, AWT) },
  signIn: { acts: "type 1 E0226CS101\ntype 2 secret\nshot signIn", src: main(`JPanel form = new JPanel(new GridLayout(2, 2));   //!
form.add(new JLabel("Roll number:"));
form.add(new JTextField(10));
form.add(new JLabel("Password:"));
form.add(new JPasswordField(10));

JPanel buttons = new JPanel();     // FlowLayout  //!
buttons.add(new JButton("Sign in"));
buttons.add(new JButton("Cancel"));

JFrame frame = new JFrame("Sign in");
frame.add(form, BorderLayout.CENTER);             //!
frame.add(buttons, BorderLayout.SOUTH);           //!
${END(320, 160)}`, AWT) },
  clicks: { acts: "shot clicks0\nclick Click me\nclick Click me\nclick Click me\nshot clicks3", src: `${EV2}public class Main extends JPanel
        implements ActionListener {                 //!
    JButton button = new JButton("Click me");
    JLabel label = new JLabel("Clicks: 0");
    int count = 0;

    Main() {
        add(button);
        add(label);
        button.addActionListener(this);             //!
    }

    public void actionPerformed(ActionEvent e) {    //!
        count++;
        label.setText("Clicks: " + count);
    }
${open("Counter", 290, 110)}` },
  lamp: { acts: "shot lampOff\nclick On\nshot lampOn\nclick Off", out: "On was clicked\nOff was clicked", src: `${EV}public class Main extends JPanel implements ActionListener {
    JButton on = new JButton("On");
    JButton off = new JButton("Off");
    JLabel lamp = new JLabel("  LAMP  ");

    Main() {
        lamp.setOpaque(true);
        lamp.setBackground(Color.GRAY);
        add(on);
        add(off);
        add(lamp);
        on.addActionListener(this);                 //!
        off.addActionListener(this);                //!
    }

    public void actionPerformed(ActionEvent e) {
        if (e.getSource() == on) {                  //!
            lamp.setBackground(Color.YELLOW);
        } else {
            lamp.setBackground(Color.GRAY);
        }
        System.out.println(e.getActionCommand()     //!
            + " was clicked");
    }
${open("Lamp", 270, 100)}` },
  adder: { acts: "type 1 5\ntype 2 7\nclick Add\nshot adder12\ntype 1 five\nclick Add\nshot adderBad", src: `${EV2}public class Main extends JPanel implements ActionListener {
    JTextField first = new JTextField(5);
    JTextField second = new JTextField(5);
    JButton add = new JButton("Add");
    JLabel answer = new JLabel("Answer: ?");

    Main() {
        add(first);
        add(second);
        add(add);
        add(answer);
        add.addActionListener(this);
    }
//---
    public void actionPerformed(ActionEvent e) {
        try {
            int a = Integer.parseInt(first.getText().trim());   //!
            int b = Integer.parseInt(second.getText().trim());  //!
            answer.setText("Answer: " + (a + b));
        } catch (NumberFormatException ex) {                    //!
            answer.setText("Numbers only, please");
        }
    }
${open("Adder", 300, 130)}` },
  dot: { acts: "shot dot0\nmouse 70 50\nmouse 200 90\nshot dot2", src: `${EV}public class Main extends JPanel {
    int x = -100, y = -100;             // off the panel

    class Pen extends MouseAdapter {                  //!
        @Override
        public void mousePressed(MouseEvent e) {      //!
            x = e.getX();
            y = e.getY();
            repaint();                                //!
        }
    }

    Main() {
        addMouseListener(new Pen());                  //!
    }

    @Override
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.RED);
        g.fillOval(x - 10, y - 10, 20, 20);
    }
${open("Dot", 290, 180)}` },
  five: { acts: "mouse 100 60", out: "entered\npressed\nreleased\nclicked", src: `${EV2}public class Main extends JPanel implements MouseListener {
    Main() { addMouseListener(this); }

    public void mousePressed(MouseEvent e)  { System.out.println("pressed"); }
    public void mouseReleased(MouseEvent e) { System.out.println("released"); }
    public void mouseClicked(MouseEvent e)  { System.out.println("clicked"); }
    public void mouseEntered(MouseEvent e)  { System.out.println("entered"); }
    public void mouseExited(MouseEvent e)   { System.out.println("exited"); }
${open("Mouse", 260, 160)}` },
  arrows: { acts: "shot arrows0\nkey RIGHT\nkey RIGHT\nkey RIGHT\nkey DOWN\nshot arrows4", src: `${EV}public class Main extends JPanel {
    int x = 60, y = 40;

    class Arrows extends KeyAdapter {                 //!
        @Override
        public void keyPressed(KeyEvent e) {          //!
            switch (e.getKeyCode()) {
                case KeyEvent.VK_LEFT:  x -= 20; break;
                case KeyEvent.VK_RIGHT: x += 20; break;
                case KeyEvent.VK_UP:    y -= 20; break;
                case KeyEvent.VK_DOWN:  y += 20; break;
            }
            repaint();
        }
    }

    Main() {
        setFocusable(true);                           //!
        addKeyListener(new Arrows());                 //!
    }

    @Override
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.BLUE);
        g.fillRect(x, y, 30, 30);
    }
${open("Arrow keys", 290, 170)}` },
  poll: { acts: "click Tea\nclick Juice\nclick Juice\nclick Coffee\nclick Juice\nclick Tea\nclick Juice\nshot poll", src: `${EV}class Bars extends JPanel {
    String[] names;
    int[] votes;
    Color[] colors = {Color.ORANGE, Color.BLUE, Color.GREEN};

    Bars(String[] names, int[] votes) {
        this.names = names;
        this.votes = votes;
    }

    @Override
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        for (int i = 0; i < votes.length; i++) {
            int h = votes[i] * 15;                          //!
            g.setColor(colors[i]);
            g.fillRect(30 + i * 100, 150 - h, 60, h);       //!
            g.setColor(Color.BLACK);
            g.drawString(names[i] + ": " + votes[i],
                30 + i * 100, 170);
        }
    }
}
//---
public class Main extends JPanel implements ActionListener {
    String[] names = {"Tea", "Coffee", "Juice"};
    int[] votes = {0, 0, 0};
    Bars bars = new Bars(names, votes);                     //!

    Main() {
        setLayout(new BorderLayout());
        JLabel title = new JLabel("What do you drink?", JLabel.CENTER);
        title.setFont(new Font("Serif", Font.BOLD, 24));
        add(title, BorderLayout.NORTH);
        add(bars, BorderLayout.CENTER);
        JPanel buttons = new JPanel();
        for (String n : names) {
            JButton b = new JButton(n);
            b.addActionListener(this);                      //!
            buttons.add(b);
        }
        add(buttons, BorderLayout.SOUTH);
    }

    public void actionPerformed(ActionEvent e) {
        for (int i = 0; i < names.length; i++) {
            if (e.getActionCommand().equals(names[i])) {    //!
                votes[i]++;
            }
        }
        bars.repaint();                                     //!
    }
//---
${open("Canteen Poll", 350, 290).slice(1)}` },
};
W.hidden = { acts: "", src: "" }; delete W.hidden;

const P = {
  fontInts: { out: "0 1 2\n3\nSerif 24\ntrue true", src: main(`System.out.println(Font.PLAIN + " " + Font.BOLD + " " + Font.ITALIC);
System.out.println(Font.BOLD | Font.ITALIC);
Font f = new Font("Serif", Font.BOLD | Font.ITALIC, 24);
System.out.println(f.getName() + " " + f.getSize());
System.out.println(f.isBold() + " " + f.isItalic());`, "import java.awt.Font;\n\n") },
  colour: { out: "255 153 51\ntrue\nfalse", src: main(`Color saffron = new Color(255, 153, 51);
System.out.println(saffron.getRed() + " "
    + saffron.getGreen() + " " + saffron.getBlue());
Color a = new Color(255, 0, 0);
System.out.println(a.equals(Color.RED));
System.out.println(a == Color.RED);`, "import java.awt.Color;\n\n") },
  colour256: { crash: "IllegalArgumentException: Color parameter outside of expected range: Blue", src: main(`new java.awt.Color(0, 0, 256);`) },
  door: { out: "Right edge: 120\nBottom edge: 80\ntrue\nfalse\ntrue", src: main(`Rectangle door = new Rectangle(20, 30, 100, 50);
System.out.println("Right edge: " + (door.x + door.width));
System.out.println("Bottom edge: " + (door.y + door.height));
System.out.println(door.contains(60, 40));
System.out.println(door.contains(60, 100));
door.y = door.y + 70;
System.out.println(door.contains(60, 100));`, "import java.awt.Rectangle;\n\n") },
  source: { out: "Plus 4\nTwice 8\nPlus 9", src: `import java.awt.event.*;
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
        m.plus.doClick();        // a click made by the program
        m.twice.doClick();
        m.plus.doClick();
    }
}` },
  noMethod: { error: "must implement the inherited abstract method ActionListener.actionPerformed(ActionEvent)", src: `import java.awt.event.*;
public class Main implements ActionListener { public void actionperformed(ActionEvent e) { } }` },
  textAdd: { out: "57\n12", src: main(`String a = "5", b = "7";        // as getText() gives them
System.out.println(a + b);
System.out.println(Integer.parseInt(a) + Integer.parseInt(b));`) },
};
module.exports = { P, W };
