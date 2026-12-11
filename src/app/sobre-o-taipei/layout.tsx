import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Sobre o Taipei Coffee House | Nossa História e Valores",
  description: "Conheça a história do Taipei Coffee House, nossos valores e o que nos torna únicos. Gastronomia com influência asiática e hospitalidade em Florianópolis.",
  alternates: {
    canonical: "https://www.taipeicoffeehouse.com.br/sobre-o-taipei",
  },
  openGraph: {
    title: "Sobre o Taipei Coffee House | Nossa História",
    description: "Conheça nossa história, valores e o que nos torna especiais.",
    url: "https://www.taipeicoffeehouse.com.br/sobre-o-taipei",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "https://www.taipeicoffeehouse.com.br/og/sobre.jpg", width: 960, height: 504, alt: "Taipei Coffee House, em Cacupé" }],
  },
};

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
