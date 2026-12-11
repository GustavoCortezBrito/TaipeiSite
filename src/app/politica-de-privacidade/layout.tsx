import { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Política de Privacidade | Taipei Coffee House",
  description: "Como o Taipei Coffee House coleta, usa e protege os dados pessoais enviados pelo site, os cookies que usamos e os seus direitos pela LGPD.",
  alternates: {
    canonical: "https://www.taipeicoffeehouse.com.br/politica-de-privacidade",
  },
  openGraph: {
    title: "Política de Privacidade | Taipei Coffee House",
    description: "Dados pessoais, cookies e seus direitos pela LGPD.",
    url: "https://www.taipeicoffeehouse.com.br/politica-de-privacidade",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "https://www.taipeicoffeehouse.com.br/og/home.jpg", width: 1200, height: 630, alt: "Taipei Coffee House - Cacupé, Florianópolis" }],
  },
};

export default function PoliticaDePrivacidadeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Política de Privacidade", path: "/politica-de-privacidade" }])} />
      {children}
    </>
  );
}
