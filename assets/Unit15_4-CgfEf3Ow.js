import{j as e,r as b}from"./index-BbVPAbyE.js";import{L as u}from"./Lesson-oks5YP7e.js";import{T as o}from"./CodeExercise-BXF8UIzw.js";import{a as d,T as w,p as y,s as f}from"./lessonBits-CvgciBYp.js";import{p as t,i as n,b as g,n as x,S as v,C as T,m as S}from"./traceBits-C2fUauiT.js";import"./programs-DixL9Ug8.js";const l=[{c:`class HalfPrice implements Discount {
    public int apply(int price) {
        return price / 2;
    }
}

bill(300, new HalfPrice());`,s:"Lesson 9.5: a class that keeps the contract, then one object of it. Six lines for one small rule."},{c:`bill(300, new Discount() {
    public int apply(int price) {
        return price / 2;
    }
});`,s:"Lesson 11.6: an anonymous class. The class has lost its name, but there is still a lot of paper round the present."},{c:"bill(300, (int price) -> { return price / 2; });",s:"Discount has only one method, so its name is clear without saying it. What remains: the parameters, an **arrow**, and the body."},{c:"bill(300, price -> price / 2);",s:"Java also knows that price is an int. With one parameter you may drop the brackets; with a single expression you may drop `{ }`, `return` and `;`. This is a **lambda**."}];function k(){const[a,p]=b.useState(0);return e.jsxs("div",{style:{margin:"6px 0 12px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:["a class","anonymous class","long lambda","short lambda"].map((r,s)=>e.jsxs("button",{onClick:()=>p(s),style:y(a===s,s>1?o.green:o.blue),children:[s+1,". ",r]},r))}),e.jsx("div",{style:{...d,minHeight:60},children:l[a].c}),e.jsx("div",{style:f,children:S(l[a].s)})]})}const h=`interface Discount {
    int apply(int price);
}

public class Main {
    static void bill(int price, Discount rule) {
        System.out.println(price + " becomes " + rule.apply(price));
    }

    public static void main(String[] args) {
        bill(300, p -> p / 2);
        bill(300, p -> p - 40);
        bill(300, p -> {
            if (p > 250) {
                return p - 100;
            }
            return p;
        });

        Discount none = p -> p;
        System.out.println(none.apply(99));
    }
}`,L=`interface Op {
    int run(int a, int b);
}

public class Main {
    static int twice(Op op, int a, int b) {
        return op.run(op.run(a, b), b);
    }

    public static void main(String[] args) {
        Op add = (a, b) -> a + b;
        Op times = (a, b) -> a * b;
        Op loud = (a, b) -> {
            System.out.println("working");
            return a - b;
        };
        System.out.println(add.run(4, 3));
        System.out.println(twice(times, 2, 5));
        System.out.println("ready");
        System.out.println(loud.run(9, 4));
    }
}`,c=`import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> names = List.of("Asha", "Ravi", "Meena");
        int letters = 0;
        names.forEach(n -> letters = letters + n.length());
        System.out.println("Letters: " + letters);
    }
}`,A=c.replace("        names.forEach(n -> letters = letters + n.length());",`        for (String n : names) {
            letters = letters + n.length();
        }`),m=`import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Text: ");
        List<String> words = new ArrayList<>(Arrays.asList(sc.nextLine().split(" ")));
        words.removeIf(w -> w.length() < 3);
        words.replaceAll(w -> w.toLowerCase());
        words.sort((a, b) -> Integer.compare(a.length(), b.length()));
        words.forEach(w -> System.out.println("- " + w));
    }
}`,j=m.replace(`        words.removeIf(w -> w.length() < 3);
        words.replaceAll(w -> w.toLowerCase());
        words.sort((a, b) -> Integer.compare(a.length(), b.length()));
        words.forEach(w -> System.out.println("- " + w));
`,`        // 1. removeIf: words with fewer than 3 letters go
        // 2. replaceAll: small letters
        // 3. sort: the shortest first
        // 4. forEach: print "- " and the word
`),I={shop:{id:"shop",kind:"type",title:"One bill, any discount",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," what does a 300 rupee item cost at half price, with 40 off, or with 100 off when it costs more than 250? The method ",e.jsx("code",{children:"bill"})," doesn't know the rules. It receives the rule as an argument."]}),show:h,typeLines:[1,2,6,11,13,21],solution:h,tests:[{expect:`300 becomes 150
300 becomes 260
300 becomes 200
99`}],requires:[{re:/->/,msg:"Write the rules as lambdas: p -> ..."}],hints:["The interface has one method: int apply(int price);","The rule is an ordinary parameter: static void bill(int price, Discount rule) {","bill(300, p -> p / 2);  and the long one begins with  bill(300, p -> {"]},opTrace:{id:"opTrace",kind:"predict",title:"Predict: when does the lambda run?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," three lambdas are stored in variables, then used. One of them prints something. When? What are the five lines?"]}),code:L,solution:`7
50
ready
working
5`,hints:["Storing a lambda doesn't run it. It runs when somebody calls run.","twice(times, 2, 5) is times(times(2, 5), 5).","ready is printed before loud is ever called."]},fixLetters:{id:"fixLetters",kind:"fix",title:"Bug: a lambda can't change that variable",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how many letters do the three names have together? 13. The program doesn't compile: a lambda may ",e.jsx("strong",{children:"read"})," a local variable of the method around it, but it may not change it. Use the plain for-each loop here."]}),starter:c,solution:A,tests:[{expect:"Letters: 13"}],hints:["Java says: local variables referenced from a lambda must be final or effectively final.","for (String n : names) { letters = letters + n.length(); }","In Lesson 15.6 a stream will do such a sum in one line."]},tidy:{id:"tidy",kind:"make",title:"Make: tidy up in four lines",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," turn a line of text into a clean word list: no words with fewer than 3 letters, everything in small letters, the shortest first, one word on each line with ",e.jsx("code",{children:"- "})," before it. Each step is one line with a lambda. When you run it, type ",e.jsx("code",{children:"The CAT sat on a Wooden bench"}),"."]}),starter:j,solution:m,tests:[{inputs:["The CAT sat on a Wooden bench"],expect:`Text: The CAT sat on a Wooden bench
- the
- cat
- sat
- bench
- wooden`},{inputs:["MANGO is A sweet Fig"],expect:`Text: MANGO is A sweet Fig
- fig
- mango
- sweet`,hidden:!0,why:"mango and sweet have the same length, so they stay in their old order."}],requires:[{re:/removeIf\s*\([^;]*->/,msg:"Remove the short words with removeIf and a lambda."},{re:/\.\s*sort\s*\([^;]*->/,msg:"Give sort a lambda with two parameters."}],hints:["words.removeIf(w -> w.length() < 3);","words.replaceAll(w -> w.toLowerCase());","sort needs a lambda with two parameters: (a, b) -> Integer.compare(a.length(), b.length())"]}},i=I,E=[{label:"Shrink It",kicker:"FOUR STEPS",title:"From a whole class to one arrow",blocks:[t("A shop has many discounts: half price, 40 off, a festival offer. The method `bill` should work with any of them, so it takes a rule as a parameter. The rule is an interface with a single method:"),e.jsx("div",{style:d,children:`interface Discount {
    int apply(int price);
}`}),t("Now somebody must write the rule. Watch it shrink:"),e.jsx(k,{}),n("A lambda is a method without a name: **parameters → body**. You can store it, and you can hand it to another method.")]},{label:"The Shape",kicker:"( ) -> { }",title:"How to write it",blocks:[e.jsx(w,{head:["Lambda","Parameters","Notes"],rows:[["() -> 42","none","empty brackets are needed"],["x -> x * x","one","brackets may be dropped"],["(a, b) -> a + b","two","brackets are needed"],["(a, b) -> { int s = a + b; return s; }","two","several statements: { }, return and ;"]]}),t("Which method does the lambda become? Java looks at the type it is given to. That must be a **functional interface**: an interface with exactly **one** abstract method. You know some already:"),e.jsx(g,{groups:{y:"Yes, a lambda fits",n:"No"},items:[["`Runnable` has only `run()`","y",'new Thread(() -> System.out.println("hi")).start();'],["`Comparator` has one abstract method, `compare(a, b)`","y","list.sort((a, b) -> ...);"],["`ActionListener` has only `actionPerformed(e)`","y","button.addActionListener(e -> ...);"],["`Iterator` needs `hasNext()` and `next()`","n","Two methods. Which one should the lambda be?"],["`Student` is a class","n","A lambda needs an interface."]]}),x("🏷️",o.purple,"Write `@FunctionalInterface` above your own interface. If somebody adds a second method later, the compiler complains there and not in fifty other places."),n("A lambda needs a target: an interface with exactly one abstract method.")]},{label:"Lambdas and Lists",kicker:"FOUR METHODS THAT TAKE CODE",title:"removeIf, replaceAll, sort, forEach",blocks:[t("Lists have methods that wait for a lambda. The list does the walking. You only say what should happen to **one** item:"),e.jsx(v,{code:`List<Integer> m = new ArrayList<>(List.of(35, 80, 20, 55));
m.removeIf(x -> x < 40);
m.replaceAll(x -> x + 5);
m.sort((a, b) -> Integer.compare(b, a));
m.forEach(x -> System.out.print(x + " "));`,steps:[{line:1,boxes:[{items:[35,80,20,55],label:"m"}],say:"Four marks."},{line:2,boxes:[{items:[80,55],label:"m"}],say:"A lambda that answers true or false. Where it says true, the item goes. No iterator, no skipping (Lesson 14.5)."},{line:3,boxes:[{items:[85,60],hot:[0,1],label:"m"}],say:"A lambda that gives the new value for the old one."},{line:4,boxes:[{items:[85,60],label:"m"}],say:"A lambda with two parameters: the Comparator of Lesson 14.6. b before a means highest first."},{line:5,boxes:[{items:[85,60],label:"m"}],out:"85 60 ",say:"A lambda that only does something and gives nothing back."}]}),t("One rule to remember. A lambda may read the local variables around it, but only if they never change (they are **effectively final**). It can't change them itself."),e.jsx(T,{options:[{label:"reads: allowed",code:`int limit = 40;
m.removeIf(x -> x < limit);`,say:"limit gets its value once and keeps it."},{label:"changes: not allowed",err:!0,code:`int total = 0;
m.forEach(x -> total = total + x);`,out:"error: total must be final or effectively final",say:"The lambda might run much later, or in another thread, when the method and its variable are long gone."}]}),n("Say what happens to one item, and let the list do the loop.")]},{label:"Code It",kicker:"HANDS ON",title:"Rules, timing and tidy lists",blocks:[t("Hand rules to a method, find out when a lambda runs, meet its limit, and tidy a list in four lines."),i.shop,i.opTrace,i.fixLetters,i.tidy,n("Next, Lesson 15.5: you don't even need to write the interfaces. Java has them ready.")]}],O=[{q:"What must an interface have so that a lambda can stand for it?",options:["No methods at all","Exactly one abstract method","Only static methods","At least two methods"],answer:1,explain:"Then there is no doubt which method the lambda is."},{q:"Which lambda adds two numbers?",options:["a, b -> a + b","(a + b) ->","(a, b) -> a + b","(a, b) -> { a + b }"],answer:2,explain:"Two parameters need brackets, and with { } you would need return and ;."},{q:"Op x = (a, b) -> a / b; When is the division done?",options:["When somebody calls the method of x","At once","When the program ends","When it is compiled"],answer:0,explain:"The line only stores the code."},{q:"A lambda uses the local variable limit. What is the condition?",options:["limit must be static","limit must be a String","limit must be 0","limit never changes after it got its value"],answer:3,explain:"It must be final or effectively final."}];function R(a){return e.jsx(u,{...a,unitId:"Unit15_4",crumb:"MODULE 15 › LESSON 15.4",title:"Pass Code Like a Value: Lambdas",sections:E,quiz:O,next:{title:"Lesson 15.5: Predicate, Function and ::",text:"Four ready-made interfaces cover almost every lambda you will write."}})}export{I as EXERCISES,R as default};
