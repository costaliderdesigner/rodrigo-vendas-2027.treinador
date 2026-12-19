import { site } from "@/config/site";

export type Lead = { nome: string; objetivo: string; experiencia: string; modalidade: string; disponibilidade: string };

export function mensagem(l: Lead, origem = "") {
  return `Olá, Rodrigo! Conheci seu trabalho pelo site e gostaria de saber mais sobre seu acompanhamento profissional.

Meu nome: ${l.nome}
Meu objetivo: ${l.objetivo}
Minha experiência: ${l.experiencia}
Modalidade: ${l.modalidade}
Disponibilidade: ${l.disponibilidade}${origem ? `\nOrigem: ${origem}` : ""}

Gostaria de conhecer a metodologia e os planos de acompanhamento.`;
}

export const MENSAGEM_DIRETA = "Olá, Rodrigo! Conheci seu trabalho pelo site e gostaria de saber mais sobre seu acompanhamento profissional.";

const numero = site.whatsapp.replace(/\D/g, "");
export const temWhatsapp = numero.length >= 12;
export const linkWhatsapp = (texto: string) => `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
