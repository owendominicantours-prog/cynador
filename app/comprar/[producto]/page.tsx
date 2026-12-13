import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { CompraForm } from '@/components/CompraForm';
import { JsonLd } from '@/components/JsonLd';
import { aPagar, getProducto, productos, usd } from '@/lib/planes';
import { whatsappUrl } from '@/lib/site-data';
import { breadcrumbSchema, buildMetadata, ofertaSchema, schemaGraph, webPageSchema } from '@/lib/seo';

type Props = { params: Promise<{ producto: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return productos.map(({ slug }) => ({ producto: slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProducto((await params).producto);
  if (!p) return {};
  return buildMetadata({ title: `${p.nombre} por ${usd(p.precio)}`, description: `${p.para} ${p.mitades ? `Empieza con ${usd(aPagar(p))}, lista en ${p.entrega}.` : `Pago único de ${usd(p.precio)}. ${p.entrega}.`}`, path: `/comprar/${p.slug}` });
}

export default async function ComprarPage({ params }: Props) {
  const p = getProducto((await params).producto);
  if (!p) notFound();
  const path = `/comprar/${p.slug}`;
  const wa = `${whatsappUrl}?text=${encodeURIComponent(`Hola Cynador, me interesa: ${p.nombre} (${usd(p.precio)}). Mi negocio es: `)}`;
  return (
    <main>
      <JsonLd data={schemaGraph([
        webPageSchema({ path, name: p.nombre, description: p.para }),
        breadcrumbSchema(path, [{ name: 'Inicio', path: '/' }, { name: 'Precios', path: '/precios' }, { name: p.nombre, path }]),
        ofertaSchema(p),
      ])} />
      <div className="caja compra">
        <div className="resumen">
          <h1>{p.nombre}</h1>
          <p className="detalle">{p.para}</p>
          <dl>
            {p.mitades && <><dt className="hoy">Pagas hoy (50 %)</dt><dd className="hoy">{usd(aPagar(p))}</dd><dt>Al terminar (50 %)</dt><dd>{usd(aPagar(p))}</dd></>}
            <dt className={p.mitades ? '' : 'hoy'}>{p.mitades ? 'Precio total' : 'Pago único'}</dt><dd className={p.mitades ? '' : 'hoy'}>{usd(p.precio)}</dd>
            <dt>{p.slug === 'asesoria' ? 'Duración' : 'Entrega'}</dt><dd>{p.slug === 'asesoria' ? '1 hora' : p.entrega}</dd>
          </dl>
          <div className="detalle"><ul className="lista">{p.incluye.map((x) => <li key={x}><Check aria-hidden="true" />{x}</li>)}</ul></div>
          <p className="detalle">¿Tienes dudas? <a className="enlace" href={wa} target="_blank" rel="noreferrer">Pregúntanos por WhatsApp</a>.</p>
        </div>
        <CompraForm producto={p.slug} pregunta={p.preguntaNegocio} boton={`Pagar ${usd(aPagar(p))}`} precio={aPagar(p)} />
        <div className="solo-movil">
          <h2>Qué incluye</h2>
          <ul className="lista">{p.incluye.map((x) => <li key={x}><Check aria-hidden="true" />{x}</li>)}</ul>
          <a className="boton contorno ancho" href={wa} target="_blank" rel="noreferrer">Preguntar por WhatsApp</a>
        </div>
      </div>
    </main>
  );
}
