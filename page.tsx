import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = { title: `Política de privacidade | ${site.nome}`, robots: site.rascunho ? { index: false } : undefined };

const secoes: [string, string][] = [
  ["Quem é o responsável", `${site.nome}, treinador. Dados completos do responsável (nome empresarial ou CPF/CNPJ) a confirmar antes da publicação.`],
  ["O que este site coleta", "O formulário de contato não grava suas respostas. Elas são usadas apenas para montar a mensagem que você decide enviar pelo WhatsApp. O site também registra a origem da visita (por exemplo, o anúncio que você clicou) durante a sessão, para medir quais divulgações funcionam."],
  ["Cookies e medição", "Se você aceitar, usamos Google Analytics e Meta Pixel para medir visitas e melhorar anúncios. Se recusar, esses scripts não são carregados. Você pode mudar de ideia limpando os dados do site no navegador."],
  ["WhatsApp e Instagram", "Ao enviar a mensagem pelo WhatsApp ou acessar o Instagram, você passa a estar sujeito às políticas dessas plataformas."],
  ["Seus direitos (LGPD)", "Você pode pedir acesso, correção ou exclusão dos dados que tenham sido compartilhados com Rodrigo na conversa, pelo próprio WhatsApp."],
  ["Saúde", "Este site não oferece diagnóstico nem orientação médica. Se você tem alguma condição de saúde, procure avaliação médica antes de iniciar um programa de treino."],
];

export default function Privacidade() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-20 text-white sm:px-8">
      <a href="/" className="text-sm text-white/60 underline underline-offset-4">Voltar ao site</a>
      <h1 className="mt-8 text-4xl font-extrabold tracking-tight">Política de privacidade</h1>
      <p className="mt-3 text-sm text-white/50">Modelo inicial. Revise antes de divulgar o site.</p>
      {secoes.map(([t, d]) => (
        <section key={t} className="mt-10"><h2 className="text-xl font-bold">{t}</h2><p className="mt-2 text-white/70">{d}</p></section>
      ))}
    </main>
  );
}
