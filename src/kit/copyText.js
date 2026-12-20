// Copy text to the clipboard: the Clipboard API first, then the old
// textarea + execCommand way for older browsers or when permission is refused.
// Returns true when the copy worked.
export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* older browser or no permission */ }
  try {
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch { return false; }
}
