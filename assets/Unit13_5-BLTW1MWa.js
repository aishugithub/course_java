import{j as e,r as p}from"./index-C9e7-0AG.js";import{L as C,P as d,K as c,N as k}from"./Lesson-B6_0f_-C.js";import{F as r,k as o,T as y,t as v}from"./CodeExercise-CvzUjZnk.js";import{T as E,p as g,r as j,S as B,a as T,s as L}from"./lessonBits-bRRzjsPi.js";import"./programs-CdkkHBfw.js";const u={height:"100%",boxSizing:"border-box",display:"flex",alignItems:"center",justifyContent:"center",minWidth:0};function P(){const[t,l]=p.useState(!1),s=t?400:240,i=(a,n)=>e.jsx(o,{style:{position:"absolute",left:a,top:24,width:60,boxSizing:"border-box",padding:"4px 0"},children:n},n);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("button",{onClick:()=>l(!t),style:g(t),children:t?"Make the window small again":"Pull the window wider"}),e.jsxs("div",{style:j,children:[e.jsx(r,{title:"Places fixed by hand",width:s,height:74,caption:"setBounds(20, 24, 60, 26): it stays there",children:[i(14,"One"),i(84,"Two"),i(154,"Three")]}),e.jsx(r,{title:"With a GridLayout",width:s,height:74,caption:"the layout manager works it out again",children:e.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6,height:"100%",boxSizing:"border-box"},children:["One","Two","Three"].map(a=>e.jsx(o,{style:u,children:a},a))})})]})]})}const w={flow:{name:"FlowLayout",code:`panel.setLayout(new FlowLayout());
panel.add(new JButton("One"));      // and four more`,why:"Like words on a line: side by side, in the middle, each at its own size. No room left? Start a new row. This is what a JPanel uses if you say nothing."},border:{name:"BorderLayout",code:`frame.add(new JButton("North"), BorderLayout.NORTH);
frame.add(new JButton("Centre"), BorderLayout.CENTER);   // and so on`,why:"Five places. North and South stretch across, West and East stretch down, and Center takes all the space that's left. This is what a JFrame uses if you say nothing."},grid:{name:"GridLayout",code:`panel.setLayout(new GridLayout(2, 3, 5, 5));   // rows, columns, gaps
panel.add(new JButton("One"));                 // filled row by row`,why:"A table of equal cells, filled from left to right, row by row. Every part is stretched to fill its cell."}};function F(){const[t,l]=p.useState("flow"),[s,i]=p.useState(320),a=(n,m)=>e.jsx(o,{style:{...u,padding:"4px 10px",height:"auto",...m},children:n},n);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[Object.entries(w).map(([n,m])=>e.jsx("button",{onClick:()=>l(n),style:g(t===n,y.blue),children:m.name},n)),e.jsx(B,{label:"Window",value:s,min:170,max:460,step:10,onChange:i})]}),e.jsx("div",{style:T,children:w[t].code}),e.jsxs(r,{title:w[t].name,width:s,height:130,children:[t==="flow"&&e.jsx("div",{style:{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:5,padding:5},children:["One","Two","Three","Four","Five"].map(n=>a(n))}),t==="grid"&&e.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gridTemplateRows:"1fr 1fr",gap:5,height:"100%"},children:["One","Two","Three","Four","Five"].map(n=>a(n))}),t==="border"&&e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"auto 1fr auto",gridTemplateRows:"auto 1fr auto",height:"100%"},children:[a("North",{gridColumn:"1 / 4"}),a("West"),a("Centre"),a("East"),a("South",{gridColumn:"1 / 4"})]})]}),e.jsx("div",{style:L,children:w[t].why})]})}function N(){const[t,l]=p.useState(!0),s=a=>t?{outline:`2px dashed ${a}`,outlineOffset:-2,background:v(a,"12")}:{},i={background:"#fff",border:"1px solid #7a8a99",height:20};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("button",{onClick:()=>l(!t),style:g(t,y.purple),children:t?"Hide the panels":"Show the panels"}),e.jsxs("div",{style:j,children:[e.jsx(r,{title:"Sign in",width:300,height:138,children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",height:"100%"},children:[e.jsxs("div",{style:{flex:1,display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,padding:6,alignContent:"center",alignItems:"center",fontSize:13,fontWeight:700,...s("#2B5FB3")},children:[e.jsx("span",{children:"Roll number:"}),e.jsx("div",{style:i}),e.jsx("span",{children:"Password:"}),e.jsx("div",{style:i})]}),e.jsxs("div",{style:{padding:6,display:"flex",justifyContent:"center",gap:6,...s("#1F7A4D")},children:[e.jsx(o,{children:"Sign in"}),e.jsx(o,{children:"Cancel"})]})]})}),e.jsx("div",{style:{...T,flex:"1 1 330px"},children:`JPanel form = new JPanel(new GridLayout(2, 2, 6, 6));   // blue
JPanel buttons = new JPanel();                          // green: Flow
frame.add(form, BorderLayout.CENTER);
frame.add(buttons, BorderLayout.SOUTH);`})]}),e.jsx("div",{style:L,children:"One layout alone can't make this window. Three together can: a grid for the form, a flow for the buttons, and the frame's border layout to stack the two."})]})}const f=`import java.awt.*;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Notice Board");
        frame.setLayout(new BorderLayout());
        frame.add(new JLabel("Notices", JLabel.CENTER), BorderLayout.NORTH);
        frame.add(new JLabel("Sports day on Friday", JLabel.CENTER), BorderLayout.CENTER);
        frame.add(new JButton("Back"), BorderLayout.WEST);
        frame.add(new JButton("Next"), BorderLayout.EAST);
        frame.add(new JLabel("Page 1 of 3", JLabel.CENTER), BorderLayout.SOUTH);
        frame.setSize(400, 180);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
        System.out.println("Parts: " + frame.getContentPane().getComponentCount());
    }
}`,J=`import java.awt.*;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Phone");
        JPanel keys = new JPanel(new GridLayout(4, 3, 4, 4));
        for (int i = 1; i <= 9; i++) {
            keys.add(new JButton("" + i));
        }
        keys.add(new JButton("Clear"));
        keys.add(new JButton("0"));
        keys.add(new JButton("Call"));
        frame.add(keys);
        frame.setSize(260, 260);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,O=J.replace("new JPanel(new GridLayout(4, 3, 4, 4))","new JPanel()").replace(/        for \(int i[\s\S]*?"Call"\)\);\n/,`        // 1. give keys a GridLayout: 4 rows, 3 columns, gaps of 4
        // 2. a loop adds the buttons 1 to 9
        // 3. then the last row: Clear, 0, Call

`),x=`import java.awt.*;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Quiz");
        JLabel question = new JLabel("Is Java older than you?", JLabel.CENTER);
        JPanel answers = new JPanel();
        answers.add(new JButton("Yes"));
        answers.add(new JButton("No"));
        frame.add(question);
        frame.add(answers);
        frame.setSize(300, 140);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,R=`import java.awt.*;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JPanel p = new JPanel(new GridLayout(2, 3));
        String[] days = {"Mon", "Tue", "Wed", "Thu", "Fri"};
        for (String d : days) {
            p.add(new JLabel(d));
        }
        GridLayout g = (GridLayout) p.getLayout();
        System.out.println(g.getRows() * g.getColumns());
        System.out.println(p.getComponentCount());
        JLabel first = (JLabel) p.getComponent(3);
        System.out.println(first.getText());
    }
}`,S=`import java.awt.*;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Sign in");
        JPanel form = new JPanel(new GridLayout(2, 2, 6, 6));
        form.add(new JLabel("Roll number:"));
        form.add(new JTextField(10));
        form.add(new JLabel("Password:"));
        form.add(new JPasswordField(10));

        JPanel buttons = new JPanel();
        buttons.add(new JButton("Sign in"));
        buttons.add(new JButton("Cancel"));

        frame.add(form, BorderLayout.CENTER);
        frame.add(buttons, BorderLayout.SOUTH);
        frame.setSize(320, 150);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,W=S.replace(/        JPanel form[\s\S]*?BorderLayout\.SOUTH\);\n/,`        // 1. form: a panel with a GridLayout of 2 rows and 2 columns, gaps 6, 6
        //    "Roll number:" and a JTextField(10); "Password:" and a JPasswordField(10)

        // 2. buttons: a plain panel with the buttons Sign in and Cancel

        // 3. form in the CENTER of the frame, buttons at the SOUTH

`),b='FhT.describe(f.getContentPane(), "");',G={notice:{id:"notice",kind:"type",gui:!0,title:"Five places on a notice board",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," where do five parts sit in a ",e.jsx("code",{children:"BorderLayout"}),"? Put the heading at the top, a notice in the middle, Back and Next at the sides and the page number at the bottom. Then count the parts."]}),show:f,typeLines:[7,8,10,12,16,17],solution:f,picture:e.jsx(r,{title:"Notice Board",width:290,height:105,children:e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"auto 1fr auto",gridTemplateRows:"auto 1fr auto",height:"100%",fontSize:12.5,fontWeight:700,textAlign:"center",alignItems:"stretch"},children:[e.jsx("span",{style:{gridColumn:"1 / 4"},children:"Notices"}),e.jsx(o,{style:u,children:"Back"}),e.jsx("span",{style:{alignSelf:"center"},children:"Sports day on Friday"}),e.jsx(o,{style:u,children:"Next"}),e.jsx("span",{style:{gridColumn:"1 / 4"},children:"Page 1 of 3"})]})}),tests:[{label:"Your window",look:b,expect:`Parts: 5
BorderLayout
  NORTH: JLabel [Notices]
  CENTER: JLabel [Sports day on Friday]
  WEST: JButton [Back]
  EAST: JButton [Next]
  SOUTH: JLabel [Page 1 of 3]`}],hints:["frame.setLayout(new BorderLayout());",'The place comes second: frame.add(new JButton("Back"), BorderLayout.WEST);','Line 16: System.out.println("Parts: " + frame.getContentPane().getComponentCount());  and line 17 is a closing }']},keypad:{id:"keypad",kind:"complete",gui:!0,title:"A phone keypad",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how do you place twelve equal buttons without twelve positions? Use a ",e.jsx("code",{children:"GridLayout"})," of 4 rows and 3 columns: 1 to 9 from a loop, then Clear, 0 and Call."]}),starter:O,solution:J,picture:e.jsx(r,{title:"Phone",width:190,height:150,children:e.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gridTemplateRows:"repeat(4, 1fr)",gap:3,height:"100%"},children:[1,2,3,4,5,6,7,8,9,"Clear",0,"Call"].map(t=>e.jsx(o,{style:{...u,padding:0},children:t},t))})}),tests:[{label:"Your keypad",look:`javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
System.out.println(FhT.layout(p));
String s = "";
for (int i = 1; i <= FhT.count(p, javax.swing.JButton.class); i++) s += FhT.find(f, javax.swing.JButton.class, i).getText() + " ";
System.out.println(s.trim());`,expect:`GridLayout 4 x 3
1 2 3 4 5 6 7 8 9 Clear 0 Call`}],requires:[{re:/\b(for|while)\s*\(/,msg:"Let a loop make the buttons 1 to 9."}],hints:["JPanel keys = new JPanel(new GridLayout(4, 3, 4, 4));",'for (int i = 1; i <= 9; i++) { keys.add(new JButton("" + i)); }',"The grid fills row by row, so Clear, 0, Call land in the last row."]},fixHidden:{id:"fixHidden",kind:"fix",gui:!0,title:"Bug: the question is gone",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the window should show a question with two buttons under it. The buttons are there, but the question isn't. Where did it go?"]}),starter:x,solution:x.replace("frame.add(answers);","frame.add(answers, BorderLayout.SOUTH);"),picture:e.jsxs(r,{title:"Quiz",width:260,height:86,style:{display:"flex",flexDirection:"column",fontSize:12.5,fontWeight:700,textAlign:"center"},children:[e.jsx("div",{style:{flex:1,paddingTop:14},children:"Is Java older than you?"}),e.jsxs("div",{style:{display:"flex",justifyContent:"center",gap:6,paddingBottom:5},children:[e.jsx(o,{children:"Yes"}),e.jsx(o,{children:"No"})]})]}),tests:[{label:"Your window",look:`java.awt.Container c = f.getContentPane();
java.awt.BorderLayout b = (java.awt.BorderLayout) c.getLayout();
java.awt.Component mid = b.getLayoutComponent(java.awt.BorderLayout.CENTER), low = b.getLayoutComponent(java.awt.BorderLayout.SOUTH);
System.out.println("Centre: " + (mid == null ? "empty" : FhT.text(mid)));
System.out.println("South: " + (low == null ? "empty" : FhT.text(low)));`,expect:`Centre: JLabel [Is Java older than you?]
South: JPanel`}],hints:["add without a place means CENTER. Both parts want the same one.","frame.add(answers, BorderLayout.SOUTH);"]},traceGrid:{id:"traceGrid",kind:"predict",gui:!0,title:"Predict: five days in six cells",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a grid of 2 rows and 3 columns gets five labels. A container numbers its parts from 0. What does the program print?"]}),code:R,solution:`6
5
Thu`,hints:["Rows times columns is the number of cells, not of parts.","Part 0 is Mon."]},signIn:{id:"signIn",kind:"make",gui:!0,title:"A sign-in form",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how do you build a real form? Use a grid panel for the two lines and a plain panel for the two buttons, stacked in the frame. (",e.jsx("code",{children:"JPasswordField"})," is a text field that shows dots.)"]}),starter:W,solution:S,picture:e.jsxs(r,{title:"Sign in",width:260,height:100,children:[e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5,fontSize:12.5,fontWeight:700,alignItems:"center"},children:[e.jsx("span",{children:"Roll number:"}),e.jsx("div",{style:{background:"#fff",border:"1px solid #7a8a99",height:24}}),e.jsx("span",{children:"Password:"}),e.jsx("div",{style:{background:"#fff",border:"1px solid #7a8a99",height:24}})]}),e.jsxs("div",{style:{display:"flex",justifyContent:"center",gap:6,paddingTop:7},children:[e.jsx(o,{children:"Sign in"}),e.jsx(o,{children:"Cancel"})]})]}),tests:[{label:"Your window",look:b,expect:`BorderLayout
  CENTER: JPanel
    GridLayout 2 x 2
      JLabel [Roll number:]
      JTextField []
      JLabel [Password:]
      JPasswordField []
  SOUTH: JPanel
    FlowLayout
      JButton [Sign in]
      JButton [Cancel]`}],hints:["JPanel form = new JPanel(new GridLayout(2, 2, 6, 6));  then four form.add(...) lines, row by row.","JPanel buttons = new JPanel();  a panel uses FlowLayout by itself.","frame.add(form, BorderLayout.CENTER);  frame.add(buttons, BorderLayout.SOUTH);"]}},h=G,I=[{label:"Why Managers",kicker:"WINDOWS GROW",title:"Don't measure: let somebody arrange the seats",blocks:[e.jsx(d,{children:"You could give each button its exact place in pixels. Then the user pulls the window wider, or opens it on another computer with bigger letters:"}),e.jsx(P,{}),e.jsxs(d,{children:["A ",e.jsx("strong",{children:"layout manager"})," is an object that decides where the parts of a container sit and how big they are. It works everything out again each time the window changes. You give a container its manager with ",e.jsx("code",{children:"setLayout"}),"."]}),e.jsx(c,{children:"You say the rule (in a row, in a grid, at the edges). The layout manager does the measuring."})]},{label:"Flow, Border, Grid",kicker:"THREE RULES",title:"Three managers cover most windows",blocks:[e.jsx(d,{children:"Choose a layout, then make the window narrow and wide. Watch who moves and who stretches:"}),e.jsx(F,{}),e.jsx(E,{head:["Layout","Places","Size of the parts","Used by itself in"],rows:[["FlowLayout","A row, then the next row","Each keeps its own size","JPanel"],["BorderLayout","NORTH, SOUTH, EAST, WEST, CENTER","Stretched; the centre gets the rest","JFrame"],["GridLayout","Rows and columns of equal cells","All equal, stretched to the cell","(only if you set it)"]]}),e.jsxs(k,{color:y.red,icon:"⚠️",children:["In a BorderLayout each place holds ",e.jsx("strong",{children:"one"})," part. Add a second one to the same place, and the first is no longer shown. ",e.jsx("code",{children:"frame.add(x)"})," without a place means CENTER."]}),e.jsx(c,{children:"Flow: like words. Border: like a page with header and footer. Grid: like a table."})]},{label:"Combine Them",kicker:"PANELS IN PANELS",title:"Real windows use several layouts at once",blocks:[e.jsx(d,{children:"Every panel has a layout of its own, and a panel can sit inside another container. So cut the window into areas, and give each area the layout that suits it:"}),e.jsx(N,{}),e.jsx(c,{children:"Draw the window on paper, put boxes round the areas, and each box becomes a JPanel. Lab Experiments 9 and 10 are built like this."})]},{label:"Code It",kicker:"HANDS ON",title:"Everybody finds a seat",blocks:[e.jsx(d,{children:"When your window is open, pull its corner to resize it and watch the layout manager work."}),h.notice,h.keypad,h.fixHidden,h.traceGrid,h.signIn,e.jsx(c,{children:"The buttons look right, and still nothing happens when you click. That changes now."})]}],A=[{q:"Which layout does a JPanel use if you don't set one?",options:["FlowLayout","BorderLayout","GridLayout","None"],answer:0,explain:"JPanel: FlowLayout. JFrame: BorderLayout."},{q:"You need a calculator pad of 16 equal buttons. Which layout?",options:["FlowLayout","BorderLayout with 16 places","GridLayout(4, 4)","Five frames"],answer:2,explain:"A grid makes equal cells and fills them row by row."},{q:"frame.add(a); frame.add(b); on a JFrame with its usual layout. What do you see?",options:["a and b side by side","a above b","A compile error","Only b"],answer:3,explain:"Both go to CENTER, which holds one part. The last one stays."},{q:"The window grows. Which part of a BorderLayout gets all the extra space?",options:["NORTH","CENTER","WEST","All five equally"],answer:1,explain:"The edges take what they need; the centre takes the rest."}];function Y(t){return e.jsx(C,{...t,unitId:"Unit13_5",crumb:"MODULE 13 › LESSON 13.5",title:"Who Sits Where? Layout Managers",sections:I,quiz:A,next:{title:"Lesson 13.6 — Click! Event Handling",text:"A click makes an event, the event looks for a listener, and the listener is your code."}})}export{G as EXERCISES,Y as default};
