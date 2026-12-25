import{j as e,r as m}from"./index-CtHOPe_a.js";import{L,P as u,K as x,C as b,N as R,b as S}from"./Lesson-BGwfxeQk.js";import{T as s,C as c,M as I,t as k}from"./CodeExercise-BHfcbZHA.js";import"./programs-DUjQPbDE.js";const v=(t,a=s.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${t?a:s.border}`,background:t?a:s.card,color:t?"#fff":s.slate}),M={fontFamily:c,fontSize:14,background:s.termBg,color:s.termText,borderRadius:8,padding:"8px 12px",margin:0,minHeight:48,whiteSpace:"pre-wrap"};function F(){const[t,a]=m.useState(!1),[n,i]=m.useState("72"),d=/^-?\d+$/.test(n.trim()),l=t?d?+n.trim():null:72,p=l===null?null:l>=75?"Distinction":l>=40?"Pass":"Fail",y=t?`Scanner sc = new Scanner(System.in);
System.out.print("Enter your marks: ");
int marks = sc.nextInt();
// ... the same if-else as before`:`int marks = 72;
// ... if-else prints the result`;return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,marginBottom:8,flexWrap:"wrap"},children:[e.jsx("button",{onClick:()=>a(!1),style:v(!t,s.red),children:"Value written in the code"}),e.jsx("button",{onClick:()=>a(!0),style:v(t,s.green),children:"Value asked from the user"})]}),e.jsxs("div",{className:"fh-two",children:[e.jsx("pre",{style:{fontFamily:c,fontSize:13.5,background:s.codeBg,border:`1.5px solid ${t?s.green:s.red}`,borderRadius:10,padding:"8px 12px",margin:0,whiteSpace:"pre-wrap"},children:y}),e.jsxs("div",{children:[t&&e.jsxs("label",{style:{fontSize:14,color:s.slate},children:["You are the user. Type marks:"," ",e.jsx("input",{value:n,onChange:w=>i(w.target.value),style:{width:90,fontFamily:c,fontSize:15,padding:"3px 6px",border:`1.5px solid ${s.border}`,borderRadius:6}})]}),e.jsx("div",{style:{fontFamily:I,fontSize:10.5,color:s.bronze,marginTop:8},children:"OUTPUT"}),e.jsx("pre",{style:M,children:t?d?`Enter your marks: ${n.trim()}
${p}`:`Enter your marks: ${n}
Exception in thread "main" java.util.InputMismatchException`:p})]})]}),e.jsx("div",{style:{fontSize:13.5,marginTop:6,color:t?s.green:s.red},children:t?"One program, any student: each person who runs it types their own marks.":"To check another student's marks you must edit the code and compile again. The user can't change anything."})]})}const h=[{code:"import java.util.Scanner;",say:"Scanner is a ready-made class in the package java.util. Java knows String, System and Math (package java.lang) without being told, but for anything else you say where it lives. The import line goes at the very top, above the class."},{code:"Scanner sc = new Scanner(System.in);",say:"Make one Scanner object and call it sc. System.in is the keyboard, the partner of System.out, the screen. Make it once, at the start of main, and use it for every read."},{code:'System.out.print("Enter your age: ");',say:"Tell the user what to type: a prompt. Use print, not println, so the cursor waits on the same line, right after the colon."},{code:"int age = sc.nextInt();",say:'The program stops and waits. The user types 19 and presses Enter; nextInt() turns the typed text "19" into the int 19 and stores it in age.'}];function N(){const[t,a]=m.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[h.map((n,i)=>e.jsx("div",{style:{fontFamily:c,fontSize:15.5,fontWeight:i===t?700:500,padding:"5px 12px",borderRadius:6,background:i===t?k(s.amber,"28"):"transparent",color:i<=t?s.text:s.muted},children:n.code},n.code)),e.jsx("div",{style:{fontSize:14.5,color:s.slate,minHeight:64,margin:"10px 0 6px"},children:h[t].say}),e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx("button",{onClick:()=>a(Math.max(0,t-1)),style:S(s.card,s.navy),children:"◀ Back"}),e.jsx("button",{onClick:()=>a(Math.min(h.length-1,t+1)),style:S(t===h.length-1?s.muted:s.navy,"#fff",t===h.length-1),disabled:t===h.length-1,children:"Next line ▶"}),e.jsxs("span",{style:{alignSelf:"center",fontFamily:I,fontSize:12,color:s.muted},children:[t+1," / ",h.length]})]})]})}const f=[{label:"19 ⏎ Asha Rao ⏎",text:`19
Asha Rao
`,say:"The user typed an age, pressed Enter, then a name and Enter. Try nextInt() then nextLine()."},{label:"Asha Rao 19 ⏎",text:`Asha Rao 19
`,say:"One line with three words. Compare next() with nextLine()."},{label:"seventy ⏎",text:`seventy
`,say:"The user typed a word where the program wants a number. Try nextInt()."},{label:"7.5 ⏎ 3 ⏎",text:`7.5
3
`,say:"A decimal, then a whole number. Which method can read 7.5?"}],E=t=>t===" "||t===`
`;function j(t,a){let n=a;for(;n<t.length&&E(t[n]);)n++;if(n>=t.length)return null;let i=n;for(;i<t.length&&!E(t[i]);)i++;return{tok:t.slice(n,i),end:i}}const T={"nextInt()":(t,a)=>{const n=j(t,a);return n?/^-?\d+$/.test(n.tok)?{value:n.tok,show:n.tok,end:n.end}:{error:`InputMismatchException: "${n.tok}" is not a whole number. Nothing was read.`}:{wait:!0}},"nextDouble()":(t,a)=>{const n=j(t,a);return n?/^-?\d+(\.\d+)?$/.test(n.tok)?{value:n.tok,show:String(n.tok.includes(".")?+n.tok:(+n.tok).toFixed(1)),end:n.end}:{error:`InputMismatchException: "${n.tok}" is not a number. Nothing was read.`}:{wait:!0}},"next()":(t,a)=>{const n=j(t,a);return n?{value:n.tok,show:`"${n.tok}"`,end:n.end}:{wait:!0}},"nextLine()":(t,a)=>{if(a>=t.length)return{wait:!0};const n=t.indexOf(`
`,a),i=t.slice(a,n<0?t.length:n);return{value:i,show:`"${i}"`,end:n<0?t.length:n+1,empty:i===""}}};function W(){const[t,a]=m.useState(0),[n,i]=m.useState(0),[d,l]=m.useState([]),{text:p}=f[t],y=r=>{a(r),i(0),l([])},w=r=>{const o=T[r](p,n);if(o.wait)return l([...d,{name:r,msg:"Nothing left: the program stops and waits for the user to type more.",col:s.muted}]);if(o.error)return l([...d,{name:r,msg:o.error,col:s.red}]);i(o.end),l([...d,{name:r,msg:`gives ${o.show}${o.empty?"  (an EMPTY string: only the leftover Enter was there)":""}`,col:o.empty?s.orange:s.green}])};return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{fontSize:13.5,color:s.slate,marginBottom:6},children:"What the user typed:"}),e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:f.map((r,o)=>e.jsx("button",{onClick:()=>y(o),style:{...v(t===o,s.teal),fontFamily:c},children:r.label},r.label))}),e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:2,margin:"12px 0 4px",fontFamily:c,fontSize:17},children:[p.split("").map((r,o)=>e.jsx("span",{style:{position:"relative",minWidth:18,textAlign:"center",padding:"4px 3px",borderRadius:4,background:o<n?s.deep:r===`
`?k(s.purple,"18"):k(s.teal,"12"),color:o<n?s.muted:r===`
`?s.purple:s.text,textDecoration:o<n?"line-through":"none",borderLeft:o===n?`3px solid ${s.amber}`:"3px solid transparent"},children:r===`
`?"⏎":r===" "?"·":r},o)),e.jsx("span",{style:{borderLeft:n>=p.length?`3px solid ${s.amber}`:"3px solid transparent",padding:"4px 3px"},children:" "})]}),e.jsxs("div",{style:{fontSize:12.5,color:s.muted,marginBottom:8},children:[f[t].say," The amber bar is where the Scanner has got to; crossed-out text is already read. ⏎ is the Enter key, · a space."]}),e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[Object.keys(T).map(r=>e.jsxs("button",{onClick:()=>w(r),style:{...S(s.navy,"#fff"),fontFamily:c},children:["sc.",r]},r)),e.jsx("button",{onClick:()=>y(t),style:S(s.card,s.navy),children:"Reset"})]}),e.jsx("div",{style:{marginTop:10,minHeight:30},children:d.map((r,o)=>e.jsxs("div",{style:{fontSize:14,color:r.col,padding:"2px 0"},children:[e.jsxs("code",{style:{fontFamily:c},children:["sc.",r.name]})," ",r.msg]},o))})]})}const A=`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Your name: ");
        String name = sc.nextLine();
        System.out.print("Your age: ");
        int age = sc.nextInt();
        System.out.println("Hello, " + name + "! Next year you will be " + (age + 1) + ".");
    }
}`,P=`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("First: ");
        int a = sc.nextInt();
        System.out.print("Second: ");
        int b = sc.nextInt();
        System.out.println(a + b);
        System.out.println(a / b);
        System.out.println("" + a + b);
    }
}`,D={greet:{id:"greet",kind:"type",title:"Ask, then answer",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ask the user for their name and their age, then greet them and say how old they will be next year. Press ▶ Run: the program stops and waits for you, as on any computer. Type ",e.jsx("code",{children:"Asha Rao"})," in the output box and press Enter, then ",e.jsx("code",{children:"19"})," and Enter. Once it runs, change ",e.jsx("code",{children:"nextLine()"})," to ",e.jsx("code",{children:"next()"}),' and run again: what happened to "Rao"?']}),show:A,typeLines:[1,5,7,9,12],solution:A,hints:["The first line is import java.util.Scanner;  (a capital S, and a semicolon).","Scanner sc = new Scanner(System.in);  (System.in is the keyboard)","Text with spaces: sc.nextLine(). A whole number: sc.nextInt()."],tests:[{inputs:["Asha Rao","19"],expect:`Your name: Asha Rao
Your age: 19
Hello, Asha Rao! Next year you will be 20.`},{inputs:["Ravi","17"],expect:`Your name: Ravi
Your age: 17
Hello, Ravi! Next year you will be 18.`,hidden:!0,why:"Use the variables name and age, not typed values."}],requires:[{re:/import\s+java\.util\.Scanner\s*;/,msg:"Start with import java.util.Scanner;"},{re:/new\s+Scanner\s*\(\s*System\.in\s*\)/,msg:"Make the Scanner with new Scanner(System.in)."}]},pred:{id:"pred",kind:"predict",title:"Predict: the user types 8, then 5",inputs:["8","5"],task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the program reads two whole numbers and prints three results. The user types ",e.jsx("code",{children:"8"})," and then ",e.jsx("code",{children:"5"}),". What is on the screen at the end? Write it the way a terminal shows it: each prompt with what the user typed after it on the same line (Enter then moves to a new line), then the three printed lines."]}),code:P,solution:`First: 8
Second: 5
13
1
85`,hints:["The screen shows the prompt First: and the 8 the user typed on one line, because print leaves the cursor there.","8 / 5 with two ints is integer division (Lesson 5.1).",'"" + a + b works left to right: "" + 8 is the text "8", then + 5 sticks on "5".']},fixRoll:{id:"fixRoll",kind:"fix",title:"Bug: the vanishing name",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," read a roll number and then a full name, and print them together. With the input ",e.jsx("code",{children:"12"})," and ",e.jsx("code",{children:"Asha Rao"})," it should end with ",e.jsx("code",{children:"Roll 12 is Asha Rao"}),". First it won't compile. After that, the name comes out empty: use the Reader above to see why."]}),starter:`public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Roll number: ");
        int roll = sc.nextInt();
        System.out.print("Name: ");
        String name = sc.nextLine();
        System.out.println("Roll " + roll + " is " + name);
    }
}`,solution:`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Roll number: ");
        int roll = sc.nextInt();
        sc.nextLine();
        System.out.print("Name: ");
        String name = sc.nextLine();
        System.out.println("Roll " + roll + " is " + name);
    }
}`,hints:["cannot find symbol Scanner: Java doesn't know where Scanner lives. Add import java.util.Scanner; as the first line.","nextInt() reads 12 but leaves the Enter behind. The nextLine() for the name reads that leftover Enter: an empty string.","Add one extra sc.nextLine(); right after the nextInt() line, to throw away the leftover Enter."],tests:[{inputs:["12","Asha Rao"],expect:`Roll number: 12
Name: Asha Rao
Roll 12 is Asha Rao`},{inputs:["7","Ravi Kumar"],expect:`Roll number: 7
Name: Ravi Kumar
Roll 7 is Ravi Kumar`,hidden:!0}],requires:[{re:/import\s+java\.util\.Scanner\s*;/,msg:"Add import java.util.Scanner; at the top."}],forbids:[{re:/Asha|Ravi/,msg:"Read the name from the user; don't type it into the code."}]},makeRect:{id:"makeRect",kind:"make",title:"Make: the room calculator",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," read the length and width of a room (in metres, decimals allowed) and print its area and perimeter. Prompt with ",e.jsx("code",{children:"Length: "})," and ",e.jsx("code",{children:"Width: "})," and read each with ",e.jsx("code",{children:"nextDouble()"}),". For ",e.jsx("code",{children:"4.5"})," and ",e.jsx("code",{children:"3"})," the screen ends with ",e.jsx("code",{children:"Area: 13.5"})," and ",e.jsx("code",{children:"Perimeter: 15.0"}),"."]}),starter:`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        // make a Scanner, ask for length and width, print area and perimeter
    }
}`,solution:`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Length: ");
        double length = sc.nextDouble();
        System.out.print("Width: ");
        double width = sc.nextDouble();
        System.out.println("Area: " + (length * width));
        System.out.println("Perimeter: " + (2 * (length + width)));
    }
}`,hints:["Scanner sc = new Scanner(System.in);  then  double length = sc.nextDouble();","Area = length * width; perimeter = 2 * (length + width).","Put each sum in brackets inside println, or Java joins the text first."],tests:[{inputs:["4.5","3"],expect:`Length: 4.5
Width: 3
Area: 13.5
Perimeter: 15.0`},{inputs:["2.5","2"],expect:`Length: 2.5
Width: 2
Area: 5.0
Perimeter: 9.0`,hidden:!0,why:"Work the answers out from length and width."}],requires:[{re:/nextDouble\s*\(/,msg:"Read the sizes with sc.nextDouble()."}],forbids:[{re:/13\.5|15\.0/,msg:"Let Java calculate the area and perimeter."}]}},g=D,C=[{label:"Why Input?",kicker:"THE NEED",title:"A program the user can talk to",blocks:[e.jsxs(u,{children:["Every program so far had its values written into the code: ",e.jsx("code",{children:"int marks = 72;"}),". A real program has three parts: ",e.jsx("strong",{children:"input"})," (values come in), ",e.jsx("strong",{children:"process"})," (work on them), ",e.jsx("strong",{children:"output"})," (show the result). You have done the last two. Now the first:"]}),e.jsx(F,{}),e.jsx(x,{children:"Input lets one program work for every user. The program stops, the user types, and the typed value goes into a variable."})]},{label:"Three Lines",kicker:"IMPORT · CREATE · READ",title:"Scanner sc = new Scanner(System.in);",blocks:[e.jsx(u,{children:"Reading from the keyboard takes three lines you'll write in almost every program from now on. Step through them:"}),e.jsx(N,{}),e.jsx(b,{title:"Main.java",code:`import java.util.Scanner;              // 1. where Scanner lives

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);   // 2. one Scanner, reading the keyboard
        System.out.print("Enter your age: ");
        int age = sc.nextInt();                // 3. wait, read, store
        System.out.println("In 5 years you will be " + (age + 5));
    }
}`}),e.jsxs(R,{color:s.orange,icon:"🔁",children:["C vs Java: in C you write ",e.jsx("code",{children:'scanf("%d", &age);'}),". In Java there is no ",e.jsx("code",{children:"%d"})," and no ",e.jsx("code",{children:"&"}),": the method's name says the type (",e.jsx("code",{children:"nextInt"}),"), and it ",e.jsx("em",{children:"returns"})," the value, so you store it with ",e.jsx("code",{children:"="}),"."]}),e.jsxs(x,{children:["Forget the import and Java says ",e.jsx("code",{children:"cannot find symbol: class Scanner"}),". The fix is always the same first line: ",e.jsx("code",{children:"import java.util.Scanner;"})]})]},{label:"Read Methods",kicker:"ONE PER TYPE",title:"nextInt, nextDouble, next, nextLine",blocks:[e.jsx(u,{children:"Each method reads a different kind of value. Pick what the user typed, then call methods one after another and watch the Scanner move along the text:"}),e.jsx(W,{}),e.jsx(b,{title:"Which method?",code:`int n       = sc.nextInt();      // a whole number: 19
double d    = sc.nextDouble();   // a decimal: 7.5 (a whole number like 3 is fine too)
String w    = sc.next();         // one word: stops at a space
String line = sc.nextLine();     // the rest of the line, spaces and all
char c      = sc.next().charAt(0);   // one character: read a word, keep its first letter
boolean b   = sc.nextBoolean();  // true or false`}),e.jsxs(x,{children:[e.jsx("code",{children:"next()"})," stops at a space; ",e.jsx("code",{children:"nextLine()"})," takes the whole line. For a full name, use ",e.jsx("code",{children:"nextLine()"}),"."]})]},{label:"Gotchas",kicker:"TWO TRAPS",title:"The leftover Enter, and the wrong type",blocks:[e.jsxs(u,{children:[e.jsx("strong",{children:"Trap 1: nextInt() then nextLine()."})," In the Reader, pick ",e.jsx("code",{children:"19 ⏎ Asha Rao ⏎"})," and call ",e.jsx("code",{children:"nextInt()"})," then ",e.jsx("code",{children:"nextLine()"}),". The name comes back ",e.jsx("strong",{children:"empty"}),". ",e.jsx("code",{children:"nextInt()"})," took ",e.jsx("code",{children:"19"})," and stopped; the Enter after it is still waiting, and ",e.jsx("code",{children:"nextLine()"})," reads up to that Enter: nothing."]}),e.jsx(b,{title:"The fix: throw the leftover Enter away",code:`int roll = sc.nextInt();
sc.nextLine();                  // eats the Enter left after the number
String name = sc.nextLine();    // now reads "Asha Rao"`}),e.jsxs(u,{children:[e.jsx("strong",{children:"Trap 2: the wrong type."})," Pick ",e.jsx("code",{children:"seventy ⏎"})," and call ",e.jsx("code",{children:"nextInt()"}),". The program stops with ",e.jsx("code",{children:"InputMismatchException"}),". The same happens if the user types ",e.jsx("code",{children:"7.5"})," for ",e.jsx("code",{children:"nextInt()"}),". For now, say in the prompt exactly what to type. Exception handling, a later topic, shows how to catch the mistake and ask again."]}),e.jsxs(R,{color:s.blue,icon:"💡",children:["You may see ",e.jsx("code",{children:"sc.close();"})," at the end of programs in books. It is tidy, but a short program doesn't need it, and once closed, ",e.jsx("code",{children:"System.in"})," can't be read again."]}),e.jsxs(x,{children:["After ",e.jsx("code",{children:"nextInt()"})," or ",e.jsx("code",{children:"nextDouble()"}),", add one ",e.jsx("code",{children:"sc.nextLine();"})," before reading a line of text."]})]},{label:"Code It",kicker:"HANDS ON",title:"Ask, read, answer",blocks:[e.jsx(u,{children:"Four programs. ▶ Run works like a real terminal: when the program asks, type your answer in the output box and press Enter. ✓ Check types the test input by itself."}),g.greet,g.pred,g.fixRoll,g.makeRect,e.jsxs(x,{children:["Now ask for the marks of 60 students. Sixty ",e.jsx("code",{children:"nextInt()"})," calls into sixty variables? Lesson 7.1 gives you one name for all of them: an array."]})]}],O=[{q:"Which line must come before you can use Scanner?",options:["#include <Scanner>","import java.util.Scanner;","using Scanner;","Nothing: Java always knows Scanner"],answer:1,explain:"Scanner lives in java.util. Only java.lang classes (String, System, Math) need no import."},{q:"What does System.in stand for in new Scanner(System.in)?",options:["The screen","A file called in","The keyboard (standard input)","The internet"],answer:2,explain:"System.out is the screen; System.in is the keyboard."},{q:"The user types Asha Rao and presses Enter. What does sc.next() return?",options:['"Asha Rao"','"Asha"','"Rao"','"" (empty)'],answer:1,explain:'next() reads one word and stops at the space. nextLine() would give "Asha Rao".'},{q:"int n = sc.nextInt(); String s = sc.nextLine(); The user types 19, Enter, Asha, Enter. What is s?",options:['"Asha"','"19"','"" (an empty string)',"An error"],answer:2,explain:"nextInt() leaves the Enter after 19. nextLine() reads up to that Enter: nothing. Add sc.nextLine(); after nextInt()."},{q:"sc.nextInt() is called and the user types 7.5. What happens?",options:["n becomes 7","n becomes 8","InputMismatchException","n becomes 7.5"],answer:2,explain:"7.5 is not a whole number, so nextInt() throws InputMismatchException. Use nextDouble() for decimals."}];function Y(t){return e.jsx(L,{...t,unitId:"Unit7_0",crumb:"MODULE 7 › LESSON 7.0",title:"Ask the User: Keyboard Input with Scanner",sections:C,quiz:O,next:{title:"Lesson 7.1 — One Name, Many Boxes",text:"Sixty marks, one name: declare, create and fill an array, and meet Java's loudest exception."}})}export{D as EXERCISES,Y as default};
