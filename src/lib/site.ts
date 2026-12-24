/**
 * Dados do negócio usados nos dados estruturados (JSON-LD), na política de privacidade
 * e nas tags. Uma fonte só: se mudar aqui, confira o rodapé (src/components/Footer.tsx)
 * e o Perfil da Empresa no Google, que precisam dizer o mesmo.
 */
export const SITE_URL = "https://www.taipeicoffeehouse.com.br";
export const GA_TRACKING_ID = "G-6CJ4J83H41";
// Pixels do Meta: todo evento do site vai para os dois. O primeiro é o original, do portfólio do Gustavo;
// o segundo ("Pixel Taipei Coffee") é do portfólio do próprio Taipei, de onde saem os anúncios (23/12/2026).
export const META_PIXEL_IDS = ["1004217395784376", "1736581021131586"];
// Microsoft Clarity (mapas de calor e gravações anônimas). Vazio = desligado. Quando o projeto for
// criado em clarity.microsoft.com, cole aqui o ID do projeto (não é segredo, aparece no próprio script).
export const CLARITY_PROJECT_ID = "";

export const business = {
  name: "Taipei Coffee House",
  description:
    "Café e restaurante em Cacupé, Florianópolis, com vista para o mar. Brunch, almoço, cafés especiais, espaço kids e eventos.",
  telephone: "+55 48 98500-8964",
  email: "contato@taipeicoffeehouse.com.br",
  address: {
    streetAddress: "Estrada Haroldo Soares Glavan, 3010",
    addressLocality: "Florianópolis",
    addressRegion: "SC",
    postalCode: "88050-005",
    addressCountry: "BR",
    neighborhood: "Cacupé",
  },
  // Lugar do Taipei no Google Maps pelo identificador (CID), o mesmo do link curto
  // https://maps.app.goo.gl/Q4j9LJZ2NHcyvXtPA. A busca antiga (maps.google.com/?q=...) não respondia
  // a robôs (Screaming Frog e Semrush, 22/12/2026) e dependia do resultado da busca.
  mapsUrl: "https://www.google.com/maps?cid=16529360686665723912",
  // Rota até o Taipei no Google Maps (abre o app de mapas no celular)
  rotaUrl: "https://www.google.com/maps/dir/?api=1&destination=Taipei+Coffee+House+Cacupé+Florianópolis",
  // Pino do Taipei no Google Maps (mesmo link acima, conferido em 22/12/2026)
  geo: { latitude: -27.5403124, longitude: -48.5275925 },
  logo: `${SITE_URL}/logo-taipei.png`,
  image: `${SITE_URL}/og/home.jpg`,
  sameAs: [
    "https://www.instagram.com/taipeicoffeehouse/",
    "https://www.facebook.com/taipeicoffeehouse",
    "https://www.linkedin.com/company/taipei-coffee-house/",
  ],
  // Mesmo horário da seção "Horários" da página inicial (src/app/page.tsx). Segunda: fechado.
  openingHours: [
    { days: ["Tuesday", "Wednesday"], opens: "11:00", closes: "19:00" },
    { days: ["Thursday", "Friday"], opens: "11:00", closes: "20:00" },
    { days: ["Saturday"], opens: "10:00", closes: "20:00" },
    { days: ["Sunday"], opens: "10:00", closes: "19:00" },
  ],
  // Dias fechados fora do horário normal, do post do Instagram de 08/12/2026 ("Agenda de dezembro":
  // aberto o mês todo, fechado em 24 e 25/12 e em 31/12 e 01/01). Entram nos dados estruturados como
  // horário especial e aparecem no cartão de horários da home até a última data (AAAA-MM-DD).
  closedDates: ["2026-12-24", "2026-12-25", "2026-12-31", "2027-01-01"],
} as const;
