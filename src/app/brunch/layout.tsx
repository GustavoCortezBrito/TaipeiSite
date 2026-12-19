import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Brunch em Florianópolis com Vista Mar | Taipei Coffee House",
  description: "Brunch em Florianópolis aos sábados e domingos, das 10h às 13h, com vista para o mar em Cacupé. Sem reserva no fim de semana.",
  alternates: {
    canonical: "https://www.taipeicoffeehouse.com.br/brunch",
  },
  openGraph: {
    title: "Brunch em Florianópolis com Vista Mar | Taipei Coffee House",
    description: "Brunch aos sábados e domingos, das 10h às 13h, com pratos autorais, cafés especiais e vista para o mar em Cacupé. Sem reserva no fim de semana.",
    url: "https://www.taipeicoffeehouse.com.br/brunch",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "https://www.taipeicoffeehouse.com.br/og/brunch.jpg", width: 1200, height: 630, alt: "Brunch no Taipei Coffee House, em Cacupé" }],
  },
};

export default function BrunchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Brunch", path: "/brunch" }])} />
      {children}
    </>
  );
}
