import{j as e,r as b}from"./index-CtHOPe_a.js";import{L as w,P as l,N as x,K as d}from"./Lesson-BGwfxeQk.js";import{T as t,C as o,M as v,t as j}from"./CodeExercise-BHfcbZHA.js";import"./programs-DUjQPbDE.js";const h=(a,r=t.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${a?r:t.border}`,background:a?r:t.card,color:a?"#fff":t.slate}),S={fontFamily:o,fontSize:13.5,background:t.codeBg,border:`1px solid ${t.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},f={c:{label:"C: a new name each time",col:t.orange,code:`#include <stdio.h>

int add_int(int a, int b) { return a + b; }
double add_double(double a, double b) { return a + b; }
int add_three(int a, int b, int c) { return a + b + c; }

int main() {
    printf("%d\\n", add_int(2, 3));
    printf("%.1f\\n", add_double(2.5, 1.5));
    printf("%d\\n", add_three(1, 2, 3));
    return 0;
}
// C's own library: abs(), labs(), fabs()`,say:"C allows only one function per name. Three kinds of 'add' means three names to remember, and calling the wrong one silently truncates."},java:{label:"Java: one name, many versions",col:t.green,code:`public class Main {
    static int add(int a, int b) { return a + b; }
    static double add(double a, double b) { return a + b; }
    static int add(int a, int b, int c) { return a + b + c; }

    public static void main(String[] args) {
        System.out.println(add(2, 3));
        System.out.println(add(2.5, 1.5));
        System.out.println(add(1, 2, 3));
    }
}
// Java's own library: Math.abs() for int, long, float, double`,say:"One name. Java looks at the arguments and picks the matching version. That is method overloading."}};function k(){const[a,r]=b.useState("c"),s=f[a];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.entries(f).map(([i,n])=>e.jsx("button",{onClick:()=>r(i),style:h(a===i,n.col),children:n.label},i))}),e.jsx("div",{style:{...S,borderLeft:`4px solid ${s.col}`},children:s.code}),e.jsx("div",{style:{fontSize:14,color:s.col},children:s.say})]})}const p=[{a:"void print(int x)",b:"void print(String x)",ok:!0,why:"Different parameter TYPE. Legal."},{a:"int sum(int a, int b)",b:"int sum(int a, int b, int c)",ok:!0,why:"Different NUMBER of parameters. Legal."},{a:"void pay(int amt, String to)",b:"void pay(String to, int amt)",ok:!0,why:"Different ORDER of types. Legal (but confusing, so use it rarely)."},{a:"int half(int n)",b:"double half(int n)",ok:!1,why:"Only the return type differs. Java can't tell half(7) apart: 'Duplicate method half(int)'."},{a:"int area(int side)",b:"int area(int s)",ok:!1,why:"Only the parameter NAME differs. To Java both are area(int): a clash."},{a:"static void show(int x)",b:"void show(int x)",ok:!1,why:"static vs not is not part of the signature. Still a duplicate show(int)."}];function T(){const[a,r]=b.useState({}),s=p.filter((i,n)=>a[n]!==void 0&&a[n]===i.ok).length;return e.jsxs("div",{style:{margin:"6px 0 10px",display:"grid",gap:8},children:[p.map((i,n)=>{const u=a[n]!==void 0,m=u&&a[n]===i.ok;return e.jsxs("div",{style:{border:`1.5px solid ${u?m?t.green:t.red:t.border}`,borderRadius:10,padding:"8px 12px",background:t.card},children:[e.jsx("div",{style:{fontFamily:o,fontSize:13.5},children:i.a}),e.jsx("div",{style:{fontFamily:o,fontSize:13.5},children:i.b}),u?e.jsxs("div",{style:{fontSize:13.5,marginTop:6,color:m?t.green:t.red},children:[m?"✓ ":"✗ ",i.why]}):e.jsxs("div",{style:{display:"flex",gap:6,marginTop:6},children:[e.jsx("button",{onClick:()=>r({...a,[n]:!0}),style:h(!1,t.green),children:"Legal overload"}),e.jsx("button",{onClick:()=>r({...a,[n]:!1}),style:h(!1,t.red),children:"Compile error"})]})]},n)}),e.jsxs("div",{style:{fontSize:14,color:t.slate},children:["Score: ",e.jsxs("strong",{children:[s," / ",p.length]})]})]})}const C=["add(int a, int b)","add(double a, double b)","add(int a, int b, int c)"],g=[{call:"add(2, 3)",hit:0,out:"5",say:"Two ints: an exact match for add(int, int)."},{call:"add(2.5, 1.5)",hit:1,out:"4.0",say:"Two doubles: an exact match for add(double, double)."},{call:"add(1, 2, 3)",hit:2,out:"6",say:"Three arguments: only one version takes three."},{call:"add(2, 1.5)",hit:1,out:"3.5",say:"No add(int, double). Java widens 2 to 2.0 (Lesson 4.2) and uses add(double, double)."},{call:'add("2", "3")',hit:-1,out:"",say:"No version takes Strings, and a String can't widen to a number: compile error, before the program ever runs."}];function O(){const[a,r]=b.useState(0),s=g[a];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:g.map((i,n)=>e.jsx("button",{onClick:()=>r(n),style:{...h(a===n,t.blue),fontFamily:o},children:i.call},i.call))}),e.jsx("div",{style:{display:"grid",gap:6,margin:"10px 0"},children:C.map((i,n)=>e.jsxs("div",{style:{fontFamily:o,fontSize:14,padding:"7px 12px",borderRadius:8,border:`2px solid ${s.hit===n?t.green:t.border}`,background:s.hit===n?j(t.green,"12"):t.card,color:s.hit===-1?t.muted:t.text},children:["static ",n===1?"double":"int   "," ",i," ",s.hit===n&&e.jsx("span",{style:{color:t.green,fontFamily:v,fontSize:11},children:" ◀ chosen"})]},i))}),e.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"},children:[e.jsx("div",{style:{background:t.termBg,color:s.hit===-1?t.termErr:t.termText,fontFamily:o,fontSize:13,borderRadius:8,padding:"6px 12px",minWidth:80},children:s.hit===-1?"compile error":s.out}),e.jsx("div",{style:{fontSize:14,color:t.slate,flex:"1 1 260px"},children:s.say})]})]})}const y=`public class Main {
    static int area(int side) {
        return side * side;
    }

    static int area(int length, int width) {
        return length * width;
    }

    public static void main(String[] args) {
        System.out.println(area(5));
        System.out.println(area(4, 6));
    }
}`,E=`public class Main {
    static void show(int x) {
        System.out.println("int " + x);
    }

    static void show(double x) {
        System.out.println("double " + x);
    }

    static void show(String x) {
        System.out.println("String " + x);
    }

    public static void main(String[] args) {
        show(7);
        show(7.5);
        show("7");
    }
}`,M={areaTyped:{id:"areaTyped",kind:"type",title:"Two areas, one name",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," work out the area of a square (one number) and of a rectangle (two numbers) with two methods that share one name, ",e.jsx("code",{children:"area"}),". Type the class header and both ",e.jsx("code",{children:"area"})," versions."]}),show:y,typeLines:[1,2,6,7],solution:y,hints:["public class Main {","static int area(int side) {","static int area(int length, int width) {","return length * width;"],tests:[{expect:`25
24`}],requires:[{re:/static\s+int\s+area\s*\(\s*int\s+\w+\s*\)/,msg:"Keep the one-parameter version: static int area(int side)"},{re:/static\s+int\s+area\s*\(\s*int\s+\w+\s*,\s*int\s+\w+\s*\)/,msg:"Add the two-parameter version: static int area(int length, int width)"}]},show:{id:"show",kind:"predict",title:"Predict: which show() runs?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," there are three versions of ",e.jsx("code",{children:"show"}),": for an ",e.jsx("code",{children:"int"}),", a ",e.jsx("code",{children:"double"})," and a ",e.jsx("code",{children:"String"}),". ",e.jsx("code",{children:"main"})," calls ",e.jsx("code",{children:"show"})," three times. Trace the three calls: which version runs each time, and what does it print?"]}),code:E,solution:`int 7
double 7.5
String 7`,hints:['Look only at the type of each argument: 7, 7.5 and "7".','7 is an int, 7.5 is a double, "7" (in quotes) is a String.']},fixHalf:{id:"fixHalf",kind:"fix",title:"Bug: two halves that clash",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," halve a whole number and halve a decimal number with two methods both called ",e.jsx("code",{children:"half"}),". It should print ",e.jsx("code",{children:"3"})," then ",e.jsx("code",{children:"3.5"}),". The two ",e.jsx("code",{children:"half"})," methods differ only in return type. Change one so they are a real overload."]}),starter:`public class Main {
    static int half(int n) {
        return n / 2;
    }

    static double half(int n) {
        return n / 2.0;
    }

    public static void main(String[] args) {
        System.out.println(half(7));
        System.out.println(half(7.0));
    }
}`,solution:`public class Main {
    static int half(int n) {
        return n / 2;
    }

    static double half(double n) {
        return n / 2;
    }

    public static void main(String[] args) {
        System.out.println(half(7));
        System.out.println(half(7.0));
    }
}`,hints:["'Duplicate method half(int)': the return type is not part of the signature.","Make the second one take a double: static double half(double n)"],tests:[{expect:`3
3.5`}],requires:[{re:/double\s+half\s*\(\s*double\s+\w+\s*\)/,msg:"The second version should take a double: static double half(double n)"}]},max3:{id:"max3",kind:"make",title:"Make: biggest of three",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," find the largest of two numbers and the largest of three numbers with methods that share one name, ",e.jsx("code",{children:"max"}),". ",e.jsx("code",{children:"max(int a, int b)"})," already works. Add an overload ",e.jsx("code",{children:"max(int a, int b, int c)"}),". Expected: ",e.jsx("code",{children:"9"})," then ",e.jsx("code",{children:"11"}),". Bonus: let the new one call the old one."]}),starter:`public class Main {
    static int max(int a, int b) {
        if (a > b) {
            return a;
        }
        return b;
    }

    // add max(int a, int b, int c) here

    public static void main(String[] args) {
        System.out.println(max(3, 9));
        System.out.println(max(4, 11, 7));
    }
}`,solution:`public class Main {
    static int max(int a, int b) {
        if (a > b) {
            return a;
        }
        return b;
    }

    static int max(int a, int b, int c) {
        return max(max(a, b), c);
    }

    public static void main(String[] args) {
        System.out.println(max(3, 9));
        System.out.println(max(4, 11, 7));
    }
}`,hints:["static int max(int a, int b, int c) {","The bigger of a and b is max(a, b). Compare that with c: return max(max(a, b), c);"],tests:[{expect:`9
11`}],requires:[{re:/static\s+int\s+max\s*\(\s*int\s+\w+\s*,\s*int\s+\w+\s*,\s*int\s+\w+\s*\)/,msg:"Write the three-parameter version: static int max(int a, int b, int c)"}]}},c=M,L=[{label:"The Need",kicker:"WHY OVERLOAD?",title:"Three adds, three names?",blocks:[e.jsx(l,{children:"You learned in Semester 1 that every C function needs its own name. Adding ints, adding doubles and adding three numbers means three names. Compare:"}),e.jsx(k,{}),e.jsx(x,{color:t.purple,icon:"📞",children:'Like the word "call": call a friend, call a taxi, call a meeting. One word; what you mean depends on what follows it.'}),e.jsxs(d,{children:[e.jsx("strong",{children:"Method overloading"}),": several methods in one class with the same name but different parameter lists."]})]},{label:"The Rule",kicker:"SIGNATURE",title:"What makes two versions different?",blocks:[e.jsxs(l,{children:["Java tells methods apart by their ",e.jsx("strong",{children:"signature"}),": the name plus the parameter types, in order. Decide for each pair:"]}),e.jsx(T,{}),e.jsx(d,{children:"Change the number, type or order of parameters. Changing only the return type or the parameter names is a clash."})]},{label:"Pick One",kicker:"COMPILE TIME",title:"How Java chooses a version",blocks:[e.jsx(l,{children:"Click a call. The compiler compares the arguments with every version and picks the best match, before the program runs:"}),e.jsx(O,{}),e.jsxs(x,{color:t.blue,icon:"⏱️",children:["The choice is fixed when you compile. That's why overloading is called ",e.jsx("strong",{children:"compile-time polymorphism"})," (or static polymorphism). Lesson 10.3 shows the runtime kind."]}),e.jsx(d,{children:"Exact match first. If none, Java widens (int → double). If still nothing fits, it's a compile error."})]},{label:"Code It",kicker:"HANDS ON",title:"Overload it yourself",blocks:[e.jsxs(l,{children:["Type two ",e.jsx("code",{children:"area"})," versions, predict a three-way ",e.jsx("code",{children:"show"}),", fix a clash, then add a ",e.jsx("code",{children:"max"})," for three numbers."]}),c.areaTyped,c.show,c.fixHalf,c.max3,e.jsx(d,{children:'Constructors can be overloaded too. Lesson 10.2: three ways to create a Student, and the tricky calls that make Java say "ambiguous".'})]}],R=[{q:"Which pair is a legal overload?",options:["int f(int a) and double f(int a)","int f(int a) and int f(int b)","int f(int a) and int f(double a)","void f() and static void f()"],answer:2,explain:"Only the parameter list counts. int vs double parameter is a real difference."},{q:"Overloading is decided…",options:["At compile time","At run time","By the JVM's garbage collector","By the return type"],answer:0,explain:"The compiler matches arguments to a version, so it's compile-time (static) polymorphism."},{q:"add(int, int) and add(double, double) exist. Which runs for add(3, 1.5)?",options:["add(int, int)","add(double, double)","Compile error","Both"],answer:1,explain:"3 widens to 3.0, so add(double, double) matches."},{q:"Why doesn't C have abs() for every type under one name?",options:["C has no ints","C does not allow two functions with the same name","C has no return types","It does"],answer:1,explain:"C function names must be unique, hence abs, labs and fabs."}];function F(a){return e.jsx(w,{...a,unitId:"Unit10_1",crumb:"MODULE 10 › LESSON 10.1",title:"One Name, Many Jobs: Overloading",sections:L,quiz:R,next:{title:"Lesson 10.2 — Overloaded Constructors",text:'new Student(), new Student("Asha"), new Student("Ravi", 15): three ways in, and this(...) to avoid repeating yourself.'}})}export{M as EXERCISES,F as default};
