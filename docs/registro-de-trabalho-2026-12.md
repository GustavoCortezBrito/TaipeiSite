# Registro de trabalho — SEO, medição, remarketing e IA (dezembro/2026)

Período: 11 a 19/12/2026. Site: https://www.taipeicoffeehouse.com.br (Next.js 14, deploy automático na Vercel a cada push no `main`).

## Commits

| Commit | Data | O que entrou |
|---|---|---|
| `11921e9` | 11/12 | Dados estruturados, Open Graph, imagens, sitemap, política de privacidade, banner de cookies, GA4 e Meta Pixel |
| `42695b3` | 14/12 | Pixel igual ao GA4 (carrega sem aceite), contraste do menu, `sizes` nas imagens, foto do restaurante, fim das reservas no fim de semana |
| `bb0ee1c` | 17/12 | Meta tag de verificação do perfil de empresa no ChatGPT |
| `4c9d2a6` | 19/12 | Ajustes guiados pelo Semrush: títulos e descrições, redirecionamentos, sitemap, `llms.txt`, culinária taiwanesa no JSON-LD |

## 1. SEO técnico

- **Dados estruturados (JSON-LD):** `CafeOrCoffeeShop` com endereço, telefone, horário, cardápio, mapa, redes e `servesCuisine` (Café, Brunch, Taiwanesa); `WebSite`; `BreadcrumbList` nas 9 páginas internas. Dados em `src/lib/site.ts` e `src/lib/schema.ts`.
- **Open Graph:** imagem própria de 1200×630 por página em `public/og/` (antes, 8 páginas sem imagem e a da home com 11 MB).
- **Imagens:** AVIF/WebP, largura máxima de 1920 px, qualidade 75 e `sizes` nas 24 imagens.
- **Acessibilidade:** menu do topo com contraste 5,3:1 (cor `taipei-ink`), `aria-label` no link do Instagram. Lighthouse mobile da home: 100 em Acessibilidade, Boas práticas e SEO.
- **Sitemap:** datas reais de alteração (antes, "hoje" a cada acesso) e home com barra final.
- **Redirecionamentos 308** (`next.config.mjs`): `/brunch-florianopolis`, `/en` e `/en/*`, `/book-online`, além dos antigos do Wix.
- **Títulos e descrições** revisados com volume de busca do Semrush (ver seção 5). Página kids passou a mirar "restaurante com espaço kids".
- **Auditoria local:** `npm run seo:auditar -- <url>` (título até 580 px, description de 70 a 160 caracteres, um h1, canonical, og, alt, JSON-LD). Resultado em 19/12: 10 páginas, 0 erro, 0 aviso.

## 2. Conteúdo

- Reservas: o site não convida mais a reservar no fim de semana (página do brunch, FAQ, descrição). Reserva continua para dias de semana (grupos acima de 6 pessoas) e eventos.
- Brunch: sábado e domingo, das 10h às 13h.
- Foto de topo de "Restaurante em Cacupé" trocada por `hero/hero-vista.jpg` (a anterior, `vista-mar.jpg`, é um prato de croquetes).

## 3. Medição e remarketing

- **GA4** com Consent Mode v2: estatísticas sempre medidas; sinais de anúncio do Google (`ad_storage`, `ad_user_data`, `ad_personalization`) só após "Aceitar".
- **Eventos GA4** (`src/lib/analytics.ts`): `click_whatsapp`, `click_ligar`, `click_reserva`, `click_como_chegar`, `click_menu`, `click_instagram`, `form_start_eventos` e envio de formulário.
- **Meta Pixel:** carrega para todos os visitantes e é desligado por quem clica em "Recusar anúncios" (revoga, apaga `_fbp`/`_fbc`/`_gcl_*` e recarrega). Eventos espelhados: Contact, Schedule, Lead, FindLocation, ViewContent e PageView por troca de rota.
- **Política de privacidade** em `/politica-de-privacidade` e banner de cookies (`src/components/Tracking.tsx`).
- Remarketing: o Pixel já registra o público. A campanha depende do acesso à conta de anúncios do Meta e da verba.

## 4. IA (ChatGPT, Gemini, Google)

- `robots.txt` libera todos os robôs, inclusive `OAI-SearchBot`, `GPTBot`, `PerplexityBot` e `ClaudeBot`.
- Search Console: "IA generativa na Pesquisa" em Incluir.
- `public/llms.txt` com os dados já publicados no site.
- Perfil "Businesses in ChatGPT": site verificado pela meta tag; nome, categoria, descrição, contato, horários e 10 fotos preenchidos em 19/12. O criador de agentes ainda não estava liberado para o Taipei.

## 5. Semrush e concorrência (dados de 18 e 19/12/2026)

- **Projeto:** Site Audit (saúde 98%, 0 erro), Position Tracking (40 termos, Google Brasil) com os concorrentes Garapuvu, Zé do Cacupé, Botânico e Goma, e Brand Performance de IA (Florianópolis, português).
- **Autoridade (Authority Score):** Taipei 8, Garapuvu 24, Zé do Cacupé 10, Botânico 8, Goma 7.
- **Volume de busca por mês:** cacupé 2.900; taipei coffee house 1.600; coffee shop floripa 1.300; restaurante com espaço kids 1.000; café florianópolis 480; café da manhã em florianópolis 260; salão de festas florianópolis 170; brunch florianópolis 140; cafeteria com brinquedoteca 140.
- **Posições do Taipei:** "brunch florianópolis" 6º e 8º; "taipei coffee house" 6º (à frente, só posts do próprio Taipei no Facebook e no Instagram).
- **IA:** no ChatGPT, o Taipei é o café de Florianópolis mais citado (10% das respostas; Café Cultura 5%), com 85% de sentimento favorável. Críticas recorrentes: preço, fila no pico do fim de semana, distância de Cacupé. Não foi encontrada informação errada sobre o Taipei.
- **Local:** nota 4,8 com 808 avaliações no Google. Sem cadastro no Bing Places e no Apple Business Connect; Facebook sem telefone.
- **Links:** 98% dos 265 domínios de referência são spam automático (os concorrentes recebem o mesmo). Sem disavow. Sites reais que citam concorrentes e não o Taipei: Wanderlog, Bom Gourmet, meupetpodeir.com.br, melhoreslugares.com.br, todosnegocios.com, menudigital.app.br, skip.menu, portaldocasamento.com.br, jornalnd.com.br, floripa.sc, guia2x.com.

## Pendências

| Item | Quem |
|---|---|
| Acesso à conta de anúncios do Meta (como parceiro) e verba/período do remarketing | Taipei |
| Vercel: redirecionamento do domínio sem www de 307 para 308 | Taipei / Gustavo |
| Vercel: variável `INSTAGRAM_ACCESS_TOKEN` (sem ela, o feed do Instagram usa fotos locais) | Taipei / Gustavo |
| Cadastro no Bing Places e no Apple Business Connect; telefone no Facebook | Taipei |
| Fotos dos baos e das guiozas | Taipei |
| Decisão sobre consentimento do Pixel (manter como está ou pedir aceite antes) | Taipei |
| GA4: marcar WhatsApp, reserva e formulário de eventos como eventos principais | Gustavo |
| Search Console: "Validar correção" dos 404 | Gustavo |
| Pedir cadastro nos guias listados na seção 5 | Gustavo |
| Colar as diretrizes no criador de agentes do ChatGPT quando for liberado | Gustavo |
