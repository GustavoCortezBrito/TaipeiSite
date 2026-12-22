import type { Metadata } from "next";
import { SITE_URL, business } from "@/lib/site";

type ImagemCompartilhamento = { url: string; width: number; height: number; alt: string };

/**
 * Metadados de uma página interna: título, descrição, canonical, Open Graph e cartão do X (Twitter).
 *
 * No Next.js, a página que define `openGraph` substitui o do layout raiz inteiro, mas o `twitter`
 * continua herdado. Antes de 22/12/2026 só o Open Graph era trocado, e as 10 páginas repetiam o
 * título e a descrição da home no cartão do X (Screaming Frog: "Duplicate X Card Title") e ficavam
 * sem `og:site_name`. Aqui os dois saem do mesmo texto.
 */
export function paginaMetadata({
  caminho,
  titulo,
  descricao,
  tituloSocial,
  descricaoSocial,
  imagem,
}: {
  caminho: string;
  titulo: string;
  descricao: string;
  /** Título no Open Graph e no X, se for diferente do título da busca */
  tituloSocial?: string;
  /** Descrição no Open Graph e no X, se for diferente da descrição da busca */
  descricaoSocial?: string;
  imagem: ImagemCompartilhamento;
}): Metadata {
  const url = `${SITE_URL}${caminho}`;
  const tituloRede = tituloSocial ?? titulo;
  const descricaoRede = descricaoSocial ?? descricao;
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: url },
    openGraph: {
      title: tituloRede,
      description: descricaoRede,
      url,
      type: "website",
      locale: "pt_BR",
      siteName: business.name,
      images: [imagem],
    },
    twitter: {
      card: "summary_large_image",
      title: tituloRede,
      description: descricaoRede,
      images: [imagem.url],
    },
  };
}
