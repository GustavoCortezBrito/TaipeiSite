import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Data da última mudança de conteúdo de cada página (tirada do git em 11/12/2026).
// Atualizar a data quando o texto da página mudar: data sempre "hoje" faz o Google ignorar o campo.
const routes: { path: string; lastModified: string }[] = [
  { path: "", lastModified: "2026-09-11" },
  { path: "/brunch", lastModified: "2026-09-01" },
  { path: "/cafeteria-com-espaco-kids-florianopolis", lastModified: "2026-09-01" },
  { path: "/espaco-eventos-florianopolis", lastModified: "2026-09-01" },
  { path: "/menu", lastModified: "2026-09-01" },
  { path: "/restaurante-em-cacupe", lastModified: "2026-05-27" },
  { path: "/sobre-o-taipei", lastModified: "2026-09-01" },
  { path: "/service-page/eventos-corporativos-em-florianopolis", lastModified: "2026-09-01" },
  { path: "/service-page/eventos-sociais", lastModified: "2026-09-01" },
  { path: "/politica-de-privacidade", lastModified: "2026-12-11" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, lastModified }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1.0 : path === "/politica-de-privacidade" ? 0.3 : 0.8,
  }));
}
