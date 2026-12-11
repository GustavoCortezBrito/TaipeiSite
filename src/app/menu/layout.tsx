import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Menu Taipei Coffee House | Cafés, Brunch e Pratos Especiais",
  description: "Descubra nosso menu com cafés especiais, brunch, sanduíches gourmet, doces artesanais e pratos com influência asiática em Florianópolis.",
  alternates: {
    canonical: "https://www.taipeicoffeehouse.com.br/menu",
  },
  openGraph: {
    title: "Menu Taipei Coffee House | Cafés, Brunch e Pratos Especiais",
    description: "Descubra nosso menu com cafés especiais, brunch, sanduíches gourmet e pratos autorais.",
    url: "https://www.taipeicoffeehouse.com.br/menu",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "https://www.taipeicoffeehouse.com.br/og/menu.jpg", width: 1200, height: 630, alt: "Café especial do Taipei Coffee House" }],
  },
};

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
