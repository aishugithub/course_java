// CA3 Component 1, Test 1: Java syntax (Modules 1-6 and Thinking I).
// A timed, one-attempt class test (src/kit/TestShell.jsx). Off until the
// teacher opens the CA3 module in the admin console.
// Keep the questions in `const quiz = [...]` with double-quoted q: the course
// manifest reads them from there for the class dashboard.

import TestShell from "../kit/TestShell.jsx";

const quiz = [
  { q: "Which is the correct header of the main method?",
    options: ["public static void main(String[] args)", "public void static main(String args)", "static public main(String[] args)", "public static int main(string[] args)"],
    answer: 0, explain: "The JVM looks for exactly public static void main(String[] args). The order public static void matters, String has a capital S, and main returns nothing (void)." },
  { q: "A file named Marks.java contains public class Result { ... }. What happens on javac Marks.java?",
    options: ["It compiles to Marks.class", "It compiles to Result.class", "Compile error: a public class must be in a file with its own name, Result.java", "It compiles, but java Marks prints nothing"],
    answer: 2, explain: "A public class must be saved in a file with the same name: public class Result goes in Result.java. javac stops with \"class Result is public, should be declared in a file named Result.java\"." },
  { q: "What does javac Main.java produce?",
    options: ["Main.exe, machine code for this computer's CPU", "Main.class, bytecode that any JVM can run", "Main.obj, to be linked like a C program", "Nothing: javac runs the program straight away"],
    answer: 1, explain: "javac compiles source code into bytecode in Main.class. The JVM on any machine (Windows, Mac, Linux) runs that same .class file: write once, run anywhere." },
  { q: "Hello.java compiled without errors. Which command runs the program?",
    options: ["java Hello", "java Hello.class", "javac Hello", "run Hello.java"],
    answer: 0, explain: "java takes the class name, not the file name: java Hello. Typing java Hello.class gives \"Could not find or load main class Hello.class\"." },
  { q: "Which declaration compiles?",
    options: ["int phone = 9876543210;", "long phone = 9876543210L;", "bool passed = true;", "char grade = \"A\";"],
    answer: 1, explain: "9876543210 is too big for an int, so it needs a long and the L suffix. Java's type is boolean, not bool. A char takes single quotes: 'A'; \"A\" is a String." },
  { q: "Which is a valid Java variable name?",
    options: ["2ndMark", "total-marks", "totalMarks2", "class"],
    answer: 2, explain: "A name may contain letters, digits, _ and $, but cannot start with a digit (2ndMark), cannot contain - (total-marks reads as total minus marks), and cannot be a keyword (class)." },
  { q: "Which line declares a constant correctly in Java?",
    options: ["const double PI = 3.14159;", "#define PI 3.14159", "final double PI = 3.14159;", "static PI = 3.14159;"],
    answer: 2, explain: "Java uses final: once given a value, PI can never change. const is reserved in Java but not usable, #define belongs to C, and static PI has no type." },
  { q: "double d = 9.75; Which line compiles?",
    options: ["int n = d;", "int n = (int) d;", "int n = int(d);", "int n = (integer) d;"],
    answer: 1, explain: "double to int is narrowing, so Java wants an explicit cast: (int) d, which gives 9 (the fraction is cut off). int n = d; is an error: possible lossy conversion." },
  { q: "byte b = 10; Which line compiles?",
    options: ["b = b + 5;", "b += 5;", "b = b * 2;", "b = 300;"],
    answer: 1, explain: "b + 5 is worked out as an int, and an int cannot go back into a byte without a cast. b += 5 casts back to byte by itself. 300 is outside a byte's range (-128 to 127)." },
  { q: "x is an int. Which if statement compiles?",
    options: ["if (x = 5)", "if (x == 5)", "if (x)", "if x == 5"],
    answer: 1, explain: "Java's if needs a boolean. x == 5 compares. x = 5 assigns and gives an int, and if (x) is an int too: both are errors in Java (but allowed in C). The brackets are compulsory." },
  { q: "Which condition checks that marks is from 40 to 100, both included?",
    options: ["40 <= marks <= 100", "marks >= 40 and marks <= 100", "marks >= 40 && marks <= 100", "marks >= 40 || marks <= 100"],
    answer: 2, explain: "Join two comparisons with && (AND). 40 <= marks <= 100 does not compile: 40 <= marks is a boolean, which cannot be compared with 100. Java has no and keyword, and || would be true for every number." },
  { q: "Which type can NOT be used in a switch?",
    options: ["int", "char", "String", "double"],
    answer: 3, explain: "switch works with int (and byte, short), char, String and enum values. double, float, long and boolean are not allowed." },
  { q: "The loop body is System.out.println(i); Which loop header prints 1, 2, 3, 4, 5?",
    options: ["for (int i = 1, i <= 5, i++)", "for (int i = 1; i < 5; i++)", "for (i = 1 to 5)", "for (int i = 1; i <= 5; i++)"],
    answer: 3, explain: "The three parts are separated by semicolons. i < 5 stops after 4, so 5 needs i <= 5. \"to\" is not Java." },
  { q: "Which do-while loop is written correctly?",
    options: ["do { n--; } while (n > 0);", "do { n--; } while (n > 0)", "do while (n > 0) { n--; }", "do (n > 0) { n--; }"],
    answer: 0, explain: "do, then the body, then while (condition) with a semicolon at the end. The body runs first and the test comes after it, so a do-while always runs at least once (exit-controlled)." },
  { q: "Which line uses the ternary operator correctly?",
    options: ["String r = marks >= 40 ? \"Pass\" : \"Fail\";", "String r = marks >= 40 : \"Pass\" ? \"Fail\";", "String r = if (marks >= 40) \"Pass\" else \"Fail\";", "String r = marks >= 40 ? \"Pass\", \"Fail\";"],
    answer: 0, explain: "condition ? value-if-true : value-if-false. The ? comes first, then the :. An if statement cannot sit on the right of =." },
];

export default function UnitCA3_1(props) {
  return (
    <TestShell {...props} unitId="UnitCA3_1" crumb="CA3 COMPONENT 1 › TEST 1" title="Test 1: Java Syntax"
      about="How well do you know the language? Program structure, compiling and running, data types, variables, constants, casting, operators, if, switch and loops, from Modules 1 to 6 and Thinking I."
      minutes={30} quiz={quiz} />
  );
}

// For the answer-key check in the preview (no other use).
export const QUESTIONS = quiz;
