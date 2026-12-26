import{j as e,r as m}from"./index-BbVPAbyE.js";import{L as S,P as c,K as u,N as L}from"./Lesson-oks5YP7e.js";import{k as w,F as j,T as i,C as J,M as A,t as F}from"./CodeExercise-BXF8UIzw.js";import{a as k,r as T,s as C,p as y}from"./lessonBits-CvgciBYp.js";import"./programs-DixL9Ug8.js";const b=["Tea","Coffee","Juice"],x=["rgb(255,200,0)","#00f","#0f0"];function g({votes:t,onVote:o,w:s=320,extra:d,title:r="Canteen Poll",label:l="What do you drink?"}){return e.jsxs(j,{title:r,width:s,children:[e.jsx("div",{style:{textAlign:"center",fontFamily:"Georgia, serif",fontWeight:700,fontSize:21},children:l}),e.jsx("svg",{width:"100%",viewBox:"0 0 320 180",style:{display:"block"},children:t.map((n,a)=>e.jsxs("g",{children:[e.jsx("rect",{x:30+a*100,y:150-Math.min(n,9)*15,width:"60",height:Math.min(n,9)*15,fill:x[a]}),e.jsxs("text",{x:30+a*100,y:"170",fontSize:"13",fontWeight:"700",children:[b[a],": ",n]})]},a))}),e.jsxs("div",{style:{display:"flex",justifyContent:"center",gap:6,paddingBottom:6},children:[b.map((n,a)=>e.jsx(w,{onClick:o?()=>o(a):void 0,style:o?{cursor:"pointer"}:void 0,children:n},n)),d]})]})}const R=[["A window with the title Canteen Poll","JFrame, setSize, setVisible","13.1"],["A big heading in bold Serif",'new Font("Serif", Font.BOLD, 24)',"13.2"],["A colour of its own for each drink","Color[] colors","13.3"],["Bars that are as high as the votes","paintComponent, fillRect","13.4"],["Heading on top, bars in the middle, buttons below","BorderLayout, and a panel with FlowLayout","13.5"],["A click adds a vote","ActionListener, getActionCommand()","13.6"],["The bar grows at once","bars.repaint()","13.7"]];function E(){const[t,o]=m.useState([2,1,3]),[s,d]=m.useState({});return e.jsxs("div",{style:{...T,alignItems:"flex-start"},children:[e.jsxs("div",{children:[e.jsx(g,{votes:t,onVote:r=>o(t.map((l,n)=>n===r?Math.min(9,l+1):l))}),e.jsx("div",{style:C,children:"Vote: click a drink."})]}),e.jsxs("div",{style:{display:"grid",gap:6,flex:"1 1 320px"},children:[R.map(([r,l,n],a)=>e.jsxs("div",{onClick:()=>d({...s,[a]:!s[a]}),style:{cursor:"pointer",border:`1.5px solid ${s[a]?i.green:i.border}`,borderRadius:10,padding:"6px 11px",background:s[a]?F(i.green,"0A"):i.card,fontSize:14},children:[r," ",s[a]&&e.jsxs("span",{style:{fontFamily:J,fontSize:12.5,color:i.green},children:[" ",l]})," ",e.jsx("span",{style:{fontFamily:A,fontSize:11,color:i.bronze},children:n})]},r)),e.jsx("div",{style:{fontSize:13,color:i.muted},children:"Name the tool for each need, then tap to check."})]})]})}function O(){const[t,o]=m.useState(4),s=t*15;return e.jsxs("div",{style:T,children:[e.jsxs("svg",{width:"250",viewBox:"0 0 250 185",style:{background:"#eee",border:`1px solid ${i.borderStrong}`,borderRadius:8},children:[e.jsx("line",{x1:"0",x2:"250",y1:"150",y2:"150",stroke:"#888",strokeDasharray:"4 3"}),e.jsx("text",{x:"4",y:"164",fontSize:"11",children:"y = 150 (the floor)"}),e.jsx("rect",{x:"130",y:150-s,width:"60",height:s,fill:x[0]}),e.jsx("circle",{cx:"130",cy:150-s,r:"4",fill:"#c62828"}),e.jsxs("text",{x:"122",y:150-s-6,fontSize:"11",textAnchor:"end",children:["y = 150 - ",s," = ",150-s]})]}),e.jsxs("div",{style:{flex:"1 1 260px"},children:[e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("button",{onClick:()=>o(Math.max(0,t-1)),style:y(!1),children:"One vote less"}),e.jsx("button",{onClick:()=>o(Math.min(8,t+1)),style:y(!0),children:"One vote more"})]}),e.jsx("div",{style:k,children:`int h = votes[i] * 15;             // ${t} * 15 = ${s}
g.fillRect(30 + i * 100, 150 - h, 60, h);`}),e.jsxs("div",{style:C,children:["A rectangle starts at its ",e.jsx("strong",{children:"top"})," left corner, and y grows downwards. So a bar that stands on the floor must begin h pixels above it."]})]})]})}const B=`class Bars extends JPanel {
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
}`,v=`import java.awt.*;
import javax.swing.*;

${B}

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
}`,h=`import java.awt.*;
import java.awt.event.*;
import javax.swing.*;

${B}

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
}`,P=h.replace(`    Bars bars = new Bars(names, votes);
`,`    Bars bars = new Bars(names, votes);
    JLabel title = new JLabel("What do you drink?", JLabel.CENTER);
`).replace(`        JLabel title = new JLabel("What do you drink?", JLabel.CENTER);
`,"").replace(`        add(buttons, BorderLayout.SOUTH);
`,`        JButton reset = new JButton("Reset");
        reset.addActionListener(this);
        buttons.add(reset);
        add(buttons, BorderLayout.SOUTH);
`).replace(`                votes[i]++;
            }
        }
`,`                votes[i]++;
            }
            if (e.getActionCommand().equals("Reset")) {
                votes[i] = 0;
            }
        }
        title.setText(leader());
`).replace("    public static void main",`    String leader() {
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

    public static void main`),I=`javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
java.awt.image.BufferedImage im = FhT.shot(p);
for (int i = 0; i < 3; i++) {
int top = 0;
while (top < 150 && FhT.colour(new java.awt.Color(im.getRGB(60 + i * 100, top))).equals("238,238,238")) top++;
System.out.println("Bar " + (i + 1) + ": " + FhT.colour(new java.awt.Color(im.getRGB(60 + i * 100, Math.min(top, 149)))) + ", " + (150 - top) + " high");
}`,f=(t,o)=>`javax.swing.JPanel p = FhT.find(f, Bars.class, 1);
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
String[] clicks = {${t.map(s=>`"${s}"`).join(", ")}};
for (String c : clicks) {
FhT.button(f, c).doClick();
java.awt.image.BufferedImage im = FhT.shot(p);
String s = c + ":";
for (int i = 0; i < 3; i++) {
int top = 0;
while (top < 150 && FhT.colour(new java.awt.Color(im.getRGB(60 + i * 100, top))).equals("238,238,238")) top++;
s += " " + (150 - top) / 15;
}
System.out.println(s${o?' + ", " + l.getText()':""});
}`,N={bars:{id:"bars",kind:"type",gui:!0,title:"Step 1: bars from an array",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how do the votes 4, 2 and 5 become a picture? Draw one bar for each drink, 15 pixels high for every vote, all standing on the same floor at y = 150."]}),show:v,typeLines:[4,14,17,18,19,24],solution:v,picture:e.jsx(j,{title:"Bars",width:270,children:e.jsx("svg",{width:"100%",viewBox:"0 0 320 190",style:{display:"block"},children:[4,2,5].map((t,o)=>e.jsxs("g",{children:[e.jsx("rect",{x:30+o*100,y:150-t*15,width:"60",height:t*15,fill:x[o]}),e.jsxs("text",{x:30+o*100,y:"170",fontSize:"13",fontWeight:"700",children:[b[o],": ",t]})]},o))})}),tests:[{label:"Your bars",look:I,expect:`Bar 1: orange, 60 high
Bar 2: blue, 30 high
Bar 3: green, 75 high`}],requires:[{re:/g\s*\.\s*fillRect\s*\([^;]*\bh\b/,msg:"The height of the bar comes from the votes: use h in fillRect."}],hints:["class Bars extends JPanel {   and   public void paintComponent(Graphics g) {","int h = votes[i] * 15;   g.setColor(colors[i]);","g.fillRect(30 + i * 100, 150 - h, 60, h);   Line 24 is the } that ends the class."]},poll:{id:"poll",kind:"type",gui:!0,title:"Step 2: the whole poll",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," can the class vote by clicking? Put the heading on top, the bars in the middle and a button for each drink below. A click adds one vote, and its bar grows at once."]}),show:h,typeLines:[33,35,37,41,49,50,53,56],solution:h,picture:e.jsx(g,{votes:[2,1,3],w:270}),tests:[{label:"The checker votes: Tea, Juice, Juice, Coffee, Juice (bars counted in votes)",look:f(["Tea","Juice","Juice","Coffee","Juice"]),expect:`Tea: 1 0 0
Juice: 1 0 1
Juice: 1 0 2
Coffee: 1 1 2
Juice: 1 1 3`}],requires:[{re:/bars\s*\.\s*repaint\s*\(\s*\)/,msg:"After the vote, ask the bars for a new picture: bars.repaint();"}],hints:['setLayout(new BorderLayout());   title.setFont(new Font("Serif", Font.BOLD, 24));   add(bars, BorderLayout.CENTER);',"b.addActionListener(this);","if (e.getActionCommand().equals(names[i])) {   and after the loop   bars.repaint();"]},winner:{id:"winner",kind:"modify",gui:!0,title:"Step 3: who leads? And start again",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," which drink is ahead? After every click the heading should say ",e.jsx("code",{children:"Tea leads"}),", or ",e.jsx("code",{children:"It is a tie"})," when two or more share the first place. Add a fourth button, ",e.jsx("code",{children:"Reset"}),": it sets all votes to 0, and the heading becomes ",e.jsx("code",{children:"What do you drink?"})," again."]}),starter:h,solution:P,picture:e.jsx(g,{votes:[2,1,3],w:290,label:"Juice leads",extra:e.jsx(w,{children:"Reset"})}),tests:[{label:"The checker votes: Tea, Juice, Juice, Reset",look:f(["Tea","Juice","Juice","Reset"],!0),expect:`Tea: 1 0 0, Tea leads
Juice: 1 0 1, It is a tie
Juice: 1 0 2, Juice leads
Reset: 0 0 0, What do you drink?`},{hidden:!0,label:"Another vote",look:f(["Coffee","Coffee","Reset","Tea","Coffee","Juice","Coffee"],!0),expect:`Coffee: 0 1 0, Coffee leads
Coffee: 0 2 0, Coffee leads
Reset: 0 0 0, What do you drink?
Tea: 1 0 0, Tea leads
Coffee: 1 1 0, It is a tie
Juice: 1 1 1, It is a tie
Coffee: 1 2 1, Coffee leads`,why:"The checker voted in another order."}],hints:["The heading must be reachable from actionPerformed: make title a field of Main, not a local variable of the constructor.",'Reset is one more JButton with addActionListener(this). In actionPerformed, if the command is "Reset", set every votes[i] to 0.',"Find the largest vote, then count how many drinks have it: more than one is a tie."]}},p=N,W=[{label:"The Mission",kicker:"ALL SIX TOPICS, ONE WINDOW",title:"The canteen asks: tea, coffee or juice?",blocks:[e.jsx(c,{children:"The canteen wants to know what to buy more of. Your program shows three buttons and three bars. This is the finished window, drawn in the page. Vote a little, then name the tool behind each part:"}),e.jsx(E,{}),e.jsx(u,{children:"A bigger program is the small ones you know, each in its place: draw, arrange, listen, repaint."})]},{label:"The Plan",kicker:"WHO DOES WHAT",title:"One class draws, one class listens, the array is shared",blocks:[e.jsxs(c,{children:["Two classes, each with one job. ",e.jsx("code",{children:"Bars"})," only draws what is in the array ",e.jsx("code",{children:"votes"}),". ",e.jsx("code",{children:"Main"})," arranges the window and changes the array. Both hold a reference to the ",e.jsx("strong",{children:"same"})," array, so ",e.jsx("code",{children:"Bars"})," sees every new vote:"]}),e.jsx("div",{style:k,children:`Main  -- votes --+                       click: votes[i]++;  bars.repaint();
                 +--> [ 2 | 1 | 3 ]
Bars  -- votes --+                       paintComponent: h = votes[i] * 15`}),e.jsx(c,{children:"The only sum you need is the one for a bar:"}),e.jsx(O,{}),e.jsx(L,{color:i.blue,icon:"📐",children:"Keep the data (votes) apart from the picture (Bars). Then you can later draw a pie in place of the bars and change nothing else."}),e.jsx(u,{children:"Data in one place, drawing in another, and repaint() to join them."})]},{label:"Build It",kicker:"THREE STEPS",title:"From bars to a finished poll",blocks:[p.bars,p.poll,p.winner,e.jsx(u,{children:"That is a complete GUI application: frame, font, colours, shapes, layouts, events. In the lab, Experiments 9 and 10 ask for nothing you haven't done here."})]}],M=[{q:"Bars stand on the floor y = 150. Where does a bar of height 60 begin?",options:["y = 210","y = 90","y = 60","y = 150"],answer:1,explain:"150 - 60 = 90: the top left corner lies above the floor, and up means a smaller y."},{q:"Bars never gets the new votes passed to it, and still draws them. Why?",options:["repaint() sends them","votes is static","Java copies the array at each click","Main and Bars refer to the same array object"],answer:3,explain:"An array is an object; both fields hold a reference to it."},{q:"Three buttons, one listener. How is the drink found in this program?",options:["getActionCommand() gives the button's text","The buttons have numbers","getSource() gives an int","By the mouse position"],answer:0,explain:"The action command of a button is its text, unless you set another one."},{q:"The three buttons sit in a row at the bottom. Which layouts make that happen?",options:["Two GridLayouts","Only BorderLayout","A FlowLayout panel in the SOUTH of a BorderLayout","setBounds for each button"],answer:2,explain:"The panel puts them in a row; the border layout puts the panel at the bottom."}];function U(t){return e.jsx(S,{...t,unitId:"Unit13_8",crumb:"MODULE 13 › LESSON 13.8",title:"Capstone: The Canteen Poll",sections:W,quiz:M,next:{title:"Theory Corner — frames, fonts, shapes, layouts and events",text:"The exam answers for syllabus Unit V, at 3, 5 and 14 marks."}})}export{N as EXERCISES,U as default};
