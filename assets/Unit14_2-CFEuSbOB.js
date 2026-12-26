import{j as e,r as g}from"./index-BbVPAbyE.js";import{L as A}from"./Lesson-oks5YP7e.js";import{C as k,T as i}from"./CodeExercise-BXF8UIzw.js";import{T as v,p as w,s as j,S as C}from"./lessonBits-CvgciBYp.js";import{p as h,n as y,i as u,C as H,f as q,a as S,t as R}from"./traceBits-C2fUauiT.js";import"./programs-DixL9Ug8.js";const b=["Ravi","Asha","Ravi"];function L(){const[t,d]=g.useState(b),[n,l]=g.useState("Meena"),r=[...new Set(t)],s=t[t.length-1],o=t.indexOf(s)!==t.length-1,c=()=>{const a=n.trim();a&&t.length<14&&d([...t,a])};return e.jsxs("div",{style:{margin:"6px 0 12px"},children:[e.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[e.jsx("input",{"aria-label":"A name",value:n,maxLength:12,onChange:a=>l(a.target.value),onKeyDown:a=>a.key==="Enter"&&c(),style:{...q,width:130}}),e.jsx("button",{onClick:c,style:{...w(!0,i.green),fontFamily:k},children:"add(name)"}),["Asha","Ravi","Zoya"].map(a=>e.jsx("button",{onClick:()=>l(a),style:w(n===a,i.blue),children:a},a)),e.jsx("button",{onClick:()=>d(b),style:w(!1),children:"Reset"})]}),e.jsx(S,{label:"ArrayList: everything, in the order it came",items:t,hot:[t.length-1]}),e.jsx(S,{label:"LinkedHashSet: each name once, in the order it came",items:r,hot:[r.indexOf(s)],col:i.purple}),e.jsx(S,{label:"TreeSet: each name once, sorted",items:[...r].sort(),hot:[[...r].sort().indexOf(s)],col:i.green}),e.jsx("div",{style:R(o),children:`set.add("${s}") gives ${!o}${o?"   (an equal one was already in it)":"   (it was new)"}`}),e.jsxs("div",{style:j,children:["A plain ",e.jsx("code",{children:"HashSet"})," holds the same names as the LinkedHashSet, but in no order you can count on."]})]})}const m=[10,20,30,40];function O(){const[t,d]=g.useState(25),n=s=>s.length?s[0]:null,l=[...m].reverse(),r=[["lower",n(l.filter(s=>s<t)),"smaller than"],["floor",n(l.filter(s=>s<=t)),"smaller than or equal to"],["ceiling",n(m.filter(s=>s>=t)),"larger than or equal to"],["higher",n(m.filter(s=>s>t)),"larger than"]];return e.jsxs("div",{style:{margin:"6px 0 12px"},children:[e.jsx(S,{label:"TreeSet<Integer> t",items:m,col:i.green}),e.jsx(C,{label:"x",value:t,min:5,max:45,step:5,onChange:d}),e.jsx(v,{head:["Call","Answer","In words"],rows:r.map(([s,o,c])=>[`t.${s}(${t})`,String(o),`the nearest item ${c} ${t}${o===null?": there is none, so null":""}`])})]})}const f=`import java.util.HashSet;
import java.util.Set;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        String[] visits = {"Ravi", "Asha", "Ravi", "Meena", "Asha"};
        Set<String> seen = new HashSet<>();
        for (String v : visits) {
            if (!seen.add(v)) {
                System.out.println(v + " came again");
            }
        }
        System.out.println("Different people: " + seen.size());

        TreeSet<String> sorted = new TreeSet<>(seen);
        System.out.println(sorted);
        System.out.println("First in the list: " + sorted.first());
    }
}`,M=`import java.util.List;
import java.util.TreeSet;

public class Main {
    public static void main(String[] args) {
        TreeSet<Integer> t = new TreeSet<>(List.of(40, 10, 30));
        System.out.println(t.add(20) + " " + t.add(10));
        System.out.println(t);
        System.out.println(t.first() + " " + t.last());
        System.out.println(t.higher(20) + " " + t.lower(10));
        System.out.println(t.headSet(30));
    }
}`,x=`import java.util.HashSet;
import java.util.Set;

class Student {
    int roll;
    String name;

    Student(int roll, String name) {
        this.roll = roll;
        this.name = name;
    }

    public boolean equals(Object other) {
        Student s = (Student) other;
        return roll == s.roll;
    }
}

public class Main {
    public static void main(String[] args) {
        Set<Student> present = new HashSet<>();
        present.add(new Student(7, "Asha"));
        present.add(new Student(12, "Ravi"));
        present.add(new Student(7, "Asha"));
        System.out.println("Present: " + present.size());
    }
}`,E=x.replace(`        return roll == s.roll;
    }
`,`        return roll == s.roll;
    }

    public int hashCode() {
        return roll;
    }
`),T=`import java.util.Scanner;
import java.util.Set;
import java.util.TreeSet;

public class Main {
    static Set<String> read(Scanner sc) {
        Set<String> names = new TreeSet<>();
        for (String s : sc.nextLine().split(" ")) {
            names.add(s);
        }
        return names;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Music: ");
        Set<String> music = read(sc);
        System.out.print("Chess: ");
        Set<String> chess = read(sc);

        Set<String> both = new TreeSet<>(music);
        both.retainAll(chess);
        Set<String> all = new TreeSet<>(music);
        all.addAll(chess);
        Set<String> onlyMusic = new TreeSet<>(music);
        onlyMusic.removeAll(chess);

        System.out.println("Both: " + both);
        System.out.println("All: " + all);
        System.out.println("Only music: " + onlyMusic);
    }
}`,N=T.replace(`        both.retainAll(chess);
`,`        // keep only the names that are in chess too
`).replace(`        all.addAll(chess);
`,`        // add everybody from chess
`).replace(`        onlyMusic.removeAll(chess);
`,`        // take out everybody who plays chess
`),I={gate:{id:"gate",kind:"type",title:"Who came again?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," the gate register has five entries, but some people came twice. Who came again, how many different people came, and what is the list in alphabetical order?"]}),show:f,typeLines:[6,8,10,16,18],solution:f,tests:[{expect:`Ravi came again
Asha came again
Different people: 3
[Asha, Meena, Ravi]
First in the list: Asha`}],requires:[{re:/new\s+HashSet\s*</,msg:"Keep the names you have seen in a HashSet."},{re:/new\s+TreeSet\s*</,msg:"Sort them with a TreeSet."}],hints:["Set<String> seen = new HashSet<>();","seen.add(v) gives false when v is already in the set:  if (!seen.add(v)) {","new TreeSet<>(seen) takes all the names over and keeps them sorted."]},treeTrace:{id:"treeTrace",kind:"predict",title:"Predict: a set that sorts itself",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," a TreeSet starts with 40, 10 and 30. Two numbers are added, then it is asked for its ends and for some neighbours. What are the five lines?"]}),code:M,solution:`true false
[10, 20, 30, 40]
10 40
30 null
[10, 20]`,hints:["add gives true for a new item and false for one that is already there.","higher(20) is the next larger item. Nothing is lower than 10, so the answer is null.","headSet(30) holds everything smaller than 30."]},fixTwins:{id:"fixTwins",kind:"fix",title:"Bug: Asha is counted twice",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how many different students are present? Two entries have roll number 7, so the answer is ",e.jsx("code",{children:"Present: 2"}),". The program prints 3, although ",e.jsx("code",{children:"equals"})," is right. A HashSet looks at ",e.jsx("code",{children:"hashCode()"})," first. Add the missing method."]}),starter:x,solution:E,tests:[{expect:"Present: 2"}],requires:[{re:/public\s+int\s+hashCode\s*\(\s*\)/,msg:"Write the method public int hashCode()."},{re:/new\s+HashSet\s*</,msg:"Keep the HashSet."}],hints:["Equal students must give the same number (Lesson 10.7).","Two students are equal when their rolls are equal, so the roll itself is a good number.","public int hashCode() { return roll; }"]},clubs:{id:"clubs",kind:"make",title:"Make: two clubs",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," who is in both clubs, who is in at least one, and who is only in the music club? The first line you type holds the music club, the second the chess club. When you run it, type ",e.jsx("code",{children:"Asha Ravi Meena"}),", then ",e.jsx("code",{children:"Ravi Kiran"}),". The three missing lines are the set operations from mathematics."]}),starter:N,solution:T,tests:[{inputs:["Asha Ravi Meena","Ravi Kiran"],expect:`Music: Asha Ravi Meena
Chess: Ravi Kiran
Both: [Ravi]
All: [Asha, Kiran, Meena, Ravi]
Only music: [Asha, Meena]`},{inputs:["Nila Om","Om Nila Zoya"],expect:`Music: Nila Om
Chess: Om Nila Zoya
Both: [Nila, Om]
All: [Nila, Om, Zoya]
Only music: []`,hidden:!0,why:"Here everybody in music also plays chess."}],hints:["retainAll keeps what the two sets share: the intersection.","addAll joins them: the union.","removeAll takes the second away from the first: the difference."]}},p=I,W=[{label:"The Need",kicker:"EACH ONE ONCE",title:"How many different people came?",blocks:[h("A list writes down everything, duplicates included. Often you want each thing only once: the different words in a text, the roll numbers present, the emails you have already answered. A **set** does exactly that. Add some names twice:"),e.jsx(L,{}),y("🪑",i.orange,"A set has **no index**. There is no `get(0)`. You ask it only one kind of question: is this in you? To see everything, use a for-each loop."),u("A set never holds two equal items. `add` gives `true` if the item was new and `false` if it was there already.")]},{label:"Hash or Tree",kicker:"FAST OR SORTED",title:"HashSet, LinkedHashSet, TreeSet",blocks:[h("All three sign the contract `Set`. They differ in the order in which they give the items back:"),e.jsx(v,{head:["Class","Order","Choose it when"],rows:[["HashSet","none you can count on",'you only ask "is it there?" It is the fastest.'],["LinkedHashSet","the order in which they came","you want no duplicates but the same order"],["TreeSet","sorted, always","you want them in order, or want neighbours"]]}),h("Because a TreeSet is sorted, it can answer questions about neighbours. Which free seat comes just after seat 25?"),e.jsx(O,{}),u("Is it there? HashSet. In which order? TreeSet.")]},{label:"Equal to a Set",kicker:"THE HASHCODE TRAP",title:"When a HashSet can't see that two are equal",blocks:[h("Lesson 10.7 gave you the rule: if two objects are equal, their hash codes must be equal. Here is what happens when you forget it. A HashSet has many buckets, and `hashCode()` says which bucket to look in:"),e.jsx(H,{options:[{label:"equals only",err:!0,code:`present.add(new Student(7, "Asha"));   // hashCode 1829164700, bucket 10
present.add(new Student(7, "Asha"));   // hashCode 2018699554, bucket 0`,out:"size: 2",say:"The second Asha is looked for in another bucket. It is empty, so equals is never even asked. Now there are two."},{label:"equals and hashCode",code:`present.add(new Student(7, "Asha"));   // hashCode 7, bucket 7
present.add(new Student(7, "Asha"));   // hashCode 7, bucket 7`,out:"size: 1",say:"Same bucket. There equals finds the first Asha, and the second one is refused."}]}),y("🌳",i.purple,"A `TreeSet` doesn't use hashCode at all. It compares, so its items must be comparable (Lesson 14.6). Strings and numbers already are."),u("Your own class in a HashSet needs **both**: `equals` and `hashCode`.")]},{label:"Code It",kicker:"HANDS ON",title:"Gates, twins and clubs",blocks:[h("Catch the people who came twice, trace a TreeSet, cure a set that counts twins, and compare two clubs."),p.gate,p.treeTrace,p.fixTwins,p.clubs,u('Next, Lesson 14.3: a set answers "is it there?" A map also tells you what belongs to it.')]}],D=[{q:'What does set.add("Ravi") give when Ravi is already in the set?',options:["An exception","false","true","null"],answer:1,explain:"The set stays as it was, and add tells you so with false."},{q:"You want the different words of a text in alphabetical order. Which one?",options:["ArrayList","HashSet","LinkedHashSet","TreeSet"],answer:3,explain:"No duplicates and always sorted."},{q:"Two equal Student objects both get into a HashSet. What is most likely missing?",options:["hashCode()","toString()","compareTo()","a constructor"],answer:0,explain:"Without it, equal students land in different buckets and never meet."},{q:"a is {1, 2, 3} and b is {2, 3, 4}. After a.retainAll(b); a is…",options:["{1}","{1, 2, 3, 4}","{2, 3}","{4}"],answer:2,explain:"retainAll keeps only what both have: the intersection."}];function z(t){return e.jsx(A,{...t,unitId:"Unit14_2",crumb:"MODULE 14 › LESSON 14.2",title:"No Duplicates: HashSet and TreeSet",sections:W,quiz:D,next:{title:"Lesson 14.3: Look It Up by Name, HashMap and TreeMap",text:'Give it "tea", get 15. The container that every real program uses.'}})}export{I as EXERCISES,z as default};
