# Registro de trabalho — SEO, medição, remarketing e IA (dezembro/2026)

Período: 11 a 22/12/2026. Site: https://www.taipeicoffeehouse.com.br (Next.js 14, deploy automático na Vercel a cada push no `main`).

## Commits

| Commit | Data | O que entrou |
|---|---|---|
| `11921e9` | 11/12 | Dados estruturados, Open Graph, imagens, sitemap, política de privacidade, banner de cookies, GA4 e Meta Pixel |
| `42695b3` | 14/12 | Pixel igual ao GA4 (carrega sem aceite), contraste do menu, `sizes` nas imagens, foto do restaurante, fim das reservas no fim de semana |
| `bb0ee1c` | 17/12 | Meta tag de verificação do perfil de empresa no ChatGPT |
| `4c9d2a6` | 19/12 | Ajustes guiados pelo Semrush: títulos e descrições, redirecionamentos, sitemap, `llms.txt`, culinária taiwanesa no JSON-LD |
| `bbaabdb` | 19/12 | Registro do trabalho de SEO, medição e IA em `docs/registro-de-trabalho-2026-12.md` |
| `ab09c18` | 19/12 | Schema `Organization` explícito com `sameAs`, IndexNow, 16 novos redirecionamentos 308, cardápio e FAQ completos no HTML inicial (SSR), aviso de fim de semana sem reserva, H1s/títulos/descrições, correção de acentos e galerias de eventos |
| `1a68be5` | 19/12 | Atualização deste registro com o diagnóstico e as melhorias de SEO/IA (parte 2) |
| `331bced` | 19/12 | Nome da salteña no cardápio e pontuação dos cafés no `llms.txt` |
| `9dca3cb` | 20/12 | Correção da contagem de redirecionamentos neste registro (16) |
| `99fea33` | 20/12 | Redirecionamentos `/en/` específicos sem cadeia: na Vercel o coringa `/en/:path+` respondia antes deles (`/en/menus` → `/menus` → `/menu`) |
| `00b2bf3` | 20/12 | Registro da publicação, da indexação e do redirecionamento 308 |
| `845cdba` | 20/12 | Rastreio dos botões finais das páginas de eventos, `click_menu` e `ViewContent` do Pixel em toda visita ao `/menu` |
| `c878979` | 21/12 | Identidade visual (fontes, logo, fotos de topo, contraste), aviso de cookies genérico, Microsoft Clarity pronto e correções no WhatsApp flutuante e no bloco do Instagram |
| `316af26` | 21/12 | Atualização do registro com visual, cookies, medição e commits de 20/12 |
| `dc6d32b` | 21/12 | Feed Instagram 3:4 com 8 posts reais, avatares da marca, otimização de imagens (`sharp`, 43 MB → 3,2 MB), formulários/Resend (DNS no Registro.br + remetente próprio + escape HTML), mapa real de Cacupé, fim da rolagem lateral no celular, aviso de fim de ano e animação Ken Burns na hero |
| `c6f0b62` | 21/12 | Atualização do registro com Instagram, imagens, formulários/Resend, fim de ano e hero |
| `dfb2cd3` | 21/12 | Registro do domínio `taipeicoffeehouse.com.br` verificado no Resend |
| `e08ce47` | 22/12 | Revisão de SEO (cartão do X e `og:site_name` por página, coordenadas do Maps, cabeçalhos de segurança, `/en` com um salto, página 404) e do visual (topo das páginas internas, divisor com a lanterna, cartões, home e avaliações) |
| `9c4cb9b` | 22/12 | Registro da revisão de SEO e visual, da publicação e do IndexNow |
| `1045e61` | 22/12 | Registro da reindexação no Search Console, do Seobility e do Screaming Frog |

## 1. SEO técnico

- **Dados estruturados (JSON-LD):** `Organization` explícito (com `name`, `url`, `logo`, `contactPoint` e `sameAs`, resolvendo a checagem de legibilidade por máquina do Ahrefs AI Discoverability), `CafeOrCoffeeShop` com endereço, telefone, horário, cardápio, mapa, redes e `servesCuisine` (Café, Brunch, Taiwanesa); `WebSite`; `BreadcrumbList` nas 9 páginas internas. Dados em `src/lib/site.ts` e `src/lib/schema.ts`.
- **Open Graph:** imagem própria de 1200×630 por página em `public/og/` (antes, 8 páginas sem imagem e a da home com 11 MB).
- **Imagens:** AVIF/WebP, largura máxima de 1920 px, qualidade 75 e `sizes` nas 24 imagens.
- **Acessibilidade:** menu do topo com contraste 5,3:1 (cor `taipei-ink`), `aria-label` no link do Instagram. Lighthouse mobile da home: 100 em Acessibilidade, Boas práticas e SEO. Core Web Vitals (Semrush): 10/10 páginas em "Bom" (LCP de 0,52s a 1,09s).
- **Sitemap e IndexNow:** datas reais de alteração e home com barra final no `sitemap.xml`; chave pública do IndexNow em `public/7f4c9a2e8b1d4e6f903a5c7e2d8b4a1f.txt` e script `npm run seo:indexnow` (`scripts/seo/enviar-indexnow.cjs`) para notificar Bing e parceiros a cada publicação.
- **Redirecionamentos 308** (`next.config.mjs`): `/brunch-florianopolis`, `/eventos-florianopolis`, `/menus`, `/caferia-com-espaco-kids-florianopolis`, `/incio`, `/reservations`, `/online-ordering`, `/category/*`, `/book-online`, `/booking-calendar/*`, `/en` e `/en/*` (incluindo rotas diretas sem cadeia de 2 saltos), além dos antigos do Wix.
- **Títulos, H1s, descrições e links internos:** revisados com dados do Semrush, Search Console, Bing e Ahrefs — página kids mirando "restaurante com espaço kids" e pet friendly; `/restaurante-em-cacupe` com "com vista para o mar" no título e no `h1`; eventos corporativos com "confraternização de empresa"; H1s curtos (< 20 car.) expandidos em `/brunch`, `/menu`, `/espaco-eventos-florianopolis` e `/service-page/eventos-sociais`; âncora interna da home para `/brunch` ajustada para "Brunch em Florianópolis".
- **Conteúdo indexável no HTML inicial (SSR):** todas as 17 categorias do `/menu` (com preços, cafés de microlotes, pão sem glúten, leite vegetal e opções vegetarianas) e todas as 22 respostas do `FAQ` agora saem no HTML inicial com marcação acessível (`role="tabpanel"` / `hidden`), resolvendo a baixa razão texto/HTML (0,01 em `/menu`) sem alterar o visual.
- **Auditoria local:** `npm run seo:auditar -- <url>` (título até 580 px, description de 70 a 160 caracteres, um h1, canonical, og, alt, JSON-LD). Resultado em 19/12: 10 páginas, 0 erro, 0 aviso.

## 2. Conteúdo

- **Reservas no fim de semana:** aviso explícito de que não fazemos reservas aos finais de semana adicionado na página `/brunch` (meta description, topo, destaque, cardápio e bloco final), no `/menu` (seção Brunch), no `ContactSection`, na home (abaixo do botão WhatsApp), em `/sobre-o-taipei`, no `FAQ` (movido para as 6 perguntas visíveis iniciais) e em `public/llms.txt`. Reserva continua para dias de semana (terça a sexta, grupos acima de 6 pessoas) e eventos.
- **Brunch:** sábado e domingo, das 10h às 13h.
- **Correções visuais e ortográficas:** foto de topo de "Restaurante em Cacupé" trocada por `hero/hero-vista.jpg`; fotos trocadas nas galerias de eventos sociais e corporativos substituídas por fotos reais do espaço e eventos; removidos asteriscos literais `**` e erro de grafia ("Bão" → "Bao") em `/restaurante-em-cacupe`; botão "Solicitar Orçamento" do topo de `/espaco-eventos-florianopolis` ligado ao formulário (`#contato-eventos`); acentos em português revisados em `/menu`, `/cafeteria-com-espaco-kids-florianopolis`, `/service-page/eventos-corporativos-em-florianopolis`, `/service-page/eventos-sociais` e `Header`.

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
- **IA:** no ChatGPT, o Taipei é o café de Florianópolis mais citado (10,26% das respostas; Café Cultura 5%), com 85% de sentimento favorável e 1º lugar em 76% das perguntas monitoradas; `taipeicoffeehouse.com.br` é a 2ª fonte mais citada (86 citações), atrás apenas do `tripadvisor.com.br` (150). No Google AI Overview, o Taipei aparece em 1º lugar para `eventos corporativos florianópolis`, mas ainda ausente em brunch. A auditoria identificou o ChatGPT afirmando que o Taipei aceita reserva para brunch via WhatsApp (corrigido no site e no `llms.txt`) e repetindo "jantar intimista" a partir de `/sobre-o-taipei` (pendente revisão com o Taipei). Críticas recorrentes: preço, fila no pico do fim de semana e distância de Cacupé.
- **Local e Maps:** nota 4,8 com 809 avaliações no Google, mas a categoria principal está como "Restaurante", a última postagem do proprietário é de 09/10/2026 e a URL da ficha ainda aponta para `http://taipeicoffeehouse.com.br/` (sem HTTPS e sem `www`), gerando canibalização com `https://www.taipeicoffeehouse.com.br/`. Sem cadastro no Bing Places e no Apple Business Connect; Facebook sem telefone.
- **Ahrefs e Bing:** Ahrefs Site Audit com saúde 100 e AI Discoverability 93 (legibilidade por máquina estava em 0 por falta do nó `Organization` com `sameAs` e 10 páginas sem IndexNow — ambos corrigidos no código). Bing Webmaster Tools com 10 citações no Copilot em 6 meses e IndexNow inativo desde maio/2026 (Wix); 8 URLs antigas em 404 mapeadas e redirecionadas com 308.
- **Links:** 98% dos domínios de referência são spam automático (os concorrentes recebem o mesmo). Sem disavow. Sites reais que citam concorrentes e não o Taipei: Wanderlog, Bom Gourmet, meupetpodeir.com.br, melhoreslugares.com.br, todosnegocios.com, menudigital.app.br, skip.menu, portaldocasamento.com.br, jornalnd.com.br, floripa.sc, guia2x.com, diariodefloripa.com.br.

## 6. Publicação e indexação (20/12/2026)

- **Deploy:** commits de 19 e 20/12 publicados. No ar, o `/brunch` passou a ter o aviso "não fazemos reservas" no HTML (antes, 0 ocorrências), os 16 redirecionamentos novos respondem 308 com um único salto e a auditoria `npm run seo:auditar` deu 10 páginas, 0 erros e 0 avisos.
- **IndexNow:** `npm run seo:indexnow` enviou as 10 URLs do sitemap (resposta HTTP 200).
- **Search Console:** reindexação solicitada para `/`, `/brunch` e `/menu`; "Validar correção" iniciada para os 6 endereços em 404, todos agora redirecionando para páginas válidas; sitemap reenviado (10 páginas descobertas, antes 9).
- **Indexação:** 9 de 10 páginas indexadas, todas aceitas como canônicas. Falta `/politica-de-privacidade`, que o Google ainda não tinha descoberto (o sitemap tinha sido lido pela última vez em 13/12). Os 2 endereços em "Página com redirecionamento" são versões antigas com acento das páginas de eventos e estão corretos.
- **Eventos:** rastreio ligado nos botões de WhatsApp e Instagram do bloco final das 3 páginas de eventos (antes sem medição) e `click_menu` ligado no item "Menu" do cabeçalho e nos links para o cardápio. O Pixel passou a enviar `ViewContent` em toda visita ao `/menu` (antes dependia de um clique que nunca era disparado). Testado localmente com os domínios do Google e do Meta bloqueados.
- **Vercel:** domínio sem www alterado de 307 (temporário) para 308 (permanente). O endereço `http://taipeicoffeehouse.com.br/`, usado na ficha do Maps, ainda passa por 2 redirecionamentos permanentes até o site.

## 7. Visual, cookies e medição (21/12/2026)

- **Fontes:** nenhuma fonte era carregada e o site inteiro aparecia em Times New Roman. Agora os títulos usam Marcellus e os textos usam Jost, as duas próximas às letras do logo, hospedadas no próprio site pelo `next/font`.
- **Logo:** cabeçalho e rodapé com a lanterna recortada do logo oficial (`public/brand/`) e "Taipei / Coffee House" em texto (`src/components/BrandLogo.tsx`).
- **Fotos de topo:** os filtros rosados de cada página viraram um filtro único em marrom-café da marca (`.hero-overlay` em `src/app/globals.css`), com as fotos nas cores reais.
- **Contraste:** parágrafos no marrom de texto da marca (`taipei-ink`, 5,3:1; antes 3,9:1), rodapé em `taipei-espresso` (texto 5,7:1; antes 2,2:1), aviso de cookies, botão "Explorar Nossos Eventos" e etiqueta "Ver mais" do cardápio. Peso leve só nos subtítulos grandes sobre as fotos.
- **Aviso de cookies:** texto genérico ("Usamos cookies para melhorar sua experiência, medir as visitas e personalizar anúncios"), botão "Recusar opcionais" e aviso acima da bolha do WhatsApp, que no celular cobria o "Aceitar". Política de privacidade atualizada.
- **Microsoft Clarity:** código pronto e desligado até ter o ID do projeto (`CLARITY_PROJECT_ID` em `src/lib/site.ts`). Segue a regra do Pixel e mascara os formulários. A política só cita o Clarity quando ele está ligado.
- **WhatsApp flutuante:** `open_whatsapp_chat` ao abrir a caixinha e `click_whatsapp` só ao enviar (antes contava a abertura). Montado só no navegador, o que zera o deslocamento de layout (CLS de 0,06 para 0). A caixinha fechada fica inerte e a aberta fica acessível a leitores de tela.
- **Instagram da home:** botão na cor da marca, `click_instagram` no botão, no @ e nas fotos, e `/api/instagram` sem token responde 200 (fim do erro de console).
- **Verificação:** Lighthouse local no celular com acessibilidade 100 em 8 das 10 páginas. Brunch e "Sobre" ficam em 96 por um falso positivo do verificador no texto sobre a foto do topo, igual no site antigo. CLS 0 em todas, boas práticas e SEO 100. Testes automatizados de eventos e do aviso de cookies com Google, Meta e Clarity bloqueados.

## 8. Instagram, imagens, formulários/e-mail e fim de ano (21/12/2026)

- **Instagram e avatares:** grade 3:4 com os 8 posts originais mais recentes (até 1080 px, capa sem ícone de play embutido e marcador de reel/carrossel) em `public/images/instagram/`; avatares recortados da lanterna da marca para o Instagram e a bolha do WhatsApp (`public/brand/`).
- **Performance de imagens:** `sharp` instalado como dependência, 13 imagens grandes/PNG convertidas e otimizadas (de ~43 MB para 3,2 MB no total) e `next.config.mjs` servindo WebP localmente e AVIF+WebP na Vercel (primeira visita local caiu de >45 s para 1,3–2,4 s).
- **Formulários, mapa e mobile:** WhatsApp aberto direto no clique (evita bloqueio no Safari/iOS), tela "Quase lá!" com botão para reabrir o WhatsApp, mapa apontando para o marcador real do Taipei em Cacupé com altura ampliada no celular (`min-h-64`), atalhos de contato em lista no mobile e `overflow-x: clip` no `body` zerando a rolagem horizontal nas 10 páginas.
- **E-mail do formulário (Resend + DNS):** domínio `taipeicoffeehouse.com.br` cadastrado e **verificado** no Resend (região São Paulo, `sa-east-1`; DKIM e SPF verificados em 21/12/2026), com os 4 registros DNS (`TXT resend._domainkey`, `TXT _dmarc`, `CNAME send`, `CNAME rsend`) publicados no Registro.br; `src/app/api/send-email/route.ts` atualizado com remetente padrão `Taipei Coffee House <contato@taipeicoffeehouse.com.br>` e escape de HTML nos campos.
- **Horários oficiais e fim de ano:** horários conferidos com o story oficial; datas de fechamento (24/12, 25/12, 31/12 e 01/01) incluídas em `src/lib/site.ts`, JSON-LD (`specialOpeningHoursSpecification`), `public/llms.txt` e componente `AvisoFeriados` na home (some automaticamente após 01/01/2027).
- **Animação na hero:** movimento cinematográfico sutil (Ken Burns em CSS puro, `.hero-ken-burns`) sobre a foto real da home, respeitando `prefers-reduced-motion` e sem adicionar peso de vídeo.
- **Verificação:** `npx tsc --noEmit`, `npm run lint`, `npm run build`, `npm run seo:auditar` (10 páginas, 0 erro, 0 aviso) e 38 testes automatizados no Chrome (eventos, cookies, WhatsApp, formulários) aprovados.

## 9. Revisão de SEO e visual (22/12/2026)

- **Diagnóstico:** Search Console com 9 páginas indexadas, Core Web Vitals bons no celular e os 5 endereços em 404 já redirecionando (validação em andamento desde 20/12). Em 3 meses: 363 cliques, 13,9 mil impressões, CTR de 2,6% e posição média 8,4, com CTR baixo em `/brunch` (0,6% em 2.640 impressões), `/restaurante-em-cacupe` (0,3%) e `/sobre-o-taipei` (0,1%). Bing Webmaster sem erros no Site Scan (só o aviso de poucos backlinks de qualidade); GA4 sem visitas em página 404. Novos crawls: Semrush com saúde 98% e 0 erro (os 10 "links externos quebrados" são o `wa.me` respondendo 429 a robôs) e Ahrefs com saúde 100, AI Discoverability 100 e 0 erro. O Screaming Frog rastreou o site publicado e apontou os problemas corrigidos abaixo. O Seobility não rodou (exige login e as verificações grátis do dia tinham acabado).
- **Metadados:** `paginaMetadata` (`src/lib/seo.ts`) nos `layout.tsx` das páginas internas, cada uma com cartão do X (título, descrição e imagem) e `og:site_name` próprios: antes as 10 páginas tinham o mesmo cartão do X, porque as internas herdavam o da home. Título da home com 60 caracteres (antes 61), H1 do "Sobre" sem "|" e imagem de compartilhamento do "Sobre" em 1200×630 (antes 960×504).
- **Localização:** coordenadas do pino oficial do Maps (`business.geo` em `src/lib/site.ts`; as antigas ficavam a cerca de 6 km), usadas no `geo` do JSON-LD e nas meta tags `geo.position`/`ICBM`. Links de mapa apontando para a ficha oficial (`maps?cid=`) e de rota para o Google Maps (antes `maps.google.com/?q`, que não respondia a robôs).
- **Servidor:** cabeçalhos `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` e `Content-Security-Policy` (`frame-ancestors`, `base-uri`, `object-src`, `upgrade-insecure-requests`) em todas as respostas. Redirecionamentos `/en/...` gerados a partir da lista de endereços antigos em `next.config.mjs`, indo ao destino final em um salto (antes, `/en/<endereço antigo>` fazia 2).
- **Página 404:** `src/app/not-found.tsx` em português, com cabeçalho, rodapé e atalhos para as páginas principais; responde 404 com `noindex`.
- **Visual:** topo das 8 páginas internas com o texto sobre o creme e a foto emoldurada ao lado (`src/components/PageHero.tsx`, com trilha "Início / página" igual ao `BreadcrumbList`); divisor com a lanterna do logo (`src/components/Ornamento.tsx`) no lugar das 30 barras vermelhas; cartões padronizados (`.cartao` e `.selo-icone` em `src/app/globals.css`); home com etiquetas no topo, mosaico de fotos no "Sobre", bloco "Visite-nos" refeito e avaliações em carrossel no celular, sem o "Há 2 horas" e o "NOVO" fixos desde maio; cabeçalho marcando a página atual; rodapé com o horário; foto do brunch sem o quadrado branco que vinha gravado nela; fotos repetidas trocadas no brunch e no kids; menos espaço entre seções no celular (home de 14.512 para 12.181 px de altura).
- **Performance:** widget do WhatsApp carregado depois da página (`next/dynamic`), o que reduziu o JavaScript inicial da home de 391 para 161 kB e o do menu de 389 para 158 kB. Lighthouse local no celular: home de 77–79 para 85–86 e menu igual (79–81); acessibilidade, boas práticas e SEO 100.
- **Verificação:** `npm run build` numa cópia separada da pasta (o build dentro do projeto quebra o `next dev` aberto, que usa a mesma `.next`), `npm run seo:auditar` (10 páginas, 0 erro, 0 aviso) e 50 testes automatizados no Chrome (eventos, comportamento e botões novos) aprovados.
- **Formulários:** a chave `RESEND_API_KEY` já está cadastrada na Vercel; o envio real não foi testado.
- **Publicação:** commit `e08ce47` no ar cerca de 70 s depois do push. No site publicado: 10 páginas com status 200, `og:site_name` presente e títulos do cartão do X diferentes nas 10, coordenadas novas no JSON-LD, os 4 cabeçalhos de segurança, 9 endereços antigos testados com um único redirecionamento 308, página 404 em português com `noindex` e `npm run seo:auditar` com 10 páginas, 0 erro e 0 aviso.
- **IndexNow:** `npm run seo:indexnow` enviou as 10 URLs do sitemap (resposta HTTP 200). O Google não usa o IndexNow: ele encontra as mudanças no rastreio normal e pelas datas do `sitemap.xml`.
- **Search Console:** indexação solicitada para `/`, `/brunch`, `/menu` e `/politica-de-privacidade` (fila de rastreio prioritário). A política passou de "o Google não reconhece o URL" para "Detetada – atualmente não indexada": o Google já a encontrou pelo `sitemap.xml` e pelo link no `/menu`.
- **Seobility (SEO Checker grátis, 3 checagens por dia):** home 91%, `/brunch` 85% e `/menu` 77%. Avisos que se repetem e não pedem correção: domínio longo, lanternas decorativas do logo com `alt=""` (o nome está escrito ao lado), mesmo texto de link no menu e no rodapé e falta de links de outros sites (o item "crítico"). O `/brunch` tem 398 palavras visíveis, e a ferramenta recomenda cerca de 800; crescer depende de conteúdo real do Taipei. No `/menu` ela lê só a categoria aberta (302 palavras), embora o HTML tenha cerca de 1.600 palavras e as 17 categorias.
- **Screaming Frog:** passou para o modo memória (`storage.mode=MEMORY` no `spider.config`), porque o modo banco de dados não abre com menos de 4 GB livres no disco. Rastreio do site publicado: 91 URLs, as 75 internas com status 200 e nenhum erro 4xx ou 5xx. Em relação ao rastreio da manhã, saíram 7 tipos de problema (189 ocorrências): os 4 cabeçalhos de segurança, título e descrição repetidos do cartão do X e título da home acima de 60 caracteres. Sobram avisos que não são erro: imagens "acima de 100 kB" (ele baixa a versão de 1.920 px em JPEG; o celular recebe AVIF menor), "sem atributo de tamanho" (`fill` do `next/image`), imagens sem `title`, lanternas com `alt=""`, vários H2 por página, legibilidade (fórmula feita para inglês) e 3 páginas com mais de 10 links externos (WhatsApp, Instagram e mapa).

## 10. Instagram e nova análise (22/12/2026)

- **Site e Instagram:** iguais o horário de funcionamento (destaque "horários"), os dias fechados de fim de ano (post "Agenda de dezembro", 08/12), endereço e CEP (destaque "localização"), o WhatsApp (link da bio no Linktree) e os tipos de evento (destaque "eventos", sem capacidade). Diferenças: o cardápio do destaque "menu" (cerca de 38 semanas) e um post de 17/09/2025 ainda dizem brunch das 10h30 às 12h30, enquanto o site usa 10h às 13h (decisão do Gustavo em 11/12); esse cardápio é anterior à atualização de preços do site (01/06/2026) e não confirma os preços atuais; o Instagram diz "seu pet é bem-vindo", sem restringir às áreas externas como o site; o estacionamento gratuito não aparece (o destaque "vagas" é de vagas de emprego).
- **Screaming Frog (depois do deploy):** 10 páginas com status 200, nenhum erro 4xx ou 5xx e dados estruturados sem erro de validação. Restam os 8 avisos que não são erro.
- **Semrush (novo rastreio):** saúde 98% e 0 erro. Os 17 avisos são o `wa.me` respondendo 429 ao robô (10) e "pouco texto em relação ao HTML" (7), efeito do código do Next, sem peso no Google. Core Web Vitals, marcação e HTTPS em 100%.
- **Ahrefs (novo rastreio):** saúde 100, AI Discoverability 100 e 0 erro; problemas de 26 para 13. As mudanças detectadas são as esperadas (H1 do "Sobre" e título da home). O aviso "páginas alteradas sem IndexNow" não procede: o Bing registra as 10 URLs recebidas pelo IndexNow em 22/12 às 08h47.
- **Bing:** a única recomendação continua sendo a falta de links de sites de qualidade; 4 cliques e 180 impressões em 3 meses. Novo Site Scan ("taipei 22-12 pos deploy") na fila em 22/12.
- **Search Console (23/11 a 20/12):** 77 cliques, 3,75 mil impressões, CTR de 2,1% e posição média 10,2, quase tudo em buscas pela marca. Páginas com impressões e quase nenhum clique: `/brunch` (538 impressões, 3 cliques, 0,6%), `/sobre-o-taipei` (387, 0) e `/restaurante-em-cacupe` (229, 0). Indexação sem mudança, trilhas de navegação válidas (3) e Core Web Vitals bons no celular (9 URLs). Sitemap reenviado em 22/12 para o Google ler as datas novas.
- **GA4 (24/11 a 21/12, antes do visual novo):** 650 sessões, 47,7% de interação e 12 eventos principais (1,85% das sessões). Canais: direto 244, Google orgânico 140, social 123, Google Ads 91 (pesquisa 63 e multicanal 28), assistentes de IA 27, Display 16 (6% de interação, 0 s) e referência 8. Home com 589 visualizações e 15 s de interação média; `/menu` com 212 e 39 s. No tempo real, o site novo já aparece com os títulos novos e cliques em `click_menu`. Serve de base para medir o visual novo.

## Pendências

| Item | Quem |
|---|---|
| Confirmar a capacidade do espaço para eventos: `/espaco-eventos-florianopolis` diz "20 a 100 pessoas" e `/service-page/eventos-corporativos-em-florianopolis` diz "Até 200 pessoas". A informação não aparece nos PDFs do projeto nem no Instagram | Taipei |
| Instagram: atualizar o cardápio do destaque "menu", que ainda diz brunch das 10h30 às 12h30 (o site usa 10h às 13h, decisão do Gustavo em 11/12) e tem preços anteriores a 01/06/2026. A bio diz "do café da manhã ao jantar", mas de terça a sexta o Taipei abre às 11h | Taipei |
| Confirmar se pets podem ficar também na área interna (o site diz só nas áreas externas) e se o estacionamento é gratuito | Taipei |
| Perfil da Empresa no Google: atualizar URL do site para `https://www.taipeicoffeehouse.com.br/`, ajustar categoria principal ("Cafeteria" ou "Restaurante de brunch") + secundárias, retomar postagens semanais e responder avaliações citando brunch e kids | Taipei |
| Confirmar se o trecho "jantar com atmosfera intimista" em `/sobre-o-taipei` permanece ou muda para "fins de tarde ao pôr do sol" | Taipei |
| Confirmar a pontuação dos cafés: `/sobre-o-taipei` diz "exclusivamente" grãos acima de 85 pontos, mas o `/menu` tem o Taipei Especial de 82–83 pontos | Taipei |
| Acesso à conta de anúncios do Meta (como parceiro) e verba/período do remarketing | Taipei |
| Vercel: variável `INSTAGRAM_ACCESS_TOKEN` (sem ela, o feed do Instagram usa fotos locais; depois de criar, fazer um novo deploy) | Taipei / Gustavo |
| Microsoft Clarity: criar o projeto em clarity.microsoft.com e colocar o ID em `src/lib/site.ts` | Gustavo |
| Atualizar TripAdvisor (fonte #1 das IAs); cadastro no Bing Places e no Apple Business Connect; telefone no Facebook | Taipei |
| Fotos dos baos e das guiozas | Taipei |
| Decisão sobre consentimento do Pixel (manter como está ou pedir aceite antes) | Taipei |
| GA4: marcar `form_submit_eventos` e `form_submit_reserva` como eventos principais e desmarcar `purchase`, que nunca recebe dados (exige permissão de Editor na propriedade; WhatsApp, reserva, "como chegar" e Instagram já são principais) | Taipei |
| Google Ads: importar os eventos principais do GA4 como conversões | Gustavo |
| Conferir em alguns dias a indexação de `/`, `/brunch`, `/menu` e `/politica-de-privacidade` (pedida em 22/12) e o resultado da validação dos 404 | Gustavo |
| Reescrever título e descrição de `/brunch`, `/sobre-o-taipei` e `/restaurante-em-cacupe`, que têm impressões e quase nenhum clique no Search Console | Gustavo |
| Por volta de 05/01/2027, comparar o GA4 com a base de 24/11 a 21/12 para medir o visual novo e conferir o resultado do Site Scan do Bing | Gustavo |
| Pedir cadastro/atualização nos guias listados na seção 5 | Gustavo |
| Colar as diretrizes no criador de agentes do ChatGPT quando for liberado | Gustavo |
