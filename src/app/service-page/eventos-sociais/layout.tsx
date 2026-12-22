import { Metadata } from "next";
import { paginaMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = paginaMetadata({
  caminho: "/service-page/eventos-sociais",
  titulo: "Eventos Sociais em Florianópolis | Taipei Coffee House",
  descricao: "Espaço para eventos sociais em Florianópolis. Aniversários, formaturas, casamentos, chás de bebê e celebrações especiais com vista para o mar em Cacupé.",
  tituloSocial: "Eventos Sociais | Taipei Coffee House",
  descricaoSocial: "Espaço para eventos sociais e celebrações especiais em Florianópolis.",
  imagem: { url: "https://www.taipeicoffeehouse.com.br/og/eventos-sociais.jpg", width: 1200, height: 630, alt: "Evento social no Taipei Coffee House" },
});

export default function EventosSociaisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Espaço para Eventos", path: "/espaco-eventos-florianopolis" }, { name: "Eventos Sociais", path: "/service-page/eventos-sociais" }])} />
      {children}
    </>
  );
}
