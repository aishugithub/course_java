// ── Java error coach ── (the twin of Foothold Python's errorCoach.js)
// Turns a compiler message or an exception into a beginner-friendly card: what Java is
// complaining about, where, and what to try. Many students arrive from Python, so Python
// habits (print(), True, 'single quotes', no semicolons) get their own explanations.

const lineOf = (code, n) => (n ? (code.split("\n")[n - 1] || "").trim() : "");

const PY_HABITS = {
  True: ["true", "Java's booleans are lowercase: true and false."],
  False: ["false", "Java's booleans are lowercase: true and false."],
  None: ["null", "Java's \"nothing\" value is null."],
  print: ["System.out.println", "In Java, printing is System.out.println(...) — or System.out.print(...) to stay on the same line."],
  input: ["a Scanner", "Java reads typed input with a Scanner: sc.nextLine() for text, sc.nextInt() for a whole number."],
  len: [".length()", "In Java a String knows its own length: name.length()."],
  str: ["String", "Java's text type is String (capital S)."],
  elif: ["else if", "Java writes else if as two words."],
};

const TYPES_LOWER = { string: "String", scanner: "Scanner", system: "System", integer: "Integer", math: "Math" };

export function coachCompile(e, code = "") {
  const msg = e.msg || "";
  const line = e.line;
  const src = lineOf(code, line);
  const out = (title, body, tip) => ({ title, body, tip, line, src, raw: msg });
  let m;

  if (/^Syntax error, insert ";"/.test(msg))
    return out("Missing semicolon ;", "Every Java statement ends with a semicolon — it is Java's full stop. Java noticed it was missing at the end of this line.", "Put ; at the end of the statement.");
  if ((m = msg.match(/^Syntax error, insert "}" to complete/)))
    return out("A { has no matching }", "Every { needs a } that closes it. One block (a class, a method, an if or a loop) was opened but never closed.", "Count your braces. Indenting each block makes the missing } easy to spot.");
  if (/^Syntax error, insert "\)"/.test(msg))
    return out("A ( has no matching )", "Brackets come in pairs. Java reached the end of the statement before the ) that closes it.", "Check the brackets on this line pair up.");
  if (/String literal is not properly closed/.test(msg))
    return out("A string is missing its closing \"", "Text in Java goes between two double quotes. This one starts with \" but never ends.", "Add the closing \" before the bracket.");
  if (/Invalid character constant/.test(msg))
    return out("Text needs \"double quotes\"", "In Python 'hello' and \"hello\" are the same. In Java single quotes hold exactly ONE character (a char, like 'A'); text (a String) needs double quotes.", "Write \"hello\", not 'hello'.");
  if ((m = msg.match(/^(\w+) cannot be resolved to a variable/))) {
    const name = m[1];
    if (PY_HABITS[name]) return out(`"${name}" is Python, not Java`, PY_HABITS[name][1], `Use ${PY_HABITS[name][0]}.`);
    const declared = [...code.matchAll(/\b(?:int|double|String|boolean|char|long|float|var|Scanner)\s+([A-Za-z_]\w*)/g)].map((x) => x[1]);
    const near = declared.find((d) => d.toLowerCase() === name.toLowerCase());
    if (near) return out(`"${name}" is not "${near}"`, `Java is case-sensitive: ${name} and ${near} are different names.`, `Write ${near}.`);
    return out(`Java doesn't know "${name}"`, `A variable must be declared — given a type — before it is used, e.g.  int ${name} = 0;  Is it spelt the same everywhere? Was it declared inside a different { } block?`, `Declare ${name} (with its type) before this line, or fix the spelling.`);
  }
  if ((m = msg.match(/^([\w.]+) cannot be resolved to a type/))) {
    const t = m[1];
    if (t === "Scanner") return out("Java can't find Scanner", "Scanner lives in the package java.util. Java only knows classes from java.lang (String, System, Math…) without being told where to look.", "Add  import java.util.Scanner;  as the very first line.");
    const first = t.split(".")[0];
    if (TYPES_LOWER[first]) return out(`"${first}" needs a capital letter`, `Class names in Java start with a capital: ${TYPES_LOWER[first]}. Java is case-sensitive.`, `Write ${TYPES_LOWER[first]}.`);
    return out(`Java doesn't know the type "${t}"`, "Is it spelt right, with the right capitals? If it comes from a library, it needs an import line at the top.", "Check the spelling, or add the import.");
  }
  if ((m = msg.match(/^The method (\w+)\((.*)\) is undefined for the type (\w+)/))) {
    const [, name, , type] = m;
    if (type === "PrintStream") return out(`System.out has no method "${name}"`, "System.out knows print, println and printf.", "Check the spelling: println is p-r-i-n-t-l-n (\"print line\").");
    if (PY_HABITS[name]) return out(`"${name}( )" is Python, not Java`, PY_HABITS[name][1], `Use ${PY_HABITS[name][0]}.`);
    return out(`There is no method "${name}" here`, `Java looked for a method called ${name} in ${type} and found none. Check the spelling and the capitals.`, "Fix the method name.");
  }
  if ((m = msg.match(/^Type mismatch: cannot convert from (\S+) to (\S+)/))) {
    const [, from, to] = m;
    if (from === "int" && to === "boolean") return out("= is not ==", "A single = stores a value. To compare, Java needs ==. An if needs a true/false question.", "Use == to compare.");
    if (from === "String" && to === "int") return out("Text is not a number", "Java will not quietly turn text into a number. \"5\" (in quotes) is text; 5 is a number.", "Remove the quotes, or convert with Integer.parseInt(text) — or read it with sc.nextInt().");
    if (from === "double" && to === "int") return out("A decimal won't fit in an int", "An int holds whole numbers only. Java refuses to throw away the decimal part silently.", "Make the variable a double, or convert on purpose: (int) value.");
    return out(`A ${from} can't go into a ${to}`, `Every variable in Java has a fixed type. This value is a ${from}, but the place it's going expects a ${to}.`, "Change the variable's type, or convert the value.");
  }
  if ((m = msg.match(/^The local variable (\w+) may not have been initialized/)))
    return out(`${m[1]} has no value yet`, `Java insists that a variable gets a value before it is read. On some path through your code, ${m[1]} is used before anything is stored in it.`, `Give it a starting value, e.g.  int ${m[1]} = 0;`);
  if ((m = msg.match(/^(\w+) cannot be resolved or is not a field/)) && m[1] === "length")
    return out("length( ) needs brackets for a String", "For a String, length is a method: name.length(). (Arrays are different: arr.length, no brackets.)", "Write .length()");
  if ((m = msg.match(/^The public type (\w+) must be defined in its own file/)))
    return out("Class name and file name must match", `In Java a public class called ${m[1]} must live in ${m[1]}.java.`, "Keep one public class per program.");
  if (/^This method must return a result of type/.test(msg))
    return out("Some path doesn't return", "The method promises to return a value, but on at least one path (e.g. when the if is false) it reaches the end without a return.", "Add a return for every path — often at the end of the method.");
  if (/^Unreachable code/.test(msg))
    return out("This line can never run", "It comes after a return, break or endless loop, so Java can never reach it — and Java treats that as a mistake.", "Move or remove the line.");
  return out("Java can't compile this yet", msg, "Read the line Java points to, and the one just above it.");
}

const RUNTIME = {
  InputMismatchException: ["The input wasn't the kind Scanner expected", "sc.nextInt() wants a whole number, but what was typed (e.g. \"seventy\", or 7.5) isn't one. The program stops.", "Type a whole number — or read the line as text and check it."],
  ArrayIndexOutOfBoundsException: ["Index outside the array", "An array of length n has indexes 0 to n-1. The program asked for one that doesn't exist — often n itself.", "Check the loop condition: i < arr.length, not i <= arr.length."],
  StringIndexOutOfBoundsException: ["Position outside the String", "A String of length n has positions 0 to n-1.", "Check the index you pass to charAt / substring."],
  ArithmeticException: ["Division by zero", "Whole-number division by 0 has no answer, so Java stops the program.", "Check the divisor isn't 0 before dividing."],
  NullPointerException: ["Using something that is null", "A variable that should hold an object holds null (nothing), and the program tried to use it.", "Find which variable is null and give it a real object first."],
  NumberFormatException: ["That text isn't a number", "Integer.parseInt(...) was given text it can't read as a whole number.", "Check what is being converted."],
  StackOverflowError: ["The method keeps calling itself", "Each call waits for the next one, forever, until Java runs out of room.", "Make sure the recursion has a base case that stops it."],
  Timeout: ["Your program ran too long", "It was stopped after a few seconds — usually a loop whose condition never becomes false.", "Check that something inside the loop changes the condition (i++, reading new input…)."],
  TooMuchOutput: ["Your program printed too much", "It was stopped after 20,000 characters — almost always a loop that never ends.", "Check the loop's condition and its update."],
  NoMain: ["Java can't find main", "Java starts a program at  public static void main(String[] args)  inside the class.", "Check that line is spelt exactly."],
  NoClass: ["There's no class yet", "Every Java program lives inside a class:  public class Main { ... }", "Wrap your code in a class with a main method."],
};

export function coachRuntime(err, code = "") {
  const r = RUNTIME[err.type];
  if (!r) return { title: `${err.type}`, body: "The program stopped with this exception.", tip: "Read what the program was doing just before it stopped.", line: err.line, src: lineOf(code, err.line) };
  return { title: r[0], body: r[1], tip: r[2], line: err.line, src: lineOf(code, err.line) };
}
