import{j as e,r as d}from"./index-C9e7-0AG.js";import{L as T,P as u,K as m,N as K}from"./Lesson-B6_0f_-C.js";import{F as x,T as c,t as M,C}from"./CodeExercise-CvzUjZnk.js";import{T as L,s as w,r as f,a as b,p}from"./lessonBits-bRRzjsPi.js";import"./programs-CdkkHBfw.js";function A(){const[t,a]=d.useState([]),r=d.useRef(null),o=(s,n)=>{const i=n.currentTarget.getBoundingClientRect(),h=Math.round((n.clientX-i.left)*300/i.width),l=Math.round((n.clientY-i.top)*130/i.height);return a(E=>[...E,s==="mouseEntered(e)"||s==="mouseExited(e)"?s:`${s}   x = ${h}, y = ${l}`].slice(-7)),`${h},${l}`};return e.jsxs("div",{style:f,children:[e.jsx("div",{style:{width:300,maxWidth:"100%"},children:e.jsx("div",{role:"img","aria-label":"Pad: move the mouse in, click, move out",onPointerEnter:s=>o("mouseEntered(e)",s),onPointerLeave:s=>o("mouseExited(e)",s),onPointerDown:s=>{r.current=o("mousePressed(e)",s)},onPointerUp:s=>{o("mouseReleased(e)",s)===r.current&&o("mouseClicked(e)",s)},style:{height:130,background:"#eee",border:`1.5px solid ${c.borderStrong}`,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",color:c.slate,fontSize:14,userSelect:"none",cursor:"crosshair"},children:"Come in, click, drag, go out"})}),e.jsx("div",{style:{...b,margin:0,flex:"1 1 260px",minHeight:150},children:t.length?t.join(`
`):"(Java calls nothing yet)"})]})}function S(){const[t,a]=d.useState(40),[r,o]=d.useState(40);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:f,children:[e.jsx(x,{title:"Box",width:260,height:70,children:e.jsx("div",{style:{position:"absolute",left:r,top:18,width:34,height:34,background:"#1565C0"}})}),e.jsx("div",{style:{...b,margin:0},children:`x in memory:      ${t}
x on the screen:  ${r}`})]}),e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("button",{onClick:()=>a(t>=200?0:t+40),style:p(!1),children:"x = x + 40;"}),e.jsx("button",{onClick:()=>o(t),style:p(!0,c.green),children:"repaint();"})]}),e.jsx("div",{style:w,children:t!==r?"The number changed, but nobody told Swing. The screen still shows the old picture.":"Memory and picture agree."})]})}function F(){const[t,a]=d.useState(!1);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>a(!1),style:p(!t,c.orange),children:"implements MouseListener"}),e.jsx("button",{onClick:()=>a(!0),style:p(t,c.green),children:"extends MouseAdapter"})]}),e.jsx("div",{style:b,children:t?`class Pen extends MouseAdapter {
    public void mousePressed(MouseEvent e) {
        // the one you want
    }
}`:`class Pen implements MouseListener {
    public void mousePressed(MouseEvent e) {
        // the one you want
    }
    public void mouseReleased(MouseEvent e) { }
    public void mouseClicked(MouseEvent e) { }
    public void mouseEntered(MouseEvent e) { }
    public void mouseExited(MouseEvent e) { }
}`}),e.jsx("div",{style:w,children:t?"An adapter is a class that already has all the methods, empty. You override only what you need. The price: a class can extend only one class, so a JPanel can't be a MouseAdapter as well. Use a separate class or an anonymous one.":"An interface is a promise, and MouseListener promises five methods. All five must be there, even the empty ones."})]})}const v=`import java.awt.*;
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
}`,k=`import java.awt.*;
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
}`,P=`import java.awt.event.KeyEvent;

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
}`,j=`import java.awt.*;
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
}`,_=j.replace(/            switch \(e[\s\S]*?            repaint\(\);\n/,`            // e.getKeyCode() is one of KeyEvent.VK_LEFT, VK_RIGHT, VK_UP, VK_DOWN
            // move x or y by 20, then ask for a new picture

`).replace(`        setFocusable(true);
        addKeyListener(new Arrows());
`,`        // this panel may have the keyboard: setFocusable(true)
        // sign up a new Arrows() with addKeyListener

`),g="javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);",V={dot:{id:"dot",kind:"type",gui:!0,title:"A dot where you click",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how does a drawing program know where to paint? Press the mouse anywhere in the window: a red dot appears there, and the place is printed."]}),show:v,typeLines:[9,10,11,13,14,19],solution:v,picture:e.jsx(x,{title:"Click anywhere",width:250,height:100,children:e.jsx("div",{style:{position:"absolute",left:150,top:40,width:18,height:18,borderRadius:9,background:"#f00"}})}),tests:[{label:"The checker clicks at two places",look:`${g}
FhT.click(p, 120, 60);
System.out.println("Colour at (120, 60): " + FhT.pixel(p, 120, 60));
FhT.click(p, 40, 100);
System.out.println("Colour at (40, 100): " + FhT.pixel(p, 40, 100));`,expect:`Dot at 120, 60
Colour at (120, 60): red
Dot at 40, 100
Colour at (40, 100): red`}],requires:[{re:/\brepaint\s*\(\s*\)/,msg:"Call repaint() after x and y have changed, or the user sees nothing new."}],hints:["class Pen extends MouseAdapter {   and   public void mousePressed(MouseEvent e) {",'x = e.getX();   The println line is: System.out.println("Dot at " + x + ", " + y);',"repaint();   and in the constructor:   addMouseListener(new Pen());"]},fixLamp:{id:"fixLamp",kind:"fix",gui:!0,title:"Bug: the lamp stays dark",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," each click should switch the lamp on or off. The variable ",e.jsx("code",{children:"on"})," really changes, but the lamp stays grey. Who has to be told?"]}),starter:k,solution:k.replace(`                on = !on;
`,`                on = !on;
                repaint();
`),tests:[{label:"The checker clicks the lamp",look:`${g}
FhT.click(p, 130, 70);
System.out.println("After one click: " + FhT.pixel(p, 130, 70));
FhT.click(p, 130, 70);
System.out.println("After two clicks: " + FhT.pixel(p, 130, 70));`,expect:`After one click: yellow
After two clicks: gray`}],requires:[{re:/mousePressed[\s\S]*?on\s*=\s*!\s*on\s*;[\s\S]*?\brepaint\s*\(\s*\)|mousePressed[^}]*\brepaint\s*\(\s*\)/,msg:"The value changes, but the screen keeps the old picture. In mousePressed, ask Swing for a new one."}],hints:["Swing calls paintComponent when it sees a reason to. A changed variable is not one it can see.","Add repaint(); after on = !on;"]},traceKeys:{id:"traceKeys",kind:"predict",gui:!0,title:"Predict: four keys",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",e.jsx("code",{children:"KeyEvent.VK_UP"})," is the number of the up-arrow key. The box starts at 100, 100. Where is it after each key? (Which way does y grow?)"]}),code:P,solution:`120, 100
120, 80
120, 80
120, 100`,hints:["Up means a smaller y.","The key A has no case, so nothing moves. The line is still printed."]},arrows:{id:"arrows",kind:"complete",gui:!0,title:"Move the box with the arrow keys",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how does a game move its player? Finish ",e.jsx("code",{children:"keyPressed"})," so that each arrow key moves the blue box by 20 pixels, and sign the listener up. (Click in the window once, so that it gets the keyboard.)"]}),starter:_,solution:j,picture:e.jsx(x,{title:"Arrow keys",width:250,height:100,children:e.jsx("div",{style:{position:"absolute",left:90,top:40,width:28,height:28,background:"#00f"}})}),tests:[{label:"The checker presses Right, Right, Down, Left, Up, Up",look:`${g}
System.out.println("May have the keyboard: " + p.isFocusable());
System.out.println("Listeners: " + p.getKeyListeners().length);
int[] keys = {39, 39, 40, 37, 38, 38};
String[] names = {"Right", "Right", "Down", "Left", "Up", "Up"};
int[][] at = {{120, 60}, {140, 60}, {140, 80}, {120, 80}, {120, 60}, {120, 40}};
for (int i = 0; i < keys.length; i++) {
FhT.key(p, keys[i]);
boolean ok = FhT.pixel(p, at[i][0] + 1, at[i][1] + 1).equals("blue") && !FhT.pixel(p, at[i][0] - 1, at[i][1] + 1).equals("blue") && !FhT.pixel(p, at[i][0] + 1, at[i][1] - 1).equals("blue");
System.out.println(names[i] + ": box at " + at[i][0] + ", " + at[i][1] + (ok ? "" : "? It is not there"));
}`,expect:`May have the keyboard: true
Listeners: 1
Right: box at 120, 60
Right: box at 140, 60
Down: box at 140, 80
Left: box at 120, 80
Up: box at 120, 60
Up: box at 120, 40`}],requires:[{re:/\brepaint\s*\(\s*\)/,msg:"Call repaint() after the box has moved."}],hints:["switch (e.getKeyCode()) { case KeyEvent.VK_LEFT: x -= 20; break;  and three more","Up makes y smaller: y -= 20;  Then repaint();","setFocusable(true);  addKeyListener(new Arrows());"]}},y=V;function O(){const[t,a]=d.useState([100,40]),[r,o]=d.useState("Use the buttons as if they were the arrow keys."),s=(n,i,h)=>{const l=[Math.max(0,Math.min(230,t[0]+n)),Math.max(0,Math.min(70,t[1]+i))];a(l),o(`keyPressed: e.getKeyCode() == KeyEvent.${h}, so ${n?"x":"y"} ${n+i>0?"+=":"-="} 20; repaint();`)};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx(x,{title:"Arrow keys",width:260,height:100,children:e.jsx("div",{style:{position:"absolute",left:t[0],top:t[1],width:30,height:30,background:"#00f"}})}),e.jsx("div",{style:{display:"flex",gap:6,marginTop:8},children:[["◀",-20,0,"VK_LEFT"],["▲",0,-20,"VK_UP"],["▼",0,20,"VK_DOWN"],["▶",20,0,"VK_RIGHT"]].map(([n,i,h,l])=>e.jsx("button",{"aria-label":l,onClick:()=>s(i,h,l),style:p(!1),children:n},l))}),e.jsx("div",{style:{...w,fontFamily:C,fontSize:13},children:r})]})}const R=[{label:"The Mouse",kicker:"FIVE METHODS",title:"Every move of the mouse calls a method",blocks:[e.jsxs(u,{children:['A button only says "I was clicked". A drawing needs more: where was the mouse, and was it pressed or let go? For that there is ',e.jsx("code",{children:"MouseListener"}),", with five methods. Use this pad and watch which ones Java would call:"]}),e.jsx(A,{}),e.jsxs(u,{children:["The event object knows the place: ",e.jsx("code",{children:"e.getX()"})," and ",e.jsx("code",{children:"e.getY()"}),", measured from the top left corner of the component. For drags and moves there is a second listener, ",e.jsx("code",{children:"MouseMotionListener"}),", with ",e.jsx("code",{children:"mouseDragged"})," and ",e.jsx("code",{children:"mouseMoved"}),"."]}),e.jsx(m,{children:"One click calls three methods: pressed, released, clicked. Use mousePressed for drawing: it reacts at once, even if the hand slips."})]},{label:"repaint()",kicker:"CHANGE, THEN ASK",title:"A new value is not yet a new picture",blocks:[e.jsxs(u,{children:["The listener changes a field; ",e.jsx("code",{children:"paintComponent"})," reads the field and draws. Between the two stands one short line. Try leaving it out:"]}),e.jsx(S,{}),e.jsx(m,{children:"Listener: change the fields, then repaint(). paintComponent: draw what the fields say. Never draw inside the listener."})]},{label:"Adapters",kicker:"FIVE METHODS, ONE NEEDED",title:"Skip the empty ones with an adapter class",blocks:[e.jsx(F,{}),e.jsx(L,{head:["Listener","Adapter","Its methods"],rows:[["ActionListener","(none: it has only one method)","actionPerformed"],["MouseListener","MouseAdapter","mousePressed, mouseReleased, mouseClicked, mouseEntered, mouseExited"],["MouseMotionListener","MouseAdapter too","mouseDragged, mouseMoved"],["KeyListener","KeyAdapter","keyPressed, keyReleased, keyTyped"],["WindowListener","WindowAdapter","windowClosing, windowOpened and five more"]]}),e.jsx(m,{children:"An adapter class implements a listener interface with empty methods, so that you override only the ones you want."})]},{label:"The Keys",kicker:"WHICH KEY?",title:"KeyListener and the VK numbers",blocks:[e.jsxs(u,{children:["Every key has a number, and ",e.jsx("code",{children:"KeyEvent"})," has a name for each: ",e.jsx("code",{children:"VK_LEFT"}),", ",e.jsx("code",{children:"VK_ENTER"}),", ",e.jsx("code",{children:"VK_A"}),". In ",e.jsx("code",{children:"keyPressed"}),", ",e.jsx("code",{children:"e.getKeyCode()"})," tells you which one went down:"]}),e.jsx(O,{}),e.jsxs(K,{color:c.red,icon:"⚠️",children:["Only the component that has the ",e.jsx("strong",{children:"focus"})," hears the keyboard, and a JPanel normally doesn't get it. So write ",e.jsx("code",{children:"setFocusable(true);"})," in its constructor. If keys do nothing, look for that line first."]}),e.jsx(m,{children:"setFocusable(true), addKeyListener, and a switch on e.getKeyCode()."})]},{label:"Code It",kicker:"HANDS ON",title:"Draw with the mouse, steer with the keys",blocks:[y.dot,y.fixLamp,y.traceKeys,y.arrows,e.jsx("div",{style:{...w,background:M(c.teal,"10"),padding:"10px 14px",borderRadius:10},children:"You now have every piece: a frame, fonts, colours, shapes, layouts, events. The capstone puts all six into one program."})]}],D=[{q:"A listener changes x, but the drawing stays the same. What is missing?",options:["repaint()","pack()","super.paintComponent(g)","A second listener"],answer:0,explain:"repaint() asks Swing to call paintComponent again, which then uses the new x."},{q:"Why use MouseAdapter and not MouseListener?",options:["It is faster","It works without addMouseListener","It needs only the methods you want","It also listens to keys"],answer:2,explain:"The interface has five methods, and all must be written. The adapter has them already, empty."},{q:"Your KeyListener on a JPanel hears nothing. What do you check first?",options:["The keyboard","setFocusable(true)","The size of the frame","The colour of the panel"],answer:1,explain:"Only the component with the focus gets key events, and a panel must be allowed to have it."},{q:"In which order are the methods called for one click?",options:["clicked, pressed, released","released, pressed, clicked","pressed, clicked, released","pressed, released, clicked"],answer:3,explain:"The button goes down, comes up, and only then it counts as a click."}];function q(t){return e.jsx(T,{...t,unitId:"Unit13_7",crumb:"MODULE 13 › LESSON 13.7",title:"Mouse and Keys",sections:R,quiz:D,next:{title:"Lesson 13.8 — Capstone: The Canteen Poll",text:"Tea, coffee or juice? Three buttons, three growing bars, and a winner."}})}export{V as EXERCISES,q as default};
