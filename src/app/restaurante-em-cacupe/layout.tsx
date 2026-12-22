import { Metadata } from "next";
import { paginaMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = paginaMetadata({
  caminho: "/restaurante-em-cacupe",
  titulo: "Restaurante em Cacupé com Vista para o Mar | Taipei",
  descricao: "Restaurante em Cacupé, Florianópolis, com vista para o mar. Brunch no fim de semana, almoço com influência taiwanesa, espaço kids e estacionamento.",
  descricaoSocial: "Restaurante em Cacupé com vista para o mar, brunch no fim de semana, almoço com influência taiwanesa e estacionamento gratuito.",
  imagem: { url: "https://www.taipeicoffeehouse.com.br/og/restaurante-cacupe.jpg", width: 1200, height: 630, alt: "Deck do Taipei Coffee House com vista para o mar, em Cacupé" },
});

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
