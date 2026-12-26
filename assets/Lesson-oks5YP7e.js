const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/theoryPdf-Cqo7Mz8J.js","assets/pdf-CR2hk-uZ.js"])))=>i.map(i=>d[i]);
import{j as e,r as f,a as we,u as be,b as je,m as ve,E as ke,c as Se,O as X,d as Q,e as Fe,_ as Te,f as Ae}from"./index-BbVPAbyE.js";import{F as re,T as t,t as m,M as $,C as H,l as Ie,j as Ce}from"./CodeExercise-BXF8UIzw.js";import{a as Me}from"./programs-DixL9Ug8.js";const a=e.jsx("strong",{children:"The question:"}),d=(n,o="",r="")=>`${r}${o}public class Main {
    public static void main(String[] args) {
${n.split(`
`).map(y=>y&&"        "+y).join(`
`)}
    }
}`,l=(n,...o)=>{let r=0;return{solution:n.replace(/[«»]/g,""),starter:n.replace(/«[^»]*»/g,()=>o[Math.min(r++,o.length-1)])}},S="// your code here",Ue=`class Address {
    String city;
}

class Student {
    String name;
    Address home;
}

${d(`Address a = new Address();
a.city = "Vellore";
Student s1 = new Student();
Student s2 = new Student();
s1.home = a;
s2.home = a;
s2.home.city = "Chennai";
System.out.println(s1.home.city);

Address b = new Address();
b.city = "Madurai";
s1.home = b;
System.out.println(s1.home.city);
System.out.println(s2.home.city);`)}`,_e=d(`int big = 16777217;
float f = big;
int back = (int) f;
System.out.println(back);
System.out.println(big - back);
double d = big;
System.out.println((int) d);`),We={Unit1_6:{text:[e.jsxs(e.Fragment,{children:["A String starts and ends with ",e.jsx("code",{children:'"'}),". So how do you print a sentence that has a ",e.jsx("code",{children:'"'})," inside it? Java would think the String is over."]}),e.jsxs(e.Fragment,{children:["The answer is the backslash. It tells Java: ",e.jsx("strong",{children:"the next character is special"}),". The two together are called an ",e.jsx("strong",{children:"escape sequence"}),"."]})],code:{title:"Four to know",code:String.raw`\"   a quote mark
\\   one backslash
\n   go to a new line
\t   a tab space`},more:[e.jsxs(e.Fragment,{children:["That's why a Windows path is written ",e.jsx("code",{children:'"C:\\\\temp"'})," in Java: two in the code, one on the screen."]})],idea:e.jsx(e.Fragment,{children:"A backslash in a String is never alone. It always makes a pair with the character after it."}),spec:{id:"xmQuotes",kind:"complete",title:"Two lines, one println",task:e.jsxs(e.Fragment,{children:[a," print the two lines below with ",e.jsx("strong",{children:"only one"})," ",e.jsx("code",{children:"println"}),". You need three of the four escape sequences."]}),...l(d(String.raw`«System.out.println("She said \"Java!\"\nC:\\java\\bin");»`),S),hints:[String.raw`The quote marks around Java! are \" each.`,String.raw`Between the two lines put \n, with no space around it.`,String.raw`Each backslash of the path is typed twice: C:\\java\\bin`],tests:[{expect:`She said "Java!"
C:\\java\\bin`}],forbids:[{re:/println[\s\S]*print/,msg:"Use only one println: \\n makes the second line."}]}},Unit2_1:{text:[e.jsxs(e.Fragment,{children:["You write ",e.jsx("code",{children:"String[] args"})," in every program. What is it for? It's a letterbox: words typed after the class name when the program starts are put in it."]})],code:{title:"In a terminal",code:`java Greeter Asha Ravi

args[0] is "Asha"
args[1] is "Ravi"`},more:[e.jsxs(e.Fragment,{children:["The JVM isn't the only one who can call ",e.jsx("code",{children:"main"}),". It is a method like any other, so one class can call another class's ",e.jsx("code",{children:"main"})," and send it a list of words. A list of words is written ",e.jsx("code",{children:'new String[] {"one", "two"}'}),". (Arrays come properly in Module 7.)"]})],idea:e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"main"})," is special only because the JVM looks for it first. After that it's an ordinary method with an ordinary parameter."]}),spec:{id:"xmMain",kind:"complete",title:"Call another class's main",task:e.jsxs(e.Fragment,{children:[a," make ",e.jsx("code",{children:"Main"})," do what ",e.jsx("code",{children:"java Greeter Asha Ravi"})," would do. Write one line that calls Greeter's ",e.jsx("code",{children:"main"})," and sends it the two names."]}),...l(`class Greeter {
    public static void main(String[] args) {
        System.out.println("Guests: " + args.length);
        for (String name : args) {
            System.out.println("Hello, " + name);
        }
    }
}

${d('«Greeter.main(new String[] {"Asha", "Ravi"});»')}`,S),hints:["A static method is called with the class name: Greeter.main( ... );",'Inside the brackets goes the list: new String[] {"Asha", "Ravi"}'],tests:[{expect:`Guests: 2
Hello, Asha
Hello, Ravi`}],requires:[{re:/Greeter\s*\.\s*main\s*\(/,msg:"Call Greeter's main: Greeter.main( ... );"}]}},Unit3_3:{text:[e.jsxs(e.Fragment,{children:["A field can hold a number or a String. It can also hold ",e.jsx("strong",{children:"another object"}),". A Student ",e.jsx("em",{children:"has an"})," Address; a Car ",e.jsx("em",{children:"has an"})," Engine. This is called ",e.jsx("strong",{children:"composition"}),", or HAS-A."]}),e.jsxs(e.Fragment,{children:["Now a strange thing can happen. The field doesn't hold the Address itself. It holds an ",e.jsx("strong",{children:"arrow"})," to it. Two students in one house can have arrows to the ",e.jsx("strong",{children:"same"})," Address."]})],idea:e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"s1.home = b"})," moves one arrow. ",e.jsx("code",{children:'s1.home.city = "..."'})," changes the object at the end of the arrow, and everyone who points to it sees the change."]}),spec:{id:"xmShare",kind:"predict",title:"Who moved house?",task:e.jsxs(e.Fragment,{children:[a," two students share one Address object. One line changes the address, and a later line gives the first student a new one. Which three cities are printed?"]}),code:Ue,solution:`Chennai
Madurai
Chennai`,hints:["Draw it: one Address box, with two arrows pointing to it.",'s2.home.city = "Chennai" changes the shared box, so s1 sees Chennai too.',"s1.home = b moves only s1's arrow. s2 still points to the old box."]}},Unit4_2:{text:[e.jsxs(e.Fragment,{children:["You learned that pouring a small box into a bigger one is safe, and Java does it without a cast. ",e.jsx("code",{children:"int"})," to ",e.jsx("code",{children:"float"})," is one of those pours. It is allowed. But it can still lose something."]}),e.jsxs(e.Fragment,{children:["An ",e.jsx("code",{children:"int"})," and a ",e.jsx("code",{children:"float"})," both have 32 bits. A float uses some of its bits to say where the decimal point goes, so only ",e.jsx("strong",{children:"24"})," are left for the digits. Whole numbers up to 2 to the power 24 (16777216) always fit. The very next one doesn't."]})],idea:e.jsxs(e.Fragment,{children:["A float covers a much larger ",e.jsx("strong",{children:"range"})," than an int, but with less ",e.jsx("strong",{children:"exactness"}),". A ",e.jsx("code",{children:"double"})," has 53 bits for digits, so every int fits in it perfectly."]}),spec:{id:"xmFloat",kind:"predict",title:"There and back again",task:e.jsxs(e.Fragment,{children:[a," the number 16777217 is poured into a float and then back into an int. A float can't hold it, so it keeps the nearest even number, one less. Then the same number goes into a double. What are the three lines?"]}),code:_e,solution:`16777216
1
16777217`,hints:["f holds 16777216, not 16777217.","big is still 16777217, so big - back is not 0.","The double keeps every digit."]}},Unit5_4:{text:[e.jsxs(e.Fragment,{children:["The ",e.jsx("code",{children:"^"})," operator (XOR) gives 1 when two bits are different. It has a lovely property: ",e.jsx("strong",{children:"do it twice with the same number and you're back where you started"}),"."]})],code:{title:"One bit pattern, locked and opened",code:`message   1 1 0 0
key       1 0 1 0
locked    0 1 1 0     message ^ key
key       1 0 1 0
opened    1 1 0 0     locked ^ key: the message again`},more:[e.jsx(e.Fragment,{children:"So the same key locks and unlocks. Real encryption uses XOR as one of its steps, with a key that is long, random and mixed in many rounds. A short key used alone, like ours, is easy to break."})],idea:e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"a ^ k ^ k"})," is always ",e.jsx("code",{children:"a"}),". XOR undoes itself."]}),spec:{id:"xmXor",kind:"complete",title:"Lock the PIN, then open it",task:e.jsxs(e.Fragment,{children:[a," hide the PIN 4321 with the key 9876 using ",e.jsx("code",{children:"^"}),", print the locked number, then use the key again to get the PIN back."]}),...l(d(`int pin = 4321;
int key = 9876;
int locked = «pin ^ key»;
int opened = «locked ^ key»;
System.out.println("Locked: " + locked);
System.out.println("Opened: " + opened);`),"0"),hints:["locked is the pin and the key joined with ^","opened must be made from locked, not from pin."],tests:[{expect:`Locked: 13941
Opened: 4321`}],requires:[{re:/locked\s*\^\s*key|key\s*\^\s*locked/,msg:"Open it with the key: use locked and key with ^."}]}},Unit6_4:{text:[e.jsx(e.Fragment,{children:"Take any whole number. If it is even, halve it. If it is odd, multiply by 3 and add 1. Repeat until you reach 1."})],code:{title:"Starting from 6",code:"6  3  10  5  16  8  4  2  1      (8 steps, highest 16)"},more:[e.jsxs(e.Fragment,{children:["Does ",e.jsx("strong",{children:"every"})," number reach 1? Nobody knows. It's called the ",e.jsx("strong",{children:"Collatz conjecture"}),", asked in 1937. Computers have tried an enormous number of starting values and all of them reached 1, but nobody has proved that all numbers must."]}),e.jsx(e.Fragment,{children:"Most small numbers get there quickly. 27 does not."})],idea:e.jsxs(e.Fragment,{children:["A ",e.jsx("code",{children:"while"})," loop is for exactly this: you know when to stop, but not how many rounds it will take."]}),spec:{id:"xmCollatz",kind:"complete",title:"The long journey of 27",task:e.jsxs(e.Fragment,{children:[a," starting from 27, how many steps does it take to reach 1, and what is the highest number on the way? Write the loop. Then change 27 to other numbers and press Run: can you find a longer journey?"]}),...l(d(`int n = 27;
int steps = 0;
int highest = n;
«while (n != 1) {
    if (n % 2 == 0) {
        n = n / 2;
    } else {
        n = 3 * n + 1;
    }
    steps++;
    if (n > highest) {
        highest = n;
    }
}»
System.out.println("Steps: " + steps);
System.out.println("Highest: " + highest);`),S),hints:["while (n != 1) { ... }","Inside: if n % 2 == 0, halve it, else n = 3 * n + 1.","Still inside the loop: steps++, and if n > highest, highest = n."],tests:[{expect:`Steps: 111
Highest: 9232`}],requires:[{re:/\b(while|for)\b/,msg:"Use a loop to make the journey."}],forbids:[{re:/\b(111|9232)\b/,msg:"Let the loop count: don't type the answer."}]}},UnitCT1_2:{text:[e.jsxs(e.Fragment,{children:["Euclid's loop is quick. GCD(1000, 10) needs one step. Which pair of numbers makes it work ",e.jsx("strong",{children:"hardest"}),"?"]}),e.jsxs(e.Fragment,{children:["The answer is a surprise: two neighbours in the ",e.jsx("strong",{children:"Fibonacci series"})," (1 1 2 3 5 8 13 ...). Divide one by the one before it and the remainder is the one before that. So the loop crawls down the whole series, one number at a time."]})],code:{title:"GCD(13, 8)",code:`13 % 8 = 5
 8 % 5 = 3
 5 % 3 = 2
 3 % 2 = 1
 2 % 1 = 0      5 steps: the GCD is 1`},more:[e.jsx(e.Fragment,{children:"In 1844 Gabriel Lame proved that the steps are never more than 5 times the number of digits in the smaller number. Even for two 100-digit numbers, that is at most 500 steps."})],idea:e.jsxs(e.Fragment,{children:["To judge an algorithm, ask for its ",e.jsx("strong",{children:"worst case"}),", not only how it does on an easy example."]}),spec:{id:"xmEuclid",kind:"complete",title:"Count Euclid's steps",task:e.jsxs(e.Fragment,{children:[a," how many steps does Euclid's loop take for the Fibonacci neighbours 987 and 610? Write the loop with a step counter. Afterwards try 1000 and 10."]}),...l(d(`int a = 987;
int b = 610;
int steps = 0;
while (b != 0) {
    «int r = a % b;
    a = b;
    b = r;
    steps++;»
}
System.out.println("GCD: " + a);
System.out.println("Steps: " + steps);`),"b = 0; // replace this line: one step of Euclid, and count it"),hints:["Keep the remainder first: int r = a % b;","Then a = b; and b = r;","steps++; counts this round."],tests:[{expect:`GCD: 1
Steps: 14`}],requires:[{re:/a\s*%\s*b/,msg:"Use the remainder: a % b."}]}},UnitCT1_3:{text:[e.jsx(e.Fragment,{children:"This triangle is famous. Every row starts and ends with 1, and every other number is the sum of the two above it."})],code:{title:"Pascal's triangle",code:`1
1 1
1 2 1
1 3 3 1
1 4 6 4 1`},more:[e.jsxs(e.Fragment,{children:["Row 4 counts choices: with 4 friends, there is 1 way to invite nobody, 4 ways to invite one, 6 ways to invite two, and so on. Indian scholars knew this pattern in connection with the metres of poetry long before Pascal; it was called ",e.jsx("strong",{children:"Meru Prastara"}),"."]}),e.jsxs(e.Fragment,{children:["You can get each number from the one on its left: start with ",e.jsx("code",{children:"v = 1"}),", and after printing it do ",e.jsx("code",{children:"v = v * (r - c) / (c + 1)"}),"."]})],idea:e.jsx(e.Fragment,{children:"The outer loop picks the row, the inner loop walks along it, and one variable carries the value from one place to the next."}),spec:{id:"xmPascal",kind:"complete",title:"Print six rows",task:e.jsxs(e.Fragment,{children:[a," print rows 0 to 5 of Pascal's triangle. The outer loop is there. Write the inner loop: ",e.jsx("code",{children:"c"})," goes from 0 to ",e.jsx("code",{children:"r"}),", prints ",e.jsx("code",{children:"v"})," and a space, then changes ",e.jsx("code",{children:"v"}),"."]}),...l(d(`for (int r = 0; r <= 5; r++) {
    int v = 1;
    «for (int c = 0; c <= r; c++) {
        System.out.print(v + " ");
        v = v * (r - c) / (c + 1);
    }»
    System.out.println();
}`),S),hints:["for (int c = 0; c <= r; c++) { ... }",'Print first: System.out.print(v + " ");',"Then v = v * (r - c) / (c + 1);  multiply before you divide."],tests:[{expect:`1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
1 5 10 10 5 1`}],requires:[{re:/for[\s\S]*for/,msg:"Use a loop inside the loop."}]}},Unit7_2:{text:[e.jsxs(e.Fragment,{children:["To find all primes up to 1000 you could test every number by dividing. More than 2200 years ago Eratosthenes found a way with ",e.jsx("strong",{children:"no division at all"}),": cross out."]}),e.jsxs(e.Fragment,{children:["Write the numbers from 2. Circle 2 and cross out 4, 6, 8 ... Circle the next one not crossed, 3, and cross out its multiples. Carry on. Whatever is never crossed out is prime. This is the ",e.jsx("strong",{children:"Sieve of Eratosthenes"}),"."]})],code:{title:"Up to 12, after crossing out for 2 and 3",code:"2  3  x  5  x  7  x  x  x  11  x"},more:[e.jsxs(e.Fragment,{children:["A ",e.jsx("code",{children:"boolean"})," array is the perfect sheet of paper. ",e.jsx("code",{children:"crossed[12]"})," answers one question: is 12 crossed out? All boxes start as ",e.jsx("code",{children:"false"}),"."]})],idea:e.jsxs(e.Fragment,{children:["The ",e.jsx("strong",{children:"index"})," is the number and the ",e.jsx("strong",{children:"box"})," is a yes/no fact about it. Using memory to remember facts saves a lot of repeated work."]}),spec:{id:"xmSieve",kind:"complete",title:"The sieve up to 1000",task:e.jsxs(e.Fragment,{children:[a," how many primes are there up to 1000? The program walks through the numbers and counts the ones not crossed out. Write the inner loop that crosses out ",e.jsx("code",{children:"2 * i"}),", ",e.jsx("code",{children:"3 * i"}),", ",e.jsx("code",{children:"4 * i"})," ... up to ",e.jsx("code",{children:"max"}),"."]}),...l(d(`int max = 1000;
boolean[] crossed = new boolean[max + 1];
int count = 0;
for (int i = 2; i <= max; i++) {
    if (!crossed[i]) {
        count++;
        «for (int m = 2 * i; m <= max; m += i) {
            crossed[m] = true;
        }»
    }
}
System.out.println("Primes up to 1000: " + count);`),S),hints:["Start at m = 2 * i.","Each round adds i: m += i. Stop after max.","In the loop: crossed[m] = true;"],tests:[{expect:"Primes up to 1000: 168"}],requires:[{re:/crossed\s*\[[^\]]+\]\s*=\s*true/,msg:"Cross a number out: crossed[...] = true;"}],forbids:[{re:/%|\b168\b/,msg:"No % and no typed answer: the sieve only crosses out."}]}},Unit7_3:{text:[e.jsxs(e.Fragment,{children:["Looking for one roll number among 1000 with a simple loop may take 1000 looks. If the array is ",e.jsx("strong",{children:"sorted"}),", 10 looks are enough."]}),e.jsxs(e.Fragment,{children:["Look at the ",e.jsx("strong",{children:"middle"})," box. Too small? Then the answer can only be in the right half. Too big? The left half. Each look throws away half of what is left: 1000, 500, 250, 125 ... This is ",e.jsx("strong",{children:"binary search"}),"."]})],more:[e.jsxs(e.Fragment,{children:["For a million boxes it takes about 20 looks, and for a thousand million about 30. In your own programs, ",e.jsx("code",{children:"Arrays.binarySearch(a, x)"})," does it for you."]})],idea:e.jsx(e.Fragment,{children:"Sorting costs time once. After that every search is almost free. That's why phone books and dictionaries are sorted."}),spec:{id:"xmBinary",kind:"complete",title:"Halve it, halve it again",task:e.jsxs(e.Fragment,{children:[a," at which index is roll number 2852, and how many looks does binary search need? The array holds 1001, 1004, 1007 and so on. Fill in the two lines that throw away half: move ",e.jsx("code",{children:"low"})," when the middle is too small, and ",e.jsx("code",{children:"high"})," when it is too big."]}),...l(d(`int[] roll = new int[1000];
for (int i = 0; i < roll.length; i++) {
    roll[i] = 1001 + 3 * i;
}
int want = 2852;
int low = 0;
int high = roll.length - 1;
int looks = 0;
int found = -1;
while (low <= high && found == -1) {
    int mid = (low + high) / 2;
    looks++;
    if (roll[mid] == want) {
        found = mid;
    } else if (roll[mid] < want) {
        «low = mid + 1;»
    } else {
        «high = mid - 1;»
    }
}
System.out.println("Found at index " + found);
System.out.println("Looks: " + looks);`),"break; // replace this line"),hints:["The middle is too small: everything up to mid is too small as well.","So low = mid + 1;","Too big: high = mid - 1;"],tests:[{expect:`Found at index 617
Looks: 10`}],requires:[{re:/low\s*=\s*mid\s*\+\s*1/,msg:"Move low just past the middle: mid + 1."},{re:/high\s*=\s*mid\s*-\s*1/,msg:"Move high just before the middle: mid - 1."}]}},UnitTK_2:{text:[e.jsxs(e.Fragment,{children:["A String never changes. So ",e.jsx("code",{children:'s = s + "x"'})," in a loop makes a ",e.jsx("strong",{children:"new String every round"})," and copies all the old letters into it. For 10 letters nobody notices. For 100,000 the program crawls."]}),e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"StringBuilder"})," is text you ",e.jsx("strong",{children:"can"})," change. It keeps spare room at the end, so adding a letter is cheap. It also has a few tools String doesn't have."]})],code:{title:"StringBuilder at work",code:`StringBuilder sb = new StringBuilder();
sb.append("Jav");
sb.append('a');
sb.reverse();                      // changes sb itself
String s = sb.toString();          // "avaJ"`},idea:e.jsxs(e.Fragment,{children:["Building text piece by piece in a loop? Use a ",e.jsx("code",{children:"StringBuilder"}),", and call ",e.jsx("code",{children:"toString()"})," once at the end."]}),spec:{id:"xmBuilder",kind:"complete",title:"Never odd or even",task:e.jsxs(e.Fragment,{children:[a,' is "Never odd or even" a palindrome if we ignore spaces and capitals? The loop visits each character. Add the ',e.jsx("strong",{children:"letters"})," to ",e.jsx("code",{children:"sb"})," as small letters. Then set ",e.jsx("code",{children:"back"})," to the same text reversed."]}),...l(d(`String text = "Never odd or even";
StringBuilder sb = new StringBuilder();
for (int i = 0; i < text.length(); i++) {
    char c = text.charAt(i);
    if (Character.isLetter(c)) {
        «sb.append(Character.toLowerCase(c));»
    }
}
String clean = sb.toString();
String back = «sb.reverse().toString()»;
System.out.println(clean);
System.out.println("Palindrome: " + clean.equals(back));`),S,'""'),hints:["sb.append( ... ) adds one character at the end.","Character.toLowerCase(c) gives the small letter.","sb.reverse().toString() is the text backwards."],tests:[{expect:`neveroddoreven
Palindrome: true`}],requires:[{re:/\.append\s*\(/,msg:"Add each letter with sb.append( ... )."},{re:/\.reverse\s*\(/,msg:"Let StringBuilder do the reversing: sb.reverse()."}]}},UnitTK_5:{text:[e.jsxs(e.Fragment,{children:["An ArrayList finds things by ",e.jsx("strong",{children:"position"}),": give it 3, get the item at 3. Often you want to find things by ",e.jsx("strong",{children:"name"}),': the marks of "Asha", the price of "tea".']}),e.jsxs(e.Fragment,{children:["A ",e.jsx("code",{children:"HashMap"})," stores pairs: a ",e.jsx("strong",{children:"key"})," and its ",e.jsx("strong",{children:"value"}),". Give it the key and it goes almost straight to the value, however many pairs there are."]})],code:{title:"Keys and values",code:`HashMap<String, Integer> price = new HashMap<>();
price.put("tea", 12);
price.put("tea", 15);              // same key: the value is replaced
price.get("tea")                   // 15
price.get("juice")                 // null: no such key
price.getOrDefault("juice", 0)     // 0 instead of null`},idea:e.jsxs(e.Fragment,{children:["One line counts anything: ",e.jsx("code",{children:"map.put(w, map.getOrDefault(w, 0) + 1)"}),". Read the old count (or 0), add 1, store it back."]}),spec:{id:"xmMap",kind:"complete",title:"Count the orders",task:e.jsxs(e.Fragment,{children:[a," how many teas and how many coffees were ordered? The loop visits each word. Write the one line that adds 1 to that word's count in the map."]}),...l(d(`String orders = "tea coffee tea milk tea coffee";
HashMap<String, Integer> count = new HashMap<>();
for (String w : orders.split(" ")) {
    «count.put(w, count.getOrDefault(w, 0) + 1);»
}
System.out.println("tea " + count.get("tea"));
System.out.println("coffee " + count.get("coffee"));
System.out.println("juice " + count.get("juice"));`,"",`import java.util.HashMap;

`),S),hints:["count.getOrDefault(w, 0) is the old count, or 0 for a new word.","Store it back with 1 more: count.put(w, ... + 1);"],tests:[{expect:`tea 3
coffee 2
juice null`}],requires:[{re:/count\s*\.\s*(put|merge)\s*\(\s*w\b/,msg:"Store the new count under the word w."}]}},Unit8_1:{text:[e.jsxs(e.Fragment,{children:["Three discs sit on peg A, the biggest at the bottom. Move them all to peg C. Move one disc at a time, and never put a bigger disc on a smaller one. This is the ",e.jsx("strong",{children:"Towers of Hanoi"}),"."]}),e.jsxs(e.Fragment,{children:["It looks hard until you trust a helper. To move 3 discs from A to C: move the top 2 out of the way to B, move the big one to C, then move the 2 from B to C. And how do you move 2? ",e.jsx("strong",{children:"The same way"}),", with 1."]}),e.jsxs(e.Fragment,{children:["A method that calls itself with a smaller job is called ",e.jsx("strong",{children:"recursion"}),". It needs a ",e.jsx("strong",{children:"base case"}),", where it stops: here, 0 discs means nothing to do."]})],more:[e.jsxs(e.Fragment,{children:["With ",e.jsx("code",{children:"n"})," discs you need 2 to the power n, minus 1, moves. The old story says monks are moving 64 discs, one a second. That would take about 585 ",e.jsx("strong",{children:"thousand million"})," years."]})],idea:e.jsx(e.Fragment,{children:"Recursion: solve the smallest case yourself, and for a bigger one, let the same method do the smaller part. Each call has its own stack frame, as you saw in this lesson."}),spec:{id:"xmHanoi",kind:"complete",title:"Move the tower",task:e.jsxs(e.Fragment,{children:[a," which moves take 3 discs from A to C? ",e.jsx("code",{children:"move(n, from, to, spare)"})," moves n discs. The middle step is there. Write the call ",e.jsx("strong",{children:"before"})," it (n - 1 discs go out of the way, to the spare peg) and the call ",e.jsx("strong",{children:"after"})," it (they go from the spare peg to the target)."]}),...l(d(`move(3, "A", "C", "B");
System.out.println("Moves: " + moves);`).replace(`public class Main {
`,`public class Main {
    static int moves = 0;

    static void move(int n, String from, String to, String spare) {
        if (n == 0) {
            return;
        }
        «move(n - 1, from, spare, to);»
        System.out.println("Disc " + n + ": " + from + " to " + to);
        moves++;
        «move(n - 1, spare, to, from);»
    }

`),"// first call here","// second call here"),hints:["The first call moves n - 1 discs from `from` to `spare`, and uses `to` as its spare peg.","move(n - 1, from, spare, to);","The second one: move(n - 1, spare, to, from);"],tests:[{expect:`Disc 1: A to C
Disc 2: A to B
Disc 1: C to B
Disc 3: A to C
Disc 1: B to A
Disc 2: B to C
Disc 1: A to C
Moves: 7`}]}},Unit8_5:{text:[e.jsxs(e.Fragment,{children:["A college has one printer. If every part of the program writes ",e.jsx("code",{children:"new Printer()"}),", there will be five printers, each with its own page count. How can a class ",e.jsx("strong",{children:"refuse"})," to be made twice?"]}),e.jsxs(e.Fragment,{children:["Put together three things you know: a ",e.jsx("strong",{children:"private constructor"})," (nobody outside can use ",e.jsx("code",{children:"new"}),"), a ",e.jsx("strong",{children:"static field"})," that keeps the one object, and a ",e.jsx("strong",{children:"static method"})," that hands it out."]})],more:[e.jsxs(e.Fragment,{children:["This recipe has a name: the ",e.jsx("strong",{children:"Singleton"})," pattern. A design pattern is a well-known answer to a problem that keeps coming back. Use this one rarely: something that everybody shares is hard to test, and with threads (Module 11) this simple version needs a lock."]})],idea:e.jsx(e.Fragment,{children:`A private constructor doesn't mean "no objects". It means "only the class itself decides when an object is made".`}),spec:{id:"xmOne",kind:"complete",title:"One printer for the college",task:e.jsxs(e.Fragment,{children:[a," the office and the lab both ask for the printer. Make sure they get the ",e.jsx("strong",{children:"same"})," one, switched on only once. Write the constructor's first line so that it is private, and complete ",e.jsx("code",{children:"get()"}),": make the printer only if ",e.jsx("code",{children:"only"})," is still ",e.jsx("code",{children:"null"}),"."]}),...l(`class Printer {
    private static Printer only;
    int pages = 0;

    «private Printer() {»
        System.out.println("Printer switched on");
    }

    static Printer get() {
        «if (only == null) {
            only = new Printer();
        }
        return only;»
    }
}

${d(`Printer office = Printer.get();
Printer lab = Printer.get();
office.pages += 3;
lab.pages += 4;
System.out.println("Pages: " + office.pages);
System.out.println("Same printer? " + (office == lab));`)}`,"Printer() {","return new Printer(); // change this"),hints:["private Printer() {","if (only == null) { only = new Printer(); }","After the if: return only;"],tests:[{expect:`Printer switched on
Pages: 7
Same printer? true`}],requires:[{re:/private\s+Printer\s*\(\s*\)/,msg:"Make the constructor private."}]}},Unit9_4:{text:[e.jsx(e.Fragment,{children:"Making tea and making coffee are nearly the same: boil water, add something, pour. Only the middle step differs. If each class writes all three steps, the same lines are copied, and one day somebody pours before boiling."}),e.jsxs(e.Fragment,{children:["So let the ",e.jsx("strong",{children:"abstract parent"})," write the whole recipe in a ",e.jsx("code",{children:"final"})," method, and leave one step ",e.jsx("code",{children:"abstract"}),". The children fill in only that step. They can't change the order."]})],more:[e.jsxs(e.Fragment,{children:["This is the ",e.jsx("strong",{children:"Template Method"})," pattern. You'll meet the idea in many Java libraries: the library runs the show and calls the one method you wrote. In Module 11 you'll see it with threads: you write ",e.jsx("code",{children:"run()"}),", Java decides when to call it."]})],idea:e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"abstract"}),' says "you must fill this in". ',e.jsx("code",{children:"final"}),' says "you must not touch this". Together they make a safe template.']}),spec:{id:"xmTemplate",kind:"complete",title:"Tea and coffee from one recipe",task:e.jsxs(e.Fragment,{children:[a," print the steps for tea and then for coffee, with the recipe written only once. Write the two classes: ",e.jsx("code",{children:"Tea"})," prints ",e.jsx("code",{children:"Add tea leaves"})," and ",e.jsx("code",{children:"Coffee"})," prints ",e.jsx("code",{children:"Add coffee powder"}),"."]}),...l(`abstract class Drink {
    final void make() {
        System.out.println("Boil water");
        addFlavour();
        System.out.println("Pour into a cup");
    }

    abstract void addFlavour();
}

«class Tea extends Drink {
    void addFlavour() {
        System.out.println("Add tea leaves");
    }
}

class Coffee extends Drink {
    void addFlavour() {
        System.out.println("Add coffee powder");
    }
}»

${d(`Drink d = new Tea();
d.make();
d = new Coffee();
d.make();`)}`,"// write class Tea and class Coffee here"),hints:["class Tea extends Drink { ... }","Inside it, only one method: void addFlavour() { ... }","Coffee is the same with another message. Don't write make() again."],tests:[{expect:`Boil water
Add tea leaves
Pour into a cup
Boil water
Add coffee powder
Pour into a cup`}],requires:[{re:/class\s+Tea\s+extends\s+Drink/,msg:"Tea must extend Drink."},{re:/class\s+Coffee\s+extends\s+Drink/,msg:"Coffee must extend Drink."}]}},Unit9_5:{text:[e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"Arrays.sort"})," can sort numbers. Can it sort Students? Not by itself: it doesn't know whether to compare names, marks or roll numbers. So Java offers a contract, the interface ",e.jsx("code",{children:"Comparable"}),", with one method: ",e.jsx("code",{children:"compareTo"}),"."]})],code:{title:"What compareTo must answer",code:`a.compareTo(b)   less than 0      a comes first
                 0                equal
                 more than 0      b comes first`},more:[e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"Integer.compare(x, y)"})," gives exactly such an answer for two ints, smallest first. Swap the two to get the biggest first."]}),e.jsxs(e.Fragment,{children:["The ",e.jsx("code",{children:"<Student>"})," after Comparable says what we compare with. (You'll meet these angle brackets again as ",e.jsx("strong",{children:"generics"}),".)"]})],idea:e.jsxs(e.Fragment,{children:["The people who wrote ",e.jsx("code",{children:"Arrays.sort"})," never saw your class. It works because both sides keep the same contract. That is the real power of an interface."]}),spec:{id:"xmSort",kind:"complete",title:"Rank list in one line",task:e.jsxs(e.Fragment,{children:[a," print the students with the highest marks first. ",e.jsx("code",{children:"Arrays.sort"})," is already called. Complete ",e.jsx("code",{children:"compareTo"})," so that more marks comes first."]}),...l(`import java.util.Arrays;

class Student implements Comparable<Student> {
    String name;
    int marks;

    Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
    }

    public int compareTo(Student other) {
        return «Integer.compare(other.marks, marks)»;
    }
}

${d(`Student[] list = { new Student("Asha", 78), new Student("Ravi", 91), new Student("Meena", 85) };
Arrays.sort(list);
for (Student s : list) {
    System.out.println(s.name + " " + s.marks);
}`)}`,"0"),hints:["Integer.compare(marks, other.marks) would put the lowest first.","Swap them: Integer.compare(other.marks, marks)"],tests:[{expect:`Ravi 91
Meena 85
Asha 78`}]}},Unit10_4:{text:[e.jsxs(e.Fragment,{children:["Files, network connections and doors have one thing in common: if you open them, you must close them, even when something goes wrong in between. You could write ",e.jsx("code",{children:"close()"})," in a ",e.jsx("code",{children:"finally"}),". People forget."]}),e.jsxs(e.Fragment,{children:["Java has a ",e.jsx("code",{children:"try"})," that remembers. Open the thing in round brackets after ",e.jsx("code",{children:"try"}),", and Java closes it for you when the block ends, ",e.jsx("strong",{children:"exception or not"}),". It's called ",e.jsx("strong",{children:"try-with-resources"}),"."]})],code:{title:"The shape",code:`try (Door d = new Door()) {
    // use d
}                                  // d.close() is called here, always`},more:[e.jsxs(e.Fragment,{children:["It works with any class that signs the contract ",e.jsx("code",{children:"AutoCloseable"}),", which has one method: ",e.jsx("code",{children:"close()"}),"."]})],idea:e.jsxs(e.Fragment,{children:["Notice the order in the output: the door closes ",e.jsx("strong",{children:"before"})," the catch block runs."]}),spec:{id:"xmClose",kind:"complete",title:"Trip, but close the door",task:e.jsxs(e.Fragment,{children:[a," someone walks in and trips (a division by zero). Make sure the door still closes, without calling ",e.jsx("code",{children:"close()"})," yourself. Change the line that starts with ",e.jsx("code",{children:"try"})," so that it opens the Door in round brackets."]}),...l(`class Door implements AutoCloseable {
    Door() {
        System.out.println("Door opens");
    }

    public void close() {
        System.out.println("Door closes");
    }
}

${d(`int zero = 0;
«try (Door d = new Door()) {»
    System.out.println("Walking in");
    System.out.println(10 / zero);
} catch (ArithmeticException e) {
    System.out.println("Tripped: " + e.getMessage());
}`)}`,"try {"),hints:["Declare and create the Door between round brackets, after the word try.","try (Door d = new Door()) {"],tests:[{expect:`Door opens
Walking in
Door closes
Tripped: / by zero`}],requires:[{re:/try\s*\(/,msg:"Open the Door in the round brackets of try ( ... )."}],forbids:[{re:/\.\s*close\s*\(/,msg:"Don't call close() yourself: Java does it."}]}},Unit10_7:{text:[e.jsxs(e.Fragment,{children:[`How can a HashSet with a million words tell you in a moment whether "cat" is in it? It doesn't look at all of them. It `,e.jsx("strong",{children:"calculates where to look"}),"."]}),e.jsxs(e.Fragment,{children:["The set keeps a row of ",e.jsx("strong",{children:"buckets"}),". It takes the word's ",e.jsx("code",{children:"hashCode()"}),", and the remainder tells it which bucket the word belongs to. To find the word again, it does the same sum and looks in that one bucket."]}),e.jsxs(e.Fragment,{children:["Two different words can land in one bucket. That's a ",e.jsx("strong",{children:"collision"}),", and it is why ",e.jsx("code",{children:"equals"})," is still needed: the hash code finds the bucket, ",e.jsx("code",{children:"equals"})," finds the word inside it."]})],more:[e.jsxs(e.Fragment,{children:['"Aa" and "BB" are a famous pair: different words with exactly the same hash code, 2112. We use ',e.jsx("code",{children:"Math.floorMod"})," instead of ",e.jsx("code",{children:"%"})," because a hash code may be negative, and a bucket number may not. The real HashSet mixes the bits a little more, but the idea is this one."]})],idea:e.jsxs(e.Fragment,{children:["Same hash code does ",e.jsx("strong",{children:"not"})," mean equal. Equal ",e.jsx("strong",{children:"must"})," mean same hash code. Now you know why."]}),spec:{id:"xmBuckets",kind:"complete",title:"Which bucket?",task:e.jsxs(e.Fragment,{children:[a," in a set with 8 buckets, where does each word go? Fill in the bucket number: ",e.jsx("code",{children:"Math.floorMod"})," of the word's hash code and 8. Look for the collision."]}),...l(d(`String[] words = { "Aa", "BB", "cat", "dog" };
for (String w : words) {
    int bucket = «Math.floorMod(w.hashCode(), 8)»;
    System.out.println(w + " goes to bucket " + bucket);
}
System.out.println("Aa equals BB? " + "Aa".equals("BB"));`),"-1"),hints:["The word's hash code is w.hashCode()","Math.floorMod(w.hashCode(), 8)"],tests:[{expect:`Aa goes to bucket 0
BB goes to bucket 0
cat goes to bucket 6
dog goes to bucket 4
Aa equals BB? false`}],requires:[{re:/hashCode\s*\(\s*\)/,msg:"Use the word's own hashCode()."}]}},Unit11_2:{text:[e.jsxs(e.Fragment,{children:["Making a new thread for every small job is like hiring a new worker for every parcel and sending them home after it. Real programs keep a ",e.jsx("strong",{children:"team"})," of threads that take one job after another: a ",e.jsx("strong",{children:"thread pool"}),"."]}),e.jsxs(e.Fragment,{children:["And there is a second problem: ",e.jsx("code",{children:"run()"})," returns nothing. A ",e.jsx("code",{children:"Callable"})," is a job that ",e.jsx("strong",{children:"gives back an answer"}),". When you hand it to the team you get a ",e.jsx("code",{children:"Future"}),", a receipt for an answer that isn't ready yet. ",e.jsx("code",{children:"get()"})," waits for it."]})],code:{title:"Runnable and Callable",code:`Runnable:           void run()       no answer
Callable<Integer>:  Integer call()   gives an Integer back`},idea:e.jsxs(e.Fragment,{children:["You say ",e.jsx("strong",{children:"what"})," has to be done; the ExecutorService decides ",e.jsx("strong",{children:"which thread"})," does it. Always ",e.jsx("code",{children:"shutdown()"})," the team at the end, or the program never stops."]}),spec:{id:"xmPool",kind:"complete",title:"Two workers, one sum",task:e.jsxs(e.Fragment,{children:[a," add the numbers from 1 to 100 with a team of two threads: one adds 1 to 50, the other 51 to 100. The first job is handed in. Hand in the second, then add the two answers with ",e.jsx("code",{children:"get()"}),"."]}),...l(`import java.util.concurrent.Callable;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

class SumJob implements Callable<Integer> {
    int from;
    int to;

    SumJob(int from, int to) {
        this.from = from;
        this.to = to;
    }

    public Integer call() {
        int sum = 0;
        for (int i = from; i <= to; i++) {
            sum += i;
        }
        return sum;
    }
}

${d(`ExecutorService team = Executors.newFixedThreadPool(2);
Future<Integer> first = team.submit(new SumJob(1, 50));
«Future<Integer> second = team.submit(new SumJob(51, 100));
int total = first.get() + second.get();»
System.out.println("Total: " + total);
team.shutdown();`).replace("String[] args)","String[] args) throws Exception")}`,"int total = 0; // hand in the second job, then add both answers"),hints:["Future<Integer> second = team.submit(new SumJob(51, 100));","int total = first.get() + second.get();"],tests:[{expect:"Total: 5050"}],requires:[{re:/second\s*\.\s*get\s*\(/,msg:"Get the second answer from its receipt: second.get()"}]}},Unit11_4:{text:[e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"synchronized"}),` makes threads queue up. For one small counter that's a lot of waiting. Processors have a faster trick: a single instruction that says "`,e.jsx("strong",{children:"if"})," the value is still 7, make it 8, ",e.jsx("strong",{children:"otherwise"}),` tell me I'm late". It's called `,e.jsx("strong",{children:"compare-and-set"}),"."]}),e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"AtomicInteger"})," is an int in a box that uses this trick. If another thread was quicker, it reads the new value and tries again. No lock and no queue."]})],code:{title:"AtomicInteger",code:`AtomicInteger n = new AtomicInteger(0);
n.incrementAndGet();      // n++ that no thread can interrupt
n.addAndGet(5);           // n += 5
n.get();                  // read it: 6`},idea:e.jsxs(e.Fragment,{children:["For one number shared by many threads, use an ",e.jsx("code",{children:"AtomicInteger"}),". When two or more values must change ",e.jsx("strong",{children:"together"}),", you still need a lock."]}),spec:{id:"xmAtomic",kind:"complete",title:"Visitors at two gates",task:e.jsxs(e.Fragment,{children:[a," two gates let in 1000 visitors each and share one counter. Is the total always 2000? Write the line in ",e.jsx("code",{children:"run()"})," that adds 1 to the AtomicInteger, with no ",e.jsx("code",{children:"synchronized"})," anywhere."]}),...l(`import java.util.concurrent.atomic.AtomicInteger;

class Gate extends Thread {
    static AtomicInteger visitors = new AtomicInteger(0);

    public void run() {
        for (int i = 0; i < 1000; i++) {
            «visitors.incrementAndGet();»
        }
    }
}

${d(`Gate north = new Gate();
Gate south = new Gate();
north.start();
south.start();
north.join();
south.join();
System.out.println("Visitors: " + Gate.visitors.get());`).replace("String[] args)","String[] args) throws InterruptedException")}`,S),hints:["The counter is called visitors, and the method means: increment, and get the new value.","visitors.incrementAndGet();"],tests:[{expect:"Visitors: 2000"}],requires:[{re:/visitors\s*\.\s*(incrementAndGet|getAndIncrement|addAndGet|getAndAdd)\s*\(/,msg:"Use the AtomicInteger's own method to add 1."}],forbids:[{re:/synchronized/,msg:"No lock this time: AtomicInteger doesn't need one."}]}},Unit12_4:{text:[e.jsxs(e.Fragment,{children:["Programmers write small methods that test their code, and a tool called ",e.jsx("strong",{children:"JUnit"})," runs them all. JUnit was written long before your class existed. How does it know which methods to run? You stick a label on them: ",e.jsx("code",{children:"@Test"}),"."]}),e.jsxs(e.Fragment,{children:["Such a label is an ",e.jsx("strong",{children:"annotation"}),". You have used one already: ",e.jsx("code",{children:"@Override"}),". You can make your own with ",e.jsx("code",{children:"@interface"}),", and reflection can ask any method whether it carries the label."]})],code:{title:"A label, and the question about it",code:`@Retention(RetentionPolicy.RUNTIME)   // keep the label while the program runs
@interface Test {
}

m.isAnnotationPresent(Test.class)     // does this method carry @Test?`},idea:e.jsxs(e.Fragment,{children:["An annotation does nothing by itself. It is a note stuck on your code, and some program reads the note by ",e.jsx("strong",{children:"reflection"}),". JUnit, Spring and Android all work this way."]}),spec:{id:"xmTester",kind:"complete",title:"Find the tests and run them",task:e.jsxs(e.Fragment,{children:[a," which of the methods marked ",e.jsx("code",{children:"@Test"})," pass, and which fail? A test fails when it throws an exception. Fill in two places: ask whether the method ",e.jsx("code",{children:"m"})," is marked, and call it on the object ",e.jsx("code",{children:"tests"}),"."]}),...l(`import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.reflect.Method;

@Retention(RetentionPolicy.RUNTIME)
@interface Test {
}

class MathTests {
    @Test
    public void addWorks() {
        check(2 + 3 == 5);
    }

    @Test
    public void halfIsRoundedDown() {
        check(Math.round(2.5) == 2);
    }

    @Test
    public void largerIsFound() {
        check(Math.max(4, 9) == 9);
    }

    public void notATest() {
        System.out.println("Nobody should call me");
    }

    static void check(boolean ok) {
        if (!ok) {
            throw new RuntimeException("wrong answer");
        }
    }
}

${d(`MathTests tests = new MathTests();
int passed = 0;
int failed = 0;
for (Method m : MathTests.class.getDeclaredMethods()) {
    if («m.isAnnotationPresent(Test.class)») {
        try {
            «m.invoke(tests);»
            passed++;
        } catch (Exception e) {
            failed++;
            System.out.println("Failed: " + m.getName());
        }
    }
}
System.out.println("Passed: " + passed);
System.out.println("Failed: " + failed);`)}`,"false","// call m on the object tests"),hints:["m.isAnnotationPresent(Test.class) is true or false: put it in the if in place of false.","m.invoke(tests);"],tests:[{expect:`Failed: halfIsRoundedDown
Passed: 2
Failed: 1`}],requires:[{re:/isAnnotationPresent\s*\(\s*Test\s*\.\s*class\s*\)/,msg:"Ask the method for its label: m.isAnnotationPresent(Test.class)"},{re:/\.\s*invoke\s*\(/,msg:"Call the method with invoke."}]}},Unit12_5:{text:[e.jsx(e.Fragment,{children:"In Lesson 12.3 a deep copy needed one line for every inner object. With ten classes inside one another, that is a lot of lines, and forgetting one gives a bug that is hard to find."}),e.jsxs(e.Fragment,{children:["Serialization already walks through an object and everything inside it. So freeze the object and thaw it at once: the thawed one is a complete, separate copy. No file is needed. A ",e.jsx("code",{children:"ByteArrayOutputStream"})," keeps the bytes ",e.jsx("strong",{children:"in memory"}),"."]})],code:{title:"Streams that end in memory",code:`ByteArrayOutputStream box = new ByteArrayOutputStream();
// ... an ObjectOutputStream writes into box ...
byte[] frozen = box.toByteArray();
new ByteArrayInputStream(frozen)     // read from those bytes`},idea:e.jsxs(e.Fragment,{children:["One generic method can deep-copy ",e.jsx("strong",{children:"any"})," Serializable object. It's slower than ",e.jsx("code",{children:"clone()"}),", and transient fields are lost on the way. That is the price."]}),spec:{id:"xmFreeze",kind:"complete",title:"Copy anything, all the way down",task:e.jsxs(e.Fragment,{children:[a," a team has a captain inside it. If you copy the team with one general method, does the copy get a captain of its own? The object is frozen for you. Thaw it: read the object from ",e.jsx("code",{children:"in"})," and return it as a ",e.jsx("code",{children:"T"}),"."]}),...l(`import java.io.*;

class Player implements Serializable {
    String name;

    Player(String name) {
        this.name = name;
    }
}

class Team implements Serializable {
    String city;
    Player captain;

    Team(String city, Player captain) {
        this.city = city;
        this.captain = captain;
    }
}

public class Main {
    @SuppressWarnings("unchecked")
    static <T extends Serializable> T deepCopy(T original) throws Exception {
        ByteArrayOutputStream box = new ByteArrayOutputStream();
        try (ObjectOutputStream out = new ObjectOutputStream(box)) {
            out.writeObject(original);
        }
        byte[] frozen = box.toByteArray();
        try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(frozen))) {
            «return (T) in.readObject();»
        }
    }

    public static void main(String[] args) throws Exception {
        Team a = new Team("Chennai", new Player("Asha"));
        Team b = deepCopy(a);
        a.captain.name = "Ravi";
        System.out.println("a: " + a.captain.name);
        System.out.println("b: " + b.captain.name);
        System.out.println(a.captain == b.captain);
    }
}`,"return original; // thaw a new one instead"),hints:["readObject() gives an Object, and the method promises a T: a cast is needed.","return (T) in.readObject();"],tests:[{expect:`a: Ravi
b: Asha
false`}],requires:[{re:/\.\s*readObject\s*\(/,msg:"Read the copy from the frozen bytes: in.readObject()"}]}},Unit13_4:{text:[e.jsx(e.Fragment,{children:"The wheel in our flag, the Ashoka Chakra, has 24 spokes. You could work out 24 end points on paper. Or you could let a loop do it, because each spoke is the one before it, turned a little: 360 / 24 = 15 degrees."}),e.jsxs(e.Fragment,{children:["Where does a spoke of length 90 end, if it points in the direction ",e.jsx("em",{children:"angle"}),"? School maths knows: go ",e.jsx("code",{children:"90 * cos(angle)"})," to the right and ",e.jsx("code",{children:"90 * sin(angle)"})," down, starting at the centre. Java's ",e.jsx("code",{children:"Math.cos"})," and ",e.jsx("code",{children:"Math.sin"})," want the angle in radians, so ",e.jsx("code",{children:"Math.toRadians"})," comes first."]})],code:{title:"One end point, for 30 degrees",code:`double angle = Math.toRadians(30);
int x = 120 + (int) Math.round(90 * Math.cos(angle));   // 198
int y = 120 + (int) Math.round(90 * Math.sin(angle));   // 165`},idea:e.jsx(e.Fragment,{children:"Cos gives the sideways part of a direction, sin the part up or down. Clock hands, loading circles and the turning wheels in games all use these two lines."}),spec:{id:"xmChakra",kind:"complete",gui:!0,title:"The wheel of the flag",task:e.jsxs(e.Fragment,{children:[a," how do you draw 24 spokes without writing 24 lines? The circle is there, and so is the loop. Work out the end point of spoke ",e.jsx("code",{children:"i"})," and draw the line from the centre (120, 120) to it."]}),...l(`import java.awt.*;
import javax.swing.*;

public class Main extends JPanel {
    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.WHITE);
        g.fillRect(0, 0, 240, 240);
        g.setColor(new Color(0, 0, 128));
        g.drawOval(30, 30, 180, 180);
        for (int i = 0; i < 24; i++) {
            double angle = Math.toRadians(i * 15);
            «int x = 120 + (int) Math.round(90 * Math.cos(angle));
            int y = 120 + (int) Math.round(90 * Math.sin(angle));
            g.drawLine(120, 120, x, y);»
        }
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Ashoka Chakra");
        frame.add(new Main());
        frame.setSize(256, 280);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,S),picture:e.jsx(re,{title:"Ashoka Chakra",width:180,height:180,children:e.jsxs("svg",{width:"180",height:"180",viewBox:"0 0 240 240",children:[e.jsx("rect",{width:"240",height:"240",fill:"#fff"}),e.jsxs("g",{stroke:"#000080",fill:"none",children:[e.jsx("circle",{cx:"120",cy:"120",r:"90"}),Array.from({length:24},(n,o)=>e.jsx("line",{x1:"120",y1:"120",x2:120+90*Math.cos(o*Math.PI/12),y2:120+90*Math.sin(o*Math.PI/12)},o))]})]})}),hints:["Look at the example above the program: only the 30 has become i * 15, and that is already in angle.","int x = 120 + (int) Math.round(90 * Math.cos(angle));  The same with sin for y.","g.drawLine(120, 120, x, y);"],tests:[{label:"The checker counts the spokes",look:`javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
java.awt.image.BufferedImage m = FhT.shot(p);
int spokes = 0, gaps = 0;
for (int i = 0; i < 48; i++) {
double a = Math.toRadians(i * 7.5);
int cx = 120 + (int) Math.round(65 * Math.cos(a)), cy = 120 + (int) Math.round(65 * Math.sin(a));
boolean ink = false;
for (int dx = -1; dx <= 1; dx++) for (int dy = -1; dy <= 1; dy++) if ((m.getRGB(cx + dx, cy + dy) & 0xffffff) != 0xffffff) ink = true;
if (i % 2 == 0 && ink) spokes++;
if (i % 2 == 1 && !ink) gaps++;
}
System.out.println("Spokes: " + spokes);
System.out.println("Gaps between them: " + gaps);`,expect:`Spokes: 24
Gaps between them: 24`}]}},Unit13_7:{text:[e.jsx(e.Fragment,{children:"So far your pictures wait for the user. A game doesn't: the ball flies on, even if nobody touches anything. A film works like this too. It shows a new picture many times a second, each a little different."}),e.jsxs(e.Fragment,{children:["Swing has a clock for it, ",e.jsx("code",{children:"javax.swing.Timer"}),". You give it a number of milliseconds and a listener. After ",e.jsx("code",{children:"start()"})," it calls ",e.jsx("code",{children:"actionPerformed"})," again and again, as if somebody clicked a button 50 times a second."]})],code:{title:"A clock that clicks for you",code:`Timer timer = new Timer(20, this);   // every 20 milliseconds
timer.start();                       // calls actionPerformed`},idea:e.jsxs(e.Fragment,{children:["Move a little, call ",e.jsx("code",{children:"repaint()"}),", wait, and again: every animation is this loop. Never write it with ",e.jsx("code",{children:"while (true)"})," inside a listener. The window would freeze, because the same thread also paints."]}),spec:{id:"xmBall",kind:"complete",gui:!0,title:"The bouncing ball",task:e.jsxs(e.Fragment,{children:[a," a ball flies to the right and then leaves the window for ever. How do you make it turn round at both walls? Its ",e.jsx("code",{children:"x"})," must stay between 0 and 250. A ",e.jsx("code",{children:"step"})," of 5 moves it to the right, and -5 to the left."]}),...l(`import java.awt.*;
import java.awt.event.*;
import javax.swing.*;
import javax.swing.Timer;

public class Main extends JPanel implements ActionListener {
    int x = 0;
    int step = 5;
    Timer timer = new Timer(20, this);

    public Main() {
        timer.start();
    }

    public void actionPerformed(ActionEvent e) {
        x = x + step;
        «if (x <= 0 || x >= 250) {
            step = -step;
        }»
        repaint();
    }

    public void paintComponent(Graphics g) {
        super.paintComponent(g);
        g.setColor(Color.RED);
        g.fillOval(x, 50, 30, 30);
    }

    public static void main(String[] args) {
        JFrame frame = new JFrame("Bouncing Ball");
        frame.add(new Main());
        frame.setSize(296, 180);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setVisible(true);
    }
}`,"// at a wall: turn step round"),picture:e.jsx(re,{title:"Bouncing Ball",width:250,height:90,children:e.jsxs("svg",{width:"250",height:"90",children:[e.jsx("circle",{cx:"140",cy:"45",r:"13",fill:"#f00"}),e.jsx("path",{d:"M165 45 h55 m-8 -6 l8 6 l-8 6",stroke:"#7a8a99",fill:"none",strokeWidth:"2"})]})}),hints:["The right wall is reached when x >= 250, the left one when x <= 0.","Turning round means the opposite sign: step = -step;","if (x <= 0 || x >= 250) { step = -step; }"],tests:[{label:"The checker follows the ball for 300 steps",look:`Main p = FhT.find(f, Main.class, 1);
System.out.println("Timer running: " + p.timer.isRunning());
p.timer.stop();
p.x = 0;
p.step = 5;
int low = 0, high = 0, turns = 0;
for (int i = 0; i < 300; i++) {
int before = p.step;
p.actionPerformed(null);
if (p.step != before) turns++;
low = Math.min(low, p.x);
high = Math.max(high, p.x);
}
System.out.println("Leftmost: " + low + ", rightmost: " + high);
System.out.println("Turned round: " + turns + " times");`,expect:`Timer running: true
Leftmost: 0, rightmost: 250
Turned round: 6 times`}]}},Unit14_3:{text:[e.jsxs(e.Fragment,{children:["Your browser keeps the pictures of the last pages, so that they needn't be loaded again. But its memory is limited. When it is full, something must go. What? The thing that nobody has used for the ",e.jsx("strong",{children:"longest time"}),"."]}),e.jsxs(e.Fragment,{children:["This is called an ",e.jsx("strong",{children:"LRU cache"})," (least recently used). Big companies love to ask for it in interviews. In Java it takes ten lines, because ",e.jsx("code",{children:"LinkedHashMap"})," can do nearly everything already."]})],code:{title:"Two secrets of LinkedHashMap",code:`super(16, 0.75f, true);    // true: a key that is used moves to the end
removeEldestEntry(...)     // asked after every put: shall the oldest one go?`},more:[e.jsxs(e.Fragment,{children:["16 and 0.75 are the usual numbers for the size of the hash table and for how full it may get before it grows. Only the ",e.jsx("code",{children:"true"})," is special here."]})],idea:e.jsx(e.Fragment,{children:"You didn't write a cache. You took a class that was almost one, and overrode the single method in which it differs. That is what inheritance is good at."}),spec:{id:"xmRecent",kind:"complete",title:"Only the last three",task:e.jsxs(e.Fragment,{children:[a," which three pages are still in memory after A, B, C, a second look at A, and then D? There is room for three. Complete ",e.jsx("code",{children:"removeEldestEntry"}),": the oldest one must go when there are more pairs than ",e.jsx("code",{children:"room"}),"."]}),...l(`import java.util.LinkedHashMap;
import java.util.Map;

class Recent<K, V> extends LinkedHashMap<K, V> {
    private int room;

    Recent(int room) {
        super(16, 0.75f, true);
        this.room = room;
    }

    protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {
        return «size() > room»;
    }
}

${d(`Recent<String, String> pages = new Recent<>(3);
pages.put("A", "news");
pages.put("B", "music");
pages.put("C", "maps");
pages.get("A");
pages.put("D", "mail");
System.out.println(pages.keySet());
System.out.println("B is still there: " + pages.containsKey("B"));`)}`,"false"),hints:["The class is a map itself, so it can ask for its own size().","return size() > room;"],tests:[{expect:`[C, A, D]
B is still there: false`}],requires:[{re:/size\s*\(\s*\)/,msg:"Compare size() with room."}]}},Unit14_5:{text:[e.jsxs(e.Fragment,{children:["Remove inside a for-each loop, and you get a ConcurrentModificationException. Always? ",e.jsx("strong",{children:"No."})," And that makes this bug so nasty: a test with the wrong numbers finds nothing."]}),e.jsxs(e.Fragment,{children:["Look at the two questions that the hidden iterator asks. ",e.jsx("code",{children:"hasNext()"}),' only compares its position with the size of the list. The check "was the list changed?" is made in ',e.jsx("code",{children:"next()"}),"."]})],code:{title:"Inside ArrayList, made simple",code:`boolean hasNext() { return position != size; }

E next() {
    if (somebody changed the list) throw new ConcurrentModificationException();
    ...
}`},more:[e.jsx(e.Fragment,{children:`Java's documentation says it plainly: this exception is thrown on a "best-effort basis". It is there to help you find bugs. A program must never rely on it.`})],idea:e.jsx(e.Fragment,{children:`"It ran without an error" doesn't mean "it is right". Here one item was never looked at, and nobody was told.`}),spec:{id:"xmEscape",kind:"predict",title:"Who was never asked?",task:e.jsxs(e.Fragment,{children:[a," the loop prints each number and removes 20. After that the position is 2, and the size is 2 as well. What does ",e.jsx("code",{children:"hasNext()"})," say now? What are the three lines?"]}),code:d(`List<Integer> list = new ArrayList<>(List.of(10, 20, 30));
for (Integer x : list) {
    System.out.println("I see " + x);
    if (x == 20) {
        list.remove(x);
    }
}
System.out.println(list);`,"",`import java.util.ArrayList;
import java.util.List;

`),solution:`I see 10
I see 20
[10, 30]`,hints:["10 and 20 were visited, so the position is 2.","hasNext() asks: is 2 different from the size 2? No. The loop ends, and next() with its check is never called."]}},Unit15_2:{text:[e.jsxs(e.Fragment,{children:["An enum constant can carry a number. Can it also carry ",e.jsx("strong",{children:"behaviour"}),"? PLUS should add, TIMES should multiply. A switch would do it, but then the rule stands far away from the constant."]}),e.jsxs(e.Fragment,{children:["Java lets each constant have a body of its own. The enum declares an ",e.jsx("code",{children:"abstract"})," method, and every constant ",e.jsx("strong",{children:"must"})," write it. Forget one, and the program doesn't compile."]})],code:{title:"A constant with a body",code:`PLUS("+") {
    int run(int a, int b) { return a + b; }
},`},idea:e.jsx(e.Fragment,{children:"Add a new operation, and the compiler reminds you of everything it needs. With a switch you would have to remember it yourself."}),spec:{id:"xmOps",kind:"complete",title:"A calculator in an enum",task:e.jsxs(e.Fragment,{children:[a," what do 7 and 3 give with every operation? PLUS and MINUS are ready. Write the bodies of TIMES and REST, the remainder of a division. The loop finds the new constants by itself."]}),...l(`enum Op {
    PLUS("+") {
        int run(int a, int b) {
            return a + b;
        }
    },
    MINUS("-") {
        int run(int a, int b) {
            return a - b;
        }
    },
    TIMES("*") {
        int run(int a, int b) {
            return «a * b»;
        }
    },
    REST("%") {
        int run(int a, int b) {
            return «a % b»;
        }
    };

    private final String sign;

    Op(String sign) {
        this.sign = sign;
    }

    String sign() {
        return sign;
    }

    abstract int run(int a, int b);
}

${d(`for (Op op : Op.values()) {
    System.out.println("7 " + op.sign() + " 3 = " + op.run(7, 3));
}`)}`,"0"),hints:["TIMES multiplies: return a * b;","The remainder of a division is a % b."],tests:[{expect:`7 + 3 = 10
7 - 3 = 4
7 * 3 = 21
7 % 3 = 1`}]}},Unit15_6:{text:[e.jsxs(e.Fragment,{children:["A stream needs no list. ",e.jsx("code",{children:"Stream.iterate(1, x -> x * 2)"})," begins with 1 and doubles it, for ever: 1, 2, 4, 8... It is ",e.jsx("strong",{children:"endless"}),", and still the program doesn't hang. Streams are lazy: each number is made only when somebody asks for it."]}),e.jsx(e.Fragment,{children:"Now take a sheet of paper, 0.1 mm thick, and fold it in the middle. It is 0.2 mm thick, then 0.4 mm. How often must you fold it until it reaches the Moon, 384400 km away?"})],code:{title:"Two ways to stop an endless stream",code:`.limit(10)                     // after ten numbers
.takeWhile(x -> x < 1000)      // as soon as one is not below 1000`},more:[e.jsx(e.Fragment,{children:"In real life you will hardly get past seven folds. In 2002 the American school student Britney Gallivan folded a very long roll of paper twelve times, and worked out a formula for how much paper that takes."})],idea:e.jsx(e.Fragment,{children:"Doubling looks harmless and then explodes. It is the same reason why binary search needs only 20 looks for a million items, read backwards."}),spec:{id:"xmMoon",kind:"complete",title:"How many folds to the Moon?",task:e.jsxs(e.Fragment,{children:[a," how many times must you fold? In units of 0.1 mm, the paper is 1 thick and the Moon is 3844000000000 away. Start an endless stream at ",e.jsx("code",{children:"1L"})," that doubles, take the numbers while they are smaller than ",e.jsx("code",{children:"moon"}),", and count them."]}),...l(d(`long moon = 3844000000000L;
long folds = «Stream.iterate(1L, x -> x * 2).takeWhile(x -> x < moon).count()»;
System.out.println("Folds to the Moon: " + folds);`,"",`import java.util.stream.Stream;

`),"0"),hints:["The endless part: Stream.iterate(1L, x -> x * 2)","Then .takeWhile(x -> x < moon) and .count()"],tests:[{expect:"Folds to the Moon: 42"}],requires:[{re:/Stream\s*\.\s*iterate\s*\(/,msg:"Make the numbers with Stream.iterate."}]}}},Pe={Unit1_1:{page:3,title:"Stray writes are still with us",body:e.jsx(e.Fragment,{children:"This is not only a story from the 1990s. Microsoft, and the team behind the Chrome browser, have each reported that about 70% of their serious security bugs came from memory mistakes in C and C++. It's one reason why so much new software is written in languages that check memory for you."})},Unit1_2:{page:2,title:"Java borrowed its best ideas",body:e.jsx(e.Fragment,{children:"Very little in Java was brand new. Its look comes from C and C++, automatic memory clean-up goes back to Lisp around 1959, and running code for an imaginary machine was done by UCSD Pascal in the 1970s. Java's gift was putting them together at the right moment."})},Unit1_4:{page:3,title:"The court case about Java",body:e.jsx(e.Fragment,{children:"When Google built Android it rewrote Java's library but kept the same method names and headers. Oracle sued, and the case ran for over ten years. In 2021 the US Supreme Court decided for Google: its copying of those headers was fair use."})},Unit1_5:{page:3,title:"Most objects die young",body:e.jsx(e.Fragment,{children:"Garbage collectors are built on one observation: most objects are used for a moment and then never again. So the JVM keeps new objects in a small area and cleans it often and quickly. The few that survive move to an area that is checked less often."})},Unit2_2:{page:1,title:"Who compiles the compiler?",body:e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"javac"})," is itself written in Java. So how was the first one compiled? With a compiler written in another language. After that, each version can compile the next one. This is called ",e.jsx("strong",{children:"bootstrapping"}),", and most languages have done it."]})},Unit2_3:{page:2,title:"Switch the JIT off and feel it",body:e.jsxs(e.Fragment,{children:["On your own computer, run a program with a long loop as ",e.jsx("code",{children:"java -Xint Main"}),". The JVM then only interprets and never compiles the busy parts. Compare the time with plain ",e.jsx("code",{children:"java Main"}),": the difference is the JIT's work."]})},Unit2_5:{page:2,title:"Try tomorrow's Java",body:e.jsxs(e.Fragment,{children:["New language features often arrive first as a ",e.jsx("strong",{children:"preview"}),". They are in the JDK but switched off, and you turn them on with ",e.jsx("code",{children:"--enable-preview"}),". Programmers try them and complain, and the feature may still change before it becomes final."]})},Unit3_1:{page:2,title:"Classes were born in Norway",body:e.jsxs(e.Fragment,{children:["Classes and objects are older than Java, and older than C. They first appeared in ",e.jsx("strong",{children:"Simula"}),", made in the 1960s in Oslo by Ole-Johan Dahl and Kristen Nygaard. They wanted to simulate real things, such as ships in a harbour, so they gave each thing its own data and actions."]})},Unit3_2:{page:4,title:"What the inventor of the name meant",body:e.jsxs(e.Fragment,{children:['Alan Kay, who coined the term "object-oriented", later said he was sorry he chose the word "objects", because the big idea is ',e.jsx("strong",{children:"messages"}),". Objects send each other requests, and each one decides how to answer. Polymorphism is exactly that."]})},Unit4_1:{page:3,title:"The video that outgrew an int",body:e.jsxs(e.Fragment,{children:['In 2014 the video "Gangnam Style" came close to 2,147,483,647 views on YouTube, the largest value an ',e.jsx("code",{children:"int"})," can hold. YouTube had stored its view counts in 32 bits, and moved to 64 bits, the size of Java's ",e.jsx("code",{children:"long"}),"."]})},Unit4_3:{page:4,title:"A variable name in Tamil?",body:e.jsx(e.Fragment,{children:"Java allows it. Names may use letters from almost any language, so a variable written in Tamil or Hindi compiles. Teams still agree on English names, so that everyone can read and type them."})},Unit4_4:{page:3,title:"Why do local variables get no default?",body:e.jsx(e.Fragment,{children:"Java could have given them 0 as well. The designers chose not to: a local variable you forgot to set is nearly always a mistake, and the compiler can prove it by following every path through the method. For fields it can't, because it doesn't know which method will be called first."})},Unit4_5:{page:2,title:"What exactly does final lock?",body:e.jsxs(e.Fragment,{children:["For an object, ",e.jsx("code",{children:"final"})," locks the ",e.jsx("strong",{children:"variable"}),", not the object. With ",e.jsx("code",{children:"final Student s = new Student();"})," you can't make ",e.jsx("code",{children:"s"})," point to another student, but ",e.jsx("code",{children:"s.marks = 90;"})," still works."]})},Unit5_1:{page:2,title:"The remainder of a negative number",body:e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"-7 % 3"})," is ",e.jsx("code",{children:"-1"})," in Java, because the result takes the sign of the first number. In Python the same sum gives 2. When you need an answer that is never negative (days of the week, positions in a circle), use ",e.jsx("code",{children:"Math.floorMod(-7, 3)"}),", which gives 2."]})},Unit5_2:{page:3,title:"An interview favourite: i = i++",body:e.jsxs(e.Fragment,{children:["With ",e.jsx("code",{children:"int i = 5; i = i++;"})," what is ",e.jsx("code",{children:"i"}),"? Still 5. Java first remembers the old value 5, then makes ",e.jsx("code",{children:"i"})," 6, and finally stores the remembered 5 back in ",e.jsx("code",{children:"i"}),". Never write this in real code; just write ",e.jsx("code",{children:"i++"}),"."]})},Unit5_3:{page:2,title:"De Morgan's trick",body:e.jsxs(e.Fragment,{children:['"Not (rich and famous)" means "not rich ',e.jsx("strong",{children:"or"}),' not famous". In Java, ',e.jsx("code",{children:"!(a && b)"})," is the same as ",e.jsx("code",{children:"!a || !b"}),", and ",e.jsx("code",{children:"!(a || b)"})," is the same as ",e.jsx("code",{children:"!a && !b"}),". Use it to turn a confusing condition into a clear one."]})},Unit5_5:{page:3,title:"Precedence is not the order of work",body:e.jsxs(e.Fragment,{children:["In ",e.jsx("code",{children:"a() + b() * c()"}),", which method runs first? ",e.jsx("code",{children:"a()"}),". Java always works out the operands from left to right. Precedence only decides how the results are joined: ",e.jsx("code",{children:"*"})," before ",e.jsx("code",{children:"+"}),". In C, the order of the calls isn't even fixed."]})},Unit6_1:{page:3,title:"Whose else is it?",body:e.jsxs(e.Fragment,{children:["Without braces, in ",e.jsx("code",{children:"if (a) if (b) x(); else y();"})," the ",e.jsx("code",{children:"else"})," belongs to the ",e.jsx("strong",{children:"nearest"})," ",e.jsx("code",{children:"if"}),", the one with ",e.jsx("code",{children:"b"}),", however you indent it. It's called the ",e.jsx("strong",{children:"dangling else"}),". Always writing braces makes the problem disappear."]})},Unit6_2:{page:1,title:"Why a switch can be fast",body:e.jsxs(e.Fragment,{children:["An else-if ladder checks one condition after another. For a ",e.jsx("code",{children:"switch"})," on numbers that lie close together, ",e.jsx("code",{children:"javac"})," builds a ",e.jsx("strong",{children:"jump table"}),": the value itself says where to go. So the 50th case is reached as quickly as the first."]})},Unit6_3:{page:2,title:"Loops that never end, on purpose",body:e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"for (;;)"})," and ",e.jsx("code",{children:"while (true)"})," are both endless, and not always a bug. A web server, a game and the ATM at your bank all run a loop like this: wait for something to happen, deal with it, wait again."]})},Unit6_5:{page:3,title:"The biggest prime anyone has found",body:e.jsxs(e.Fragment,{children:["There is no largest prime; Euclid proved that long ago. The largest one ",e.jsx("strong",{children:"known"})," at the end of 2024 was 2 to the power 136279841, minus 1. It has more than 41 million digits, and was found by volunteers running a program on many computers."]})},UnitCT1_1:{page:1,title:"The boy who didn't need a loop",body:e.jsxs(e.Fragment,{children:["The story goes that a teacher told the class to add the numbers 1 to 100, hoping for some peace. Young Gauss answered at once: 1 + 100, 2 + 99, 3 + 98 ... that's 50 pairs of 101, so 5050. In Java: ",e.jsx("code",{children:"n * (n + 1) / 2"}),". Before you write a loop, ask whether a formula exists."]})},UnitCT1_4:{page:1,title:"Primes guard your bank account",body:e.jsx(e.Fragment,{children:"Multiplying two primes of 300 digits takes a computer a moment. Getting the two primes back from the answer would take ordinary computers longer than anyone can wait. RSA, one of the methods that keep internet traffic secret, is built on this one-way street."})},Unit7_0:{page:3,title:"What contest programmers use",body:e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"Scanner"})," is friendly but slow, because it studies every word it reads. When a million numbers have to be read, programmers use ",e.jsx("code",{children:"BufferedReader"}),", which takes a whole line at a time, and turn the text into numbers themselves with ",e.jsx("code",{children:"Integer.parseInt"}),"."]})},Unit7_1:{page:2,title:"Why does counting start at 0?",body:e.jsxs(e.Fragment,{children:["An index isn't really a position. It's a ",e.jsx("strong",{children:"distance"})," from the start. The first box is 0 steps away, the next one 1 step. So Java finds box ",e.jsx("code",{children:"i"})," with one small sum: start + i x size of a box. That's why ",e.jsx("code",{children:"marks[3]"})," is as quick to reach as ",e.jsx("code",{children:"marks[3000]"}),"."]})},Unit7_4:{page:3,title:"Row by row is faster",body:e.jsx(e.Fragment,{children:"For a very large grid, walking row by row can be several times faster than column by column, though both visit the same cells. The processor fetches neighbouring boxes together. Along a row the next box has already arrived; down a column, each step lands in a different array."})},Unit7_5:{page:1,title:"Matrices draw your games",body:e.jsx(e.Fragment,{children:"Each time a 3-D game turns the camera, every point of the scene is multiplied by a small 4 x 4 matrix, many times a second. Graphics cards were built to do this quickly. The same skill turned out to be what AI needs, which is why AI runs on graphics cards."})},UnitTK_1:{page:3,title:"parseInt speaks other number systems",body:e.jsxs(e.Fragment,{children:[e.jsx("code",{children:'Integer.parseInt("101", 2)'})," reads the text as binary and gives 5. ",e.jsx("code",{children:'Integer.parseInt("ff", 16)'})," reads hexadecimal and gives 255. The other way round, ",e.jsx("code",{children:"Integer.toBinaryString(5)"})," gives ",e.jsx("code",{children:'"101"'}),"."]})},UnitTK_3:{page:3,title:"Rounding that is fair",body:e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"Math.round"})," always sends a half upwards: 2.5 becomes 3. Over thousands of bills, those halves add up in one direction. ",e.jsx("code",{children:"Math.rint"})," sends a half to the nearest ",e.jsx("strong",{children:"even"})," number: 2.5 becomes 2.0 and 3.5 becomes 4.0, so the errors cancel out. It's often called banker's rounding."]})},UnitTK_4:{page:1,title:"When 0.1 cost lives",body:e.jsx(e.Fragment,{children:"In 1991 a Patriot missile defence system counted time in tenths of a second, and 0.1 can't be stored exactly in binary. After about 100 hours its clock was wrong by a third of a second. It failed to stop an incoming missile, and 28 soldiers died. Tiny errors matter when they add up."})},Unit8_2:{page:2,title:"Where does a dead variable go?",body:e.jsx(e.Fragment,{children:"When a block ends, nobody wipes its variables. The compiler just gives their place in the stack frame to the next variable that needs one. That's also why Java won't let you read a local variable before you set it: something old may still be lying there."})},Unit8_3:{page:4,title:"What runs before the constructor's first line?",body:e.jsxs(e.Fragment,{children:["If you write ",e.jsx("code",{children:"int marks = 50;"})," as a field, that 50 is stored ",e.jsx("strong",{children:"before"})," the first line of the constructor's body runs. So the constructor always has the last word: whatever it sets replaces the 50."]})},Unit8_4:{page:2,title:"Private from whom?",body:e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"private"})," means private to the ",e.jsx("strong",{children:"class"}),", not to one object. Inside ",e.jsx("code",{children:"BankAccount"}),", a method ",e.jsx("code",{children:"transfer(BankAccount other)"})," may read and change ",e.jsx("code",{children:"other.balance"})," directly, though it belongs to a different object."]})},Unit9_1:{page:2,title:"Is a square a rectangle?",body:e.jsxs(e.Fragment,{children:["In maths, yes. In code, be careful. If Rectangle has ",e.jsx("code",{children:"setWidth"})," and ",e.jsx("code",{children:"setHeight"}),", a Square that extends it must break one of them. The ",e.jsx("strong",{children:"Liskov substitution principle"})," gives the test: a child must work everywhere the parent works, with no surprises."]})},Unit9_2:{page:2,title:"A trap in the constructor chain",body:e.jsxs(e.Fragment,{children:["The parent's constructor runs first. If it calls a method that the child overrides, the ",e.jsx("strong",{children:"child's"})," version runs, while the child's own fields are still 0 or ",e.jsx("code",{children:"null"}),". So experienced programmers don't call overridable methods from a constructor."]})},Unit9_3:{page:2,title:"The diamond came back",body:e.jsxs(e.Fragment,{children:["Since Java 8, an interface may contain a method with a body, marked ",e.jsx("code",{children:"default"}),". If a class implements two interfaces that both have ",e.jsx("code",{children:"default void hello()"}),", which one wins? Java refuses to guess. You must write ",e.jsx("code",{children:"hello()"})," yourself, and may choose with ",e.jsx("code",{children:"A.super.hello()"}),"."]})},Unit10_1:{page:2,title:"One method, any number of arguments",body:e.jsxs(e.Fragment,{children:["Write ",e.jsx("code",{children:"static int add(int... n)"})," and you can call ",e.jsx("code",{children:"add(1, 2)"})," or ",e.jsx("code",{children:"add(1, 2, 3, 4)"}),". Inside the method, ",e.jsx("code",{children:"n"})," is simply an int array. It's called ",e.jsx("strong",{children:"varargs"}),", and ",e.jsx("code",{children:"String.format"})," uses it. Java picks such a method only when no ordinary version fits."]})},Unit10_2:{page:3,title:"Climb the ladder, or use a box?",body:e.jsxs(e.Fragment,{children:["There are two methods, ",e.jsx("code",{children:"show(long x)"})," and ",e.jsx("code",{children:"show(Integer x)"}),". You call ",e.jsx("code",{children:"show(5)"}),". Which one runs? The ",e.jsx("code",{children:"long"})," one: Java tries widening first, and puts the int into an Integer box only if that fails. Old programs, written before boxing existed, had to go on working the same way."]})},Unit10_3:{page:3,title:"How the JVM finds the right sound()",body:e.jsxs(e.Fragment,{children:["It would be slow to search the family tree at every call. So the JVM usually keeps a ",e.jsx("strong",{children:"method table"})," for each class: a list saying which code to run for each method. A child starts with a copy of its parent's table and replaces the entries it overrides. A call is then one quick look-up."]})},Unit10_5:{page:2,title:"Don't throw away the first problem",body:e.jsxs(e.Fragment,{children:["When you catch one exception and throw your own, pass the old one along: ",e.jsx("code",{children:'throw new BookingException("Booking failed", e);'})," with ",e.jsx("code",{children:"super(message, cause)"}),' in your class. The report then ends with "Caused by: ...", and whoever repairs the program sees where it really began.']})},Unit11_1:{page:1,title:"A million threads",body:e.jsxs(e.Fragment,{children:["An ordinary Java thread needs its own thread from the operating system, so a few thousand are already heavy. Since Java 21 there are also ",e.jsx("strong",{children:"virtual threads"}),", which the JVM manages itself. A program can have a million of them, for example one for each visitor of a busy website."]})},Unit11_3:{page:1,title:"Threads that don't keep the program alive",body:e.jsxs(e.Fragment,{children:["A program ends when its last thread ends, but ",e.jsx("strong",{children:"daemon"})," threads don't count. Call ",e.jsx("code",{children:"t.setDaemon(true)"})," before ",e.jsx("code",{children:"t.start()"}),", and the JVM won't wait for ",e.jsx("code",{children:"t"}),". The garbage collector's threads work like this: they serve the others and leave when everyone else has gone."]})},Unit11_5:{page:1,title:"Five philosophers and five forks",body:e.jsx(e.Fragment,{children:"Deadlock has a famous puzzle, from Edsger Dijkstra in 1965. Five philosophers sit round a table with one fork between each two, and each needs two forks to eat. If all pick up the left one first, nobody ever eats. One cure: number the forks, and always pick up the lower number first."})},Unit11_6:{page:2,title:"Look for the $ sign",body:e.jsxs(e.Fragment,{children:["Compile a class ",e.jsx("code",{children:"Bank"})," with an inner class ",e.jsx("code",{children:"Teller"})," and look in the folder: there is a file called ",e.jsx("code",{children:"Bank$Teller.class"}),". The JVM knows nothing about classes inside classes. The compiler makes separate ones and links them. An anonymous class has no name, so it becomes ",e.jsx("code",{children:"Bank$1.class"}),"."]})},Unit12_1:{page:2,title:"Why a buffer makes it fast",body:e.jsxs(e.Fragment,{children:["Going to the disk for every letter is like walking to the shop for every grain of rice. A buffer collects a bagful first. ",e.jsx("code",{children:"System.out"})," and a ",e.jsx("code",{children:"PrintWriter"})," behave differently here: the screen shows each line at once, a file waits. You can empty the buffer without closing the file with ",e.jsx("code",{children:"out.flush()"}),"."]})},Unit12_2:{page:3,title:"What if the name has a comma?",body:e.jsxs(e.Fragment,{children:["A line such as ",e.jsx("code",{children:"Kumar, Ravi,78"})," breaks ",e.jsx("code",{children:'split(",")'}),". The usual rule for CSV files is to put quote marks round such a value: ",e.jsx("code",{children:'"Kumar, Ravi",78'}),". Then ",e.jsx("code",{children:"split"})," is no longer enough, so real programs use a CSV library. A simple format often stays simple only while the data does."]})},Unit12_3:{page:2,title:"Even experts grumble about clone()",body:e.jsxs(e.Fragment,{children:["Joshua Bloch, who designed much of Java's library, advises in his book ",e.jsx("em",{children:"Effective Java"})," to use a copy constructor instead. ",e.jsx("code",{children:"Cloneable"})," has no ",e.jsx("code",{children:"clone()"})," method in it, no constructor runs, and it is easy to forget an inner object. You'll still meet it in older code, and in exams."]})},Unit12_5:{page:3,title:"A mistake from 1997",body:e.jsxs(e.Fragment,{children:[`In 2018 Mark Reinhold, Java's chief architect, called serialization a "horrible mistake" made in 1997, because it has been behind so many security holes. Today programs mostly send objects to each other as text, in a format called `,e.jsx("strong",{children:"JSON"}),". It looks like ",e.jsx("code",{children:'{"name": "Asha", "level": 7}'}),", and any language can read it."]})},Unit12_6:{page:2,title:"The type that disappears",body:e.jsxs(e.Fragment,{children:["Generics came with Java 5 in 2004, when millions of old programs were already running. To keep them working, the compiler checks the ",e.jsx("code",{children:"<String>"})," and then rubs it out. This is called ",e.jsx("strong",{children:"type erasure"}),". When the program runs, ",e.jsx("code",{children:"Box<String>"})," and ",e.jsx("code",{children:"Box<Integer>"})," are the same class, ",e.jsx("code",{children:"Box"}),"."]})},Unit13_1:{page:2,title:"One thread paints everything",body:e.jsxs(e.Fragment,{children:["Swing paints and handles clicks on one thread of its own. In large programs you will see ",e.jsx("code",{children:"SwingUtilities.invokeLater(() -> { ... });"})," round the lines that build the window: it hands that job to Swing's thread, so that two threads never touch the window at once. Our small programs build the window and then leave it alone."]})},Unit13_2:{page:1,title:"Why is it called a point size?",body:e.jsx(e.Fragment,{children:"Points come from the days of metal type. Today 72 points make one inch, so a letter in size 72 needs about an inch of height on paper. Java counts a point as one pixel on the screen, which is why the same number can look small on a sharp display."})},Unit13_3:{page:1,title:"Colours in web pages",body:e.jsxs(e.Fragment,{children:["A web page writes the same three numbers in hexadecimal: ",e.jsx("code",{children:"#FF9933"})," is 255, 153, 51, the saffron of our flag. Java reads this too: ",e.jsx("code",{children:'Color.decode("#FF9933")'}),". Two hexadecimal digits hold exactly the values 0 to 255."]})},Unit13_5:{page:2,title:"Phones have the same problem",body:e.jsx(e.Fragment,{children:"An Android app must fit thousands of screen sizes, and web pages must fit phones and projectors. Their answer is the one you just learned: don't say where, say how. A web page's CSS grid and an Android Column or Row are cousins of GridLayout and FlowLayout."})},Unit13_6:{page:2,title:"A listener in one line",body:e.jsxs(e.Fragment,{children:["ActionListener has just one method, so Java 8 lets you write it as a lambda: ",e.jsx("code",{children:'b.addActionListener(e -> label.setText("Clicked"));'}),". The compiler works out the rest. You will meet it in most modern programs; exams usually want the long form."]})},Unit14_1:{page:1,title:"He wrote it, and never uses it",body:e.jsx(e.Fragment,{children:`LinkedList was written by Joshua Bloch, who designed Java's collections. In 2015 he asked on Twitter: "Does anyone actually use LinkedList? I wrote it, and I never use it." For work at both ends, ArrayDeque is nearly always faster.`})},Unit14_2:{page:2,title:"A set is a map in disguise",body:e.jsxs(e.Fragment,{children:["Look into Java's own code: a ",e.jsx("code",{children:"HashSet"})," has a ",e.jsx("code",{children:"HashMap"})," inside. Your items are the keys, and every key gets the same dummy value. TreeSet does the same with a TreeMap. So whatever you learn about maps is true for sets as well."]})},Unit14_4:{page:2,title:"Why not the class Stack?",body:e.jsxs(e.Fragment,{children:["Java has had a class called ",e.jsx("code",{children:"Stack"})," since 1996. But it extends ",e.jsx("code",{children:"Vector"}),", so you may also insert into the middle, which no real stack allows. A good example of inheritance used in the wrong place. Java's documentation itself recommends a Deque instead."]})},Unit14_6:{page:1,title:"Java's sort comes from Python",body:e.jsxs(e.Fragment,{children:["When Java sorts a list of objects it uses ",e.jsx("strong",{children:"TimSort"}),". Tim Peters invented it in 2002 for Python, and Java took it over in 2011. It looks for parts that are already in order and joins them, because real data is rarely a complete mess."]})},Unit14_7:{page:1,title:"How many ways to shuffle cards?",body:e.jsxs(e.Fragment,{children:["52 cards can lie in about 8 followed by 67 zeros different orders. Java's ordinary ",e.jsx("code",{children:"Random"})," starts from a number of only 48 bits, so ",e.jsx("code",{children:"Collections.shuffle"})," can reach just a tiny part of them. For a game that's fine. An online casino needs ",e.jsx("code",{children:"SecureRandom"}),"."]})},Unit15_1:{page:1,title:"The compiler helps, but not in loops",body:e.jsxs(e.Fragment,{children:["For one line such as ",e.jsx("code",{children:'"a" + b + "c"'})," the compiler makes good code by itself. You don't gain anything with a StringBuilder there. In a loop, though, each round is a new line of its own, and every round copies all the text again."]})},Unit15_3:{page:1,title:"Records are young",body:e.jsxs(e.Fragment,{children:["Records were tried out as a preview from Java 14 on, and became final with Java 16 in 2021. Before that, many projects used a tool called ",e.jsx("strong",{children:"Lombok"}),", which wrote the getters for you. You will still see its ",e.jsx("code",{children:"@Data"})," in company code."]})},Unit15_4:{page:1,title:"Why a Greek letter?",body:e.jsx(e.Fragment,{children:"In the 1930s the mathematician Alonzo Church described calculation with functions only, and wrote them with the letter λ, lambda. Lisp took the word over around 1958. Java got its lambdas in 2014, with Java 8, more than fifty years later."})},Unit15_7:{page:3,title:"The billion-dollar mistake",body:e.jsx(e.Fragment,{children:'Tony Hoare put the null reference into a language in 1965, "simply because it was so easy to implement". In 2009 he called it his billion-dollar mistake, because of all the errors and crashes it has caused since. Optional is one answer to it.'})},Unit15_8:{page:2,title:"The date class everybody hated",body:e.jsxs(e.Fragment,{children:["In Java's first class ",e.jsx("code",{children:"Date"}),", ",e.jsx("code",{children:"new Date(126, 0, 20)"})," meant 20 January 2026: years counted from 1900, months from 0. Stephen Colebourne wrote a better library, Joda-Time. Its ideas became ",e.jsx("code",{children:"java.time"})," in Java 8, and he helped to design it."]})}},ae={color:t.slate,fontSize:15.5,lineHeight:1.75,margin:"0 0 14px",maxWidth:"78ch"};function Je({note:n}){const[o,r]=f.useState(!1);return e.jsxs("div",{"data-extra-note":!0,style:{marginTop:22,border:`1.5px dashed ${m(t.teal,"77")}`,borderRadius:10,background:m(t.teal,"0A"),maxWidth:"90ch"},children:[e.jsxs("button",{onClick:()=>r(!o),"aria-expanded":o,style:{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap",width:"100%",textAlign:"left",background:"none",border:"none",padding:"11px 16px",cursor:"pointer",fontFamily:"inherit",fontSize:14.5,color:t.text},children:[e.jsx("span",{"aria-hidden":"true",children:"🥾"}),e.jsx("span",{style:{fontWeight:700,color:t.teal},children:"Extra Mile:"}),e.jsx("span",{style:{fontWeight:600},children:n.title}),e.jsx("span",{style:{fontSize:12.5,color:t.slate},children:"good to know, OK to skip"}),e.jsx("span",{"aria-hidden":"true",style:{marginLeft:"auto",color:t.teal},children:o?"▲":"▼"})]}),o&&e.jsx("div",{style:{padding:"0 16px 13px",fontSize:14.5,color:t.slate,lineHeight:1.7},children:n.body})]})}function ze({title:n,page:o,done:r,exercise:y}){return e.jsxs("div",{"data-extra-page":!0,children:[e.jsx("div",{style:{background:m(r?t.green:t.teal,"10"),border:`1.5px solid ${m(r?t.green:t.teal,"66")}`,borderRadius:12,padding:"12px 16px",marginBottom:20,fontSize:14.5,color:t.slate,lineHeight:1.65,maxWidth:"90ch"},children:r?e.jsxs(e.Fragment,{children:[e.jsx("strong",{style:{color:t.green},children:"🥾 You walked this Extra Mile."})," It shows on your dashboard."]}):e.jsxs(e.Fragment,{children:[e.jsx("strong",{style:{color:t.teal},children:"🥾 This page is optional. It's OK to skip it."})," It is for those who want to know more. It is not needed for the lesson, the tests or your course %."]})}),e.jsx("div",{style:{fontFamily:$,fontSize:11,letterSpacing:1.6,color:t.bronze,marginBottom:4},children:"THE EXTRA MILE"}),e.jsx("h2",{style:{fontSize:"clamp(22px, 2.4vw, 30px)",color:t.text,margin:"0 0 12px",fontWeight:700,letterSpacing:-.3},children:n}),o.text.map((c,g)=>e.jsx("p",{style:ae,children:c},g)),o.code&&e.jsxs("div",{style:{border:`1px solid ${t.border}`,borderRadius:10,overflow:"hidden",background:t.codeBg,margin:"0 0 16px",maxWidth:"90ch"},children:[e.jsx("div",{style:{padding:"6px 12px",background:t.deep,fontSize:12.5,color:t.slate},children:o.code.title}),e.jsx("pre",{style:{margin:0,padding:"10px 14px",fontFamily:H,fontVariantLigatures:"none",fontSize:14,lineHeight:1.6,color:t.text,whiteSpace:"pre",overflowX:"auto"},children:o.code.code})]}),(o.more||[]).map((c,g)=>e.jsx("p",{style:ae,children:c},g)),e.jsxs("div",{style:{background:m(t.purple,"10"),border:`1px solid ${m(t.purple,"44")}`,borderLeft:`4px solid ${t.purple}`,borderRadius:10,padding:"12px 16px",fontSize:14.5,color:t.slate,lineHeight:1.65,maxWidth:"90ch"},children:["🔑 ",e.jsx("strong",{style:{color:t.purple},children:"Worth remembering:"})," ",o.idea]}),y]})}const ce=f.createContext(null),le=n=>n&&typeof n=="object"&&!n.$$typeof&&n.kind&&n.id,Oe=`
  .fh-lesson { --pad: clamp(16px, 3.2vw, 44px); }
  .fh-ex { display: grid; grid-template-columns: minmax(260px, 5fr) minmax(0, 7fr); gap: 22px; align-items: start; }
  .fh-two { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .fh-lesson code { font-family: ${H}; font-size: .92em; background: ${t.deep}; color: ${t.orange}; padding: 1px 6px; border-radius: 4px; }
  .fh-lesson button:focus-visible, .fh-lesson textarea:focus-visible { outline: 2px solid ${t.amber}; outline-offset: 2px; }
  @media (max-width: 920px) { .fh-ex, .fh-two { grid-template-columns: minmax(0, 1fr); } }
  .fh-pdf-short { display: none; }
  @media (max-width: 640px) { .fh-pdf-long, .fh-pdf-msg { display: none; } .fh-pdf-short { display: inline; } }
`;function me({children:n}){return e.jsx("p",{style:{color:t.slate,fontSize:15.5,lineHeight:1.75,margin:"0 0 14px",maxWidth:"78ch"},children:n})}function de({children:n,kicker:o}){return e.jsxs("div",{style:{margin:"4px 0 12px"},children:[o&&e.jsx("div",{style:{fontFamily:$,fontSize:11,letterSpacing:1.6,color:t.bronze,marginBottom:4},children:o}),e.jsx("h2",{style:{fontSize:"clamp(22px, 2.4vw, 30px)",color:t.text,margin:0,fontWeight:700,letterSpacing:-.3},children:n})]})}function Be({children:n,title:o="Key idea"}){return e.jsxs("div",{style:{marginTop:18,background:m(t.purple,"10"),border:`1px solid ${m(t.purple,"44")}`,borderLeft:`4px solid ${t.purple}`,borderRadius:10,padding:"12px 16px",fontSize:14.5,color:t.slate,lineHeight:1.65,maxWidth:"90ch"},children:["🔑 ",e.jsxs("strong",{style:{color:t.purple},children:[o,":"]})," ",n]})}function Re({children:n,color:o=t.yellow,icon:r="⚠️"}){return e.jsxs("div",{style:{marginTop:14,background:m(o,"12"),border:`1px solid ${m(o,"44")}`,borderRadius:10,padding:"12px 16px",fontSize:14.5,color:t.slate,lineHeight:1.65,maxWidth:"90ch"},children:[r," ",n]})}me.print=({children:n})=>({text:n});Be.print=({children:n,title:o})=>({keyIdea:n,title:o});Re.print=({children:n})=>({note:n});ge.print=({code:n,title:o})=>({code:n,title:o});function ge({code:n,title:o}){return e.jsxs("div",{style:{border:`1px solid ${t.border}`,borderRadius:10,overflow:"hidden",background:t.codeBg},children:[o&&e.jsx("div",{style:{padding:"6px 12px",background:t.deep,fontSize:12,color:t.slate,fontFamily:H},children:o}),e.jsx("pre",{style:{margin:0,padding:"10px 14px",fontFamily:H,fontSize:14,lineHeight:1.6,color:t.text,whiteSpace:"pre-wrap"},children:n})]})}function he({spec:n}){const o=f.useContext(ce);return e.jsx(Ce,{spec:n,storageKey:`${o.unitId}:${n.id}`,unitId:o.unitId,solved:o.solved.has(n.id),onPass:(r,y)=>o.pass(n.id,r,y),onReport:r=>o.report(n.id,r)})}const E=(n=t.navy,o="#fff",r=!1)=>({padding:"11px 20px",borderRadius:9,border:"none",background:r?t.borderStrong:n,color:o,fontWeight:700,fontSize:14.5,cursor:r?"not-allowed":"pointer",fontFamily:"inherit"});function Ee({questions:n,onFinish:o}){const[r,y]=f.useState(0),[c,g]=f.useState(null),[A,I]=f.useState(0),v=f.useRef([]),w=n[r],b=U=>{c===null&&(g(U),U===w.answer?I(p=>p+1):v.current.push(r+1))},D=()=>{r<n.length-1?(y(r+1),g(null)):o(A,n.length,v.current.slice())};return e.jsxs("div",{style:{maxWidth:820},children:[e.jsxs("div",{style:{fontFamily:$,fontSize:11,color:t.bronze,letterSpacing:1.4,marginBottom:8},children:["QUESTION ",r+1," OF ",n.length]}),e.jsx("div",{style:{color:t.text,fontWeight:700,fontSize:17,marginBottom:12,lineHeight:1.5},children:w.q}),w.code&&e.jsx("div",{style:{marginBottom:12},children:e.jsx(ge,{code:w.code})}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:w.options.map((U,p)=>{let h=t.card,_=t.border,F=t.text;return c!==null&&p===w.answer?(h=m(t.green,"14"),_=t.green,F=t.green):c===p&&(h=m(t.red,"12"),_=t.red,F=t.red),e.jsxs("button",{onClick:()=>b(p),style:{textAlign:"left",padding:"11px 14px",borderRadius:9,background:h,border:`1.5px solid ${_}`,color:F,fontSize:14.5,cursor:c===null?"pointer":"default",fontFamily:"inherit"},children:[c!==null&&p===w.answer?"✓ ":c===p?"✗ ":"",U]},p)})}),c!==null&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{style:{marginTop:12,padding:"10px 14px",borderRadius:9,background:m(t.purple,"10"),border:`1px solid ${m(t.purple,"44")}`,color:t.slate,fontSize:14,lineHeight:1.6},children:["💡 ",w.explain]}),e.jsx("button",{onClick:D,style:{...E(),marginTop:12},children:r<n.length-1?"Next question →":"See results"})]})]})}function De(){return e.jsxs("svg",{width:"30",height:"30",viewBox:"0 0 30 30","aria-hidden":!0,children:[e.jsx("rect",{x:"1",y:"19",width:"9",height:"9",rx:"2.5",fill:t.navy}),e.jsx("rect",{x:"10.5",y:"10",width:"9",height:"9",rx:"2.5",fill:t.navy}),e.jsx("rect",{x:"20",y:"1",width:"9",height:"9",rx:"2.5",fill:t.amber})]})}const Le=(n,o)=>{const r=n.split("›").pop().trim();return/^LESSON\s/.test(r)?r.replace("LESSON","Lesson"):o};function Ne({crumb:n,title:o,sections:r,quiz:y,student:c}){const[g,A]=f.useState({busy:!1,msg:""}),I=async()=>{A({busy:!0,msg:""});try{const{downloadTheoryPdf:v}=await Te(async()=>{const{downloadTheoryPdf:b}=await import("./theoryPdf-Cqo7Mz8J.js");return{downloadTheoryPdf:b}},__vite__mapDeps([0,1])),w=await v({crumb:n,title:o,sections:r,quiz:y,who:(c==null?void 0:c.rollNo)||""});A({busy:!1,msg:`Downloaded ${w.fileName} (${w.pages} pages)`})}catch(v){console.error(v),A({busy:!1,msg:"The PDF could not be made. Please try again."})}};return e.jsxs("div",{style:{marginLeft:"auto",display:"flex",alignItems:"center",gap:10,flexShrink:0},children:[g.msg&&e.jsx("span",{className:"fh-pdf-msg",style:{maxWidth:240,fontSize:12,color:t.muted,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:g.msg}),e.jsx("button",{onClick:I,disabled:g.busy,title:"This whole Theory Corner as notes to print and study offline: definitions, differences, every long answer in its 3, 5 and 14-mark versions, and how to present a long answer.","aria-label":"Download this Theory Corner as a PDF to print",style:{...E(t.navy,"#fff",g.busy),padding:"8px 14px",fontSize:13.5,whiteSpace:"nowrap",flex:"0 0 auto"},children:g.busy?e.jsxs(e.Fragment,{children:[e.jsx("span",{className:"fh-pdf-long",children:"Making the PDF…"}),e.jsx("span",{className:"fh-pdf-short",children:"…"})]}):e.jsxs(e.Fragment,{children:["🖨 ",e.jsx("span",{className:"fh-pdf-long",children:"Download PDF to print"}),e.jsx("span",{className:"fh-pdf-short",children:"PDF"})]})})]})}function Ge({unitId:n,crumb:o,title:r,sections:y,quiz:c,next:g,challengeProgress:A=[],onStageComplete:I,onUnitComplete:v,lockAhead:w=!1,student:b}){const D=f.useRef(new Set),U=we(),p=be();Me(n);const h=f.useMemo(()=>y.map((s,i)=>({...s,n:i+1})).filter(s=>je(n,s.n)),[y,n,U]),_=f.useMemo(()=>h.flatMap((s,i)=>(s.blocks||[]).filter(le).map(x=>({spec:x,si:i}))),[h]),F=`${n}@ex:`,[T,pe]=f.useState(()=>new Set(A.filter(s=>s.startsWith(F)).map(s=>s.slice(F.length)))),W=ke[n],P=W&&We[n],G=Pe[n],[Z,L]=f.useState(()=>P&&ve(n)?"extra":0);f.useEffect(()=>{Ae()},[]);const J=h.length+1,k=Z==="extra"?J:Math.min(Z,h.length),[u,ee]=f.useState(null),ue=(s,i,x)=>{if(!T.has(s))return pe(R=>new Set([...R,s])),I==null?void 0:I(F+s,i,typeof x=="string"?{code:x}:void 0)},xe=(s,i)=>{Q("program_attempt",{unitId:F+s,userId:(b==null?void 0:b.rollNo)||"",detail:JSON.stringify(i)})},fe=/_T$/.test(n),te=[...h.map(s=>s.label),"Quiz & Finish"],N=k===h.length,C=k===J,Y=!!W&&T.has(W.id),z=s=>_.filter(i=>i.si===s&&!i.spec.optional),ne=s=>z(s).every(i=>T.has(i.spec.id)),j=_.filter(s=>!s.spec.optional),se=j.filter(s=>T.has(s.spec.id)).length,q=j.filter(s=>!T.has(s.spec.id)),ye=(se+(u?1:0))/(j.length+1),oe=h.findIndex((s,i)=>!ne(i)),O=s=>!p&&w&&oe!==-1&&s>oe,ie=s=>p&&s<h.length&&Fe(n,h[s].n),B=h[k],V=N||C?[]:z(k),M=V.filter(s=>!T.has(s.spec.id)).length,K=s=>{if(s===J){L("extra"),window.scrollTo({top:0});return}if(s>k&&!N)for(let i=k;i<s&&i<h.length;i++){const x=z(i).filter(R=>!T.has(R.spec.id)).length;x>0&&!D.current.has(i)&&(D.current.add(i),Q("section_skip",{unitId:n,userId:(b==null?void 0:b.rollNo)||"",detail:JSON.stringify({section:h[i].n,label:h[i].label,unsolved:x,of:z(i).length,to:s+1})}))}L(s),window.scrollTo({top:0})};return e.jsx(ce.Provider,{value:{unitId:n,solved:T,pass:ue,report:xe},children:e.jsxs("div",{className:"fh-lesson",style:{background:t.bg,minHeight:"100vh",fontFamily:Ie,color:t.text,paddingBottom:60},children:[e.jsx("style",{children:Oe}),e.jsxs("div",{style:{position:"sticky",top:0,zIndex:50,background:"rgba(255,255,255,.96)",backdropFilter:"blur(6px)",borderBottom:`1px solid ${t.border}`},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,padding:"10px var(--pad) 10px calc(var(--pad) + 44px)"},children:[e.jsx(De,{}),e.jsxs("div",{style:{minWidth:0},children:[e.jsx("div",{style:{fontFamily:$,fontSize:11,letterSpacing:1.4,color:t.bronze},children:o}),e.jsxs("div",{style:{fontSize:17,fontWeight:700,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:[r,p&&Se(n)&&e.jsx(X,{style:{marginLeft:8}})]})]}),fe&&e.jsx(Ne,{crumb:o,title:r,sections:h,quiz:c,student:b}),j.length>0&&e.jsxs("div",{style:{marginLeft:"auto",textAlign:"right",fontSize:12.5,color:t.slate,whiteSpace:"nowrap"},children:[e.jsx("strong",{style:{color:t.text},children:se})," / ",j.length," programs written"]})]}),e.jsx("div",{style:{height:3,background:t.deep},children:e.jsx("div",{style:{height:"100%",width:`${ye*100}%`,background:t.green,transition:"width .4s"}})}),e.jsxs("div",{className:"fh-tabs",style:{display:"flex",gap:6,overflowX:"auto",padding:"8px var(--pad)"},children:[te.map((s,i)=>{const x=i===k,R=i<h.length?z(i).length>0&&ne(i):!!u;return e.jsxs("button",{disabled:O(i),title:O(i)?"Locked — finish the earlier stages first":void 0,onClick:()=>K(i),style:{flex:"0 0 auto",padding:"8px 14px",borderRadius:999,border:`1.5px solid ${x?t.navy:t.border}`,background:x?t.navy:t.card,color:x?"#fff":t.slate,fontSize:13,fontWeight:x?700:500,cursor:O(i)?"not-allowed":"pointer",opacity:O(i)?.5:1,fontFamily:"inherit",whiteSpace:"nowrap"},children:[O(i)&&e.jsx("span",{style:{marginRight:4},children:"🔒"}),R&&e.jsx("span",{style:{color:x?"#9BE3BC":t.green,marginRight:4},children:"✓"}),e.jsx("span",{style:{opacity:.6,marginRight:4},children:i+1}),s,ie(i)&&e.jsx(X,{style:{marginLeft:6}})]},i)}),P&&e.jsxs("button",{onClick:()=>K(J),title:"Optional: OK to skip",style:{flex:"0 0 auto",padding:"8px 14px",borderRadius:999,border:`1.5px dashed ${C?t.teal:m(t.teal,"88")}`,background:C?t.teal:t.card,color:C?"#fff":t.teal,fontSize:13,fontWeight:C?700:500,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap"},children:[Y?"✓":"🥾"," Extra Mile ",e.jsx("span",{style:{opacity:.8},children:"(optional)"})]})]})]}),e.jsxs("div",{style:{padding:"26px var(--pad) 0"},children:[C&&e.jsx(ze,{title:W.title,page:P,done:Y,exercise:e.jsx(he,{spec:P.spec},W.id)}),!N&&!C&&e.jsxs(e.Fragment,{children:[ie(k)&&e.jsxs("div",{style:{marginBottom:8},children:[e.jsx(X,{})," ",e.jsx("span",{style:{fontSize:13,color:t.muted},children:"Students do not see this page. You see it because this is a teacher account."})]}),B.title&&e.jsx(de,{kicker:B.kicker,children:B.title}),(B.blocks||[]).map((s,i)=>le(s)?e.jsx(he,{spec:s},s.id):e.jsx("div",{children:s},i)),G&&G.page===B.n&&e.jsx(Je,{note:G}),e.jsxs("div",{style:{marginTop:26,display:"flex",alignItems:"center",gap:14,flexWrap:"wrap"},children:[e.jsxs("button",{disabled:M>0&&!p,onClick:()=>{L(k+1),window.scrollTo({top:0})},style:E(t.navy,"#fff",M>0&&!p),children:["Continue → ",te[k+1]]}),M>0&&e.jsxs("span",{style:{fontSize:13.5,color:t.slate},children:["✍️ Write ",M===1?"the program":`the ${M} programs`," above to continue (",V.length-M,"/",V.length," done)"]})]}),M>0&&e.jsx("div",{style:{marginTop:10,fontSize:13,color:t.muted,maxWidth:"78ch",lineHeight:1.6},children:p?"🎓 Teacher account: Continue works without writing these programs. For a student it waits until they are written.":w?"🔒 In the Crucible, each stage opens only when the one before it is finished.":e.jsx(e.Fragment,{children:"Already know this? If you're sure you want to skip, click the next section in the bar at the top. The lesson gets its ✓ only when every program is written."})})]}),N&&e.jsxs(e.Fragment,{children:[e.jsx(de,{kicker:"CHECK YOURSELF",children:"Quiz & Finish"}),u?e.jsxs("div",{style:{maxWidth:820},children:[e.jsx("div",{style:{fontSize:46},children:u.score===u.total?"🎉":u.score>=u.total/2?"👍":"💪"}),e.jsxs("div",{style:{fontSize:24,fontWeight:700,margin:"6px 0"},children:["Quiz: ",u.score," / ",u.total]}),e.jsx(me,{children:u.score===u.total?j.length?"Perfect score — and you wrote every program yourself.":"Perfect score.":u.score>=u.total/2?"Good work. Re-read the explanations above for the ones you missed.":`Worth another look: revisit the sections${j.length?", re-run your programs":""}, then retake the quiz.`}),e.jsx("button",{onClick:()=>ee(null),style:{...E(t.card,t.text),border:`1px solid ${t.border}`,marginBottom:18},children:"↺ Retake quiz"}),q.length>0?e.jsxs("div",{style:{background:m(t.amber,"14"),border:`1.5px solid ${t.amber}`,borderRadius:12,padding:"16px 18px"},children:[e.jsxs("div",{style:{fontWeight:700,fontSize:16,marginBottom:6},children:["✍️ ",q.length," program",q.length>1?"s":""," still to write"]}),e.jsx("div",{style:{fontSize:14,color:t.slate,marginBottom:10},children:"This lesson is complete only when you've written every program yourself."}),q.map(s=>e.jsxs("button",{onClick:()=>{L(s.si),window.scrollTo({top:0})},style:{display:"block",background:"none",border:"none",color:t.blue,fontSize:14,cursor:"pointer",padding:"3px 0",fontFamily:"inherit",textAlign:"left"},children:["→ ",h[s.si].label,": ",s.spec.title]},s.spec.id))]}):e.jsxs("div",{style:{background:`linear-gradient(135deg, ${m(t.amber,"22")}, ${m(t.green,"18")})`,border:`1.5px solid ${t.amber}`,borderRadius:14,padding:"20px 22px"},children:[e.jsxs("div",{style:{fontWeight:700,fontSize:19,marginBottom:6},children:["🎓 ",Le(o,r)," complete!"]}),e.jsxs("div",{style:{fontSize:14.5,color:t.slate,lineHeight:1.65,marginBottom:14},children:[j.length>0&&e.jsxs(e.Fragment,{children:["You wrote ",j.length," real Java program",j.length>1?"s":""," in this lesson."]}),g&&e.jsxs(e.Fragment,{children:[j.length>0&&e.jsx("br",{}),e.jsxs("strong",{style:{color:t.text},children:["Next up: ",g.title,"."]})," ",g.text]})]}),e.jsx("button",{onClick:()=>v==null?void 0:v({quiz:u.score,of:u.total,programs:j.length}),style:E(t.green),children:"Finish lesson & save progress ✓"}),P&&!Y&&e.jsxs("div",{style:{marginTop:14,fontSize:14,color:t.slate,lineHeight:1.6},children:["🥾 Want more? ",e.jsxs("button",{onClick:()=>K(J),style:{background:"none",border:"none",padding:0,color:t.teal,fontWeight:700,fontSize:14,cursor:"pointer",fontFamily:"inherit",textDecoration:"underline"},children:["Walk the Extra Mile: ",W.title]})," It's optional. Finish the lesson first if you like, and come back any time."]})]})]}):e.jsx(Ee,{questions:c,onFinish:(s,i,x)=>{ee({score:s,total:i}),Q("quiz_result",{unitId:n,userId:(b==null?void 0:b.rollNo)||"",detail:JSON.stringify({score:s,total:i,wrong:x})})}})]})]})]})})}export{ge as C,de as H,Be as K,Ge as L,Re as N,me as P,E as b};
