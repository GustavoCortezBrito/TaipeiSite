"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Linkedin } from "lucide-react";
import TrackingLink from "@/components/TrackingLink";
import CookiePreferencesButton from "@/components/CookiePreferencesButton";
import BrandLogo from "@/components/BrandLogo";
import { business } from "@/lib/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    // Fundo marrom-café: com o marrom claro de antes, o texto bege ficava com contraste 2,2:1 (agora 5,7:1)
    <footer className="bg-taipei-espresso text-taipei-cream relative overflow-hidden border-t-4 border-taipei-red">
      {/* Decorative Elements */}
      <span aria-hidden="true" className="marca-dagua bg-white opacity-[0.05] -bottom-12 right-4 h-72 w-48 md:right-16" />

      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sobre */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/" className="mb-5 inline-block hover:opacity-85 transition-opacity">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm text-taipei-beige leading-relaxed mb-4">
              Café cosmopolita em Cacupé, Florianópolis, com vista para o mar.
            </p>
            <div className="flex gap-3">
              <motion.div whileHover={{ scale: 1.1, rotate: 5 }} whileTap={{ scale: 0.9 }}>
                <TrackingLink
                  href="https://www.instagram.com/taipeicoffeehouse/"
                  trackingType="instagram"
                  ctaName="instagram_footer"
                  clickLocation="Footer"
                  target="_blank"
                  aria-label="Siga o Taipei Coffee House no Instagram"
                  className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors block"
                >
                  <Instagram size={20} />
                </TrackingLink>
              </motion.div>
              <motion.a
                href="https://www.facebook.com/taipeicoffeehouse"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visite a página do Taipei Coffee House no Facebook"
                className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Facebook size={20} />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/company/taipei-coffee-house/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Conecte-se com o Taipei Coffee House no LinkedIn"
                className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Linkedin size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Links Rápidos */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="font-serif text-lg mb-4 text-white font-bold">Links Rápidos</p>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/sobre-o-taipei", label: "Sobre Nós" },
                { href: "/menu", label: "Menu" },
                { href: "/brunch", label: "Brunch" },
                { href: "/restaurante-em-cacupe", label: "Restaurante em Cacupé" },
                { href: "/espaco-eventos-florianopolis", label: "Espaço de Eventos" },
              ].map((link, index) => (
                <motion.li key={link.href} whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                  <Link href={link.href} className="text-taipei-beige hover:text-white transition-colors inline-flex items-center gap-2 group">
                    <span className="w-0 h-px bg-white group-hover:w-4 transition-all" />
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Serviços */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="font-serif text-lg mb-4 text-white font-bold">Serviços</p>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/service-page/eventos-corporativos-em-florianopolis", label: "Eventos Corporativos" },
                { href: "/service-page/eventos-sociais", label: "Eventos Sociais" },
                { href: "/cafeteria-com-espaco-kids-florianopolis", label: "Espaço Kids & Pet Friendly" },
              ].map((link) => (
                <motion.li key={link.href} whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                  <Link href={link.href} className="text-taipei-beige hover:text-white transition-colors inline-flex items-center gap-2 group">
                    <span className="w-0 h-px bg-white group-hover:w-4 transition-all" />
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contato */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="font-serif text-lg mb-4 text-white font-bold">Contato</p>
            <ul className="space-y-3 text-sm text-taipei-beige">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="flex-shrink-0 mt-0.5 text-white" />
                <TrackingLink
                  href={business.mapsUrl}
                  trackingType="como_chegar"
                  ctaName="maps_footer"
                  clickLocation="Footer"
                  target="_blank"
                  className="hover:text-white transition-colors"
                >
                  Estrada Haroldo Soares Glavan, 3010 - Cacupé, Florianópolis - SC, 88050-005
                </TrackingLink>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="flex-shrink-0 text-white" />
                <TrackingLink
                  href="https://wa.me/5548985008964"
                  trackingType="whatsapp"
                  ctaName="whatsapp_footer"
                  clickLocation="Footer"
                  target="_blank"
                  className="hover:text-white transition-colors"
                >
                  (48) 98500-8964
                </TrackingLink>
              </li>
              {/* Mesmo horário de src/lib/site.ts e da seção "Visite-nos" da home */}
              <li className="flex items-start gap-2">
                <Clock size={18} className="flex-shrink-0 mt-0.5 text-white" />
                <span>
                  Ter. e qua.: 11h–19h · Qui. e sex.: 11h–20h
                  <br />
                  Sáb.: 10h–20h · Dom.: 10h–19h · Seg.: fechado
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="flex-shrink-0 text-white" />
                <a
                  href="mailto:contato@taipeicoffeehouse.com.br"
                  className="hover:text-white transition-colors"
                >
                  contato@taipeicoffeehouse.com.br
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div 
          className="border-t border-taipei-beige/30 mt-8 pt-8 text-center text-sm text-taipei-beige"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p>&copy; {currentYear} Taipei Coffee House. Todos os direitos reservados.</p>
          <p className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1">
            <Link href="/politica-de-privacidade" className="hover:text-white transition-colors underline-offset-2 hover:underline">
              Política de Privacidade
            </Link>
            <CookiePreferencesButton className="hover:text-white transition-colors underline-offset-2 hover:underline" />
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
