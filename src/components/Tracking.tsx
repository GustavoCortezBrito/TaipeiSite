"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { setConsent, useConsent, useConsentPanel } from "@/lib/consent";
import { GA_TRACKING_ID, META_PIXEL_ID } from "@/lib/site";

// Só carrega depois do "Aceitar": o visitante aceitou análise e publicidade.
const GA_SETUP = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
    analytics_storage: 'granted'
  });
  gtag('js', new Date());
  gtag('config', '${GA_TRACKING_ID}');
`;

// Código oficial do Meta Pixel. O PageView daqui vale para a página em que o Pixel carregou;
// as trocas de página seguintes são enviadas pelo efeito abaixo.
const PIXEL_SETUP = `
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', '${META_PIXEL_ID}');
  fbq('track', 'PageView');
`;

/** Apaga os cookies do Google Analytics e do Meta deste domínio e dos domínios acima. */
function clearTrackingCookies() {
  const parts = window.location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `.${parts.slice(i).join(".")}`)];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!/^(_ga|_gid|_gat|_fbp|_fbc)/.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

const choiceButton =
  "flex-1 px-5 py-3 rounded-full border-2 border-taipei-brown text-taipei-brown font-semibold text-sm hover:bg-taipei-brown hover:text-white transition-colors";

/**
 * Google Analytics e Meta Pixel com consentimento (LGPD): o aviso aparece para quem ainda
 * não escolheu, e as duas etiquetas só carregam depois do "Aceitar". Recusar tem o mesmo
 * destaque que aceitar, e a escolha pode ser revista pelo rodapé ("Preferências de cookies").
 */
export default function Tracking() {
  const pathname = usePathname();
  const consent = useConsent();
  const reopened = useConsentPanel();
  const panel = useRef<HTMLElement>(null);
  const lastPixelPath = useRef<string | null>(null);

  // Recusou depois de aceitar (aqui ou em outra aba): as etiquetas já estão na página,
  // então desliga, apaga os cookies e recarrega sem elas.
  useEffect(() => {
    if (consent !== "denied" || (!window.gtag && !window.fbq)) return;
    window.gtag?.("consent", "update", { analytics_storage: "denied", ad_storage: "denied" });
    window.fbq?.("consent", "revoke");
    clearTrackingCookies();
    window.location.reload();
  }, [consent]);

  // PageView do Pixel nas trocas de página do Next (sem recarregar, o código do Pixel não
  // percebe a navegação). O GA4 já faz isso sozinho pela medição otimizada.
  useEffect(() => {
    if (consent !== "granted") return;
    if (lastPixelPath.current === null) {
      lastPixelPath.current = pathname; // esta o PIXEL_SETUP já contou
      return;
    }
    if (lastPixelPath.current === pathname) return;
    lastPixelPath.current = pathname;
    window.fbq?.("track", "PageView");
  }, [pathname, consent]);

  // Quando o visitante reabre o aviso pelo rodapé, o foco vai até ele.
  useEffect(() => {
    if (reopened) panel.current?.focus();
  }, [reopened]);

  const show = consent === "unset" || (reopened && consent !== "pending");

  return (
    <>
      {consent === "granted" && (
        <>
          <Script id="google-analytics-setup" strategy="afterInteractive">
            {GA_SETUP}
          </Script>
          <Script
            id="google-analytics"
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
          />
          <Script id="meta-pixel" strategy="afterInteractive">
            {PIXEL_SETUP}
          </Script>
        </>
      )}

      {show && (
        <section
          ref={panel}
          tabIndex={-1}
          aria-labelledby="cookies-titulo"
          className="fixed inset-x-0 bottom-0 z-[70] bg-taipei-cream border-t-4 border-taipei-red p-5 shadow-2xl sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-md sm:rounded-2xl sm:border-t-0 sm:border-l-4 sm:p-6"
        >
          <h2 id="cookies-titulo" className="font-serif text-lg font-bold text-taipei-brown">
            Cookies
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-taipei-brown/90">
            Usamos cookies do Google Analytics e do Meta (Instagram e Facebook) para medir as visitas
            e mostrar nossos anúncios a quem já conhece o Taipei. Eles só são ativados se você
            aceitar.{" "}
            <Link href="/politica-de-privacidade#cookies" className="underline underline-offset-2 text-taipei-red">
              Política de Privacidade
            </Link>
          </p>
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={() => setConsent("denied")} className={choiceButton}>
              Recusar
            </button>
            <button type="button" onClick={() => setConsent("granted")} className={choiceButton}>
              Aceitar
            </button>
          </div>
        </section>
      )}
    </>
  );
}
