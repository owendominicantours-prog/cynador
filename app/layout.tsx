import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google';
import Script from 'next/script';
import { Footer } from '@/components/Footer';
import { GoogleAnalytics } from '@/components/GoogleAnalytics';
import { Header } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { siteUrl } from '@/lib/site-data';
import { organizationSchema, schemaGraph, websiteSchema } from '@/lib/seo';
import './globals.css';
import './crm.css';

const cuerpo = Instrument_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const titulos = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Diseño web, desarrollo y SEO en República Dominicana | Cynador',
    template: '%s | Cynador',
  },
  description:
    'Diseñamos y desarrollamos páginas web, plataformas digitales y sistemas SEO para negocios que quieren vender más.',
  keywords: ['diseño web premium', 'desarrollo web', 'agencia SEO', 'Next.js', 'SEO programático'],
  authors: [{ name: 'Cynador', url: siteUrl }],
  creator: 'Cynador',
  publisher: 'Cynador',
  openGraph: {
    title: 'Cynador: diseño web, desarrollo y SEO',
    description: 'Páginas web, sistemas de reservas y SEO para negocios que quieren conseguir clientes por internet.',
    type: 'website',
    locale: 'es_DO',
    url: '/',
    siteName: 'Cynador',
    images: [{ url: '/projects/proactivitis.webp', width: 1440, height: 900 }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2d2e83',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${cuerpo.variable} ${titulos.variable}`}>
      <body>
        <Script src="https://proactivitis.com/support-widget.js?v=1" data-site="cynador" data-brand="Cynador" data-color="#2d2e83" strategy="afterInteractive" />
        <GoogleAnalytics />
        <JsonLd data={schemaGraph([organizationSchema(), websiteSchema()])} />
        <a className="salto" href="#contenido">Ir al contenido</a>
        <Header />
        <div id="contenido">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
