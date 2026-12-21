import Image from "next/image";

/**
 * Assinatura da marca em texto, no desenho do logo oficial (public/logo-taipei.png): a lanterna,
 * "TAIPEI" em serifa espaçada e "COFFEE HOUSE" pequeno em sem serifa. A lanterna foi recortada do
 * próprio logo (public/brand/). "light" é a versão branca, para fundos escuros como o rodapé.
 */
export default function BrandLogo({ variant = "red", className = "" }: { variant?: "red" | "light"; className?: string }) {
  const light = variant === "light";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src={light ? "/brand/lanterna-branca.png" : "/brand/lanterna-vermelha.png"}
        alt=""
        width={26}
        height={41}
        className="h-10 w-auto"
        // Carrega logo de início, mas sem prioridade alta: a prioridade fica com a foto do topo (LCP)
        loading="eager"
      />
      {/* Texto em caixa normal no HTML e maiúsculas só no CSS: o leitor de tela e o Google leem
          "Taipei Coffee House" (com espaço), o mesmo nome que aparece na tela */}
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-[1.65rem] uppercase tracking-[0.14em] ${light ? "text-white" : "text-taipei-red"}`}>
          Taipei
        </span>{" "}
        <span
          className={`mt-1 font-sans text-[0.62rem] font-medium uppercase tracking-[0.34em] ${light ? "text-taipei-beige" : "text-taipei-red"}`}
        >
          Coffee House
        </span>
      </span>
    </span>
  );
}
