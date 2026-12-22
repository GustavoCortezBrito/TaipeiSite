import type { Metadata } from "next";
import { Jost, Marcellus } from "next/font/google";
import "./globals.css";
import Tracking from "@/components/Tracking";
import JsonLd from "@/components/JsonLd";
import { organizationSchema, businessSchema, websiteSchema } from "@/lib/schema";
import { business } from "@/lib/site";

// IDs do Google Analytics e do Meta Pixel: src/lib/site.ts (carregados em src/components/Tracking.tsx, com consentimento)

// Fontes próximas às do logo: serifa de acabamento abaulado em "TAIPEI" (Marcellus, títulos) e
// sem serifa geométrica em "COFFEE HOUSE" (Jost, textos). Antes nenhuma fonte era carregada e o
// site inteiro aparecia em Times New Roman. O next/font hospeda os arquivos no próprio site.
const fontSans = Jost({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const fontSerif = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: "Taipei Coffee House | Café e Brunch em Cacupé, Florianópolis",
  description: "Cafeteria e restaurante em Cacupé, Florianópolis, com vista para o mar. Brunch no fim de semana, almoço, cafés especiais, espaço kids e eventos.",
  authors: [{ name: "Taipei Coffee House" }],
  creator: "Taipei Coffee House",
  publisher: "Taipei Coffee House",
  alternates: {
    canonical: "https://www.taipeicoffeehouse.com.br",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: "Taipei Coffee House | Café e Brunch em Cacupé, Florianópolis",
    description: "Café e restaurante em Florianópolis com vista para o mar. Brunch, almoço e cafés especiais em Cacupé.",
    type: "website",
    locale: "pt_BR",
    url: "https://www.taipeicoffeehouse.com.br",
    siteName: "Taipei Coffee House",
    images: [
      {
        url: "https://www.taipeicoffeehouse.com.br/og/home.jpg",
        width: 1200,
        height: 630,
        alt: "Taipei Coffee House - Cacupé, Florianópolis",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Taipei Coffee House | Café e Brunch em Cacupé, Florianópolis",
    description: "Café e restaurante em Florianópolis com vista para o mar. Brunch, almoço e cafés especiais em Cacupé.",
    images: ["https://www.taipeicoffeehouse.com.br/og/home.jpg"],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  // A verificação do Search Console é pelo arquivo public/google9cd2227f30a2ba37.html.
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${fontSans.variable} ${fontSerif.variable}`}>
      <head>
        {/* Comprova que o site é do Taipei, no cadastro do perfil de empresa no ChatGPT */}
        <meta name="business-profile-verification" content="pTbhXQHri7h2XaS-B_Gmn7kLvz9nXZSG81bKW9Rl0ko" />
        <meta name="theme-color" content="#A84544" />
        <meta name="format-detection" content="telephone=yes" />
        <meta name="geo.region" content="BR-SC" />
        <meta name="geo.placename" content="Florianópolis" />
        {/* Pino do Taipei no Google Maps (business.geo em src/lib/site.ts). Até 22/12/2026 estava
            -27.4817;-48.5208, uns 6 km ao norte de Cacupé. */}
        <meta name="geo.position" content={`${business.geo.latitude};${business.geo.longitude}`} />
        <meta name="ICBM" content={`${business.geo.latitude}, ${business.geo.longitude}`} />
      </head>
      <body className="antialiased">
        <JsonLd data={organizationSchema} />
        <JsonLd data={businessSchema} />
        <JsonLd data={websiteSchema} />
        {children}
        <Tracking />
      </body>
    </html>
  );
}
