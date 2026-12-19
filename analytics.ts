import { lerUtm } from "./utm";

type W = Window & { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };
export type Evento = "abrir_formulario" | "form_passo" | "form_concluido" | "lead_whatsapp" | "whatsapp_direto" | "copiar_mensagem" | "clique_instagram";

/** Nunca envie nome ou outros dados pessoais aqui. A origem (UTM) é anexada automaticamente. */
export function track(evento: Evento, dados: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const w = window as W;
  const payload = { ...lerUtm(), ...dados };
  w.dataLayer?.push({ event: evento, ...payload });
  w.gtag?.("event", evento, payload);
  if (evento === "lead_whatsapp") w.fbq?.("track", "Lead", payload);
  else w.fbq?.("trackCustom", evento, payload);
}
