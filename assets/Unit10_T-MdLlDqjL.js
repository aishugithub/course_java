import{j as e,r as m}from"./index-DXx8o4fE.js";import{L as f,P as h,K as p,N as w}from"./Lesson-pDErVgu7.js";import{E as v}from"./ExamAnswer-NU9B-ltc.js";import{T as t,C as b,t as g,M as E}from"./ResumeLater-D9ylTv73.js";import"./programs-dLXMffdZ.js";const u=(n,l=t.navy)=>({padding:"6px 12px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:13,border:`1.5px solid ${n?l:t.border}`,background:n?l:t.card,color:n?"#fff":t.slate}),k=[["Polymorphism",t.blue,"The ability of one method call or name to take many forms, behaving differently depending on the arguments or the object it is called on.","One remote button, many TVs","a.sound() prints Woof or Meow"],["Method overloading",t.blue,"Two or more methods in the same class with the same name but different parameter lists (number, type or order of parameters).",'"Call" a friend, "call" a taxi',"add(int, int) and add(double, double)"],["Method overriding",t.purple,"A subclass provides its own implementation of an inherited method with the same name, parameters and return type.","Same recipe name, your own way of cooking","@Override void sound() { … }"],["Dynamic method dispatch",t.purple,"The mechanism by which a call to an overridden method is resolved at run time, using the type of the object rather than the reference.","The JVM asks the object, not the label","Animal a = new Dog(); a.sound();"],["Exception",t.red,"An object representing an abnormal condition that occurs during program execution and disrupts the normal flow of instructions.","A ball thrown to the boundary","ArithmeticException: / by zero"],["Checked exception",t.orange,"An exception checked at compile time; the method must catch it or declare it with throws. Subclasses of Exception except RuntimeException.","A form the compiler won't let you skip","IOException, FileNotFoundException"],["Unchecked exception",t.orange,"An exception not checked at compile time: RuntimeException and its subclasses, usually caused by programming errors.","A bug the compiler can't see","NullPointerException, ArithmeticException"],["finally",t.teal,"A block after try/catch that always executes, whether or not an exception occurred; used for clean-up code.","Switching off the lights whatever happened","finally { file.close(); }"]];function S(){const[n,l]=m.useState({});return e.jsx("div",{style:{display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",margin:"6px 0 10px"},children:k.map(([a,s,r,c,i],o)=>e.jsx("div",{onClick:()=>l({...n,[o]:!n[o]}),style:{cursor:"pointer",minHeight:150,border:`2px solid ${s}`,borderRadius:14,padding:"12px 14px",background:n[o]?g(s,"0C"):t.card},children:n[o]?e.jsxs("div",{style:{fontSize:13.5,color:t.slate,lineHeight:1.55},children:[e.jsx("div",{style:{fontWeight:700,color:s,marginBottom:3},children:a}),r,e.jsxs("div",{style:{marginTop:6},children:["🌍 ",c]}),e.jsx("div",{style:{marginTop:6,fontFamily:b,fontSize:12.5,color:t.navy,background:t.codeBg,borderRadius:6,padding:"3px 7px"},children:i})]}):e.jsxs("div",{style:{height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",gap:6},children:[e.jsx("div",{style:{fontSize:18,fontWeight:700,color:s,textAlign:"center"},children:a}),e.jsx("div",{style:{fontSize:12,color:t.muted},children:"Say the definition aloud, then tap"})]})},a))})}const y={ov:{a:"Overloading",b:"Overriding",rows:[["Same name, different parameter list","a"],["Same name and same parameter list","b"],["Usually within one class","a"],["Between a superclass and a subclass","b"],["Resolved at compile time","a"],["Resolved at run time","b"],["Compile-time (static) polymorphism","a"],["Runtime (dynamic) polymorphism","b"],["Return type alone cannot differ","a"],["Access cannot be made weaker","b"]]},cu:{a:"Checked",b:"Unchecked",rows:[["Checked at compile time","a"],["Not checked at compile time","b"],["Must be caught or declared with throws","a"],["Catching or declaring is optional","b"],["Subclasses of Exception (not RuntimeException)","a"],["RuntimeException and its subclasses","b"],["e.g. IOException, InterruptedException","a"],["e.g. ArithmeticException, NullPointerException","b"]]},tt:{a:"throw",b:"throws",rows:[["Used inside a method body","a"],["Used in a method header","b"],["Followed by an exception object","a"],["Followed by exception class names","b"],["Throws one exception at a time","a"],["Can list several, comma-separated","b"],['throw new IOException("disk");',"a"],["void read() throws IOException","b"]]},ff:{a:"final",b:"finally",rows:[["A keyword (modifier)","a"],["A block in exception handling","b"],["Applies to variables, methods, classes","a"],["Follows try or catch","b"],["Stops change: constant, no override, no subclass","a"],["Always runs: used for clean-up","b"]]}};function A(){const[n,l]=m.useState("ov"),[a,s]=m.useState({}),r=y[n],c=i=>r.rows.filter(([o,d])=>a[n+o]===i&&d===i).map(([o])=>o);return e.jsxs("div",{style:{margin:"6px 0 10px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10},children:Object.entries(y).map(([i,o])=>e.jsxs("button",{onClick:()=>l(i),style:u(n===i),children:[o.a," vs ",o.b]},i))}),e.jsx("div",{style:{display:"grid",gap:6},children:r.rows.map(([i,o])=>{const d=a[n+i];return d===o?null:e.jsxs("div",{style:{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",border:`1.5px solid ${d?t.red:t.border}`,borderRadius:10,padding:"6px 10px",background:t.card},children:[e.jsx("span",{style:{flex:"1 1 240px",fontSize:14},children:i}),e.jsxs("button",{onClick:()=>s({...a,[n+i]:"a"}),style:u(!1,t.purple),children:["← ",r.a]}),e.jsxs("button",{onClick:()=>s({...a,[n+i]:"b"}),style:u(!1,t.teal),children:[r.b," →"]}),d&&e.jsx("span",{style:{fontSize:12.5,color:t.red},children:"Not that one"})]},i)})}),e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse",marginTop:12,fontSize:14},children:[e.jsx("thead",{children:e.jsx("tr",{children:[r.a,r.b].map((i,o)=>e.jsx("th",{style:{textAlign:"left",padding:"8px 10px",background:g(o?t.teal:t.purple,"14"),color:o?t.teal:t.purple,border:`1px solid ${t.border}`},children:i},i))})}),e.jsx("tbody",{children:Array.from({length:r.rows.length/2}).map((i,o)=>e.jsx("tr",{children:["a","b"].map(d=>e.jsx("td",{style:{padding:"7px 10px",border:`1px solid ${t.border}`,color:t.slate,background:t.card,height:22},children:c(d)[o]||""},d))},o))})]}),e.jsx("div",{style:{fontSize:13,color:t.muted,marginTop:6},children:"Sort every statement; the exam-ready table fills itself in."})]})}const x="LIKELY EXAM QUESTION · SYLLABUS UNIT III",j=`class LowBalanceException extends Exception {
    LowBalanceException(String msg) {
        super(msg);
    }
}

class Account {
    int balance = 500;
    void withdraw(int amount) throws LowBalanceException {
        if (amount > balance) {
            throw new LowBalanceException("Only " + balance + " left");
        }
        balance -= amount;
        System.out.println("Withdrawn " + amount);
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        try {
            a.withdraw(200);
            a.withdraw(900);
        } catch (LowBalanceException e) {
            System.out.println("Refused: " + e.getMessage());
        }
        System.out.println("Balance = " + a.balance);
    }
}`,C=[{id:"poly",tab:"Polymorphism",source:x,marks:"5 or 12 marks",q:"What is polymorphism? Explain compile-time and runtime polymorphism with examples.",three:"Polymorphism means one name, many forms. Compile-time polymorphism is method overloading, decided by the compiler from the arguments; runtime polymorphism is method overriding, decided by the JVM from the actual object (dynamic method dispatch).",parts:[{h:"Definition",core:['**Polymorphism** (Greek: "many forms") is the ability of **one method name or call to behave differently** in different situations. It is one of the four pillars of OOP.'],more:["Real-life example: one person is a student in class, a customer in a shop and a son or daughter at home: the same person, different behaviour in each place.",{pre:`             Polymorphism
            /            \\
   Compile-time          Runtime
   (static)              (dynamic)
   method overloading    method overriding`,title:"Draw the two types"}]},{h:"Compile-time polymorphism: method overloading",core:["**Several methods in one class share a name but differ in the number, type or order of parameters.** The **compiler** chooses which one to call from the arguments, so it is decided at compile time.",{code:`class Calc {
    int add(int a, int b) {
        return a + b;
    }
    int add(int a, int b, int c) {
        return a + b + c;
    }
    double add(double a, double b) {
        return a + b;
    }
}

public class Main {
    public static void main(String[] args) {
        Calc c = new Calc();
        System.out.println(c.add(2, 3));
        System.out.println(c.add(2, 3, 4));
        System.out.println(c.add(2.5, 1.5));
    }
}`,out:`5
9
4.0`}],more:["Rule: the **return type alone cannot** distinguish overloaded methods; `int add(int a, int b)` and `double add(int a, int b)` together are a compile error.","If no exact match exists, Java widens the argument: `add(2, 3L)` would use a `long` or `double` version if there is one.",'Real-life example: "draw" a line, a circle or a picture: the same verb, different inputs.']},{h:"Runtime polymorphism: method overriding",core:["**A subclass redefines an inherited method with the same name, parameters and return type.** Which version runs is decided **at run time** from the actual object.",{code:`class Animal {
    void sound() { System.out.println("Some sound"); }
}
class Dog extends Animal {
    @Override
    void sound() { System.out.println("Woof"); }
}`}]},{h:"Dynamic method dispatch",core:["A **superclass reference can refer to a subclass object**: `Animal a = new Dog();`. When `a.sound()` is called, the **JVM looks at the object, not the reference type**, and runs `Dog`'s version."],more:[{code:`class Animal {
    void sound() {
        System.out.println("Some sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Woof");
    }
}

class Cat extends Animal {
    @Override
    void sound() {
        System.out.println("Meow");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal[] zoo = { new Animal(), new Dog(), new Cat() };
        for (Animal a : zoo) {
            a.sound();
        }
    }
}`,out:`Some sound
Woof
Meow`},"The same line `a.sound()` prints three different things: that is runtime polymorphism. A new subclass (Cow) would work in this loop without changing it."]},{h:"Rules of overriding",core:["Same name, parameters and return type; the access **cannot be reduced** (a public method stays public); `final`, `static` and `private` methods are **not** overridden; constructors are not overridden; `@Override` asks the compiler to check."]},{h:"Overloading vs overriding",core:[{table:[["Point","Overloading","Overriding"],["Polymorphism","Compile-time (static)","Runtime (dynamic)"],["Where","Same class","Parent and child classes"],["Parameters","Must differ","Must be the same"],["Return type","Can differ","Same (or a subtype)"],["Decided by","Compiler, from the arguments","JVM, from the object"],["Inheritance needed","No","Yes"],["static / final methods","Can be overloaded","Cannot be overridden"]]}]},{h:"Advantages",core:["One interface for many forms, code that works for future subclasses without change, cleaner names (one `add` instead of `addInt`, `addDouble`), easier extension and maintenance."]},{h:"Conclusion",core:["Polymorphism lets one name do many jobs: overloading chooses at compile time by parameters, overriding chooses at run time by the object."]}],check:{short:"definition, the two types, overloading with a program, overriding with dynamic method dispatch, the comparison table.",full:"real-life examples, the types diagram, overloading rules, the Animal array program, rules of overriding, advantages."}},{id:"exc",tab:"Exception handling",source:x,marks:"5 or 12 marks",q:"What is exception handling? Explain try, catch, finally, throw and throws with an example.",three:"An exception is an abnormal event at run time that disrupts the normal flow. Exception handling uses `try` (risky code), `catch` (handle it), `finally` (always runs), `throw` (raise one) and `throws` (declare one), so the program continues instead of crashing.",parts:[{h:"Definition",core:["An **exception** is an **abnormal event during execution** that disrupts the normal flow of the program (dividing by zero, a wrong array index, a missing file). **Exception handling** lets the program detect it, respond, and **continue instead of terminating**."],more:["Without handling, the JVM prints the error and stops; the lines after it never run:",{code:`int a = 10, b = 0;
System.out.println(a / b);
System.out.println("End");`,out:'Exception in thread "main" java.lang.ArithmeticException: / by zero',noRun:!0},"Real-life example: a car has a spare tyre. A puncture (exception) does not end the journey; you handle it and drive on."]},{h:"Exception hierarchy",core:[{pre:`                 Throwable
               /           \\
           Error           Exception
   (StackOverflowError,    /          \\
    OutOfMemoryError)  IOException   RuntimeException
                       (checked)     (unchecked)
                                     ArithmeticException
                                     ArrayIndexOutOfBoundsException
                                     NullPointerException`,title:"Draw this tree"},"**Error**: serious JVM problems, not handled by programs. **Exception**: problems a program can handle."]},{h:"try and catch",core:["`try` encloses code that may throw an exception. When one occurs, the rest of the `try` is skipped and control jumps to the matching `catch` block.",{code:`int a = 10, b = 0;
try {
    int c = a / b;
    System.out.println("Result = " + c);
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero");
}
System.out.println("Program continues");`,out:`Cannot divide by zero
Program continues`}],more:["**Multiple catch blocks** handle different exceptions; Java uses the first that matches, so put specific ones before the general `Exception`.",{code:`int[] a = {1, 2, 3};
try {
    System.out.println(a[5]);
} catch (ArithmeticException e) {
    System.out.println("Maths error");
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("Bad index: the array has only " + a.length + " elements");
} catch (Exception e) {
    System.out.println("Some other error");
}`,out:"Bad index: the array has only 3 elements"}]},{h:"finally",core:["A block that **always executes** after `try`/`catch`, whether or not an exception occurred. Used to close files and release resources.",{code:`int x = 5, y = 0;
try {
    System.out.println("Opening file");
    System.out.println(x / y);
} catch (ArithmeticException e) {
    System.out.println("Error: " + e.getMessage());
} finally {
    System.out.println("Closing file");
}`,out:`Opening file
Error: / by zero
Closing file`}]},{h:"throw",core:["Used **inside a method** to **throw an exception object explicitly**, usually when a rule of our own is broken.",{code:`int age = 15;
try {
    if (age < 18) {
        throw new IllegalArgumentException("Not eligible to vote");
    }
    System.out.println("Eligible");
} catch (IllegalArgumentException e) {
    System.out.println("Caught: " + e.getMessage());
}`,out:"Caught: Not eligible to vote"}]},{h:"throws",core:["Used in a **method header** to **declare** the checked exceptions the method may pass on to its caller, who must handle them.",{code:`public class Main {
    static void checkAge(int age) throws Exception {
        if (age < 18) {
            throw new Exception("Not eligible to vote");
        }
        System.out.println("Eligible");
    }

    public static void main(String[] args) {
        try {
            checkAge(20);
            checkAge(15);
        } catch (Exception e) {
            System.out.println("Caught: " + e.getMessage());
        }
    }
}`,out:`Eligible
Caught: Not eligible to vote`}],more:[{table:[["throw","throws"],["Throws an exception","Declares an exception"],["Inside a method body","In the method header"],["Followed by an object: `throw new X(...)`","Followed by class names: `throws IOException`"],["One exception at a time","Can list several, separated by commas"]]}]},{h:"Checked vs unchecked exceptions",core:[{table:[["Checked","Unchecked"],["Checked by the compiler","Not checked by the compiler"],["Must be caught or declared with `throws`","Handling is optional"],["Subclasses of `Exception` (not Runtime)","Subclasses of `RuntimeException`"],["`IOException`, `FileNotFoundException`","`ArithmeticException`, `NullPointerException`"]]}]},{h:"Conclusion",core:["Exception handling keeps a program running when something goes wrong: `try` and `catch` handle the problem, `finally` cleans up, `throw` raises an exception and `throws` passes it to the caller."]}],check:{short:"definition, hierarchy, each of the five keywords with a short example and output, checked vs unchecked.",full:"the crash without handling, multiple catch blocks, the throw vs throws table, real-life example."}},{id:"user",tab:"User-defined exception",source:x,marks:"5 or 12 marks",q:"How do you create a user-defined exception in Java? Explain with a program.",three:"A user-defined exception is our own exception class made by extending `Exception` (checked) or `RuntimeException` (unchecked). It is raised with `throw`, declared with `throws` and handled with `try`-`catch`.",parts:[{h:"Need",core:["Built-in exceptions cannot describe the rules of our own problem, such as a low bank balance or an invalid age. A **user-defined (custom) exception** gives that situation its own name and message."]},{h:"Steps",core:["1. Create a class that **extends `Exception`** (checked) or **`RuntimeException`** (unchecked). 2. Add a **constructor** that passes the message to `super(msg)`. 3. **`throw`** it where the rule is broken. 4. Declare it with **`throws`** (for a checked exception). 5. **Catch** it in the caller."]},{h:"The exception class",core:[{code:`class LowBalanceException extends Exception {
    LowBalanceException(String msg) {
        super(msg);
    }
}`}],more:["`super(msg)` stores the message in the parent `Exception`, so `e.getMessage()` can return it later. By convention the class name ends in `Exception`."]},{h:"Throwing and catching it",core:[{code:`void withdraw(int amount) throws LowBalanceException {
    if (amount > balance) {
        throw new LowBalanceException("Only " + balance + " left");
    }
    balance -= amount;
}`},{code:`try {
    a.withdraw(900);
} catch (LowBalanceException e) {
    System.out.println("Refused: " + e.getMessage());
}`}]},{h:"Complete program with output",core:[{code:j,out:`Withdrawn 200
Refused: Only 300 left
Balance = 300`}],more:["How it runs: the first withdrawal succeeds. The second asks for 900 when only 300 is left, so `withdraw` throws; the rest of `withdraw` is skipped, the exception travels up to `main`, and the `catch` prints the message. The program then continues normally."]},{h:"How the exception travels",full:!0,core:[{pre:`main()  calls  withdraw(900)
                  |
                  |  throw new LowBalanceException(...)
                  v
withdraw() ends at once (no catch here)
                  |
                  v
main(): matching catch (LowBalanceException e) runs
                  |
                  v
next statement after try-catch`,title:"Stack unwinding"}]},{h:"An unchecked custom exception",full:!0,core:["Extending `RuntimeException` makes it unchecked: no `throws` is needed in the header.",{code:`class InvalidAgeException extends RuntimeException {
    InvalidAgeException(String msg) {
        super(msg);
    }
}

public class Main {
    static void register(int age) {
        if (age < 17) {
            throw new InvalidAgeException("Age " + age + " is below 17");
        }
        System.out.println("Registered, age " + age);
    }

    public static void main(String[] args) {
        try {
            register(19);
            register(15);
        } catch (InvalidAgeException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}`,out:`Registered, age 19
Error: Age 15 is below 17`}]},{h:"Conclusion",core:["Custom exceptions make error messages meaningful for the problem being solved. Extend `Exception` when the caller must handle it, `RuntimeException` when handling is optional."]}],check:{short:"need, the five steps, the exception class, throw and catch, a complete program with output.",full:"how it runs, the stack-unwinding diagram, an unchecked custom exception."}}],I=[["Method overloading: area of square and rectangle","area(int) and area(int, int) in one class","Lesson 10.1"],["Constructor overloading","Student(), Student(name), Student(name, roll) with this(...)","Lesson 10.2"],["Method overriding: Animal sounds","Dog and Cat override sound(); Animal[] loop","Lesson 10.3"],["Runtime polymorphism: shapes and area","Shape s = new Square(3); s.area()","Lesson 10.3"],["Divide by zero with try-catch-finally","catch (ArithmeticException e); finally always runs","Lesson 10.4"],["Multiple catch blocks","specific catches first, catch (Exception e) last","Lesson 10.4"],["User-defined exception: bank withdrawal","class LowBalanceException extends Exception; throw; throws","Lesson 10.5"],["Voting age check with own exception","throw new AgeException(...) when age < 18","Lesson 10.5"]];function R(){const[n,l]=m.useState(null);return e.jsx("div",{style:{display:"grid",gap:6,gridTemplateColumns:"repeat(auto-fit, minmax(230px, 1fr))",margin:"6px 0 10px"},children:I.map(([a,s,r],c)=>e.jsxs("div",{onClick:()=>l(n===c?null:c),style:{cursor:"pointer",border:`1.5px solid ${n===c?t.green:t.border}`,borderRadius:10,padding:"8px 12px",background:n===c?g(t.green,"08"):t.card},children:[e.jsx("div",{style:{fontWeight:700,fontSize:14},children:a}),n===c?e.jsxs("div",{style:{fontSize:13,marginTop:4},children:[e.jsx("span",{style:{fontFamily:b,color:t.green},children:s}),e.jsx("br",{}),e.jsx("span",{style:{fontFamily:E,fontSize:11,color:t.bronze},children:r})]}):e.jsx("div",{style:{fontSize:12,color:t.muted},children:"Name the key idea, then tap"})]},a))})}const O=[{label:"Flashcards",kicker:"DEFINITIONS",title:"Eight terms, one line each",blocks:[e.jsx(h,{children:"Every syllabus Unit III answer on polymorphism and exceptions is built from these words. Say each definition aloud before you flip the card."}),e.jsx(S,{}),e.jsx(p,{children:"Overloading is chosen by the compiler, overriding by the object. try watches, catch handles, finally cleans up, throw throws, throws warns."})]},{label:"Differences",kicker:"DIFFERENTIATE",title:"Four pairs examiners love",blocks:[e.jsx(h,{children:"Sort the statements; the answer table builds itself."}),e.jsx(A,{}),e.jsxs(p,{children:["Write differences as a two-column table, each row comparing the ",e.jsx("em",{children:"same"})," aspect, with an example row at the end."]})]},{label:"Long Answer",kicker:"LONG ANSWER",title:"Polymorphism · Exceptions · Your own exception",blocks:[e.jsxs(h,{children:["The three long-answer questions on polymorphism and exceptions (syllabus Unit III). Pick a question, write your answer on paper, then compare. ",e.jsx("strong",{children:"Key points only"})," is the short, to-the-point answer; ",e.jsx("strong",{children:"Full answer"})," adds the extra programs, diagrams and tables."]}),e.jsx(v,{answers:C}),e.jsxs(w,{color:t.purple,icon:"💡",children:["Memory trick: ",e.jsx("strong",{children:'"LOad at compile, RIde at run"'}),": overLOading is decided at compile time, overRIding at run time."]}),e.jsx(p,{children:"Definition + types + a short code line for each + a program with output = a complete answer."})]},{label:"Programs",kicker:"PROGRAM QUESTIONS",title:"Eight programs, one key idea each",blocks:[e.jsx(h,{children:"The programs from the course plan (sessions 25 to 28). Before tapping, say the one idea that cracks it:"}),e.jsx(R,{}),e.jsx(p,{children:"In the exam, write the key idea as a comment above your code. If the program has a small slip, the examiner can still see you knew the method."})]}],M=[{q:"Method overloading is an example of…",options:["Runtime polymorphism","Compile-time polymorphism","Inheritance","Encapsulation"],answer:1,explain:"The compiler chooses the overloaded version from the arguments."},{q:"Which is an unchecked exception?",options:["IOException","FileNotFoundException","NullPointerException","InterruptedException"],answer:2,explain:"NullPointerException is a RuntimeException subclass, so it's unchecked."},{q:"Which statement about finally is true?",options:["It runs only if an exception occurs","It runs whether or not an exception occurs","It replaces catch","It must come before try"],answer:1,explain:"finally always runs; that's why it's used for clean-up."},{q:"Animal a = new Dog(); a.sound(); Dog overrides sound(). This is resolved…",options:["At compile time, Animal's version","At run time, Dog's version","At compile time, Dog's version","It is an error"],answer:1,explain:"Dynamic method dispatch uses the object's type at run time."}];function F(n){return e.jsx(f,{...n,unitId:"Unit10_T",crumb:"MODULE 10 › THEORY CORNER",title:"Theory Corner: Polymorphism and Exceptions",sections:O,quiz:M,next:{title:"Module 10 complete! Next: Module 11 — Threads",text:"Two things at once: threads, their life cycle, a race on a shared counter, synchronized, and ReentrantLock."}})}export{C as ANSWERS,F as default};
