// Direcciones de la web anterior (WordPress, 2021-2025) que Google aún conoce. No quitar.
const viejas = [
  ['/servicio-de-seo', '/servicios/agencia-seo'],
  ['/search-engine-optimization', '/servicios/agencia-seo'],
  ['/category/seo', '/servicios/agencia-seo'],
  ['/tag/seo', '/servicios/agencia-seo'],
  ['/categoria/posicionamiento', '/servicios/agencia-seo'],
  ['/ppc-management', '/servicios/reportes-de-campanas'],
  ['/categoria/publicidad', '/servicios/promociones-online'],
  ['/content-marketing', '/servicios/agencia-de-marketing-de-contenidos'],
  ['/social-media-marketing', '/servicios/social-media'],
  ['/tag/smm', '/servicios/social-media'],
  ['/app-development', '/servicios/plataformas-y-sistemas-web'],
  ['/category/desarrollo-web', '/servicios/agencia-de-desarrollo-web'],
  ['/categoria/desarrollo', '/servicios/agencia-de-desarrollo-web'],
  ['/category/branding', '/servicios/diseno-de-identidad'],
  ['/category/:resto*', '/servicios'],
  ['/categoria/:resto*', '/servicios'],
  ['/tag/:resto*', '/servicios'],
  ['/blog', '/servicios'],
  ['/author/:resto*', '/nosotros'],
  ['/cotizar', '/contacto'],
  ['/contact', '/contacto'],
  ['/contacts', '/contacto'],
  ['/soporte', '/contacto'],
  ['/enviar-ticket', '/contacto'],
  ['/mis-tickets', '/contacto'],
  ['/about', '/nosotros'],
  ['/moises-marte', '/nosotros'],
  ['/home', '/'],
  ['/privacidad', '/condiciones'],
  ['/terminosycondiciones', '/condiciones'],
  ['/proyectos/seo', '/proyectos'],
  ['/proyectos/web1', '/proyectos'],
  ['/proyectos/proyecto-branding-1', '/proyectos'],
  ['/project', '/proyectos'],
  ['/portfolio', '/proyectos'],
  ['/portfolio/:resto*', '/proyectos'],
  ['/portfolio-grid', '/proyectos'],
  ['/portfolio-cat/:resto*', '/proyectos'],
  ['/portfolio-category/:resto*', '/proyectos'],
  ['/portfolio-tag/:resto*', '/proyectos'],
  ['/2019/05/12/how-to-google-my-business-optimization', '/servicios/geo-seo'],
  ['/2019/06/20/seo-best-practice-5-seo-audit-must-haves', '/servicios/auditoria-web'],
  ['/2019/07/10/what-to-look-for-in-an-seo-consultant', '/servicios/consultoria-seo'],
  ['/2019/11/21/:resto*', '/servicios/seo-tecnico'],
  ['/2019/:resto*', '/servicios/agencia-seo'],
  ['/2018/:resto*', '/servicios/agencia-seo'],
  ['/2017/:resto*', '/servicios/agencia-seo'],
  ['/2020/06/27/search-engine-optimization-techniques', '/servicios/agencia-seo'],
  ['/2020/06/27/:resto*', '/servicios/estrategias-de-comunicacion'],
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.SELF_HOSTED === 'true' ? { output: 'standalone', experimental: { cpus: 1 } } : {}),
  images: {
    formats: ['image/webp'], // avif tarda segundos en generarse en la primera visita
  },
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'cynador.vercel.app' }],
        destination: 'https://cynador.com/:path*',
        permanent: true,
      },
      ...viejas.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  poweredByHeader: false,
};
module.exports = nextConfig;
