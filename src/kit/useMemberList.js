// ── When the member list (MemberList.jsx) opens, narrows and closes ──

import { useRef, useState } from "react";
import { membersAt } from "./javaMembers.js";

const look = (code, caret) => { try { return membersAt(code, caret); } catch (e) { console.warn("member list:", e); return null; } };

// The editor calls: typed(code, caret) after every change it makes or receives,
// moved(start, end) when the caret moves, hide() on Esc, close() when it loses the focus.
export function useMemberList(on, value) {
  const [state, setState] = useState(null); // { code, found }
  const hidden = useRef(null); // Esc: the code up to the dot whose list stays hidden
  const set = (code, found) => setState((s) => (found ? { code, found } : s && null));

  const typed = (code, caret) => {
    if (!on) return;
    const found = look(code, caret);
    if (!found) hidden.current = null;
    set(code, found && hidden.current === code.slice(0, found.dot) ? null : found);
  };
  const open = on && state && state.code === value ? state.found : null;
  return {
    open, typed,
    // Moving inside the same name keeps the list (and narrows it to the caret); leaving closes it.
    moved: (s, e) => {
      if (!open || (s === e && s === open.dot + 1 + open.prefix.length)) return;
      const found = s === e ? look(value, s) : null;
      set(value, found && found.dot === open.dot ? found : null);
    },
    hide: () => { if (open) { hidden.current = value.slice(0, open.dot); setState(null); } },
    close: () => setState((s) => s && null),
  };
}
