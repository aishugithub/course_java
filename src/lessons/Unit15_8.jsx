import { useState } from "react";
import LessonShell from "../kit/Lesson.jsx";
import { T } from "../kit/theme.js";
import { say, Slider, Table } from "../kit/lessonBits.jsx";
import { p, idea, note, field, StepTrace, Compare } from "../kit/traceBits.jsx";

// ── A date calculator (the same sums LocalDate does) ──
const DAYS = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
const iso = (d) => d.toISOString().slice(0, 10);
const leap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
function Calculator() {
  const [text, setText] = useState("2026-01-28");
  const [n, setN] = useState(30);
  const d = new Date(`${text}T00:00:00Z`);
  const ok = /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(+d) && d.getUTCFullYear() >= 1;
  const plus = ok ? new Date(+d + n * 86400000) : null;
  let month = null;
  if (ok) { const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 2, 0)).getUTCDate(); month = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, Math.min(d.getUTCDate(), last))); }
  return (
    <div style={{ margin: "6px 0 12px" }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <label style={{ fontSize: 14, color: T.slate }}>d <input type="date" value={text} onChange={(e) => setText(e.target.value)} style={field} /></label>
        <Slider label="days" value={n} min={-60} max={400} onChange={setN} />
      </div>
      {ok ? <Table head={["Call", "Answer"]} rows={[
        ["d.getDayOfWeek()", DAYS[d.getUTCDay()]],
        [`d.plusDays(${n})`, `${iso(plus)}  (${DAYS[plus.getUTCDay()]})`],
        ["d.plusMonths(1)", iso(month)],
        ["d.isLeapYear()", String(leap(d.getUTCFullYear()))],
        ["d.lengthOfMonth()", String(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate())],
      ]} /> : <div style={say}>Choose a date.</div>}
      <div style={say}>Try 31 January and look at <code>plusMonths(1)</code>. There is no 31 February, so Java takes the last day of the month.</div>
    </div>
  );
}

const LIBRARY = `import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;

public class Main {
    public static void main(String[] args) {
        LocalDate taken = LocalDate.of(2026, 1, 20);
        LocalDate due = taken.plusDays(14);
        System.out.println("Due on " + due + ", a " + due.getDayOfWeek());

        LocalDate back = LocalDate.parse("2026-02-10");
        if (back.isAfter(due)) {
            long late = ChronoUnit.DAYS.between(due, back);
            System.out.println(late + " days late, fine " + late * 2);
        }

        DateTimeFormatter indian = DateTimeFormatter.ofPattern("dd/MM/yyyy");
        System.out.println("Returned: " + back.format(indian));
    }
}`;

const TRACE = `import java.time.LocalDate;
import java.time.Period;

public class Main {
    public static void main(String[] args) {
        LocalDate d = LocalDate.of(2028, 2, 28);
        System.out.println(d.isLeapYear() + " " + d.lengthOfMonth());
        System.out.println(d.plusDays(2));
        System.out.println(d);
        System.out.println(LocalDate.of(2026, 1, 31).plusMonths(1));
        Period p = Period.between(LocalDate.of(2007, 6, 15), LocalDate.of(2026, 1, 15));
        System.out.println(p.getYears() + " years, " + p.getMonths() + " months");
    }
}`;

const EXTEND_BUG = `import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate due = LocalDate.of(2026, 3, 27);
        System.out.println("Old date: " + due);
        due.plusWeeks(1);
        System.out.println("New date: " + due);
    }
}`;

const EXAM = `import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Today: ");
        LocalDate today = LocalDate.parse(sc.next());
        System.out.print("Exam: ");
        LocalDate exam = LocalDate.parse(sc.next());

        long days = ChronoUnit.DAYS.between(today, exam);
        System.out.println("Days left: " + days);
        System.out.println("The exam is on a " + exam.getDayOfWeek());

        int sundays = 0;
        for (LocalDate d = today; d.isBefore(exam); d = d.plusDays(1)) {
            if (d.getDayOfWeek() == DayOfWeek.SUNDAY) {
                sundays++;
            }
        }
        System.out.println("Sundays to study: " + sundays);
    }
}`;
const EXAM_START = EXAM.replace("ChronoUnit.DAYS.between(today, exam);", "0;   // the days from today to the exam").replace(`"The exam is on a " + exam.getDayOfWeek()`, `"The exam is on a "`)
  .replace(`        for (LocalDate d = today; d.isBefore(exam); d = d.plusDays(1)) {
            if (d.getDayOfWeek() == DayOfWeek.SUNDAY) {
                sundays++;
            }
        }
`, `        // walk from today to the day before the exam and count the Sundays
`);

export const EXERCISES = {
  library: {
    id: "library", kind: "type", title: "Is the library book late?",
    task: <><strong>The question:</strong> a book is taken on 20 January 2026 for 14 days. On which date and weekday must it be back? It comes back on 10 February. How many days late is that, and what is the fine at 2 rupees a day?</>,
    show: LIBRARY, typeLines: [7, 8, 9, 11, 12, 13, 19], solution: LIBRARY,
    tests: [{ expect: "Due on 2026-02-03, a TUESDAY\n7 days late, fine 14\nReturned: 10/02/2026" }],
    requires: [{ re: /ChronoUnit\s*\.\s*DAYS\s*\.\s*between\s*\(/, msg: "Count the days with ChronoUnit.DAYS.between." }],
    hints: ["Year, month, day: LocalDate taken = LocalDate.of(2026, 1, 20);", "plusDays gives a new date: LocalDate due = taken.plusDays(14);", "long late = ChronoUnit.DAYS.between(due, back);  the earlier date comes first."],
  },
  dateTrace: {
    id: "dateTrace", kind: "predict", title: "Predict: the end of February",
    task: <><strong>The question:</strong> 2028 is divisible by 4. What comes two days after 28 February? And what is one month after 31 January? What are the five lines? A date is printed as year-month-day, such as 2028-02-28.</>,
    code: TRACE, solution: "true 29\n2028-03-01\n2028-02-28\n2026-02-28\n18 years, 7 months",
    hints: ["28 February + 1 day is the 29th, + 2 days is 1 March.", "d itself never changes. plusDays gives a new date.", "From 15 June 2007 to 15 June 2025 are 18 years. Then count the months to January."],
  },
  fixExtend: {
    id: "fixExtend", kind: "fix", title: "Bug: one more week, please",
    task: <><strong>The question:</strong> the teacher gives one more week for the assignment. The new date must be 2026-04-03. The program prints the old date twice. You have met this kind of bug with Strings and with records.</>,
    starter: EXTEND_BUG, solution: EXTEND_BUG.replace("        due.plusWeeks(1);", "        due = due.plusWeeks(1);"),
    tests: [{ expect: "Old date: 2026-03-27\nNew date: 2026-04-03" }],
    requires: [{ re: /plusWeeks\s*\(\s*1\s*\)|plusDays\s*\(\s*7\s*\)/, msg: "Let Java add the week." }],
    hints: ["A LocalDate never changes. plusWeeks gives you a new one.", "Store it: due = due.plusWeeks(1);"],
  },
  exam: {
    id: "exam", kind: "make", title: "Make: how long until the exam?",
    task: <><strong>The question:</strong> how many days are left, on which weekday is the exam, and how many Sundays can you still study (today counts, the exam day doesn't)? The program reads today's date, then the date of the exam. When you run it, type <code>2026-03-02</code>, then <code>2026-04-20</code>.</>,
    starter: EXAM_START, solution: EXAM,
    tests: [
      { inputs: ["2026-03-02", "2026-04-20"], expect: "Today: 2026-03-02\nExam: 2026-04-20\nDays left: 49\nThe exam is on a MONDAY\nSundays to study: 7" },
      { inputs: ["2028-02-27", "2028-03-05"], expect: "Today: 2028-02-27\nExam: 2028-03-05\nDays left: 7\nThe exam is on a SUNDAY\nSundays to study: 1", hidden: true, why: "Here today is a Sunday and counts. The exam is on a Sunday too, and that one doesn't." },
    ],
    hints: ["long days = ChronoUnit.DAYS.between(today, exam);", "A loop can walk along dates: for (LocalDate d = today; d.isBefore(exam); d = d.plusDays(1)) {", "DayOfWeek is an enum, so == is right: d.getDayOfWeek() == DayOfWeek.SUNDAY"],
  },
};
const E = EXERCISES;

const sections = [
  {
    label: "The Need", kicker: "30 DAYS HATH SEPTEMBER", title: "Dates are harder than they look",
    blocks: [
      p("A book is due in 14 days. Is 20 + 14 = 34 January a date? You would need the length of each month, leap years, the change of the year and the weekday. Programmers have got this wrong again and again. `LocalDate` gets it right:"),
      <Calculator />,
      idea("Never calculate with days and months yourself. Give the date to `LocalDate` and ask."),
    ],
  },
  {
    label: "Make and Change", kicker: "OF, PARSE, PLUS", title: "Three ways to get a date",
    blocks: [
      <Table head={["Code", "What it gives"]} rows={[
        ["LocalDate.of(2026, 1, 20)", "year, month, day; January is 1"],
        ["LocalDate.parse(\"2026-01-20\")", "from a text, always year-month-day"],
        ["LocalDate.now()", "today, from the computer's clock"],
        ["LocalDate.of(2025, 2, 30)", "DateTimeException: there is no such day"],
      ]} />,
      p("There is no `new`. And like a String or a record, a LocalDate **never changes**. Every plus and minus gives you a new date:"),
      <StepTrace code={`LocalDate d = LocalDate.of(2026, 12, 30);
d.plusDays(3);
LocalDate e = d.plusDays(3);
d = d.plusMonths(2);`} steps={[
        { line: 1, boxes: [{ label: "d", items: ["2026-12-30"] }], say: "The date before New Year's Eve." },
        { line: 2, boxes: [{ label: "d", items: ["2026-12-30"] }], out: "2027-01-02, and nobody keeps it", err: true, say: "The new date is made and thrown away. d is the same as before. This is the most common mistake." },
        { line: 3, boxes: [{ label: "d", items: ["2026-12-30"] }, { label: "e", items: ["2027-01-02"], hot: [0], col: T.green }], say: "Now it is stored. Notice that the year changed as well." },
        { line: 4, boxes: [{ label: "d", items: ["2027-02-28"], hot: [0] }, { label: "e", items: ["2027-01-02"], col: T.green }], say: "Two months later there is no 30 February, so d becomes the 28th." },
      ]} />,
      idea("`d = d.plusDays(3);` Store the result, as with Strings."),
    ],
  },
  {
    label: "Compare and Print", kicker: "BETWEEN, ISBEFORE, FORMAT", title: "How long, which first, and how it looks",
    blocks: [
      <Compare options={[
        { label: "days between", code: `ChronoUnit.DAYS.between(start, end)`, out: "49", say: "A long. The earlier date comes first, otherwise the answer is negative. Also: WEEKS, MONTHS, YEARS." },
        { label: "years, months, days", code: `Period p = Period.between(birthday, today);
p.getYears() + " years, " + p.getMonths() + " months"`, out: "18 years, 7 months", say: "A Period is what people say when they tell their age." },
        { label: "before or after", code: `back.isAfter(due)
back.isBefore(due)
back.equals(due)`, out: "true\nfalse\nfalse", say: "Dates are Comparable too, so a list of dates can be sorted at once." },
        { label: "your own format", code: `DateTimeFormatter f = DateTimeFormatter.ofPattern("dd/MM/yyyy");
due.format(f)
LocalDate.parse("05/03/2026", f)`, out: "03/02/2026\n2026-03-05", say: "Capital **MM** is the month. Small **mm** would mean minutes, and a date has none." },
      ]} />,
      note("🕐", T.blue, "Its brothers: `LocalTime` for 10:30, `LocalDateTime` for both together. They work in the same way."),
      idea("`ChronoUnit.DAYS.between(a, b)` counts days. `Period` tells years, months and days. `format` makes it look right."),
    ],
  },
  {
    label: "Code It", kicker: "HANDS ON", title: "Due dates, leap years and exams",
    blocks: [
      p("Calculate a fine, walk past the end of February, give one more week, and count the days to the exam."),
      E.library,
      E.dateTrace,
      E.fixExtend,
      E.exam,
      idea("Next, the capstone: records, enums, streams and dates write a report for the canteen."),
    ],
  },
];

const quiz = [
  { q: "What does LocalDate.of(2026, 1, 31).plusMonths(1) give?", options: ["2026-03-03", "An exception", "2026-02-28", "2026-02-31"], answer: 2, explain: "February has no 31st, so Java takes its last day." },
  { q: "d.plusDays(5); and then d is printed. What do you see?", options: ["The date 5 days later", "null", "Nothing", "The old date"], answer: 3, explain: "A LocalDate never changes, and the new one wasn't stored." },
  { q: "How do you count the days from a to b?", options: ["ChronoUnit.DAYS.between(a, b)", "b - a", "a.days(b)", "b.getDay() - a.getDay()"], answer: 0, explain: "Objects can't be subtracted with -." },
  { q: "Which pattern prints 20/01/2026?", options: ["DD/MM/YYYY", "dd/MM/yyyy", "dd/mm/yyyy", "mm/dd/yyyy"], answer: 1, explain: "MM is the month, mm the minutes." },
];

export default function Unit15_8(props) {
  return (
    <LessonShell {...props} unitId="Unit15_8" crumb="MODULE 15 › LESSON 15.8" title="Dates Without Tears: LocalDate"
      sections={sections} quiz={quiz}
      next={{ title: "Lesson 15.9: Capstone, The Canteen Report", text: "The whole of modern Java in one short program." }} />
  );
}
