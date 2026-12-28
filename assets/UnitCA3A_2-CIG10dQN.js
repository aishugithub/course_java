import{j as e}from"./index-DLTcaOo9.js";import{A as s}from"./AssignmentShell-Jggpc7u6.js";import"./Lesson-BsT-9G_Z.js";import"./CodeExercise-Cat7_EQq.js";import"./programs-B0BxXokt.js";import"./TestShell-j3ewzphX.js";const n=({children:t})=>e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"The question:"})," ",t]}),r=(...t)=>t.join(`
`),i=[{q:"What does this print?",code:`int sum = 0;
for (int i = 1; i <= 10; i += 3) {
    sum += i;
}
System.out.println(sum);`,options:["22","55","12","21"],answer:0,hints:["i does not go up by 1 here: i += 3. Write down every value i takes while i <= 10.","i is 1, 4, 7, 10 (13 is too big, so the loop stops). sum adds each of them."],explain:"i takes 1, 4, 7 and 10; 13 fails i <= 10. sum = 1 + 4 + 7 + 10 = 22. 55 would be 1 + 2 + ... + 10 (i++), and 12 forgets the 10 (i < 10)."},{q:"What does this print?",code:`int n = 4071, count = 0;
while (n > 0) {
    n = n / 10;
    count++;
}
System.out.println(count);`,options:["4","3","12","4071"],answer:0,hints:["n / 10 drops the last digit: 4071 / 10 is 407. Trace n round by round and count the rounds.","n goes 4071 → 407 → 40 → 4 → 0. The loop stops when n is 0. How many times did count++ run?"],explain:"Each round removes one digit: 407, 40, 4, 0. Four rounds, so count is 4: this loop counts the digits. 12 would be the SUM of the digits (that needs n % 10)."},{q:"What does this print?",code:`int marks = 85;
if (marks >= 40) {
    System.out.println("Pass");
} else if (marks >= 75) {
    System.out.println("Distinction");
} else {
    System.out.println("Fail");
}`,options:["Pass","Distinction","Pass, then Distinction on the next line","Fail"],answer:0,hints:["In an if / else if chain, Java tests the conditions from the top and runs ONLY the first one that is true.","Is 85 >= 40? Once that is true, the else if is never even tested. (The order of the conditions is the bug in this program.)"],explain:"85 >= 40 is true, so Java prints Pass and skips the rest of the chain. Distinction can never be printed: the stricter test (>= 75) must come FIRST."},{q:"What does this print?",code:`int day = 2;
switch (day) {
    case 1: System.out.print("A");
    case 2: System.out.print("B");
    case 3: System.out.print("C");
        break;
    default: System.out.print("D");
}`,options:["BC","B","BCD","ABC"],answer:0,hints:["switch jumps straight to case 2. What happens after case 2's print, when there is no break?","Without break, Java falls through and runs the next case's statements too, until it meets a break."],explain:"Java jumps to case 2 and prints B. There is no break, so it falls through into case 3 and prints C, then meets break and leaves. D is never reached. Output: BC"},{q:"What does this print?",code:`for (int i = 1; i <= 6; i++) {
    if (i == 3) continue;
    if (i == 5) break;
    System.out.print(i + " ");
}`,options:["1 2 4","1 2","1 2 4 5","1 2 3 4"],answer:0,hints:["continue skips the REST of this round only; the loop goes on with the next i. break leaves the loop completely.","i = 1, 2: printed. i = 3: continue (skipped). i = 4: printed. i = 5: break."],explain:"1 and 2 are printed; at 3 continue skips the print; 4 is printed; at 5 break ends the loop before printing, so 5 and 6 never appear. Output: 1 2 4"},{q:"What does this print?",code:`for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print(j);
    }
    System.out.println();
}`,options:[`1
12
123`,`1
22
333`,`123
12
1`,`111
222
333`],answer:0,hints:["The outer loop makes the rows (i = 1, 2, 3). The inner loop runs i times on each row, and prints j, not i.","Row i = 2: j goes 1, 2, so the row is 12. println() after the inner loop ends the row."],explain:"Row 1 prints j = 1; row 2 prints 1 2; row 3 prints 1 2 3, each row ended by println(). Printing i instead of j would give 1, 22, 333."},{q:"What does this print?",code:`int[] a = {3, 8, 2, 9, 4};
int pos = 0;
for (int i = 1; i < a.length; i++) {
    if (a[i] < a[pos]) pos = i;
}
System.out.println(pos + " " + a[pos]);`,options:["2 2","0 3","4 4","1 2"],answer:0,hints:["pos remembers WHERE the smallest value seen so far is, not the value itself. Boxes are numbered from 0.","Start: pos = 0 (value 3). i = 2: is a[2] = 2 smaller than 3? Then pos becomes 2. Does anything later beat 2?"],explain:"The loop finds the position of the smallest value. a[2] = 2 is the smallest, and nothing after it is smaller, so pos is 2 and a[pos] is 2. Output: 2 2"},{q:"This loop is meant to reverse the array. What does it print?",code:`int[] a = {1, 2, 3, 4};
for (int i = 0; i < a.length; i++) {
    int t = a[i];
    a[i] = a[a.length - 1 - i];
    a[a.length - 1 - i] = t;
}
System.out.println(a[0] + " " + a[1] + " " + a[2] + " " + a[3]);`,options:["1 2 3 4","4 3 2 1","4 2 3 1","An ArrayIndexOutOfBoundsException"],answer:0,hints:["Each round swaps a[i] with its partner from the other end. Trace all FOUR rounds, not just the first two.","Rounds i = 0 and 1 reverse the array to 4 3 2 1. Rounds i = 2 and 3 swap the same pairs again..."],explain:"The loop runs over the whole array, so every pair is swapped twice: once to reverse it, once more to put it back. Output: 1 2 3 4. A reverse loop must stop halfway: i < a.length / 2."},{q:"What does this print?",code:`int[][] m = {{1, 2, 3},
             {4, 5, 6},
             {7, 8, 10}};
int s = 0;
for (int i = 0; i < 3; i++) {
    s += m[i][2 - i];
}
System.out.println(s);`,options:["15","16","45","12"],answer:0,hints:["m[row][col]. Work out the column 2 - i for each row: i = 0, 1, 2.","The boxes are m[0][2], m[1][1] and m[2][0]: the diagonal from top-right to bottom-left."],explain:"m[0][2] = 3, m[1][1] = 5, m[2][0] = 7, so s = 15: the second (anti) diagonal, where row + col = 2. 16 would be the main diagonal m[i][i] = 1 + 5 + 10."},{q:"This program should say whether n is prime. Which condition goes in the blank?",code:`int n = 21;
boolean prime = n > 1;
for (int d = 2; ______; d++) {
    if (n % d == 0) {
        prime = false;
        break;
    }
}`,options:["d * d <= n","d <= n","d < n / 2","n % d != 0"],answer:0,hints:["Try each condition with a few numbers. With d <= n, d reaches n itself: does n % n == 0 for every n?","Try n = 4 with d < n / 2: 4 / 2 is 2, so is d = 2 ever tested? And n % d != 0 stops the loop at the first divisor without marking it."],explain:"A divisor larger than the square root always has a partner smaller than it, so testing d while d * d <= n is enough. d <= n tests n itself and calls every number non-prime; d < n / 2 misses 4; n % d != 0 ends the loop at a divisor without setting prime to false."},{q:"Program: The largest of three",program:{kind:"write",id:"a2Largest",title:"The largest of three",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"read three whole numbers and print the largest."})," Ask with ",e.jsx("code",{children:"First: "}),", ",e.jsx("code",{children:"Second: "})," and ",e.jsx("code",{children:"Third: "}),", then print ",e.jsx("code",{children:"Largest: ..."})]}),hints:["Keep the best so far: int largest = a; then compare it with b, and then with c.","if (b > largest) largest = b; and the same for c. After both tests, largest really is the largest."],tests:[{inputs:["4","9","2"],expect:`First: 4
Second: 9
Third: 2
Largest: 9`},{inputs:["7","3","5"],expect:`First: 7
Second: 3
Third: 5
Largest: 7`,hidden:!0,why:"The first number can be the largest."},{inputs:["2","6","8"],expect:`First: 2
Second: 6
Third: 8
Largest: 8`,hidden:!0,why:"The last number can be the largest."},{inputs:["5","5","1"],expect:`First: 5
Second: 5
Third: 1
Largest: 5`,hidden:!0,why:"Two numbers can be equal."}],solution:`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("First: ");
        int a = sc.nextInt();
        System.out.print("Second: ");
        int b = sc.nextInt();
        System.out.print("Third: ");
        int c = sc.nextInt();
        // Assume the first is the largest until something beats it.
        int largest = a;
        // Is b bigger than the best so far? Then b is the new best.
        if (b > largest) largest = b;
        // Same test for c: after this, largest is the largest of all three.
        if (c > largest) largest = c;
        System.out.println("Largest: " + largest);
    }
}`}},{q:"Program: Marks to grade",program:{kind:"write",id:"a2Grade",title:"Marks to grade",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"read marks out of 100 and print the grade: 90 or more A, 75 or more B, 60 or more C, 40 or more D, below 40 F."})," Ask with ",e.jsx("code",{children:"Marks: "}),", print ",e.jsx("code",{children:"Grade: ..."})]}),hints:["Use one if / else if / else chain. Java stops at the first true condition, so put the highest band first: if (marks >= 90).","After marks >= 90 has failed you already know marks < 90, so the next test is just else if (marks >= 75), and so on down to else (F)."],tests:[{inputs:["82"],expect:`Marks: 82
Grade: B`},{inputs:["95"],expect:`Marks: 95
Grade: A`,hidden:!0},{inputs:["75"],expect:`Marks: 75
Grade: B`,hidden:!0,why:"75 itself is a B: use >=."},{inputs:["60"],expect:`Marks: 60
Grade: C`,hidden:!0,why:"60 itself is a C: use >=."},{inputs:["40"],expect:`Marks: 40
Grade: D`,hidden:!0,why:"40 itself is a D."},{inputs:["39"],expect:`Marks: 39
Grade: F`,hidden:!0,why:"Below 40 is F."}],requires:[{re:/\belse\s+if\b/,msg:"Use an if / else if chain."}],solution:`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Marks: ");
        int marks = sc.nextInt();
        // A char holds the one-letter grade.
        char grade;
        // Highest band first: Java runs only the first true branch.
        if (marks >= 90) {
            grade = 'A';
        // Here marks is already below 90.
        } else if (marks >= 75) {
            grade = 'B';
        } else if (marks >= 60) {
            grade = 'C';
        } else if (marks >= 40) {
            grade = 'D';
        // Everything else: below 40.
        } else {
            grade = 'F';
        }
        System.out.println("Grade: " + grade);
    }
}`}},{q:"Program: Sum of the digits",program:{kind:"write",id:"a2Digits",title:"Sum of the digits",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"read a whole number and add up its digits (4071 gives 4 + 0 + 7 + 1 = 12)."})," Ask with ",e.jsx("code",{children:"Number: "}),", print ",e.jsx("code",{children:"Sum of digits: ..."})]}),hints:["n % 10 is the last digit (4071 % 10 is 1). n / 10 drops the last digit (4071 / 10 is 407).","Loop while (n > 0): add n % 10 to sum, then n = n / 10. When n reaches 0, every digit has been added."],tests:[{inputs:["4071"],expect:`Number: 4071
Sum of digits: 12`},{inputs:["98765"],expect:`Number: 98765
Sum of digits: 35`,hidden:!0},{inputs:["9"],expect:`Number: 9
Sum of digits: 9`,hidden:!0,why:"A one-digit number."},{inputs:["1000"],expect:`Number: 1000
Sum of digits: 1`,hidden:!0,why:"Zeros inside the number."}],requires:[{re:/%\s*10/,msg:"Take the last digit with % 10."}],solution:`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Number: ");
        int n = sc.nextInt();
        int sum = 0;
        // Keep going while digits are left.
        while (n > 0) {
            // % 10 gives the last digit: add it.
            sum += n % 10;
            // / 10 drops the last digit we have just used.
            n = n / 10;
        }
        System.out.println("Sum of digits: " + sum);
    }
}`}},{q:"Program: Palindrome number",program:{kind:"write",id:"a2Pal",title:"Palindrome number",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"read a whole number and say whether it reads the same backwards (1221 does, 1234 does not)."})," Ask with ",e.jsx("code",{children:"Number: "}),". Print, for example, ",e.jsx("code",{children:"1221 is a palindrome"})," or ",e.jsx("code",{children:"1234 is not a palindrome"}),"."]}),hints:["Build the reverse digit by digit: rev = rev * 10 + n % 10; then n = n / 10; in a loop while (n > 0).","The loop destroys n, so keep a copy first: int original = n; At the end compare rev == original."],tests:[{inputs:["1221"],expect:`Number: 1221
1221 is a palindrome`},{inputs:["1234"],expect:`Number: 1234
1234 is not a palindrome`,hidden:!0},{inputs:["12321"],expect:`Number: 12321
12321 is a palindrome`,hidden:!0,why:"An odd number of digits."},{inputs:["7"],expect:`Number: 7
7 is a palindrome`,hidden:!0,why:"One digit reads the same both ways."}],solution:`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Number: ");
        int n = sc.nextInt();
        // The loop below uses up n, so keep the original value.
        int original = n;
        int rev = 0;
        // One round per digit, until no digits are left.
        while (n > 0) {
            // Shift rev one place left and put the last digit of n on the end.
            rev = rev * 10 + n % 10;
            // Drop the digit we have just used.
            n = n / 10;
        }
        // Same forwards and backwards?
        if (rev == original) {
            System.out.println(original + " is a palindrome");
        } else {
            System.out.println(original + " is not a palindrome");
        }
    }
}`}},{q:"Program: Factorial",program:{kind:"write",id:"a2Fact",title:"Factorial",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"read n and print n! = 1 x 2 x ... x n (and 0! is 1)."})," Ask with ",e.jsx("code",{children:"n: "}),", print for example ",e.jsx("code",{children:"5! = 120"}),". It must work up to 15! = 1307674368000, which is too big for an int."]}),hints:["Start fact at 1 (not 0: anything times 0 is 0) and multiply by i for i = 1 to n.","15! is about 1.3 million million: an int stops near 2.1 thousand million. Declare long fact = 1;"],tests:[{inputs:["5"],expect:`n: 5
5! = 120`},{inputs:["0"],expect:`n: 0
0! = 1`,hidden:!0,why:"0! is 1: start the product at 1."},{inputs:["10"],expect:`n: 10
10! = 3628800`,hidden:!0},{inputs:["15"],expect:`n: 15
15! = 1307674368000`,hidden:!0,why:"15! does not fit in an int: use long."}],requires:[{re:/\blong\b/,msg:"Use a long for the product: 15! does not fit in an int."}],solution:`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("n: ");
        int n = sc.nextInt();
        // long: an int is too small for 15!. Start at 1, not 0.
        long fact = 1;
        // Multiply by 1, 2, 3, ... up to n. For n = 0 the loop never runs.
        for (int i = 1; i <= n; i++) {
            // fact = fact * i: the product grows by one factor each round.
            fact *= i;
        }
        System.out.println(n + "! = " + fact);
    }
}`}},{q:"Program: Prime or not",program:{kind:"write",id:"a2Prime",title:"Prime or not",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"read a whole number and say whether it is prime (only divisible by 1 and itself; 1 is not prime)."})," Ask with ",e.jsx("code",{children:"Number: "}),". Print for example ",e.jsx("code",{children:"13 is prime"})," or ",e.jsx("code",{children:"15 is not prime"}),"."]}),hints:["Start with boolean prime = n > 1; (so 1 is not prime), then try every d from 2 upwards: if (n % d == 0), n is not prime.","You only need to try d while d * d <= n. As soon as a divisor is found, set prime = false and break."],tests:[{inputs:["13"],expect:`Number: 13
13 is prime`},{inputs:["15"],expect:`Number: 15
15 is not prime`,hidden:!0},{inputs:["1"],expect:`Number: 1
1 is not prime`,hidden:!0,why:"1 is not prime."},{inputs:["2"],expect:`Number: 2
2 is prime`,hidden:!0,why:"2 is the smallest prime."},{inputs:["49"],expect:`Number: 49
49 is not prime`,hidden:!0,why:"49 = 7 x 7: is d = 7 tested?"}],requires:[{re:/%/,msg:"Test divisibility with %."}],solution:`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Number: ");
        int n = sc.nextInt();
        // Numbers below 2 are not prime; the rest are, until a divisor turns up.
        boolean prime = n > 1;
        // A divisor bigger than the square root has a partner below it.
        for (int d = 2; d * d <= n; d++) {
            // d divides n exactly: n is not prime.
            if (n % d == 0) {
                // Found a divisor other than 1 and n.
                prime = false;
                // One divisor is enough: stop looking.
                break;
            }
        }
        // The ternary picks one of the two texts.
        System.out.println(n + (prime ? " is prime" : " is not prime"));
    }
}`}},{q:"Program: Fibonacci series",program:{kind:"write",id:"a2Fib",title:"Fibonacci series",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"read how many terms to print and print the Fibonacci series on one line: each term is the sum of the two before it (0 1 1 2 3 5 8 ...)."})," Ask with ",e.jsx("code",{children:"How many terms: "}),". Put a space after every term."]}),hints:["Keep the last two terms: int a = 0, b = 1; Print a, then move along: the next term is a + b.","In the loop: print a, then int next = a + b; a = b; b = next; (save a + b before a changes)."],tests:[{inputs:["7"],expect:`How many terms: 7
0 1 1 2 3 5 8`},{inputs:["1"],expect:`How many terms: 1
0`,hidden:!0,why:"One term is just 0."},{inputs:["10"],expect:`How many terms: 10
0 1 1 2 3 5 8 13 21 34`,hidden:!0}],solution:`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("How many terms: ");
        int count = sc.nextInt();
        // The first two terms of the series.
        int a = 0, b = 1;
        // One round per term.
        for (int i = 1; i <= count; i++) {
            // print (not println): all terms on one line.
            System.out.print(a + " ");
            // Work out the next term BEFORE a and b change.
            int next = a + b;
            // Move one step along the series.
            a = b;
            // b takes the new term we saved in next.
            b = next;
        }
        // End the line after the series.
        System.out.println();
    }
}`}},{q:"Program: Number triangle",program:{kind:"write",id:"a2Tri",title:"Number triangle",task:e.jsxs(e.Fragment,{children:[e.jsxs(n,{children:["read the number of rows and print a triangle: row 1 is ",e.jsx("code",{children:"1"}),", row 2 is ",e.jsx("code",{children:"12"}),", row 3 is ",e.jsx("code",{children:"123"}),", and so on."]})," Ask with ",e.jsx("code",{children:"Rows: "}),". Use a loop inside a loop."]}),hints:["The outer loop picks the row: for (int i = 1; i <= rows; i++). The inner loop prints that row's numbers.","Row i has the numbers 1 to i: for (int j = 1; j <= i; j++) System.out.print(j); then System.out.println(); ends the row."],tests:[{inputs:["4"],expect:`Rows: 4
1
12
123
1234`},{inputs:["2"],expect:`Rows: 2
1
12`,hidden:!0},{inputs:["6"],expect:`Rows: 6
1
12
123
1234
12345
123456`,hidden:!0}],requires:[{re:/for\s*\([\s\S]*for\s*\(/,msg:"Use a loop inside a loop."}],solution:`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Rows: ");
        int rows = sc.nextInt();
        // Outer loop: one round per row.
        for (int i = 1; i <= rows; i++) {
            // Inner loop: row i prints the numbers 1 to i.
            for (int j = 1; j <= i; j++) {
                // print j (not i), with no new line: the numbers sit side by side.
                System.out.print(j);
            }
            // The row is done: move to the next line.
            System.out.println();
        }
    }
}`}},{q:"Program: Five marks: total, average, highest",program:{kind:"write",id:"a2Marks",title:"Five marks: total, average, highest",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"read five marks into an array and print their total, their average (with the decimal part) and the highest mark."})," Ask with ",e.jsx("code",{children:"Mark 1: "})," to ",e.jsx("code",{children:"Mark 5: "}),", then print ",e.jsx("code",{children:"Total: ..."}),", ",e.jsx("code",{children:"Average: ..."})," and ",e.jsx("code",{children:"Highest: ..."})]}),hints:['int[] marks = new int[5]; then a loop that prints "Mark " + (i + 1) + ": " and reads marks[i] = sc.nextInt();',"A second loop adds up the total and keeps the highest (start highest at marks[0], not 0). Average: (double) total / marks.length."],tests:[{inputs:["72","85","64","90","58"],expect:`Mark 1: 72
Mark 2: 85
Mark 3: 64
Mark 4: 90
Mark 5: 58
Total: 369
Average: 73.8
Highest: 90`},{inputs:["95","30","61","77","88"],expect:`Mark 1: 95
Mark 2: 30
Mark 3: 61
Mark 4: 77
Mark 5: 88
Total: 351
Average: 70.2
Highest: 95`,hidden:!0,why:"The first mark can be the highest."},{inputs:["40","40","40","40","40"],expect:`Mark 1: 40
Mark 2: 40
Mark 3: 40
Mark 4: 40
Mark 5: 40
Total: 200
Average: 40.0
Highest: 40`,hidden:!0}],requires:[{re:/int\s*\[\s*\]\s*\w+\s*=\s*new\s+int\s*\[/,msg:"Keep the marks in an array: int[] marks = new int[5];"}],solution:`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Five empty int boxes: marks[0] to marks[4].
        int[] marks = new int[5];
        // Fill the boxes one by one.
        for (int i = 0; i < marks.length; i++) {
            // Box i is mark number i + 1 for the user.
            System.out.print("Mark " + (i + 1) + ": ");
            marks[i] = sc.nextInt();
        }
        int total = 0;
        // Start with the first mark, never with 0.
        int highest = marks[0];
        // Walk the row once: add up and look for the highest.
        for (int i = 0; i < marks.length; i++) {
            // Add this mark to the total.
            total += marks[i];
            // Bigger than the best so far? Then it is the new highest.
            if (marks[i] > highest) highest = marks[i];
        }
        // (double) first, so the average keeps its decimal part.
        double avg = (double) total / marks.length;
        System.out.println("Total: " + total);
        System.out.println("Average: " + avg);
        System.out.println("Highest: " + highest);
    }
}`}},{q:"Program: Class topper from a 2-D array",program:{kind:"write",id:"a2Topper",title:"Class topper from a 2-D array",task:e.jsxs(e.Fragment,{children:[e.jsx(n,{children:"three students have marks in three subjects. Print each student's total, then the number of the student with the highest total."})," Start with ",e.jsx("code",{children:"int[][] marks = {{70, 80, 90}, {55, 65, 75}, {88, 92, 79}};"})," (one row per student). Print ",e.jsx("code",{children:"Student 1 total: ..."})," for each student, then ",e.jsx("code",{children:"Class topper: Student ..."}),". Let Java do all the adding."]}),hints:["The outer loop goes over the students (rows): for (int r = 0; r < marks.length; r++). Start a row total at 0 inside it.","The inner loop adds the row: for (int c = 0; c < marks[r].length; c++) total += marks[r][c]; After it, print the total and check whether it beats the best so far (remember the row number too)."],tests:[{inputs:[],expect:`Student 1 total: 240
Student 2 total: 195
Student 3 total: 259
Class topper: Student 3`}],requires:[{re:/int\s*\[\s*\]\s*\[\s*\]\s*marks\s*=/,msg:"Keep the marks in a 2-D array: int[][] marks = {{70, 80, 90}, {55, 65, 75}, {88, 92, 79}};"},{re:/for\s*\([\s\S]*for\s*\(/,msg:"Use a loop inside a loop."}],forbids:[{re:/\b(240|195|259)\b/,msg:"Let Java add the totals: do not type them yourself."}],solution:r("public class Main {","    public static void main(String[] args) {","        // One row per student, one column per subject.","        int[][] marks = {{70, 80, 90}, {55, 65, 75}, {88, 92, 79}};","        // The best total so far, and which row it belongs to.","        int best = -1, topper = 0;","        // Outer loop: one round per student (row r).","        for (int r = 0; r < marks.length; r++) {","            // A fresh total for every student.","            int total = 0;","            // Inner loop: add up the subjects (columns) of row r.","            for (int c = 0; c < marks[r].length; c++) {","                // marks[r][c]: student r, subject c.","                total += marks[r][c];","            }","            // Row r is student number r + 1.",'            System.out.println("Student " + (r + 1) + " total: " + total);',"            // A new best? Remember the total and the row.","            if (total > best) {","                // The new best total...","                best = total;","                // ...and the row it came from.","                topper = r;","            }","        }",'        System.out.println("Class topper: Student " + (topper + 1));',"    }","}")}}];function m(t){return e.jsx(s,{...t,unitId:"UnitCA3A_2",crumb:"CA3 COMPONENT 2 › ASSIGNMENT 2",title:"Assignment 2: Logic and Coding",about:"Syllabus Unit I: trace programs the way Java does (loops, if, switch, break and continue, arrays), then write ten programs that think: largest, grades, digits, palindromes, factorial, primes, Fibonacci, patterns and arrays.",minutes:120,quiz:i})}const u=i,c=Object.fromEntries(i.filter(t=>t.program).map(t=>[t.program.id,t.program]));export{c as EXERCISES,u as QUESTIONS,m as default};
