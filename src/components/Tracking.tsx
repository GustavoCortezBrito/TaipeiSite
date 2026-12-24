"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { CONSENT_STORAGE_KEY, setConsent, useConsent, useConsentPanel } from "@/lib/consent";
import { CLARITY_PROJECT_ID, GA_TRACKING_ID, META_PIXEL_IDS } from "@/lib/site";

declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void;
  }
}

// Google Analytics 4 mede todas as visitas (estatística do site). O Consent Mode deixa a
// parte de publicidade (anúncios e remarketing) negada até o "Aceitar". Quem já aceitou
// antes entra liberado, lendo a escolha guardada no navegador.
const GA_SETUP = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  var ads = 'denied';
  try { if (localStorage.getItem('${CONSENT_STORAGE_KEY}') === 'granted') ads = 'granted'; } catch (e) {}
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads
  });
  gtag('js', new Date());
  gtag('config', '${GA_TRACKING_ID}');
`;

// Código oficial do Meta Pixel. Carrega para todos, menos para quem recusou os anúncios. O
// PageView daqui vale para a página em que o Pixel carregou; as trocas de página seguintes são
// enviadas pelo efeito abaixo. Cada fbq('track') vai para todos os Pixels iniciados com fbq('init').
const PIXEL_SETUP = `
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  ${META_PIXEL_IDS.map((id) => `fbq('init', '${id}');`).join("\n  ")}
  fbq('track', 'PageView');
  if (location.pathname === '/menu') fbq('track', 'ViewContent', { content_name: 'Cardápio', content_category: 'Menu' });
`;

// Código oficial do Microsoft Clarity (mapas de calor e gravações anônimas das visitas). Segue a
// mesma regra do Pixel: carrega para todos, menos para quem recusou os opcionais. Só entra se
// houver ID do projeto em src/lib/site.ts.
const CLARITY_SETUP = `
  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
`;

/**
 * Apaga os cookies opcionais (Meta, Google Ads e Clarity) deste domínio e dos domínios acima.
 * O _ga (Google Analytics) fica.
 */
function clearAdCookies() {
  const parts = window.location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `.${parts.slice(i).join(".")}`)];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!/^(_fbp|_fbc|_gcl_|_clck|_clsk)/.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

const choiceButton =
  "flex-1 px-5 py-3 rounded-full border-2 border-taipei-ink text-taipei-ink font-semibold text-sm hover:bg-taipei-ink hover:text-white transition-colors";

/**
 * Google Analytics sempre ligado, para a medição não perder visitas. Meta Pixel e Clarity ligados
 * por padrão e desligados para quem clica em "Recusar opcionais" (decisão do Gustavo em 14/12/2026,
 * estendida ao Clarity em 20/12/2026). Os sinais de publicidade do Google só depois do "Aceitar".
 * Recusar tem o mesmo destaque que aceitar, e a escolha pode ser revista pelo rodapé
 * ("Preferências de cookies"). O texto do aviso é genérico de propósito (pedido do Gustavo em
 * 20/12/2026); o detalhe de cada ferramenta fica na Política de Privacidade.
 */
export default function Tracking() {
  const pathname = usePathname();
  const consent = useConsent();
  const reopened = useConsentPanel();
  const panel = useRef<HTMLElement>(null);
  const lastPixelPath = useRef<string | null>(null);
  // "pending" fica de fora: antes de ler a escolha guardada, não se sabe se a pessoa recusou.
  const pixelOn = consent === "unset" || consent === "granted";

  // Aceitou agora: libera a publicidade no Google. (Quem aceitou numa visita anterior já entra
  // liberado pelo GA_SETUP.)
  useEffect(() => {
    if (consent !== "granted") return;
    window.gtag?.("consent", "update", {
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
    });
  }, [consent]);

  // Recusou (aqui ou em outra aba): se o Pixel ou o Clarity já estão na página,
  // desliga a publicidade, apaga os cookies opcionais e recarrega sem eles.
  useEffect(() => {
    if (consent !== "denied") return;
    window.gtag?.("consent", "update", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    if (window.fbq || window.clarity) {
      window.fbq?.("consent", "revoke");
      clearAdCookies();
      window.location.reload();
    } else {
      clearAdCookies();
    }
  }, [consent]);

  // PageView do Pixel nas trocas de página do Next (sem recarregar, o código do Pixel não
  // percebe a navegação). O GA4 já faz isso sozinho pela medição otimizada.
  useEffect(() => {
    if (!pixelOn) return;
    if (lastPixelPath.current === null) {
      lastPixelPath.current = pathname; // esta o PIXEL_SETUP já contou
      return;
    }
    if (lastPixelPath.current === pathname) return;
    lastPixelPath.current = pathname;
    window.fbq?.("track", "PageView");
    // Quem abre o cardápio entra no público de remarketing "viu o cardápio"
    if (pathname === "/menu") {
      window.fbq?.("track", "ViewContent", { content_name: "Cardápio", content_category: "Menu" });
    }
  }, [pathname, pixelOn]);

  // Quando o visitante reabre o aviso pelo rodapé, o foco vai até ele.
  useEffect(() => {
    if (reopened) panel.current?.focus();
  }, [reopened]);

  const show = consent === "unset" || (reopened && consent !== "pending");

  return (
    <>
      <Script id="google-analytics-setup" strategy="afterInteractive">
        {GA_SETUP}
      </Script>
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
      />
      {pixelOn && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {PIXEL_SETUP}
        </Script>
      )}
      {pixelOn && CLARITY_PROJECT_ID && (
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {CLARITY_SETUP}
        </Script>
      )}

      {show && (
        <section
          ref={panel}
          tabIndex={-1}
          aria-labelledby="cookies-titulo"
          // z-[10000]: acima da bolha do WhatsApp (z 9998), que no celular cobria o botão "Aceitar"
          className="fixed inset-x-0 bottom-0 z-[10000] bg-taipei-cream border-t-4 border-taipei-red p-5 shadow-2xl sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-md sm:rounded-2xl sm:border-t-0 sm:border-l-4 sm:p-6"
        >
          <h2 id="cookies-titulo" className="font-serif text-xl text-taipei-red">
            Cookies
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-taipei-ink">
            Usamos cookies para melhorar sua experiência, medir as visitas e personalizar anúncios. Você
            pode recusar os opcionais.{" "}
            <Link href="/politica-de-privacidade#cookies" className="underline underline-offset-2 text-taipei-red">
              Política de Privacidade
            </Link>
          </p>
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={() => setConsent("denied")} className={choiceButton}>
              Recusar opcionais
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
