import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Data da última mudança de conteúdo de cada página (tirada do git em 11/12/2026).
// Atualizar a data quando o texto da página mudar: data sempre "hoje" faz o Google ignorar o campo.
const routes: { path: string; lastModified: string }[] = [
  // 14/12: FAQ e reservas do fim de semana, horário do brunch, foto do restaurante.
  // 19/12: schema Organization, textos e acentos, cardápio completo no HTML, galerias de eventos e aviso de fim de semana sem reserva.
  // 22/12: novo topo das páginas internas (trilha visível, botões), textos alternativos das fotos, coordenadas e mapa.
  { path: "", lastModified: "2026-12-22" },
  { path: "/brunch", lastModified: "2026-12-22" },
  { path: "/cafeteria-com-espaco-kids-florianopolis", lastModified: "2026-12-22" },
  { path: "/espaco-eventos-florianopolis", lastModified: "2026-12-22" },
  { path: "/menu", lastModified: "2026-12-22" },
  { path: "/restaurante-em-cacupe", lastModified: "2026-12-22" },
  { path: "/sobre-o-taipei", lastModified: "2026-12-22" },
  { path: "/service-page/eventos-corporativos-em-florianopolis", lastModified: "2026-12-22" },
  { path: "/service-page/eventos-sociais", lastModified: "2026-12-22" },
  { path: "/politica-de-privacidade", lastModified: "2026-12-14" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, lastModified }) => ({
    // Home com barra final, igual aos links internos (Semrush via "/" e "sem barra" como páginas diferentes)
    url: `${SITE_URL}${path || "/"}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1.0 : path === "/politica-de-privacidade" ? 0.3 : 0.8,
  }));
}
