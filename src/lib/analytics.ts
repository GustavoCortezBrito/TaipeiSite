/**
 * Sistema de Tracking de Eventos - Google Analytics 4
 * 
 * Este módulo centraliza todos os eventos customizados do GA4 para o Taipei Coffee House.
 * Permite rastreamento detalhado de ações de intenção de visita e conversão.
 */

// Tipos de eventos customizados
export type EventName =
  | 'click_whatsapp'
  | 'open_whatsapp_chat'
  | 'click_reserva'
  | 'click_como_chegar'
  | 'click_ligar'
  | 'click_menu'
  | 'click_instagram'
  | 'form_start_eventos'
  | 'form_submit_eventos'
  | 'form_submit_reserva';

// Parâmetros dos eventos
export interface EventParams {
  page_path?: string;
  link_url?: string;
  link_text?: string;
  cta_name?: string;
  click_location?: string;
  form_name?: string;
  section?: string;
  [key: string]: string | number | boolean | undefined;
}

/**
 * Declaração global do gtag
 */
declare global {
  interface Window {
    gtag?: (
      command: string,
      eventName: string,
      params?: EventParams
    ) => void;
    dataLayer?: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Evento padrão do Meta Pixel equivalente a cada evento do GA4, para os públicos de
 * remarketing (planos/plano-remarketing.md). Eventos sem equivalente não vão ao Pixel.
 */
const PIXEL_EVENT: Partial<Record<EventName, string>> = {
  click_whatsapp: 'Contact',
  click_ligar: 'Contact',
  click_reserva: 'Schedule',
  form_submit_reserva: 'Schedule',
  form_submit_eventos: 'Lead',
  click_como_chegar: 'FindLocation',
  // click_menu não vai ao Pixel: o ViewContent sai de toda visita ao /menu (src/components/Tracking.tsx)
};

/**
 * Função principal para enviar eventos ao GA4 (e ao Meta Pixel, quando há equivalente).
 * O GA4 mede todas as visitas; o Pixel também, menos para quem recusa os anúncios
 * (src/components/Tracking.tsx), e aí nada vai ao Meta.
 *
 * @param eventName - Nome do evento (ex: 'click_whatsapp')
 * @param params - Parâmetros adicionais do evento
 */
export const trackEvent = (eventName: EventName, params?: EventParams): void => {
  if (typeof window === 'undefined') return;

  // Adiciona informações automáticas
  const eventParams: EventParams = {
    page_path: window.location.pathname,
    ...params,
  };

  const pixelEvent = PIXEL_EVENT[eventName];
  if (pixelEvent && window.fbq) {
    window.fbq('track', pixelEvent, {
      content_name: eventParams.cta_name ?? eventName,
      content_category: getPageSection(window.location.pathname),
    });
  }

  // Pode não existir se o script do Google foi bloqueado pelo navegador
  if (!window.gtag) return;

  // Envia o evento
  window.gtag('event', eventName, eventParams);

  // Log em desenvolvimento
  if (process.env.NODE_ENV === 'development') {
    console.log('📊 GA4 Event:', eventName, eventParams);
  }
};

/**
 * Eventos específicos com parâmetros predefinidos
 */

// Click em WhatsApp
export const trackWhatsAppClick = (params: {
  cta_name: string;
  click_location: string;
  link_text?: string;
}) => {
  trackEvent('click_whatsapp', {
    ...params,
    link_url: getWhatsAppLink(),
  });
};

// Click em Reserva
export const trackReservaClick = (params: {
  cta_name: string;
  click_location: string;
  link_text?: string;
}) => {
  trackEvent('click_reserva', params);
};

// Click em Como Chegar (Google Maps)
export const trackComochegarClick = (params: {
  cta_name: string;
  click_location: string;
  link_text?: string;
}) => {
  trackEvent('click_como_chegar', {
    ...params,
    link_url: 'https://maps.google.com',
  });
};

// Click para Ligar
export const trackLigarClick = (params: {
  cta_name: string;
  click_location: string;
  link_text?: string;
}) => {
  trackEvent('click_ligar', {
    ...params,
    link_url: 'tel:+5548985008964',
  });
};

// Click no Menu
export const trackMenuClick = (params: {
  cta_name: string;
  click_location: string;
  link_text?: string;
  link_url?: string;
}) => {
  trackEvent('click_menu', params);
};

// Click no Instagram
export const trackInstagramClick = (params: {
  cta_name: string;
  click_location: string;
  link_text?: string;
}) => {
  trackEvent('click_instagram', {
    ...params,
    link_url: 'https://instagram.com/taipeicoffeehouse',
  });
};

// Início do formulário de eventos
export const trackFormStartEventos = (params: {
  form_name: string;
  click_location: string;
}) => {
  trackEvent('form_start_eventos', params);
};

// Submit do formulário de eventos
export const trackFormSubmitEventos = (params: {
  form_name: string;
  click_location: string;
}) => {
  trackEvent('form_submit_eventos', params);
};

// Submit do formulário de reserva
export const trackFormSubmitReserva = (params: {
  form_name: string;
  click_location: string;
}) => {
  trackEvent('form_submit_reserva', params);
};

/**
 * Funções auxiliares
 */

// Retorna o link do WhatsApp
const getWhatsAppLink = (): string => {
  return 'https://wa.me/5548985008964';
};

// Detecta automaticamente a seção da página baseado no pathname
export const getPageSection = (pathname: string): string => {
  if (pathname.includes('brunch')) return 'Brunch';
  if (pathname.includes('menu')) return 'Menu';
  if (pathname.includes('eventos')) return 'Eventos';
  if (pathname.includes('restaurante')) return 'Restaurante';
  if (pathname.includes('kids')) return 'Kids';
  if (pathname.includes('sobre')) return 'Sobre';
  if (pathname.includes('contato')) return 'Contato';
  if (pathname === '/') return 'Home';
  return 'Outra';
};

// Hook para rastreamento automático de scroll
export const trackScroll = (percentage: number): void => {
  if (typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'scroll', {
    percent_scrolled: percentage,
    page_path: window.location.pathname,
  });
};

// Rastreamento de tempo na página
let pageStartTime: number;

export const startPageTimer = (): void => {
  pageStartTime = Date.now();
};

export const trackPageTime = (): void => {
  if (typeof window === 'undefined' || !window.gtag || !pageStartTime) return;

  const timeOnPage = Math.round((Date.now() - pageStartTime) / 1000);

  window.gtag('event', 'time_on_page', {
    value: timeOnPage,
    page_path: window.location.pathname,
  });
};
