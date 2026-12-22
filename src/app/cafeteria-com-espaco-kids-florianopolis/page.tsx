"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import Testimonials from "@/components/Testimonials";
import AnimatedSection from "@/components/AnimatedSection";
import TrackingLink from "@/components/TrackingLink";
import { motion } from "framer-motion";
import { Baby, Dog, Trees, Coffee, Users, Sun, Sparkles, Smile } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { trackMenuClick } from "@/lib/analytics";
import Ornamento from "@/components/Ornamento";
import PageHero, { botaoPrincipal, botaoSecundario } from "@/components/PageHero";
import { business } from "@/lib/site";

const features = [
  { icon: Baby, title: "Espaço Kids Seguro", description: "Área dedicada onde as crianças podem circular com liberdade e tranquilidade." },
  { icon: Sparkles, title: "Cantinho de Brincar", description: "Um espaço convidativo e aconchegante repleto de brinquedos que encantam as crianças." },
  { icon: Coffee, title: "Café para os Pais", description: "Aproveite nossos cafés especiais e gastronomia autoral com calma." },
  { icon: Dog, title: "Pet Friendly", description: "Seu pet é bem-vindo em nossas áreas externas." },
  { icon: Trees, title: "Área Externa", description: "Espaço ao ar livre integrado à natureza de Cacupé." },
  { icon: Users, title: "Para Toda a Família", description: "Mesas ideais para famílias e grupos de todos os tamanhos." },
  { icon: Sun, title: "Atmosfera Tranquila", description: "Ambiente acolhedor para aproveitar sem pressa." },
  { icon: Smile, title: "Momentos Memoráveis", description: "Um lugar onde crianças, adultos e pets criam memórias juntos." },
];

export default function CafeteriaComEspacoKids() {
  return (
    <>
      <Header />
      <main className="min-h-screen">

        {/* Hero */}
        <PageHero
          titulo="Café e Restaurante com Espaço Kids em Florianópolis"
          subtitulo="Um lugar pet friendly onde famílias também se sentem em casa"
          imagem={{ src: "/images/parquinho-kids-cacupe.jpg", alt: "Espaço kids do Taipei Coffee House em Cacupé", posicao: "object-[center_65%]" }}
          trilha={[{ nome: "Cafeteria com Espaço Kids" }]}
          selo={<><span className="font-serif text-taipei-red">Espaço kids</span> · área externa pet friendly</>}
        >
          <TrackingLink href="/menu" trackingType="menu" ctaName="menu_topo_kids" clickLocation="Espaço Kids - Topo" className={botaoPrincipal}>
            Ver o cardápio
          </TrackingLink>
          <TrackingLink href={business.rotaUrl} trackingType="como_chegar" ctaName="rota_topo_kids" clickLocation="Espaço Kids - Topo" target="_blank" className={botaoSecundario}>
            Como chegar
          </TrackingLink>
        </PageHero>

        {/* Intro */}
        <section className="py-16 md:py-24 px-4 bg-white relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-taipei-red to-transparent" />
          <div className="container mx-auto max-w-4xl text-center texto-corrido">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="text-4xl md:text-5xl font-serif text-taipei-red mb-6">Um Lugar para Toda a Família</h2>
              <Ornamento className="mb-8" />
              <p className="text-xl text-taipei-ink leading-relaxed mb-4">
                No Taipei Coffee House, acreditamos que bons momentos à mesa devem poder ser vividos por todos
                — inclusive por quem chega acompanhado de crianças.
              </p>
              <p className="text-xl text-taipei-ink leading-relaxed mb-4">
                Por isso criamos um espaço acolhedor em Cacupé, Florianópolis, onde café especial, gastronomia
                e natureza convivem em harmonia.
              </p>
              <p className="text-xl text-taipei-ink leading-relaxed">
                Aqui, pais podem relaxar enquanto as crianças exploram o ambiente com liberdade e segurança.
                Mais do que uma cafeteria, o Taipei é um espaço gastronômico pensado para encontros, pausas
                e experiências memoráveis.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Espaco Kids — imagem + texto lado a lado */}
        <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-taipei-cream to-white">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
              >
                {/* A foto do parquinho já está no topo da página; aqui, famílias com crianças no gramado */}
                <Image
                  src="/images/hero/hero-main.jpg"
                  alt="Famílias e crianças reunidas no gramado do Taipei Coffee House"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: "center 70%" }}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <h2 className="text-3xl md:text-4xl font-serif text-taipei-red mb-6">Um lugar pensado para famílias</h2>
                <Ornamento alinhamento="inicio" className="mb-6" />
                <p className="text-taipei-ink leading-relaxed mb-4">
                  Encontrar um café ou restaurante com espaço kids em Florianópolis nem sempre é fácil.
                  Muitos lugares são pensados apenas para adultos. No Taipei, acreditamos que momentos
                  em família merecem um ambiente onde todos se sintam bem-vindos.
                </p>
                <p className="text-taipei-ink font-medium mb-3">Nosso espaço oferece:</p>
                <ul className="space-y-2 text-taipei-ink">
                  {["Ambiente amplo e confortável", "Área externa integrada à natureza", "Espaço onde crianças podem circular com tranquilidade", "Mesas ideais para famílias e grupos", "Atmosfera tranquila para aproveitar sem pressa"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-taipei-red rounded-full flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-taipei-ink leading-relaxed mt-4">
                  Enquanto os pequenos se divertem, os adultos podem aproveitar o café com calma e conferir nossas opções infantis no{" "}
                  <Link
                    href="/menu"
                    onClick={() => trackMenuClick({ cta_name: "menu_texto_kids", click_location: "Kids - Texto", link_text: "cardápio completo", link_url: "/menu" })}
                    className="text-taipei-red font-medium underline underline-offset-2 hover:text-taipei-brown"
                  >
                    cardápio completo
                  </Link>
                  .
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Pet Friendly — texto + imagem lado a lado (invertido) */}
        <section className="py-16 md:py-24 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <Dog className="text-taipei-red" size={48} />
                  <h2 className="text-3xl md:text-4xl font-serif text-taipei-red">Café Pet Friendly em Florianópolis</h2>
                </div>
                <Ornamento alinhamento="inicio" className="mb-6" />
                <p className="text-taipei-ink leading-relaxed mb-4">
                  Sabemos que muitos momentos especiais incluem também os companheiros de quatro patas.
                </p>
                <p className="text-taipei-ink leading-relaxed mb-4">
                  Por isso, o Taipei Coffee House é pet friendly em suas áreas externas.
                  Assim, é possível aproveitar o espaço com:
                </p>
                <ul className="space-y-2 text-taipei-ink mb-4">
                  {["Crianças", "Amigos", "Família", "E também com seu pet"].map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-taipei-red rounded-full flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-taipei-ink leading-relaxed">
                  O resultado é um ambiente vivo, acolhedor e cheio de encontros.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
              >
                <Image
                  src="/images/pet-friendly-cacupe.jpg"
                  alt="Pet friendly no Taipei Coffee House"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features grid */}
        <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-taipei-cream to-white">
          <div className="container mx-auto max-w-6xl">
            <AnimatedSection>
              <h2 className="text-4xl font-serif text-taipei-red text-center mb-4">O Que Oferecemos</h2>
              <Ornamento className="mb-16" />
            </AnimatedSection>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((f, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="cartao cartao-interativo p-5 md:p-6"
                >
                  <span className="selo-icone mb-4">
                    <f.icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-taipei-red text-lg md:text-xl mb-1.5">{f.title}</h3>
                  <p className="text-taipei-ink text-sm md:text-[15px] leading-relaxed">{f.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Refugio gastronômico — CTA escuro */}
        <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-taipei-red via-[#97403f] to-taipei-espresso text-white relative overflow-hidden">
          <motion.div
            className="absolute inset-0 opacity-10"
            animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
            style={{ backgroundImage: "radial-gradient(circle, white 2px, transparent 2px)", backgroundSize: "50px 50px" }}
          />
          <div className="container mx-auto max-w-3xl text-center texto-corrido relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-serif mb-6"
            >
              Um refúgio gastronômico em Cacupé
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg opacity-90 leading-relaxed mb-10"
            >
              Localizado em Cacupé, uma das regiões mais tranquilas e charmosas de Florianópolis,
              o Taipei combina boa gastronomia, paisagem e hospitalidade. O espaço é ideal para
              café da manhã em família,{" "}
              <Link href="/brunch" className="underline underline-offset-2 hover:text-taipei-cream">
                brunch de fim de semana
              </Link>
              , encontros tranquilos durante a tarde e momentos especiais ao pôr do sol.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <TrackingLink
                href="https://wa.me/5548985008964"
                trackingType="whatsapp"
                ctaName="whatsapp_kids_venha_familia"
                clickLocation="Kids Page - CTA Section"
                target="_blank"
                className="inline-block bg-white text-taipei-red px-10 py-4 rounded-full font-semibold hover:bg-taipei-cream transition-colors shadow-lg"
              >
                Venha com Toda a Família
              </TrackingLink>
            </motion.div>
          </div>
        </section>

        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
