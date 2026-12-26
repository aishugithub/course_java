import{j as e,r as l}from"./index-muF8u6X1.js";import{L as k,P as c,K as d,N as T}from"./Lesson-PmfRnOP-.js";import{F,T as p}from"./CodeExercise-D0OuKm7k.js";import{T as v,p as m,S as I,a as w,r as O,s as C}from"./lessonBits-Ck9_shn1.js";import"./programs-BUd-P_wI.js";const t={Serif:"Georgia, 'Times New Roman', serif",SansSerif:"Arial, Helvetica, sans-serif",Monospaced:"'Courier New', monospace"};function E(){const[n,f]=l.useState("Serif"),[s,u]=l.useState(!0),[i,r]=l.useState(!1),[o,y]=l.useState(30),S=s&&i?"Font.BOLD | Font.ITALIC":s?"Font.BOLD":i?"Font.ITALIC":"Font.PLAIN";return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[Object.keys(t).map(a=>e.jsx("button",{onClick:()=>f(a),style:{...m(n===a),fontFamily:t[a]},children:a},a)),e.jsx("button",{onClick:()=>u(!s),style:{...m(s,p.purple),fontWeight:700},children:"Bold"}),e.jsx("button",{onClick:()=>r(!i),style:{...m(i,p.purple),fontStyle:"italic"},children:"Italic"}),e.jsx(I,{label:"Size",value:o,min:10,max:60,onChange:y})]}),e.jsx("div",{style:w,children:`Font f = new Font("${n}", ${S}, ${o});
title.setFont(f);`}),e.jsx(F,{title:"Font lab",width:420,height:100,style:{display:"flex",alignItems:"center",justifyContent:"center"},children:e.jsx("span",{style:{fontFamily:t[n],fontWeight:s?700:400,fontStyle:i?"italic":"normal",fontSize:o,whiteSpace:"nowrap"},children:"College Day"})})]})}function J(){const[n,f]=l.useState(!0),[s,u]=l.useState(!0),i=(n?1:0)+(s?2:0),r=(o,y,S,a,L)=>e.jsxs("button",{onClick:()=>y(!o),style:{...m(o,p.purple),display:"block",marginBottom:6},children:[o?"☑":"☐"," ",S," = ",a,", in binary ",L]});return e.jsxs("div",{style:O,children:[e.jsxs("div",{children:[r(n,f,"Font.BOLD",1,"01"),r(s,u,"Font.ITALIC",2,"10")]}),e.jsx("div",{style:{...w,minWidth:220},children:`  ${n?"01":"00"}
| ${s?"10":"00"}
  ${i.toString(2).padStart(2,"0")}   = ${i}  (${["PLAIN","BOLD","ITALIC","BOLD and ITALIC"][i]})`}),e.jsxs("div",{style:{...C,flex:"1 1 200px"},children:["Each style has a bit of its own, so ",e.jsx("code",{children:"|"})," can join them and nothing gets lost. This is the bitwise OR of Lesson 5.4, doing a real job."]})]})}const x=`import java.awt.Font;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Poster");
        JLabel title = new JLabel("College Day", JLabel.CENTER);
        Font big = new Font("Serif", Font.BOLD, 36);
        title.setFont(big);
        frame.add(title);
        frame.setSize(360, 160);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,g=`import java.awt.Font;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Notice");
        JLabel notice = new JLabel("Exam on Monday", JLabel.CENTER);
        notice.setFont(new Font("SansSerif", 28, Font.BOLD));
        frame.add(notice);
        frame.setSize(360, 140);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,D=`import java.awt.Font;

public class Main {
    public static void main(String[] args) {
        int style = Font.PLAIN;
        System.out.println(style);
        style = style | Font.BOLD;
        style = style | Font.ITALIC;
        System.out.println(style);
        Font f = new Font("Dialog", style, 18);
        System.out.println(f.isBold());
        System.out.println(f.isPlain());
        System.out.println(f.getSize() + 2);
    }
}`,j=`import java.awt.Font;
import javax.swing.*;

public class Main {
    public static void main(String[] args) {
        JFrame frame = new JFrame("Shop Sign");
        JPanel panel = new JPanel();
        JLabel name = new JLabel("Murugan Stores");
        JLabel time = new JLabel("Open 9 to 9");
        name.setFont(new Font("SansSerif", Font.BOLD | Font.ITALIC, 30));
        time.setFont(new Font("Monospaced", Font.PLAIN, 18));
        panel.add(name);
        panel.add(time);
        frame.add(panel);
        frame.setSize(300, 150);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,N=j.replace(/        name\.setFont.*\n        time\.setFont.*\n/,`        // name: SansSerif, bold and italic together, size 30

        // time: Monospaced, plain, size 18

`),b=`javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
System.out.println(l.getText() + ": " + FhT.font(l.getFont()));`,A={poster:{id:"poster",kind:"type",gui:!0,title:"A poster title",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how do you make ",e.jsx("code",{children:"College Day"})," look like a poster and not like a footnote? Show it in the middle of the window in Serif, bold, size 36."]}),show:x,typeLines:[5,7,8,9],solution:x,picture:e.jsx(F,{title:"Poster",width:280,height:95,style:{display:"flex",alignItems:"center",justifyContent:"center"},children:e.jsx("span",{style:{fontFamily:t.Serif,fontWeight:700,fontSize:30},children:"College Day"})}),tests:[{label:"Your label",look:b,expect:"College Day: Serif bold 36"}],requires:[{re:/JLabel\.CENTER/,msg:'Centre the text: new JLabel("College Day", JLabel.CENTER).'}],hints:["Line 5 is the main method line.",'Font big = new Font("Serif", Font.BOLD, 36);  name, style, size, in that order.',"title.setFont(big);"]},fixTiny:{id:"fixTiny",kind:"fix",gui:!0,title:"Bug: the notice nobody can read",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the notice should be in SansSerif, bold, size 28. It compiles and runs, but all you see is a speck. Why did Java not complain?"]}),starter:g,solution:g.replace("28, Font.BOLD","Font.BOLD, 28"),tests:[{label:"Your label",look:b,expect:"Exam on Monday: SansSerif bold 28"}],hints:["Font.BOLD is just the int 1. So 28 went in as the style, and 1 as the size.","The order is name, style, size."]},traceStyle:{id:"traceStyle",kind:"predict",gui:!0,title:"Predict: adding styles",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",e.jsx("code",{children:"style"})," starts plain and collects bold, then italic. What does each line print?"]}),code:D,solution:`0
3
true
false
20`,hints:["PLAIN is 0, BOLD is 1, ITALIC is 2.","0 | 1 is 1, and 1 | 2 is 3."]},sign:{id:"sign",kind:"complete",gui:!0,title:"A shop sign with two fonts",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," can two labels in one window wear different fonts? Give the shop's name SansSerif, bold ",e.jsx("strong",{children:"and"})," italic, size 30. Give its opening time Monospaced, plain, size 18."]}),starter:N,solution:j,picture:e.jsxs(F,{title:"Shop Sign",width:270,height:95,style:{textAlign:"center",paddingTop:4},children:[e.jsx("div",{style:{fontFamily:t.SansSerif,fontWeight:700,fontStyle:"italic",fontSize:27},children:"Murugan Stores"}),e.jsx("div",{style:{fontFamily:t.Monospaced,fontSize:16},children:"Open 9 to 9"})]}),tests:[{label:"Your two labels",look:`for (int i = 1; i <= 2; i++) {
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, i);
System.out.println(l.getText() + ": " + FhT.font(l.getFont()));
}`,expect:`Murugan Stores: SansSerif bold italic 30
Open 9 to 9: Monospaced plain 18`}],hints:['name.setFont(new Font("SansSerif", Font.BOLD | Font.ITALIC, 30));','time.setFont(new Font("Monospaced", Font.PLAIN, 18));']}},h=A,B=[{label:"Three Choices",kicker:"NAME · STYLE · SIZE",title:"One Font object answers three questions",blocks:[e.jsxs(c,{children:["Which letters? How thick? How big? A wedding card and a bus ticket answer these very differently. In Java, one object of the class ",e.jsx("code",{children:"java.awt.Font"})," holds all three answers. Try some:"]}),e.jsx(E,{}),e.jsxs(c,{children:["Making the font changes nothing on the screen. The label has to put it on: ",e.jsx("code",{children:"title.setFont(f)"}),". Every component has ",e.jsx("code",{children:"setFont"}),": buttons, text fields, even whole panels."]}),e.jsx(d,{children:"new Font(name, style, size), then setFont. Name, style, size: say it like a rhyme, because Java will not notice if you swap the last two."})]},{label:"Safe Names",kicker:"WILL IT BE THERE?",title:"Font names that work on every computer",blocks:[e.jsxs(c,{children:["If you ask for ",e.jsx("code",{children:'"Bookman Old Style"'})," and the user's computer doesn't have it, Java quietly uses another font. These five ",e.jsx("strong",{children:"logical fonts"})," always work; Java picks a good match on each machine:"]}),e.jsx(v,{head:["Name","Looks like","Good for"],rows:[["Serif",e.jsx("span",{style:{fontFamily:t.Serif},children:"Small feet on the letters"}),"Titles, books, certificates"],["SansSerif",e.jsx("span",{style:{fontFamily:t.SansSerif},children:"Clean, no feet"}),"Buttons, notices, screens"],["Monospaced",e.jsx("span",{style:{fontFamily:t.Monospaced},children:"Every letter equally wide"}),"Code, bills, columns of numbers"],["Dialog",e.jsx("span",{style:{fontFamily:t.SansSerif},children:"Like SansSerif"}),"Swing's own default"],["DialogInput",e.jsx("span",{style:{fontFamily:t.Monospaced},children:"Like Monospaced"}),"Text the user types"]]}),e.jsxs(T,{color:p.blue,icon:"🔎",children:["To see every font on a computer: ",e.jsx("code",{children:"GraphicsEnvironment.getLocalGraphicsEnvironment().getAvailableFontFamilyNames()"})," gives them as a String array. Look up ",e.jsx("code",{children:"Font"})," in the Java API documentation too: its page lists every constant and method."]}),e.jsx(d,{children:"Use a logical name (Serif, SansSerif, Monospaced) unless you are sure the font is on the user's machine."})]},{label:"Bold AND Italic",kicker:"JOINING STYLES",title:"Two styles, one int",blocks:[e.jsxs(c,{children:["The style is a plain ",e.jsx("code",{children:"int"}),", and ",e.jsx("code",{children:"Font"})," has a constant for each. How do you ask for both at once? Join them with ",e.jsx("code",{children:"|"}),". Switch them on and off:"]}),e.jsx(J,{}),e.jsx(d,{children:"Start with Font.PLAIN and OR in each style the user ticks. Lab Experiment 10 does exactly this with two check boxes."})]},{label:"Code It",kicker:"HANDS ON",title:"Letters with character",blocks:[h.poster,h.fixTiny,h.traceStyle,h.sign,e.jsx(d,{children:"The window can speak loudly now. Next, give it colour."})]}],M=[{q:"Which line makes a bold SansSerif font of size 20?",options:['new Font(20, "SansSerif", Font.BOLD)','new Font("SansSerif", 20, Font.BOLD)','new Font("SansSerif", Font.BOLD, 20)','new Font(Font.BOLD, "SansSerif", 20)'],answer:2,explain:"Name, style, size. The second option compiles too, but gives a font of size 1."},{q:"What is Font.BOLD | Font.ITALIC?",options:["3: bold and italic together","0: they cancel out","A compile error","Only italic: the last one wins"],answer:0,explain:"1 | 2 is 3. Each style has a bit of its own."},{q:"You made a Font f, but the label still looks the same. What is missing?",options:["f.apply();","label.setFont(f);","frame.pack();","new JFrame(f);"],answer:1,explain:"A Font is only a description until a component wears it."},{q:"Which name is safe on every computer?",options:["Bookman Old Style","Calibri","Kruti Dev","Monospaced"],answer:3,explain:"Monospaced is a logical font: Java maps it to a real one on every machine."}];function _(n){return e.jsx(k,{...n,unitId:"Unit13_2",crumb:"MODULE 13 › LESSON 13.2",title:"Dress the Words: Fonts",sections:B,quiz:M,next:{title:"Lesson 13.3 — Mix Your Own: Colours",text:"Three numbers from 0 to 255 make every colour on your screen. And one little method explains why your background doesn't show."}})}export{A as EXERCISES,_ as default};
