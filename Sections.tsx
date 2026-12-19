"use client";
import { useEffect, useState } from "react";
import { Activity, CalendarCheck, Compass, Globe, LineChart, MapPin, MessageCircle, Plus, SlidersHorizontal, Target } from "lucide-react";
import { site } from "@/config/site";
import { track } from "@/lib/analytics";
import { MENSAGEM_DIRETA, linkWhatsapp, temWhatsapp } from "@/lib/whatsapp";
import { Cta, Foto, Pendente, Reveal } from "./ui";
import { useLead } from "./LeadDialog";

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const sec = "py-24 md:py-36";
const h2 = "text-balance text-4xl font-extrabold leading-[1.05] tracking-[-.035em] md:text-6xl";

export function Header() {
  const abrir = useLead();
  return (
    <header className="fixed inset-x-0 top-3 z-30 px-3">
      <div className="glass-dark mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full pl-6 pr-2 text-white">
        <a href="#topo" className="text-xs font-extrabold uppercase tracking-[.18em] sm:text-sm">{site.nome}</a>
        <nav aria-label="Principal" className="hidden gap-8 text-sm text-white/70 md:flex">
          <a href="#metodologia" className="hover:text-white">Metodologia</a>
          <a href="#sobre" className="hover:text-white">Sobre</a>
          <a href="#duvidas" className="hover:text-white">Dúvidas</a>
        </nav>
        <button onClick={() => abrir("header")} className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-white/85">Começar</button>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="topo" className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-white">
      <Foto src={site.fotos.hero} alt={`${site.nome}, treinador, em ambiente de treino`} pedido="Foto 1: Rodrigo em ação, vertical, alta resolução" priority sizes="100vw" position="72% 6%"
        className="!absolute inset-0 lg:left-[36%] lg:[mask-image:linear-gradient(to_right,transparent,#000_45%)]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent lg:bg-gradient-to-r lg:from-ink lg:via-ink/70" />
      <div className={`${wrap} relative pb-14 pt-36 md:pb-24`}>
        <p className="glass inline-block rounded-2xl px-4 py-2.5 text-xs font-bold uppercase tracking-[.2em]"><span className="text-accent">{site.nome}</span><span className="mt-0.5 block text-white/75">{site.assinatura}</span></p>
        <h1 className="mt-6 max-w-3xl text-balance text-[clamp(2.75rem,9vw,6rem)] font-extrabold leading-[.98] tracking-[-.045em]">Seu próximo nível não acontece por acaso.</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">Treinamento estratégico, acompanhamento profissional e uma metodologia direcionada para transformar sua evolução em resultados.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Cta origem="hero">Quero meu acompanhamento</Cta>
          <a href="#metodologia" className="glass inline-flex min-h-13 items-center justify-center rounded-full px-7 font-semibold transition hover:bg-white/15">Conheça a metodologia</a>
        </div>
        <p className="mt-4 text-sm text-white/60">Leva menos de 1 minuto. Sem compromisso.</p>
        <p className="mt-2 flex items-center gap-2 text-sm text-white/70"><MapPin size={16} className="shrink-0 text-accent" />{site.atendimento}</p>
      </div>
      <a href="#metodologia" className="glass absolute bottom-24 right-8 hidden w-64 rounded-3xl p-5 text-white lg:block">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-white/60">Metodologia</p>
        <ol className="mt-3 space-y-1.5 text-sm font-semibold">
          <li>1. Diagnóstico</li><li>2. Planejamento</li><li>3. Acompanhamento</li><li>4. Evolução</li>
        </ol>
      </a>
    </section>
  );
}

const PROBLEMAS = [
  ["Sem planejamento", "Você decide o treino na porta da academia."],
  ["Sem estratégia", "Os exercícios se repetem sem um motivo claro."],
  ["Sem constância", "Começa forte, perde o ritmo e recomeça do zero."],
  ["Sem orientação", "A dúvida sobre execução e carga fica sem resposta."],
  ["Sem acompanhamento", "Não há como saber se você está avançando ou só se cansando."],
];

export function Quebra() {
  return (
    <section className={`${sec} bg-paper text-ink`}>
      <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
        <Reveal className="lg:sticky lg:top-24 lg:self-start">
          <h2 className={h2}>Treinar mais não significa evoluir melhor.</h2>
          <p className="mt-6 max-w-md text-lg text-ink/65">Esforço sem direção cansa. O que muda o jogo é saber para onde cada treino leva. É esse o papel do acompanhamento com Rodrigo: dar direção e olhar para o seu progresso.</p>
          <Cta origem="quebra" className="mt-8 w-full sm:w-auto">Quero sair do treino aleatório</Cta>
        </Reveal>
        <ul>
          {PROBLEMAS.map(([t, d], i) => (
            <li key={t} className="border-t border-ink/15 py-7 last:border-b">
              <Reveal className="flex gap-6">
                <span className="text-sm font-bold text-ink/35">0{i + 1}</span>
                <div><h3 className="text-2xl font-extrabold tracking-tight">{t}</h3><p className="mt-1 text-ink/60">{d}</p></div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const ICONES = { plano: Target, orientacao: Compass, evolucao: LineChart, estrategia: Activity, ajustes: SlidersHorizontal, suporte: MessageCircle } as Record<string, typeof Target>;

export function Experiencia() {
  const itens = site.diferenciais.filter((d) => site.rascunho || d.confirmado);
  if (!itens.length) return null;
  return (
    <section className={`${sec} ambient relative overflow-hidden bg-ink text-white`}>
      <div className={`${wrap} relative`}>
        <h2 className={`${h2} max-w-3xl`}>Não é apenas sobre treinar. É sobre evoluir com estratégia.</h2>
        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {itens.map((d) => {
            const Icone = ICONES[d.id] ?? Target;
            return (
              <Reveal key={d.id} className="h-full">
                <article className="flex h-full flex-col glass rounded-3xl p-7 transition hover:bg-white/10">
                  <Icone size={22} className="text-accent" />
                  <h3 className="mt-10 text-xl font-bold">{d.titulo}</h3>
                  <p className="mt-2 text-white/60">{d.texto}</p>
                  {!d.confirmado && <div className="mt-5"><Pendente>A confirmar com Rodrigo</Pendente></div>}
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-12"><Cta origem="experiencia" className="w-full sm:w-auto">Quero treinar com estratégia</Cta></div>
      </div>
    </section>
  );
}

export function Sobre() {
  const blocos = [["Trajetória", site.sobre.trajetoria], ["Formação", site.sobre.formacao], ["Filosofia de trabalho", site.sobre.filosofia]];
  return (
    <section id="sobre" className={`${sec} bg-white text-ink`}>
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
        <div className="relative">
          <Foto src={site.fotos.sobre} alt={`${site.nome} trabalhando no notebook, com camiseta de consultoria de treinamento`} pedido="Foto 2: Rodrigo orientando um aluno" position="40% 20%" className="aspect-[4/5] rounded-3xl" />
          <p className="glass-dark absolute inset-x-4 bottom-4 rounded-2xl px-5 py-4 text-white"><span className="block text-xs font-bold uppercase tracking-[.2em] text-accent">{site.nome}</span><span className="text-sm text-white/80">{site.assinatura}</span></p>
        </div>
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[.24em] text-ink/50">Conheça Rodrigo</p>
          <h2 className={`${h2} mt-4`}>Por trás de cada evolução, existe uma estratégia.</h2>
          <p className="mt-6 text-lg text-ink/65">Um bom acompanhamento começa por ouvir: de onde você parte, o que quer alcançar e o que cabe na sua rotina.</p>
          <dl className="mt-8 space-y-5">
            {blocos.filter(([, v]) => site.rascunho || v).map(([t, v]) => (
              <div key={t} className="border-t border-ink/12 pt-5">
                <dt className="font-bold">{t}</dt>
                <dd className="mt-1 text-ink/65">{v || <Pendente>Preencher com informação verificada</Pendente>}</dd>
              </div>
            ))}
          </dl>
          {site.registroCREF && <p className="mt-6 text-sm font-semibold">CREF {site.registroCREF}</p>}
        </Reveal>
      </div>
    </section>
  );
}

const ETAPAS = [
  [Compass, "Diagnóstico", "Entendimento dos seus objetivos, necessidades e nível atual."],
  [CalendarCheck, "Planejamento", "Construção de uma estratégia de treinamento adequada a você."],
  [Activity, "Acompanhamento", "Orientação e monitoramento da sua evolução."],
  [LineChart, "Evolução", "Ajustes estratégicos para buscar novos resultados."],
] as const;

export function Metodologia() {
  return (
    <section id="metodologia" className={`${sec} ambient-light relative overflow-hidden bg-paper text-ink`}>
      <div className={`${wrap} relative`}>
        <h2 className={`${h2} max-w-2xl`}>Quatro etapas. Uma direção.</h2>
        <ol className="mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          {ETAPAS.map(([Icone, t, d], i) => (
            <li key={t}>
              <Reveal className="glass-light h-full rounded-3xl p-6">
                <div className="h-1 rounded-full bg-ink/10"><div className="h-full rounded-full bg-accent" style={{ width: `${(i + 1) * 25}%` }} /></div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-6xl font-extrabold tracking-tighter">{i + 1}</span>
                  <Icone size={22} className="text-ink/40" />
                </div>
                <h3 className="mt-4 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-ink/60">{d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-12"><Cta origem="metodologia" className="w-full sm:w-auto">Começar pelo meu diagnóstico</Cta></div>
        <p className="mt-8 text-sm text-ink/50">Resultados variam de pessoa para pessoa e dependem de dedicação, rotina e condições individuais. Não há resultado garantido.</p>
      </div>
    </section>
  );
}

export function Prova() {
  const relatos = site.depoimentos.filter((d) => d.autorizado);
  const legendas = ["Execução", "Intensidade", "Rotina de treino"];
  if (!relatos.length && !site.rascunho && !site.fotos.bastidores.some(Boolean)) return null;
  return (
    <section className={`${sec} ambient relative overflow-hidden bg-ink text-white`}>
      <div className={`${wrap} relative`}>
        <h2 className={`${h2} max-w-2xl`}>{relatos.length ? "Quem treina, conta." : "O trabalho, de perto."}</h2>
        {relatos.length ? (
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {relatos.map((r) => (
              <figure key={r.nome} className="overflow-hidden rounded-3xl bg-graphite">
                {r.video ? <video src={r.video} poster={r.foto} controls preload="none" playsInline className="aspect-[4/5] w-full object-cover" />
                  : r.foto ? <Foto src={r.foto} alt={`Aluno ${r.nome}`} pedido="" className="aspect-[4/5]" /> : null}
                <div className="p-6"><blockquote className="text-white/80">{r.relato}</blockquote><figcaption className="mt-4 text-sm font-bold">{r.nome}</figcaption></div>
              </figure>
            ))}
          </div>
        ) : (
          <div className={`mt-14 grid gap-3 ${site.fotos.bastidores.filter(Boolean).length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
            {site.fotos.bastidores.map((src, i) => (src || site.rascunho) && (
              <figure key={i} className="relative">
                <Foto src={src} alt={`Bastidores de treino: ${legendas[i] ?? "treino"}`} pedido={`Foto ${i + 4}: ${legendas[i] ?? "treino"}`} sizes="(min-width: 768px) 33vw, 100vw" position={i === 1 ? "50% 30%" : "50% 25%"} className="aspect-[4/5] rounded-3xl md:aspect-[5/6]" />
                <figcaption className="glass-dark absolute bottom-3 left-3 rounded-full px-4 py-2 text-sm font-semibold text-white">{legendas[i]}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

const PERFIS = ["Quer treinar com orientação profissional.", "Busca mais consistência.", "Quer melhorar o desempenho.", "Sente que estagnou.", "Valoriza um planejamento individualizado."];

export function ParaQuem() {
  return (
    <section className={`${sec} bg-white text-ink`}>
      <div className={`${wrap} max-w-4xl`}>
        <h2 className={h2}>É para você que&hellip;</h2>
        <ul className="mt-12">
          {PERFIS.map((p) => (
            <li key={p} className="border-t border-ink/12 py-6 text-2xl font-bold tracking-tight md:text-3xl"><Reveal>{p}</Reveal></li>
          ))}
        </ul>
        <p className="mt-12 text-balance text-3xl font-extrabold tracking-tight md:text-4xl">Seu objetivo merece mais do que um treino aleatório.</p>
        <Cta origem="para_quem" className="mt-8 w-full sm:w-auto">Quero meu acompanhamento</Cta>
      </div>
    </section>
  );
}

export function Conversao() {
  return (
    <section className="relative overflow-hidden bg-ink py-32 text-center text-white md:py-48">
      <Foto src={site.fotos.conversao} alt={`${site.nome} durante um treino`} pedido="Foto 3: Rodrigo, plano horizontal" sizes="100vw" position="50% 35%" className="!absolute inset-0" />
      <div aria-hidden className="absolute inset-0 bg-ink/60" />
      <Reveal className={`${wrap} relative`}>
        <div className="glass mx-auto max-w-3xl rounded-[2rem] px-6 py-12 md:px-14 md:py-16">
        <h2 className={`${h2} mx-auto max-w-3xl`}>Está pronto para levar seu treinamento a outro nível?</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-white/70">Descubra como funciona o acompanhamento profissional de {site.nome} e encontre a estratégia adequada para seus objetivos.</p>
        <Cta origem="conversao" className="mt-10 w-full sm:w-auto">Quero começar meu acompanhamento</Cta>
        <p className="mt-4 text-sm text-white/60">5 perguntas rápidas, menos de 1 minuto. Sem compromisso.</p>
        {site.ofertaEntrada.ativa && <p className="glass-dark mx-auto mt-6 max-w-md rounded-2xl px-5 py-4 text-sm"><strong className="block">{site.ofertaEntrada.titulo}</strong>{site.ofertaEntrada.texto}</p>}
        <Direto origem="conversao" />
        </div>
      </Reveal>
    </section>
  );
}

const FAQ = [
  ["Como funciona o acompanhamento?", "O atendimento é presencial em Recife e online para todo o mundo. A proposta segue quatro etapas: diagnóstico, planejamento, acompanhamento e evolução. Formato, frequência de contato e o que está incluído são explicados na conversa."],
  ["Como faço para começar?", "Responda às quatro perguntas do formulário. Ele monta a sua mensagem para você enviar a Rodrigo."],
  ["O acompanhamento é individualizado?", "A proposta é partir do seu objetivo, nível e disponibilidade. Confirme na conversa como isso se aplica ao seu caso."],
  ["Como são definidos os treinos?", "O ponto de partida é o diagnóstico: o que você busca, como está hoje e quanto tempo pode dedicar."],
  ["É necessário ter experiência?", "Informe no formulário se está começando agora. Assim a conversa já parte do seu momento. Se tiver alguma condição de saúde, procure avaliação médica antes de iniciar."],
  ["Quanto custa e como conheço os planos?", "Planos e valores são apresentados diretamente por Rodrigo no WhatsApp, de acordo com o seu objetivo e a modalidade escolhida. Perguntar não gera compromisso."],
  ["O acompanhamento é presencial ou online?", "Rodrigo atende presencialmente em Recife e online para todo o mundo. No formulário você escolhe a modalidade e a conversa parte dela."],
  ["E se eu não tiver certeza do que preciso?", "Sem problema. É para isso que serve o diagnóstico: entender o seu momento antes de definir qualquer plano."],
];

export function Duvidas() {
  return (
    <section id="duvidas" className={`${sec} ambient-light relative overflow-hidden bg-paper text-ink`}>
      <div className={`${wrap} relative max-w-3xl`}>
        <h2 className={h2}>Dúvidas frequentes</h2>
        <div className="glass-light mt-12 rounded-3xl px-6 sm:px-8">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group border-b border-ink/10 last:border-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {q}<Plus size={20} className="shrink-0 transition group-open:rotate-45" />
              </summary>
              <p className="pb-6 text-ink/65">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Rodape() {
  const abrir = useLead();
  return (
    <footer className="bg-ink pb-32 pt-16 text-white/60 md:pb-16">
      <div className={`${wrap} flex flex-col gap-8 md:flex-row md:justify-between`}>
        <div>
          <p className="font-extrabold uppercase tracking-[.18em] text-white">{site.nome}</p>
          <p className="mt-2 text-sm">{site.assinatura}</p>
          <p className="mt-3 text-sm">{site.atendimento}</p>
          <p className="mt-2 text-sm">{site.registroCREF ? `CREF ${site.registroCREF}` : <Pendente>Registro CREF a confirmar</Pendente>}</p>
        </div>
        <ul className="flex flex-col items-start gap-3 text-sm md:items-end">
          <li><a href={site.instagram} target="_blank" rel="noopener noreferrer" onClick={() => track("clique_instagram", { origem: "rodape" })} className="underline underline-offset-4 hover:text-white">Instagram</a></li>
          <li><button onClick={() => abrir("rodape")} className="underline underline-offset-4 hover:text-white">WhatsApp</button></li>
          <li><a href="/privacidade" className="underline underline-offset-4 hover:text-white">Política de privacidade</a></li>
          <li>© {new Date().getFullYear()} {site.nome}. Todos os direitos reservados.</li>
        </ul>
      </div>
    </footer>
  );
}

export function Flutuante() {
  const abrir = useLead();
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const f = () => setVisivel(window.scrollY > window.innerHeight * 0.7);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div inert={!visivel} className={`fixed inset-x-0 bottom-0 z-40 transition duration-300 md:inset-x-auto md:bottom-6 md:right-6 ${visivel ? "" : "translate-y-4 opacity-0"}`}>
      <div className="glass-dark mx-3 mb-[max(.75rem,env(safe-area-inset-bottom))] rounded-full p-1.5 md:hidden">
        <Cta origem="fixo_mobile" className="w-full">Quero meu acompanhamento</Cta>
      </div>
      <button onClick={() => abrir("flutuante")} aria-label="Falar pelo WhatsApp" className="hidden size-14 place-items-center rounded-full glass-dark text-white transition hover:scale-105 md:grid">
        <MessageCircle size={24} />
      </button>
    </div>
  );
}

function Direto({ origem }: { origem: string }) {
  if (!temWhatsapp) return null;
  return (
    <p className="mt-3 text-sm text-white/60">
      Prefere falar direto?{" "}
      <a href={linkWhatsapp(MENSAGEM_DIRETA)} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_direto", { origem_cta: origem })} className="font-semibold text-white underline underline-offset-4">Chamar no WhatsApp</a>
    </p>
  );
}

const CONFIANCA = [[MapPin, "Presencial em Recife"], [Globe, "Online para todo o mundo"], [MessageCircle, "Atendimento direto pelo WhatsApp"], [Compass, "Começa por um diagnóstico"]] as const;

export function Confianca() {
  return (
    <section aria-label="Resumo do atendimento" className="border-t border-white/10 bg-ink text-white">
      <ul className={`${wrap} grid grid-cols-2 gap-x-4 md:grid-cols-4`}>
        {CONFIANCA.map(([Icone, t]) => (
          <li key={t} className="flex items-center gap-3 py-5 text-sm font-semibold"><Icone size={18} className="shrink-0 text-accent" />{t}</li>
        ))}
      </ul>
    </section>
  );
}

const PASSOS_INICIO = [
  ["Responda 5 perguntas rápidas", "Objetivo, experiência, modalidade, disponibilidade e seu nome. Leva menos de 1 minuto."],
  ["Sua mensagem chega pronta no WhatsApp", "Sem cadastro e sem criar conta. Você só confirma o envio."],
  ["Converse com Rodrigo", "Vocês falam sobre o seu objetivo e sobre os planos. A decisão é sua."],
];

export function Passos() {
  return (
    <section className={`${sec} ambient-light relative overflow-hidden bg-white text-ink`}>
      <div className={`${wrap} relative`}>
        <h2 className={`${h2} max-w-2xl`}>Começar é simples.</h2>
        <ol className="mt-14 grid gap-4 md:grid-cols-3">
          {PASSOS_INICIO.map(([t, d], i) => (
            <li key={t}>
              <Reveal className="glass-light h-full rounded-3xl p-7">
                <span className="text-5xl font-extrabold tracking-tighter text-accent">{i + 1}</span>
                <h3 className="mt-6 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-ink/60">{d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
