"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import ContactSection from "@/components/ContactSection";
import { motion } from "framer-motion";
import { Clock, UtensilsCrossed, Coffee, Sparkles, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { trackMenuClick } from "@/lib/analytics";
import Ornamento from "@/components/Ornamento";
import PageHero, { botaoPrincipal, botaoSecundario } from "@/components/PageHero";
import TrackingLink from "@/components/TrackingLink";
import { business } from "@/lib/site";

const brunchMain = {
  name: "Brunch Taipei",
  description:
    "Mini croissants puros, mini pão de queijo, fatia de bolo, fatia de pão de campanha, maçã, fatias de mussarela, fatias de presunto, ramekin de manteiga, ramekin de geleia (do nosso empório), suco de laranja, café com leite ou chocolate quente.",
};

const adicionais = [
  { name: "Porção de Shitake na Manteiga" },
  { name: "Iogurte Natural com Granola" },
  { name: "Ovo Estalado" },
  { name: "Ovo Pochê ou Cremoso c/ Nata" },
  { name: "Fatias de Bacon Crocante" },
  { name: "Pão sem Glúten" },
  { name: "Pesto de Beterraba" },
];

export default function Brunch() {
  const highlights = [
    {
      icon: Clock,
      title: "Finais de Semana",
      description: "Sábado e Domingo, 10h às 13h · Sem reserva",
    },
    {
      icon: UtensilsCrossed,
      title: "Menu Completo",
      description: "Opções doces e salgadas",
    },
    {
      icon: Coffee,
      title: "Cafés Especiais",
      description: "Harmonização perfeita",
    },
    {
      icon: Sparkles,
      title: "Vista para o Mar",
      description: "Ambiente único em Cacupé",
    },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <PageHero
          titulo="Brunch em Florianópolis"
          subtitulo="Brunch à beira-mar em Cacupé"
          descricao={
            <p>
              Servido aos sábados e domingos, das 10h às 13h, com cafés especiais, pratos autorais e vista para o mar. Aos
              finais de semana não fazemos reservas.
            </p>
          }
          imagem={{ src: "/images/brunch/brunch-hero.jpg", alt: "Brunch do Taipei Coffee House em Cacupé", posicao: "object-[center_40%]" }}
          trilha={[{ nome: "Brunch" }]}
          selo={<><span className="font-serif text-taipei-red">Sábados e domingos</span> · 10h às 13h</>}
        >
          <TrackingLink href="/menu" trackingType="menu" ctaName="menu_topo_brunch" clickLocation="Brunch - Topo" className={botaoPrincipal}>
            Ver o cardápio completo
          </TrackingLink>
          <TrackingLink href={business.rotaUrl} trackingType="como_chegar" ctaName="rota_topo_brunch" clickLocation="Brunch - Topo" target="_blank" className={botaoSecundario}>
            Como chegar
          </TrackingLink>
        </PageHero>

        {/* Highlights */}
        <section className="py-16 md:py-20 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            {/* Brunch Images */}
            {/* A foto da moça no deck já aparece no topo; aqui ficam as outras duas, lado a lado */}
            <div className="grid grid-cols-2 gap-3 md:gap-6 mb-10 md:mb-12">
              {[
                { src: "/images/brunch/brunch-2.jpg", alt: "Mesa do brunch com pães, bolos, frutas e frios" },
                { src: "/images/brunch/brunch-mesa.jpg", alt: "Prato servido no Taipei Coffee House" },
              ].map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative h-56 md:h-96 rounded-[1.5rem] overflow-hidden shadow-[0_20px_40px_-24px_rgb(74_56_50/0.6)]"
                >
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1152px) 560px, 50vw" className="object-cover" />
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="cartao cartao-interativo p-5 md:p-6"
                >
                  <span className="selo-icone mb-4">
                    <item.icon size={24} aria-hidden="true" />
                  </span>
                  <p className="font-serif text-lg md:text-xl text-taipei-red mb-1.5">{item.title}</p>
                  <p className="text-sm md:text-[15px] leading-relaxed text-taipei-ink">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Cardápio Real */}
        <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-white to-taipei-cream">
          <div className="container mx-auto max-w-4xl">
            <AnimatedSection>
              <h2 className="text-4xl md:text-5xl font-serif text-taipei-red text-center mb-2">
                Brunch Especial Taipei
              </h2>
              <p className="text-center text-taipei-ink mb-2">Sábado e Domingo — das 10h às 13h</p>
              <p className="text-center text-sm font-medium text-taipei-red mb-4">
                Aos finais de semana não fazemos reservas.
              </p>
              <Ornamento className="mb-14" />
            </AnimatedSection>

            {/* Brunch Principal */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl p-8 shadow-lg border border-taipei-beige/30 mb-10"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="text-2xl font-serif text-taipei-red">{brunchMain.name}</h3>
              </div>
              <p className="text-taipei-ink leading-relaxed">{brunchMain.description}</p>
            </motion.div>

            {/* Adicionais */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-lg border border-taipei-beige/30"
            >
              <div className="flex items-center gap-3 mb-6">
                <Plus className="text-taipei-red flex-shrink-0" size={22} />
                <h3 className="text-2xl font-serif text-taipei-red">Adicionais</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {adicionais.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06 }}
                    className="flex items-center py-3 px-4 rounded-xl bg-taipei-cream hover:bg-taipei-beige/40 transition-colors"
                  >
                    <span className="text-taipei-ink font-medium">{item.name}</span>
                  </motion.div>
                ))}
              </div>
              <p className="mt-6 text-sm text-taipei-ink leading-relaxed">
                Além do Brunch Taipei, nosso cardápio traz cafés especiais de microlotes (acima de 85 pontos SCAA),
                matcha, croissants, bruschettas, omeletes, baos artesanais, guiozas, tortas e opções com pão sem glúten e
                leite vegetal.{" "}
                <Link
                  href="/menu"
                  onClick={() => trackMenuClick({ cta_name: "menu_texto_brunch", click_location: "Brunch - Texto", link_text: "Ver cardápio completo com preços", link_url: "/menu" })}
                  className="text-taipei-red font-semibold underline underline-offset-2 hover:text-taipei-brown"
                >
                  Ver cardápio completo com preços
                </Link>
                .
              </p>
            </motion.div>
          </div>
        </section>

        {/* Experiência */}
        <AnimatedSection className="py-16 md:py-24 px-4 bg-taipei-red text-white">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Uma Experiência Completa</h2>
              <Ornamento claro className="mb-8" />
            </div>

            <div className="max-w-xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl flex flex-col"
              >
                <h3 className="text-2xl font-serif mb-4">Ambiente Único e Atendimento no Fim de Semana</h3>
                <p className="opacity-90 leading-relaxed mb-4">
                  Desfrute do seu brunch em um ambiente sofisticado e acolhedor, com vista privilegiada
                  para o mar de Cacupé, espaço kids para as crianças e área externa pet friendly.
                </p>
                <p className="opacity-95 leading-relaxed mb-6 font-medium">
                  Aos finais de semana não fazemos reservas. Durante a semana, recomendamos reserva para
                  grupos acima de 6 pessoas pelo WhatsApp (48) 98500-8964.
                </p>
                <div className="flex flex-wrap gap-3 mt-auto">
                  <Link
                    href="/menu"
                    onClick={() => trackMenuClick({ cta_name: "menu_cta_brunch", click_location: "Brunch - CTA", link_text: "Ver Cardápio Completo", link_url: "/menu" })}
                    className="inline-block bg-white text-taipei-red px-7 py-3 rounded-full font-semibold hover:bg-taipei-cream transition-colors"
                  >
                    Ver Cardápio Completo
                  </Link>
                  <Link
                    href="/sobre-o-taipei"
                    className="inline-block border-2 border-white text-white px-7 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
                  >
                    Conheça o Espaço
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </AnimatedSection>

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
