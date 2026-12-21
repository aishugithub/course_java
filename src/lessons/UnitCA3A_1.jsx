// CA3 Component 2, Assignment 1: Java syntax (syllabus Unit I: Modules 1-7 and Thinking I).
// An assignment that everyone finishes (src/kit/AssignmentShell.jsx): a wrong
// choice brings a hint, a program can be guided line by line. Off until the
// teacher opens the CA3A module in the admin console.
// Keep the questions in `const quiz = [...]` with double-quoted q: the course
// manifest reads them from there for the class dashboard. In a program spec
// `kind` comes before `id` (see AssignmentShell.jsx). Comment lines in a
// solution are what the line-by-line guide shows for the code line under them.

import AssignmentShell from "../kit/AssignmentShell.jsx";

const Q = ({ children }) => <><strong>The question:</strong> {children}</>;

const quiz = [
  // ── Part A: choose the answer ──
  { q: "Which line prints Hi and then moves to the next line?",
    options: ["System.out.println(\"Hi\");", "system.out.println(\"Hi\");", "System.out.printline(\"Hi\");", "System.Out.println(\"Hi\");"],
    answer: 0,
    hints: ["Java is case-sensitive: System is a class, so it starts with a capital S. out is a field inside it, all small letters.",
      "The method that prints and then moves to a new line is println: print + ln (line). There is no method called printline."],
    explain: "System.out.println(\"Hi\"); Capital S in System, small o in out, and the method is println. system (small s), Out (capital O) and printline do not exist, so they do not compile." },
  { q: "Which of these is NOT a comment in Java?",
    options: ["// total of all marks", "/* total of all marks */", "/** total of all marks */", "# total of all marks"],
    answer: 3,
    hints: ["Java has three kinds of comments: single-line, multi-line, and documentation comments. Three of the options are those three.",
      "Single-line comments start with two slashes; the other two start with a slash and a star. Which option starts with neither?"],
    explain: "# is a comment in Python and in shell scripts, not in Java. Java has // single-line, /* ... */ multi-line and /** ... */ documentation comments (used by the javadoc tool)." },
  { q: "float f = 3.5; does not compile. Why?",
    options: ["3.5 is a double literal; a float needs 3.5f", "float cannot hold a number with a decimal point", "The variable name f is a keyword", "A float must be declared with final"],
    answer: 0,
    hints: ["In Java, a number with a decimal point written in the code (a literal) has a type of its own. Which type is the default for 3.5?",
      "A decimal literal is a double (8 bytes). Putting a double into a float (4 bytes) is narrowing, so Java refuses unless you mark the literal as a float."],
    explain: "Every decimal literal is a double by default. double to float may lose precision, so Java wants 3.5f (or a cast). float f = 3.5f; compiles." },
  { q: "What is the value of x after int x = 'A' + 1; runs?",
    options: ["66", "B", "'B'", "Compile error: a char cannot be added to an int"],
    answer: 0,
    hints: ["A char is stored as a number: its Unicode (ASCII) code. What is the code of 'A'?",
      "'A' is 65. In 'A' + 1 the char is promoted to an int, and x is an int, so x holds a number, not a letter."],
    explain: "'A' has the code 65, so 'A' + 1 is the int 66, and x is an int: it holds 66. To get the letter B you would need char c = (char) ('A' + 1);" },
  { q: "What does double avg = 7 / 2; store in avg?",
    options: ["3.0", "3.5", "3", "Compile error"],
    answer: 0,
    hints: ["Look at the right-hand side on its own, before it is stored. What types are 7 and 2?",
      "7 / 2 is int divided by int, so Java does integer division first (the fraction is cut off). Only then is the result widened to a double."],
    explain: "7 / 2 is integer division: 3. Storing 3 in a double gives 3.0. To get 3.5, make one side a double first: 7.0 / 2 or (double) 7 / 2." },
  { q: "A student is eligible if attendance (att) is at least 75 AND marks are at least 40. Which condition is right?",
    options: ["att >= 75 && marks >= 40", "att >= 75 and marks >= 40", "att => 75 && marks => 40", "75 <= att <= 100 && marks >= 40"],
    answer: 0,
    hints: ["Java writes AND as a symbol, not as a word. And \"at least\" is written with >= (the > comes first).",
      "75 <= att <= 100 works in maths but not in Java: 75 <= att is a boolean, and a boolean cannot be compared with 100."],
    explain: "att >= 75 && marks >= 40. Java's AND is &&, \"at least\" is >= (=> is not an operator), and a range needs two comparisons joined with &&: att >= 75 && att <= 100." },
  { q: "grade is a char. Which case label is correct inside switch (grade)?",
    options: ["case 'A':", "case \"A\":", "case A:", "case 'A';"],
    answer: 0,
    hints: ["The case value must be the same type as the switch value. grade is a char: how is a char written in Java?",
      "A char is written in single quotes. And look at the end of the label: a case label ends with a colon, not a semicolon."],
    explain: "case 'A': A char literal in single quotes, followed by a colon. \"A\" is a String (wrong type), A alone is a variable name, and a semicolon does not end a case label." },
  { q: "Which line creates a Scanner that reads what the user types on the keyboard?",
    options: ["Scanner sc = new Scanner(System.in);", "Scanner sc = new Scanner();", "Scanner sc = Scanner(System.in);", "scanner sc = new scanner(System.in);"],
    answer: 0,
    hints: ["A Scanner is an object, so it is made with the keyword new. And it must be told where to read from.",
      "The keyboard is System.in (just as the screen is System.out). Class names start with a capital letter: Scanner."],
    explain: "Scanner sc = new Scanner(System.in); new makes the object, System.in is the keyboard, and the class is Scanner with a capital S. Remember import java.util.Scanner; at the top." },
  { q: "Which line creates an array that holds 5 int values?",
    options: ["int[] marks = new int[5];", "int marks[5];", "int[] marks = new int(5);", "int marks = new int[5];"],
    answer: 0,
    hints: ["In Java an array is an object: it is made with new, and the size goes in square brackets.",
      "The variable must have an array type too: int[] (the square brackets say \"array of int\"). int marks is just one int."],
    explain: "int[] marks = new int[5]; makes 5 boxes, marks[0] to marks[4], all 0. int marks[5]; is C syntax, new int(5) uses the wrong brackets, and int marks is not an array variable." },
  { q: "marks is an int array. Which expression gives the number of boxes in it?",
    options: ["marks.length", "marks.length()", "marks.size()", "length(marks)"],
    answer: 0,
    hints: ["For an array, the length is a field, not a method: so no brackets after it.",
      "length() with brackets is for a String, and size() is for collections like ArrayList. An array has neither."],
    explain: "marks.length, with no brackets: it is a field every array has. A String uses name.length() (a method). Use marks.length in loops: for (int i = 0; i < marks.length; i++)." },

  // ── Part B: write the program ──
  { q: "Program: Student card with variables",
    program: {
      kind: "write", id: "a1Card", title: "Student card with variables",
      task: <><Q>store a student's details in four variables of the right types and print them as a card.</Q> Make <code>rollNo</code> (int, 12), <code>cgpa</code> (double, 8.5), <code>grade</code> (char, A) and <code>passed</code> (boolean, true). Print each one with its label, using the variables (not the values typed inside the quotes).</>,
      hints: ["Four declarations, one per type: int rollNo = 12; then double, char and boolean the same way. A char goes in single quotes: 'A'.",
        "Print with the label in quotes and the variable after a +: System.out.println(\"Roll number: \" + rollNo);"],
      tests: [{ inputs: [], expect: "Roll number: 12\nCGPA: 8.5\nGrade: A\nPassed: true" }],
      requires: [
        { re: /\bint\s+rollNo\s*=\s*12\s*;/, msg: "Declare int rollNo = 12;" },
        { re: /\bdouble\s+cgpa\s*=\s*8\.5\s*;/, msg: "Declare double cgpa = 8.5;" },
        { re: /\bchar\s+grade\s*=\s*'A'\s*;/, msg: "Declare char grade = 'A'; (single quotes)" },
        { re: /\bboolean\s+passed\s*=\s*true\s*;/, msg: "Declare boolean passed = true;" },
      ],
      forbids: [{ re: /"[^"\n]*(\b12\b|8\.5|\btrue\b|: A)[^"\n]*"/, msg: "Print the variables, not the values typed inside the quotes: \"Roll number: \" + rollNo" }],
      solution: `// Every Java program lives inside a class. The file is Main.java.
public class Main {
    // main is where the program starts running.
    public static void main(String[] args) {
        // int: a whole number. The roll number has no fraction.
        int rollNo = 12;
        // double: a number with a decimal point, like a CGPA.
        double cgpa = 8.5;
        // char: ONE character, written in single quotes.
        char grade = 'A';
        // boolean: only true or false.
        boolean passed = true;
        // The label is text in quotes; + joins the variable's value to it.
        System.out.println("Roll number: " + rollNo);
        // Same idea for each line of the card.
        System.out.println("CGPA: " + cgpa);
        System.out.println("Grade: " + grade);
        System.out.println("Passed: " + passed);
    // This brace closes main.
    }
// This brace closes the class.
}`,
    } },
  { q: "Program: Casting a price and an average",
    program: {
      kind: "write", id: "a1Cast", title: "Casting a price and an average",
      task: <><Q>turn a price with paise into whole rupees, and find the true average of two whole numbers.</Q> Start with <code>double price = 99.75;</code> and store it in an int <code>rupees</code> with a cast. Then with <code>int total = 7, count = 2;</code> work out <code>double avg</code> so that it is 3.5, not 3.0.</>,
      hints: ["double to int is narrowing, so Java needs an explicit cast: int rupees = (int) price; (the .75 is cut off, not rounded).",
        "total / count is int / int = 3. Cast one side to double BEFORE dividing: (double) total / count."],
      tests: [{ inputs: [], expect: "Rupees: 99\nAverage: 3.5" }],
      requires: [
        { re: /\(\s*int\s*\)\s*price/, msg: "Use a cast: (int) price" },
        { re: /\(\s*double\s*\)\s*total/, msg: "Cast total to double before dividing: (double) total / count" },
      ],
      forbids: [{ re: /"[^"\n]*(99|3\.5)[^"\n]*"/, msg: "Print the variables, not the values typed inside the quotes." }],
      solution: `public class Main {
    public static void main(String[] args) {
        // A price with paise: a double.
        double price = 99.75;
        // (int) casts double to int: the .75 is cut off (not rounded).
        int rupees = (int) price;
        // Two whole numbers on one line, separated by a comma.
        int total = 7, count = 2;
        // Cast total to double FIRST, so the division keeps the .5
        double avg = (double) total / count;
        System.out.println("Rupees: " + rupees);
        System.out.println("Average: " + avg);
    }
}`,
    } },
  { q: "Program: A constant for the seats in a row",
    program: {
      kind: "write", id: "a1Const", title: "A constant for the seats in a row",
      task: <><Q>a hall has 30 seats in every row and 4 rows. Print the total number of seats.</Q> The 30 never changes, so make it a constant <code>SEATS_PER_ROW</code>. Keep the rows in a variable <code>rows</code>, and let Java multiply.</>,
      hints: ["A constant is declared with final: final int SEATS_PER_ROW = 30; By custom its name is in CAPITALS with underscores.",
        "int rows = 4; then print \"Total seats: \" + (SEATS_PER_ROW * rows). The brackets make Java multiply before joining to the text."],
      tests: [{ inputs: [], expect: "Total seats: 120" }],
      requires: [{ re: /\bfinal\s+int\s+SEATS_PER_ROW\s*=\s*30\s*;/, msg: "Declare the constant: final int SEATS_PER_ROW = 30;" }, { re: /\bint\s+rows\s*=\s*4\s*;/, msg: "Keep the rows in int rows = 4;" }],
      forbids: [{ re: /\b120\b/, msg: "Let Java multiply: do not type 120 yourself." }],
      solution: `public class Main {
    public static void main(String[] args) {
        // final makes a constant: its value can never change.
        final int SEATS_PER_ROW = 30;
        // The number of rows is an ordinary variable.
        int rows = 4;
        // Brackets: multiply first, then join the answer to the text.
        System.out.println("Total seats: " + (SEATS_PER_ROW * rows));
    }
}`,
    } },
  { q: "Program: Quotient and remainder",
    program: {
      kind: "write", id: "a1Divide", title: "Quotient and remainder",
      task: <><Q>read two whole numbers and print how many times the second goes into the first (the quotient) and what is left over (the remainder).</Q> Use a Scanner. Ask with <code>First number: </code> and <code>Second number: </code> (print, not println, so the number is typed on the same line).</>,
      hints: ["import java.util.Scanner; at the very top, then Scanner sc = new Scanner(System.in); and int a = sc.nextInt();",
        "int / int gives the quotient (17 / 5 is 3) and % gives the remainder (17 % 5 is 2)."],
      tests: [
        { inputs: ["17", "5"], expect: "First number: 17\nSecond number: 5\nQuotient: 3\nRemainder: 2" },
        { inputs: ["29", "4"], expect: "First number: 29\nSecond number: 4\nQuotient: 7\nRemainder: 1", hidden: true, why: "Use / and % on the numbers read, not fixed values." },
      ],
      requires: [{ re: /import\s+java\.util\.Scanner\s*;/, msg: "Add import java.util.Scanner; at the top." }],
      solution: `// Scanner lives in the package java.util: import it first.
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        // A Scanner that reads from the keyboard (System.in).
        Scanner sc = new Scanner(System.in);
        // print (not println) keeps the cursor on the same line.
        System.out.print("First number: ");
        // nextInt() reads the whole number the user types.
        int a = sc.nextInt();
        System.out.print("Second number: ");
        int b = sc.nextInt();
        // int / int: the whole-number part only.
        System.out.println("Quotient: " + (a / b));
        // % gives what is left over after dividing.
        System.out.println("Remainder: " + (a % b));
    }
}`,
    } },
  { q: "Program: Marks with shortcut operators",
    program: {
      kind: "write", id: "a1Short", title: "Marks with shortcut operators",
      task: <><Q>a student has 40 marks. Add a bonus of 10, then 1 more for neatness, then take off 5 for a late submission. Print the final marks.</Q> Start with <code>int marks = 40;</code> and use the shortcut operators: <code>+=</code> for the bonus, <code>++</code> for the 1, and <code>-=</code> for the 5.</>,
      hints: ["marks += 10; is short for marks = marks + 10; In the same way, marks -= 5; is marks = marks - 5;",
        "marks++; adds exactly 1. Do the three steps in order, then print \"Marks: \" + marks."],
      tests: [{ inputs: [], expect: "Marks: 46" }],
      requires: [{ re: /marks\s*\+=\s*10/, msg: "Add the bonus with marks += 10;" }, { re: /marks\s*\+\+|\+\+\s*marks/, msg: "Add 1 with marks++;" }, { re: /marks\s*-=\s*5/, msg: "Take off 5 with marks -= 5;" }],
      forbids: [{ re: /\b46\b/, msg: "Let Java work it out: do not type 46 yourself." }],
      solution: `public class Main {
    public static void main(String[] args) {
        // The marks we start with.
        int marks = 40;
        // += adds to the variable: marks = marks + 10 (now 50).
        marks += 10;
        // ++ adds exactly 1 (now 51).
        marks++;
        // -= takes away: marks = marks - 5 (now 46).
        marks -= 5;
        System.out.println("Marks: " + marks);
    }
}`,
    } },
  { q: "Program: Can I vote?",
    program: {
      kind: "write", id: "a1Vote", title: "Can I vote?",
      task: <><Q>read a person's age and say whether they can vote (18 or more). If not, say in how many years they can.</Q> Ask with <code>Age: </code>. Print <code>You can vote.</code> or, for example for 15, <code>You can vote in 3 years.</code></>,
      hints: ["Read the age with sc.nextInt(), then if (age >= 18) { ... } else { ... }",
        "The years still to wait are 18 - age. Print \"You can vote in \" + (18 - age) + \" years.\""],
      tests: [
        { inputs: ["20"], expect: "Age: 20\nYou can vote." },
        { inputs: ["15"], expect: "Age: 15\nYou can vote in 3 years.", hidden: true, why: "Under 18: print how many years are left, 18 - age." },
        { inputs: ["18"], expect: "Age: 18\nYou can vote.", hidden: true, why: "18 itself can vote: use >= 18." },
      ],
      requires: [{ re: /\bif\s*\(/, msg: "Use an if ... else." }],
      solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Age: ");
        int age = sc.nextInt();
        // >= 18 so that 18 itself can vote.
        if (age >= 18) {
            System.out.println("You can vote.");
        // else: every age below 18 comes here.
        } else {
            // 18 - age is how many years are still left.
            System.out.println("You can vote in " + (18 - age) + " years.");
        }
    }
}`,
    } },
  { q: "Program: Day of the week with switch",
    program: {
      kind: "write", id: "a1Day", title: "Day of the week with switch",
      task: <><Q>read a day number from 1 to 7 and print the day's name (1 is Monday, 7 is Sunday). Any other number prints <code>Invalid day</code>.</Q> Ask with <code>Day number: </code>, and use a <code>switch</code>.</>,
      hints: ["switch (day) { case 1: System.out.println(\"Monday\"); break; case 2: ... }",
        "Every case needs its break, or Java falls through into the next case. default: catches every other number: print Invalid day there."],
      tests: [
        { inputs: ["3"], expect: "Day number: 3\nWednesday" },
        { inputs: ["7"], expect: "Day number: 7\nSunday", hidden: true },
        { inputs: ["1"], expect: "Day number: 1\nMonday", hidden: true, why: "Check for a missing break: does case 1 fall through?" },
        { inputs: ["9"], expect: "Day number: 9\nInvalid day", hidden: true, why: "Numbers outside 1 to 7 go to default." },
      ],
      requires: [{ re: /\bswitch\s*\(/, msg: "Use a switch." }, { re: /\bdefault\s*:/, msg: "Add default: for the invalid numbers." }],
      solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Day number: ");
        int day = sc.nextInt();
        // switch jumps straight to the case that matches day.
        switch (day) {
            // break ends the switch, so the next case does not run too.
            case 1: System.out.println("Monday"); break;
            case 2: System.out.println("Tuesday"); break;
            case 3: System.out.println("Wednesday"); break;
            case 4: System.out.println("Thursday"); break;
            case 5: System.out.println("Friday"); break;
            case 6: System.out.println("Saturday"); break;
            case 7: System.out.println("Sunday"); break;
            // default runs when no case matched.
            default: System.out.println("Invalid day");
        }
    }
}`,
    } },
  { q: "Program: Times table with a for loop",
    program: {
      kind: "write", id: "a1Table", title: "Times table with a for loop",
      task: <><Q>read a number and print its times table from 1 to 10.</Q> Ask with <code>Number: </code>. For 7 the lines are <code>7 x 1 = 7</code> up to <code>7 x 10 = 70</code>. Use a <code>for</code> loop.</>,
      hints: ["for (int i = 1; i <= 10; i++) { ... } runs the body ten times, with i = 1, 2, ..., 10.",
        "Inside the loop: System.out.println(n + \" x \" + i + \" = \" + (n * i)); The brackets around n * i make Java multiply before joining."],
      tests: [
        { inputs: ["7"], expect: Array.from({ length: 10 }, (_, i) => `7 x ${i + 1} = ${7 * (i + 1)}`).join("\n").replace(/^/, "Number: 7\n") },
        { inputs: ["12"], expect: Array.from({ length: 10 }, (_, i) => `12 x ${i + 1} = ${12 * (i + 1)}`).join("\n").replace(/^/, "Number: 12\n"), hidden: true, why: "Use the number read, not 7." },
      ],
      requires: [{ re: /\bfor\s*\(/, msg: "Use a for loop." }],
      solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Number: ");
        int n = sc.nextInt();
        // start at 1; keep going while i <= 10; add 1 after each round.
        for (int i = 1; i <= 10; i++) {
            // (n * i) in brackets: multiply first, then join to the text.
            System.out.println(n + " x " + i + " = " + (n * i));
        }
    }
}`,
    } },
  { q: "Program: Countdown with a while loop",
    program: {
      kind: "write", id: "a1Count", title: "Countdown with a while loop",
      task: <><Q>read a starting number and count down to 1, one number per line, then print <code>Go!</code></Q> Ask with <code>Start from: </code>. Use a <code>while</code> loop.</>,
      hints: ["while (n >= 1) { ... } keeps going as long as n is 1 or more.",
        "Inside the loop print n, then n--; so the loop moves towards its end. After the loop, print Go!"],
      tests: [
        { inputs: ["5"], expect: "Start from: 5\n5\n4\n3\n2\n1\nGo!" },
        { inputs: ["3"], expect: "Start from: 3\n3\n2\n1\nGo!", hidden: true, why: "Count down from the number read." },
      ],
      requires: [{ re: /\bwhile\s*\(/, msg: "Use a while loop." }],
      forbids: [{ re: /\bfor\s*\(/, msg: "Use while here, not for." }],
      solution: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Start from: ");
        int n = sc.nextInt();
        // The test comes first: the body runs while n is 1 or more.
        while (n >= 1) {
            System.out.println(n);
            // Count down, or the loop would never end.
            n--;
        }
        // After the loop has finished.
        System.out.println("Go!");
    }
}`,
    } },
  { q: "Program: Marks in an array",
    program: {
      kind: "write", id: "a1Array", title: "Marks in an array",
      task: <><Q>keep five marks (72, 85, 64, 90, 58) in one array, print each with its number, then print the total.</Q> Print <code>Mark 1: 72</code> to <code>Mark 5: 58</code>, then <code>Total: ...</code>. Use a loop with <code>marks.length</code>, and let Java add up the total.</>,
      hints: ["int[] marks = {72, 85, 64, 90, 58}; makes the array with its values. Boxes are numbered from 0: marks[0] is 72.",
        "for (int i = 0; i < marks.length; i++) { ... } visits every box. Print \"Mark \" + (i + 1) + \": \" + marks[i] and add marks[i] to a total that starts at 0."],
      tests: [{ inputs: [], expect: "Mark 1: 72\nMark 2: 85\nMark 3: 64\nMark 4: 90\nMark 5: 58\nTotal: 369" }],
      requires: [{ re: /int\s*\[\s*\]\s*marks\s*=/, msg: "Keep the marks in an array: int[] marks = {72, 85, 64, 90, 58};" }, { re: /marks\.length/, msg: "Use marks.length in the loop." }],
      forbids: [{ re: /\b369\b/, msg: "Let Java add up the total: do not type 369 yourself." }],
      solution: `public class Main {
    public static void main(String[] args) {
        // An array: five int boxes, filled with these values.
        int[] marks = {72, 85, 64, 90, 58};
        // The total starts at 0 and grows inside the loop.
        int total = 0;
        // i goes 0, 1, 2, 3, 4: every box. marks.length is 5.
        for (int i = 0; i < marks.length; i++) {
            // Box i is mark number i + 1 for people.
            System.out.println("Mark " + (i + 1) + ": " + marks[i]);
            // Add this box to the running total.
            total += marks[i];
        }
        System.out.println("Total: " + total);
    }
}`,
    } },
];

export default function UnitCA3A_1(props) {
  return (
    <AssignmentShell {...props} unitId="UnitCA3A_1" crumb="CA3 COMPONENT 2 › ASSIGNMENT 1" title="Assignment 1: Java Syntax"
      about="Syllabus Unit I: program structure, comments, data types, casting, constants, operators, if, switch, loops, Scanner and arrays (Modules 1 to 7 and Thinking I). First choose the right Java, then write it yourself."
      minutes={60} quiz={quiz} />
  );
}

// For selfTest (every model program passes) and the answer-key check.
export const QUESTIONS = quiz;
export const EXERCISES = Object.fromEntries(quiz.filter((x) => x.program).map((x) => [x.program.id, x.program]));
