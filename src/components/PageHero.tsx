import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import Ornamento from "@/components/Ornamento";

/**
 * Topo das páginas internas: texto à esquerda sobre o creme da marca e a foto emoldurada à direita
 * (embaixo do texto no celular), com a trilha "Início › Página" visível, igual à do JSON-LD.
 *
 * Antes cada página tinha a foto esticada na largura da tela com texto por cima. Várias fotos têm
 * entre 627 e 1280 px de largura e ficavam borradas em telas grandes; na moldura elas aparecem
 * perto do tamanho original (22/12/2026).
 */
export default function PageHero({
  titulo,
  subtitulo,
  descricao,
  sobretitulo = "Cacupé · Florianópolis",
  imagem,
  trilha,
  selo,
  children,
}: {
  titulo: string;
  subtitulo?: string;
  descricao?: ReactNode;
  sobretitulo?: string;
  imagem: { src: string; alt: string; posicao?: string };
  /** Itens depois de "Início"; o último é a página atual (sem link) */
  trilha: { nome: string; caminho?: string }[];
  /** Etiqueta sobre a foto (um fato curto da página, como o horário do brunch) */
  selo?: ReactNode;
  /** Botões de ação */
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-taipei-cream via-taipei-cream to-white">
      <span aria-hidden="true" className="marca-dagua -left-16 top-6 h-72 w-48 md:h-[26rem] md:w-72" />

      <div className="container relative mx-auto max-w-6xl px-4 pb-16 pt-6 md:pb-20 md:pt-8 lg:pb-24">
        <nav aria-label="Você está em" className="mb-8 md:mb-12">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-taipei-ink">
            <li>
              <Link href="/" className="hover:text-taipei-red underline-offset-4 hover:underline">
                Início
              </Link>
            </li>
            {trilha.map((item, i) => {
              const atual = i === trilha.length - 1;
              return (
                <li key={item.nome} className="flex items-center gap-2">
                  <span aria-hidden="true" className="text-taipei-beige">
                    /
                  </span>
                  {atual || !item.caminho ? (
                    <span aria-current={atual ? "page" : undefined} className={atual ? "text-taipei-red" : undefined}>
                      {item.nome}
                    </span>
                  ) : (
                    <Link href={item.caminho} className="hover:text-taipei-red underline-offset-4 hover:underline">
                      {item.nome}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="sobretitulo mb-4 text-taipei-red">{sobretitulo}</p>
            <h1 className="mb-6 font-serif text-[2.5rem] leading-[1.08] text-taipei-red sm:text-5xl lg:text-[3.6rem]">
              {titulo}
            </h1>
            <Ornamento alinhamento="inicio" className="mb-6" />
            {subtitulo && <p className="mb-4 text-xl font-light leading-snug text-taipei-espresso md:text-2xl">{subtitulo}</p>}
            {descricao && <div className="max-w-xl text-base leading-relaxed text-taipei-ink md:text-lg">{descricao}</div>}
            {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
          </div>

          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-taipei-red/20 md:translate-x-5 md:translate-y-5"
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-taipei-beige/30 shadow-[0_30px_60px_-30px_rgb(74_56_50/0.55)] lg:aspect-[5/4]">
              <Image
                src={imagem.src}
                alt={imagem.alt}
                fill
                priority
                sizes="(min-width: 1152px) 540px, (min-width: 1024px) 46vw, 100vw"
                className={`object-cover ${imagem.posicao ?? "object-center"}`}
              />
            </div>
            {selo && (
              <div className="absolute -bottom-6 left-4 max-w-[85%] rounded-2xl border border-taipei-beige/50 bg-white px-5 py-3 text-sm text-taipei-espresso shadow-lg md:left-8">
                {selo}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Botão principal (vermelho) e secundário (contorno) para o topo das páginas e chamadas */
export const botaoPrincipal =
  "inline-flex items-center justify-center gap-2 rounded-full bg-taipei-red px-7 py-3.5 font-medium text-white shadow-[0_10px_24px_-12px_rgb(168_69_68/0.8)] transition-colors hover:bg-taipei-espresso";
export const botaoSecundario =
  "inline-flex items-center justify-center gap-2 rounded-full border border-taipei-red/40 bg-white/70 px-7 py-3.5 font-medium text-taipei-red transition-colors hover:border-taipei-red hover:bg-white";
