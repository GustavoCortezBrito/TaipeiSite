"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import EventosContactSection from "@/components/EventosContactSection";
import { motion } from "framer-motion";
import { trackInstagramClick, trackWhatsAppClick } from "@/lib/analytics";
import { Calendar, Users, Sparkles, Heart, Briefcase, PartyPopper, Camera, Music, UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Ornamento from "@/components/Ornamento";
import PageHero, { botaoPrincipal, botaoSecundario } from "@/components/PageHero";
import TrackingLink from "@/components/TrackingLink";

export default function EspacoEventos() {
  const eventTypes = [
    {
      icon: Heart,
      title: "Eventos Sociais",
      description: "Aniversários, formaturas, casamentos e celebrações especiais",
      link: "/service-page/eventos-sociais",
      color: "from-taipei-red to-taipei-brown"
    },
    {
      icon: Briefcase,
      title: "Eventos Corporativos",
      description: "Workshops, confraternizações e encontros empresariais",
      link: "/service-page/eventos-corporativos-em-florianopolis",
      color: "from-taipei-brown to-taipei-sage"
    }
  ];

  const features = [
    {
      icon: Users,
      title: "Capacidade Flexível",
      description: "Espaço adaptável para eventos de 20 a 100 pessoas"
    },
    {
      icon: Camera,
      title: "Vista Privilegiada",
      description: "Cenário perfeito para fotos com vista para o mar"
    },
    {
      icon: UtensilsCrossed,
      title: "Gastronomia Personalizada",
      description: "Menu customizado para seu evento"
    },
    {
      icon: Music,
      title: "Infraestrutura Completa",
      description: "Som, iluminação e decoração inclusos"
    },
    {
      icon: Sparkles,
      title: "Experiência Única",
      description: "Atendimento personalizado e ambiente sofisticado"
    },
    {
      icon: PartyPopper,
      title: "Celebrações Memoráveis",
      description: "Cada detalhe pensado para seu momento especial"
    }
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <PageHero
          titulo="Espaço para Eventos em Florianópolis"
          subtitulo="Celebre momentos especiais em um ambiente único com vista para o mar"
          imagem={{ src: "/images/eventos/bar-eventos.jpg", alt: "Espaço para eventos no Taipei Coffee House", posicao: "object-[center_35%]" }}
          trilha={[{ nome: "Espaço para Eventos" }]}
          selo={<><span className="font-serif text-taipei-red">Eventos sociais</span> e corporativos</>}
        >
          <a href="#contato-eventos" className={botaoPrincipal}>
            Solicitar Orçamento
          </a>
          <TrackingLink href="https://wa.me/5548985008964" trackingType="whatsapp" ctaName="whatsapp_topo_eventos" clickLocation="Eventos - Topo" target="_blank" className={botaoSecundario}>
            Falar no WhatsApp
          </TrackingLink>
        </PageHero>

        {/* Tipos de Eventos */}
        <section className="py-16 md:py-24 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            <AnimatedSection>
              <h2 className="text-4xl md:text-5xl font-serif text-taipei-red text-center mb-4">Tipos de Eventos</h2>
              <Ornamento className="mb-12" />
            </AnimatedSection>

            {/* Eventos Images */}
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true }}
  transition={{ delay: 0.2 }}
  className="relative h-80 rounded-2xl overflow-hidden shadow-lg"
>
  <Image
    src="/images/hero/hero-main.jpg"
    alt="Decoração de eventos exclusivos com balões de frente para o mar"
    fill
    sizes="(min-width: 768px) 50vw, 100vw"
    className="object-cover"
  />
</motion.div>
<motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true }}
  className="relative h-80 rounded-2xl overflow-hidden shadow-lg"
>
  <Image
    src="/images/eventos/espaco-2andar.jpg"
    alt="Espaço do segundo andar para eventos"
    fill
    sizes="(min-width: 768px) 50vw, 100vw"
    className="object-cover"
  />
</motion.div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {eventTypes.map((type, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ y: -10 }}
                >
                  <Link href={type.link}>
                    <div className={`bg-gradient-to-br ${type.color} p-12 rounded-3xl text-white shadow-xl hover:shadow-2xl transition-all cursor-pointer h-full`}>
                      <type.icon className="mb-6" size={64} />
                      <h3 className="text-3xl font-serif mb-4">{type.title}</h3>
                      <p className="text-lg opacity-90 mb-6">{type.description}</p>
                      <span className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full text-sm font-semibold">
                        Saiba Mais →
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-taipei-cream to-white">
          <div className="container mx-auto max-w-7xl">
            <AnimatedSection>
              <h2 className="text-4xl md:text-5xl font-serif text-taipei-red text-center mb-4">O Que Oferecemos</h2>
              <Ornamento className="mb-16" />
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="cartao cartao-interativo p-6 md:p-7"
                >
                  <span className="selo-icone mb-5">
                    <feature.icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-serif text-taipei-red mb-2">{feature.title}</h3>
                  <p className="text-taipei-ink text-[15px] md:text-base leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Processo */}
        <AnimatedSection className="py-16 md:py-24 px-4 bg-white">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-4xl md:text-5xl font-serif text-taipei-red text-center mb-4">Como Funciona</h2>
            <Ornamento className="mb-16" />

            <div className="space-y-8">
              {[
                { step: "01", title: "Contato Inicial", description: "Entre em contato conosco pelo WhatsApp ou Instagram para agendar uma visita" },
                { step: "02", title: "Visita ao Espaço", description: "Conheça nosso espaço e discuta os detalhes do seu evento" },
                { step: "03", title: "Proposta Personalizada", description: "Receba um orçamento customizado para suas necessidades" },
                { step: "04", title: "Planejamento", description: "Trabalhamos juntos nos detalhes: menu, decoração e logística" },
                { step: "05", title: "Seu Evento", description: "Relaxe e aproveite enquanto cuidamos de tudo" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="bg-taipei-red text-white w-16 h-16 rounded-full flex items-center justify-center font-serif text-xl flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif text-taipei-red mb-2">{item.title}</h3>
                    <p className="text-taipei-ink text-lg">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* CTA */}
        <AnimatedSection className="py-16 md:py-24 px-4 bg-gradient-to-br from-taipei-red via-[#97403f] to-taipei-espresso text-white">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Pronto para Celebrar?</h2>
            <p className="text-xl mb-10 opacity-90">
              Entre em contato e vamos criar juntos um evento inesquecível
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="https://wa.me/5548985008964"
                onClick={() => trackWhatsAppClick({ cta_name: "whatsapp_cta_final_eventos", click_location: "Eventos - CTA final", link_text: "WhatsApp" })}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-taipei-red px-10 py-4 rounded-full font-semibold hover:bg-taipei-cream transition-colors"
              >
                WhatsApp
              </motion.a>
              <motion.a
                href="https://www.instagram.com/taipeicoffeehouse/"
                onClick={() => trackInstagramClick({ cta_name: "instagram_cta_final_eventos", click_location: "Eventos - CTA final", link_text: "Instagram" })}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-10 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors"
              >
                Instagram
              </motion.a>
            </div>
          </div>
        </AnimatedSection>

        <EventosContactSection 
          title="Solicite um Orçamento"
          subtitle="Entre em contato para receber uma proposta personalizada para o seu evento"
          formTitle="Solicite um Orçamento"
          formType="eventos"
          pageName="Espaço de Eventos"
        />
      </main>
      <Footer />
    </>
  );
}
