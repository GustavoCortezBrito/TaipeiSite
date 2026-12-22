import { Metadata } from "next";
import { paginaMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = paginaMetadata({
  caminho: "/menu",
  titulo: "Menu Taipei Coffee House | Cafés, Brunch e Pratos Especiais",
  descricao: "Descubra nosso menu com cafés especiais, brunch, sanduíches gourmet, doces artesanais e pratos com influência asiática em Florianópolis.",
  descricaoSocial: "Descubra nosso menu com cafés especiais, brunch, sanduíches gourmet e pratos autorais.",
  imagem: { url: "https://www.taipeicoffeehouse.com.br/og/menu.jpg", width: 1200, height: 630, alt: "Cookie com chocolate servido no Taipei Coffee House" },
});

export default function MenuLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Menu", path: "/menu" }])} />
      {children}
    </>
  );
}
