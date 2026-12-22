import { Metadata } from "next";
import { paginaMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = paginaMetadata({
  caminho: "/espaco-eventos-florianopolis",
  titulo: "Espaço para Eventos em Florianópolis | Taipei Coffee House",
  descricao: "Espaço para eventos e festas em Florianópolis, com vista para o mar em Cacupé. Aniversários, formaturas, confraternizações e eventos corporativos.",
  tituloSocial: "Espaço para Eventos | Taipei Coffee House",
  descricaoSocial: "Espaço para eventos com vista para o mar em Florianópolis.",
  imagem: { url: "https://www.taipeicoffeehouse.com.br/og/eventos.jpg", width: 1200, height: 630, alt: "Espaço para eventos do Taipei Coffee House" },
});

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
