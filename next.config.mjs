// Endereços antigos (Wix, erros de digitação e variações com acento) e o novo destino de cada um.
// A ordem importa: as regras específicas vêm antes dos coringas (:path*).
const enderecosAntigos = [
  // Página principal antiga do Wix
  { source: '/home', destination: '/' },
  { source: '/inicio', destination: '/' },
  { source: '/inicial', destination: '/' },
  // Endereços que o Search Console e o Bing mostravam como 404 (19/12/2026): rotas legadas do Wix e erros de digitação
  { source: '/brunch-florianopolis', destination: '/brunch' },
  { source: '/eventos-florianopolis', destination: '/espaco-eventos-florianopolis' },
  { source: '/menus', destination: '/menu' },
  { source: '/caferia-com-espaco-kids-florianopolis', destination: '/cafeteria-com-espaco-kids-florianopolis' },
  { source: '/incio', destination: '/' },
  { source: '/reservations', destination: '/#contato-form' },
  { source: '/online-ordering', destination: '/menu' },
  { source: '/category/:path*', destination: '/menu' },
  // Páginas de agendamento do Wix que ainda aparecem no Semrush e no Bing IndexNow
  { source: '/book-online', destination: '/' },
  { source: '/booking-calendar/eventos-corporativos-em-florian%C3%B3polis', destination: '/service-page/eventos-corporativos-em-florianopolis' },
  { source: '/booking-calendar/eventos-corporativos-em-florianópolis', destination: '/service-page/eventos-corporativos-em-florianopolis' },
  { source: '/booking-calendar/eventos-sociais', destination: '/service-page/eventos-sociais' },
  { source: '/booking-calendar/:path*', destination: '/espaco-eventos-florianopolis' },
  // Caminhos comuns em português
  { source: '/cardapio', destination: '/menu' },
  { source: '/sobre', destination: '/sobre-o-taipei' },
  { source: '/quem-somos', destination: '/sobre-o-taipei' },
  { source: '/sobre-nos', destination: '/sobre-o-taipei' },
  { source: '/contato', destination: '/#contato-form' },
  { source: '/eventos', destination: '/espaco-eventos-florianopolis' },
  // Página de eventos que tinha acento e cedilha no Wix
  { source: '/espa%C3%A7o-eventos-florianopolis', destination: '/espaco-eventos-florianopolis' },
  { source: '/espaço-eventos-florianopolis', destination: '/espaco-eventos-florianopolis' },
  // Variações com acento da página Espaço Kids
  { source: '/cafeteria-com-espa%C3%A7o-kids-florian%C3%B3polis', destination: '/cafeteria-com-espaco-kids-florianopolis' },
  { source: '/cafeteria-com-espaço-kids-florianópolis', destination: '/cafeteria-com-espaco-kids-florianopolis' },
  { source: '/cafeteria-com-espaco-kids-florian%C3%B3polis', destination: '/cafeteria-com-espaco-kids-florianopolis' },
  { source: '/cafeteria-com-espa%C3%A7o-kids-florianopolis', destination: '/cafeteria-com-espaco-kids-florianopolis' },
  // Página de eventos corporativos que tinha acento no Wix
  { source: '/service-page/eventos-corporativos-em-florian%C3%B3polis', destination: '/service-page/eventos-corporativos-em-florianopolis' },
  { source: '/service-page/eventos-corporativos-em-florianópolis', destination: '/service-page/eventos-corporativos-em-florianopolis' },
  // Serviços antigos do Wix (agendamento e loja)
  { source: '/booking-services/:path*', destination: '/' },
  { source: '/store-categories/:path*', destination: '/menu' },
  { source: '/product-page/:path*', destination: '/menu' },
];

// A antiga versão em inglês do Wix (/en/...) vai direto ao destino final de cada endereço antigo.
// Antes só 5 deles tinham regra própria, e o coringa abaixo fazia /en/eventos -> /eventos ->
// /espaco-eventos-florianopolis, com 2 saltos (22/12/2026).
const versaoEmIngles = enderecosAntigos.map((r) => ({ source: `/en${r.source}`, destination: r.destination }));

// Coringa /en/<qualquer coisa> -> /<qualquer coisa>, para as páginas que existem com o mesmo nome.
// Na Vercel ele passava na frente das regras /en/ (20/12/2026), por isso o lookahead exclui os
// caminhos que já têm regra própria.
const escaparRegex = (texto) => texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const excecoesEn = enderecosAntigos
  .map(({ source }) => {
    const caminho = source.slice(1);
    return caminho.endsWith('/:path*')
      ? `${escaparRegex(caminho.slice(0, -'/:path*'.length))}(?:/|$)`
      : `${escaparRegex(caminho)}$`;
  })
  .join('|');

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF primeiro (bem menor que WebP) e no máximo 1920 px: acima disso as fotos de topo
    // passavam de 2 MB (Ahrefs: "Image file size too large", 11/12/2026).
    // Só na Vercel (VERCEL=1 no build), onde cada imagem é otimizada uma vez e fica em cache. No
    // computador, só WebP: codificar AVIF na hora é bem mais lento e ocupava o servidor local a ponto
    // de atrasar até as fontes (21/12/2026).
    formats: process.env.VERCEL ? ['image/avif', 'image/webp'] : ['image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'static.wixstatic.com',
      },
    ],
  },
  // Cabeçalhos de segurança que o Screaming Frog apontava como ausentes (22/12/2026). A CSP só
  // limita quem pode pôr o site num iframe e alguns pontos fixos; não restringe scripts, para não
  // quebrar Google Analytics, Meta Pixel, Clarity, WhatsApp e o mapa.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      ...enderecosAntigos,
      ...versaoEmIngles,
      { source: '/en', destination: '/' },
      { source: `/en/:path((?!${excecoesEn}).+)`, destination: '/:path' },
    ].map((r) => ({ ...r, permanent: true }));
  },
};

export default nextConfig;
