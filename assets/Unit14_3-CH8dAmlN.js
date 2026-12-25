import{j as e,r as g}from"./index-CtHOPe_a.js";import{L as f}from"./Lesson-BGwfxeQk.js";import{T as t}from"./CodeExercise-BHfcbZHA.js";import{T as v,a as M,s as j,p as m}from"./lessonBits-DqEAO7zN.js";import{p as r,S as I,n as y,i as l,C as E,f as A,a as w}from"./traceBits-CnmeDddS.js";import"./programs-DUjQPbDE.js";function D(){const[o,S]=g.useState("tea dosa tea juice tea"),[T,p]=g.useState(0),a=o.split(/\s+/).filter(Boolean).slice(0,14),n=Math.min(T,a.length),i=new Map;a.slice(0,n).forEach(s=>i.set(s,(i.get(s)||0)+1));const c=a[n-1],h=i.get(c),d=[...i.keys()];return e.jsxs("div",{style:{margin:"6px 0 12px"},children:[e.jsx("input",{"aria-label":"Words to count",value:o,maxLength:80,onChange:s=>{S(s.target.value),p(0)},style:{...A,width:"min(100%, 380px)",boxSizing:"border-box"}}),e.jsx("div",{style:{...M,marginTop:10},children:`for (String w : words) {
    count.put(w, count.getOrDefault(w, 0) + 1);
}`}),e.jsx(w,{label:"words",items:a,hot:[n-1]}),e.jsx(w,{label:"Map<String, Integer> count",items:d.map(s=>[s,i.get(s)]),hot:[d.indexOf(c)],col:t.green}),e.jsx("div",{style:{...j,minHeight:24},children:n===0?"The map is empty. Press Next word.":e.jsxs(e.Fragment,{children:["w is ",e.jsx("code",{children:c}),". The old count is ",h-1,h===1?" (not there yet, so getOrDefault gives 0)":"",". Store ",h,"."]})}),e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("button",{disabled:n>=a.length,onClick:()=>p(n+1),style:{...m(n<a.length,t.green),opacity:n>=a.length?.5:1},children:"Next word →"}),e.jsx("button",{onClick:()=>p(0),style:m(!1),children:"Again"})]})]})}const b=`import java.util.HashMap;
import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> price = new HashMap<>();
        price.put("Tea", 12);
        price.put("Dosa", 45);
        price.put("Juice", 30);
        price.put("Tea", 15);
        System.out.println("Tea costs " + price.get("Tea"));
        System.out.println("Vada on the menu? " + price.containsKey("Vada"));

        Map<String, Integer> menu = new TreeMap<>(price);
        for (Map.Entry<String, Integer> e : menu.entrySet()) {
            System.out.println(e.getKey() + " - " + e.getValue());
        }
    }
}`,L=`import java.util.Map;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> m = new TreeMap<>();
        System.out.println(m.put("b", 1));
        System.out.println(m.put("b", 5));
        m.put("a", 9);
        m.putIfAbsent("a", 100);
        System.out.println(m);
        System.out.println(m.get("c") + " " + m.getOrDefault("c", 0));
        System.out.println(m.remove("a") + " " + m.size());
    }
}`,x=`import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> price = new HashMap<>();
        price.put("Tea", 15);
        price.put("Dosa", 45);

        String[] order = {"Tea", "Vada", "Dosa"};
        int bill = 0;
        for (String item : order) {
            int p = price.get(item);
            bill = bill + p;
        }
        System.out.println("Bill: " + bill);
    }
}`,k=`import java.util.Map;
import java.util.Scanner;
import java.util.TreeMap;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Text: ");
        String[] words = sc.nextLine().split(" ");
        Map<String, Integer> count = new TreeMap<>();
        for (String w : words) {
            count.put(w, count.getOrDefault(w, 0) + 1);
        }
        for (Map.Entry<String, Integer> e : count.entrySet()) {
            System.out.println(e.getKey() + " " + e.getValue());
        }
    }
}`,O=k.replace(`        for (String w : words) {
            count.put(w, count.getOrDefault(w, 0) + 1);
        }
        for (Map.Entry<String, Integer> e : count.entrySet()) {
            System.out.println(e.getKey() + " " + e.getValue());
        }
`,`        // count every word, then print each word with its count
`),V={prices:{id:"prices",kind:"type",title:"A price list you can ask",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"}),` keep the canteen's prices so that the program can answer "what does tea cost?" at once. The price of tea changes from 12 to 15. Then print the whole menu in alphabetical order.`]}),show:b,typeLines:[7,8,12,16,17],solution:b,tests:[{expect:`Tea costs 15
Vada on the menu? false
Dosa - 45
Juice - 30
Tea - 15`}],requires:[{re:/entrySet\s*\(\s*\)/,msg:"Walk through the pairs with menu.entrySet()."}],hints:["Two types in the brackets, key and value: Map<String, Integer> price = new HashMap<>();",'price.put("Tea", 12);  stores,  price.get("Tea")  reads.',"for (Map.Entry<String, Integer> e : menu.entrySet()) {  then  e.getKey()  and  e.getValue()"]},mapTrace:{id:"mapTrace",kind:"predict",title:"Predict: what does put give back?",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",e.jsx("code",{children:"put"})," gives back the old value, or null when the key is new. Follow this small map to the end. What are the five lines?"]}),code:L,solution:`null
1
{a=9, b=5}
null 0
9 1`,hints:["The first put finds nothing under b, so it gives null. The second finds 1 and replaces it with 5.","putIfAbsent does nothing here: a is already there.","remove gives back the value it removed."]},fixBill:{id:"fixBill",kind:"fix",title:"Bug: the dish nobody has",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," add up an order of Tea, Vada and Dosa. Vada is not on the menu, so it should count as 0 and the bill is ",e.jsx("code",{children:"Bill: 60"}),". But ",e.jsx("code",{children:"get"})," gives null for Vada, and null can't become an int: NullPointerException. Ask in a safer way."]}),starter:x,solution:x.replace("price.get(item)","price.getOrDefault(item, 0)"),tests:[{expect:"Bill: 60"}],requires:[{re:/"Vada"/,msg:"Leave Vada in the order. Customers ask for such things."}],hints:["Java unboxes the Integer with a hidden .intValue(). On null, that fails (Lesson TK.1).","getOrDefault(key, value) gives your own value when the key is missing."]},wordCount:{id:"wordCount",kind:"make",title:"Make: count every word",task:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," how often does each word stand in a line of text? Print the words in alphabetical order, each with its count. When you run it, type ",e.jsx("code",{children:"to be or not to be"}),". This is one of the most common interview questions of all."]}),starter:O,solution:k,tests:[{inputs:["to be or not to be"],expect:`Text: to be or not to be
be 2
not 1
or 1
to 2`},{inputs:["go go go"],expect:`Text: go go go
go 3`,hidden:!0,why:"One word, three times: one line only."}],requires:[{re:/\bcount\s*\.\s*(put|merge)\s*\(/,msg:"Store the counts in the map called count."}],hints:["The new count is the old one plus 1. For a new word the old one is 0.","count.put(w, count.getOrDefault(w, 0) + 1);","for (Map.Entry<String, Integer> e : count.entrySet()) {  prints them. The TreeMap keeps the words sorted."]}},u=V,C=[{label:"The Need",kicker:"KEY → VALUE",title:"Find it by name, not by number",blocks:[r("What does tea cost? With two arrays, names and prices, you search the names one by one, then use the same index in the prices. A **map** answers at once. It stores pairs: a **key** and the **value** that belongs to it."),e.jsx(I,{code:`Map<String, Integer> price = new HashMap<>();
price.put("Tea", 12);
price.put("Dosa", 45);
price.put("Tea", 15);
price.get("Dosa")
price.get("Vada")`,steps:[{line:1,boxes:[{label:"price",items:[],col:t.green}],say:"Two types this time: the key is a String, the value an Integer."},{line:2,boxes:[{label:"price",items:[["Tea",12]],hot:[0],col:t.green}],say:"`put` stores a pair."},{line:3,boxes:[{label:"price",items:[["Tea",12],["Dosa",45]],hot:[1],col:t.green}],say:"Another key, another pair."},{line:4,boxes:[{label:"price",items:[["Tea",15],["Dosa",45]],hot:[0],col:t.green}],say:"The key Tea is there already. Each key exists only **once**, so 12 is replaced by 15."},{line:5,boxes:[{label:"price",items:[["Tea",15],["Dosa",45]],hot:[1],col:t.green}],out:"45",say:"`get` takes the key and gives the value. It doesn't search one by one; it calculates where to look."},{line:6,boxes:[{label:"price",items:[["Tea",15],["Dosa",45]],col:t.green}],out:"null",err:!0,say:"No such key: you get `null`, not an exception. The exception comes later, if you put that null into an `int`."}]}),y("📇",t.orange,'Phone book, dictionary, roll number to student, username to password: whenever you say "find the ... of this ...", you want a map.'),l("A map stores key → value. Keys are unique. A missing key gives `null`, so use `getOrDefault` when that hurts.")]},{label:"Counting",kicker:"ONE LINE THAT COUNTS ANYTHING",title:"How often does each word come?",blocks:[r("This one line counts words, votes, letters or marks. Write your own sentence and go through it word by word:"),e.jsx(D,{}),r("Read it from the inside: take the old count (or 0), add 1, store it under the same key."),l("`count.put(w, count.getOrDefault(w, 0) + 1);` Learn this line by heart.")]},{label:"Walk a Map",kicker:"KEYS, VALUES, PAIRS",title:"Three ways to go through a map",blocks:[r("A map has no index. You walk through its keys, its values, or its pairs. A pair is an object of the type `Map.Entry`. (Here `price` is a TreeMap, so the keys come out in order.)"),e.jsx(E,{options:[{label:"keySet()",code:`for (String k : price.keySet()) {
    System.out.println(k);
}`,out:`Dosa
Juice
Tea`,say:"All the keys."},{label:"values()",code:`int sum = 0;
for (int v : price.values()) {
    sum = sum + v;
}
System.out.println(sum);`,out:"90",say:"All the values, when you don't care whose they are."},{label:"entrySet()",code:`for (Map.Entry<String, Integer> e : price.entrySet()) {
    System.out.println(e.getKey() + " " + e.getValue());
}`,out:`Dosa 45
Juice 30
Tea 15`,say:"Key and value together. This is the one you will use most."}]}),e.jsx(v,{head:["Class","Order of the keys"],rows:[["HashMap","none you can count on; the fastest"],["LinkedHashMap","the order in which they were put in"],["TreeMap","sorted by key; also knows firstKey() and lastKey()"]]}),y("📚",t.purple,"A value can be a whole list. `Map<String, List<String>>` keeps the names of every class: B1 → [Asha, Ravi], B2 → [Meena]. You will build one in the capstone."),l("Hash = fast, Linked = in the order they came, Tree = sorted. The same three words as with sets.")]},{label:"Code It",kicker:"HANDS ON",title:"Prices, bills and words",blocks:[r("Ask a price list, predict what put gives back, survive a dish that isn't there, and count every word."),u.prices,u.mapTrace,u.fixBill,u.wordCount,l("Next, Lesson 14.4: containers in which it matters who came first.")]}],H=[{q:'m.put("x", 1); m.put("x", 2); What is m.size()?',options:["1","2","0","It throws an exception"],answer:0,explain:"The key x exists once. Its value is now 2."},{q:'The key "Vada" is not in the map. What does price.get("Vada") give?',options:["0","An exception",'""',"null"],answer:3,explain:"null means: nothing is stored under this key."},{q:"Which loop gives you the key and the value together?",options:["for (String k : m.values())","for (Map.Entry<String, Integer> e : m.entrySet())","for (int i = 0; i < m.length; i++)","for (String k : m)"],answer:1,explain:"Each entry has getKey() and getValue()."},{q:"You need the marks of every student, printed in order of roll number. Which one?",options:["HashSet<Integer>","HashMap<Integer, Integer>","TreeMap<Integer, Integer>","ArrayList<Integer>"],answer:2,explain:"Roll number → marks is a map, and a TreeMap keeps its keys sorted."}];function R(o){return e.jsx(f,{...o,unitId:"Unit14_3",crumb:"MODULE 14 › LESSON 14.3",title:"Look It Up by Name: HashMap and TreeMap",sections:C,quiz:H,next:{title:"Lesson 14.4: Waiting in Line, Queue and Deque",text:"The ticket counter, the pile of plates and the emergency ward: three ways to decide who is next."}})}export{V as EXERCISES,R as default};
