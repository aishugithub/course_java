import{j as e,r as c}from"./index-muF8u6X1.js";import{L as v,P as r,N as x,K as d}from"./Lesson-PmfRnOP-.js";import{T as s,M as C,C as g,t as A}from"./CodeExercise-D0OuKm7k.js";import"./programs-BUd-P_wI.js";const p=(t,a=s.navy)=>({padding:"7px 13px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13.5,border:`1.5px solid ${t?a:s.border}`,background:t?a:s.card,color:t?"#fff":s.slate}),m={fontFamily:g,fontVariantLigatures:"none",fontSize:13,background:s.codeBg,border:`1px solid ${s.border}`,borderRadius:10,padding:"8px 12px",margin:"8px 0",lineHeight:1.6,overflowX:"auto",whiteSpace:"pre"},M=t=>({background:s.termBg,color:t?s.termErr:s.termText,fontFamily:g,fontSize:13,borderRadius:8,padding:"8px 12px",whiteSpace:"pre-wrap"}),u={fontFamily:C,fontSize:11,color:s.bronze,letterSpacing:1.2},l={Student:{code:`class Student extends Person {
    private String name;
    private int marks;
    public void show() { ... }
    public int addMarks(int extra) { ... }
}`,sup:"Person",fields:`name
marks`,methods:`show
addMarks`},Bell:{code:`class Bell extends Thread {
    int rings = 3;
    public void run() { ... }
}`,sup:"Thread",fields:"rings",methods:"run"},Point:{code:`class Point {
    int x;
    int y;
}`,sup:"Object",fields:`x
y`,methods:"(none written in this class)"}},b=[["c.getSimpleName()",t=>t],["c.getSuperclass().getSimpleName()",t=>l[t].sup],["c.getDeclaredFields()",t=>l[t].fields],["c.getDeclaredMethods()",t=>l[t].methods]];function F(){const[t,a]=c.useState("Student"),[i,o]=c.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.keys(l).map(n=>e.jsx("button",{onClick:()=>a(n),style:p(t===n,s.teal),children:n},n))}),e.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap"},children:[e.jsxs("div",{style:{flex:"1 1 280px"},children:[e.jsx("div",{style:{...u,marginTop:8},children:"THE CLASS"}),e.jsx("div",{style:m,children:l[t].code})]}),e.jsxs("div",{style:{flex:"1 1 240px"},children:[e.jsx("div",{style:{...u,marginTop:8},children:`Class<?> c = ${t}.class;`}),e.jsx("div",{style:{display:"grid",gap:6,margin:"8px 0"},children:b.map(([n],y)=>e.jsx("button",{onClick:()=>o(y),style:{...p(i===y,s.blue),fontFamily:g,fontSize:12.5,textAlign:"left"},children:n},n))}),e.jsx("div",{style:M(!1),children:b[i][1](t)})]})]})]})}const f=[{k:"Student.class",when:"You know the class while you are writing the program."},{k:"s.getClass()",when:"You have an object, and want to know what it really is. An Animal variable holding a Dog answers Dog."},{k:'Class.forName("Student")',when:"The name arrives as text while the program runs: from a file, from the user. A wrong name throws ClassNotFoundException."}];function T(){const[t,a]=c.useState(0);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:f.map((i,o)=>e.jsx("button",{onClick:()=>a(o),style:{...p(t===o,s.blue),fontFamily:g,fontSize:12.5},children:i.k},i.k))}),e.jsx("div",{style:m,children:`Class<?> c = ${f[t].k};`}),e.jsx("div",{style:{fontSize:14,color:s.slate},children:f[t].when})]})}const w={make:{name:"Make an object",code:`Class<?> c = Class.forName("Student");
Object s = c.getDeclaredConstructor().newInstance();`,plain:"Student s = new Student();",why:"getDeclaredConstructor() finds the constructor with no parameters; newInstance() runs it."},call:{name:"Call a method",code:`Method m = c.getMethod("addMarks", int.class);
Object answer = m.invoke(s, 5);`,plain:"int answer = s.addMarks(5);",why:"Give the method's name and its parameter types. invoke(object, values) then calls it."},open:{name:"Read a private field",code:`Field f = c.getDeclaredField("marks");
f.setAccessible(true);
Object value = f.get(s);`,plain:"s.marks     // compile error: marks is private",why:"Without setAccessible(true) you get IllegalAccessException: private still counts. This line opens the lock on purpose."}};function E(){const[t,a]=c.useState("make"),i=w[t];return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.entries(w).map(([o,n])=>e.jsx("button",{onClick:()=>a(o),style:p(t===o,s.purple),children:n.name},o))}),e.jsx("div",{style:{...u,marginTop:8},children:"WITH REFLECTION"}),e.jsx("div",{style:m,children:i.code}),e.jsx("div",{style:u,children:"THE ORDINARY WAY"}),e.jsx("div",{style:{...m,background:s.card},children:i.plain}),e.jsx("div",{style:{fontSize:14,color:s.slate},children:i.why})]})}const N=[["🧪 JUnit","Finds every method marked @Test in your class and calls it. It was written long before your class existed."],["🌱 Spring","Reads your classes and makes the objects a web application needs."],["💾 Serialization","Saves an object's fields, private ones too, without knowing the class beforehand (Lesson 12.5)."],["🛠️ Debuggers","Show you the fields of any object while the program is stopped."]];function D(){const[t,a]=c.useState({});return e.jsx("div",{style:{display:"grid",gap:8,gridTemplateColumns:"repeat(auto-fit, minmax(210px, 1fr))",margin:"6px 0 10px"},children:N.map(([i,o],n)=>e.jsxs("div",{onClick:()=>a({...t,[n]:!t[n]}),style:{cursor:"pointer",border:`1.5px solid ${t[n]?s.purple:s.border}`,borderRadius:12,padding:"10px 12px",background:t[n]?A(s.purple,"0A"):s.card},children:[e.jsx("div",{style:{fontWeight:700},children:i}),e.jsx("div",{style:{fontSize:13.5,color:t[n]?s.slate:s.muted},children:t[n]?o:"What would it ask your class? Tap to check."})]},i))})}const j=`import java.lang.reflect.Field;
import java.lang.reflect.Method;

class Student {
    private String name = "Asha";
    private int marks = 91;

    public void show() {
        System.out.println(name + " has " + marks);
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Student s = new Student();
        Class<?> c = s.getClass();
        System.out.println("Class: " + c.getSimpleName());
        System.out.println("Parent: " + c.getSuperclass().getSimpleName());
        for (Field f : c.getDeclaredFields()) {
            System.out.println("Field: " + f.getType().getSimpleName() + " " + f.getName());
        }
        Method m = c.getMethod("show");
        m.invoke(s);
    }
}`,I=`class Animal {
    void speak() {
        System.out.println("...");
    }
}

class Dog extends Animal {
    void speak() {
        System.out.println("Bow");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        System.out.println(a.getClass().getSimpleName());
        System.out.println(a.getClass().getSuperclass().getSimpleName());
        System.out.println(a.getClass() == Animal.class);
        System.out.println(a.getClass() == Dog.class);
        System.out.println(Dog.class.getDeclaredMethods().length);
    }
}`,S=`import java.lang.reflect.Field;

class Locker {
    private int pin = 4321;
}

public class Main {
    public static void main(String[] args) throws Exception {
        Locker locker = new Locker();
        Field f = locker.getClass().getDeclaredField("pin");
        System.out.println("Found the field " + f.getName());
        System.out.println("Its value is " + f.get(locker));
    }
}`,O=S.replace('        System.out.println("Its value',`        f.setAccessible(true);
        System.out.println("Its value`),k=`import java.lang.reflect.Method;
import java.util.Scanner;

class Remote {
    public void play() {
        System.out.println("Playing the song");
    }

    public void stop() {
        System.out.println("Stopped");
    }

    public void next() {
        System.out.println("Next song");
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        Remote r = new Remote();
        System.out.print("Button: ");
        String button = sc.nextLine();
        try {
            Method m = r.getClass().getMethod(button);
            m.invoke(r);
        } catch (NoSuchMethodException e) {
            System.out.println("No button called " + button);
        }
    }
}`,R=k.replace(`            Method m = r.getClass().getMethod(button);
            m.invoke(r);
        } catch`,`            // find the method whose name is in button, and call it on r
            throw new NoSuchMethodException();
        } catch`),L={xray:{id:"xray",kind:"type",title:"X-ray a Student",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," show the inside of any object without looking at its source code: the name of its class, its parent, the type and name of every field, and then call its method ",e.jsx("code",{children:"show"})," by name."]}),show:j,typeLines:[16,17,19,22,24],solution:j,tests:[{expect:`Class: Student
Parent: Object
Field: String name
Field: int marks
Asha has 91`}],requires:[{re:/getDeclaredFields\s*\(\s*\)/,msg:"Ask the class for its fields: c.getDeclaredFields()."},{re:/getMethod\s*\(\s*"show"\s*\)/,msg:'Find the method by its name: c.getMethod("show").'}],hints:['Class<?> c = s.getClass();  then  System.out.println("Class: " + c.getSimpleName());',"for (Field f : c.getDeclaredFields()) {",'Method m = c.getMethod("show");  and line 24 is a closing }']},traceClass:{id:"traceClass",kind:"predict",title:"Predict: what are you really?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the variable says Animal, the object is a Dog. What does the object's Class say? Give all five lines."]}),code:I,solution:`Dog
Animal
false
true
1`,hints:["getClass() looks at the object, not at the variable's type.","getDeclaredMethods() counts only the methods written in Dog itself."]},fixPin:{id:"fixPin",kind:"fix",title:"Bug: the field is found but stays shut",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a test program must read the locker's private pin and print ",e.jsx("code",{children:"Its value is 4321"}),". It finds the field, then stops with IllegalAccessException. Add the one line that opens a private field."]}),starter:S,solution:O,tests:[{expect:`Found the field pin
Its value is 4321`}],requires:[{re:/private\s+int\s+pin/,msg:"Leave pin private: open it with reflection."},{re:/setAccessible\s*\(\s*true\s*\)/,msg:"Open the field with setAccessible(true)."}],hints:["The field must be opened before get() is called.","f.setAccessible(true);"]},remote:{id:"remote",kind:"make",title:"A remote with any buttons",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the user types the name of a button (",e.jsx("code",{children:"play"}),", ",e.jsx("code",{children:"stop"})," or ",e.jsx("code",{children:"next"}),"). Call the Remote method with that name, with no if and no switch, so that a new button needs no change in main. For a wrong name print ",e.jsx("code",{children:"No button called ..."})]}),starter:R,solution:k,tests:[{inputs:["play"],expect:`Button: play
Playing the song`},{hidden:!0,inputs:["next"],expect:`Button: next
Next song`,why:"Use the name the user typed."},{hidden:!0,inputs:["dance"],expect:`Button: dance
No button called dance`}],requires:[{re:/\.\s*invoke\s*\(/,msg:"Call the method with invoke."}],forbids:[{re:/\bswitch\b|"(play|stop|next)"/,msg:"No if or switch on the names: let getMethod find the method."}],hints:["Replace the comment and the throw line with two lines.","Method m = r.getClass().getMethod(button);","m.invoke(r);"]}},h=L,W=[{label:"The Mirror",kicker:"JAVA LOOKS AT ITSELF",title:"Every class has a Class",blocks:[e.jsxs(r,{children:["When the JVM loads a class, it also makes one object that describes it: an object of the class called ",e.jsx("code",{children:"Class"}),". Ask that object, and you learn the name, parent, fields and methods, while the program is running. This is ",e.jsx("strong",{children:"reflection"}),". Look at three classes in the mirror:"]}),e.jsx(F,{}),e.jsx(r,{children:"There are three ways to reach the Class object:"}),e.jsx(T,{}),e.jsxs(x,{color:s.blue,icon:"❓",children:[e.jsx("code",{children:"Class<?>"}),` means "the Class of some type, I don't say which". The `,e.jsx("code",{children:"< >"})," part is explained in Lesson 12.6."]}),e.jsx(d,{children:"Reflection = a running program examining its own classes. It starts from a Class object."})]},{label:"Use It",kicker:"MAKE · CALL · OPEN",title:"From looking to doing",blocks:[e.jsxs(r,{children:["The package ",e.jsx("code",{children:"java.lang.reflect"})," has a class for each part: ",e.jsx("code",{children:"Field"}),", ",e.jsx("code",{children:"Method"}),", ",e.jsx("code",{children:"Constructor"}),". With them you can use a class whose name you only get while the program runs:"]}),e.jsx(E,{}),e.jsx(d,{children:"getDeclaredField, getMethod and getDeclaredConstructor find the part. get, invoke and newInstance use it."})]},{label:"Who Needs It",kicker:"TOOLS THAT READ YOUR CODE",title:"For tools, not for everyday code",blocks:[e.jsxs(r,{children:["You know your own classes, so in your own programs you write ",e.jsx("code",{children:"s.show()"}),". Reflection is for programs that must work with classes nobody had written yet:"]}),e.jsx(D,{}),e.jsxs(x,{color:s.red,icon:"⚠️",children:["It has a price. A wrong method name is found by the compiler in ",e.jsx("code",{children:"s.shwo()"}),", but only at run time in ",e.jsx("code",{children:'getMethod("shwo")'}),". Calls are slower. And opening private fields breaks encapsulation (Lesson 8.4)."]}),e.jsx(d,{children:"Use reflection when the class is not known until run time. Otherwise, a plain call is safer, faster and easier to read."})]},{label:"Code It",kicker:"HANDS ON",title:"Look inside, then press a button",blocks:[e.jsx(r,{children:"X-ray an object, open a private field, and build a remote control that works by name."}),h.xray,h.traceClass,h.fixPin,h.remote,e.jsxs(x,{color:s.teal,icon:"📋",children:["Java does not promise the order in which ",e.jsx("code",{children:"getDeclaredFields()"})," lists the fields. Usually it is the order in which you wrote them, as here."]}),e.jsx(d,{children:"The remote never names a button. Add a method to Remote and it works at once: that is what frameworks do with your classes."})]}],P=[{q:"What is reflection in Java?",options:["Copying an object","Examining and using classes while the program runs","Overriding a method","Compiling a class twice"],answer:1,explain:"A program can ask a class for its fields, methods and constructors at run time."},{q:"Animal a = new Dog(); What does a.getClass().getSimpleName() give?",options:['"Animal"','"Object"','"a"','"Dog"'],answer:3,explain:"getClass() describes the real object, not the variable's type."},{q:"f.get(obj) on a private field throws IllegalAccessException. What must come first?",options:["f.setAccessible(true)","f.setPublic()","new Field()","obj.open()"],answer:0,explain:"setAccessible(true) opens the private member for this Field object."},{q:"Which is a disadvantage of reflection?",options:["It works only on public classes","It needs a Scanner","Mistakes in names show up only at run time","It cannot call methods"],answer:2,explain:"The compiler can't check a method name that is only a String."}];function Y(t){return e.jsx(v,{...t,unitId:"Unit12_4",crumb:"MODULE 12 › LESSON 12.4",title:"Java in the Mirror: Reflection",sections:W,quiz:P,next:{title:"Lesson 12.5 — Serialization",text:"Freeze a whole object into a file with one call, and bring it back to life in another program."}})}export{L as EXERCISES,Y as default};
