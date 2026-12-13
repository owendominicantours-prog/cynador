import type { Metadata } from 'next';
import Link from 'next/link';
import { CTA } from '@/components/CTA';
import { JsonLd } from '@/components/JsonLd';
import { planes, usd } from '@/lib/planes';
import { absoluteUrl, breadcrumbSchema, buildMetadata, organizationId, pageId, schemaGraph, webPageSchema } from '@/lib/seo';

const path = '/cuanto-cuesta-una-pagina-web';
const title = '¿Cuánto cuesta una página web en República Dominicana?';
const description = 'En Cynador una página web cuesta entre US$500 y US$2,000. Qué cambia el precio, qué se paga aparte y cuál te conviene según tu negocio.';
export const metadata: Metadata = buildMetadata({ title, description, path, type: 'article', keywords: ['cuánto cuesta una página web', 'precio de una página web en República Dominicana', 'cuánto cobran por hacer una página web'] });

export default function CuantoCuestaPage() {
  return (
    <main>
      <JsonLd data={schemaGraph([
        webPageSchema({ path, name: title, description, mainEntityId: `${absoluteUrl(path)}#articulo` }),
        breadcrumbSchema(path, [{ name: 'Inicio', path: '/' }, { name: 'Cuánto cuesta una página web', path }]),
        { '@type': 'Article', '@id': `${absoluteUrl(path)}#articulo`, headline: title, description, datePublished: '2026-12-12', dateModified: '2026-12-12', author: { '@id': organizationId }, publisher: { '@id': organizationId }, mainEntityOfPage: { '@id': pageId(path) }, inLanguage: 'es' },
      ])} />
      <section className="cabecera"><div className="estrecha"><h1>¿Cuánto cuesta una página web?</h1><p>En Cynador, entre US$500 y US$2,000. La diferencia está en cuántas páginas tiene y en lo que el cliente puede hacer en ella: escribirte, reservar o pagar.</p></div></section>
      <section className="seccion"><div className="estrecha texto">
        <div className="tabla"><table>
          <thead><tr><th>Página</th><th>Precio</th><th>Para empezar</th><th>Entrega</th></tr></thead>
          <tbody>{planes.map((p) => <tr key={p.slug}><td><Link className="enlace" href={`/comprar/${p.slug}`}>{p.nombre}</Link></td><td>{usd(p.precio)}</td><td>{usd(p.precio / 2)}</td><td>{p.entrega}</td></tr>)}</tbody>
        </table></div>
        <h2>Qué hace subir el precio</h2>
        <ul className="vinetas">
          <li><b>La cantidad de páginas.</b> La Esencial es una sola página completa, la Negocio llega a 4 y la Pro a 8. Cada una lleva su texto, sus fotos y su diseño, y las adicionales cuestan US$100. También ayuda a salir en más búsquedas.</li>
          <li><b>Lo que el cliente puede hacer.</b> Un botón de WhatsApp es sencillo. Un calendario de citas o un cobro con tarjeta necesitan más programación y más pruebas.</li>
          <li><b>Los idiomas.</b> Una página en español e inglés tiene el doble de textos, por eso el segundo idioma viene en la Página Pro. Si vendes a turistas, suele valer la pena.</li>
          <li><b>El panel y el CRM.</b> Si quieres cambiar precios tú mismo y tener a tus clientes ordenados, hay un sistema detrás de la página.</li>
        </ul>
        <h2>Qué se paga aparte</h2>
        <p>El dominio, que es tu dirección (tunegocio.com), se renueva cada año. El alojamiento es el servicio que mantiene tu página encendida. Los dos quedan a tu nombre y no están incluidos en el precio de la página.</p>
        <h2>Cuál te conviene</h2>
        <p>Si hoy consigues clientes por recomendación y quieres que te encuentren, empieza con la <Link className="enlace" href="/comprar/esencial">Página Esencial</Link>. Si tienes un menú, un catálogo o das citas, mira la <Link className="enlace" href="/comprar/negocio">Página Negocio</Link>. Si quieres cobrar en línea y llevar el control de tus clientes, necesitas la <Link className="enlace" href="/comprar/pro">Página Pro con CRM</Link>.</p>
        <h2>Antes de pagarle a alguien</h2>
        <ul className="vinetas">
          <li>Pide ver páginas que haya hecho y ábrelas en tu teléfono. <Link className="enlace" href="/proyectos">Estas son las nuestras</Link>.</li>
          <li>Pregunta a nombre de quién queda el dominio. Debe quedar a tu nombre.</li>
          <li>Pide por escrito qué incluye, cuántos cambios puedes pedir y cuándo se entrega.</li>
          <li>Desconfía de quien te garantice el primer lugar en Google. Nadie controla ese puesto.</li>
        </ul>
        <h2>Si ya tienes una página</h2>
        <p>Quizás no necesitas otra. Con la <Link className="enlace" href="/servicios/auditoria-web">auditoría de US$50</Link> te decimos qué falla y si conviene arreglarla o hacerla de nuevo.</p>
      </div></section>
      <CTA />
    </main>
  );
}
