import { Metadata } from "next";
import { paginaMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = paginaMetadata({
  caminho: "/politica-de-privacidade",
  titulo: "Política de Privacidade | Taipei Coffee House",
  descricao: "Como o Taipei Coffee House coleta, usa e protege os dados pessoais enviados pelo site, os cookies que usamos e os seus direitos pela LGPD.",
  descricaoSocial: "Dados pessoais, cookies e seus direitos pela LGPD.",
  imagem: { url: "https://www.taipeicoffeehouse.com.br/og/home.jpg", width: 1200, height: 630, alt: "Taipei Coffee House - Cacupé, Florianópolis" },
});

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
