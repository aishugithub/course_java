import{j as e,r as b}from"./index-C9e7-0AG.js";import{L as w,P as d,K as h,N as k,C as y}from"./Lesson-B6_0f_-C.js";import{E as j}from"./ExamAnswer-9oGLBTjk.js";import{T as t,C as c,t as g}from"./CodeExercise-CvzUjZnk.js";import"./programs-CdkkHBfw.js";const m=(s,p=t.navy)=>({padding:"6px 12px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13,border:`1.5px solid ${s?p:t.border}`,background:s?p:t.card,color:s?"#fff":t.slate}),x=[["Operator",t.blue,"A symbol that performs an operation on one or more values and produces a result.","The + key on a calculator","a + b"],["Operand",t.blue,"A value or variable that an operator works on.","In 3 + 4, the 3 and the 4","marks * 2"],["Unary / binary / ternary",t.teal,"Operators that take one, two or three operands.","-x, a + b, c ? a : b","++i;  a * b;  x > 0 ? x : -x"],["Precedence",t.purple,"The priority that decides which operator in an expression is evaluated first.","BODMAS: × before +","2 + 3 * 4 → 14"],["Associativity",t.purple,"The direction (left to right or right to left) in which operators of the same precedence are evaluated.","100 / 10 / 5 is (100 / 10) / 5","a = b = c = 7  (right to left)"],["Short-circuit",t.green,"&& and || skip the right-hand operand when the left one already decides the result.","No need to check the second lock if the first is already shut","n != 0 && 10 / n > 2"]];function v(){const[s,p]=b.useState({});return e.jsx("div",{style:{display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",margin:"6px 0 10px"},children:x.map(([i,l,o,u,n],r)=>e.jsx("div",{onClick:()=>p({...s,[r]:!s[r]}),style:{cursor:"pointer",minHeight:150,border:`2px solid ${l}`,borderRadius:14,padding:"12px 14px",background:s[r]?g(l,"0C"):t.card},children:s[r]?e.jsxs("div",{style:{fontSize:13.5,color:t.slate,lineHeight:1.55},children:[e.jsx("div",{style:{fontWeight:700,color:l,marginBottom:3},children:i}),o,e.jsxs("div",{style:{marginTop:6},children:["🌍 ",u]}),e.jsx("div",{style:{marginTop:6,fontFamily:c,fontSize:12.5,color:t.navy,background:t.codeBg,borderRadius:6,padding:"3px 7px"},children:n})]}):e.jsxs("div",{style:{height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",gap:6},children:[e.jsx("div",{style:{fontSize:19,fontWeight:700,color:l,textAlign:"center"},children:i}),e.jsx("div",{style:{fontSize:12,color:t.muted},children:"Say the definition aloud, then tap"})]})},i))})}const f={eq:{a:"=",b:"==",rows:[["Assignment operator","a"],["Relational (equality) operator","b"],["Stores the right side into the variable","a"],["Compares two values","b"],["x = 5 gives x the value 5","a"],["x == 5 gives true or false","b"]]},and:{a:"&",b:"&&",rows:[["Bitwise AND (also works on booleans)","a"],["Logical AND, booleans only","b"],["Always evaluates both sides","a"],["Skips the right side if the left is false","b"],["12 & 10 gives 8","a"],["n != 0 && 10 / n > 2 is safe when n is 0","b"]]},inc:{a:"++a (pre)",b:"a++ (post)",rows:[["Increments first, then uses the value","a"],["Uses the value first, then increments","b"],["a = 5; b = ++a; gives b = 6","a"],["a = 5; b = a++; gives b = 5","b"]]},sh:{a:">>",b:">>>",rows:[["Signed right shift","a"],["Unsigned right shift","b"],["Fills from the left with the sign bit","a"],["Fills from the left with zeros","b"],["-16 >> 2 gives -4","a"],["-16 >>> 2 gives a large positive number","b"]]},div:{a:"/",b:"%",rows:[["Gives the quotient","a"],["Gives the remainder","b"],["17 / 5 gives 3","a"],["17 % 5 gives 2","b"]]}};function S(){const[s,p]=b.useState("eq"),[i,l]=b.useState({}),o=f[s],u=n=>o.rows.filter(([r,a])=>i[s+r]===n&&a===n).map(([r])=>r);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:Object.entries(f).map(([n,r])=>e.jsxs("button",{onClick:()=>p(n),style:{...m(s===n),fontFamily:c},children:[r.a," vs ",r.b]},n))}),e.jsx("div",{style:{display:"grid",gap:6},children:o.rows.map(([n,r])=>{const a=i[s+n];return a===r?null:e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${a?t.red:t.border}`,borderRadius:10,padding:"6px 10px",background:t.card},children:[e.jsx("span",{style:{flex:"1 1 240px",fontSize:14},children:n}),e.jsxs("button",{onClick:()=>l({...i,[s+n]:"a"}),style:{...m(!1,t.purple),fontFamily:c},children:["← ",o.a]}),e.jsxs("button",{onClick:()=>l({...i,[s+n]:"b"}),style:{...m(!1,t.teal),fontFamily:c},children:[o.b," →"]}),a&&e.jsx("span",{style:{fontSize:12.5,color:t.red},children:"Not that one"})]},n)})}),e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",marginTop:12,fontSize:14},children:[e.jsx("thead",{children:e.jsx("tr",{children:[o.a,o.b].map((n,r)=>e.jsx("th",{style:{textAlign:"left",padding:"8px 10px",fontFamily:c,background:g(r?t.teal:t.purple,"14"),color:r?t.teal:t.purple,border:`1px solid ${t.border}`},children:n},n))})}),e.jsx("tbody",{children:Array.from({length:o.rows.length/2}).map((n,r)=>e.jsx("tr",{children:["a","b"].map(a=>e.jsx("td",{style:{padding:"7px 10px",border:`1px solid ${t.border}`,color:t.slate,background:t.card,height:22},children:u(a)[r]||""},a))},r))})]}),e.jsx("div",{style:{fontSize:13,color:t.muted,marginTop:6},children:"Sort every statement; the exam-ready table fills itself in."})]})}const A=`public class Operators {
    public static void main(String[] args) {
        int a = 12, b = 5;
        System.out.println(a + b);            // arithmetic
        System.out.println(a % b);
        a += 3;                               // assignment: a = 15
        System.out.println(a++);              // unary (post): prints 15, a = 16
        System.out.println(a > b);            // relational
        System.out.println(a > 10 && b > 10); // logical
        System.out.println(a & b);            // bitwise: 16 & 5
        System.out.println(b << 2);           // shift
        System.out.println(a > b ? a : b);    // ternary
    }
}`,R=[{id:"operators",tab:"Types of operators",source:"QUESTION BANK · SYLLABUS UNIT I",marks:"5 or 14 marks",q:"List and explain the various types of operators with an example.",three:"An operator is a symbol that performs an operation on operands. Java's operators are arithmetic, unary, assignment, relational, logical, bitwise, shift and ternary (`?:`).",parts:[{h:"Definition",core:["An **operator** is a symbol that performs an operation on one or more **operands** (values or variables) and produces a result. In `a + b`, `+` is the operator and `a`, `b` are operands."],more:["By the number of operands, operators are **unary** (one operand: `-x`, `i++`), **binary** (two: `a + b`) or **ternary** (three: `c ? a : b`).",{table:[["Type","Operators"],["Arithmetic","`+  -  *  /  %`"],["Unary","`+  -  ++  --  !`"],["Assignment","`=  +=  -=  *=  /=  %=`"],["Relational","`==  !=  <  >  <=  >=`"],["Logical","`&&  ||  !`"],["Bitwise","`&  |  ^  ~`"],["Shift","`<<  >>  >>>`"],["Ternary","`? :`"]]}]},{h:"Arithmetic operators",core:["`+` `-` `*` `/` `%` perform calculations. `/` on two integers gives the **quotient** (decimal part dropped); `%` gives the **remainder**.",{code:`int a = 17, b = 5;
System.out.println(a + b);
System.out.println(a - b);
System.out.println(a * b);
System.out.println(a / b);
System.out.println(a % b);
System.out.println(17.0 / 5);`,out:`22
12
85
3
2
3.4`}],more:['If either operand is a `double`, the result is a `double` (17.0 / 5 = 3.4). `+` also joins Strings: `"Total: " + 5` gives `Total: 5`.',"Uses: `n % 2 == 0` tests for even numbers; `n % 10` gives the last digit; `n / 10` removes it."]},{h:"Unary operators",core:["Work on **one operand**: `+x`, `-x`, `++` (increment), `--` (decrement), `!` (logical NOT). **Pre-increment** `++a` changes first, then uses the value; **post-increment** `a++` uses the value first, then changes it.",{code:`int a = 5;
int b = a++;
System.out.println(a + " " + b);
int c = ++a;
System.out.println(a + " " + c);
boolean ok = true;
System.out.println(!ok);`,out:`6 5
7 7
false`}],more:["How it runs: `b = a++` copies 5 into `b`, then `a` becomes 6. `c = ++a` first makes `a` 7, then copies 7 into `c`."]},{h:"Assignment operators",core:["`=` stores a value in a variable. **Compound** forms `+=` `-=` `*=` `/=` `%=` combine an operation with assignment: `x += 5` means `x = x + 5`.",{code:`int x = 10;
x += 5;
System.out.println(x);
x *= 2;
System.out.println(x);
x %= 7;
System.out.println(x);`,out:`15
30
2`}],more:["Compound operators also cast automatically: `byte b = 10; b += 5;` compiles, but `b = b + 5;` does not, because `b + 5` is an `int`."]},{h:"Relational operators",core:["`==` `!=` `<` `>` `<=` `>=` **compare** two values and give a `boolean` (`true` or `false`). Used in conditions of `if` and loops.",{code:`int age = 19;
System.out.println(age >= 18);
System.out.println(age == 20);
System.out.println(age != 20);`,out:`true
false
true`}],more:["Common mistake: `=` assigns, `==` compares. `if (age = 18)` is a compile error in Java.","`instanceof` is also relational: `s instanceof Student` checks an object's type."]},{h:"Logical operators",core:["`&&` (AND: true only if both are true), `||` (OR: true if at least one is true), `!` (NOT: reverses) **combine conditions**.",{code:`int marks = 92, attendance = 70;
System.out.println(marks >= 90 && attendance >= 75);
System.out.println(marks >= 90 || attendance >= 75);
System.out.println(!(marks >= 90));`,out:`false
true
false`}],more:[{table:[["A","B","A && B","A || B","!A"],["true","true","true","true","false"],["true","false","false","true","false"],["false","true","false","true","true"],["false","false","false","false","true"]]},"**Short-circuit:** `&&` does not check the right side if the left is false, and `||` does not if the left is true. This prevents errors:",{code:`int n = 0;
if (n != 0 && 10 / n > 1) {
    System.out.println("big");
}
System.out.println("safe");`,out:"safe"}]},{h:"Bitwise operators",core:["`&` (AND), `|` (OR), `^` (XOR), `~` (NOT) work on the **individual bits** of integers.",{code:`int a = 12, b = 10;
System.out.println(a & b);
System.out.println(a | b);
System.out.println(a ^ b);
System.out.println(~a);`,out:`8
14
6
-13`}],more:[{pre:`  12 = 1100          12 = 1100          12 = 1100
& 10 = 1010        | 10 = 1010        ^ 10 = 1010
       1000 = 8           1110 = 14          0110 = 6`,title:"Show the working in binary"},"`~x` is always `-(x + 1)`, so `~12` is `-13`. XOR gives 1 where the bits differ."]},{h:"Shift operators",core:["`<<` (left shift: multiplies by 2 for each place), `>>` (signed right shift: divides by 2, keeps the sign), `>>>` (unsigned right shift: fills with zeros).",{code:`System.out.println(5 << 2);
System.out.println(20 >> 2);
System.out.println(-16 >> 2);
System.out.println(-16 >>> 28);`,out:`20
5
-4
15`}],more:["Working: `5 << 2` = 5 x 2 x 2 = 20 (0101 becomes 10100). `-16 >> 2` keeps the sign: -4. `>>>` puts zeros at the left, so a negative number becomes a large positive one."]},{h:"Ternary (conditional) operator",core:["The only operator with three operands: `condition ? value1 : value2`. If the condition is true the result is `value1`, else `value2`. A one-line `if-else`.",{code:`int marks = 35;
String result = (marks >= 40) ? "Pass" : "Fail";
System.out.println(result);
int a = 8, b = 13;
System.out.println("Max = " + (a > b ? a : b));`,out:`Fail
Max = 13`}]},{h:"Precedence",full:!0,core:["When an expression has several operators, **precedence** decides which runs first and **associativity** decides the order for equal precedence (see the Precedence tab).","Order (highest first): unary, then `* / %`, then `+ -`, then shift, relational, equality, bitwise, logical, ternary, and assignment last.",{code:"System.out.println(10 + 20 * 3 / 4 - 5);",out:"20"}]},{h:"Example program with output",full:!0,core:[{code:A,out:`17
2
15
true
false
0
20
16`}]},{h:"Conclusion",core:["Operators are the building blocks of every expression. Java groups them into eight types; knowing precedence lets us predict the value of any expression."]}],check:{short:"definition, all eight types each with its symbols and one example with output, the summary table.",full:"unary/binary/ternary, pre vs post working, the truth table, short-circuit, binary working for bitwise and shift, precedence, one program using every type."}}];v.print=()=>({cards:x});S.print=()=>({diffs:f});const T=[{label:"Flashcards",kicker:"DEFINITIONS",title:"Six terms, one line each",blocks:[e.jsx(d,{children:"Every operators answer is built from these words. Say each definition aloud before you flip the card."}),e.jsx(v,{}),e.jsxs(h,{children:["A good definition: ",e.jsx("strong",{children:"what it is"}),", a ",e.jsx("strong",{children:"real-world picture"}),", and a ",e.jsx("strong",{children:"line of Java"}),"."]})]},{label:"Differences",kicker:"DIFFERENTIATE",title:"Five pairs examiners love",blocks:[e.jsx(d,{children:"Sort the statements; the answer table builds itself."}),e.jsx(S,{}),e.jsxs(h,{children:["Write differences as a two-column table, each row comparing the ",e.jsx("em",{children:"same"})," aspect, with an example row at the end."]})]},{label:"Long Answer",kicker:"LONG ANSWER",title:"Types of operators",blocks:[e.jsxs(d,{children:["The question bank's operators question (syllabus Unit I). Write your answer on paper first, then compare. ",e.jsx("strong",{children:"Key points only"})," is the short, to-the-point answer; ",e.jsx("strong",{children:"Full answer"})," adds truth tables, binary working, precedence and a program using every type."]}),e.jsx(j,{answers:R}),e.jsxs(k,{color:t.purple,icon:"💡",children:["Memory trick for the eight types: ",e.jsx("strong",{children:'"All Unhappy Ants Rarely Leave Big Shiny Towers"'}),": Arithmetic, Unary, Assignment, Relational, Logical, Bitwise, Shift, Ternary."]}),e.jsx(h,{children:"Definition + eight types (one example each) + a program with outputs + the precedence order = a complete answer."})]},{label:"Precedence",kicker:"SHORT ANSWER",title:"Precedence and associativity",blocks:[e.jsx(d,{children:'Asked as a short question, or as "evaluate this expression". Learn the table, then show your steps:'}),e.jsx(y,{title:"Precedence table (highest first)",code:`1  postfix         x++ x--                 L to R
2  unary           ++x --x + - ! ~ (cast)   R to L
3  multiplicative  * / %                    L to R
4  additive        + -                      L to R
5  shift           << >> >>>                L to R
6  relational      < > <= >= instanceof     L to R
7  equality        == !=                    L to R
8  bitwise AND     &                        L to R
9  bitwise XOR     ^                        L to R
10 bitwise OR      |                        L to R
11 logical AND     &&                       L to R
12 logical OR      ||                       L to R
13 ternary         ? :                      R to L
14 assignment      = += -= *= /= %= ...     R to L`}),e.jsx(y,{title:"Worked example: evaluate 10 + 20 * 3 / 4 - 5",code:`10 + 20 * 3 / 4 - 5
= 10 + 60 / 4 - 5     (* first: same level as /, left to right)
= 10 + 15 - 5         (/ next)
= 25 - 5              (+ and -, left to right)
= 20`}),e.jsx(h,{children:"Precedence picks the operator; associativity breaks ties. One reduction per line."})]}],O=[{q:"Which of these is the ternary operator?",options:["&&","? :",">>>","instanceof"],answer:1,explain:"? : is Java's only operator with three operands: condition ? value1 : value2."},{q:"Which operator gives the remainder of a division?",options:["/","%","\\","mod"],answer:1,explain:"% is the modulus (remainder) operator: 17 % 5 = 2."},{q:"Which is a unary operator?",options:["*","==","!","&&"],answer:2,explain:"! works on a single boolean. The others need two operands."},{q:"Evaluate: 8 + 4 / 2 * 3 - 1",options:["17","13","5","35"],answer:1,explain:"4 / 2 = 2, 2 * 3 = 6, then 8 + 6 - 1 = 13."}];function E(s){return e.jsx(w,{...s,unitId:"Unit5_T",crumb:"MODULE 5 › THEORY CORNER",title:"Theory Corner: Operators",sections:T,quiz:O,next:{title:"Module 5 complete! Next: Module 6 — Decisions & Loops",text:"Your booleans are ready. Next they drive if, switch and loops: grade calculators, leap years, factorials and palindromes."}})}export{R as ANSWERS,E as default};
