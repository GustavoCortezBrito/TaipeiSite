import { SITE_URL, business } from "@/lib/site";

/**
 * Dados estruturados (Schema.org, JSON-LD). Validar no Rich Results Test depois de publicar:
 * https://search.google.com/test/rich-results
 * Só entram dados confirmados no site: sem nota, preço ou avaliações (avaliação de si mesmo
 * no próprio site é ignorada pelo Google).
 */
const BUSINESS_ID = `${SITE_URL}/#negocio`;

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "@id": BUSINESS_ID,
  name: business.name,
  description: business.description,
  url: SITE_URL,
  logo: business.logo,
  image: business.image,
  telephone: business.telephone,
  email: business.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.streetAddress,
    addressLocality: business.address.addressLocality,
    addressRegion: business.address.addressRegion,
    postalCode: business.address.postalCode,
    addressCountry: business.address.addressCountry,
  },
  hasMap: business.mapsUrl,
  hasMenu: `${SITE_URL}/menu`,
  // Taiwanesa: baos e guiozas no /menu e a história da fundadora no /sobre-o-taipei
  servesCuisine: ["Café", "Brunch", "Taiwanesa"],
  areaServed: { "@type": "City", name: "Florianópolis" },
  openingHoursSpecification: business.openingHours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days.map((d) => `https://schema.org/${d}`),
    opens: h.opens,
    closes: h.closes,
  })),
  sameAs: business.sameAs,
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#site`,
  name: business.name,
  url: SITE_URL,
  inLanguage: "pt-BR",
  publisher: { "@id": BUSINESS_ID },
};

/** Trilha "Início › ... › página" para as páginas internas. */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Início", path: "" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
