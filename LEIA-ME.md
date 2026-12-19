# Landing page — Rodrigo Ferreira

Tudo que muda está em `config/site.ts`.

## Rodar
    npm install
    npm run dev        # http://localhost:3000
    npm run build      # versão de produção

## Antes de publicar
1. `whatsapp`: já configurado (+55 81 98411-8607).
2. Fotos em `public/fotos/` e caminhos em `fotos` (JPG com cerca de 2000 px no lado maior; o Next converte para AVIF/WebP).
3. Preencher `sobre` e `registroCREF`. Localização e atendimento já estão configurados.
4. Marcar `confirmado: true` só nos diferenciais que ele realmente oferece.
5. Revisar as respostas do FAQ em `components/Sections.tsx` com ele.
6. `url` com o domínio real e `rascunho: false` (libera o Google e esconde as etiquetas).

## Publicar
Importe o projeto na Vercel (ou outro host com suporte a Next.js).
Medição: defina `NEXT_PUBLIC_GA_ID` e `NEXT_PUBLIC_META_PIXEL_ID`. Os scripts só carregam após o aceite de cookies.
Para anúncios, convém publicar também uma política de privacidade.

Eventos: `abrir_formulario`, `form_passo`, `form_concluido`, `lead_whatsapp` (Lead no Pixel), `whatsapp_direto`, `copiar_mensagem`, `clique_instagram`.
`lead_whatsapp` indica que o WhatsApp foi aberto, não que a mensagem foi enviada.

Rastrear anúncios: use links com UTM, ex.: `https://SEU-DOMINIO/?utm_source=instagram&utm_medium=cpc&utm_campaign=recife_dez`.
A origem aparece nos eventos e numa linha "Origem" da mensagem recebida no WhatsApp.

Oferta de entrada (avaliação inicial etc.): em `config/site.ts`, `ofertaEntrada.ativa = true`.
Revise a política de privacidade em `app/privacidade/page.tsx` antes de anunciar. Estratégia completa em `ESTRATEGIA.md`.
