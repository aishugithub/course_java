// CA3 Component 1, Test 2: logic and tracing (Modules 4-6 and Thinking I).
// Every question is a short program to trace by hand: what each assignment
// does to the variables, in order. A timed, one-attempt class test
// (src/kit/TestShell.jsx). Off until the teacher opens the CA3 module.
// Keep the questions in `const quiz = [...]` with double-quoted q: the course
// manifest reads them from there for the class dashboard.

import TestShell from "../kit/TestShell.jsx";

const quiz = [
  { q: "What does this print?",
    code: `int a = 5, b = 9;
a = b;
b = a;
System.out.println(a + " " + b);`,
    options: ["9 5", "5 9", "9 9", "5 5"],
    answer: 2, explain: "a = b makes a 9. The old 5 is gone, so b = a copies 9 back into b. To swap you need a third variable to hold one value first." },
  { q: "Which order of lines really swaps a and b?",
    options: ["temp = a;  a = b;  b = temp;", "a = b;  temp = a;  b = temp;", "temp = a;  b = a;  a = temp;", "temp = b;  a = b;  b = temp;"],
    answer: 0, explain: "Save a in temp before a is overwritten, copy b into a, then give b the saved value. Every other order loses one of the two values." },
  { q: "A student wrote one round of Euclid's GCD like this. What does it print?",
    code: `int a = 48, b = 18;
a = b;
b = a % b;
System.out.println(a + " " + b);`,
    options: ["18 12", "18 0", "12 18", "48 0"],
    answer: 1, explain: "a = b runs first, so a is already 18 when a % b is worked out: 18 % 18 = 0. The remainder should have been 48 % 18 = 12. With b = 0, the next round would divide by zero. Work out the remainder BEFORE a changes." },
  { q: "One round of Euclid's algorithm must turn (a, b) = (48, 18) into (18, 12). Which lines do that?",
    options: ["int r = a % b;  a = b;  b = r;", "a = b;  b = a % b;", "b = a % b;  a = b;", "int r = a % b;  b = r;  a = b;"],
    answer: 0, explain: "r = 48 % 18 = 12 is saved first, then a = 18, then b = 12. In the others a value is overwritten before it is used: (18, 0), (12, 12) and (12, 12)." },
  { q: "What is x at the end?",
    code: `int x = 4;
x = x * 2;
x = x + x;
x -= 3;`,
    options: ["5", "10", "13", "16"],
    answer: 2, explain: "Each line uses the value left by the line before: 4 * 2 = 8, then 8 + 8 = 16, then 16 - 3 = 13." },
  { q: "What does this print?",
    code: `int a = 5;
int b = a++;
int c = ++a;
System.out.println(a + " " + b + " " + c);`,
    options: ["7 5 7", "7 6 7", "6 5 6", "7 5 6"],
    answer: 0, explain: "b = a++ gives b the old value 5, then a becomes 6. c = ++a first makes a 7, then gives c the new value 7." },
  { q: "What does this print?",
    code: `int total = 7, count = 2;
double avg = total / count;
System.out.println(avg);`,
    options: ["3.5", "3.0", "3", "4.0"],
    answer: 1, explain: "total / count is int divided by int, so it gives 3 (the .5 is cut off) BEFORE it is stored in the double. Then it prints as 3.0. Write (double) total / count to get 3.5." },
  { q: "What do these two lines print?",
    code: `System.out.println("Sum: " + 4 + 5);
System.out.println(4 + 5 + " is the sum");`,
    options: ["Sum: 9   and   9 is the sum", "Sum: 45   and   9 is the sum", "Sum: 45   and   45 is the sum", "Sum: 9   and   45 is the sum"],
    answer: 1, explain: "+ works left to right. \"Sum: \" + 4 makes a String, so 5 is joined on: Sum: 45. In the second line 4 + 5 = 9 is added first, as numbers, and only then joined to the String." },
  { q: "What does this print?",
    code: `int n = 472;
int last = n % 10;
n = n / 10;
int middle = n % 10;
System.out.println(last + middle);`,
    options: ["9", "27", "72", "2 7"],
    answer: 0, explain: "472 % 10 = 2. n becomes 472 / 10 = 47, so 47 % 10 = 7. last + middle adds two ints: 2 + 7 = 9." },
  { q: "What does this print?",
    code: `int marks = 85;
if (marks >= 40)
    System.out.println("Pass");
else if (marks >= 80)
    System.out.println("Distinction");
else
    System.out.println("Fail");`,
    options: ["Pass", "Distinction", "Pass, then Distinction", "Fail"],
    answer: 0, explain: "In an if / else if ladder only the FIRST true condition runs. 85 >= 40 is true, so it prints Pass and skips the rest. The bigger cut-off (80) must be checked first." },
  { q: "What does this print?",
    code: `int day = 2;
switch (day) {
    case 1: System.out.print("A");
    case 2: System.out.print("B");
    case 3: System.out.print("C"); break;
    case 4: System.out.print("D");
}`,
    options: ["B", "BC", "BCD", "ABC"],
    answer: 1, explain: "The switch jumps to case 2 and prints B. There is no break, so it falls through into case 3 and prints C, where break stops it." },
  { q: "What happens when this runs?",
    code: `int count = 0, total = 50;
if (count != 0 && total / count > 10)
    System.out.println("High");
else
    System.out.println("Low");`,
    options: ["It prints High", "It prints Low", "It crashes with ArithmeticException (/ by zero)", "It does not compile"],
    answer: 1, explain: "count != 0 is false, and && stops at the first false (short-circuit), so total / count is never worked out. The condition is false and Low is printed." },
  { q: "What does this print?",
    code: `int fact = 0;
for (int i = 1; i <= 4; i++) {
    fact = fact * i;
}
System.out.println(fact);`,
    options: ["24", "10", "1", "0"],
    answer: 3, explain: "fact starts at 0, and 0 times anything is 0, every round. A product must start at 1 (a sum starts at 0). With fact = 1 it would print 24." },
  { q: "This loop reverses the digits of n. What does the last line print?",
    code: `int n = 123, rev = 0;
while (n > 0) {
    rev = rev * 10 + n % 10;
    n = n / 10;
}
System.out.println(n + " " + rev);`,
    options: ["123 321", "0 321", "3 321", "0 123"],
    answer: 1, explain: "Each round takes the last digit off n, so the loop ends when n is 0. rev builds up 3, 32, 321. The original 123 is lost: to print it you must copy n into another variable before the loop." },
  { q: "What does this print?",
    code: `int a = 84, b = 36;
while (b != 0) {
    int r = a % b;
    a = b;
    b = r;
}
System.out.println(a);`,
    options: ["6", "12", "36", "0"],
    answer: 1, explain: "Round 1: r = 84 % 36 = 12, so (a, b) = (36, 12). Round 2: r = 36 % 12 = 0, so (a, b) = (12, 0). b is 0, the loop stops, and a = 12 is the GCD." },
];

export default function UnitCA3_2(props) {
  return (
    <TestShell {...props} unitId="UnitCA3_2" crumb="CA3 COMPONENT 1 › TEST 2" title="Test 2: Logic and Tracing"
      about="Can you follow a program the way Java does? Each question is a short program: trace what every line does to the variables, in order, and pick what happens."
      minutes={30} quiz={quiz} />
  );
}

// For the answer-key check in the preview (no other use).
export const QUESTIONS = quiz;
