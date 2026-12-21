"use client";

import { FloatingWhatsApp } from "react-floating-whatsapp";
import { trackEvent, trackWhatsAppClick } from "@/lib/analytics";
import { useEffect, useRef, useState } from "react";

/**
 * Botão flutuante do WhatsApp (home e cardápio). Usa os eventos da própria biblioteca:
 * - abrir a caixinha de conversa = open_whatsapp_chat (só GA4, uma vez por página);
 * - enviar a mensagem, que abre o WhatsApp = click_whatsapp (e Contact no Pixel).
 * Antes o rastreio procurava elementos por seletores genéricos e contava click_whatsapp já ao abrir
 * a caixinha, misturando quem só abriu com quem foi de fato ao WhatsApp (corrigido em 21/12/2026).
 *
 * Só aparece depois que a página carrega: a biblioteca injeta o próprio CSS pelo JavaScript, e o
 * HTML do servidor mostrava o botão sem estilo por um instante, ocupando 55 px acima do conteúdo e
 * empurrando a página (CLS de 0,06 no Lighthouse).
 */
export default function WhatsAppButtonTracked() {
  const opened = useRef(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // A biblioteca deixa a caixinha com aria-hidden="true" sempre, aberta ou fechada: fechada, o campo e
  // o botão de enviar continuavam recebendo foco pelo teclado (falha apontada pelo PageSpeed); aberta,
  // ficava invisível para leitores de tela. O estado real está na classe (_open__ / _close__):
  // fechada = inerte e escondida; aberta = acessível.
  useEffect(() => {
    if (!mounted) return;
    const box = document.querySelector<HTMLElement>('[class*="whatsappChatBox"]');
    if (!box) return;
    const sync = () => {
      const aberta = [...box.classList].some((c) => c.includes("_open__"));
      box.toggleAttribute("inert", !aberta);
      box.setAttribute("aria-hidden", aberta ? "false" : "true");
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(box, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [mounted]);

  if (!mounted) return null;

  return (
    <FloatingWhatsApp
      phoneNumber="5548985008964"
      accountName="Taipei Coffee House"
      avatar="/brand/avatar-whatsapp.png" // lanterna do logo, legível no círculo pequeno do widget
      statusMessage="Responde em até 2 horas"
      chatMessage="Olá! 👋 Bem-vindo ao Taipei Coffee House. Como podemos te ajudar?"
      placeholder="Digite sua mensagem..."
      allowClickAway={false}
      allowEsc={true}
      notification={true}
      notificationDelay={60000}
      notificationSound={false}
      darkMode={false}
      buttonStyle={{
        bottom: "24px",
        right: "24px",
      }}
      chatboxStyle={{
        bottom: "90px",
        right: "24px",
      }}
      onClick={() => {
        if (opened.current) return;
        opened.current = true;
        trackEvent("open_whatsapp_chat", {
          cta_name: "floating_whatsapp_bubble",
          click_location: "Floating Button",
        });
      }}
      onSubmit={() =>
        trackWhatsAppClick({
          cta_name: "floating_whatsapp_button",
          click_location: "Floating Button",
          link_text: "WhatsApp Flutuante",
        })
      }
    />
  );
}
