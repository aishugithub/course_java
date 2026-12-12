// ── "Test the algorithm": put the jumbled steps back in order ──
// Tap a step in the pile to add it to your order; tap a placed step to send it
// back. On a computer, steps can also be dragged into place; ▲ ▼ move a placed step.
// The order is right when every step sits in its place, except that the steps of
// an `anyOrder` group may swap among themselves.

import { useMemo, useState } from "react";
import { T, MONO, tint } from "../kit/theme.js";

function seeded(seedText) {
  let h = 2166136261;
  for (const ch of seedText) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Same jumble every visit for one experiment; never the right order already.
export function jumble(n, seedText) {
  const rnd = seeded(seedText);
  for (let tries = 0; tries < 50; tries++) {
    const a = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    if (a.some((v, i) => v !== i) && a[0] !== 0) return a;
  }
  return [...Array(n).keys()].reverse();
}

// How many places from the start are right (groups may swap among themselves).
export function rightPrefix(order, anyOrder = []) {
  const groupOf = {};
  anyOrder.forEach((g, gi) => g.forEach((s) => { groupOf[s - 1] = gi; }));
  for (let i = 0; i < order.length; i++) {
    if (order[i] === i) continue;
    if (groupOf[i] !== undefined && groupOf[order[i]] === groupOf[i]) continue;
    return i;
  }
  return order.length;
}

export default function LabOrder({ unitId, steps, anyOrder, solved, onTry }) {
  const start = useMemo(() => jumble(steps.length, unitId), [steps.length, unitId]);
  const [placed, setPlaced] = useState(() => (solved ? [...steps.keys()] : []));
  const [verdict, setVerdict] = useState(solved ? { ok: true } : null);
  const [drag, setDrag] = useState(null); // { from: "pool"|"placed", idx }
  const pool = start.filter((s) => !placed.includes(s));
  const full = placed.length === steps.length;
  const locked = !!verdict?.ok;

  const change = (next) => { setPlaced(next); setVerdict(null); };
  const add = (s, at = placed.length) => { if (!locked) change([...placed.slice(0, at), s, ...placed.slice(at)].filter((v, i, a) => a.indexOf(v) === i)); };
  const remove = (s) => { if (!locked) change(placed.filter((x) => x !== s)); };
  const move = (i, d) => {
    const j = i + d;
    if (locked || j < 0 || j >= placed.length) return;
    const next = [...placed];
    [next[i], next[j]] = [next[j], next[i]];
    change(next);
  };
  const dropAt = (at) => {
    if (!drag || locked) return;
    const s = drag.step;
    const without = placed.filter((x) => x !== s);
    const pos = drag.from === "placed" && placed.indexOf(s) < at ? at - 1 : at;
    change([...without.slice(0, pos), s, ...without.slice(pos)]);
    setDrag(null);
  };

  const check = () => {
    const ok = rightPrefix(placed, anyOrder) === steps.length;
    const good = rightPrefix(placed, anyOrder);
    setVerdict({ ok, good });
    onTry?.({ ok, good });
  };

  const card = (bg, bd) => ({
    display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 12px", borderRadius: 10, background: bg,
    border: `1.5px solid ${bd}`, fontSize: 14.5, lineHeight: 1.55, color: T.text, textAlign: "left", width: "100%",
    fontFamily: "inherit", cursor: locked ? "default" : "pointer",
  });

  return (
    <div className="fh-two" style={{ alignItems: "start" }}>
      <div>
        <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.3, color: T.bronze, marginBottom: 8 }}>THE STEPS, JUMBLED: TAP ONE TO PLACE IT NEXT</div>
        {pool.length === 0 && <div style={{ color: T.muted, fontSize: 14, padding: "10px 0" }}>Every step is placed. Check your order, or tap a placed step to take it back.</div>}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {pool.map((s) => (
            <button key={s} draggable={!locked} onDragStart={() => setDrag({ from: "pool", step: s })} onDragEnd={() => setDrag(null)}
              onClick={() => add(s)} style={card(T.card, T.border)}>
              <span style={{ color: T.muted }}>＋</span><span>{steps[s]}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <div style={{ fontFamily: MONO, fontSize: 11, letterSpacing: 1.3, color: T.bronze, marginBottom: 8 }}>YOUR ORDER</div>
        <div onDragOver={(e) => e.preventDefault()} onDrop={() => dropAt(placed.length)}
          style={{ display: "flex", flexDirection: "column", gap: 8, minHeight: 120, padding: 10, borderRadius: 12, border: `1.5px dashed ${T.borderStrong}`, background: T.surface }}>
          {placed.length === 0 && <div style={{ color: T.muted, fontSize: 14, padding: 8 }}>Step 1 goes here. Tap the step that comes first, or drag it here.</div>}
          {placed.map((s, i) => {
            const good = verdict && !verdict.ok && i < verdict.good;
            const bad = verdict && !verdict.ok && i === verdict.good;
            const bd = verdict?.ok || good ? T.green : bad ? T.red : T.border;
            const bg = verdict?.ok || good ? tint(T.green, "10") : bad ? tint(T.red, "10") : T.card;
            return (
              <div key={s} draggable={!locked} onDragStart={() => setDrag({ from: "placed", step: s })} onDragEnd={() => setDrag(null)}
                onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.stopPropagation(); dropAt(i); }}
                style={{ display: "flex", gap: 6, alignItems: "stretch" }}>
                <button onClick={() => remove(s)} title={locked ? undefined : "Tap to take this step back"} style={{ ...card(bg, bd), flex: 1 }}>
                  <strong style={{ fontFamily: MONO, color: bd === T.border ? T.bronze : bd, minWidth: 22 }}>{i + 1}.</strong><span>{steps[s]}</span>
                </button>
                {!locked && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <button aria-label="Move up" onClick={() => move(i, -1)} disabled={i === 0} style={{ flex: 1, border: `1px solid ${T.border}`, background: T.card, borderRadius: 6, cursor: "pointer", color: T.slate }}>▲</button>
                    <button aria-label="Move down" onClick={() => move(i, 1)} disabled={i === placed.length - 1} style={{ flex: 1, border: `1px solid ${T.border}`, background: T.card, borderRadius: 6, cursor: "pointer", color: T.slate }}>▼</button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 12, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          {!locked && (
            <button onClick={check} disabled={!full} style={{ padding: "10px 18px", borderRadius: 8, border: "none", background: full ? T.green : T.borderStrong, color: "#fff", fontWeight: 700, fontSize: 14, cursor: full ? "pointer" : "not-allowed", fontFamily: "inherit" }}>
              ✓ Check my order
            </button>
          )}
          {!locked && placed.length > 0 && (
            <button onClick={() => change([])} style={{ padding: "10px 14px", borderRadius: 8, border: `1px solid ${T.border}`, background: "transparent", color: T.slate, fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>↺ Start again</button>
          )}
          {!full && !locked && <span style={{ fontSize: 13, color: T.muted }}>{steps.length - placed.length} step{steps.length - placed.length === 1 ? "" : "s"} still to place</span>}
        </div>
        {verdict && (
          <div style={{ marginTop: 10, padding: "10px 14px", borderRadius: 10, fontSize: 14, lineHeight: 1.55,
            background: verdict.ok ? tint(T.green, "14") : tint(T.red, "0E"), border: `1.5px solid ${verdict.ok ? T.green : tint(T.red, "55")}`, color: verdict.ok ? T.green : T.slate }}>
            {verdict.ok
              ? <strong>✓ The right order. The Code it tab is open.</strong>
              : verdict.good === 0
                ? <>Step 1 is not what comes first. Which step does the program do before anything else?</>
                : <>The first {verdict.good === 1 ? "step is" : `${verdict.good} steps are`} in the right order (green). Step {verdict.good + 1} (red) is not what comes next.</>}
          </div>
        )}
      </div>
    </div>
  );
}
