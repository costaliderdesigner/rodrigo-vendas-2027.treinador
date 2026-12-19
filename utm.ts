const CHAVES = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
const limpa = (v: string) => v.replace(/[^\w\-./ ]/g, "").slice(0, 60);

/** Guarda a origem da visita (anúncio, bio, etc.) enquanto a aba estiver aberta. */
export function capturarUtm() {
  try {
    const q = new URLSearchParams(window.location.search);
    const novo: Record<string, string> = {};
    CHAVES.forEach((k) => { const v = q.get(k); if (v) novo[k] = limpa(v); });
    if (Object.keys(novo).length) sessionStorage.setItem("utm", JSON.stringify(novo));
  } catch {}
}
export function lerUtm(): Record<string, string> {
  try { return JSON.parse(sessionStorage.getItem("utm") || "{}"); } catch { return {}; }
}
export function origem() {
  const u = lerUtm();
  return [u.utm_source, u.utm_campaign].filter(Boolean).join(" / ");
}
