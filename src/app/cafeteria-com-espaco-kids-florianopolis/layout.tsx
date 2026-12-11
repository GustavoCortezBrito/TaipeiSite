import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Cafeteria com Espaço Kids e Pet Friendly | Taipei Coffee House",
  description: "Cafeteria com espaço kids e pet friendly em Florianópolis. Ambiente seguro para crianças e pets na área externa com vista para o mar em Cacupé.",
  alternates: {
    canonical: "https://www.taipeicoffeehouse.com.br/cafeteria-com-espaco-kids-florianopolis",
  },
  openGraph: {
    title: "Cafeteria com Espaço Kids e Pet Friendly | Taipei Coffee House",
    description: "Cafeteria com espaço kids seguro e área pet friendly em Florianópolis. Traga toda a família!",
    url: "https://www.taipeicoffeehouse.com.br/cafeteria-com-espaco-kids-florianopolis",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "https://www.taipeicoffeehouse.com.br/og/espaco-kids.jpg", width: 683, height: 359, alt: "Espaço kids do Taipei Coffee House" }],
  },
};

export default function EspacoKidsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Cafeteria com Espaço Kids", path: "/cafeteria-com-espaco-kids-florianopolis" }])} />
      {children}
    </>
  );
}
