import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Ornamento from "@/components/Ornamento";
import { botaoPrincipal, botaoSecundario } from "@/components/PageHero";

// Página para endereços que não existem. Antes aparecia a padrão do Next.js, em inglês e sem o site em volta.
// O Next.js já acrescenta <meta name="robots" content="noindex"> nesta página.
export const metadata: Metadata = {
  title: "Página não encontrada | Taipei Coffee House",
};

const atalhos = [
  { href: "/menu", nome: "Menu" },
  { href: "/brunch", nome: "Brunch" },
  { href: "/restaurante-em-cacupe", nome: "Restaurante em Cacupé" },
  { href: "/cafeteria-com-espaco-kids-florianopolis", nome: "Espaço Kids" },
  { href: "/espaco-eventos-florianopolis", nome: "Espaço para Eventos" },
  { href: "/sobre-o-taipei", nome: "Sobre o Taipei" },
];

export default function NaoEncontrada() {
  return (
    <>
      <Header />
      <main className="relative overflow-hidden bg-gradient-to-b from-taipei-cream to-white px-4 py-20 md:py-28">
        <span aria-hidden="true" className="marca-dagua left-1/2 top-8 h-80 w-52 -translate-x-1/2 md:h-[28rem] md:w-72" />
        <div className="container relative mx-auto max-w-2xl text-center">
          <p className="sobretitulo mb-4 text-taipei-red">Erro 404</p>
          <h1 className="mb-6 font-serif text-4xl text-taipei-red md:text-5xl">Esta página não existe mais</h1>
          <Ornamento className="mb-6" />
          <p className="mb-10 text-lg leading-relaxed text-taipei-ink">
            O endereço pode ter mudado com o novo site. Volte ao início ou escolha uma das páginas abaixo.
          </p>
          <div className="mb-12 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className={botaoPrincipal}>
              Voltar ao início
            </Link>
            <Link href="/#contato-form" className={botaoSecundario}>
              Falar com o Taipei
            </Link>
          </div>
          <ul className="flex flex-wrap justify-center gap-2">
            {atalhos.map((a) => (
              <li key={a.href}>
                <Link
                  href={a.href}
                  className="inline-block rounded-full border border-taipei-beige/60 bg-white px-4 py-2 text-sm text-taipei-ink transition-colors hover:border-taipei-red hover:text-taipei-red"
                >
                  {a.nome}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
