// ÚNICO arquivo que precisa ser editado para publicar.
export const site = {
  /** true = mostra etiquetas "a confirmar" e bloqueia o Google. Mude para false antes de divulgar. */
  rascunho: true,
  url: "https://SEU-DOMINIO.com.br",
  nome: "Rodrigo Ferreira",
  assinatura: "Treinador | Performance e evolução",
  /** Somente dígitos, com 55 + DDD. Ex.: 55 + 81 + número. Vazio = o formulário oferece copiar a mensagem. */
  whatsapp: "5581984118607",
  instagram: "https://www.instagram.com/rodrigoferreira.treinador/",
  localizacao: "Recife, PE",
  /** Modalidades de atendimento (confirmadas pelo cliente). */
  atendimento: "Presencial em Recife e online para todo o mundo",
  registroCREF: "",
  seo: {
    title: "Rodrigo Ferreira | Treinamento e Acompanhamento Profissional",
    description:
      "Conheça o acompanhamento profissional de Rodrigo Ferreira. Treinamento estratégico, orientação e evolução, presencial em Recife e online.",
  },
  /** Coloque os arquivos em public/fotos e escreva o caminho, ex.: "/fotos/hero.jpg" */
  fotos: {
    hero: "/fotos/hero.jpg",
    sobre: "/fotos/sobre.jpg",
    conversao: "/fotos/treino.jpg",
    bastidores: ["/fotos/treino.jpg", "/fotos/detalhe.jpg"],
  },
  /** Oferta de entrada (ex.: avaliação inicial). Só ative quando o Rodrigo definir condições reais. */
  ofertaEntrada: { ativa: false, titulo: "", texto: "" },
  sobre: {
    trajetoria: "",
    formacao: "",
    filosofia: "",
  },
  /** Só entra no site publicado o que estiver com confirmado: true */
  diferenciais: [
    { id: "plano", titulo: "Planejamento individualizado", texto: "O treino parte do seu objetivo, do seu nível atual e da sua rotina.", confirmado: false },
    { id: "orientacao", titulo: "Orientação profissional", texto: "Saber o que fazer, como fazer e por que aquilo está no seu plano.", confirmado: false },
    { id: "evolucao", titulo: "Acompanhamento da evolução", texto: "O que foi feito é observado e serve de base para o próximo passo.", confirmado: false },
    { id: "estrategia", titulo: "Estratégia de treinamento", texto: "Cada fase tem um propósito. Nada entra por acaso.", confirmado: false },
    { id: "ajustes", titulo: "Ajustes quando necessário", texto: "Rotina, resposta e objetivo mudam. O plano acompanha.", confirmado: false },
    { id: "suporte", titulo: "Suporte ao aluno", texto: "Um canal para tirar dúvidas ao longo do processo.", confirmado: false },
  ],
  /** Apenas relatos reais, com autorização por escrito. Vazio = seção de bastidores. */
  depoimentos: [] as { nome: string; relato: string; foto?: string; video?: string; autorizado: boolean }[],
};
