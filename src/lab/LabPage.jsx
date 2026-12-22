// ── One lab experiment: Aim · Algorithm · Test the algorithm · Build it up · Code it ──
// Module LAB (docs/REVAMP_CONTRACT.md §3). For a student the Code it tab opens only
// once the jumbled steps are back in order AND every "Build it up" program
// (buildUpPrograms.jsx, LabBuildUp.jsx: small programs that teach one idea each) has
// passed. An experiment without Build it up programs has no such tab. A student
// who had already passed the full program keeps Code it open. A student never sees the full program: the
// editor starts half-filled (starters.js) and there is no solution button.
// A teacher account gets one more tab, "Model program" (LabModel.jsx), with the
// full program fetched from the backend (modelPrograms.js); it appears only
// when the backend sends the program, so an old backend shows nothing.
// Events go to the lab's own tab through labLog.js (never the Events tab).

import { useEffect, useRef, useState } from "react";
import { T, FONT, MONO, tint } from "../kit/theme.js";
import { EXPERIMENTS } from "./experiments.js";
import { STARTERS } from "./starters.js";
import LabOrder from "./LabOrder.jsx";
import LabCode from "./LabCode.jsx";
import LabModel from "./LabModel.jsx";
import { fetchModelPrograms } from "./modelPrograms.js";
import { labLog, setLabStudent, flushLab } from "./labLog.js";
import { useTeacher } from "../shell/role.js";
import { useProgramsRow } from "../shell/programs.js";
import LabBuildUp from "./LabBuildUp.jsx";
import { buildUpOf } from "./buildUpPrograms.jsx";

const TABS = [
  { key: "aim", label: "Aim" },
  { key: "algorithm", label: "Algorithm" },
  { key: "order", label: "Test the algorithm" },
  { key: "build", label: "Build it up" },        // only when the experiment has small programs
  { key: "code", label: "Code it" },
  { key: "model", label: "Model program", teacher: true },   // teacher accounts only
];
const IDLE_MS = 120000;   // no key, click or scroll for 2 minutes: the clock stops

const CSS = `
  .fh-lab { --pad: clamp(16px, 3.2vw, 44px); }
  .fh-ex { display: grid; grid-template-columns: minmax(260px, 5fr) minmax(0, 7fr); gap: 22px; align-items: start; }
  .fh-two { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
  .fh-lab .fh-tabs::-webkit-scrollbar { display: none; }
  .fh-lab code { font-family: ui-monospace, Consolas, monospace; font-size: .92em; background: ${T.deep}; color: ${T.orange}; padding: 1px 6px; border-radius: 4px; }
  .fh-lab button:focus-visible, .fh-lab textarea:focus-visible { outline: 2px solid ${T.amber}; outline-offset: 2px; }
  @media (max-width: 920px) { .fh-ex, .fh-two { grid-template-columns: 1fr; } }
`;

const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
};

// Active seconds per tab: counted while the page is visible and the student did
// something in the last 2 minutes. Sent as lab_tab_time when the tab is left.
function useTabClock(unitId, tab, onAdd) {
  const since = useRef(Date.now());
  const lastAct = useRef(Date.now());
  const add = useRef(onAdd);
  add.current = onAdd;
  useEffect(() => {
    const act = () => { lastAct.current = Date.now(); };
    const tick = () => {
      const now = Date.now();
      const active = document.visibilityState === "visible" && now - lastAct.current < IDLE_MS;
      const s = (now - since.current) / 1000;
      since.current = now;
      return active ? s : 0;
    };
    let total = 0;
    const iv = setInterval(() => { total += tick(); }, 5000);
    const flush = () => {
      total += tick();
      if (total >= 1) {
        labLog("lab_tab_time", unitId, { tab, seconds: Math.round(total) });
        add.current?.(tab, Math.round(total));
      }
      total = 0;
    };
    const onHide = () => { if (document.visibilityState === "hidden") { flush(); flushLab({ beacon: true }); } else { since.current = Date.now(); lastAct.current = Date.now(); } };
    ["keydown", "pointerdown", "scroll", "input"].forEach((e) => window.addEventListener(e, act, true));
    document.addEventListener("visibilitychange", onHide);
    since.current = Date.now();
    lastAct.current = Date.now();
    return () => {
      clearInterval(iv);
      flush();
      ["keydown", "pointerdown", "scroll", "input"].forEach((e) => window.removeEventListener(e, act, true));
      document.removeEventListener("visibilitychange", onHide);
    };
  }, [unitId, tab]);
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

const Kicker = ({ children }) => <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.6, color: T.bronze, marginBottom: 4 }}>{children}</div>;
const Title = ({ children }) => <h2 style={{ fontSize: "clamp(22px, 2.4vw, 30px)", color: T.text, margin: "0 0 14px", fontWeight: 700, letterSpacing: -0.3 }}>{children}</h2>;

export default function LabPage({ unitId, student, challengeProgress = [], onUnitComplete }) {
  const exp = EXPERIMENTS[unitId];
  const starters = STARTERS[unitId] || [];
  const sKey = `fh-lab:${unitId}`;
  const build = buildUpOf(unitId);
  // built[i]: Build it up program i passed on this device (the account's solved copy counts too).
  const [st, setSt] = useState(() => ({ orderSolved: false, orderTries: 0, passed: [], built: [], checks: 0, pastes: 0, seconds: {}, completeLogged: false, ...(store.get(sKey) || {}) }));
  const [tab, setTab] = useState(() => {
    const s = store.get(sKey);
    if (!s?.orderSolved) return "aim";
    return build.length && !build.every((_, i) => s.built?.[i]) && !(s.passed || []).some(Boolean) ? "build" : "code";
  });
  const saved = challengeProgress.includes(unitId);
  const row = useProgramsRow(unitId);   // the student's saved programs (b1.. and p1..) in the account

  const update = (fn) => setSt((s) => { const n = fn(s); store.set(sKey, n); return n; });
  useEffect(() => { setLabStudent(student); }, [student]);
  useEffect(() => { labLog("lab_open", unitId, { saved }); }, [unitId]); // eslint-disable-line
  useTabClock(unitId, tab, (t, s) => update((x) => ({ ...x, seconds: { ...x.seconds, [t]: (x.seconds[t] || 0) + s } })));

  const parts = exp.parts;
  const allPassed = parts.every((_, i) => st.passed[i]);
  const inAccount = (id) => !!row.programs?.[id]?.s;
  const builtDone = build.map((b, i) => !!st.built?.[i] || inAccount(b.spec.id));
  const allBuilt = builtDone.every(Boolean);
  // Passed the full program before (here or in the account): Code it stays open.
  const codeDoneBefore = parts.every((_, i) => st.passed[i] || inAccount(`p${i + 1}`));

  useEffect(() => {
    if (allPassed && !st.completeLogged) {
      labLog("lab_complete", unitId, { orderTries: st.orderTries, checks: st.checks, pastes: st.pastes, seconds: st.seconds });
      flushLab();
      update((x) => ({ ...x, completeLogged: true }));
    }
  }, [allPassed]); // eslint-disable-line

  // A teacher account (role.js) can open Code it before the steps are in order.
  const teacher = useTeacher();
  // Teacher only: ask the backend for the model program. A student sends no request.
  const [models, setModels] = useState(null);
  useEffect(() => {
    setModels(null);
    if (!teacher) return undefined;
    let live = true;
    fetchModelPrograms(student, unitId).then((p) => { if (live) setModels(p); });
    return () => { live = false; };
  }, [teacher, unitId, student?.token]); // eslint-disable-line
  const hasModel = teacher && !!models;
  useEffect(() => { if (tab === "model" && !hasModel) setTab("code"); }, [tab, hasModel]);
  const tabs = TABS.filter((t) => (t.key === "build" ? build.length > 0 : t.key === "model" ? hasModel : true));
  const at = (key) => tabs.findIndex((t) => t.key === key);
  const nextOf = (key) => tabs[at(key) + 1];
  const codeLocked = !teacher && !codeDoneBefore && (!st.orderSolved || !allBuilt);
  const isLocked = (key) => key === "code" && codeLocked;
  // Never left inside a locked Code it (once the account's copies, if any, have been read).
  useEffect(() => { if (tab === "code" && codeLocked && row.state !== "loading") setTab(st.orderSolved && build.length ? "build" : "order"); }, [tab, codeLocked, row.state]); // eslint-disable-line
  const lockWhy = !st.orderSolved ? "Opens when the steps are in the right order (Test the algorithm)" : "Opens when every Build it up program has passed";
  const open = (key) => { if (isLocked(key)) return; setTab(key); window.scrollTo({ top: 0 }); };
  const done = (key) => (key === "order" ? st.orderSolved : key === "build" ? allBuilt : key === "code" ? allPassed : false);
  const btnCss = { padding: "11px 20px", borderRadius: 9, border: "none", background: T.navy, color: "#fff", fontWeight: 700, fontSize: 14.5, cursor: "pointer", fontFamily: "inherit" };

  return (
    <div className="fh-lab" style={{ background: T.bg, minHeight: "100vh", fontFamily: FONT, color: T.text, paddingBottom: 60 }}>
      <style>{CSS}</style>
      <div style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,.96)", backdropFilter: "blur(6px)", borderBottom: `1px solid ${T.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px var(--pad) 10px calc(var(--pad) + 44px)" }}>
          <Logo />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.4, color: T.bronze }}>LAB › EXPERIMENT {exp.n}</div>
            <div style={{ fontSize: 17, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{exp.title}</div>
          </div>
          <div style={{ marginLeft: "auto", textAlign: "right", fontSize: 12.5, color: T.slate, whiteSpace: "nowrap" }}>
            <strong style={{ color: T.text }}>{st.passed.filter(Boolean).length}</strong> / {parts.length} program{parts.length > 1 ? "s" : ""} passed
          </div>
        </div>
        <div className="fh-tabs" style={{ display: "flex", gap: 6, overflowX: "auto", padding: "8px var(--pad)", scrollbarWidth: "none" }}>
          {tabs.map((t, i) => {
            const on = t.key === tab;
            const locked = isLocked(t.key);
            return (
              <button key={t.key} disabled={locked} onClick={() => open(t.key)} title={locked ? lockWhy : undefined}
                style={{ flex: "0 0 auto", padding: "8px 14px", borderRadius: 999, border: `1.5px solid ${on ? T.navy : T.border}`, background: on ? T.navy : T.card,
                  color: on ? "#fff" : T.slate, fontSize: 13, fontWeight: on ? 700 : 500, cursor: locked ? "not-allowed" : "pointer", opacity: locked ? 0.5 : 1, fontFamily: "inherit", whiteSpace: "nowrap" }}>
                {locked && <span style={{ marginRight: 4 }}>🔒</span>}
                {done(t.key) && <span style={{ color: on ? "#9BE3BC" : T.green, marginRight: 4 }}>✓</span>}
                {t.teacher && <span style={{ marginRight: 4 }}>🎓</span>}
                <span style={{ opacity: 0.6, marginRight: 4 }}>{i + 1}</span>{t.label}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ padding: "26px var(--pad) 0" }}>
        {tab === "aim" && (
          <div style={{ maxWidth: "80ch" }}>
            <Kicker>EXPERIMENT {exp.n} · AIM</Kicker>
            <Title>{exp.title}</Title>
            <div style={{ background: T.card, border: `1px solid ${T.border}`, borderLeft: `4px solid ${T.blue}`, borderRadius: 10, padding: "14px 18px", fontSize: 16, lineHeight: 1.7, color: T.text }}>
              <strong>Aim: </strong>{exp.aim}
            </div>
            <Kicker><span style={{ display: "block", marginTop: 22 }}>THE IDEA</span></Kicker>
            <ul style={{ margin: "6px 0 0", paddingLeft: 20, color: T.slate, fontSize: 15.5, lineHeight: 1.75 }}>
              {exp.idea.map((x, i) => <li key={i} style={{ marginBottom: 6 }}>{x}</li>)}
            </ul>
          </div>
        )}

        {tab === "algorithm" && (
          <div style={{ maxWidth: "86ch" }}>
            <Kicker>EXPERIMENT {exp.n} · ALGORITHM</Kicker>
            <Title>The steps</Title>
            <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
              {exp.steps.map((s, i) => (
                <li key={i} style={{ display: "flex", gap: 12, background: T.card, border: `1px solid ${T.border}`, borderRadius: 10, padding: "10px 14px", fontSize: 15, lineHeight: 1.6, color: T.text }}>
                  <strong style={{ fontFamily: MONO, color: T.bronze, minWidth: 54 }}>Step {i + 1}</strong><span>{s}</span>
                </li>
              ))}
            </ol>
            <div style={{ marginTop: 14, fontSize: 14, color: T.muted }}>Next: the same steps, jumbled. Put them back in order{build.length ? ", then build up the new ideas in small programs," : ""} to open the Code it tab.</div>
          </div>
        )}

        {tab === "order" && (
          <>
            <Kicker>EXPERIMENT {exp.n} · TEST THE ALGORITHM</Kicker>
            <Title>Put the steps in order</Title>
            <LabOrder unitId={unitId} steps={exp.steps} anyOrder={exp.anyOrder} solved={st.orderSolved}
              onTry={({ ok, good }) => {
                const tries = st.orderTries + 1;
                labLog("lab_order_try", unitId, { tries, ok, rightFromStart: good });
                if (ok) labLog("lab_order_solved", unitId, { tries });
                update((x) => ({ ...x, orderTries: tries, orderSolved: x.orderSolved || ok }));
              }} />
            {(st.orderSolved || teacher) && <button onClick={() => open(nextOf("order").key)} style={{ ...btnCss, marginTop: 18 }}>Continue → {nextOf("order").label}</button>}
          </>
        )}

        {tab === "build" && build.length > 0 && (
          <>
            <Kicker>EXPERIMENT {exp.n} · BUILD IT UP</Kicker>
            <Title>One new idea at a time</Title>
            <LabBuildUp unitId={unitId} programs={build} done={builtDone}
              onPass={(i, p) => {
                labLog("lab_build_pass", unitId, { program: i + 1, attempts: p.attempts, runs: p.runs, errors: p.errors, secs: p.secs, hints: p.hints, solution: p.solution });
                update((x) => { const built = [...(x.built || [])]; built[i] = true; return { ...x, built }; });
              }}
              onReport={(i, p) => labLog("lab_build_attempt", unitId, { program: i + 1, checks: p.checks, runs: p.runs, errors: p.errors, secs: p.secs, hints: p.hints, lastFail: p.lastFail })}
              onPaste={(i, via) => {
                labLog("lab_paste_blocked", unitId, { build: i + 1, via });
                update((x) => ({ ...x, pastes: x.pastes + 1 }));
              }} />
            <div style={{ marginTop: 22, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <button onClick={() => open("code")} disabled={codeLocked} style={{ ...btnCss, ...(codeLocked ? { background: T.borderStrong, cursor: "not-allowed" } : {}) }}>
                {codeLocked ? "🔒 " : ""}Continue → Code it
              </button>
              {codeLocked && <span style={{ fontSize: 13.5, color: T.muted }}>{lockWhy}.</span>}
            </div>
          </>
        )}

        {tab === "code" && (
          <>
            <Kicker>EXPERIMENT {exp.n} · CODE IT</Kicker>
            <Title>Type the program</Title>
            {parts.map((p, i) => (
              <LabCode key={i} unitId={unitId} index={i} count={parts.length} part={p} starter={starters[i] || ""} passed={!!st.passed[i]}
                onPass={() => update((x) => { const passed = [...x.passed]; passed[i] = true; return { ...x, passed }; })}
                onCheck={({ ok, failed }) => {
                  labLog("lab_code_check", unitId, { program: i + 1, ok, failed, check: st.checks + 1 });
                  update((x) => ({ ...x, checks: x.checks + 1 }));
                }}
                onPaste={(via) => {
                  labLog("lab_paste_blocked", unitId, { program: i + 1, via });
                  update((x) => ({ ...x, pastes: x.pastes + 1 }));
                }} />
            ))}
            {allPassed && (
              <div style={{ marginTop: 22, background: `linear-gradient(135deg, ${tint(T.amber, "22")}, ${tint(T.green, "18")})`, border: `1.5px solid ${T.amber}`, borderRadius: 14, padding: "20px 22px", maxWidth: 820 }}>
                <div style={{ fontWeight: 700, fontSize: 19, marginBottom: 6 }}>🧪 Experiment {exp.n} complete</div>
                <div style={{ fontSize: 14.5, color: T.slate, lineHeight: 1.65, marginBottom: 14 }}>
                  You put the algorithm in order and typed the program yourself. Write the Result in your record: Thus the program was written, executed and the output was verified.
                </div>
                {saved
                  ? <div style={{ fontWeight: 700, color: T.green }}>✓ Already in your lab record.</div>
                  : <button onClick={() => onUnitComplete?.({ lab: true, orderTries: st.orderTries, checks: st.checks })} style={{ padding: "11px 20px", borderRadius: 9, border: "none", background: T.green, color: "#fff", fontWeight: 700, fontSize: 14.5, cursor: "pointer", fontFamily: "inherit" }}>
                      Save to my lab record ✓
                    </button>}
              </div>
            )}
          </>
        )}

        {tab === "model" && hasModel && (
          <>
            <Kicker>EXPERIMENT {exp.n} · MODEL PROGRAM</Kicker>
            <Title>The full program</Title>
            <LabModel exp={exp} programs={models} />
          </>
        )}

        {(tab === "aim" || tab === "algorithm") && (
          <button onClick={() => open(nextOf(tab).key)} style={{ ...btnCss, marginTop: 24 }}>
            Continue → {nextOf(tab).label}
          </button>
        )}
      </div>
    </div>
  );
}
