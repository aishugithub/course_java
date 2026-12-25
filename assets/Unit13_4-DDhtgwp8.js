import{j as e,r as m}from"./index-BBA-k3iv.js";import{L as A,P as c,N as L,K as g}from"./Lesson-D8n16b2K.js";import{F as p,T as y}from"./CodeExercise-UW3DOjoI.js";import{a as j,T as F,p as b,r as S,S as w,s as W}from"./lessonBits-CDu1Qi6e.js";import"./programs-DqY4jRIF.js";const u={drawRect:{args:(t,o,i,r)=>`${t}, ${o}, ${i}, ${r}`,el:(t,o,i,r)=>e.jsx("rect",{x:t,y:o,width:i,height:r,fill:"none",stroke:"#1565C0",strokeWidth:"2"})},fillRect:{args:(t,o,i,r)=>`${t}, ${o}, ${i}, ${r}`,el:(t,o,i,r)=>e.jsx("rect",{x:t,y:o,width:i,height:r,fill:"#1565C0"})},fillOval:{args:(t,o,i,r)=>`${t}, ${o}, ${i}, ${r}`,el:(t,o,i,r)=>e.jsx("ellipse",{cx:t+i/2,cy:o+r/2,rx:i/2,ry:r/2,fill:"#1565C0"})},drawLine:{args:(t,o,i,r)=>`${t}, ${o}, ${t+i}, ${o+r}`,el:(t,o,i,r)=>e.jsx("line",{x1:t,y1:o,x2:t+i,y2:o+r,stroke:"#1565C0",strokeWidth:"2"})}};function M(){const[t,o]=m.useState("fillRect"),[i,r]=m.useState([60,40,120,70]),a=n=>R=>r(i.map((O,E)=>n===E?R:O)),[s,l,h,d]=i;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.keys(u).map(n=>e.jsx("button",{onClick:()=>o(n),style:b(n===t,y.blue),children:n},n))}),e.jsxs("div",{style:S,children:[e.jsxs("svg",{viewBox:"-26 -18 346 226",width:"360",style:{maxWidth:"100%",background:"#fff",border:`1px solid ${y.borderStrong}`,borderRadius:8},children:[e.jsx("rect",{x:"0",y:"0",width:"320",height:"208",fill:"#eee"}),[0,50,100,150,200,250,300].map(n=>e.jsxs("g",{children:[e.jsx("line",{x1:n,y1:"0",x2:n,y2:"208",stroke:"#d5d5d5"}),e.jsx("text",{x:n,y:"-5",fontSize:"10",textAnchor:"middle",fill:"#666",children:n}),n<=200&&e.jsxs(e.Fragment,{children:[e.jsx("line",{x1:"0",y1:n,x2:"320",y2:n,stroke:"#d5d5d5"}),e.jsx("text",{x:"-4",y:n+4,fontSize:"10",textAnchor:"end",fill:"#666",children:n})]})]},n)),t!=="drawLine"&&t!=="drawRect"&&t!=="fillRect"&&e.jsx("rect",{x:s,y:l,width:h,height:d,fill:"none",stroke:"#c62828",strokeDasharray:"4 3"}),u[t].el(s,l,h,d),e.jsx("circle",{cx:s,cy:l,r:"4",fill:"#c62828"})]}),e.jsxs("div",{style:{display:"grid",gap:4},children:[e.jsx(w,{label:"x",value:s,min:0,max:200,step:10,onChange:a(0)}),e.jsx(w,{label:"y",value:l,min:0,max:140,step:10,onChange:a(1)}),e.jsx(w,{label:t==="drawLine"?"across":"width",value:h,min:10,max:120,step:10,onChange:a(2)}),e.jsx(w,{label:t==="drawLine"?"down":"height",value:d,min:10,max:100,step:10,onChange:a(3)})]})]}),e.jsx("div",{style:j,children:`g.${t}(${u[t].args(s,l,h,d)});`}),e.jsx("div",{style:W,children:t==="drawLine"?"A line has a start (the red dot) and an end: x1, y1, x2, y2.":t==="fillOval"?"An oval is described by the box round it (dashed). The red dot is the corner of that box, not the centre. Equal width and height give a circle.":"x, y is the top left corner (the red dot); then the width and the height."})]})}const v=[[`g.setColor(Color.CYAN);
g.fillRect(0, 0, 300, 130);`,e.jsx("rect",{width:"300",height:"130",fill:"#0ff"},"a")],[`g.setColor(Color.YELLOW);
g.fillOval(200, 20, 60, 60);`,e.jsx("circle",{cx:"230",cy:"50",r:"30",fill:"#ff0"},"b")],[`g.setColor(Color.GREEN);
g.fillRect(0, 100, 300, 60);`,e.jsx("rect",{y:"100",width:"300",height:"60",fill:"#0f0"},"c")]];function $(){const[t,o]=m.useState(1);return e.jsxs("div",{style:S,children:[e.jsxs("div",{style:{flex:"1 1 280px"},children:[e.jsx("div",{style:j,children:v.map(([i],r)=>e.jsx("div",{style:{opacity:r<t?1:.35,marginBottom:4},children:i},i))}),e.jsx("button",{onClick:()=>o(t===3?1:t+1),style:b(!0),children:t===3?"Start again":"Next lines ▶"})]}),e.jsx(p,{title:"Morning",width:300,height:160,children:e.jsx("svg",{width:"300",height:"160",children:v.slice(0,t).map(i=>i[1])})})]})}const N=({s:t=1})=>e.jsxs("svg",{width:300*t,height:200*t,viewBox:"0 0 300 200",children:[e.jsx("rect",{width:"300",height:"200",fill:"#eee"}),e.jsx("rect",{x:"50",y:"30",width:"180",height:"40",fill:"rgb(255,153,51)"}),e.jsx("rect",{x:"50",y:"70",width:"180",height:"40",fill:"#fff"}),e.jsx("rect",{x:"50",y:"110",width:"180",height:"40",fill:"rgb(19,136,8)"}),e.jsx("circle",{cx:"140",cy:"90",r:"17",fill:"none",stroke:"rgb(0,0,128)"})]}),P=()=>e.jsxs("svg",{width:"270",height:"185",viewBox:"0 0 360 246",children:[e.jsx("rect",{x:"100",y:"100",width:"160",height:"100",fill:"rgb(255,200,0)"}),e.jsx("polygon",{points:"90,100 180,40 270,100",fill:"#f00"}),e.jsx("rect",{x:"165",y:"150",width:"30",height:"50",fill:"#00f"}),e.jsx("text",{x:"150",y:"225",fontSize:"13",fontWeight:"700",children:"My house"})]}),C=`import java.awt.*;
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
}`,k=`import java.awt.*;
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
}`,J=k.replace(`        g.setColor(Color.YELLOW);
        g.fillOval(200, 20, 60, 60);
`,"").replace(`        g.fillRect(0, 0, 300, 130);
`,`        g.fillRect(0, 0, 300, 130);
        g.setColor(Color.YELLOW);
        g.fillOval(200, 20, 60, 60);
`),I=`import java.awt.Rectangle;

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
}`,T=`import java.awt.*;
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
}`,q=T.replace(/        g\.setColor\(new Color\(255[\s\S]*?34\);\n/,`        // three stripes, each 180 wide and 40 high, starting at x = 50:
        //   y = 30:  saffron, new Color(255, 153, 51)
        //   y = 70:  white
        //   y = 110: green, new Color(19, 136, 8)
        // the wheel: a navy circle, new Color(0, 0, 128), only its outline,
        //   in a box at 123, 73 that is 34 wide and 34 high

`),f=(...t)=>`javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
${t.map(([o,i,r])=>`System.out.println("${o} (${i}, ${r}): " + FhT.pixel(p, ${i}, ${r}));`).join(`
`)}`,B={house:{id:"house",kind:"type",gui:!0,title:"Draw a house",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," what shapes is a house made of? Draw one: an orange rectangle for the walls, a red triangle for the roof, a blue door, and its name underneath."]}),show:C,typeLines:[4,6,9,13,17,18],solution:C,picture:e.jsx(p,{title:"House",width:270,height:185,children:e.jsx(P,{})}),tests:[{label:"The colours of your drawing",look:f(["Walls",120,180],["Roof",180,70],["Door",180,170],["Outside",20,20]),expect:`Walls (120, 180): orange
Roof (180, 70): red
Door (180, 170): blue
Outside (20, 20): 238,238,238`}],requires:[{re:/g\s*\.\s*drawString\s*\(\s*"My house"/,msg:'Write the name under the house with g.drawString("My house", 150, 225).'}],hints:["public class Main extends JPanel {   and   public void paintComponent(Graphics g) {","g.fillRect(100, 100, 160, 100);   and   g.fillPolygon(x, y, 3);",'g.drawString("My house", 150, 225);   Line 18 is the } that ends paintComponent.']},fixSun:{id:"fixSun",kind:"fix",gui:!0,title:"Bug: the sun doesn't rise",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the picture has a sky, a field, and a yellow sun at the top right. Only the sun is missing, though its two lines are there. What happened to it?"]}),starter:k,solution:J,picture:e.jsx(p,{title:"Morning",width:225,height:150,children:e.jsxs("svg",{width:"225",height:"150",viewBox:"0 0 300 200",children:[e.jsx("rect",{width:"300",height:"130",fill:"#0ff"}),e.jsx("rect",{y:"130",width:"300",height:"70",fill:"#0f0"}),e.jsx("circle",{cx:"230",cy:"50",r:"30",fill:"#ff0"})]})}),tests:[{label:"The colours of your drawing",look:f(["Sun",230,50],["Sky",50,50],["Field",50,160]),expect:`Sun (230, 50): yellow
Sky (50, 50): cyan
Field (50, 160): green`}],hints:["Java paints in the order of the lines, like a painter with thick paint.","Move the two sun lines below the two sky lines."]},traceRect:{id:"traceRect",kind:"predict",gui:!0,title:"Predict: inside or outside?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",e.jsx("code",{children:"java.awt.Rectangle"}),' only remembers x, y, width and height; it draws nothing. Games use it to ask "did the mouse hit this box?" Remember that y grows ',e.jsx("strong",{children:"downwards"}),". What is printed?"]}),code:I,solution:`Right edge: 120
Bottom edge: 80
true
false
true`,hints:["The box reaches from y = 30 down to y = 80. Is 100 inside?","Adding 70 to y moves the box down: now it reaches from 100 to 150."]},flag:{id:"flag",kind:"make",gui:!0,title:"The tricolour",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," can you draw our flag with three rectangles and a circle? The sizes and colours are in the comments. (The 24 spokes of the wheel wait for you in this lesson's Extra Mile.)"]}),starter:q,solution:T,picture:e.jsx(p,{title:"Flag",width:225,height:150,children:e.jsx(N,{s:.75})}),tests:[{label:"The colours of your drawing",look:f(["Top",60,50],["Middle",60,90],["Bottom",60,130],["Wheel",123,90],["Inside the wheel",140,90]),expect:`Top (60, 50): 255,153,51
Middle (60, 90): white
Bottom (60, 130): 19,136,8
Wheel (123, 90): 0,0,128
Inside the wheel (140, 90): white`}],hints:["Each stripe is two lines: g.setColor(new Color(255, 153, 51));  g.fillRect(50, 30, 180, 40);","The next stripes start at y = 70 and y = 110.","The wheel: g.setColor(new Color(0, 0, 128));  g.drawOval(123, 73, 34, 34);"]}},x=B,D=[{label:"The Canvas",kicker:"A PANEL YOU PAINT",title:"Java calls you when it is time to paint",blocks:[e.jsxs(c,{children:["A window gets covered, uncovered, made bigger, closed and opened. Each time, its picture has to be painted again. So you don't draw once. You write down ",e.jsx("strong",{children:"how"})," to draw, in a method called ",e.jsx("code",{children:"paintComponent"}),", and Swing calls it whenever it needs to."]}),e.jsx("div",{style:j,children:`public class Main extends JPanel {                 // 1. a panel of your own
    @Override
    public void paintComponent(Graphics g) {       // 2. Swing hands you a pen: g
        super.paintComponent(g);                   // 3. wipe the panel clean first
        g.setColor(Color.RED);                     // 4. dip the pen in red
        g.fillOval(50, 40, 100, 100);              // 5. draw
    }
}`}),e.jsxs(L,{color:y.red,icon:"⚠️",children:["You never call ",e.jsx("code",{children:"paintComponent"})," yourself. And spell it exactly: ",e.jsx("code",{children:"paintcomponent"})," is a different method that nobody calls. ",e.jsx("code",{children:"@Override"})," makes the compiler catch that mistake."]}),e.jsx(g,{children:"Extend JPanel, override paintComponent, draw with g. This is overriding (Lesson 10.3) at work: Swing calls its own method, and yours runs."})]},{label:"The Pen",kicker:"x, y, WIDTH, HEIGHT",title:"Say where, then how big",blocks:[e.jsxs(c,{children:["The point (0, 0) is the ",e.jsx("strong",{children:"top left"})," corner. x grows to the right, as in maths. But y grows ",e.jsx("strong",{children:"down"}),", like the lines of a page. Move the sliders:"]}),e.jsx(M,{}),e.jsx(F,{head:["Method","What it draws"],rows:[["drawLine(x1, y1, x2, y2)","A line from one point to another"],["drawRect / fillRect(x, y, w, h)","A rectangle: outline / filled"],["drawRoundRect(x, y, w, h, aw, ah)","A rectangle with round corners"],["drawOval / fillOval(x, y, w, h)","An oval inside that box; a circle when w = h"],["drawArc / fillArc(x, y, w, h, start, turn)","A piece of an oval, in degrees; 0 is at 3 o'clock"],["drawPolygon / fillPolygon(xs, ys, n)","A shape with n corners, given as two arrays"],["drawString(text, x, y)","Text; y is the line the letters stand on"],["setColor(c) / setFont(f)","The colour and font for everything drawn after it"]]}),e.jsx(g,{children:"draw… gives the outline, fill… the solid shape. The first two numbers say where, the next two how big."})]},{label:"Order Matters",kicker:"THICK PAINT",title:"What you paint last lies on top",blocks:[e.jsx(c,{children:"Java works like a painter with thick paint. Every new shape covers whatever was there before it:"}),e.jsx($,{}),e.jsx(g,{children:"Background first, details last."})]},{label:"Code It",kicker:"HANDS ON",title:"Draw with numbers",blocks:[e.jsx(c,{children:"The checker looks at your picture the way you do: it paints your panel and reads the colour at a few points."}),x.house,x.fixSun,x.traceRect,x.flag,e.jsx(g,{children:"You can draw anything now. Next: who decides where a button goes?"})]}],G=[{q:"Where is the point (0, 0) of a panel?",options:["The top left corner","The centre","The bottom left corner","Wherever the mouse is"],answer:0,explain:"And y grows downwards from there."},{q:"What does g.drawOval(50, 50, 80, 80) draw?",options:["A filled circle with its centre at (50, 50)","An egg 50 high","A square","The outline of a circle inside the box from (50, 50) to (130, 130)"],answer:3,explain:"x and y are the corner of the box round the oval; equal width and height make a circle."},{q:"Who calls paintComponent?",options:["You, from main","The compiler","Swing, whenever the panel has to be painted","Nobody: it only documents the drawing"],answer:2,explain:"You only override it. Swing calls it when the window opens, is uncovered or changes size."},{q:"A black square is painted first, and a red circle on the same spot after it. What do you see?",options:["Only the square","The circle on top of the square","A dark red mixture","An error"],answer:1,explain:"Later paint covers earlier paint."}];function K(t){return e.jsx(A,{...t,unitId:"Unit13_4",crumb:"MODULE 13 › LESSON 13.4",title:"Draw It Yourself: Shapes",sections:D,quiz:G,next:{title:"Lesson 13.5 — Who Sits Where? Layout Managers",text:"Flow, Border, Grid: three ways to seat the parts, and what happens to each when the window grows."}})}export{B as EXERCISES,K as default};
