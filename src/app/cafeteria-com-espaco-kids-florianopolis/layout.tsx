import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  // "restaurante com espaço kids" tem ~1.000 buscas/mês no Brasil; "cafeteria com espaço kids" ~50 (Semrush, 19/12/2026)
  title: "Restaurante e Café com Espaço Kids em Florianópolis | Taipei",
  description: "Restaurante e cafeteria com espaço kids e pet friendly em Florianópolis. Cantinho de brincar e área externa para pets, com vista para o mar em Cacupé.",
  alternates: {
    canonical: "https://www.taipeicoffeehouse.com.br/cafeteria-com-espaco-kids-florianopolis",
  },
  openGraph: {
    title: "Restaurante e Café com Espaço Kids em Florianópolis | Taipei",
    description: "Restaurante e cafeteria com espaço kids seguro e área externa pet friendly em Cacupé, Florianópolis. Vista para o mar para toda a família.",
    url: "https://www.taipeicoffeehouse.com.br/cafeteria-com-espaco-kids-florianopolis",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "https://www.taipeicoffeehouse.com.br/og/espaco-kids.jpg", width: 683, height: 359, alt: "Espaço kids do Taipei Coffee House" }],
  },
};

export default function EspacoKidsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Cafeteria com Espaço Kids", path: "/cafeteria-com-espaco-kids-florianopolis" }])} />
      {children}
    </>
  );
}
