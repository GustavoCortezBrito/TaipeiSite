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
  async redirects() {
    return [
      // Redireciona a página principal antiga do Wix para evitar 404 e transferir autoridade
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/inicio',
        destination: '/',
        permanent: true,
      },
      {
        source: '/inicial',
        destination: '/',
        permanent: true,
      },
      // Endereços antigos que o Search Console e o Bing mostravam como 404 (19/12/2026):
      // rotas legadas do Wix, erros de digitação e antiga versão em inglês
      {
        source: '/brunch-florianopolis',
        destination: '/brunch',
        permanent: true,
      },
      {
        source: '/eventos-florianopolis',
        destination: '/espaco-eventos-florianopolis',
        permanent: true,
      },
      {
        source: '/menus',
        destination: '/menu',
        permanent: true,
      },
      {
        source: '/caferia-com-espaco-kids-florianopolis',
        destination: '/cafeteria-com-espaco-kids-florianopolis',
        permanent: true,
      },
      {
        source: '/incio',
        destination: '/',
        permanent: true,
      },
      {
        source: '/reservations',
        destination: '/#contato-form',
        permanent: true,
      },
      {
        source: '/online-ordering',
        destination: '/menu',
        permanent: true,
      },
      {
        source: '/category/:path*',
        destination: '/menu',
        permanent: true,
      },
      // Rotas diretas de /en/ que apontavam para slugs antigos (evita cadeia de 2 redirecionamentos)
      {
        source: '/en/brunch-florianopolis',
        destination: '/brunch',
        permanent: true,
      },
      {
        source: '/en/eventos-florianopolis',
        destination: '/espaco-eventos-florianopolis',
        permanent: true,
      },
      {
        source: '/en/espa%C3%A7o-eventos-florianopolis',
        destination: '/espaco-eventos-florianopolis',
        permanent: true,
      },
      {
        source: '/en/espaço-eventos-florianopolis',
        destination: '/espaco-eventos-florianopolis',
        permanent: true,
      },
      {
        source: '/en/menus',
        destination: '/menu',
        permanent: true,
      },
      {
        source: '/en',
        destination: '/',
        permanent: true,
      },
      // Na Vercel este coringa passava na frente das regras /en/ acima (20/12/2026), gerando
      // cadeia /en/menus -> /menus -> /menu. O lookahead exclui os caminhos que têm regra própria.
      {
        source:
          '/en/:path((?!menus$|brunch-florianopolis$|eventos-florianopolis$|espa%C3%A7o-eventos-florianopolis$|espaço-eventos-florianopolis$).+)',
        destination: '/:path',
        permanent: true,
      },
      // Páginas de agendamento do Wix que ainda aparecem no Semrush e no Bing IndexNow
      {
        source: '/book-online',
        destination: '/',
        permanent: true,
      },
      {
        source: '/booking-calendar/eventos-corporativos-em-florian%C3%B3polis',
        destination: '/service-page/eventos-corporativos-em-florianopolis',
        permanent: true,
      },
      {
        source: '/booking-calendar/eventos-corporativos-em-florianópolis',
        destination: '/service-page/eventos-corporativos-em-florianopolis',
        permanent: true,
      },
      {
        source: '/booking-calendar/eventos-sociais',
        destination: '/service-page/eventos-sociais',
        permanent: true,
      },
      {
        source: '/booking-calendar/:path*',
        destination: '/espaco-eventos-florianopolis',
        permanent: true,
      },
      // Redireciona caminhos comuns em português para suas novas rotas
      {
        source: '/cardapio',
        destination: '/menu',
        permanent: true,
      },
      {
        source: '/sobre',
        destination: '/sobre-o-taipei',
        permanent: true,
      },
      {
        source: '/quem-somos',
        destination: '/sobre-o-taipei',
        permanent: true,
      },
      {
        source: '/sobre-nos',
        destination: '/sobre-o-taipei',
        permanent: true,
      },
      {
        source: '/contato',
        destination: '/#contato-form',
        permanent: true,
      },
      {
        source: '/eventos',
        destination: '/espaco-eventos-florianopolis',
        permanent: true,
      },
      // Redireciona a página de eventos que tinha acento/cedilha no Wix
      {
        source: '/espa%C3%A7o-eventos-florianopolis',
        destination: '/espaco-eventos-florianopolis',
        permanent: true,
      },
      {
        source: '/espaço-eventos-florianopolis',
        destination: '/espaco-eventos-florianopolis',
        permanent: true,
      },
      // Redireciona variações com acento da página Espaço Kids
      {
        source: '/cafeteria-com-espa%C3%A7o-kids-florian%C3%B3polis',
        destination: '/cafeteria-com-espaco-kids-florianopolis',
        permanent: true,
      },
      {
        source: '/cafeteria-com-espaço-kids-florianópolis',
        destination: '/cafeteria-com-espaco-kids-florianopolis',
        permanent: true,
      },
      {
        source: '/cafeteria-com-espaco-kids-florian%C3%B3polis',
        destination: '/cafeteria-com-espaco-kids-florianopolis',
        permanent: true,
      },
      {
        source: '/cafeteria-com-espa%C3%A7o-kids-florianopolis',
        destination: '/cafeteria-com-espaco-kids-florianopolis',
        permanent: true,
      },
      // Redireciona a página de eventos corporativos que tinha acento no Wix
      {
        source: '/service-page/eventos-corporativos-em-florian%C3%B3polis',
        destination: '/service-page/eventos-corporativos-em-florianopolis',
        permanent: true,
      },
      {
        source: '/service-page/eventos-corporativos-em-florianópolis',
        destination: '/service-page/eventos-corporativos-em-florianopolis',
        permanent: true,
      },
      // Redireciona serviços antigos do Wix (agendamento e loja) para evitar erros 404
      {
        source: '/booking-services/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/store-categories/:path*',
        destination: '/menu',
        permanent: true,
      },
      {
        source: '/product-page/:path*',
        destination: '/menu',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
