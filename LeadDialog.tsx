"use client";
import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, Copy, X } from "lucide-react";
import { site } from "@/config/site";
import { track } from "@/lib/analytics";
import { capturarUtm, origem } from "@/lib/utm";
import { MENSAGEM_DIRETA, linkWhatsapp, mensagem, temWhatsapp, type Lead } from "@/lib/whatsapp";

type Chave = keyof Lead;
const TURNOS = ["Manhã", "Tarde", "Noite", "Fins de semana"];
const PASSOS: { k: Chave; titulo: string; tipo: "opcao" | "texto"; opcoes?: string[]; grade?: string }[] = [
  { k: "objetivo", titulo: "Qual é seu principal objetivo?", tipo: "opcao", grade: "grid-cols-2",
    opcoes: ["Melhorar condicionamento físico", "Ganhar massa muscular", "Melhorar desempenho", "Emagrecimento", "Ter acompanhamento profissional", "Outro"] },
  { k: "experiencia", titulo: "Você já pratica atividade física?", tipo: "opcao", grade: "grid-cols-1",
    opcoes: ["Sim, regularmente", "Sim, ocasionalmente", "Estou começando agora"] },
  { k: "modalidade", titulo: "Como prefere treinar?", tipo: "opcao", grade: "grid-cols-1",
    opcoes: ["Presencial em Recife", "Online", "Ainda não sei"] },
  { k: "disponibilidade", titulo: "Qual seria sua disponibilidade para treinar?", tipo: "texto" },
  { k: "nome", titulo: "Para finalizar: como posso te chamar?", tipo: "texto" },
];
const VAZIO: Lead = { nome: "", objetivo: "", experiencia: "", modalidade: "", disponibilidade: "" };
const ERRO: Record<Chave, string> = {
  objetivo: "Escolha um objetivo.", experiencia: "Escolha uma opção.", modalidade: "Escolha uma opção.",
  disponibilidade: "Conte quando você pode treinar.", nome: "Digite seu nome.",
};
const valido = (k: Chave, v: string) => (k === "nome" || k === "disponibilidade" ? v.trim().length >= 2 : v !== "");

const Ctx = createContext<(origem: string) => void>(() => {});
export const useLead = () => useContext(Ctx);

export function LeadProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const ocupado = useRef(false);
  const [lead, setLead] = useState<Lead>(VAZIO);
  const [passo, setPasso] = useState(0);
  const [erro, setErro] = useState("");
  const [pronto, setPronto] = useState("");
  const [copiado, setCopiado] = useState<"" | "ok" | "falhou">("");

  useEffect(() => { capturarUtm(); }, []);
  useEffect(() => {
    ocupado.current = false;
    ref.current?.querySelector<HTMLElement>("[data-foco]")?.focus({ preventScroll: true });
  }, [passo, pronto]);

  const abrir = (de: string) => {
    setPronto(""); setCopiado(""); setErro(""); setPasso(0);
    ref.current?.showModal();
    track("abrir_formulario", { origem_cta: de });
  };

  const avancar = (patch: Partial<Lead> = {}) => {
    const novo = { ...lead, ...patch };
    const p = PASSOS[passo];
    if (!valido(p.k, novo[p.k])) { setErro(ERRO[p.k]); ocupado.current = false; return; }
    setLead(novo); setErro("");
    track("form_passo", { passo: String(passo + 1), campo: p.k });
    if (passo < PASSOS.length - 1) { setPasso(passo + 1); return; }
    const texto = mensagem({ ...novo, nome: novo.nome.trim(), disponibilidade: novo.disponibilidade.trim() }, origem());
    setPronto(texto);
    track("form_concluido", { objetivo: novo.objetivo, modalidade: novo.modalidade });
    if (temWhatsapp) {
      track("lead_whatsapp", { objetivo: novo.objetivo, modalidade: novo.modalidade });
      window.open(linkWhatsapp(texto), "_blank", "noopener,noreferrer");
    }
  };
  const enviar = (ev: FormEvent) => { ev.preventDefault(); avancar(); };
  const escolher = (k: Chave, v: string) => {
    setLead((l) => ({ ...l, [k]: v })); setErro("");
    if (ocupado.current) return;
    ocupado.current = true;
    setTimeout(() => avancar({ [k]: v }), 200);
  };
  const turno = (t: string) => {
    const atual = lead.disponibilidade.split(", ").filter(Boolean);
    const lista = atual.includes(t) ? atual.filter((x) => x !== t) : [...atual, t];
    setLead({ ...lead, disponibilidade: lista.join(", ") }); setErro("");
  };
  const copiar = async () => {
    try { await navigator.clipboard.writeText(pronto); setCopiado("ok"); track("copiar_mensagem"); }
    catch { setCopiado("falhou"); }
  };

  const p = PASSOS[passo];
  const campo = "mt-3 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-base text-white placeholder:text-white/35 aria-[invalid=true]:border-accent";

  return (
    <Ctx.Provider value={abrir}>
      {children}
      <dialog ref={ref} aria-labelledby="titulo-form" onClick={(e) => e.target === ref.current && ref.current?.close()}
        className="glass-dialog m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-lg overflow-y-auto rounded-3xl p-0 text-white backdrop:bg-black/60 backdrop:backdrop-blur-md">
        <div className="p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 id="titulo-form" className="text-2xl font-extrabold tracking-tight">{pronto ? "Sua mensagem está pronta" : "Vamos entender o seu momento"}</h2>
            <button onClick={() => ref.current?.close()} aria-label="Fechar" className="rounded-full bg-white/10 p-2"><X size={18} /></button>
          </div>
          {!pronto ? (
            <form noValidate onSubmit={enviar} className="mt-5">
              <div className="flex items-center gap-3" role="status">
                <div aria-hidden className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-accent transition-all duration-300" style={{ width: `${((passo + 1) / PASSOS.length) * 100}%` }} /></div>
                <span className="text-xs font-semibold text-white/60">Passo {passo + 1} de {PASSOS.length}</span>
              </div>
              <fieldset className="mt-6" key={p.k}>
                <legend className="text-lg font-bold">{p.titulo}</legend>
                {p.tipo === "opcao" ? (
                  <div className={`mt-4 grid gap-2 ${p.grade}`}>
                    {p.opcoes!.map((o, i) => (
                      <label key={o} onPointerUp={(e) => e.pointerType !== "mouse" || e.button === 0 ? escolher(p.k, o) : undefined}
                        className="flex cursor-pointer items-center rounded-xl border border-white/15 px-4 py-3.5 text-sm leading-snug transition has-checked:border-accent has-checked:bg-accent/15 has-focus-visible:outline-2 has-focus-visible:outline-accent">
                        <input type="radio" name={p.k} value={o} checked={lead[p.k] === o} onChange={() => { setLead((l) => ({ ...l, [p.k]: o })); setErro(""); }}
                          {...(lead[p.k] === o || (!lead[p.k] && i === 0) ? { "data-foco": true } : {})} className="sr-only" />
                        {o}
                      </label>
                    ))}
                  </div>
                ) : (
                  <div>
                    {p.k === "disponibilidade" && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {TURNOS.map((t) => {
                          const on = lead.disponibilidade.split(", ").includes(t);
                          return <button type="button" key={t} aria-pressed={on} onClick={() => turno(t)} className={`rounded-full border px-4 py-2 text-sm transition ${on ? "border-accent bg-accent/15" : "border-white/15"}`}>{t}</button>;
                        })}
                      </div>
                    )}
                    <input data-foco aria-label={p.titulo} name={p.k} autoComplete={p.k === "nome" ? "name" : "off"} maxLength={120}
                      placeholder={p.k === "nome" ? "Seu nome" : "Ou escreva: 3 vezes por semana, à noite"}
                      value={lead[p.k]} onChange={(e) => { setLead({ ...lead, [p.k]: e.target.value }); setErro(""); }}
                      aria-invalid={!!erro} aria-describedby={erro ? "erro-form" : undefined} className={campo} />
                  </div>
                )}
                {erro && <p id="erro-form" role="alert" className="mt-3 text-sm text-[#ff8f66]">{erro}</p>}
              </fieldset>
              <div className="mt-6 flex gap-2">
                {passo > 0 && <button type="button" onClick={() => { setPasso(passo - 1); setErro(""); }} aria-label="Voltar" className="grid size-14 shrink-0 place-items-center rounded-full border border-white/20"><ArrowLeft size={18} /></button>}
                <button className="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 font-bold text-ink">
                  {passo === PASSOS.length - 1 ? "Continuar para o WhatsApp" : "Continuar"} <ArrowRight size={18} />
                </button>
              </div>
              {temWhatsapp && (
                <p className="mt-4 text-center text-sm text-white/60">
                  Prefere falar direto?{" "}
                  <a href={linkWhatsapp(MENSAGEM_DIRETA)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_direto", { origem_cta: "formulario" })} className="font-semibold text-white underline underline-offset-4">Chamar no WhatsApp</a>
                </p>
              )}
              <p className="mt-3 text-center text-xs text-white/45">Suas respostas não são armazenadas por este site. Elas vão apenas na mensagem que você decidir enviar.</p>
            </form>
          ) : (
            <div className="mt-6" role="status">
              <p className="text-sm text-white/65">
                {temWhatsapp ? "Abrimos o WhatsApp em outra aba. Se não abriu, use o botão abaixo." : "O WhatsApp ainda não está configurado neste site. Copie a mensagem e envie pelo Instagram."}
              </p>
              <pre className="mt-4 whitespace-pre-wrap rounded-2xl bg-black/40 p-4 font-sans text-sm leading-relaxed">{pronto}</pre>
              <div className="mt-4 grid gap-2">
                {temWhatsapp && <a data-foco href={linkWhatsapp(pronto)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-accent px-6 py-4 text-center font-bold text-ink">Abrir WhatsApp</a>}
                <button onClick={copiar} className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-semibold">
                  {copiado === "ok" ? <><Check size={18} /> Mensagem copiada</> : <><Copy size={18} /> Copiar mensagem</>}
                </button>
                {copiado === "falhou" && <p className="text-sm text-[#ff8f66]">Não foi possível copiar. Selecione o texto acima manualmente.</p>}
                {!temWhatsapp && <a href={site.instagram} target="_blank" rel="noopener noreferrer" onClick={() => track("clique_instagram", { origem_cta: "formulario" })} className="rounded-full bg-white px-6 py-3.5 text-center font-semibold text-ink">Abrir Instagram</a>}
                <button onClick={() => { setPronto(""); setPasso(PASSOS.length - 1); }} className="py-2 text-sm text-white/60 underline">Editar respostas</button>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </Ctx.Provider>
  );
}
