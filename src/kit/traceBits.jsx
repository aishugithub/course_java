// ── Shared lesson parts for Modules 14 and 15 ──
//   md("text with `code` and **bold**")   → JSX
//   p, idea, note                         → P, KeyIdea and Note from such a text
//   StepTrace  a program walked line by line, with its containers drawn beside it
//   Compare    buttons that switch between versions of a program and what each one does
//   SortIt     put each statement under the right heading
//   Interview  question cards: think first, then open the answer
import { useState } from "react";
import { P, KeyIdea, Note, btnStyle } from "./Lesson.jsx";
import { T, CODE_FONT, MONO, tint } from "./theme.js";
import { pill, pre, say } from "./lessonBits.jsx";

export const md = (s) => s.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((x, i) => (x.startsWith("`") ? <code key={i}>{x.slice(1, -1)}</code> : x.startsWith("**") ? <strong key={i}>{x.slice(2, -2)}</strong> : x));
export const p = (s) => <P>{md(s)}</P>;
export const idea = (s) => <KeyIdea>{md(s)}</KeyIdea>;
export const note = (icon, color, s) => <Note icon={icon} color={color}>{md(s)}</Note>;
export const term = (err) => ({ background: T.termBg, color: err ? T.termErr : T.termText, fontFamily: CODE_FONT, fontSize: 13, borderRadius: 8, padding: "8px 12px", whiteSpace: "pre-wrap", margin: "6px 0" });
export const field = { fontFamily: CODE_FONT, fontSize: 14, padding: "7px 10px", borderRadius: 8, border: `1.5px solid ${T.borderStrong}`, background: T.card, color: T.text, maxWidth: "100%" };

// One container, drawn as cells. items: "Asha" or ["tea", 12] (key and value).
export function Cells({ label, items = [], hot = [], col = T.blue, ends }) {
  return (
    <div style={{ margin: "6px 0" }}>
      {label && <div style={{ fontFamily: MONO, fontSize: 11, color: T.bronze, marginBottom: 3 }}>{label}</div>}
      <div style={{ display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }}>
        {ends && <span style={{ fontSize: 11.5, color: T.muted }}>{ends[0]}</span>}
        {items.length === 0 && <span style={{ fontFamily: CODE_FONT, fontSize: 13, color: T.muted }}>(empty)</span>}
        {items.map((x, i) => (
          <span key={i} style={{ fontFamily: CODE_FONT, fontSize: 13, padding: "4px 9px", borderRadius: 6, border: `1.5px solid ${hot.includes(i) ? T.amber : col}`, background: hot.includes(i) ? tint(T.amber, "44") : tint(col, "10"), color: T.text }}>
            {Array.isArray(x) ? <><strong>{x[0]}</strong>{" → "}{String(x[1])}</> : String(x)}
          </span>
        ))}
        {ends && <span style={{ fontSize: 11.5, color: T.muted }}>{ends[1]}</span>}
      </div>
    </div>
  );
}

// steps: [{ line: 3 | [3, 4], say: "text", boxes: [Cells props], out: "printed so far", err }]
export function StepTrace({ code, steps }) {
  const [i, setI] = useState(0);
  const s = steps[i], on = [].concat(s.line);
  return (
    <div style={{ margin: "6px 0 12px" }}>
      <div style={pre}>
        {code.split("\n").map((l, k) => <div key={k} style={on.includes(k + 1) ? { background: tint(T.amber, "44"), margin: "0 -12px", padding: "0 12px" } : undefined}>{l || " "}</div>)}
      </div>
      {(s.boxes || []).map((b, k) => <Cells key={k} {...b} />)}
      {s.out && <div style={term(s.err)}>{s.out}</div>}
      <div style={{ ...say, minHeight: 44 }}>{md(s.say)}</div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 6 }}>
        <button disabled={i === 0} onClick={() => setI(i - 1)} style={btnStyle(i === 0 ? T.muted : T.navy, "#fff", i === 0)}>← Back</button>
        <button disabled={i === steps.length - 1} onClick={() => setI(i + 1)} style={btnStyle(i === steps.length - 1 ? T.muted : T.amber, T.navy, i === steps.length - 1)}>Next step →</button>
        <span style={{ fontFamily: MONO, fontSize: 12, color: T.muted }}>{i + 1} / {steps.length}</span>
      </div>
    </div>
  );
}

// options: [{ label, code, out, err, say }]
export function Compare({ options }) {
  const [i, setI] = useState(0);
  const o = options[i], col = o.err ? T.red : T.green;
  return (
    <div style={{ margin: "6px 0 12px" }}>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{options.map((x, k) => <button key={x.label} onClick={() => setI(k)} style={pill(k === i, x.err ? T.red : T.blue)}>{x.label}</button>)}</div>
      <div style={pre}>{o.code}</div>
      {o.out && <div style={term(o.err)}>{o.out}</div>}
      {o.say && <div style={{ ...say, color: o.out || o.err ? col : T.slate }}>{md(o.say)}</div>}
    </div>
  );
}

// groups: { key: "Heading" }   items: [[text, key, why]]
export function SortIt({ groups, items }) {
  const [pick, setPick] = useState({});
  const right = items.filter(([t, k]) => pick[t] === k).length;
  return (
    <div style={{ margin: "6px 0 12px", display: "grid", gap: 6 }}>
      {items.map(([t, k, why]) => {
        const got = pick[t], ok = got === k;
        return (
          <div key={t} style={{ border: `1.5px solid ${!got ? T.border : ok ? T.green : T.red}`, borderRadius: 10, padding: "7px 10px", background: ok ? tint(T.green, "08") : T.card }}>
            <div style={{ fontSize: 14, color: T.text, marginBottom: 5 }}>{md(t)}</div>
            {ok ? <div style={{ fontSize: 13.5, color: T.green }}><strong>✓ {groups[k]}.</strong> {why && md(why)}</div> : (
              <div style={{ display: "flex", gap: 5, flexWrap: "wrap", alignItems: "center" }}>
                {Object.entries(groups).map(([g, name]) => <button key={g} onClick={() => setPick({ ...pick, [t]: g })} style={{ ...pill(false, T.blue), padding: "4px 10px", fontSize: 13 }}>{name}</button>)}
                {got && <span style={{ fontSize: 12.5, color: T.red }}>Not {groups[got]}. Try again.</span>}
              </div>
            )}
          </div>
        );
      })}
      <div style={{ fontSize: 13, color: T.muted }}>{right} of {items.length} placed</div>
    </div>
  );
}

// items: [{ q, a }]
export function Interview({ items }) {
  const [open, setOpen] = useState({});
  return (
    <div style={{ display: "grid", gap: 8, margin: "6px 0 12px" }}>
      {items.map((x, i) => (
        <div key={x.q} style={{ border: `1.5px solid ${open[i] ? T.teal : T.border}`, borderRadius: 10, padding: "9px 12px", background: T.card }}>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: T.text }}>{i + 1}. {md(x.q)}</div>
          {open[i] ? <div style={say}>{md(x.a)}</div> : <button onClick={() => setOpen({ ...open, [i]: true })} style={{ ...pill(false, T.teal), marginTop: 7, padding: "4px 10px", fontSize: 13 }}>I have my answer, show yours</button>}
        </div>
      ))}
    </div>
  );
}

// Said at the start of Modules 14 and 15.
export const Beyond = ({ n }) => <Note icon="🧭" color={T.teal}><strong>Module {n} is an extra.</strong> It is not in your syllabus, tests or course %. It is here because Java jobs and interviews use it every day. Walk it at your own speed.</Note>;
