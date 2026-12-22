import { Metadata } from "next";
import { paginaMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = paginaMetadata({
  caminho: "/service-page/eventos-corporativos-em-florianopolis",
  titulo: "Eventos Corporativos e Confraternização de Empresa | Taipei",
  descricao: "Espaço para eventos corporativos e confraternização de empresa em Florianópolis. Reuniões, workshops e coffee breaks com vista para o mar em Cacupé.",
  descricaoSocial: "Espaço completo para eventos corporativos, workshops e confraternização de empresa com vista para o mar em Florianópolis.",
  imagem: { url: "https://www.taipeicoffeehouse.com.br/og/eventos.jpg", width: 1200, height: 630, alt: "Eventos corporativos no Taipei Coffee House" },
});

export default function EventosCorporativosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Espaço para Eventos", path: "/espaco-eventos-florianopolis" }, { name: "Eventos Corporativos", path: "/service-page/eventos-corporativos-em-florianopolis" }])} />
      {children}
    </>
  );
}
