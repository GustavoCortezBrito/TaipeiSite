/**
 * Divisor dos títulos: fio, lanterna do logo e fio (estilo .ornamento em globals.css).
 * `claro` para fundos escuros (vermelho, marrom); `alinhamento="inicio"` para títulos à esquerda.
 */
export default function Ornamento({
  claro = false,
  alinhamento = "centro",
  className = "",
}: {
  claro?: boolean;
  alinhamento?: "centro" | "inicio";
  className?: string;
}) {
  const cor = claro ? "text-taipei-cream" : "";
  const lado = alinhamento === "inicio" ? "justify-start before:hidden" : "";
  return (
    <div className={`ornamento ${cor} ${lado} ${className}`.trim()} aria-hidden="true">
      <span />
    </div>
  );
}
