// ── The Extra Mile sections ──
// One optional page per lesson listed in miles.js, shown after "Quiz & Finish".
//   { text: [JSX paragraphs], code?: { title, code }, more?: [JSX paragraphs], idea: JSX, spec }
// spec is an ordinary CodeExercise spec (its id = the one in miles.js). Rules are those of
// CLAUDE.md: the task opens with "The question:", plain ASCII in typed code, starter fails,
// solution passes. The student types only the interesting part (kind "complete" or "predict").

import { FakeWindow } from "../kit/WindowBox.jsx";

const Q = <strong>The question:</strong>;
const inMain = (body, before = "", imports = "") => `${imports}${before}public class Main {
    public static void main(String[] args) {
${body.split("\n").map((l) => (l ? "        " + l : l)).join("\n")}
    }
}`;
// A COMPLETE IT program: `src` with «the part to type»; the starter has the holes there
// instead (one hole for all of them, or one each).
const fill = (src, ...holes) => {
  let n = 0;
  return {
    solution: src.replace(/[«»]/g, ""),
    starter: src.replace(/«[^»]*»/g, () => holes[Math.min(n++, holes.length - 1)]),
  };
};
const YOURS = "// your code here";

const SHARE = `class Address {
    String city;
}

class Student {
    String name;
    Address home;
}

${inMain(`Address a = new Address();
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
System.out.println(s2.home.city);`)}`;

const FLOAT = inMain(`int big = 16777217;
float f = big;
int back = (int) f;
System.out.println(back);
System.out.println(big - back);
double d = big;
System.out.println((int) d);`);

export const EXTRA_SECTIONS = {
  Unit1_6: {
    text: [
      <>A String starts and ends with <code>"</code>. So how do you print a sentence that has a <code>"</code> inside it? Java would think the String is over.</>,
      <>The answer is the backslash. It tells Java: <strong>the next character is special</strong>. The two together are called an <strong>escape sequence</strong>.</>,
    ],
    code: { title: "Four to know", code: String.raw`\"   a quote mark
\\   one backslash
\n   go to a new line
\t   a tab space` },
    more: [<>That's why a Windows path is written <code>"C:\\temp"</code> in Java: two in the code, one on the screen.</>],
    idea: <>A backslash in a String is never alone. It always makes a pair with the character after it.</>,
    spec: {
      id: "xmQuotes", kind: "complete", title: "Two lines, one println",
      task: <>{Q} print the two lines below with <strong>only one</strong> <code>println</code>. You need three of the four escape sequences.</>,
      ...fill(inMain(String.raw`«System.out.println("She said \"Java!\"\nC:\\java\\bin");»`), YOURS),
      hints: [String.raw`The quote marks around Java! are \" each.`, String.raw`Between the two lines put \n, with no space around it.`, String.raw`Each backslash of the path is typed twice: C:\\java\\bin`],
      tests: [{ expect: 'She said "Java!"\nC:\\java\\bin' }],
      forbids: [{ re: /println[\s\S]*print/, msg: "Use only one println: \\n makes the second line." }],
    },
  },

  Unit2_1: {
    text: [
      <>You write <code>String[] args</code> in every program. What is it for? It's a letterbox: words typed after the class name when the program starts are put in it.</>,
    ],
    code: { title: "In a terminal", code: `java Greeter Asha Ravi

args[0] is "Asha"
args[1] is "Ravi"` },
    more: [
      <>The JVM isn't the only one who can call <code>main</code>. It is a method like any other, so one class can call another class's <code>main</code> and send it a list of words. A list of words is written <code>{'new String[] {"one", "two"}'}</code>. (Arrays come properly in Module 7.)</>,
    ],
    idea: <><code>main</code> is special only because the JVM looks for it first. After that it's an ordinary method with an ordinary parameter.</>,
    spec: {
      id: "xmMain", kind: "complete", title: "Call another class's main",
      task: <>{Q} make <code>Main</code> do what <code>java Greeter Asha Ravi</code> would do. Write one line that calls Greeter's <code>main</code> and sends it the two names.</>,
      ...fill(`class Greeter {
    public static void main(String[] args) {
        System.out.println("Guests: " + args.length);
        for (String name : args) {
            System.out.println("Hello, " + name);
        }
    }
}

${inMain('«Greeter.main(new String[] {"Asha", "Ravi"});»')}`, YOURS),
      hints: ["A static method is called with the class name: Greeter.main( ... );", 'Inside the brackets goes the list: new String[] {"Asha", "Ravi"}'],
      tests: [{ expect: "Guests: 2\nHello, Asha\nHello, Ravi" }],
      requires: [{ re: /Greeter\s*\.\s*main\s*\(/, msg: "Call Greeter's main: Greeter.main( ... );" }],
    },
  },

  Unit3_3: {
    text: [
      <>A field can hold a number or a String. It can also hold <strong>another object</strong>. A Student <em>has an</em> Address; a Car <em>has an</em> Engine. This is called <strong>composition</strong>, or HAS-A.</>,
      <>Now a strange thing can happen. The field doesn't hold the Address itself. It holds an <strong>arrow</strong> to it. Two students in one house can have arrows to the <strong>same</strong> Address.</>,
    ],
    idea: <><code>s1.home = b</code> moves one arrow. <code>s1.home.city = "..."</code> changes the object at the end of the arrow, and everyone who points to it sees the change.</>,
    spec: {
      id: "xmShare", kind: "predict", title: "Who moved house?",
      task: <>{Q} two students share one Address object. One line changes the address, and a later line gives the first student a new one. Which three cities are printed?</>,
      code: SHARE, solution: "Chennai\nMadurai\nChennai",
      hints: ["Draw it: one Address box, with two arrows pointing to it.", "s2.home.city = \"Chennai\" changes the shared box, so s1 sees Chennai too.", "s1.home = b moves only s1's arrow. s2 still points to the old box."],
    },
  },

  Unit4_2: {
    text: [
      <>You learned that pouring a small box into a bigger one is safe, and Java does it without a cast. <code>int</code> to <code>float</code> is one of those pours. It is allowed. But it can still lose something.</>,
      <>An <code>int</code> and a <code>float</code> both have 32 bits. A float uses some of its bits to say where the decimal point goes, so only <strong>24</strong> are left for the digits. Whole numbers up to 2 to the power 24 (16777216) always fit. The very next one doesn't.</>,
    ],
    idea: <>A float covers a much larger <strong>range</strong> than an int, but with less <strong>exactness</strong>. A <code>double</code> has 53 bits for digits, so every int fits in it perfectly.</>,
    spec: {
      id: "xmFloat", kind: "predict", title: "There and back again",
      task: <>{Q} the number 16777217 is poured into a float and then back into an int. A float can't hold it, so it keeps the nearest even number, one less. Then the same number goes into a double. What are the three lines?</>,
      code: FLOAT, solution: "16777216\n1\n16777217",
      hints: ["f holds 16777216, not 16777217.", "big is still 16777217, so big - back is not 0.", "The double keeps every digit."],
    },
  },

  Unit5_4: {
    text: [
      <>The <code>^</code> operator (XOR) gives 1 when two bits are different. It has a lovely property: <strong>do it twice with the same number and you're back where you started</strong>.</>,
    ],
    code: { title: "One bit pattern, locked and opened", code: `message   1 1 0 0
key       1 0 1 0
locked    0 1 1 0     message ^ key
key       1 0 1 0
opened    1 1 0 0     locked ^ key: the message again` },
    more: [<>So the same key locks and unlocks. Real encryption uses XOR as one of its steps, with a key that is long, random and mixed in many rounds. A short key used alone, like ours, is easy to break.</>],
    idea: <><code>a ^ k ^ k</code> is always <code>a</code>. XOR undoes itself.</>,
    spec: {
      id: "xmXor", kind: "complete", title: "Lock the PIN, then open it",
      task: <>{Q} hide the PIN 4321 with the key 9876 using <code>^</code>, print the locked number, then use the key again to get the PIN back.</>,
      ...fill(inMain(`int pin = 4321;
int key = 9876;
int locked = «pin ^ key»;
int opened = «locked ^ key»;
System.out.println("Locked: " + locked);
System.out.println("Opened: " + opened);`), "0"),
      hints: ["locked is the pin and the key joined with ^", "opened must be made from locked, not from pin."],
      tests: [{ expect: "Locked: 13941\nOpened: 4321" }],
      requires: [{ re: /locked\s*\^\s*key|key\s*\^\s*locked/, msg: "Open it with the key: use locked and key with ^." }],
    },
  },

  Unit6_4: {
    text: [
      <>Take any whole number. If it is even, halve it. If it is odd, multiply by 3 and add 1. Repeat until you reach 1.</>,
    ],
    code: { title: "Starting from 6", code: "6  3  10  5  16  8  4  2  1      (8 steps, highest 16)" },
    more: [
      <>Does <strong>every</strong> number reach 1? Nobody knows. It's called the <strong>Collatz conjecture</strong>, asked in 1937. Computers have tried an enormous number of starting values and all of them reached 1, but nobody has proved that all numbers must.</>,
      <>Most small numbers get there quickly. 27 does not.</>,
    ],
    idea: <>A <code>while</code> loop is for exactly this: you know when to stop, but not how many rounds it will take.</>,
    spec: {
      id: "xmCollatz", kind: "complete", title: "The long journey of 27",
      task: <>{Q} starting from 27, how many steps does it take to reach 1, and what is the highest number on the way? Write the loop. Then change 27 to other numbers and press Run: can you find a longer journey?</>,
      ...fill(inMain(`int n = 27;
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
System.out.println("Highest: " + highest);`), YOURS),
      hints: ["while (n != 1) { ... }", "Inside: if n % 2 == 0, halve it, else n = 3 * n + 1.", "Still inside the loop: steps++, and if n > highest, highest = n."],
      tests: [{ expect: "Steps: 111\nHighest: 9232" }],
      requires: [{ re: /\b(while|for)\b/, msg: "Use a loop to make the journey." }],
      forbids: [{ re: /\b(111|9232)\b/, msg: "Let the loop count: don't type the answer." }],
    },
  },

  UnitCT1_2: {
    text: [
      <>Euclid's loop is quick. GCD(1000, 10) needs one step. Which pair of numbers makes it work <strong>hardest</strong>?</>,
      <>The answer is a surprise: two neighbours in the <strong>Fibonacci series</strong> (1 1 2 3 5 8 13 ...). Divide one by the one before it and the remainder is the one before that. So the loop crawls down the whole series, one number at a time.</>,
    ],
    code: { title: "GCD(13, 8)", code: `13 % 8 = 5
 8 % 5 = 3
 5 % 3 = 2
 3 % 2 = 1
 2 % 1 = 0      5 steps: the GCD is 1` },
    more: [<>In 1844 Gabriel Lame proved that the steps are never more than 5 times the number of digits in the smaller number. Even for two 100-digit numbers, that is at most 500 steps.</>],
    idea: <>To judge an algorithm, ask for its <strong>worst case</strong>, not only how it does on an easy example.</>,
    spec: {
      id: "xmEuclid", kind: "complete", title: "Count Euclid's steps",
      task: <>{Q} how many steps does Euclid's loop take for the Fibonacci neighbours 987 and 610? Write the loop with a step counter. Afterwards try 1000 and 10.</>,
      ...fill(inMain(`int a = 987;
int b = 610;
int steps = 0;
while (b != 0) {
    «int r = a % b;
    a = b;
    b = r;
    steps++;»
}
System.out.println("GCD: " + a);
System.out.println("Steps: " + steps);`), "b = 0; // replace this line: one step of Euclid, and count it"),
      hints: ["Keep the remainder first: int r = a % b;", "Then a = b; and b = r;", "steps++; counts this round."],
      tests: [{ expect: "GCD: 1\nSteps: 14" }],
      requires: [{ re: /a\s*%\s*b/, msg: "Use the remainder: a % b." }],
    },
  },

  UnitCT1_3: {
    text: [
      <>This triangle is famous. Every row starts and ends with 1, and every other number is the sum of the two above it.</>,
    ],
    code: { title: "Pascal's triangle", code: `1
1 1
1 2 1
1 3 3 1
1 4 6 4 1` },
    more: [
      <>Row 4 counts choices: with 4 friends, there is 1 way to invite nobody, 4 ways to invite one, 6 ways to invite two, and so on. Indian scholars knew this pattern in connection with the metres of poetry long before Pascal; it was called <strong>Meru Prastara</strong>.</>,
      <>You can get each number from the one on its left: start with <code>v = 1</code>, and after printing it do <code>v = v * (r - c) / (c + 1)</code>.</>,
    ],
    idea: <>The outer loop picks the row, the inner loop walks along it, and one variable carries the value from one place to the next.</>,
    spec: {
      id: "xmPascal", kind: "complete", title: "Print six rows",
      task: <>{Q} print rows 0 to 5 of Pascal's triangle. The outer loop is there. Write the inner loop: <code>c</code> goes from 0 to <code>r</code>, prints <code>v</code> and a space, then changes <code>v</code>.</>,
      ...fill(inMain(`for (int r = 0; r <= 5; r++) {
    int v = 1;
    «for (int c = 0; c <= r; c++) {
        System.out.print(v + " ");
        v = v * (r - c) / (c + 1);
    }»
    System.out.println();
}`), YOURS),
      hints: ["for (int c = 0; c <= r; c++) { ... }", "Print first: System.out.print(v + \" \");", "Then v = v * (r - c) / (c + 1);  multiply before you divide."],
      tests: [{ expect: "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1\n1 5 10 10 5 1" }],
      requires: [{ re: /for[\s\S]*for/, msg: "Use a loop inside the loop." }],
    },
  },

  Unit7_2: {
    text: [
      <>To find all primes up to 1000 you could test every number by dividing. More than 2200 years ago Eratosthenes found a way with <strong>no division at all</strong>: cross out.</>,
      <>Write the numbers from 2. Circle 2 and cross out 4, 6, 8 ... Circle the next one not crossed, 3, and cross out its multiples. Carry on. Whatever is never crossed out is prime. This is the <strong>Sieve of Eratosthenes</strong>.</>,
    ],
    code: { title: "Up to 12, after crossing out for 2 and 3", code: "2  3  x  5  x  7  x  x  x  11  x" },
    more: [<>A <code>boolean</code> array is the perfect sheet of paper. <code>crossed[12]</code> answers one question: is 12 crossed out? All boxes start as <code>false</code>.</>],
    idea: <>The <strong>index</strong> is the number and the <strong>box</strong> is a yes/no fact about it. Using memory to remember facts saves a lot of repeated work.</>,
    spec: {
      id: "xmSieve", kind: "complete", title: "The sieve up to 1000",
      task: <>{Q} how many primes are there up to 1000? The program walks through the numbers and counts the ones not crossed out. Write the inner loop that crosses out <code>2 * i</code>, <code>3 * i</code>, <code>4 * i</code> ... up to <code>max</code>.</>,
      ...fill(inMain(`int max = 1000;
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
System.out.println("Primes up to 1000: " + count);`), YOURS),
      hints: ["Start at m = 2 * i.", "Each round adds i: m += i. Stop after max.", "In the loop: crossed[m] = true;"],
      tests: [{ expect: "Primes up to 1000: 168" }],
      requires: [{ re: /crossed\s*\[[^\]]+\]\s*=\s*true/, msg: "Cross a number out: crossed[...] = true;" }],
      forbids: [{ re: /%|\b168\b/, msg: "No % and no typed answer: the sieve only crosses out." }],
    },
  },

  Unit7_3: {
    text: [
      <>Looking for one roll number among 1000 with a simple loop may take 1000 looks. If the array is <strong>sorted</strong>, 10 looks are enough.</>,
      <>Look at the <strong>middle</strong> box. Too small? Then the answer can only be in the right half. Too big? The left half. Each look throws away half of what is left: 1000, 500, 250, 125 ... This is <strong>binary search</strong>.</>,
    ],
    more: [<>For a million boxes it takes about 20 looks, and for a thousand million about 30. In your own programs, <code>Arrays.binarySearch(a, x)</code> does it for you.</>],
    idea: <>Sorting costs time once. After that every search is almost free. That's why phone books and dictionaries are sorted.</>,
    spec: {
      id: "xmBinary", kind: "complete", title: "Halve it, halve it again",
      task: <>{Q} at which index is roll number 2852, and how many looks does binary search need? The array holds 1001, 1004, 1007 and so on. Fill in the two lines that throw away half: move <code>low</code> when the middle is too small, and <code>high</code> when it is too big.</>,
      ...fill(inMain(`int[] roll = new int[1000];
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
System.out.println("Looks: " + looks);`), "break; // replace this line"),
      hints: ["The middle is too small: everything up to mid is too small as well.", "So low = mid + 1;", "Too big: high = mid - 1;"],
      tests: [{ expect: "Found at index 617\nLooks: 10" }],
      requires: [{ re: /low\s*=\s*mid\s*\+\s*1/, msg: "Move low just past the middle: mid + 1." }, { re: /high\s*=\s*mid\s*-\s*1/, msg: "Move high just before the middle: mid - 1." }],
    },
  },

  UnitTK_2: {
    text: [
      <>A String never changes. So <code>s = s + "x"</code> in a loop makes a <strong>new String every round</strong> and copies all the old letters into it. For 10 letters nobody notices. For 100,000 the program crawls.</>,
      <><code>StringBuilder</code> is text you <strong>can</strong> change. It keeps spare room at the end, so adding a letter is cheap. It also has a few tools String doesn't have.</>,
    ],
    code: { title: "StringBuilder at work", code: `StringBuilder sb = new StringBuilder();
sb.append("Jav");
sb.append('a');
sb.reverse();                      // changes sb itself
String s = sb.toString();          // "avaJ"` },
    idea: <>Building text piece by piece in a loop? Use a <code>StringBuilder</code>, and call <code>toString()</code> once at the end.</>,
    spec: {
      id: "xmBuilder", kind: "complete", title: "Never odd or even",
      task: <>{Q} is "Never odd or even" a palindrome if we ignore spaces and capitals? The loop visits each character. Add the <strong>letters</strong> to <code>sb</code> as small letters. Then set <code>back</code> to the same text reversed.</>,
      ...fill(inMain(`String text = "Never odd or even";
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
System.out.println("Palindrome: " + clean.equals(back));`), YOURS, '""'),
      hints: ["sb.append( ... ) adds one character at the end.", "Character.toLowerCase(c) gives the small letter.", "sb.reverse().toString() is the text backwards."],
      tests: [{ expect: "neveroddoreven\nPalindrome: true" }],
      requires: [{ re: /\.append\s*\(/, msg: "Add each letter with sb.append( ... )." }, { re: /\.reverse\s*\(/, msg: "Let StringBuilder do the reversing: sb.reverse()." }],
    },
  },

  UnitTK_5: {
    text: [
      <>An ArrayList finds things by <strong>position</strong>: give it 3, get the item at 3. Often you want to find things by <strong>name</strong>: the marks of "Asha", the price of "tea".</>,
      <>A <code>HashMap</code> stores pairs: a <strong>key</strong> and its <strong>value</strong>. Give it the key and it goes almost straight to the value, however many pairs there are.</>,
    ],
    code: { title: "Keys and values", code: `HashMap<String, Integer> price = new HashMap<>();
price.put("tea", 12);
price.put("tea", 15);              // same key: the value is replaced
price.get("tea")                   // 15
price.get("juice")                 // null: no such key
price.getOrDefault("juice", 0)     // 0 instead of null` },
    idea: <>One line counts anything: <code>map.put(w, map.getOrDefault(w, 0) + 1)</code>. Read the old count (or 0), add 1, store it back.</>,
    spec: {
      id: "xmMap", kind: "complete", title: "Count the orders",
      task: <>{Q} how many teas and how many coffees were ordered? The loop visits each word. Write the one line that adds 1 to that word's count in the map.</>,
      ...fill(inMain(`String orders = "tea coffee tea milk tea coffee";
HashMap<String, Integer> count = new HashMap<>();
for (String w : orders.split(" ")) {
    «count.put(w, count.getOrDefault(w, 0) + 1);»
}
System.out.println("tea " + count.get("tea"));
System.out.println("coffee " + count.get("coffee"));
System.out.println("juice " + count.get("juice"));`, "", "import java.util.HashMap;\n\n"), YOURS),
      hints: ["count.getOrDefault(w, 0) is the old count, or 0 for a new word.", "Store it back with 1 more: count.put(w, ... + 1);"],
      tests: [{ expect: "tea 3\ncoffee 2\njuice null" }],
      requires: [{ re: /count\s*\.\s*(put|merge)\s*\(\s*w\b/, msg: "Store the new count under the word w." }],
    },
  },

  Unit8_1: {
    text: [
      <>Three discs sit on peg A, the biggest at the bottom. Move them all to peg C. Move one disc at a time, and never put a bigger disc on a smaller one. This is the <strong>Towers of Hanoi</strong>.</>,
      <>It looks hard until you trust a helper. To move 3 discs from A to C: move the top 2 out of the way to B, move the big one to C, then move the 2 from B to C. And how do you move 2? <strong>The same way</strong>, with 1.</>,
      <>A method that calls itself with a smaller job is called <strong>recursion</strong>. It needs a <strong>base case</strong>, where it stops: here, 0 discs means nothing to do.</>,
    ],
    more: [<>With <code>n</code> discs you need 2 to the power n, minus 1, moves. The old story says monks are moving 64 discs, one a second. That would take about 585 <strong>thousand million</strong> years.</>],
    idea: <>Recursion: solve the smallest case yourself, and for a bigger one, let the same method do the smaller part. Each call has its own stack frame, as you saw in this lesson.</>,
    spec: {
      id: "xmHanoi", kind: "complete", title: "Move the tower",
      task: <>{Q} which moves take 3 discs from A to C? <code>move(n, from, to, spare)</code> moves n discs. The middle step is there. Write the call <strong>before</strong> it (n - 1 discs go out of the way, to the spare peg) and the call <strong>after</strong> it (they go from the spare peg to the target).</>,
      ...fill(inMain(`move(3, "A", "C", "B");
System.out.println("Moves: " + moves);`).replace("public class Main {\n", `public class Main {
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

`), "// first call here", "// second call here"),
      hints: ["The first call moves n - 1 discs from `from` to `spare`, and uses `to` as its spare peg.", "move(n - 1, from, spare, to);", "The second one: move(n - 1, spare, to, from);"],
      tests: [{ expect: "Disc 1: A to C\nDisc 2: A to B\nDisc 1: C to B\nDisc 3: A to C\nDisc 1: B to A\nDisc 2: B to C\nDisc 1: A to C\nMoves: 7" }],
    },
  },

  Unit8_5: {
    text: [
      <>A college has one printer. If every part of the program writes <code>new Printer()</code>, there will be five printers, each with its own page count. How can a class <strong>refuse</strong> to be made twice?</>,
      <>Put together three things you know: a <strong>private constructor</strong> (nobody outside can use <code>new</code>), a <strong>static field</strong> that keeps the one object, and a <strong>static method</strong> that hands it out.</>,
    ],
    more: [<>This recipe has a name: the <strong>Singleton</strong> pattern. A design pattern is a well-known answer to a problem that keeps coming back. Use this one rarely: something that everybody shares is hard to test, and with threads (Module 11) this simple version needs a lock.</>],
    idea: <>A private constructor doesn't mean "no objects". It means "only the class itself decides when an object is made".</>,
    spec: {
      id: "xmOne", kind: "complete", title: "One printer for the college",
      task: <>{Q} the office and the lab both ask for the printer. Make sure they get the <strong>same</strong> one, switched on only once. Write the constructor's first line so that it is private, and complete <code>get()</code>: make the printer only if <code>only</code> is still <code>null</code>.</>,
      ...fill(`class Printer {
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

${inMain(`Printer office = Printer.get();
Printer lab = Printer.get();
office.pages += 3;
lab.pages += 4;
System.out.println("Pages: " + office.pages);
System.out.println("Same printer? " + (office == lab));`)}`, "Printer() {", "return new Printer(); // change this"),
      hints: ["private Printer() {", "if (only == null) { only = new Printer(); }", "After the if: return only;"],
      tests: [{ expect: "Printer switched on\nPages: 7\nSame printer? true" }],
      requires: [{ re: /private\s+Printer\s*\(\s*\)/, msg: "Make the constructor private." }],
    },
  },

  Unit9_4: {
    text: [
      <>Making tea and making coffee are nearly the same: boil water, add something, pour. Only the middle step differs. If each class writes all three steps, the same lines are copied, and one day somebody pours before boiling.</>,
      <>So let the <strong>abstract parent</strong> write the whole recipe in a <code>final</code> method, and leave one step <code>abstract</code>. The children fill in only that step. They can't change the order.</>,
    ],
    more: [<>This is the <strong>Template Method</strong> pattern. You'll meet the idea in many Java libraries: the library runs the show and calls the one method you wrote. In Module 11 you'll see it with threads: you write <code>run()</code>, Java decides when to call it.</>],
    idea: <><code>abstract</code> says "you must fill this in". <code>final</code> says "you must not touch this". Together they make a safe template.</>,
    spec: {
      id: "xmTemplate", kind: "complete", title: "Tea and coffee from one recipe",
      task: <>{Q} print the steps for tea and then for coffee, with the recipe written only once. Write the two classes: <code>Tea</code> prints <code>Add tea leaves</code> and <code>Coffee</code> prints <code>Add coffee powder</code>.</>,
      ...fill(`abstract class Drink {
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

${inMain(`Drink d = new Tea();
d.make();
d = new Coffee();
d.make();`)}`, "// write class Tea and class Coffee here"),
      hints: ["class Tea extends Drink { ... }", "Inside it, only one method: void addFlavour() { ... }", "Coffee is the same with another message. Don't write make() again."],
      tests: [{ expect: "Boil water\nAdd tea leaves\nPour into a cup\nBoil water\nAdd coffee powder\nPour into a cup" }],
      requires: [{ re: /class\s+Tea\s+extends\s+Drink/, msg: "Tea must extend Drink." }, { re: /class\s+Coffee\s+extends\s+Drink/, msg: "Coffee must extend Drink." }],
    },
  },

  Unit9_5: {
    text: [
      <><code>Arrays.sort</code> can sort numbers. Can it sort Students? Not by itself: it doesn't know whether to compare names, marks or roll numbers. So Java offers a contract, the interface <code>Comparable</code>, with one method: <code>compareTo</code>.</>,
    ],
    code: { title: "What compareTo must answer", code: `a.compareTo(b)   less than 0      a comes first
                 0                equal
                 more than 0      b comes first` },
    more: [
      <><code>Integer.compare(x, y)</code> gives exactly such an answer for two ints, smallest first. Swap the two to get the biggest first.</>,
      <>The <code>{"<Student>"}</code> after Comparable says what we compare with. (You'll meet these angle brackets again as <strong>generics</strong>.)</>,
    ],
    idea: <>The people who wrote <code>Arrays.sort</code> never saw your class. It works because both sides keep the same contract. That is the real power of an interface.</>,
    spec: {
      id: "xmSort", kind: "complete", title: "Rank list in one line",
      task: <>{Q} print the students with the highest marks first. <code>Arrays.sort</code> is already called. Complete <code>compareTo</code> so that more marks comes first.</>,
      ...fill(`import java.util.Arrays;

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

${inMain(`Student[] list = { new Student("Asha", 78), new Student("Ravi", 91), new Student("Meena", 85) };
Arrays.sort(list);
for (Student s : list) {
    System.out.println(s.name + " " + s.marks);
}`)}`, "0"),
      hints: ["Integer.compare(marks, other.marks) would put the lowest first.", "Swap them: Integer.compare(other.marks, marks)"],
      tests: [{ expect: "Ravi 91\nMeena 85\nAsha 78" }],
    },
  },

  Unit10_4: {
    text: [
      <>Files, network connections and doors have one thing in common: if you open them, you must close them, even when something goes wrong in between. You could write <code>close()</code> in a <code>finally</code>. People forget.</>,
      <>Java has a <code>try</code> that remembers. Open the thing in round brackets after <code>try</code>, and Java closes it for you when the block ends, <strong>exception or not</strong>. It's called <strong>try-with-resources</strong>.</>,
    ],
    code: { title: "The shape", code: `try (Door d = new Door()) {
    // use d
}                                  // d.close() is called here, always` },
    more: [<>It works with any class that signs the contract <code>AutoCloseable</code>, which has one method: <code>close()</code>.</>],
    idea: <>Notice the order in the output: the door closes <strong>before</strong> the catch block runs.</>,
    spec: {
      id: "xmClose", kind: "complete", title: "Trip, but close the door",
      task: <>{Q} someone walks in and trips (a division by zero). Make sure the door still closes, without calling <code>close()</code> yourself. Change the line that starts with <code>try</code> so that it opens the Door in round brackets.</>,
      ...fill(`class Door implements AutoCloseable {
    Door() {
        System.out.println("Door opens");
    }

    public void close() {
        System.out.println("Door closes");
    }
}

${inMain(`int zero = 0;
«try (Door d = new Door()) {»
    System.out.println("Walking in");
    System.out.println(10 / zero);
} catch (ArithmeticException e) {
    System.out.println("Tripped: " + e.getMessage());
}`)}`, "try {"),
      hints: ["Declare and create the Door between round brackets, after the word try.", "try (Door d = new Door()) {"],
      tests: [{ expect: "Door opens\nWalking in\nDoor closes\nTripped: / by zero" }],
      requires: [{ re: /try\s*\(/, msg: "Open the Door in the round brackets of try ( ... )." }],
      forbids: [{ re: /\.\s*close\s*\(/, msg: "Don't call close() yourself: Java does it." }],
    },
  },

  Unit10_7: {
    text: [
      <>How can a HashSet with a million words tell you in a moment whether "cat" is in it? It doesn't look at all of them. It <strong>calculates where to look</strong>.</>,
      <>The set keeps a row of <strong>buckets</strong>. It takes the word's <code>hashCode()</code>, and the remainder tells it which bucket the word belongs to. To find the word again, it does the same sum and looks in that one bucket.</>,
      <>Two different words can land in one bucket. That's a <strong>collision</strong>, and it is why <code>equals</code> is still needed: the hash code finds the bucket, <code>equals</code> finds the word inside it.</>,
    ],
    more: [<>"Aa" and "BB" are a famous pair: different words with exactly the same hash code, 2112. We use <code>Math.floorMod</code> instead of <code>%</code> because a hash code may be negative, and a bucket number may not. The real HashSet mixes the bits a little more, but the idea is this one.</>],
    idea: <>Same hash code does <strong>not</strong> mean equal. Equal <strong>must</strong> mean same hash code. Now you know why.</>,
    spec: {
      id: "xmBuckets", kind: "complete", title: "Which bucket?",
      task: <>{Q} in a set with 8 buckets, where does each word go? Fill in the bucket number: <code>Math.floorMod</code> of the word's hash code and 8. Look for the collision.</>,
      ...fill(inMain(`String[] words = { "Aa", "BB", "cat", "dog" };
for (String w : words) {
    int bucket = «Math.floorMod(w.hashCode(), 8)»;
    System.out.println(w + " goes to bucket " + bucket);
}
System.out.println("Aa equals BB? " + "Aa".equals("BB"));`), "-1"),
      hints: ["The word's hash code is w.hashCode()", "Math.floorMod(w.hashCode(), 8)"],
      tests: [{ expect: "Aa goes to bucket 0\nBB goes to bucket 0\ncat goes to bucket 6\ndog goes to bucket 4\nAa equals BB? false" }],
      requires: [{ re: /hashCode\s*\(\s*\)/, msg: "Use the word's own hashCode()." }],
    },
  },

  Unit11_2: {
    text: [
      <>Making a new thread for every small job is like hiring a new worker for every parcel and sending them home after it. Real programs keep a <strong>team</strong> of threads that take one job after another: a <strong>thread pool</strong>.</>,
      <>And there is a second problem: <code>run()</code> returns nothing. A <code>Callable</code> is a job that <strong>gives back an answer</strong>. When you hand it to the team you get a <code>Future</code>, a receipt for an answer that isn't ready yet. <code>get()</code> waits for it.</>,
    ],
    code: { title: "Runnable and Callable", code: `Runnable:           void run()       no answer
Callable<Integer>:  Integer call()   gives an Integer back` },
    idea: <>You say <strong>what</strong> has to be done; the ExecutorService decides <strong>which thread</strong> does it. Always <code>shutdown()</code> the team at the end, or the program never stops.</>,
    spec: {
      id: "xmPool", kind: "complete", title: "Two workers, one sum",
      task: <>{Q} add the numbers from 1 to 100 with a team of two threads: one adds 1 to 50, the other 51 to 100. The first job is handed in. Hand in the second, then add the two answers with <code>get()</code>.</>,
      ...fill(`import java.util.concurrent.Callable;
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

${inMain(`ExecutorService team = Executors.newFixedThreadPool(2);
Future<Integer> first = team.submit(new SumJob(1, 50));
«Future<Integer> second = team.submit(new SumJob(51, 100));
int total = first.get() + second.get();»
System.out.println("Total: " + total);
team.shutdown();`).replace("String[] args)", "String[] args) throws Exception")}`, "int total = 0; // hand in the second job, then add both answers"),
      hints: ["Future<Integer> second = team.submit(new SumJob(51, 100));", "int total = first.get() + second.get();"],
      tests: [{ expect: "Total: 5050" }],
      requires: [{ re: /second\s*\.\s*get\s*\(/, msg: "Get the second answer from its receipt: second.get()" }],
    },
  },

  Unit11_4: {
    text: [
      <><code>synchronized</code> makes threads queue up. For one small counter that's a lot of waiting. Processors have a faster trick: a single instruction that says "<strong>if</strong> the value is still 7, make it 8, <strong>otherwise</strong> tell me I'm late". It's called <strong>compare-and-set</strong>.</>,
      <><code>AtomicInteger</code> is an int in a box that uses this trick. If another thread was quicker, it reads the new value and tries again. No lock and no queue.</>,
    ],
    code: { title: "AtomicInteger", code: `AtomicInteger n = new AtomicInteger(0);
n.incrementAndGet();      // n++ that no thread can interrupt
n.addAndGet(5);           // n += 5
n.get();                  // read it: 6` },
    idea: <>For one number shared by many threads, use an <code>AtomicInteger</code>. When two or more values must change <strong>together</strong>, you still need a lock.</>,
    spec: {
      id: "xmAtomic", kind: "complete", title: "Visitors at two gates",
      task: <>{Q} two gates let in 1000 visitors each and share one counter. Is the total always 2000? Write the line in <code>run()</code> that adds 1 to the AtomicInteger, with no <code>synchronized</code> anywhere.</>,
      ...fill(`import java.util.concurrent.atomic.AtomicInteger;

class Gate extends Thread {
    static AtomicInteger visitors = new AtomicInteger(0);

    public void run() {
        for (int i = 0; i < 1000; i++) {
            «visitors.incrementAndGet();»
        }
    }
}

${inMain(`Gate north = new Gate();
Gate south = new Gate();
north.start();
south.start();
north.join();
south.join();
System.out.println("Visitors: " + Gate.visitors.get());`).replace("String[] args)", "String[] args) throws InterruptedException")}`, YOURS),
      hints: ["The counter is called visitors, and the method means: increment, and get the new value.", "visitors.incrementAndGet();"],
      tests: [{ expect: "Visitors: 2000" }],
      requires: [{ re: /visitors\s*\.\s*(incrementAndGet|getAndIncrement|addAndGet|getAndAdd)\s*\(/, msg: "Use the AtomicInteger's own method to add 1." }],
      forbids: [{ re: /synchronized/, msg: "No lock this time: AtomicInteger doesn't need one." }],
    },
  },

  Unit12_4: {
    text: [
      <>Programmers write small methods that test their code, and a tool called <strong>JUnit</strong> runs them all. JUnit was written long before your class existed. How does it know which methods to run? You stick a label on them: <code>@Test</code>.</>,
      <>Such a label is an <strong>annotation</strong>. You have used one already: <code>@Override</code>. You can make your own with <code>@interface</code>, and reflection can ask any method whether it carries the label.</>,
    ],
    code: { title: "A label, and the question about it", code: `@Retention(RetentionPolicy.RUNTIME)   // keep the label while the program runs
@interface Test {
}

m.isAnnotationPresent(Test.class)     // does this method carry @Test?` },
    idea: <>An annotation does nothing by itself. It is a note stuck on your code, and some program reads the note by <strong>reflection</strong>. JUnit, Spring and Android all work this way.</>,
    spec: {
      id: "xmTester", kind: "complete", title: "Find the tests and run them",
      task: <>{Q} which of the methods marked <code>@Test</code> pass, and which fail? A test fails when it throws an exception. Fill in two places: ask whether the method <code>m</code> is marked, and call it on the object <code>tests</code>.</>,
      ...fill(`import java.lang.annotation.Retention;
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

${inMain(`MathTests tests = new MathTests();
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
System.out.println("Failed: " + failed);`)}`, "false", "// call m on the object tests"),
      hints: ["m.isAnnotationPresent(Test.class) is true or false: put it in the if in place of false.", "m.invoke(tests);"],
      tests: [{ expect: "Failed: halfIsRoundedDown\nPassed: 2\nFailed: 1" }],
      requires: [{ re: /isAnnotationPresent\s*\(\s*Test\s*\.\s*class\s*\)/, msg: "Ask the method for its label: m.isAnnotationPresent(Test.class)" }, { re: /\.\s*invoke\s*\(/, msg: "Call the method with invoke." }],
    },
  },

  Unit12_5: {
    text: [
      <>In Lesson 12.3 a deep copy needed one line for every inner object. With ten classes inside one another, that is a lot of lines, and forgetting one gives a bug that is hard to find.</>,
      <>Serialization already walks through an object and everything inside it. So freeze the object and thaw it at once: the thawed one is a complete, separate copy. No file is needed. A <code>ByteArrayOutputStream</code> keeps the bytes <strong>in memory</strong>.</>,
    ],
    code: { title: "Streams that end in memory", code: `ByteArrayOutputStream box = new ByteArrayOutputStream();
// ... an ObjectOutputStream writes into box ...
byte[] frozen = box.toByteArray();
new ByteArrayInputStream(frozen)     // read from those bytes` },
    idea: <>One generic method can deep-copy <strong>any</strong> Serializable object. It's slower than <code>clone()</code>, and transient fields are lost on the way. That is the price.</>,
    spec: {
      id: "xmFreeze", kind: "complete", title: "Copy anything, all the way down",
      task: <>{Q} a team has a captain inside it. If you copy the team with one general method, does the copy get a captain of its own? The object is frozen for you. Thaw it: read the object from <code>in</code> and return it as a <code>T</code>.</>,
      ...fill(`import java.io.*;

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
}`, "return original; // thaw a new one instead"),
      hints: ["readObject() gives an Object, and the method promises a T: a cast is needed.", "return (T) in.readObject();"],
      tests: [{ expect: "a: Ravi\nb: Asha\nfalse" }],
      requires: [{ re: /\.\s*readObject\s*\(/, msg: "Read the copy from the frozen bytes: in.readObject()" }],
    },
  },

  Unit13_4: {
    text: [
      <>The wheel in our flag, the Ashoka Chakra, has 24 spokes. You could work out 24 end points on paper. Or you could let a loop do it, because each spoke is the one before it, turned a little: 360 / 24 = 15 degrees.</>,
      <>Where does a spoke of length 90 end, if it points in the direction <em>angle</em>? School maths knows: go <code>90 * cos(angle)</code> to the right and <code>90 * sin(angle)</code> down, starting at the centre. Java's <code>Math.cos</code> and <code>Math.sin</code> want the angle in radians, so <code>Math.toRadians</code> comes first.</>,
    ],
    code: { title: "One end point, for 30 degrees", code: `double angle = Math.toRadians(30);
int x = 120 + (int) Math.round(90 * Math.cos(angle));   // 198
int y = 120 + (int) Math.round(90 * Math.sin(angle));   // 165` },
    idea: <>Cos gives the sideways part of a direction, sin the part up or down. Clock hands, loading circles and the turning wheels in games all use these two lines.</>,
    spec: {
      id: "xmChakra", kind: "complete", gui: true, title: "The wheel of the flag",
      task: <>{Q} how do you draw 24 spokes without writing 24 lines? The circle is there, and so is the loop. Work out the end point of spoke <code>i</code> and draw the line from the centre (120, 120) to it.</>,
      ...fill(`import java.awt.*;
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
}`, YOURS),
      picture: (
        <FakeWindow title="Ashoka Chakra" width={180} height={180}>
          <svg width="180" height="180" viewBox="0 0 240 240">
            <rect width="240" height="240" fill="#fff" />
            <g stroke="#000080" fill="none">
              <circle cx="120" cy="120" r="90" />
              {Array.from({ length: 24 }, (_, i) => <line key={i} x1="120" y1="120" x2={120 + 90 * Math.cos((i * Math.PI) / 12)} y2={120 + 90 * Math.sin((i * Math.PI) / 12)} />)}
            </g>
          </svg>
        </FakeWindow>
      ),
      hints: ["Look at the example above the program: only the 30 has become i * 15, and that is already in angle.", "int x = 120 + (int) Math.round(90 * Math.cos(angle));  The same with sin for y.", "g.drawLine(120, 120, x, y);"],
      tests: [{ label: "The checker counts the spokes", look: `javax.swing.JPanel p = FhT.find(f, javax.swing.JPanel.class, 1);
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
System.out.println("Gaps between them: " + gaps);`, expect: "Spokes: 24\nGaps between them: 24" }],
    },
  },
  Unit13_7: {
    text: [
      <>So far your pictures wait for the user. A game doesn't: the ball flies on, even if nobody touches anything. A film works like this too. It shows a new picture many times a second, each a little different.</>,
      <>Swing has a clock for it, <code>javax.swing.Timer</code>. You give it a number of milliseconds and a listener. After <code>start()</code> it calls <code>actionPerformed</code> again and again, as if somebody clicked a button 50 times a second.</>,
    ],
    code: { title: "A clock that clicks for you", code: `Timer timer = new Timer(20, this);   // every 20 milliseconds
timer.start();                       // calls actionPerformed` },
    idea: <>Move a little, call <code>repaint()</code>, wait, and again: every animation is this loop. Never write it with <code>while (true)</code> inside a listener. The window would freeze, because the same thread also paints.</>,
    spec: {
      id: "xmBall", kind: "complete", gui: true, title: "The bouncing ball",
      task: <>{Q} a ball flies to the right and then leaves the window for ever. How do you make it turn round at both walls? Its <code>x</code> must stay between 0 and 250. A <code>step</code> of 5 moves it to the right, and -5 to the left.</>,
      ...fill(`import java.awt.*;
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
}`, "// at a wall: turn step round"),
      picture: <FakeWindow title="Bouncing Ball" width={250} height={90}><svg width="250" height="90"><circle cx="140" cy="45" r="13" fill="#f00" /><path d="M165 45 h55 m-8 -6 l8 6 l-8 6" stroke="#7a8a99" fill="none" strokeWidth="2" /></svg></FakeWindow>,
      hints: ["The right wall is reached when x >= 250, the left one when x <= 0.", "Turning round means the opposite sign: step = -step;", "if (x <= 0 || x >= 250) { step = -step; }"],
      tests: [{ label: "The checker follows the ball for 300 steps", look: `Main p = FhT.find(f, Main.class, 1);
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
System.out.println("Turned round: " + turns + " times");`, expect: "Timer running: true\nLeftmost: 0, rightmost: 250\nTurned round: 6 times" }],
    },
  },

  Unit14_3: {
    text: [
      <>Your browser keeps the pictures of the last pages, so that they needn't be loaded again. But its memory is limited. When it is full, something must go. What? The thing that nobody has used for the <strong>longest time</strong>.</>,
      <>This is called an <strong>LRU cache</strong> (least recently used). Big companies love to ask for it in interviews. In Java it takes ten lines, because <code>LinkedHashMap</code> can do nearly everything already.</>,
    ],
    code: { title: "Two secrets of LinkedHashMap", code: `super(16, 0.75f, true);    // true: a key that is used moves to the end
removeEldestEntry(...)     // asked after every put: shall the oldest one go?` },
    more: [<>16 and 0.75 are the usual numbers for the size of the hash table and for how full it may get before it grows. Only the <code>true</code> is special here.</>],
    idea: <>You didn't write a cache. You took a class that was almost one, and overrode the single method in which it differs. That is what inheritance is good at.</>,
    spec: {
      id: "xmRecent", kind: "complete", title: "Only the last three",
      task: <>{Q} which three pages are still in memory after A, B, C, a second look at A, and then D? There is room for three. Complete <code>removeEldestEntry</code>: the oldest one must go when there are more pairs than <code>room</code>.</>,
      ...fill(`import java.util.LinkedHashMap;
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

${inMain(`Recent<String, String> pages = new Recent<>(3);
pages.put("A", "news");
pages.put("B", "music");
pages.put("C", "maps");
pages.get("A");
pages.put("D", "mail");
System.out.println(pages.keySet());
System.out.println("B is still there: " + pages.containsKey("B"));`)}`, "false"),
      hints: ["The class is a map itself, so it can ask for its own size().", "return size() > room;"],
      tests: [{ expect: "[C, A, D]\nB is still there: false" }],
      requires: [{ re: /size\s*\(\s*\)/, msg: "Compare size() with room." }],
    },
  },

  Unit14_5: {
    text: [
      <>Remove inside a for-each loop, and you get a ConcurrentModificationException. Always? <strong>No.</strong> And that makes this bug so nasty: a test with the wrong numbers finds nothing.</>,
      <>Look at the two questions that the hidden iterator asks. <code>hasNext()</code> only compares its position with the size of the list. The check "was the list changed?" is made in <code>next()</code>.</>,
    ],
    code: { title: "Inside ArrayList, made simple", code: `boolean hasNext() { return position != size; }

E next() {
    if (somebody changed the list) throw new ConcurrentModificationException();
    ...
}` },
    more: [<>Java's documentation says it plainly: this exception is thrown on a "best-effort basis". It is there to help you find bugs. A program must never rely on it.</>],
    idea: <>"It ran without an error" doesn't mean "it is right". Here one item was never looked at, and nobody was told.</>,
    spec: {
      id: "xmEscape", kind: "predict", title: "Who was never asked?",
      task: <>{Q} the loop prints each number and removes 20. After that the position is 2, and the size is 2 as well. What does <code>hasNext()</code> say now? What are the three lines?</>,
      code: inMain(`List<Integer> list = new ArrayList<>(List.of(10, 20, 30));
for (Integer x : list) {
    System.out.println("I see " + x);
    if (x == 20) {
        list.remove(x);
    }
}
System.out.println(list);`, "", "import java.util.ArrayList;\nimport java.util.List;\n\n"),
      solution: "I see 10\nI see 20\n[10, 30]",
      hints: ["10 and 20 were visited, so the position is 2.", "hasNext() asks: is 2 different from the size 2? No. The loop ends, and next() with its check is never called."],
    },
  },

  Unit15_2: {
    text: [
      <>An enum constant can carry a number. Can it also carry <strong>behaviour</strong>? PLUS should add, TIMES should multiply. A switch would do it, but then the rule stands far away from the constant.</>,
      <>Java lets each constant have a body of its own. The enum declares an <code>abstract</code> method, and every constant <strong>must</strong> write it. Forget one, and the program doesn't compile.</>,
    ],
    code: { title: "A constant with a body", code: `PLUS("+") {
    int run(int a, int b) { return a + b; }
},` },
    idea: <>Add a new operation, and the compiler reminds you of everything it needs. With a switch you would have to remember it yourself.</>,
    spec: {
      id: "xmOps", kind: "complete", title: "A calculator in an enum",
      task: <>{Q} what do 7 and 3 give with every operation? PLUS and MINUS are ready. Write the bodies of TIMES and REST, the remainder of a division. The loop finds the new constants by itself.</>,
      ...fill(`enum Op {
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

${inMain(`for (Op op : Op.values()) {
    System.out.println("7 " + op.sign() + " 3 = " + op.run(7, 3));
}`)}`, "0"),
      hints: ["TIMES multiplies: return a * b;", "The remainder of a division is a % b."],
      tests: [{ expect: "7 + 3 = 10\n7 - 3 = 4\n7 * 3 = 21\n7 % 3 = 1" }],
    },
  },

  Unit15_6: {
    text: [
      <>A stream needs no list. <code>Stream.iterate(1, x -&gt; x * 2)</code> begins with 1 and doubles it, for ever: 1, 2, 4, 8... It is <strong>endless</strong>, and still the program doesn't hang. Streams are lazy: each number is made only when somebody asks for it.</>,
      <>Now take a sheet of paper, 0.1 mm thick, and fold it in the middle. It is 0.2 mm thick, then 0.4 mm. How often must you fold it until it reaches the Moon, 384400 km away?</>,
    ],
    code: { title: "Two ways to stop an endless stream", code: `.limit(10)                     // after ten numbers
.takeWhile(x -> x < 1000)      // as soon as one is not below 1000` },
    more: [<>In real life you will hardly get past seven folds. In 2002 the American school student Britney Gallivan folded a very long roll of paper twelve times, and worked out a formula for how much paper that takes.</>],
    idea: <>Doubling looks harmless and then explodes. It is the same reason why binary search needs only 20 looks for a million items, read backwards.</>,
    spec: {
      id: "xmMoon", kind: "complete", title: "How many folds to the Moon?",
      task: <>{Q} how many times must you fold? In units of 0.1 mm, the paper is 1 thick and the Moon is 3844000000000 away. Start an endless stream at <code>1L</code> that doubles, take the numbers while they are smaller than <code>moon</code>, and count them.</>,
      ...fill(inMain(`long moon = 3844000000000L;
long folds = «Stream.iterate(1L, x -> x * 2).takeWhile(x -> x < moon).count()»;
System.out.println("Folds to the Moon: " + folds);`, "", "import java.util.stream.Stream;\n\n"), "0"),
      hints: ["The endless part: Stream.iterate(1L, x -> x * 2)", "Then .takeWhile(x -> x < moon) and .count()"],
      tests: [{ expect: "Folds to the Moon: 42" }],
      requires: [{ re: /Stream\s*\.\s*iterate\s*\(/, msg: "Make the numbers with Stream.iterate." }],
    },
  },
};
