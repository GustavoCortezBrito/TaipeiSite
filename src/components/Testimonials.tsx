"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Ornamento from "@/components/Ornamento";

const reviews = [
  {
    name: "Luiza Spanamberg",
    role: "Local Guide · 10 avaliações · 2 fotos",
    avatar: "L",
    avatarColor: "#6B9E78",
    stars: 5,
    text: "Foi tudo excelente. Comeria mil Bao Taipei, é uma delícia. Tudo o que experimentamos foi excelente, comida, bebida… Café, matcha, drinks, salada Taipei, croissant, tudo. Ambiente pacífico de frente pro mar. Atendimento atencioso e rápido. Valeu, Douglas!",
    ratings: { comida: 5, servico: 5, ambiente: 5 },
  },
  {
    name: "Richard Amante",
    role: "Local Guide · 23 avaliações",
    avatar: "R",
    avatarColor: "#C0392B",
    stars: 5,
    text: "Vista maravilhosa, comida deliciosa, cerveja gelada e atendimento impecável! O Taipei Coffee House é um lugar super especial à beira-mar.",
    ratings: null,
  },
  {
    name: "Paloma Pinheiro",
    role: "Local Guide · 8 avaliações",
    avatar: "P",
    avatarColor: "#8E44AD",
    stars: 5,
    text: "Vim pelo café e vista, vou voltar pelo Bão. Melhor Bao do Brasil até hoje. Tive que comer um segundo, parabéns! Tudo maravilhoso.",
    ratings: null,
  },
  {
    name: "Tallytta Rocha",
    role: "4 avaliações",
    avatar: "T",
    avatarColor: "#E67E22",
    stars: 5,
    text: "Eu amei o Taipei! Tudo muito gostoso e saboroso, o atendimento foi maravilhoso também, o lugar é gostoso e tem uma vista linda!",
    ratings: null,
  },
  {
    name: "Dreiza Rodrigues",
    role: "Local Guide · 47 avaliações",
    avatar: "D",
    avatarColor: "#2980B9",
    stars: 5,
    text: "Excelente local para drinks, frequentar com família e amigos. Vista deslumbrante e ambiente acolhedor.",
    ratings: null,
  },
  {
    name: "Dana Cerutti",
    role: "12 avaliações",
    avatar: "D",
    avatarColor: "#16A085",
    stars: 5,
    text: "Bruschetta muito boa, bons preços e ótimo ambiente. Vista panorâmica.",
    ratings: null,
  },
];

function GoogleStars({ count, size = 14 }: { count: number; size?: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${count} de 5 estrelas`}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={size}
          aria-hidden="true"
          className={i < count ? "text-[#FBBC04] fill-[#FBBC04]" : "text-gray-300 fill-gray-300"}
        />
      ))}
    </div>
  );
}

function GoogleIcon({ size, className = "" }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={`flex-shrink-0 ${className}`} aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-14"
        >
          <p className="sobretitulo text-taipei-red mb-3">Avaliações no Google</p>
          <h2 className="text-4xl font-serif text-taipei-red mb-4">O Que Dizem Nossos Clientes</h2>
          <Ornamento className="mb-6" />
          {/* Nota no Google */}
          <div className="inline-flex items-center gap-3 bg-white border border-taipei-beige/50 rounded-full px-5 py-2.5 shadow-sm">
            <GoogleIcon size={20} />
            <span className="text-xl font-semibold text-taipei-espresso">4,8</span>
            <GoogleStars count={5} size={16} />
            <span className="text-taipei-ink text-sm">no Google Maps</span>
          </div>
        </motion.div>

        {/* No celular os cartões deslizam para o lado; a partir do tablet viram grade */}
        <div
          className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
          aria-label="Avaliações de clientes"
        >
          {reviews.map((r, index) => (
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: Math.min(index, 3) * 0.08 }}
              className="cartao relative flex w-[85%] shrink-0 snap-start flex-col gap-3 p-6 sm:w-[60%] md:w-auto"
            >
              <span aria-hidden="true" className="absolute right-5 top-2 font-serif text-6xl leading-none text-taipei-red/10">
                &ldquo;
              </span>
              <GoogleStars count={r.stars} />
              <blockquote className="flex-1 text-taipei-espresso/90 leading-relaxed">{r.text}</blockquote>

              {r.ratings && (
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-taipei-ink">
                  <span>Comida: <span className="font-semibold text-taipei-espresso">{r.ratings.comida}/5</span></span>
                  <span>Serviço: <span className="font-semibold text-taipei-espresso">{r.ratings.servico}/5</span></span>
                  <span>Ambiente: <span className="font-semibold text-taipei-espresso">{r.ratings.ambiente}/5</span></span>
                </div>
              )}

              <figcaption className="flex items-center gap-3 border-t border-taipei-beige/40 pt-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-base flex-shrink-0"
                  style={{ backgroundColor: r.avatarColor }}
                  aria-hidden="true"
                >
                  {r.avatar}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-taipei-espresso text-sm leading-tight truncate">{r.name}</p>
                  <p className="text-xs text-taipei-ink truncate">{r.role}</p>
                </div>
                <GoogleIcon size={18} className="opacity-80" />
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="text-center mt-8 md:mt-10">
          <a
            href="https://maps.app.goo.gl/Q4j9LJZ2NHcyvXtPA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-taipei-red/30 px-6 py-3 text-sm font-medium text-taipei-red transition-colors hover:border-taipei-red hover:bg-taipei-cream"
          >
            Ver todas as avaliações no Google Maps
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
