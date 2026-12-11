import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Eventos Sociais em Florianópolis | Taipei Coffee House",
  description: "Espaço para eventos sociais em Florianópolis. Aniversários, formaturas, casamentos, chás de bebê e celebrações especiais com vista para o mar em Cacupé.",
  alternates: {
    canonical: "https://www.taipeicoffeehouse.com.br/service-page/eventos-sociais",
  },
  openGraph: {
    title: "Eventos Sociais | Taipei Coffee House",
    description: "Espaço para eventos sociais e celebrações especiais em Florianópolis.",
    url: "https://www.taipeicoffeehouse.com.br/service-page/eventos-sociais",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "https://www.taipeicoffeehouse.com.br/og/eventos-sociais.jpg", width: 1200, height: 630, alt: "Evento social no Taipei Coffee House" }],
  },
};

export default function EventosSociaisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Eventos Sociais", path: "/service-page/eventos-sociais" }])} />
      {children}
    </>
  );
}
