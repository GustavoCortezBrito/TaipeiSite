import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Eventos Corporativos e Confraternização de Empresa | Taipei",
  description: "Espaço para eventos corporativos e confraternização de empresa em Florianópolis. Reuniões, workshops e coffee breaks com vista para o mar em Cacupé.",
  alternates: {
    canonical: "https://www.taipeicoffeehouse.com.br/service-page/eventos-corporativos-em-florianopolis",
  },
  openGraph: {
    title: "Eventos Corporativos e Confraternização de Empresa | Taipei",
    description: "Espaço completo para eventos corporativos, workshops e confraternização de empresa com vista para o mar em Florianópolis.",
    url: "https://www.taipeicoffeehouse.com.br/service-page/eventos-corporativos-em-florianopolis",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "https://www.taipeicoffeehouse.com.br/og/eventos.jpg", width: 1200, height: 630, alt: "Eventos corporativos no Taipei Coffee House" }],
  },
};

export default function EventosCorporativosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Eventos Corporativos", path: "/service-page/eventos-corporativos-em-florianopolis" }])} />
      {children}
    </>
  );
}
