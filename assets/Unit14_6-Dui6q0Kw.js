import{j as e,r as b}from"./index-CtHOPe_a.js";import{L as g}from"./Lesson-BGwfxeQk.js";import{T as l}from"./CodeExercise-BHfcbZHA.js";import{T as y,p as f,a as w,s as k}from"./lessonBits-DqEAO7zN.js";import{p as s,n as S,i as n,C as m,b as T,a as v}from"./traceBits-CnmeDddS.js";import"./programs-DUjQPbDE.js";const x=[{n:"Ravi",r:12,m:64},{n:"Asha",r:31,m:91},{n:"Meena",r:7,m:64},{n:"Kiran",r:20,m:78}],i={roll:{t:"by roll",f:(t,r)=>t.r-r.r,c:"return Integer.compare(a.roll, b.roll);"},name:{t:"by name",f:(t,r)=>t.n<r.n?-1:1,c:"return a.name.compareTo(b.name);"},up:{t:"marks, lowest first",f:(t,r)=>t.m-r.m,c:"return Integer.compare(a.marks, b.marks);"},down:{t:"marks, highest first",f:(t,r)=>r.m-t.m,c:"return Integer.compare(b.marks, a.marks);   // a and b swapped"},tie:{t:"marks, then name",f:(t,r)=>r.m-t.m||(t.n<r.n?-1:1),c:`if (a.marks != b.marks) {
    return Integer.compare(b.marks, a.marks);
}
return a.name.compareTo(b.name);`}};function I(){const[t,r]=b.useState("roll"),p=[...x].sort(i[t].f);return e.jsxs("div",{style:{margin:"6px 0 12px"},children:[e.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:Object.entries(i).map(([a,u])=>e.jsx("button",{onClick:()=>r(a),style:f(t===a,l.blue),children:u.t},a))}),e.jsx("div",{style:w,children:i[t].c}),e.jsx(v,{items:p.map(a=>`${a.r} ${a.n} ${a.m}`),col:l.green}),e.jsx("div",{style:k,children:t==="up"||t==="down"?"Ravi and Meena both have 64. For this rule they are equal, so they stay in the order they had before.":t==="tie"?"Ravi and Meena have the same marks, so the second rule decides: Meena comes before Ravi.":"Each student is shown as roll, name, marks."})]})}const h=`import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

class Student implements Comparable<Student> {
    int roll;
    String name;
    int marks;

    Student(int roll, String name, int marks) {
        this.roll = roll;
        this.name = name;
        this.marks = marks;
    }

    public int compareTo(Student other) {
        return Integer.compare(roll, other.roll);
    }

    public String toString() {
        return name + " " + marks;
    }
}

class ByMarks implements Comparator<Student> {
    public int compare(Student a, Student b) {
        return Integer.compare(b.marks, a.marks);
    }
}

public class Main {
    public static void main(String[] args) {
        List<Student> list = new ArrayList<>();
        list.add(new Student(12, "Ravi", 64));
        list.add(new Student(31, "Asha", 91));
        list.add(new Student(7, "Meena", 78));

        Collections.sort(list);
        System.out.println("By roll: " + list);
        list.sort(new ByMarks());
        System.out.println("By marks: " + list);
        System.out.println("Topper: " + list.get(0));
    }
}`,C=`import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

class ByLength implements Comparator<String> {
    public int compare(String a, String b) {
        return Integer.compare(a.length(), b.length());
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(Integer.compare(3, 8) + " " + Integer.compare(8, 8));
        List<String> w = new ArrayList<>(List.of("mango", "fig", "banana", "kiwi", "apple"));
        w.sort(null);
        System.out.println(w);
        w.sort(new ByLength());
        System.out.println(w);
        w.sort(new ByLength().reversed());
        System.out.println(w);
    }
}`,c=`import java.util.Comparator;
import java.util.TreeSet;

class Runner {
    String name;
    int seconds;

    Runner(String name, int seconds) {
        this.name = name;
        this.seconds = seconds;
    }

    public String toString() {
        return name + " " + seconds;
    }
}

class ByTime implements Comparator<Runner> {
    public int compare(Runner a, Runner b) {
        return Integer.compare(a.seconds, b.seconds);
    }
}

public class Main {
    public static void main(String[] args) {
        TreeSet<Runner> race = new TreeSet<>(new ByTime());
        race.add(new Runner("Ravi", 14));
        race.add(new Runner("Meena", 12));
        race.add(new Runner("Asha", 14));
        System.out.println("Finished: " + race.size());
        System.out.println(race);
    }
}`,j=c.replace(`        return Integer.compare(a.seconds, b.seconds);
`,`        if (a.seconds != b.seconds) {
            return Integer.compare(a.seconds, b.seconds);
        }
        return a.name.compareTo(b.name);
`),d=`import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Scanner;

class Team implements Comparable<Team> {
    String name;
    int points;
    int runs;

    Team(String name, int points, int runs) {
        this.name = name;
        this.points = points;
        this.runs = runs;
    }

    public int compareTo(Team other) {
        if (points != other.points) {
            return Integer.compare(other.points, points);
        }
        if (runs != other.runs) {
            return Integer.compare(other.runs, runs);
        }
        return name.compareTo(other.name);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        List<Team> table = new ArrayList<>();
        System.out.print("How many teams? ");
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            System.out.print("Team: ");
            table.add(new Team(sc.next(), sc.nextInt(), sc.nextInt()));
        }
        Collections.sort(table);
        int place = 1;
        for (Team t : table) {
            System.out.println(place + ". " + t.name + " " + t.points + " " + t.runs);
            place++;
        }
    }
}`,R=d.replace(`        if (points != other.points) {
            return Integer.compare(other.points, points);
        }
        if (runs != other.runs) {
            return Integer.compare(other.runs, runs);
        }
        return name.compareTo(other.name);
`,`        return 0;   // points, then runs, then name
`),A={rank:{id:"rank",kind:"type",title:"By roll, and by marks",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," print the class in roll number order for the register, then with the highest marks first for the notice board. Roll number is the natural order, so the class Student knows it itself. The order by marks is an extra class."]}),show:h,typeLines:[6,17,18,26,28,41],solution:h,tests:[{expect:`By roll: [Meena 78, Ravi 64, Asha 91]
By marks: [Asha 91, Meena 78, Ravi 64]
Topper: Asha 91`}],requires:[{re:/implements\s+Comparable\s*<\s*Student\s*>/,msg:"Student has a natural order: implements Comparable<Student>."},{re:/implements\s+Comparator\s*<\s*Student\s*>/,msg:"ByMarks is an extra order: implements Comparator<Student>."}],hints:["compareTo has ONE parameter, because it compares this object with another: public int compareTo(Student other) {","Lowest first: Integer.compare(roll, other.roll). Highest first: swap them, as in Integer.compare(b.marks, a.marks).","list.sort(new ByMarks());  hands the extra order to the list."]},orderTrace:{id:"orderTrace",kind:"predict",title:"Predict: words in three orders",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," five fruits are sorted by the alphabet, then by length, then by length turned round. Fruits of the same length stay in the order they had. What are the four lines?"]}),code:C,solution:`-1 0
[apple, banana, fig, kiwi, mango]
[fig, kiwi, apple, mango, banana]
[banana, apple, mango, kiwi, fig]`,hints:["Integer.compare gives -1, 0 or 1: smaller, equal, larger.","sort(null) means the natural order. For Strings that is the alphabet.","apple and mango both have 5 letters. apple stood first, so it stays first, both times."]},fixRace:{id:"fixRace",kind:"fix",title:"Bug: the runner who vanished",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"}),' three runners finished, so all three must be in the result, the fastest first. Asha and Ravi both needed 14 seconds. For the TreeSet, 0 means "the same item", so it throws one of them away. When the time is equal, let the name decide.']}),starter:c,solution:j,tests:[{expect:`Finished: 3
[Meena 12, Asha 14, Ravi 14]`}],requires:[{re:/TreeSet\s*</,msg:"Keep the TreeSet and repair the order."}],hints:["The comparator may give 0 only if the two really are the same runner.","First compare the seconds. If they differ, that is the answer.","Otherwise: return a.name.compareTo(b.name);"]},board:{id:"board",kind:"make",title:"Make: the points table",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," put the cricket teams in the right order. More points come first. With equal points, more runs come first. If those are equal too, the alphabet decides. When you run it, type ",e.jsx("code",{children:"3"}),", then ",e.jsx("code",{children:"Lions 6 410"}),", ",e.jsx("code",{children:"Tigers 8 390"})," and ",e.jsx("code",{children:"Eagles 6 455"}),"."]}),starter:R,solution:d,tests:[{inputs:["3","Lions 6 410","Tigers 8 390","Eagles 6 455"],expect:`How many teams? 3
Team: Lions 6 410
Team: Tigers 8 390
Team: Eagles 6 455
1. Tigers 8 390
2. Eagles 6 455
3. Lions 6 410`},{inputs:["3","Zebras 4 300","Bears 4 300","Wolves 2 900"],expect:`How many teams? 3
Team: Zebras 4 300
Team: Bears 4 300
Team: Wolves 2 900
1. Bears 4 300
2. Zebras 4 300
3. Wolves 2 900`,hidden:!0,why:"Equal points and equal runs: then the name decides."}],hints:["if (points != other.points) {  the points alone decide.","More points first, so the other one stands on the left: Integer.compare(other.points, points)","The same again for runs, and at the end: return name.compareTo(other.name);"]}},o=A,L=[{label:"The Question",kicker:"WHICH ONE IS SMALLER?",title:"Java can't guess your order",blocks:[s("Sort five numbers: easy. Sort five names: easy, the alphabet. Now sort five **students**. By name? By roll number? By marks? Java can't know, and it says so: a list of Students in `Collections.sort` doesn't even compile."),s("You must answer one small question: **of these two, which one comes first?** With that answer Java can sort a million. The answer is an int:"),e.jsx(y,{head:["Answer","Meaning"],rows:[["less than 0","the first one comes first"],["0","they are equal for this order"],["more than 0","the second one comes first"]]}),e.jsx(I,{}),S("➖",l.red,"You will see `return a.marks - b.marks;` in old code. It works for marks, but with very large and very negative numbers the subtraction overflows and gives the wrong sign (Lesson 4.1). `Integer.compare(a, b)` is always right."),n("Lowest first: `Integer.compare(a.x, b.x)`. Highest first: swap a and b.")]},{label:"Two Interfaces",kicker:"INSIDE OR OUTSIDE",title:"Comparable: I know my order. Comparator: I judge others.",blocks:[s("There are two places for this answer. The names look alike, so look carefully:"),e.jsx(m,{options:[{label:"Comparable",code:`class Student implements Comparable<Student> {
    public int compareTo(Student other) {
        return Integer.compare(roll, other.roll);
    }
}

Collections.sort(list);`,say:"**Inside** the class. One parameter: I compare **myself** with another. A class can have only one such natural order."},{label:"Comparator",code:`class ByMarks implements Comparator<Student> {
    public int compare(Student a, Student b) {
        return Integer.compare(b.marks, a.marks);
    }
}

list.sort(new ByMarks());`,say:"**Outside**, in a class of its own. Two parameters: a judge who compares two others. Make as many judges as you like, even for classes you didn't write."}]}),e.jsx(T,{groups:{c:"Comparable",t:"Comparator"},items:[["Has the method `compareTo(other)`","c","One parameter."],["Has the method `compare(a, b)`","t","Two parameters."],["The natural order, only one for each class","c","Such as the alphabet for Strings."],["Sort by name today, by marks tomorrow","t","One comparator for each order."],["`Collections.sort(list)` with nothing else","c","It asks the objects themselves."],["You can't change the class, but you need an order","t","The judge stands outside."]]}),n("Comparable = one natural order, inside the class. Comparator = any number of extra orders, outside.")]},{label:"Ties",kicker:"WHEN THE ANSWER IS 0",title:"Equal marks, and the student who vanished",blocks:[s("What if two students have the same marks? A **list** keeps both, in the order they had before. We say the sort is **stable**. A **TreeSet** is stricter:"),e.jsx(m,{options:[{label:"list.sort(byTime)",code:"Ravi 14, Meena 12, Asha 14",out:"[Meena 12, Ravi 14, Asha 14]",say:"All three are there. Ravi stood before Asha, and he still does."},{label:"new TreeSet<>(byTime)",err:!0,code:"Ravi 14, Meena 12, Asha 14",out:"[Meena 12, Ravi 14]",say:'Asha is gone. The comparator said 0, a TreeSet understands "the same item", and a set never holds the same item twice.'},{label:"time, then name",code:`if (a.seconds != b.seconds) {
    return Integer.compare(a.seconds, b.seconds);
}
return a.name.compareTo(b.name);`,out:"[Meena 12, Asha 14, Ravi 14]",say:"A second rule for ties. Now 0 means that they really are the same."}]}),s("The same is true for the keys of a `TreeMap`: they are the same key when the comparison gives 0."),n("Always decide what happens in a tie. Ranks, merit lists and points tables all need a second rule.")]},{label:"Code It",kicker:"HANDS ON",title:"Registers, races and points tables",blocks:[s("Give a class two orders, sort words in your head, bring back a runner, and build a points table."),o.rank,o.orderTrace,o.fixRace,o.board,n("Next, Lesson 14.7: a class full of ready tools for all of this, and how to choose the right container.")]}],M=[{q:"a.compareTo(b) gives -5. What does that mean?",options:["a and b are equal","a comes before b","b comes before a","There was an error"],answer:1,explain:"Any negative number means: this one comes first. Its size doesn't matter."},{q:"You need the same students sorted by name, by marks and by roll. What do you write?",options:["Three compareTo methods in Student","Three Student classes","It can't be done","Comparators, one for each extra order"],answer:3,explain:"A class can have only one compareTo, but there may be any number of comparators."},{q:"Which line puts the highest marks first?",options:["Integer.compare(b.marks, a.marks)","Integer.compare(a.marks, b.marks)","a.marks > b.marks","a.marks == b.marks"],answer:0,explain:"With a and b swapped, the order is turned round."},{q:"Two different runners have the same time. A TreeSet ordered only by time keeps…",options:["both","neither","only one","both, but unsorted"],answer:2,explain:"Comparison 0 means the same item for a TreeSet. Add a second rule."}];function H(t){return e.jsx(g,{...t,unitId:"Unit14_6",crumb:"MODULE 14 › LESSON 14.6",title:"Who Comes First? Comparable and Comparator",sections:L,quiz:M,next:{title:"Lesson 14.7: The Collections Class, and Which Container to Choose",text:"Sort, reverse, count and search with ready tools. Then ten situations, and your choice."}})}export{A as EXERCISES,H as default};
