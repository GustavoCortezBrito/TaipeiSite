import { Metadata } from "next";
import { paginaMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = paginaMetadata({
  caminho: "/sobre-o-taipei",
  titulo: "Sobre o Taipei Coffee House | Nossa História e Valores",
  descricao: "Conheça a história do Taipei Coffee House, nossos valores e o que nos torna únicos. Gastronomia com influência asiática e hospitalidade em Florianópolis.",
  tituloSocial: "Sobre o Taipei Coffee House | Nossa História",
  descricaoSocial: "Conheça nossa história, valores e o que nos torna especiais.",
  imagem: { url: "https://www.taipeicoffeehouse.com.br/og/sobre.jpg", width: 1200, height: 630, alt: "Daiane Shuai, fundadora do Taipei Coffee House" },
});

export default function SobreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Sobre o Taipei", path: "/sobre-o-taipei" }])} />
      {children}
    </>
  );
}
