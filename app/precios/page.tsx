import type { Metadata } from 'next';
import { CTA } from '@/components/CTA';
import { JsonLd } from '@/components/JsonLd';
import { Planes, Sueltos } from '@/components/Planes';
import { Preguntas } from '@/components/Preguntas';
import { faqSchema, preguntasVenta } from '@/lib/preguntas';
import { productos } from '@/lib/planes';
import { absoluteUrl, breadcrumbSchema, buildMetadata, ofertaSchema, schemaGraph, webPageSchema } from '@/lib/seo';

const title = 'Precios de páginas web: US$500, US$800 y US$2,000';
const description = 'Precios fijos de páginas web: Esencial US$500, Negocio US$800 y Pro con CRM US$2,000. 50 % para empezar, 50 % al terminar. Auditoría y asesoría, US$50.';
export const metadata: Metadata = buildMetadata({ title, description, path: '/precios', keywords: ['precios de páginas web', 'precio página web República Dominicana', 'página web con CRM precio'] });

export default function PreciosPage() {
  return (
    <main>
      <JsonLd data={schemaGraph([
        webPageSchema({ path: '/precios', name: title, description, mainEntityId: `${absoluteUrl('/precios')}#ofertas` }),
        breadcrumbSchema('/precios', [{ name: 'Inicio', path: '/' }, { name: 'Precios', path: '/precios' }]),
        { '@type': 'OfferCatalog', '@id': `${absoluteUrl('/precios')}#ofertas`, name: 'Precios de Cynador', itemListElement: productos.map(ofertaSchema) },
        faqSchema(`${absoluteUrl('/precios')}#preguntas`, preguntasVenta),
      ])} />
      <section className="cabecera"><div className="caja"><h1>Precios de páginas web</h1><p>Pagas por una página hecha para tu negocio, con textos que venden y preparada para Google. La mitad para empezar y la otra mitad cuando la ves terminada.</p></div></section>
      <section className="seccion"><div className="caja dos"><h2>¿Cuánto te cuesta no tenerla?</h2><div className="texto grande"><p>Haz la cuenta con tu negocio. ¿Cuánto te deja un cliente? ¿Cuántos necesitas para recuperar US$500? Para muchos negocios son dos o tres, y la página sigue trabajando después.</p><p>Lo que pagas no es un diseño bonito. Es ordenar lo que vendes, decirlo de forma que se entienda y dejar un camino corto hasta tu WhatsApp o hasta el pago.</p></div></div></section>
      <section className="seccion suave"><div className="caja"><Planes /></div></section>
      <section className="seccion"><div className="caja"><div className="titular"><h2>Auditoría y asesoría</h2><p>Para mejorar lo que ya tienes o decidir por dónde empezar.</p></div><Sueltos /></div></section>
      <section className="seccion suave"><div className="caja dos"><h2>Preguntas antes de comprar</h2><Preguntas items={preguntasVenta} /></div></section>
      <CTA />
    </main>
  );
}
