import type { Metadata } from 'next';
import { CTA } from '@/components/CTA';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema, buildMetadata, organizationId, schemaGraph, webPageSchema } from '@/lib/seo';

const title = 'Sobre Cynador';
const description = 'Cynador es una agencia de diseño, desarrollo web, aplicaciones y SEO nacida en República Dominicana que trabaja con negocios de cualquier país.';
export const metadata: Metadata = buildMetadata({ title, description, path: '/nosotros', keywords: ['agencia Cynador', 'agencia de marketing República Dominicana', 'equipo desarrollo web', 'agencia SEO'] });

export default function AboutPage() {
  return (
    <main>
      <JsonLd data={schemaGraph([
        webPageSchema({ path: '/nosotros', name: title, description, type: 'AboutPage', mainEntityId: organizationId }),
        breadcrumbSchema('/nosotros', [{ name: 'Inicio', path: '/' }, { name: 'Nosotros', path: '/nosotros' }]),
      ])} />
      <section className="cabecera"><div className="caja"><h1>Nacimos en el Caribe y construimos para el mundo</h1><p>Cynador es una agencia de República Dominicana con una convicción: desde aquí se pueden crear productos digitales capaces de competir en cualquier mercado.</p></div></section>
      <section className="seccion"><div className="caja dos"><h2>No vendemos horas. Construimos algo que te queda.</h2><div className="texto grande"><p>Detrás de Cynador hay negocios propios de excursiones y traslados. Aprendimos a hacer páginas porque necesitábamos vender, y eso cambia la forma de trabajar: antes de hablar de colores, preguntamos quién te compra y por qué.</p><p>Nos dedicamos a identidad digital, producto web y crecimiento orgánico. Trabajamos con el dueño de un salón y con empresas que atienden reservas todos los días. El trato es el mismo: precio claro, respuestas directas y una página que cumpla su función.</p></div></div></section>
      <section className="seccion suave"><div className="caja dos"><h2>Cómo trabajamos</h2><ul className="puntos">
        <li><h3>Visión comercial</h3><p>Todo empieza en tu negocio: qué vendes, a quién y qué le impide comprarte hoy.</p></li>
        <li><h3>Ejecución técnica</h3><p>Escribimos el código que sostiene la idea y lo probamos en el teléfono, donde está tu cliente.</p></li>
        <li><h3>Crecimiento orgánico</h3><p>Preparamos cada página para Google, porque una visita que llega sola vale más que una que pagas todos los días.</p></li>
        <li><h3>Responsabilidad</h3><p>Decimos lo que sabemos y medimos lo que afirmamos. Si algo no te conviene, te lo decimos antes de cobrarte.</p></li>
      </ul></div></section>
      <CTA />
    </main>
  );
}
