import { SITE_URL, business } from "@/lib/site";

/**
 * Dados estruturados (Schema.org, JSON-LD). Validar no Rich Results Test depois de publicar:
 * https://search.google.com/test/rich-results
 * Só entram dados confirmados no site: sem nota, preço ou avaliações (avaliação de si mesmo
 * no próprio site é ignorada pelo Google).
 */
const BUSINESS_ID = `${SITE_URL}/#negocio`;
const ORG_ID = `${SITE_URL}/#organizacao`;

/**
 * Nó explícito de Organization com name, url, logo e sameAs no próprio item.
 * Exigido por validadores de legibilidade por máquina (Ahrefs AI Discoverability:
 * sameAs apenas em CafeOrCoffeeShop não conta para a checagem de Organization).
 */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: business.name,
  url: SITE_URL,
  logo: business.logo,
  image: business.image,
  email: business.email,
  telephone: business.telephone,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.streetAddress,
    addressLocality: business.address.addressLocality,
    addressRegion: business.address.addressRegion,
    postalCode: business.address.postalCode,
    addressCountry: business.address.addressCountry,
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: business.telephone,
    email: business.email,
    contactType: "customer service",
    areaServed: "BR",
    availableLanguage: "Portuguese",
  },
  sameAs: business.sameAs,
};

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
  geo: {
    "@type": "GeoCoordinates",
    latitude: business.geo.latitude,
    longitude: business.geo.longitude,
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
  // Dias fechados (fim de ano etc.): no padrão do Google, abertura e fechamento "00:00" = fechado
  specialOpeningHoursSpecification: business.closedDates.map((d) => ({
    "@type": "OpeningHoursSpecification",
    validFrom: d,
    validThrough: d,
    opens: "00:00",
    closes: "00:00",
  })),
  sameAs: business.sameAs,
  parentOrganization: { "@id": ORG_ID },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#site`,
  name: business.name,
  url: SITE_URL,
  inLanguage: "pt-BR",
  publisher: { "@id": ORG_ID },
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
