// ── Lesson kit: the shared full-screen, light lesson frame ──
// A unit file supplies content only: sections (each a list of blocks —
// JSX or exercise specs) and quiz questions. This frame handles the header,
// tabs, progress, exercise persistence and the completion gate:
// a unit can only be finished once EVERY exercise in it has been solved.

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import CodeExercise from "./CodeExercise.jsx";
import { T, FONT, MONO, CODE_FONT, tint } from "./theme.js";
import { logEvent } from "../shell/analytics.js";
import { sectionVisible, sectionOffForStudents, unitOffForStudents, useVisibility } from "../shell/visibility.js";
import { useTeacher } from "../shell/role.js";
import { OffTag } from "../shell/TeacherBanner.jsx";
import { useProgramsRow } from "../shell/programs.js";
import { EXTRA_MILES, mileAsked, mileOpened } from "../extra/miles.js";
import { EXTRA_SECTIONS } from "../extra/sections.jsx";
import { EXTRA_NOTES } from "../extra/notes.jsx";
import { ExtraNote, ExtraPage } from "./ExtraMile.jsx";

const Ctx = createContext(null);
const isSpec = (b) => b && typeof b === "object" && !b.$$typeof && b.kind && b.id;

const GLOBAL_CSS = `
  .fh-lesson { --pad: clamp(16px, 3.2vw, 44px); }
  .fh-ex { display: grid; grid-template-columns: minmax(260px, 5fr) minmax(0, 7fr); gap: 22px; align-items: start; }
  .fh-two { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .fh-lesson code { font-family: ${CODE_FONT}; font-size: .92em; background: ${T.deep}; color: ${T.orange}; padding: 1px 6px; border-radius: 4px; }
  .fh-lesson button:focus-visible, .fh-lesson textarea:focus-visible { outline: 2px solid ${T.amber}; outline-offset: 2px; }
  @media (max-width: 920px) { .fh-ex, .fh-two { grid-template-columns: minmax(0, 1fr); } }
  .fh-pdf-short { display: none; }
  @media (max-width: 640px) { .fh-pdf-long, .fh-pdf-msg { display: none; } .fh-pdf-short { display: inline; } }
`;

// ── Small building blocks for unit files ──
export function P({ children }) {
  return <p style={{ color: T.slate, fontSize: 15.5, lineHeight: 1.75, margin: "0 0 14px", maxWidth: "78ch" }}>{children}</p>;
}

export function H({ children, kicker }) {
  return (
    <div style={{ margin: "4px 0 12px" }}>
      {kicker && <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.6, color: T.bronze, marginBottom: 4 }}>{kicker}</div>}
      <h2 style={{ fontSize: "clamp(22px, 2.4vw, 30px)", color: T.text, margin: 0, fontWeight: 700, letterSpacing: -0.3 }}>{children}</h2>
    </div>
  );
}

export function KeyIdea({ children, title = "Key idea" }) {
  return (
    <div style={{ marginTop: 18, background: tint(T.purple, "10"), border: `1px solid ${tint(T.purple, "44")}`, borderLeft: `4px solid ${T.purple}`, borderRadius: 10, padding: "12px 16px", fontSize: 14.5, color: T.slate, lineHeight: 1.65, maxWidth: "90ch" }}>
      🔑 <strong style={{ color: T.purple }}>{title}:</strong> {children}
    </div>
  );
}

export function Note({ children, color = T.yellow, icon = "⚠️" }) {
  return (
    <div style={{ marginTop: 14, background: tint(color, "12"), border: `1px solid ${tint(color, "44")}`, borderRadius: 10, padding: "12px 16px", fontSize: 14.5, color: T.slate, lineHeight: 1.65, maxWidth: "90ch" }}>
      {icon} {children}
    </div>
  );
}

// How the Theory Corner PDF (src/shell/theoryPdf.js) prints these blocks.
P.print = ({ children }) => ({ text: children });
KeyIdea.print = ({ children, title }) => ({ keyIdea: children, title });
Note.print = ({ children }) => ({ note: children });
CodeBlock.print = ({ code, title }) => ({ code, title });

export function CodeBlock({ code, title }) {
  return (
    <div style={{ border: `1px solid ${T.border}`, borderRadius: 10, overflow: "hidden", background: T.codeBg }}>
      {title && <div style={{ padding: "6px 12px", background: T.deep, fontSize: 12, color: T.slate, fontFamily: CODE_FONT }}>{title}</div>}
      <pre style={{ margin: 0, padding: "10px 14px", fontFamily: CODE_FONT, fontSize: 14, lineHeight: 1.6, color: T.text, whiteSpace: "pre-wrap" }}>{code}</pre>
    </div>
  );
}

export function Ex({ spec }) {
  const ctx = useContext(Ctx);
  return (
    <CodeExercise
      spec={spec}
      storageKey={`${ctx.unitId}:${spec.id}`}
      unitId={ctx.unitId}
      solved={ctx.solved.has(spec.id)}
      onPass={(payload, code) => ctx.pass(spec.id, payload, code)}
      onReport={(data) => ctx.report(spec.id, data)}
    />
  );
}

export const btnStyle = (bg = T.navy, fg = "#fff", disabled = false) => ({
  padding: "11px 20px", borderRadius: 9, border: "none", background: disabled ? T.borderStrong : bg, color: fg,
  fontWeight: 700, fontSize: 14.5, cursor: disabled ? "not-allowed" : "pointer", fontFamily: "inherit",
});

// ── Quiz (MCQ with an explanation after every answer) ──
function Quiz({ questions, onFinish }) {
  const [cur, setCur] = useState(0);
  const [sel, setSel] = useState(null);
  const [score, setScore] = useState(0);
  const wrong = useRef([]);   // question numbers (from 1) answered wrong, for the teacher's dashboard
  const q = questions[cur];
  const choose = (i) => { if (sel !== null) return; setSel(i); if (i === q.answer) setScore((s) => s + 1); else wrong.current.push(cur + 1); };
  const next = () => { if (cur < questions.length - 1) { setCur(cur + 1); setSel(null); } else onFinish(score, questions.length, wrong.current.slice()); };
  return (
    <div style={{ maxWidth: 820 }}>
      <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, letterSpacing: 1.4, marginBottom: 8 }}>QUESTION {cur + 1} OF {questions.length}</div>
      <div style={{ color: T.text, fontWeight: 700, fontSize: 17, marginBottom: 12, lineHeight: 1.5 }}>{q.q}</div>
      {q.code && <div style={{ marginBottom: 12 }}><CodeBlock code={q.code} /></div>}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {q.options.map((o, i) => {
          let bg = T.card, bd = T.border, col = T.text;
          if (sel !== null && i === q.answer) { bg = tint(T.green, "14"); bd = T.green; col = T.green; }
          else if (sel === i) { bg = tint(T.red, "12"); bd = T.red; col = T.red; }
          return (
            <button key={i} onClick={() => choose(i)} style={{ textAlign: "left", padding: "11px 14px", borderRadius: 9, background: bg, border: `1.5px solid ${bd}`, color: col, fontSize: 14.5, cursor: sel === null ? "pointer" : "default", fontFamily: "inherit" }}>
              {sel !== null && i === q.answer ? "✓ " : sel === i ? "✗ " : ""}{o}
            </button>
          );
        })}
      </div>
      {sel !== null && (
        <>
          <div style={{ marginTop: 12, padding: "10px 14px", borderRadius: 9, background: tint(T.purple, "10"), border: `1px solid ${tint(T.purple, "44")}`, color: T.slate, fontSize: 14, lineHeight: 1.6 }}>💡 {q.explain}</div>
          <button onClick={next} style={{ ...btnStyle(), marginTop: 12 }}>{cur < questions.length - 1 ? "Next question →" : "See results"}</button>
        </>
      )}
    </div>
  );
}

function Logo() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden>
      <rect x="1" y="19" width="9" height="9" rx="2.5" fill={T.navy} />
      <rect x="10.5" y="10" width="9" height="9" rx="2.5" fill={T.navy} />
      <rect x="20" y="1" width="9" height="9" rx="2.5" fill={T.amber} />
    </svg>
  );
}

// ── LessonShell ──
// lockAhead (Crucibles): a tab opens only when every earlier section is done.
// "MODULE 1 › LESSON 1.1" → "Lesson 1.1". A crumb without a lesson number
// (e.g. "MODULE 3 › THEORY CORNER") falls back to the lesson's title.
const doneName = (crumb, title) => {
  const last = crumb.split("›").pop().trim();
  return /^LESSON\s/.test(last) ? last.replace("LESSON", "Lesson") : title;
};

// "Download PDF to print" on a Theory Corner: the whole corner as notes, every
// answer at every level (3, 5 and 14 marks), with how to present a long answer.
// The PDF writer is loaded only on click (its own chunk).
function TheoryPdfButton({ crumb, title, sections, quiz, student }) {
  const [st, setSt] = useState({ busy: false, msg: "" });
  const make = async () => {
    setSt({ busy: true, msg: "" });
    try {
      const { downloadTheoryPdf } = await import("../shell/theoryPdf.js");
      const r = await downloadTheoryPdf({ crumb, title, sections, quiz, who: student?.rollNo || "" });
      setSt({ busy: false, msg: `Downloaded ${r.fileName} (${r.pages} pages)` });
    } catch (e) {
      console.error(e);
      setSt({ busy: false, msg: "The PDF could not be made. Please try again." });
    }
  };
  return (
    <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
      {st.msg && <span className="fh-pdf-msg" style={{ maxWidth: 240, fontSize: 12, color: T.muted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{st.msg}</span>}
      <button onClick={make} disabled={st.busy} title="This whole Theory Corner as notes to print and study offline: definitions, differences, every long answer in its 3, 5 and 14-mark versions, and how to present a long answer."
        aria-label="Download this Theory Corner as a PDF to print" style={{ ...btnStyle(T.navy, "#fff", st.busy), padding: "8px 14px", fontSize: 13.5, whiteSpace: "nowrap", flex: "0 0 auto" }}>
        {st.busy ? <><span className="fh-pdf-long">Making the PDF…</span><span className="fh-pdf-short">…</span></> : <>🖨 <span className="fh-pdf-long">Download PDF to print</span><span className="fh-pdf-short">PDF</span></>}
      </button>
    </div>
  );
}

export default function LessonShell({ unitId, crumb, title, sections: allSections, quiz, next, challengeProgress = [], onStageComplete, onUnitComplete, lockAhead = false, student }) {
  const skipsLogged = useRef(new Set());
  // Pages the teacher switched off (admin console) are left out: no tab, and
  // their programs are not needed to finish. `n` keeps each page's own number.
  // A teacher account (role.js) sees them, tagged "Off for students", and no tab is locked.
  const vis = useVisibility();
  const teacher = useTeacher();
  useProgramsRow(unitId);   // the student's saved programs for this lesson: one read as it opens (programs.js)
  const sections = useMemo(
    () => allSections.map((s, i) => ({ ...s, n: i + 1 })).filter((s) => sectionVisible(unitId, s.n)),
    [allSections, unitId, vis] // eslint-disable-line react-hooks/exhaustive-deps
  );
  const allSpecs = useMemo(() => sections.flatMap((s, si) => (s.blocks || []).filter(isSpec).map((spec) => ({ spec, si }))), [sections]);
  const prefix = `${unitId}@ex:`;
  const [solved, setSolved] = useState(() => new Set(challengeProgress.filter((p) => p.startsWith(prefix)).map((p) => p.slice(prefix.length))));
  // The Extra Mile (src/extra/): an optional page after Quiz & Finish. It is not one of
  // `sections`, so it never counts, never locks and has no page number of its own.
  const mile = EXTRA_MILES[unitId], extraPage = mile && EXTRA_SECTIONS[unitId], extraNote = EXTRA_NOTES[unitId];
  const [activeRaw, setActive] = useState(() => (extraPage && mileAsked(unitId) ? "extra" : 0));
  useEffect(() => { mileOpened(); }, []);
  const extraTab = sections.length + 1;
  const active = activeRaw === "extra" ? extraTab : Math.min(activeRaw, sections.length);   // the page list can shrink when the switches arrive
  const [quizResult, setQuizResult] = useState(null);

  // The solved code goes with the "solved" message (App.jsx → saveProgress);
  // the reply (a promise, or nothing for a guest) tells the editor if the account kept it.
  const pass = (id, payload, code) => {
    if (solved.has(id)) return undefined;
    setSolved((s) => new Set([...s, id]));
    return onStageComplete?.(prefix + id, payload, typeof code === "string" ? { code } : undefined);
  };
  // A program the learner worked on and left unsolved (see CodeExercise.jsx).
  const report = (id, data) => {
    logEvent("program_attempt", { unitId: prefix + id, userId: student?.rollNo || "", detail: JSON.stringify(data) });
  };

  const isTheory = /_T$/.test(unitId);   // a Theory Corner: notes to print (theoryPdf.js)
  const tabs = [...sections.map((s) => s.label), "Quiz & Finish"];
  const isQuiz = active === sections.length;
  const isExtra = active === extraTab;
  const mileDone = !!mile && solved.has(mile.id);
  const sectionSpecs = (si) => allSpecs.filter((x) => x.si === si && !x.spec.optional);
  const sectionDone = (si) => sectionSpecs(si).every((x) => solved.has(x.spec.id));
  const required = allSpecs.filter((x) => !x.spec.optional);
  const solvedCount = required.filter((x) => solved.has(x.spec.id)).length;
  const missing = required.filter((x) => !solved.has(x.spec.id));
  const pct = (solvedCount + (quizResult ? 1 : 0)) / (required.length + 1);

  const firstOpen = sections.findIndex((_, i) => !sectionDone(i));
  const isLocked = (i) => !teacher && lockAhead && firstOpen !== -1 && i > firstOpen;
  const offTab = (i) => teacher && i < sections.length && sectionOffForStudents(unitId, sections[i].n);
  const sec = sections[active];
  const curSpecs = isQuiz || isExtra ? [] : sectionSpecs(active);
  const curLeft = curSpecs.filter((x) => !solved.has(x.spec.id)).length;

  // Opening a tab. Jumping ahead past unsolved programs is allowed in lessons
  // (not Crucibles) and is recorded as ONE "section_skip" event per section
  // left behind, per visit. logEvent is fire-and-forget (never awaited), so
  // this costs the learner nothing: no waiting, no effect on the page.
  const openTab = (i) => {
    if (i === extraTab) { setActive("extra"); window.scrollTo({ top: 0 }); return; }   // optional: nothing is "skipped"
    if (i > active && !isQuiz) {
      for (let s = active; s < i && s < sections.length; s++) {
        const left = sectionSpecs(s).filter((x) => !solved.has(x.spec.id)).length;
        if (left > 0 && !skipsLogged.current.has(s)) {
          skipsLogged.current.add(s);
          logEvent("section_skip", { unitId, userId: student?.rollNo || "", detail: JSON.stringify({ section: sections[s].n, label: sections[s].label, unsolved: left, of: sectionSpecs(s).length, to: i + 1 }) });
        }
      }
    }
    setActive(i);
    window.scrollTo({ top: 0 });
  };

  return (
    <Ctx.Provider value={{ unitId, solved, pass, report }}>
      <div className="fh-lesson" style={{ background: T.bg, minHeight: "100vh", fontFamily: FONT, color: T.text, paddingBottom: 60 }}>
        <style>{GLOBAL_CSS}</style>

        {/* header */}
        <div style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,.96)", backdropFilter: "blur(6px)", borderBottom: `1px solid ${T.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px var(--pad) 10px calc(var(--pad) + 44px)" }}>
            <Logo />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.4, color: T.bronze }}>{crumb}</div>
              <div style={{ fontSize: 17, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{title}{teacher && unitOffForStudents(unitId) && <OffTag style={{ marginLeft: 8 }} />}</div>
            </div>
            {isTheory && <TheoryPdfButton crumb={crumb} title={title} sections={sections} quiz={quiz} student={student} />}
            {required.length > 0 && <div style={{ marginLeft: "auto", textAlign: "right", fontSize: 12.5, color: T.slate, whiteSpace: "nowrap" }}>
              <strong style={{ color: T.text }}>{solvedCount}</strong> / {required.length} programs written
            </div>}
          </div>
          <div style={{ height: 3, background: T.deep }}>
            <div style={{ height: "100%", width: `${pct * 100}%`, background: T.green, transition: "width .4s" }} />
          </div>
          {/* tabs */}
          <div className="fh-tabs" style={{ display: "flex", gap: 6, overflowX: "auto", padding: "8px var(--pad)" }}>
            {tabs.map((t, i) => {
              const on = i === active;
              const done = i < sections.length ? sectionSpecs(i).length > 0 && sectionDone(i) : !!quizResult;
              return (
                <button key={i} disabled={isLocked(i)} title={isLocked(i) ? "Locked — finish the earlier stages first" : undefined} onClick={() => openTab(i)} style={{
                  flex: "0 0 auto", padding: "8px 14px", borderRadius: 999, border: `1.5px solid ${on ? T.navy : T.border}`,
                  background: on ? T.navy : T.card, color: on ? "#fff" : T.slate, fontSize: 13, fontWeight: on ? 700 : 500,
                  cursor: isLocked(i) ? "not-allowed" : "pointer", opacity: isLocked(i) ? 0.5 : 1, fontFamily: "inherit", whiteSpace: "nowrap",
                }}>
                  {isLocked(i) && <span style={{ marginRight: 4 }}>🔒</span>}
                  {done && <span style={{ color: on ? "#9BE3BC" : T.green, marginRight: 4 }}>✓</span>}
                  <span style={{ opacity: 0.6, marginRight: 4 }}>{i + 1}</span>{t}
                  {offTab(i) && <OffTag style={{ marginLeft: 6 }} />}
                </button>
              );
            })}
            {extraPage && (
              <button onClick={() => openTab(extraTab)} title="Optional: OK to skip" style={{
                flex: "0 0 auto", padding: "8px 14px", borderRadius: 999, border: `1.5px dashed ${isExtra ? T.teal : tint(T.teal, "88")}`,
                background: isExtra ? T.teal : T.card, color: isExtra ? "#fff" : T.teal, fontSize: 13, fontWeight: isExtra ? 700 : 500,
                cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap",
              }}>
                {mileDone ? "✓" : "🥾"} Extra Mile <span style={{ opacity: 0.8 }}>(optional)</span>
              </button>
            )}
          </div>
        </div>

        {/* body — full width */}
        <div style={{ padding: "26px var(--pad) 0" }}>
          {isExtra && <ExtraPage title={mile.title} page={extraPage} done={mileDone} exercise={<Ex key={mile.id} spec={extraPage.spec} />} />}

          {!isQuiz && !isExtra && (
            <>
              {offTab(active) && <div style={{ marginBottom: 8 }}><OffTag /> <span style={{ fontSize: 13, color: T.muted }}>Students do not see this page. You see it because this is a teacher account.</span></div>}
              {sec.title && <H kicker={sec.kicker}>{sec.title}</H>}
              {(sec.blocks || []).map((b, i) => (isSpec(b) ? <Ex key={b.id} spec={b} /> : <div key={i}>{b}</div>))}
              {extraNote && extraNote.page === sec.n && <ExtraNote note={extraNote} />}

              <div style={{ marginTop: 26, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                <button disabled={curLeft > 0 && !teacher} onClick={() => { setActive(active + 1); window.scrollTo({ top: 0 }); }} style={btnStyle(T.navy, "#fff", curLeft > 0 && !teacher)}>
                  Continue → {tabs[active + 1]}
                </button>
                {curLeft > 0 && (
                  <span style={{ fontSize: 13.5, color: T.slate }}>
                    ✍️ Write {curLeft === 1 ? "the program" : `the ${curLeft} programs`} above to continue ({curSpecs.length - curLeft}/{curSpecs.length} done)
                  </span>
                )}
              </div>
              {curLeft > 0 && (
                <div style={{ marginTop: 10, fontSize: 13, color: T.muted, maxWidth: "78ch", lineHeight: 1.6 }}>
                  {teacher
                    ? "🎓 Teacher account: Continue works without writing these programs. For a student it waits until they are written."
                    : lockAhead
                    ? "🔒 In the Crucible, each stage opens only when the one before it is finished."
                    : <>Already know this? If you're sure you want to skip, click the next section in the bar at the top. The lesson gets its ✓ only when every program is written.</>}
                </div>
              )}
            </>
          )}

          {isQuiz && (
            <>
              <H kicker="CHECK YOURSELF">Quiz & Finish</H>
              {!quizResult ? (
                <Quiz questions={quiz} onFinish={(score, total, wrong) => {
                  setQuizResult({ score, total });
                  logEvent("quiz_result", { unitId, userId: student?.rollNo || "", detail: JSON.stringify({ score, total, wrong }) });
                }} />
              ) : (
                <div style={{ maxWidth: 820 }}>
                  <div style={{ fontSize: 46 }}>{quizResult.score === quizResult.total ? "🎉" : quizResult.score >= quizResult.total / 2 ? "👍" : "💪"}</div>
                  <div style={{ fontSize: 24, fontWeight: 700, margin: "6px 0" }}>Quiz: {quizResult.score} / {quizResult.total}</div>
                  <P>{quizResult.score === quizResult.total ? (required.length ? "Perfect score — and you wrote every program yourself." : "Perfect score.") : quizResult.score >= quizResult.total / 2 ? "Good work. Re-read the explanations above for the ones you missed." : `Worth another look: revisit the sections${required.length ? ", re-run your programs" : ""}, then retake the quiz.`}</P>
                  <button onClick={() => setQuizResult(null)} style={{ ...btnStyle(T.card, T.text), border: `1px solid ${T.border}`, marginBottom: 18 }}>↺ Retake quiz</button>

                  {missing.length > 0 ? (
                    <div style={{ background: tint(T.amber, "14"), border: `1.5px solid ${T.amber}`, borderRadius: 12, padding: "16px 18px" }}>
                      <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>✍️ {missing.length} program{missing.length > 1 ? "s" : ""} still to write</div>
                      <div style={{ fontSize: 14, color: T.slate, marginBottom: 10 }}>This lesson is complete only when you've written every program yourself.</div>
                      {missing.map((x) => (
                        <button key={x.spec.id} onClick={() => { setActive(x.si); window.scrollTo({ top: 0 }); }} style={{ display: "block", background: "none", border: "none", color: T.blue, fontSize: 14, cursor: "pointer", padding: "3px 0", fontFamily: "inherit", textAlign: "left" }}>
                          → {sections[x.si].label}: {x.spec.title}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div style={{ background: `linear-gradient(135deg, ${tint(T.amber, "22")}, ${tint(T.green, "18")})`, border: `1.5px solid ${T.amber}`, borderRadius: 14, padding: "20px 22px" }}>
                      <div style={{ fontWeight: 700, fontSize: 19, marginBottom: 6 }}>🎓 {doneName(crumb, title)} complete!</div>
                      <div style={{ fontSize: 14.5, color: T.slate, lineHeight: 1.65, marginBottom: 14 }}>
                        {required.length > 0 && <>You wrote {required.length} real Java program{required.length > 1 ? "s" : ""} in this lesson.</>}
                        {next && <>{required.length > 0 && <br />}<strong style={{ color: T.text }}>Next up: {next.title}.</strong> {next.text}</>}
                      </div>
                      <button onClick={() => onUnitComplete?.({ quiz: quizResult.score, of: quizResult.total, programs: required.length })} style={btnStyle(T.green)}>
                        Finish lesson & save progress ✓
                      </button>
                      {extraPage && !mileDone && (
                        <div style={{ marginTop: 14, fontSize: 14, color: T.slate, lineHeight: 1.6 }}>
                          🥾 Want more? <button onClick={() => openTab(extraTab)} style={{ background: "none", border: "none", padding: 0, color: T.teal, fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit", textDecoration: "underline" }}>Walk the Extra Mile: {mile.title}</button> It's optional. Finish the lesson first if you like, and come back any time.
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </Ctx.Provider>
  );
}
