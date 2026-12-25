import{j as e,r as v}from"./index-CtHOPe_a.js";import{L as J,P as c,K as d,N as x}from"./Lesson-BGwfxeQk.js";import{F as w,k as p,T as s,t as L,C as g}from"./CodeExercise-BHfcbZHA.js";import{T as E,r as F,a as j,h as I,p as b,s as A}from"./lessonBits-DqEAO7zN.js";import"./programs-DUjQPbDE.js";const u=[["The listener signs up","button.addActionListener(this);","Before any click, the button gets the address of an object that wants to know. Like giving the watchman your phone number.","reg"],["The user clicks","(the mouse goes down and up on the button)","The button is the source. It doesn't know what your program wants. It only knows that it was clicked.","src"],["An event object is made","ActionEvent e","Java packs the facts into an object: which button, its text, when.","evt"],["The source calls its listeners","listener.actionPerformed(e);","Every object that signed up gets the call, with the event in its hand.","lis"],["Your code runs",'label.setText("Clicks: " + count);',"The handler does its work. When it ends, the window goes back to waiting.","run"]];function B(){const[t,i]=v.useState(0),n=u[t][3],o=(a,r,l,C)=>e.jsxs("div",{style:{flex:"1 1 150px",border:`2px solid ${a?r:s.border}`,borderRadius:12,padding:10,background:a?L(r,"14"):s.card,minHeight:84},children:[e.jsx("div",{style:{fontWeight:700,color:r,fontSize:13.5},children:l}),e.jsx("div",{style:{marginTop:6},children:C})]});return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{...F,alignItems:"stretch"},children:[o(n==="src"||n==="reg",s.blue,"Source: the button",e.jsx(p,{style:{display:"inline-block",...n==="src"?{background:"#9fc3e8"}:{}},children:"Click me"})),o(n==="evt"||n==="lis",s.orange,"Event: ActionEvent",e.jsx("code",{style:{fontFamily:g,fontSize:12.5},children:t>=2?"source = button, command = Click me":"(none yet)"})),o(n==="lis"||n==="run"||n==="reg",s.green,"Listener: your object",e.jsx("code",{style:{fontFamily:g,fontSize:12.5},children:t>=4?"count = 1, label changed":t===3?"actionPerformed(e) called":t>=1?"signed up, waiting":"signing up"}))]}),e.jsx("div",{style:j,children:u.map(([a,r],l)=>e.jsxs("div",{style:l===t?I:{opacity:l<t?1:.4},children:[l+1,". ",a,": ",r]},a))}),e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("button",{onClick:()=>i(Math.max(0,t-1)),style:b(!1),children:"◀ Back"}),e.jsx("button",{onClick:()=>i((t+1)%5),style:b(!0),children:t===4?"Again":"Next ▶"})]}),e.jsx("div",{style:A,children:u[t][2]})]})}const m={self:["The panel itself",`public class Main extends JPanel implements ActionListener {
    ...
    button.addActionListener(this);
    ...
    public void actionPerformed(ActionEvent e) {
        count++;
    }
}`,"Good when one object looks after everything. If several buttons share the listener, ask e.getSource() which one it was. Lab Experiments 9 and 10 use this."],anon:["An anonymous class",`button.addActionListener(new ActionListener() {
    public void actionPerformed(ActionEvent e) {
        count++;
    }
});`,"A class without a name, written right where it is needed (Lesson 11.6). Each button gets its own handler, so no question of who was clicked."],lambda:["A lambda","button.addActionListener(e -> count++);","The short form of the anonymous class, since Java 8. You'll meet it in newer code. ActionListener has only one method, so Java knows which one you mean."]};function N(){const[t,i]=v.useState("self");return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.entries(m).map(([n,o])=>e.jsx("button",{onClick:()=>i(n),style:b(t===n,s.purple),children:o[0]},n))}),e.jsx("div",{style:j,children:m[t][1]}),e.jsx("div",{style:A,children:m[t][2]})]})}const f=`import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    int count = 0;
    JLabel label = new JLabel("Clicks: 0");
    JButton button = new JButton("Click me");

    public Main() {
        add(button);
        add(label);
        button.addActionListener(this);
    }

    public void actionPerformed(ActionEvent e) {
        count++;
        label.setText("Clicks: " + count);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Counter");
        frame.add(new Main());
        frame.setSize(280, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,k=`import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    int left = 5;
    JLabel label = new JLabel("Tickets left: 5");
    JButton book = new JButton("Book");

    public Main() {
        add(label);
        add(book);
    }

    public void actionPerformed(ActionEvent e) {
        left--;
        label.setText("Tickets left: " + left);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Ticket Counter");
        frame.add(new Main());
        frame.setSize(300, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,P=`import java.awt.event.*;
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
        m.plus.doClick();
        m.twice.doClick();
        m.plus.doClick();
    }
}`,S=`import java.awt.event.*;
import javax.swing.*;

public class Main extends JPanel implements ActionListener {
    JTextField first = new JTextField(6);
    JTextField second = new JTextField(6);
    JButton add = new JButton("Add");
    JLabel answer = new JLabel("Answer: ?");

    public Main() {
        add(first);
        add(second);
        add(add);
        add(answer);
        add.addActionListener(this);
    }

    public void actionPerformed(ActionEvent e) {
        try {
            int a = Integer.parseInt(first.getText().trim());
            int b = Integer.parseInt(second.getText().trim());
            answer.setText("Answer: " + (a + b));
        } catch (NumberFormatException ex) {
            answer.setText("Numbers only, please");
        }
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Adder");
        frame.add(new Main());
        frame.setSize(420, 110);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,O=S.replace(`        add.addActionListener(this);
`,`        // 1. sign up: this panel listens to the button

`).replace(/        try \{\n            int a[\s\S]*?please"\);\n        \}\n/,`        // 2. read the two fields with getText().trim() and turn them into ints
        // 3. show "Answer: " and their sum in the label
        // 4. if one of them is not a number, show "Numbers only, please"

`),T=(t,i,n)=>`javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
System.out.println("Before: " + l.getText());
for (int i = 1; i <= ${n}; i++) { FhT.button(f, "${t}").doClick(); System.out.println("Click " + i + ": " + l.getText()); }`,y=(...t)=>`javax.swing.JTextField a = FhT.find(f, javax.swing.JTextField.class, 1), b = FhT.find(f, javax.swing.JTextField.class, 2);
javax.swing.JLabel l = FhT.find(f, javax.swing.JLabel.class, 1);
${t.map(([i,n])=>`a.setText("${i}"); b.setText("${n}"); FhT.button(f, "Add").doClick(); System.out.println("${i} and ${n}: " + l.getText());`).join(`
`)}`,M={counter:{id:"counter",kind:"type",gui:!0,title:"A button that counts",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how does a click reach your code? Make a window that counts how often its button was clicked, and shows the number at once."]}),show:f,typeLines:[4,12,15,16,17,18],solution:f,picture:e.jsx(w,{title:"Counter",width:230,height:54,children:e.jsxs("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",gap:7,paddingTop:5,fontSize:12.5,fontWeight:700},children:[e.jsx(p,{children:"Click me"}),"Clicks: 3"]})}),tests:[{label:"The checker clicks three times",look:T("Click me","",3),expect:`Before: Clicks: 0
Click 1: Clicks: 1
Click 2: Clicks: 2
Click 3: Clicks: 3`}],hints:["public class Main extends JPanel implements ActionListener {","button.addActionListener(this);",'public void actionPerformed(ActionEvent e) {   then   count++;   and   label.setText("Clicks: " + count);']},fixDeaf:{id:"fixDeaf",kind:"fix",gui:!0,title:"Bug: nobody is listening",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",e.jsx("code",{children:"actionPerformed"})," is written, and correctly. But click Book as often as you like: 5 tickets stay 5. What did the button never hear?"]}),starter:k,solution:k.replace(`        add(book);
`,`        add(book);
        book.addActionListener(this);
`),tests:[{label:"The checker clicks twice",look:T("Book","",2),expect:`Before: Tickets left: 5
Click 1: Tickets left: 4
Click 2: Tickets left: 3`}],hints:["A listener has to sign up with the source.","In the constructor: book.addActionListener(this);"]},traceSource:{id:"traceSource",kind:"predict",gui:!0,title:"Predict: one listener, two buttons",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," both buttons call the same method. ",e.jsx("code",{children:"doClick()"})," clicks a button from the program. What does each click print?"]}),code:P,solution:`Plus 4
Twice 8
Plus 9`,hints:["getSource() is the button that was clicked; getActionCommand() is its text.","n goes 3, then 4, then doubled, then one more."]},adder:{id:"adder",kind:"make",gui:!0,title:"Add two numbers, politely",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the user types two whole numbers and clicks Add. What should the label say? ",e.jsx("code",{children:"Answer: 12"})," for 5 and 7. And for ",e.jsx("code",{children:"five"}),", no crash: ",e.jsx("code",{children:"Numbers only, please"}),". (What a text field gives you is always a String.)"]}),starter:O,solution:S,picture:e.jsx(w,{title:"Adder",width:340,height:46,children:e.jsxs("div",{style:{display:"flex",justifyContent:"center",alignItems:"center",gap:6,paddingTop:5,fontSize:12.5,fontWeight:700},children:[["5","7"].map(t=>e.jsx("span",{style:{background:"#fff",border:"1px solid #7a8a99",width:58,fontWeight:400,padding:"1px 4px"},children:t},t)),e.jsx(p,{children:"Add"}),"Answer: 12"]})}),tests:[{label:"The checker types and clicks Add",look:y(["5","7"],["five","7"]),expect:`5 and 7: Answer: 12
five and 7: Numbers only, please`},{hidden:!0,label:"Other numbers",look:y(["100","-40"],["","3"],[" 8 ","2"]),expect:`100 and -40: Answer: 60
 and 3: Numbers only, please
 8  and 2: Answer: 10`,why:"The checker typed other values: a negative number, nothing at all, and spaces round a number."}],hints:["add.addActionListener(this);  (here add is the button)","int a = Integer.parseInt(first.getText().trim());","Put the work in a try, and answer the bad input in catch (NumberFormatException ex)."]}},h=M,W=[{label:"Don't Call Us",kicker:"WAITING IS THE JOB",title:"The program no longer decides what comes next",blocks:[e.jsxs(c,{children:["With a Scanner, your program stood still at ",e.jsx("code",{children:"nextInt()"})," until you typed. A window can't do that: the user may click any button, in any order, or none. So the window waits for ",e.jsx("strong",{children:"events"})," (a click, a key, a mouse move), and calls your code when one comes."]}),e.jsxs(c,{children:["Swing does this with the ",e.jsx("strong",{children:"event delegation model"}),". The part that was clicked does not handle the click itself. It delegates it: it passes it on to an object that asked for it. Step through one click:"]}),e.jsx(B,{}),e.jsx(d,{children:"Three roles: the source (button), the event (what happened) and the listener (your object). No sign-up, no call."})]},{label:"Write a Listener",kicker:"AN INTERFACE WITH ONE METHOD",title:"ActionListener: a promise to have actionPerformed",blocks:[e.jsxs(c,{children:[e.jsx("code",{children:"ActionListener"})," is an interface (Lesson 9.5) in ",e.jsx("code",{children:"java.awt.event"}),". A class that implements it promises one method: ",e.jsx("code",{children:"public void actionPerformed(ActionEvent e)"}),". That promise is all the button needs. There are three ways to write it:"]}),e.jsx(N,{}),e.jsxs(x,{color:s.orange,icon:"🚧",children:["A handler should be quick. While it runs, the window can't react to anything else: a slow loop in ",e.jsx("code",{children:"actionPerformed"})," freezes every button."]}),e.jsx(d,{children:"Implement the interface, write the method, sign up with addActionListener. Forget the third step and nothing happens, without any error."})]},{label:"More Sources",kicker:"NOT ONLY BUTTONS",title:"Fields, boxes and lists talk too",blocks:[e.jsx(c,{children:"The same listener works for other parts. What changes is how you ask for the user's choice:"}),e.jsx(E,{head:["Component","The event comes when","Ask for the choice"],rows:[["JButton","it is clicked","e.getSource() == button"],["JTextField","the user presses Enter in it","field.getText(): always a String"],["JCheckBox","the tick changes","box.isSelected(): true or false"],["JComboBox","another item is chosen","box.getSelectedIndex() or (String) box.getSelectedItem()"]]}),e.jsxs(x,{color:s.blue,icon:"🔢",children:["A text field gives text, even when it shows 25. Turn it into a number with ",e.jsx("code",{children:"Integer.parseInt"})," or ",e.jsx("code",{children:"Double.parseDouble"})," (Toolkit TK.1), and catch the ",e.jsx("code",{children:"NumberFormatException"}),", because users type anything."]}),e.jsx(d,{children:"getText for fields, isSelected for boxes, getSelectedIndex for lists."})]},{label:"Code It",kicker:"HANDS ON",title:"Make the window answer",blocks:[e.jsx(c,{children:"After ▶ Run, click in your window. If a listener prints something, it appears in the OUTPUT box."}),h.counter,h.fixDeaf,h.traceSource,h.adder,e.jsx(d,{children:"Buttons know when they are clicked. Next: the mouse anywhere on a drawing, and the keys."})]}],D=[{q:"In the event delegation model, what is the source?",options:["The method that runs","The ActionEvent object","The component where the event happened","The JVM"],answer:2,explain:"The button is the source; it tells its listeners."},{q:"actionPerformed is written, but a click does nothing. The most likely reason?",options:["addActionListener was never called","The frame is too small","ActionEvent was not imported","count is private"],answer:0,explain:"A missing import would be a compile error. A missing sign-up gives no error at all."},{q:"Two buttons share one listener. How does it know which was clicked?",options:["It can't","e.getSource()","e.getButtonNumber()","By the order of add"],answer:1,explain:"Compare e.getSource() with the button's reference, or look at e.getActionCommand()."},{q:"A JTextField shows 25. What does getText() return?",options:["The int 25","The double 25.0","The char '2'",'The String "25"'],answer:3,explain:"Always a String. Integer.parseInt makes it a number."}];function $(t){return e.jsx(J,{...t,unitId:"Unit13_6",crumb:"MODULE 13 › LESSON 13.6",title:"Click! Event Handling",sections:W,quiz:D,next:{title:"Lesson 13.7 — Mouse and Keys",text:"Click anywhere to leave a dot, press an arrow to move a box, and never forget repaint()."}})}export{M as EXERCISES,$ as default};
