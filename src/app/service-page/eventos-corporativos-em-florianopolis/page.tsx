"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AnimatedSection from "@/components/AnimatedSection";
import EventosContactSection from "@/components/EventosContactSection";
import { motion } from "framer-motion";
import { trackInstagramClick, trackWhatsAppClick } from "@/lib/analytics";
import { Briefcase, Users, Coffee, Presentation, Wifi, Clock } from "lucide-react";
import Image from "next/image";
import Testimonials from "@/components/Testimonials";
import Ornamento from "@/components/Ornamento";
import PageHero, { botaoPrincipal, botaoSecundario } from "@/components/PageHero";
import TrackingLink from "@/components/TrackingLink";

const spaceImages = [
  { src: "/images/eventos/espaco-frente-eventos.jpg", alt: "Área externa com vista para o mar de Cacupé" },
  { src: "/images/eventos/espaco-2andar.jpg", alt: "Salão do segundo andar para eventos corporativos" },
  { src: "/images/hero/hero-vista.jpg", alt: "Fachada e deck externo do Taipei Coffee House ao entardecer" },
  { src: "/images/sobre/historia.jpg", alt: "Salão térreo com vista panorâmica para a baía de Cacupé" },
  { src: "/images/pessoas-evento.jpg", alt: "Encontro empresarial e networking no Taipei Coffee House" },
  { src: "/images/eventos-edited.jpg", alt: "Brinde e confraternização de equipe no Taipei" },
];

export default function EventosCorporativos() {
  const services = [
    { icon: Presentation, title: "Workshops e Treinamentos", description: "Espaço equipado para apresentações e capacitações" },
    { icon: Users, title: "Confraternização de Empresa", description: "Ambiente acolhedor para integração e celebração de equipes" },
    { icon: Coffee, title: "Coffee Breaks", description: "Pausas estratégicas com cafés especiais e snacks" },
    { icon: Briefcase, title: "Reuniões Executivas", description: "Ambiente profissional e inspirador à beira-mar" },
  ];

  const infrastructure = [
    { icon: Wifi, text: "Wi-Fi de alta velocidade" },
    { icon: Presentation, text: "Projetor e tela" },
    { icon: Coffee, text: "Coffee break incluso" },
    { icon: Clock, text: "Flexibilidade de horários" },
    { icon: Users, text: "Até 200 pessoas" },
    { icon: Briefcase, text: "Estacionamento" },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen">

        {/* Hero */}
        <PageHero
          titulo="Eventos Corporativos e Confraternizações"
          subtitulo="O ambiente perfeito para reuniões, workshops e confraternização de empresa em Florianópolis"
          imagem={{ src: "/images/eventos/espaco-2andar.jpg", alt: "Salão do segundo andar do Taipei Coffee House, preparado para eventos corporativos", posicao: "object-center" }}
          trilha={[{ nome: "Espaço para Eventos", caminho: "/espaco-eventos-florianopolis" }, { nome: "Eventos Corporativos" }]}
          selo={<><span className="font-serif text-taipei-red">Reuniões</span>, workshops e confraternizações</>}
        >
          <a href="#contato-eventos" className={botaoPrincipal}>
            Solicitar Orçamento
          </a>
          <TrackingLink href="https://wa.me/5548985008964" trackingType="whatsapp" ctaName="whatsapp_topo_corporativos" clickLocation="Corporativos - Topo" target="_blank" className={botaoSecundario}>
            Falar no WhatsApp
          </TrackingLink>
        </PageHero>

        {/* Intro */}
        <AnimatedSection className="py-16 md:py-24 px-4 bg-white">
          <div className="container mx-auto max-w-4xl text-center texto-corrido">
            <h2 className="text-4xl font-serif text-taipei-red mb-6">Inspire Sua Equipe</h2>
            <Ornamento className="mb-8" />
            <p className="text-xl text-taipei-ink leading-relaxed">
              Nosso espaço em Cacupé oferece o ambiente ideal para eventos corporativos e confraternização de empresa
              que combinam produtividade com bem-estar. Com vista para o mar e infraestrutura completa,
              proporcionamos experiências que vão além do convencional.
            </p>
          </div>
        </AnimatedSection>

        {/* Servicos */}
        <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-taipei-cream to-white">
          <div className="container mx-auto max-w-6xl">
            <AnimatedSection>
              <h2 className="text-4xl font-serif text-taipei-red text-center mb-4">Nossos Serviços</h2>
              <Ornamento className="mb-16" />
            </AnimatedSection>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((s, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="cartao cartao-interativo p-6 md:p-7"
                >
                  <span className="selo-icone mb-5">
                    <s.icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-serif text-taipei-red mb-2">{s.title}</h3>
                  <p className="text-taipei-ink text-[15px] md:text-base leading-relaxed">{s.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Galeria */}
        <section className="py-16 md:py-24 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            <AnimatedSection>
              <h2 className="text-4xl font-serif text-taipei-red text-center mb-4">Nosso Espaço</h2>
              <Ornamento className="mb-16" />
            </AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {spaceImages.map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                  className="relative h-56 md:h-72 rounded-2xl overflow-hidden shadow-lg"
                >
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-taipei-brown/30 to-transparent" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Infraestrutura */}
        <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-taipei-cream to-white">
          <div className="container mx-auto max-w-6xl">
            <AnimatedSection>
              <h2 className="text-4xl font-serif text-taipei-red text-center mb-4">Infraestrutura</h2>
              <Ornamento className="mb-16" />
            </AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {infrastructure.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-white p-6 rounded-xl text-center border border-taipei-beige/30 shadow-sm"
                >
                  <item.icon className="text-taipei-red mx-auto mb-3" size={32} />
                  <p className="text-taipei-ink font-medium">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Por que escolher */}
        <AnimatedSection className="py-16 md:py-24 px-4 bg-white">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-4xl font-serif text-taipei-red text-center mb-4">Por Que Escolher o Taipei?</h2>
            <Ornamento className="mb-16" />
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { title: "Localização Privilegiada", description: "Em Cacupé, com fácil acesso e estacionamento, proporcionando comodidade para todos os participantes." },
                { title: "Ambiente Inspirador", description: "Vista para o mar e design acolhedor que estimula criatividade e produtividade." },
                { title: "Gastronomia de Qualidade", description: "Coffee breaks e refeições preparadas com ingredientes frescos e apresentação impecável." },
                { title: "Atendimento Personalizado", description: "Equipe dedicada para garantir que cada detalhe do seu evento seja perfeito." },
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-taipei-cream p-8 rounded-2xl border-l-4 border-taipei-red"
                >
                  <h3 className="text-2xl font-serif text-taipei-red mb-4">{benefit.title}</h3>
                  <p className="text-taipei-ink leading-relaxed">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <Testimonials />

        {/* CTA */}
        <AnimatedSection className="py-16 md:py-24 px-4 bg-gradient-to-br from-taipei-red via-[#97403f] to-taipei-espresso text-white relative overflow-hidden">
          <motion.div
            className="absolute inset-0 opacity-10"
            animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
            style={{ backgroundImage: "radial-gradient(circle, white 2px, transparent 2px)", backgroundSize: "50px 50px" }}
          />
          <div className="container mx-auto max-w-4xl text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Vamos Planejar Seu Evento?</h2>
            <p className="text-xl mb-10 opacity-90">Entre em contato para receber uma proposta personalizada</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a href="https://wa.me/5548985008964" onClick={() => trackWhatsAppClick({ cta_name: "whatsapp_cta_final_eventos_corporativos", click_location: "Eventos Corporativos - CTA final", link_text: "Solicitar Orçamento" })} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-white text-taipei-red px-10 py-4 rounded-full font-semibold hover:bg-taipei-cream transition-colors">
                Solicitar Orçamento
              </motion.a>
              <motion.a href="https://www.instagram.com/taipeicoffeehouse/" onClick={() => trackInstagramClick({ cta_name: "instagram_cta_final_eventos_corporativos", click_location: "Eventos Corporativos - CTA final", link_text: "Ver no Instagram" })} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="border-2 border-white text-white px-10 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors">
                Ver no Instagram
              </motion.a>
            </div>
          </div>
        </AnimatedSection>

        <EventosContactSection 
          title="Solicite um Orçamento"
          subtitle="Entre em contato para receber uma proposta personalizada para o seu evento corporativo"
          formTitle="Solicite um Orçamento"
          formType="eventos"
          pageName="Eventos Corporativos"
        />
      </main>
      <Footer />
    </>
  );
}