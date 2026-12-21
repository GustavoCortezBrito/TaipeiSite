"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Film, Images } from "lucide-react";
import Image from "next/image";
import { trackInstagramClick } from "@/lib/analytics";

const INSTAGRAM_URL = "https://www.instagram.com/taipeicoffeehouse/";

// Cliques que levam ao Instagram entram no GA4 como click_instagram (igual ao rodapé e às páginas de eventos)
const trackFeedClick = (cta_name: string, link_text: string) =>
  trackInstagramClick({ cta_name, click_location: "Home - Instagram", link_text });

type Post = {
  id: string;
  image: string;
  alt: string;
  /** Começo da legenda real do post, mostrado ao passar o mouse. */
  caption?: string;
  link: string;
  mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
};

/**
 * Os 8 posts mais recentes do @taipeicoffeehouse, copiados do perfil em 21/12/2026 (imagens em
 * public/images/instagram/, no recorte original do post: 3:4 ou 4:5, até 1080 px; capa sem play nos
 * reels; legendas = começo do texto de cada post). Ficam no ar enquanto não houver
 * INSTAGRAM_ACCESS_TOKEN na Vercel; com o token, /api/instagram traz o feed sozinho e substitui esta
 * lista. Sem o token, para atualizar: trocar as imagens e esta lista.
 */
const LOCAL_POSTS: Post[] = [
  {
    id: "DhGJydyyqS8",
    image: "/images/instagram/2026-12-18-croissant-nutella.jpg",
    alt: "Croissant de Nutella com calda de chocolate",
    caption: "Difícil resistir a um croissant de Nutella, né?",
    link: "https://www.instagram.com/reel/DhGJydyyqS8/",
    mediaType: "VIDEO",
  },
  {
    id: "DhDfu7cyzMJ",
    image: "/images/instagram/2026-12-17-ambientes-decoracao.jpg",
    alt: "Estátua de guerreiro de terracota no salão do Taipei",
    caption: "Você já teve a oportunidade de conhecer todos os ambientes do Taipei?",
    link: "https://www.instagram.com/p/DhDfu7cyzMJ/",
    mediaType: "IMAGE",
  },
  {
    id: "Dg-s2OEIDpQ",
    image: "/images/instagram/2026-12-15-salada-figo.jpg",
    alt: "Salada com figo e presunto cru, com o texto: Conheça nossas saladas",
    caption: "Com a chegada dos dias mais quentes, nada melhor do que uma refeição leve, fresca…",
    link: "https://www.instagram.com/p/Dg-s2OEIDpQ/",
    mediaType: "CAROUSEL_ALBUM",
  },
  {
    id: "Dg5QNYThrEE",
    image: "/images/instagram/2026-12-13-brunch-domingo.jpg",
    alt: "Mesa de brunch com croissants, frutas, pães e café",
    caption: "Domingo é um ótimo dia para sair da rotina e aproveitar um delicioso brunch com vista para o mar",
    link: "https://www.instagram.com/reel/Dg5QNYThrEE/",
    mediaType: "VIDEO",
  },
  {
    id: "Dg0Ts_jSK_D",
    image: "/images/instagram/2026-12-11-pet-friendly.jpg",
    alt: "Cachorro deitado no gramado do Taipei",
    caption: "Os melhores passeios são aqueles em que ninguém precisa ficar em casa!",
    link: "https://www.instagram.com/p/Dg0Ts_jSK_D/",
    mediaType: "IMAGE",
  },
  {
    id: "DgxrSLVoDB4",
    image: "/images/instagram/2026-12-10-vista-baia.jpg",
    alt: "Pessoas à mesa no deck com vista para a baía de Florianópolis, com o texto: Momentos Taipei",
    caption: "Dezembro tem aquele gostinho especial de reencontrar pessoas queridas…",
    link: "https://www.instagram.com/p/DgxrSLVoDB4/",
    mediaType: "CAROUSEL_ALBUM",
  },
  {
    id: "DgsvT_qJxkZ",
    image: "/images/instagram/2026-12-08-agenda-fim-de-ano.jpg",
    alt: "Agenda de dezembro: aberto o mês todo, fechado em 24 e 25/12 e em 31/12 e 01/01",
    caption: "Vai aproveitar dezembro no Taipei? Confira nossa agenda especial de fim de ano!",
    link: "https://www.instagram.com/p/DgsvT_qJxkZ/",
    mediaType: "IMAGE",
  },
  {
    id: "Dgks3D5FWuq",
    image: "/images/instagram/2026-12-05-drinks-deck.jpg",
    alt: "Drink gelado na mesa do deck, com o texto: Conheça os drinks gelados do Taipei",
    caption: "Dias de sol, drinks refrescantes e uma vista privilegiada para o mar de Cacupé.",
    link: "https://www.instagram.com/p/Dgks3D5FWuq/",
    mediaType: "CAROUSEL_ALBUM",
  },
];

// Quadro de um post: imagem quadrada, ícone de carrossel/vídeo como no Instagram e, ao passar o
// mouse (ou focar pelo teclado), o começo da legenda e "Ver no Instagram".
function PostCard({ post, index }: { post: Post; index: number }) {
  const remota = post.image.startsWith("http");
  return (
    <a
      href={post.link}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackFeedClick(`instagram_post_${index + 1}`, "Post do Instagram")}
      className="group relative block aspect-[3/4] overflow-hidden rounded-lg md:rounded-xl bg-taipei-beige/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taipei-red"
    >
      <Image
        src={post.image}
        alt={post.alt}
        fill
        sizes="(max-width: 768px) 33vw, 280px"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        unoptimized={remota} // URLs da API do Instagram não passam pelo otimizador do Next
      />

      {/* Ícone de reel ou carrossel no canto, como na grade do Instagram */}
      {post.mediaType !== "IMAGE" && (
        <span className="absolute top-2 right-2 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]" aria-hidden="true">
          {post.mediaType === "VIDEO" ? <Film size={18} /> : <Images size={18} />}
        </span>
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col justify-end gap-2 bg-gradient-to-t from-taipei-espresso/90 via-taipei-espresso/40 to-transparent p-3 md:p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {post.caption && <p className="hidden md:block text-sm leading-snug text-white line-clamp-3">{post.caption}</p>}
        <span className="inline-flex items-center gap-1.5 text-[0.7rem] md:text-xs font-semibold uppercase tracking-wider text-taipei-cream">
          <Instagram size={14} />
          Ver no Instagram
        </span>
      </div>
    </a>
  );
}

export default function InstagramFeed() {
  // Os posts locais aparecem de cara (sem tela de carregamento nem salto de layout); se a API
  // responder com o feed, ele entra no lugar.
  const [posts, setPosts] = useState<Post[]>(LOCAL_POSTS);

  useEffect(() => {
    let ativo = true;
    fetch("/api/instagram")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (ativo && data?.posts?.length > 0) setPosts(data.posts);
      })
      .catch(() => {});
    return () => {
      ativo = false;
    };
  }, []);

  return (
    <section aria-labelledby="instagram-titulo" className="py-20 md:py-24 px-4 bg-taipei-cream">
      <div className="container mx-auto max-w-6xl">
        {/* Cabeçalho no estilo do perfil */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 md:mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-4 md:gap-5">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackFeedClick("instagram_avatar_home", "Avatar do Instagram")}
              className="shrink-0 rounded-full bg-gradient-to-tr from-taipei-red via-taipei-beige to-taipei-red p-[3px] transition-transform hover:scale-105"
            >
              <Image
                src="/brand/avatar-instagram.png"
                alt="Perfil do Taipei Coffee House no Instagram"
                width={96}
                height={96}
                className="h-16 w-16 md:h-20 md:w-20 rounded-full border-2 border-taipei-cream"
              />
            </a>
            <div>
              <h2 id="instagram-titulo" className="font-serif text-2xl sm:text-3xl md:text-4xl leading-tight text-taipei-red">
                Siga-nos no Instagram
              </h2>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackFeedClick("instagram_handle_home", "@taipeicoffeehouse")}
                className="mt-1 inline-block text-base md:text-lg text-taipei-ink transition-colors hover:text-taipei-red"
              >
                @taipeicoffeehouse
              </a>
            </div>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackFeedClick("instagram_cta_home", "Seguir no Instagram")}
            className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-taipei-red px-6 py-3 font-semibold text-white shadow-md transition-colors hover:bg-taipei-espresso sm:self-auto"
          >
            <Instagram size={20} />
            Seguir no Instagram
          </a>
        </motion.div>

        {/* Grade como a do perfil: 3 colunas no celular (6 posts), 4 no computador (8 posts) */}
        <ul className="grid grid-cols-3 gap-1.5 sm:gap-3 md:grid-cols-4 md:gap-4">
          {posts.slice(0, 8).map((post, i) => (
            <li key={post.id} className={i >= 6 ? "hidden md:block" : undefined}>
              <PostCard post={post} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
