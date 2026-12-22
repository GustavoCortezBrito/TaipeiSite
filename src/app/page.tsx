"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import dynamic from "next/dynamic";
import AnimatedSection from "@/components/AnimatedSection";
import FAQ from "@/components/FAQ";
import InstagramFeed from "@/components/InstagramFeed";
import ContactSection from "@/components/ContactSection";
import Testimonials from "@/components/Testimonials";
import TrackingLink from "@/components/TrackingLink";
import AvisoFeriados from "@/components/AvisoFeriados";
import { business } from "@/lib/site";
import { trackMenuClick } from "@/lib/analytics";
import { motion } from "framer-motion";
import { Coffee, UtensilsCrossed, Calendar, Sparkles, ArrowRight, MapPin, Phone, Clock } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Ornamento from "@/components/Ornamento";

// O botão do WhatsApp carrega depois da página: a biblioteca tem 319 kB (traz som e imagens
// embutidos) e entrava no JavaScript inicial da home e do cardápio (22/12/2026).
const WhatsAppButtonTracked = dynamic(() => import("@/components/WhatsAppButtonTracked"), { ssr: false });

function FotoMosaico({ src, alt, proporcao, legenda }: { src: string; alt: string; proporcao: string; legenda?: string }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`relative ${proporcao} overflow-hidden rounded-[1.4rem] bg-taipei-beige/30 shadow-[0_20px_40px_-24px_rgb(74_56_50/0.6)]`}
    >
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 230px, 45vw" className="object-cover" />
      {legenda && (
        <figcaption className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 font-serif text-xs italic text-taipei-red shadow-sm backdrop-blur-sm">
          {legenda}
        </figcaption>
      )}
    </motion.figure>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <WhatsAppButtonTracked />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/eventos/espaco-frente-eventos.jpg"
              alt="Lounge de eventos do Taipei"
              fill
              sizes="100vw"
              className="object-cover object-center md:object-[center_35%] hero-ken-burns"
              priority
              quality={75}
            />
            <div className="absolute inset-0 hero-overlay" />
          </div>

          {/* Animated Background Elements */}
          <motion.div
            className="absolute inset-0 opacity-10 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
            transition={{ duration: 2 }}
          >
            <div className="absolute top-20 left-10 w-72 h-72 bg-taipei-red rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-taipei-sage rounded-full blur-3xl" />
          </motion.div>

          <div className="container mx-auto px-4 relative z-20 pt-16 md:pt-0 pb-20 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="sobretitulo text-taipei-cream/90 mb-5">Café · Brunch · Restaurante</p>
              <motion.h1
                className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Taipei Coffee House Florianópolis
              </motion.h1>
            </motion.div>

            <motion.p
              className="text-xl md:text-2xl lg:text-3xl text-taipei-cream mb-4 max-w-3xl mx-auto font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Restaurante e Café em Florianópolis com Vista para o Mar
            </motion.p>

            <motion.p
              className="text-base md:text-lg text-white/80 mb-10 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Brunch, almoço, cafés especiais e eventos em Cacupé. Uma experiência gastronômica com influência asiática.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Link
                href="/menu"
                onClick={() => trackMenuClick({ cta_name: "menu_hero_home", click_location: "Home - Hero", link_text: "Conhecer Nosso Cardápio", link_url: "/menu" })}
                className="group bg-taipei-red text-white px-8 py-4 rounded-full hover:bg-taipei-brown transition-all hover:shadow-2xl inline-flex items-center justify-center gap-2 relative overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                <UtensilsCrossed size={20} />
                Conhecer Nosso Cardápio
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/espaco-eventos-florianopolis"
                className="group border-2 border-white bg-taipei-espresso/70 text-white hover:bg-white hover:text-taipei-red px-8 py-4 rounded-full transition-colors duration-300 hover:shadow-2xl inline-flex items-center justify-center gap-2"
              >
                <Calendar size={20} />
                Explorar Nossos Eventos
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <motion.ul
              className="mt-10 flex flex-wrap justify-center gap-2 text-sm text-white/90"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              aria-label="Destaques do Taipei"
            >
              {["Terça a domingo", "Vista para o mar", "Espaço kids", "Pet friendly"].map((fato) => (
                <li key={fato} className="rounded-full border border-white/30 bg-taipei-espresso/70 px-4 py-1.5 text-white backdrop-blur-sm">
                  {fato}
                </li>
              ))}
            </motion.ul>
          </div>
        </section>

        {/* Sobre Section */}
        <AnimatedSection id="sobre" className="py-16 md:py-24 px-4 bg-white relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-taipei-red to-transparent" />
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="sobretitulo text-taipei-red mb-3">Nossa casa</p>
              <h2 className="text-4xl md:text-5xl font-serif text-taipei-red mb-6">Sobre o Taipei Coffee House</h2>
              <Ornamento />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Text content - left side */}
              <div className="lg:col-span-7 space-y-6 text-lg md:text-xl text-taipei-ink leading-relaxed">
                <p>
                  Localizado em Cacupé, um dos bairros mais charmosos de Florianópolis, o Taipei Coffee House é muito mais
                  que um simples café ou restaurante. Somos um espaço de experiências, onde cada visita se transforma em
                  um momento especial de conexão, sabor e contemplação.
                </p>

                <div className="grid md:grid-cols-2 gap-6 mt-8">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-taipei-cream p-6 rounded-2xl ring-1 ring-inset ring-taipei-beige/50"
                  >
                    <p className="text-xl font-serif text-taipei-red mb-3 font-semibold">Nossa Essência</p>
                    <p className="text-base leading-relaxed">
                      Combinamos gastronomia autoral com influência asiática, cafés especiais selecionados e um ambiente
                      sofisticado com vista privilegiada para o mar. Cada detalhe foi pensado para proporcionar uma
                      experiência sensorial única, onde tradição e contemporaneidade se encontram.
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-taipei-cream p-6 rounded-2xl ring-1 ring-inset ring-taipei-beige/50"
                  >
                    <p className="text-xl font-serif text-taipei-red mb-3 font-semibold">Localização Privilegiada</p>
                    <p className="text-base leading-relaxed">
                      Em Cacupé, oferecemos não apenas uma refeição, mas uma experiência completa. Nossa vista para o mar
                      de Florianópolis cria o cenário perfeito para brunches relaxantes, almoços especiais, encontros de
                      negócios ou celebrações memoráveis com família e amigos.
                    </p>
                  </motion.div>
                </div>

                <p className="pt-2">
                  Seja para um café da manhã tranquilo, um{" "}
                  <Link href="/brunch" className="text-taipei-red font-medium underline underline-offset-2 hover:text-taipei-brown">
                    brunch em Florianópolis
                  </Link>{" "}
                  no fim de semana, um almoço no nosso{" "}
                  <Link href="/restaurante-em-cacupe" className="text-taipei-red font-medium underline underline-offset-2 hover:text-taipei-brown">
                    restaurante em Cacupé
                  </Link>{" "}
                  ou um evento especial, o Taipei Coffee House é o destino ideal para quem busca qualidade, acolhimento e uma experiência gastronômica
                  diferenciada em Florianópolis. Venha descobrir por que somos referência em cafés especiais e gastronomia
                  autoral na região.
                </p>
              </div>

              {/* Fotos da história: mosaico em duas colunas desencontradas (antes eram duas colagens
                  sobrepostas, que deixavam um vão grande no computador e ocupavam quase uma tela no celular) */}
              <div className="lg:col-span-5">
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  <div className="space-y-3 md:space-y-4">
                    <FotoMosaico
                      src="/images/sobre/fundadora.jpg"
                      alt="Daiane Shuai — Fundadora do Taipei Coffee House"
                      proporcao="aspect-[3/4]"
                      legenda="Fundadora taiwanesa"
                    />
                    <FotoMosaico
                      src="/images/sobre/taiwan-scenic.jpg"
                      alt="Paisagem da Ilha de Taiwan"
                      proporcao="aspect-square"
                      legenda="Conexão entre ilhas"
                    />
                  </div>
                  <div className="space-y-3 pt-10 md:space-y-4 md:pt-14">
                    <FotoMosaico
                      src="/images/sobre/daiane-jornal.jpg"
                      alt="Daiane Shuai em reportagem sobre o Taipei Coffee House"
                      proporcao="aspect-[3/4]"
                    />
                    <FotoMosaico
                      src="/images/sobre/cacupe-front-sea.jpg"
                      alt="Taipei Coffee House frente-mar em Cacupé"
                      proporcao="aspect-[3/4]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Destaques */}
        <section id="destaques" className="py-16 md:py-24 px-4 bg-gradient-to-b from-taipei-cream to-white relative">
          <div className="container mx-auto relative z-10">
            <AnimatedSection>
              <p className="sobretitulo text-taipei-red text-center mb-3">O que nos define</p>
              <h2 className="text-4xl md:text-5xl font-serif text-taipei-red text-center mb-4">Nossos Destaques</h2>
              <Ornamento className="mb-16" />
            </AnimatedSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
              {[
                {
                  icon: Coffee,
                  title: "Cafés Especiais",
                  description: "Preparados com qualidade e cuidado, nossos cafés são selecionados para proporcionar uma experiência única.",
                  delay: 0
                },
                {
                  icon: UtensilsCrossed,
                  title: "Gastronomia Autoral",
                  description: "Bruschettas, sanduíches, pastéis, doces e tortas pensados para harmonizar com cada momento.",
                  delay: 0.1
                },
                {
                  icon: Calendar,
                  title: "Eventos Especiais",
                  description: "Aniversários, formaturas, encontros corporativos e celebrações especiais com vista para o mar.",
                  delay: 0.2
                },
                {
                  icon: Sparkles,
                  title: "Experiência Única",
                  description: "Ambiente acolhedor com influência asiática, proporcionando momentos memoráveis à beira-mar.",
                  delay: 0.3
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: item.delay }}
                  className="cartao cartao-interativo flex items-start gap-4 p-5 sm:block sm:p-7"
                >
                  <span className="selo-icone sm:mb-5">
                    <item.icon size={24} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-serif text-xl md:text-2xl text-taipei-red mb-1.5 sm:mb-2">{item.title}</p>
                    <p className="text-taipei-ink leading-relaxed text-[15px] md:text-base">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Galeria de Experiências */}
        <AnimatedSection className="py-16 md:py-24 px-4 bg-white relative">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="sobretitulo text-taipei-red mb-3">Brunch, cafés, kids e eventos</p>
              <h2 className="text-4xl md:text-5xl font-serif text-taipei-red mb-4">Viva a Experiência Taipei</h2>
              <Ornamento className="mb-6" />
              <p className="text-lg md:text-xl text-taipei-ink max-w-2xl mx-auto leading-relaxed">
                Cada canto da nossa casa e cada detalhe do nosso menu foram planejados para proporcionar momentos memoráveis de contemplação e sabor.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {[
                {
                  src: "/images/brunch/brunch-hero.jpg",
                  alt: "Brunch premium do Taipei Coffee House",
                  title: "Brunch à Beira-Mar",
                  desc: "Mini croissants artesanais, geleias caseiras, frutas e cafés especiais servidos sábados e domingos, das 10h às 13h (sem reserva no fim de semana).",
                  link: "/brunch",
                  linkText: "Brunch em Florianópolis",
                  span: "lg:col-span-2",
                  delay: 0
                },
                {
                  src: "/images/menu/cafe-graos.jpg",
                  alt: "Grãos especiais e microlotes de café no Taipei",
                  title: "Grãos Especiais",
                  desc: "Cafés autorais e microlotes selecionados acima de 85 pontos SCAA para paladares refinados.",
                  link: "/menu",
                  linkText: "Ver Cardápio",
                  span: "lg:col-span-1",
                  delay: 0.1
                },
                {
                  src: "/images/parquinho-kids-cacupe.jpg",
                  alt: "Parquinho infantil kids no Taipei em Cacupé",
                  title: "Espaço Kids Integrado",
                  desc: "Estrutura completa e segura de playground para os pequenos enquanto você relaxa e curte a vista.",
                  link: "/cafeteria-com-espaco-kids-florianopolis",
                  linkText: "Conhecer Espaço Kids",
                  span: "lg:col-span-1",
                  delay: 0.2
                },
                {
                  src: "/images/hero/hero-main.jpg",
                  alt: "Taipei Coffee House - Vista para o mar em Cacupé",
                  title: "Eventos Exclusivos",
                  desc: "Celebrações sociais intimistas ou confraternizações corporativas inesquecíveis de frente para o mar.",
                  link: "/espaco-eventos-florianopolis",
                  linkText: "Reservar Nosso Espaço",
                  span: "lg:col-span-2",
                  delay: 0.3
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: item.delay }}
                  className={`${item.span} relative rounded-[1.75rem] overflow-hidden shadow-[0_24px_48px_-28px_rgb(74_56_50/0.7)] transition-shadow duration-500 h-[340px] md:h-[400px] group`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 760px, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-taipei-espresso/95 via-taipei-espresso/45 to-transparent" />

                  <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10 z-10 text-white">
                    <p className="text-2xl md:text-3xl font-serif text-white mb-2 leading-tight font-bold">
                      {item.title}
                    </p>
                    <p className="text-taipei-cream text-sm md:text-base mb-6 max-w-xl opacity-90 leading-relaxed">
                      {item.desc}
                    </p>

                    <div>
                      <Link
                        href={item.link}
                        className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-white group/btn font-medium text-sm ring-1 ring-inset ring-white/30 backdrop-blur-sm hover:bg-white hover:text-taipei-red transition-colors"
                      >
                        {item.linkText}
                        <ArrowRight size={16} className="group-hover/btn:translate-x-1.5 transition-transform duration-300" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Visite-nos */}
        <AnimatedSection id="cta" className="py-16 md:py-24 px-4 bg-gradient-to-br from-taipei-red via-[#97403f] to-taipei-espresso text-white relative overflow-hidden">
          <span aria-hidden="true" className="marca-dagua bg-white opacity-[0.07] -right-12 -top-4 h-80 w-52 md:h-[30rem] md:w-80" />
          <div className="container mx-auto max-w-6xl relative z-10">
            <div className="text-center mb-10 md:mb-12">
              <p className="sobretitulo text-taipei-cream/90 mb-3">Como chegar</p>
              <motion.h2
                className="text-4xl md:text-5xl font-serif mb-5"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                Visite-nos em Cacupé
              </motion.h2>
              <Ornamento claro className="mb-5" />
              <p className="text-lg md:text-xl text-taipei-cream/90">
                Descubra uma experiência gastronômica única com vista para o mar
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 md:gap-6 mb-10 md:mb-12">
              {[
                {
                  icon: MapPin,
                  title: "Localização",
                  content: (
                    <>
                      <p className="font-medium leading-snug">Estrada Haroldo Soares Glavan, 3010</p>
                      <p className="text-sm text-taipei-cream/85 mt-1">Cacupé, Florianópolis - SC</p>
                    </>
                  ),
                  link: business.mapsUrl,
                  tipo: "como_chegar" as const,
                  cta: "maps_home_visite",
                },
                {
                  icon: Phone,
                  title: "Telefone",
                  content: (
                    <>
                      <p className="font-medium leading-snug">(48) 98500-8964</p>
                      <p className="text-sm text-taipei-cream/85 mt-1">WhatsApp disponível</p>
                    </>
                  ),
                  link: "https://wa.me/5548985008964",
                  tipo: "whatsapp" as const,
                  cta: "whatsapp_home_visite",
                },
                {
                  icon: Clock,
                  title: "Horário",
                  content: (
                    <div className="space-y-1">
                      <p className="font-medium leading-snug">
                        Ter. e qua.: 11h–19h
                        <br />
                        Qui. e sex.: 11h–20h
                      </p>
                      <p className="text-sm text-taipei-cream/85">Sáb.: 10h–20h · Dom.: 10h–19h</p>
                      <p className="text-xs text-taipei-cream/75">Segunda-feira: fechado</p>
                      <AvisoFeriados />
                    </div>
                  ),
                  link: business.mapsUrl,
                  tipo: "como_chegar" as const,
                  cta: "horario_home_visite",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="h-full"
                >
                  <TrackingLink
                    href={item.link}
                    trackingType={item.tipo}
                    ctaName={item.cta}
                    clickLocation="Home - Visite-nos"
                    target="_blank"
                    className="flex h-full items-start gap-4 rounded-2xl bg-white/10 p-5 text-left ring-1 ring-inset ring-white/20 backdrop-blur-sm transition-colors hover:bg-white/[0.16] md:flex-col md:p-7"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
                      <item.icon size={22} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-serif text-xl mb-1.5">{item.title}</p>
                      {item.content}
                    </div>
                  </TrackingLink>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <TrackingLink
                href="https://wa.me/5548985008964"
                trackingType="whatsapp"
                ctaName="whatsapp_home_hero"
                clickLocation="Home Hero"
                target="_blank"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-taipei-red shadow-[0_14px_30px_-16px_rgb(0_0_0/0.6)] transition-colors hover:bg-taipei-cream"
              >
                <Phone size={20} aria-hidden="true" />
                Fazer Reserva via WhatsApp
              </TrackingLink>
              <Link
                href="/sobre-o-taipei"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/70 px-8 py-4 font-semibold text-white transition-colors hover:bg-white hover:text-taipei-red"
              >
                Conhecer Nossa História Completa
                <ArrowRight size={20} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <p className="text-center text-sm text-taipei-cream/90 mt-6">
              Reservas apenas durante a semana (grupos acima de 6 pessoas) e para eventos. Aos finais de semana não fazemos reservas.
            </p>
          </div>
        </AnimatedSection>

        {/* Testimonials */}
        <Testimonials />

        {/* Instagram Feed Section */}
        <InstagramFeed />

        {/* FAQ Section */}
        <FAQ />

        {/* Contact Section */}
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
