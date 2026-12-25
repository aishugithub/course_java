// ── The Extra Mile: which lessons have an optional section ──
// Optional reading and one program for students who want more (Aishu, 2026-12-23).
// This small list is all the Dashboard and the manifest need; the content is in
// sections.jsx (the pages) and notes.jsx (the short "good to know" notes).
//   unitId: { id, title }   id = the program's id: solved = this Extra Mile is walked,
//                           saved like any program as "<unitId>@ex:<id>".
// Never required: not in the course %, not in the lesson's "programs written", never locked.

export const EXTRA_MILES = {
  Unit1_6: { id: "xmQuotes", title: "How do you print a quote mark?" },
  Unit2_1: { id: "xmMain", title: "main is a method: send it a message" },
  Unit3_3: { id: "xmShare", title: "Two students, one address" },
  Unit4_2: { id: "xmFloat", title: "The safe pour that loses a number" },
  Unit5_4: { id: "xmXor", title: "Lock a number with ^" },
  Unit6_4: { id: "xmCollatz", title: "The puzzle nobody has solved" },
  UnitCT1_2: { id: "xmEuclid", title: "How slow can Euclid get?" },
  UnitCT1_3: { id: "xmPascal", title: "Pascal's triangle" },
  Unit7_2: { id: "xmSieve", title: "Find primes without dividing" },
  Unit7_3: { id: "xmBinary", title: "Search 1000 boxes in 10 looks" },
  UnitTK_2: { id: "xmBuilder", title: "A String you can change: StringBuilder" },
  UnitTK_5: { id: "xmMap", title: "Look it up by name: HashMap" },
  Unit8_1: { id: "xmHanoi", title: "A method that calls itself: Towers of Hanoi" },
  Unit8_5: { id: "xmOne", title: "A class that allows only one object" },
  Unit9_4: { id: "xmTemplate", title: "The parent decides the order" },
  Unit9_5: { id: "xmSort", title: "Teach Java to sort your objects" },
  Unit10_4: { id: "xmClose", title: "The door that closes itself" },
  Unit10_7: { id: "xmBuckets", title: "How a HashSet finds things so fast" },
  Unit11_2: { id: "xmPool", title: "Hire a team: ExecutorService" },
  Unit11_4: { id: "xmAtomic", title: "Count safely without a lock" },
  Unit12_4: { id: "xmTester", title: "Write your own tiny JUnit" },
  Unit12_5: { id: "xmFreeze", title: "A deep copy without writing clone()" },
  Unit13_4: { id: "xmChakra", title: "Twenty-four spokes with one loop" },
  Unit13_7: { id: "xmBall", title: "A picture that moves by itself" },
  Unit14_3: { id: "xmRecent", title: "A memory that forgets the right thing" },
  Unit14_5: { id: "xmEscape", title: "The exception that didn't come" },
  Unit15_2: { id: "xmOps", title: "Constants that can calculate" },
  Unit15_6: { id: "xmMoon", title: "Fold a paper to the Moon" },
};

export const mileKey = (unitId) => (EXTRA_MILES[unitId] ? `${unitId}@ex:${EXTRA_MILES[unitId].id}` : "");

// The Dashboard's Extra Mile line opens the lesson straight on that page:
// it leaves the unit id here, and LessonShell takes it as it opens.
let openOn = "";
export const askForMile = (unitId) => { openOn = unitId; };
export const mileAsked = (unitId) => openOn === unitId;
export const mileOpened = () => { openOn = ""; };
