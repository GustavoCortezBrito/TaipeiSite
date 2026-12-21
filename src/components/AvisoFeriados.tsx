"use client";

import { useEffect, useState } from "react";
import { business } from "@/lib/site";

/**
 * Nota do cartão de horários da home. Enquanto houver dia fechado pela frente em business.closedDates
 * (src/lib/site.ts), mostra esses dias; passado o último, volta a orientação geral sobre feriados.
 * A data de hoje é a do navegador, no fuso de Florianópolis, para o aviso sumir sozinho sem novo deploy.
 */
export default function AvisoFeriados() {
  const [fechados, setFechados] = useState<string[] | null>(null);

  useEffect(() => {
    const hoje = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" }); // AAAA-MM-DD
    setFechados(business.closedDates.filter((d) => d >= hoje));
  }, []);

  if (fechados && fechados.length > 0) {
    const dias = fechados.map((d) => `${d.slice(8, 10)}/${d.slice(5, 7)}`);
    const lista = dias.length > 1 ? `${dias.slice(0, -1).join(", ")} e ${dias[dias.length - 1]}` : dias[0];
    return <p className="pt-1 text-xs font-semibold">Fim de ano: fechado em {lista}</p>;
  }

  return <p className="text-[11px] opacity-70 pt-1 italic">* Em feriados, consulte horários no Google</p>;
}
