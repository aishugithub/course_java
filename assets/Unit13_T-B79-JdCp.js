import{j as e,r as p}from"./index-BbVPAbyE.js";import{L as F,P as m,K as u,N as T}from"./Lesson-oks5YP7e.js";import{E as S}from"./ExamAnswer-CsmfTb_q.js";import{T as t,C as y,t as f,M as J}from"./CodeExercise-BXF8UIzw.js";import"./programs-DixL9Ug8.js";const w=(a,d=t.navy)=>({padding:"6px 12px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13,border:`1.5px solid ${a?d:t.border}`,background:a?d:t.card,color:a?"#fff":t.slate}),x=[["GUI",t.blue,"Graphical user interface: the user works with windows, buttons and pictures in place of typed commands. Java offers AWT and Swing.","The apps on your phone","import javax.swing.*;"],["Frame",t.blue,"The main window of a program, with a title bar and a border. In Swing it is an object of the class JFrame.","A picture frame: it holds the picture",'new JFrame("Ticket Counter")'],["Component and container",t.teal,"A component is a part the user sees, such as a button or a label. A container is a component that holds other components, such as a panel or a frame.","Plates on a tray",'panel.add(new JButton("OK"));'],["Font",t.purple,"An object of java.awt.Font that holds the name, the style and the size of the letters.","A costume for words",'new Font("Serif", Font.BOLD, 24)'],["Color",t.orange,"An object of java.awt.Color made of red, green and blue parts, each from 0 to 255.","Three lamps in every dot of the screen","new Color(255, 153, 51)"],["Graphics",t.green,"The object that Swing passes to paintComponent. Its methods draw lines, shapes and text on the component.","A pen that Swing lends you","g.fillOval(50, 40, 100, 100);"],["Layout manager",t.purple,"An object that decides the position and size of the components in a container, and works them out again when the window is resized.","An usher who seats the guests","setLayout(new GridLayout(4, 3));"],["Event delegation model",t.red,"The way Java handles events: the source, where the event happens, passes an event object to the listeners that registered with it.","Leaving your phone number with the watchman","button.addActionListener(this);"]];function v(){const[a,d]=p.useState({});return e.jsx("div",{style:{display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",margin:"6px 0 10px"},children:x.map(([s,i,r,l,n],o)=>e.jsx("div",{onClick:()=>d({...a,[o]:!a[o]}),style:{cursor:"pointer",minHeight:150,border:`2px solid ${i}`,borderRadius:14,padding:"12px 14px",background:a[o]?f(i,"0C"):t.card},children:a[o]?e.jsxs("div",{style:{fontSize:13.5,color:t.slate,lineHeight:1.55},children:[e.jsx("div",{style:{fontWeight:700,color:i,marginBottom:3},children:s}),r,e.jsxs("div",{style:{marginTop:6},children:["🌍 ",l]}),e.jsx("div",{style:{marginTop:6,fontFamily:y,fontSize:12.5,color:t.navy,background:t.codeBg,borderRadius:6,padding:"3px 7px"},children:n})]}):e.jsxs("div",{style:{height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",gap:6},children:[e.jsx("div",{style:{fontSize:18,fontWeight:700,color:i,textAlign:"center"},children:s}),e.jsx("div",{style:{fontSize:12,color:t.muted},children:"Say the definition aloud, then tap"})]})},s))})}const g={as:{a:"AWT",b:"Swing",rows:[["Package java.awt","a"],["Package javax.swing","b"],["Uses the components of the operating system (heavyweight)","a"],["Draws most components itself in Java (lightweight)","b"],["Looks different on each system","a"],["Can look the same on every system","b"],["Button, Label, Frame","a"],["JButton, JLabel, JFrame","b"],["Fewer components","a"],["More components: tables, trees, tabs","b"]]},fb:{a:"FlowLayout",b:"BorderLayout",rows:[["Places parts in a row, then in the next row","a"],["Places parts in five regions","b"],["Default of JPanel","a"],["Default of JFrame","b"],["Each part keeps its own size","a"],["Parts are stretched to fill their region","b"],["Any number of parts is shown","a"],["At most one part in each region","b"]]},bg:{a:"BorderLayout",b:"GridLayout",rows:[["Five regions of different sizes","a"],["Rows and columns of equal cells","b"],["add(part, BorderLayout.NORTH)","a"],["add(part): filled row by row","b"],["The centre gets the extra space","a"],["Every cell gets the same extra space","b"],["For the page of a window","a"],["For forms, keypads and calendars","b"]]},la:{a:"Listener interface",b:"Adapter class",rows:[["Used with implements","a"],["Used with extends","b"],["All its methods must be written","a"],["Only the needed methods are overridden","b"],["The class may still extend another class","a"],["The class cannot extend any other class","b"],["MouseListener, KeyListener","a"],["MouseAdapter, KeyAdapter","b"]]},df:{a:"drawRect()",b:"fillRect()",rows:[["Draws only the outline","a"],["Draws a solid rectangle","b"],["The inside keeps the old colour","a"],["The inside gets the current colour","b"],["Like drawing with a pen","a"],["Like painting with a brush","b"],["In the same way: drawOval, drawPolygon","a"],["In the same way: fillOval, fillPolygon","b"]]}};function L(){const[a,d]=p.useState("as"),[s,i]=p.useState({}),r=g[a],l=n=>r.rows.filter(([o,h])=>s[a+o]===n&&h===n).map(([o])=>o);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:Object.entries(g).map(([n,o])=>e.jsxs("button",{onClick:()=>d(n),style:w(a===n),children:[o.a," vs ",o.b]},n))}),e.jsx("div",{style:{display:"grid",gap:6},children:r.rows.map(([n,o])=>{const h=s[a+n];return h===o?null:e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${h?t.red:t.border}`,borderRadius:10,padding:"6px 10px",background:t.card},children:[e.jsx("span",{style:{flex:"1 1 240px",fontSize:14},children:n}),e.jsxs("button",{onClick:()=>i({...s,[a+n]:"a"}),style:w(!1,t.purple),children:["← ",r.a]}),e.jsxs("button",{onClick:()=>i({...s,[a+n]:"b"}),style:w(!1,t.teal),children:[r.b," →"]}),h&&e.jsx("span",{style:{fontSize:12.5,color:t.red},children:"Not that one"})]},n)})}),e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",marginTop:12,fontSize:14},children:[e.jsx("thead",{children:e.jsx("tr",{children:[r.a,r.b].map((n,o)=>e.jsx("th",{style:{textAlign:"left",padding:"8px 10px",background:f(o?t.teal:t.purple,"14"),color:o?t.teal:t.purple,border:`1px solid ${t.border}`},children:n},n))})}),e.jsx("tbody",{children:Array.from({length:r.rows.length/2}).map((n,o)=>e.jsx("tr",{children:["a","b"].map(h=>e.jsx("td",{style:{padding:"7px 10px",border:`1px solid ${t.border}`,color:t.slate,background:t.card,height:22},children:l(h)[o]||""},h))},o))})]}),e.jsx("div",{style:{fontSize:13,color:t.muted,marginTop:6},children:"Sort every statement; the exam-ready table fills itself in."})]})}const c="LIKELY EXAM QUESTION · SYLLABUS UNIT V",E=`Object
  +-- Component                       (java.awt)
        +-- Container
              +-- Window -- Frame -- JFrame
              +-- JComponent          (javax.swing)
                    +-- JPanel, JLabel, JButton
                    +-- JTextField, JCheckBox, JComboBox`,A=`import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Student Details");
        JPanel panel = new JPanel();
        panel.add(new JLabel("Name:"));
        panel.add(new JTextField(12));
        panel.add(new JButton("Save"));
        frame.add(panel);
        frame.setSize(360, 120);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,j=`+--------------------------------------+
| Student Details                 _ [] X|
+--------------------------------------+
|     Name: [____________]  ( Save )   |
|                                      |
+--------------------------------------+`,O=`import java.awt.Color;
import java.awt.Font;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Fonts and Colours");
        JLabel text = new JLabel("Welcome to Java", JLabel.CENTER);
        Font f = new Font("Serif", Font.BOLD | Font.ITALIC, 28);
        text.setFont(f);
        text.setForeground(Color.WHITE);
        text.setBackground(new Color(0, 0, 128));
        text.setOpaque(true);
        frame.add(text);
        frame.setSize(340, 160);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
        System.out.println(f.getName() + ", size " + f.getSize());
        System.out.println("Bold: " + f.isBold() + ", italic: " + f.isItalic());
        System.out.println("Blue part: " + text.getBackground().getBlue());
    }
}`,B=`import java.awt.*;
import javax.swing.*;

class Drawing extends JPanel {
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.RED);
        g.drawLine(20, 20, 120, 20);
        g.setColor(Color.BLUE);
        g.drawRect(20, 40, 100, 60);
        g.fillRect(140, 40, 100, 60);
        g.setColor(Color.MAGENTA);
        g.drawOval(20, 120, 100, 60);
        g.fillOval(140, 120, 60, 60);
        g.setColor(Color.GREEN);
        int[] x = {260, 310, 360};
        int[] y = {100, 40, 100};
        g.fillPolygon(x, y, 3);
        g.fillArc(260, 120, 60, 60, 0, 90);
        g.setColor(Color.BLACK);
        g.drawString("Shapes in Java", 140, 25);
    }
}

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Shapes");
        frame.add(new Drawing());
        frame.setSize(400, 240);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,I=`(0, 0) ----------------> x
   |
   |     (x, y) +----- w -----+
   |            |             |
   |            h             |
   |            |             |
   v            +-------------+
   y`,R=`FlowLayout                BorderLayout              GridLayout(2, 3)

+-------------------+     +-------------------+     +-----+-----+-----+
|  [1] [2] [3] [4]  |     |       NORTH       |     |  1  |  2  |  3  |
|      [5] [6]      |     +----+---------+----+     +-----+-----+-----+
|                   |     |WEST| CENTER  |EAST|     |  4  |  5  |  6  |
+-------------------+     +----+---------+----+     +-----+-----+-----+
                          |       SOUTH       |
                          +-------------------+`,M=`import java.awt.*;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Layouts");

        JPanel top = new JPanel(new FlowLayout());
        top.add(new JLabel("Number:"));
        top.add(new JTextField(10));

        JPanel keys = new JPanel(new GridLayout(3, 3, 4, 4));
        for (int i = 1; i <= 9; i++) {
            keys.add(new JButton("" + i));
        }

        frame.setLayout(new BorderLayout());
        frame.add(top, BorderLayout.NORTH);
        frame.add(keys, BorderLayout.CENTER);
        frame.add(new JButton("Call"), BorderLayout.SOUTH);

        frame.setSize(280, 300);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,P=`   1. register: button.addActionListener(listener)
 +------------------------------------------------------+
 |                                                      v
[Source] --- 2. event object (ActionEvent e) ---> [Listener]
 button      3. listener.actionPerformed(e)        runs your code`,D=`import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    JButton red = new JButton("Red");
    JButton blue = new JButton("Blue");
    JLabel label = new JLabel("Choose a colour");

    public Main() {
        add(red);
        add(blue);
        add(label);
        red.addActionListener(this);
        blue.addActionListener(this);
    }

    public void actionPerformed(ActionEvent e) {
        if (e.getSource() == red) {
            label.setText("You chose red");
        } else {
            label.setText("You chose blue");
        }
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Events");
        frame.add(new Main());
        frame.setSize(320, 120);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,b=`import java.awt.event.*;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Mouse");
        JLabel where = new JLabel("Click anywhere", JLabel.CENTER);
        where.addMouseListener(new MouseAdapter() {
            public void mousePressed(MouseEvent e) {
                where.setText(e.getX() + ", " + e.getY());
            }
        });
        frame.add(where);
        frame.setSize(300, 200);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,_=`import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    JTextField name = new JTextField(10);
    JComboBox<String> branch = new JComboBox<>(new String[] {"Cyber", "AIML", "IoT"});
    JCheckBox hostel = new JCheckBox("Hostel");
    JButton show = new JButton("Show");
    JLabel result = new JLabel("Fill in the form");

    public Main() {
        add(new JLabel("Name:"));
        add(name);
        add(branch);
        add(hostel);
        add(show);
        add(result);
        show.addActionListener(this);
    }

    public void actionPerformed(ActionEvent e) {
        String text = name.getText() + ", " + branch.getSelectedItem();
        if (hostel.isSelected()) {
            text = text + ", hostel";
        }
        result.setText(text);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Student Form");
        frame.add(new Main());
        frame.setSize(460, 120);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,G=`+--------------------------------------------------+
| Student Form                             _ [] X  |
+--------------------------------------------------+
| Name: [Asha______] [AIML  v] [x] Hostel ( Show ) |
|               Asha, AIML, hostel                 |
+--------------------------------------------------+`,N=`import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

class Board extends JPanel implements MouseListener, KeyListener {
    int x = 100, y = 60;

    Board() {
        setFocusable(true);
        addMouseListener(this);
        addKeyListener(this);
    }

    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.RED);
        g.fillOval(x - 10, y - 10, 20, 20);
    }

    public void mousePressed(MouseEvent e) {
        x = e.getX();
        y = e.getY();
        requestFocusInWindow();
        repaint();
    }
    public void mouseReleased(MouseEvent e) { }
    public void mouseClicked(MouseEvent e) { }
    public void mouseEntered(MouseEvent e) { }
    public void mouseExited(MouseEvent e) { }

    public void keyPressed(KeyEvent e) {
        if (e.getKeyCode() == KeyEvent.VK_LEFT) x = x - 10;
        if (e.getKeyCode() == KeyEvent.VK_RIGHT) x = x + 10;
        repaint();
    }
    public void keyReleased(KeyEvent e) { }
    public void keyTyped(KeyEvent e) { }
}

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Mouse and Keys");
        frame.add(new Board());
        frame.setSize(300, 200);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,z=[{id:"frames",tab:"Frames and components",source:c,marks:"5 or 14 marks",q:"What is a frame? Explain how a window is created with JFrame, and describe the common Swing components with a program.",three:"A frame is the main window of a GUI program, with a title bar and a border. In Swing it is an object of the class JFrame in the package javax.swing. Components such as JLabel, JTextField and JButton are put on a JPanel, the panel is added to the frame, and setVisible(true) shows it.",parts:[{h:"Definition",core:["A **GUI** (graphical user interface) lets the user work with windows, buttons and pictures. A **frame** is the **top-level window** of such a program. In Swing it is an object of **javax.swing.JFrame**."],more:["Real-life example: a picture frame. It holds the picture and hangs on the wall; the picture itself is on the panel inside."]},{h:"AWT and Swing",core:["**AWT** (java.awt) uses the components of the operating system and is called **heavyweight**. **Swing** (javax.swing) is built on AWT, draws most of its components itself, and is **lightweight**. Swing names begin with **J**."]},{h:"Component and container",core:["A **component** is a visible part such as a button. A **container** is a component that holds other components: JFrame, JPanel.",{pre:E,title:"Class hierarchy"}]},{h:"Steps to create a frame",core:['(1) Create it: `JFrame frame = new JFrame("Title");` (2) add the components: `frame.add(panel);` (3) set the size: `frame.setSize(360, 120);` or `frame.pack();` (4) `frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);` (5) show it: `frame.setVisible(true);`'],more:["A frame can also be made by **inheritance**: `class MyWindow extends JFrame`, with the settings in its constructor."]},{h:"Common components",core:[{table:[["Component","Use","Important methods"],["JLabel","shows text","setText(), setFont()"],["JButton","can be clicked","addActionListener()"],["JTextField","one line of input","getText(), setText()"],["JCheckBox","on or off","isSelected()"],["JComboBox","a list to choose from","getSelectedItem()"],["JPanel","groups other components","add(), setLayout()"]]}]},{h:"Program",core:[{code:A,gui:!0},{pre:j,title:"Output: draw the window"}]},{h:"Important methods of JFrame",full:!0,core:[{table:[["Method","Use"],["setTitle(String)","changes the title"],["setSize(w, h)","width and height in pixels"],["pack()","fits the frame to its contents"],["setLocationRelativeTo(null)","puts it in the middle of the screen"],["setResizable(false)","keeps its size fixed"],["setVisible(boolean)","shows or hides it"],["dispose()","closes this window"]]}]},{h:"Conclusion",core:["A Swing window is built from a JFrame, panels and components. The frame is created hidden, filled, and shown last with setVisible(true)."]}],check:{short:"definition, five steps, component and container, table of components, program with a drawing of the window.",full:"AWT and Swing, the class tree, extending JFrame, the methods table."}},{id:"components",tab:"Swing components",source:c,marks:"5 or 14 marks",q:"Explain the common Swing components (JLabel, JTextField, JCheckBox, JComboBox, JButton) with a program.",three:"Components are the visible parts of a window, in the package javax.swing. JLabel shows text, JTextField takes one line of input, JCheckBox is on or off, JComboBox lets the user choose one item from a list, and JButton is clicked to start an action. They are added to a panel, and the panel to a frame.",parts:[{h:"Definition",core:["A **component** is a part of a window that the user can see or use. Swing components are classes of **javax.swing**, and their names begin with **J**. Each is made with `new` and put into a container with `add()`."]},{h:"JLabel",core:["Shows a line of text that the user cannot edit. The program can change it with **setText()**.",{code:`JLabel result = new JLabel("Fill in the form");
result.setText("Saved");`,noRun:!0}]},{h:"JTextField",core:["A box for **one line of input**. The number in the constructor is its width in columns. **getText()** always returns a **String**.",{code:`JTextField name = new JTextField(10);
String s = name.getText();`,noRun:!0}],more:["A number must be converted: `int n = Integer.parseInt(field.getText());`. Text that is not a number throws **NumberFormatException**."]},{h:"JCheckBox",core:["A small box that is **ticked or not**. **isSelected()** returns true or false. Several check boxes can be ticked together."]},{h:"JComboBox",core:["A **drop-down list** from which one item is chosen. **getSelectedItem()** gives the item, **getSelectedIndex()** its position, counted from 0.",{code:`String[] names = {"Cyber", "AIML", "IoT"};
JComboBox<String> branch = new JComboBox<>(names);`,noRun:!0}]},{h:"JButton",core:["A button to be **clicked**. A click makes an **ActionEvent**, which goes to the listener registered with **addActionListener()**."]},{h:"Program",core:[{code:_,gui:!0},{pre:G,title:"Output after typing Asha, choosing AIML, ticking Hostel and clicking Show"}]},{h:"Summary table",full:!0,core:[{table:[["Component","Use","Read or change it with"],["JLabel","shows text","setText()"],["JTextField","one line of input","getText(), setText()"],["JCheckBox","yes or no","isSelected(), setSelected()"],["JComboBox","one choice from a list","getSelectedItem(), getSelectedIndex()"],["JButton","starts an action","addActionListener()"]]}],more:["Real-life example: an admission form. The printed words are labels, the blanks are text fields, the tick boxes are check boxes, and handing it in is the button."]},{h:"Conclusion",core:["Labels show, fields, check boxes and combo boxes take input, and buttons act. A form is made by putting them on a panel and reading them when the button is clicked."]}],check:{short:"definition, each of the five components with its main method, a program with a sketch of its window.",full:"converting text to a number, the summary table, the admission-form example."}},{id:"style",tab:"Fonts and colours",source:c,marks:"5 or 14 marks",q:"Explain the Font and Color classes in Java. Write a program that uses fonts and colours in a window.",three:'The class java.awt.Font holds the name, style and size of the letters: new Font("Serif", Font.BOLD, 24). The class java.awt.Color holds a colour as red, green and blue values from 0 to 255: new Color(255, 0, 0). They are applied to a component with setFont(), setForeground() and setBackground().',parts:[{h:"The Font class",core:["An object of **java.awt.Font** describes the letters by three values: `new Font(name, style, size)`. The **name** is the font family, the **style** is a constant, and the **size** is in points.",{code:`Font f = new Font("Serif", Font.BOLD, 24);
label.setFont(f);`,noRun:!0}]},{h:"Font names",core:["The five **logical fonts** are available on every system: **Serif, SansSerif, Monospaced, Dialog, DialogInput**."],more:["Other fonts, such as Arial, depend on the computer. If one is missing, Java uses a default font. All names can be read with `getAvailableFontFamilyNames()` of the class GraphicsEnvironment."]},{h:"Font styles",core:[{table:[["Constant","Value","Effect"],["Font.PLAIN","0","ordinary letters"],["Font.BOLD","1","thick letters"],["Font.ITALIC","2","slanting letters"],["Font.BOLD | Font.ITALIC","3","both together"]]}]},{h:"The Color class",core:["An object of **java.awt.Color** is a mixture of **red, green and blue (RGB)**, each from **0 to 255**: `new Color(255, 153, 51)`. Ready-made constants: `Color.RED`, `Color.BLUE`, `Color.YELLOW`, `Color.BLACK`, `Color.WHITE`."],more:["(0, 0, 0) is black and (255, 255, 255) is white. A value outside the range throws **IllegalArgumentException**.","`getRed()`, `getGreen()` and `getBlue()` give the parts; `darker()` and `brighter()` return a **new** colour."]},{h:"Applying them",core:["`setFont(f)` changes the letters, `setForeground(c)` the colour of the text, and `setBackground(c)` the colour behind it. A JLabel shows its background only after `setOpaque(true)`. While drawing, `g.setFont(f)` and `g.setColor(c)` are used."]},{h:"Program",core:[{code:O,out:`Serif, size 28
Bold: true, italic: true
Blue part: 128`,gui:!0},"The window shows Welcome to Java in white, bold, slanting letters on a navy blue background."]},{h:"Conclusion",core:["Font decides the shape of the text, Color its colour. The objects do nothing until a component uses them through its set methods."]}],check:{short:"Font constructor with three values, styles table, Color with RGB, the set methods, program.",full:"logical fonts, BOLD | ITALIC, IllegalArgumentException, setOpaque, darker and brighter."}},{id:"shapes",tab:"Drawing shapes",source:c,marks:"5 or 14 marks",q:"Explain how shapes are drawn in a Java window. Describe the methods of the Graphics class with a program.",three:"Shapes are drawn by extending JPanel and overriding paintComponent(Graphics g). The Graphics object has methods such as drawLine(), drawRect(), fillOval(), drawPolygon() and drawString(). The point (0, 0) is the top left corner; x grows to the right and y grows downwards.",parts:[{h:"The Graphics class",core:["**java.awt.Graphics** is an abstract class whose methods draw lines, shapes and text. Swing creates the object and passes it to the method **paintComponent(Graphics g)** of a component."]},{h:"Steps to draw",core:["(1) Make a class that **extends JPanel**. (2) **Override** `paintComponent(Graphics g)`. (3) Call `super.paintComponent(g)` first: it clears the panel. (4) Choose a colour with `g.setColor()` and draw. (5) Add an object of the class to a JFrame."]},{h:"Coordinate system",core:["The origin (0, 0) is the **top left corner**. x increases to the right, **y increases downwards**. The unit is the pixel.",{pre:I,title:"Position and size of a shape"}]},{h:"Methods",core:[{table:[["Method","Draws"],["drawLine(x1, y1, x2, y2)","a line between two points"],["drawRect(x, y, w, h), fillRect(...)","a rectangle: outline, filled"],["drawOval(x, y, w, h), fillOval(...)","an oval inside that box; a circle if w = h"],["drawArc(x, y, w, h, start, angle)","part of an oval, in degrees"],["drawPolygon(xs, ys, n)","a closed shape with n corners"],["drawRoundRect(x, y, w, h, aw, ah)","a rectangle with round corners"],["drawString(text, x, y)","text"]]}],more:["**draw** methods give the outline, **fill** methods the solid shape."]},{h:"Program",core:[{code:B,gui:!0},"The window shows a red line, two blue rectangles, two magenta ovals, a green triangle, a green quarter circle and a line of text."]},{h:"Painting and repaint()",full:!0,core:["paintComponent() is **called by Swing**, not by the program: when the window opens, is resized or is uncovered. When the data changes, the program calls **repaint()**, which asks Swing to paint again.","Shapes are painted in the order of the statements; a later shape covers an earlier one.","**Graphics2D**, a subclass of Graphics, adds thick lines (`setStroke`), rotation and smooth edges. Use it by casting: `Graphics2D g2 = (Graphics2D) g;`"]},{h:"Conclusion",core:["Override paintComponent() in a JPanel, use the Graphics object to draw, and call repaint() whenever the picture must change."]}],check:{short:"extends JPanel, paintComponent, origin at top left, table of methods, program with a sketch of the output.",full:"coordinate diagram, draw and fill, who calls paintComponent, repaint(), Graphics2D."}},{id:"layouts",tab:"Layout managers",source:c,marks:"5 or 14 marks",q:"What is a layout manager? Explain FlowLayout, BorderLayout and GridLayout with diagrams and a program.",three:"A layout manager is an object that arranges the components of a container: it decides their position and size. FlowLayout places them in rows, BorderLayout in five regions (NORTH, SOUTH, EAST, WEST, CENTER) and GridLayout in rows and columns of equal cells. It is set with setLayout().",parts:[{h:"Definition and need",core:["A **layout manager** is an object that decides the **position and size** of the components in a container. It arranges them again whenever the window is **resized**. It is set with `container.setLayout(new GridLayout(2, 3));`"],more:["Without it every component needs fixed pixel positions (`setLayout(null)`, `setBounds()`), which look wrong when the window, the font or the screen changes."]},{h:"FlowLayout",core:["Places the components **in a row, from left to right**, and starts a new row when there is no room. Each keeps its preferred size. It is the **default of JPanel**. Alignment and gaps can be given: `new FlowLayout(FlowLayout.LEFT, 10, 5)`."]},{h:"BorderLayout",core:["Divides the container into **five regions**: **NORTH, SOUTH, EAST, WEST, CENTER**. `add(button, BorderLayout.SOUTH)`. Each region holds **one** component, and the CENTER takes the space that is left. It is the **default of JFrame**."]},{h:"GridLayout",core:["Divides the container into **rows and columns of equal cells**, filled row by row. `new GridLayout(rows, columns, hgap, vgap)`. Every component is stretched to fill its cell."]},{h:"Diagram",core:[{pre:R,title:"The three layouts (draw all three)"}]},{h:"Program",core:[{code:M,gui:!0},"All three are used: a **flow** panel in the NORTH, a **grid** of nine buttons in the CENTER, and the frame's own **border** layout."]},{h:"Comparison",core:[{table:[["Point","FlowLayout","BorderLayout","GridLayout"],["Arrangement","rows, like words","five regions","equal cells"],["Default of","JPanel","JFrame","none"],["Size of a component","its own size","stretched to the region","all equal"],["Use","a row of buttons","the main window","forms, keypads"]]}]},{h:"Other layout managers",full:!0,core:["**BoxLayout** puts components in one row or one column. **CardLayout** shows one panel at a time, like a pack of cards. **GridBagLayout** is a grid whose cells can have different sizes.","**Nested panels**: real windows combine layouts, a panel with one layout inside a container with another."]},{h:"Conclusion",core:["Layout managers make windows that adapt to every size. Choose flow for a row, border for the page and grid for equal cells, and combine them with panels."]}],check:{short:"definition, the three layouts with default and constructor, three diagrams, program.",full:"why not fixed positions, the comparison table, other managers, nested panels."}},{id:"events",tab:"Event handling",source:c,marks:"5 or 14 marks",q:"Explain event handling in Java with the event delegation model. Write a program to handle button clicks.",three:"An event is an object that describes something the user did, such as a click. In the event delegation model the source (a button) passes the event to the listeners registered with it. The listener implements an interface such as ActionListener, and its method actionPerformed() handles the event.",parts:[{h:"Definition",core:["An **event** is a change in the state of a component caused by the user: a click, a key press, a mouse movement. **Event handling** is the code that responds to it. The classes are in **java.awt.event**."]},{h:"The event delegation model",core:["The work is divided among three objects. **Source**: the component where the event happens. **Event object**: holds the details, for example ActionEvent. **Listener**: the object that handles it. The source **delegates** (hands over) the event to the listener.",{pre:P,title:"Event delegation model"}],more:["Real-life example: you leave your phone number with the watchman. He calls only those who left a number. Without registration nobody is told, and there is no error message."]},{h:"Steps",core:["(1) **Implement** the listener interface: `class Main implements ActionListener`. (2) **Write its method**: `public void actionPerformed(ActionEvent e)`. (3) **Register** the listener with the source: `button.addActionListener(this);`"]},{h:"Events and listeners",core:[{table:[["Event","Listener","Methods"],["ActionEvent (button, Enter in a field)","ActionListener","actionPerformed()"],["MouseEvent","MouseListener","mousePressed(), mouseReleased(), mouseClicked(), mouseEntered(), mouseExited()"],["KeyEvent","KeyListener","keyPressed(), keyReleased(), keyTyped()"],["WindowEvent","WindowListener","windowClosing() and six more"],["ItemEvent (check box, combo box)","ItemListener","itemStateChanged()"]]}]},{h:"Program",core:[{code:D,gui:!0},"A click on Red shows **You chose red**; a click on Blue shows **You chose blue**. `e.getSource()` tells which button was clicked."]},{h:"Adapter classes",full:!0,core:["A listener interface with many methods needs all of them. An **adapter class** (MouseAdapter, KeyAdapter, WindowAdapter) has them all with **empty bodies**, so only the needed ones are overridden. It is often used with an **anonymous class**.",{code:b,gui:!0}]},{h:"Advantages and conclusion",core:["The code of the window is separate from the code that handles events; only registered listeners are told; one listener can serve many sources, and one source can have many listeners.","So event handling in Java is: implement, write the method, register."]}],check:{short:"definition, source, event object and listener with the diagram, three steps, table of listeners, program.",full:"the watchman example, adapter classes with a mouse program, advantages."}},{id:"input",tab:"Mouse and key events",source:c,marks:"5 or 14 marks",q:"Explain the handling of mouse events and key events in Java with a program.",three:"A mouse action makes a MouseEvent, handled by a MouseListener with five methods such as mousePressed(); getX() and getY() give the position. A key action makes a KeyEvent, handled by a KeyListener with three methods such as keyPressed(); getKeyCode() tells which key. The listeners are registered with addMouseListener() and addKeyListener().",parts:[{h:"Definition",core:["A **mouse event** happens when the user presses, releases, clicks or moves the mouse over a component. A **key event** happens when a key is pressed or released. The classes **MouseEvent** and **KeyEvent** are in **java.awt.event**."]},{h:"MouseListener",core:[{table:[["Method","Called when"],["mousePressed(MouseEvent e)","a mouse button goes down"],["mouseReleased(MouseEvent e)","the button comes up"],["mouseClicked(MouseEvent e)","it was pressed and released at one place"],["mouseEntered(MouseEvent e)","the pointer comes over the component"],["mouseExited(MouseEvent e)","the pointer leaves the component"]]},"`e.getX()` and `e.getY()` give the position of the pointer inside the component."],more:["Movement has its own interface, **MouseMotionListener**: mouseMoved() and mouseDragged()."]},{h:"KeyListener",core:[{table:[["Method","Called when"],["keyPressed(KeyEvent e)","any key goes down, arrow keys too"],["keyReleased(KeyEvent e)","the key comes up"],["keyTyped(KeyEvent e)","a key that gives a character was typed"]]},"`e.getKeyCode()` gives the key as a constant such as **KeyEvent.VK_LEFT**; `e.getKeyChar()` gives the character."]},{h:"Steps",core:["(1) Implement the listener interface. (2) Write **all** its methods; those not needed stay empty. (3) Register: `addMouseListener(this);` and `addKeyListener(this);` (4) If the picture must change, change the values and call **repaint()**."]},{h:"Focus",core:["Key events go only to the component that has the **focus**. A JPanel does not get it by itself: call **setFocusable(true)**, and `requestFocusInWindow()` when needed."]},{h:"Program",core:[{code:N,gui:!0},"The window shows a red ball. A mouse press **moves the ball to the pointer**; the left and right arrow keys move it 10 pixels at a time."]},{h:"Adapter classes",full:!0,core:["The six empty methods in the program are there only because the interfaces ask for them. With **MouseAdapter** and **KeyAdapter**, which already have empty methods, only the needed ones are overridden.",{code:b,gui:!0}]},{h:"Conclusion",core:["Mouse and key events follow the same model as a button click: a source, an event object and a registered listener. The event object says where or which key, and repaint() shows the result."]}],check:{short:"both event classes, the methods of MouseListener and KeyListener, getX, getY and getKeyCode, registration, program with a sketch.",full:"MouseMotionListener, focus, adapter classes with a program."}}],k=[["Create a window with a label and a button","JFrame, JPanel, add, setVisible(true)","Lesson 13.1"],["Show text in a chosen font","setFont(new Font(name, style, size))","Lesson 13.2"],["Coloured text on a coloured background","setForeground, setBackground, setOpaque(true)","Lesson 13.3"],["Traffic signal: three lamps","an array of Color, a loop, setOpaque(true)","Lesson 13.3"],["Draw a house or a flag","paintComponent, fillRect, fillPolygon","Lesson 13.4"],["Compare Flow, Border and Grid layouts","setLayout(new ...), nested panels","Lesson 13.5"],["Sign-in form","a GridLayout panel inside a BorderLayout frame","Lesson 13.5"],["Count the clicks of a button","actionPerformed: count++, setText","Lesson 13.6"],["One listener for two buttons","if (e.getSource() == red)","Lesson 13.6"],["Add two numbers from text fields","Integer.parseInt(field.getText()), catch NumberFormatException","Lesson 13.6"],["Draw a dot where the mouse is pressed","mousePressed: e.getX(), e.getY(), repaint()","Lesson 13.7"],["Move a box with the arrow keys","setFocusable(true), keyPressed, KeyEvent.VK_LEFT","Lesson 13.7"],["Bar chart and poll","int h = votes[i] * 15; fillRect; repaint() after a vote","Lesson 13.8"],["Currency converter with a GUI","JComboBox, getSelectedIndex, a rates array","Lab Exp 9"],["Change the font and colours of a text","JCheckBox isSelected, Font.BOLD | Font.ITALIC","Lab Exp 10"]];function C(){const[a,d]=p.useState(null);return e.jsx("div",{style:{display:"grid",gap:6,gridTemplateColumns:"repeat(auto-fit, minmax(230px, 1fr))",margin:"6px 0 10px"},children:k.map(([s,i,r],l)=>e.jsxs("div",{onClick:()=>d(a===l?null:l),style:{cursor:"pointer",border:`1.5px solid ${a===l?t.green:t.border}`,borderRadius:10,padding:"8px 12px",background:a===l?f(t.green,"08"):t.card},children:[e.jsx("div",{style:{fontWeight:700,fontSize:14},children:s}),a===l?e.jsxs("div",{style:{fontSize:13,marginTop:4},children:[e.jsx("span",{style:{fontFamily:y,color:t.green},children:i}),e.jsx("br",{}),e.jsx("span",{style:{fontFamily:J,fontSize:11,color:t.bronze},children:r})]}):e.jsx("div",{style:{fontSize:12,color:t.muted},children:"Name the key idea, then tap"})]},s))})}v.print=()=>({cards:x});L.print=()=>({diffs:g});C.print=()=>({programs:k});const K=[{label:"Flashcards",kicker:"DEFINITIONS",title:"Eight terms, one line each",blocks:[e.jsx(m,{children:"Every syllabus Unit V answer is built from these words. Say each definition aloud before you flip the card."}),e.jsx(v,{}),e.jsx(u,{children:"A frame holds panels, panels hold components, a layout manager seats them, Graphics draws, and a listener answers."})]},{label:"Differences",kicker:"DIFFERENTIATE",title:"Five pairs examiners love",blocks:[e.jsx(m,{children:"Sort the statements; the answer table builds itself."}),e.jsx(L,{}),e.jsxs(u,{children:["Write differences as a two-column table, each row comparing the ",e.jsx("em",{children:"same"})," aspect, with an example row at the end."]})]},{label:"Long Answer",kicker:"LONG ANSWER",title:"Frames · Components · Fonts and colours · Shapes · Layouts · Events · Mouse and keys",blocks:[e.jsxs(m,{children:["The seven long-answer questions of the question bank (syllabus Unit V). Pick a question, write your answer on paper, then compare. ",e.jsx("strong",{children:"Key points only"})," is the short, to-the-point answer; ",e.jsx("strong",{children:"Full answer"})," adds the extra programs, diagrams and tables."]}),e.jsx(S,{answers:z}),e.jsxs(T,{color:t.purple,icon:"💡",children:["The output of a window program is a ",e.jsx("strong",{children:"window"}),". In the exam, sketch it: a box with the title on top and the parts in their places. It takes a minute and earns marks."]}),e.jsx(u,{children:"Definition + diagram + each part with a code line + a program with a sketch of its window = a complete answer."})]},{label:"Programs",kicker:"PROGRAM QUESTIONS",title:"Fifteen programs, one key idea each",blocks:[e.jsx(m,{children:"The main programs of the question bank for sessions 38 to 45, and the lab. Before tapping, say the one idea that cracks it:"}),e.jsx(C,{}),e.jsx(u,{children:"In every GUI program write the imports, the five frame lines and, for events, the registration. These are the lines students forget."})]}],W=[{q:"Which package contains JFrame and JButton?",options:["java.awt.event","java.io","javax.swing","java.lang"],answer:2,explain:"Swing classes are in javax.swing; fonts, colours and layouts come from java.awt."},{q:"What is the default layout manager of a JFrame?",options:["BorderLayout","FlowLayout","GridLayout","CardLayout"],answer:0,explain:"JFrame: BorderLayout. JPanel: FlowLayout."},{q:"In the event delegation model, the listener must first be…",options:["Painted","Serialized","Made static","Registered with the source"],answer:3,explain:"For example with button.addActionListener(this)."},{q:"Which method do you override to draw on a JPanel?",options:["drawComponent()","paintComponent(Graphics g)","repaint()","setVisible()"],answer:1,explain:"Swing calls it with a Graphics object. repaint() only asks for it to be called."}];function Y(a){return e.jsx(F,{...a,unitId:"Unit13_T",crumb:"MODULE 13 › THEORY CORNER",title:"Theory Corner: Frames, Fonts, Colours, Shapes, Layouts and Events",sections:K,quiz:W,next:{title:"Module 13 complete! That was the last module of the syllabus",text:"From a first println to windows that answer a click: you have walked the whole path. Your programs in the lab are waiting: Experiments 9 and 10."}})}export{z as ANSWERS,Y as default};
