import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Espaço para Eventos em Florianópolis | Taipei Coffee House",
  description: "Espaço para eventos e festas em Florianópolis, com vista para o mar em Cacupé. Aniversários, formaturas, confraternizações e eventos corporativos.",
  alternates: {
    canonical: "https://www.taipeicoffeehouse.com.br/espaco-eventos-florianopolis",
  },
  openGraph: {
    title: "Espaço para Eventos | Taipei Coffee House",
    description: "Espaço para eventos com vista para o mar em Florianópolis.",
    url: "https://www.taipeicoffeehouse.com.br/espaco-eventos-florianopolis",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "https://www.taipeicoffeehouse.com.br/og/eventos.jpg", width: 1200, height: 630, alt: "Espaço para eventos do Taipei Coffee House" }],
  },
};

export default function EspacoEventosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Espaço para Eventos", path: "/espaco-eventos-florianopolis" }])} />
      {children}
    </>
  );
}
