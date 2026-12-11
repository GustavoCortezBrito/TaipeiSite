import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Restaurante em Cacupé Florianópolis | Taipei Coffee House",
  description: "Restaurante em Cacupé com vista para o mar. Localização privilegiada, estacionamento gratuito e gastronomia especial em Florianópolis.",
  alternates: {
    canonical: "https://www.taipeicoffeehouse.com.br/restaurante-em-cacupe",
  },
  openGraph: {
    title: "Restaurante em Cacupé | Taipei Coffee House",
    description: "Restaurante em Cacupé com vista para o mar and gastronomia especial.",
    url: "https://www.taipeicoffeehouse.com.br/restaurante-em-cacupe",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "https://www.taipeicoffeehouse.com.br/og/restaurante-cacupe.jpg", width: 1200, height: 630, alt: "Deck do Taipei Coffee House com vista para o mar, em Cacupé" }],
  },
};

export default function RestauranteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Restaurante em Cacupé", path: "/restaurante-em-cacupe" }])} />
      {children}
    </>
  );
}
