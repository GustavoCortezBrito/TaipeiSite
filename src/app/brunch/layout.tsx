import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Brunch em Florianópolis com Vista Mar | Taipei Coffee House",
  description: "Brunch especial aos finais de semana em Florianópolis. Pratos autorais, cafés especiais e vista para o mar em Cacupé. Reserve sua mesa!",
  alternates: {
    canonical: "https://www.taipeicoffeehouse.com.br/brunch",
  },
  openGraph: {
    title: "Brunch Taipei Coffee House | Brunch em Florianópolis",
    description: "Brunch especial aos finais de semana com pratos autorais e vista para o mar.",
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
