import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { CompraForm } from '@/components/CompraForm';
import { JsonLd } from '@/components/JsonLd';
import { Preguntas } from '@/components/Preguntas';
import { ProjectCard } from '@/components/ProjectCard';
import { aPagar, getProducto, productos, usd } from '@/lib/planes';
import { faqSchema } from '@/lib/preguntas';
import { getProject, whatsappUrl } from '@/lib/site-data';
import { ventas } from '@/lib/venta';
import { absoluteUrl, breadcrumbSchema, buildMetadata, ofertaSchema, schemaGraph, webPageSchema } from '@/lib/seo';

type Props = { params: Promise<{ producto: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return productos.map(({ slug }) => ({ producto: slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProducto((await params).producto);
  if (!p) return {};
  return buildMetadata({ title: `${p.nombre} por ${usd(p.precio)}`, description: ventas[p.slug].gancho, path: `/comprar/${p.slug}` });
}

export default async function ComprarPage({ params }: Props) {
  const p = getProducto((await params).producto);
  if (!p) notFound();
  const v = ventas[p.slug];
  const path = `/comprar/${p.slug}`;
  const wa = `${whatsappUrl}?text=${encodeURIComponent(`Hola Cynador, me interesa: ${p.nombre} (${usd(p.precio)}). Mi negocio es: `)}`;
  const preguntas = v.faq.map(([q, a]) => ({ q, a }));
  const accion = p.mitades ? `Empezar con ${usd(aPagar(p))}` : p.slug === 'asesoria' ? `Reservar por ${usd(p.precio)}` : `Pedir auditoría por ${usd(p.precio)}`;
  return (
    <main>
      <JsonLd data={schemaGraph([
        webPageSchema({ path, name: p.nombre, description: v.gancho }),
        breadcrumbSchema(path, [{ name: 'Inicio', path: '/' }, { name: 'Precios', path: '/precios' }, { name: p.nombre, path }]),
        ofertaSchema(p),
        faqSchema(`${absoluteUrl(path)}#preguntas`, preguntas),
      ])} />
      <section className="portada venta"><div className="caja">
        <div className="portada-texto">
          <p className="venta-nombre">{p.nombre}, {usd(p.precio)}</p>
          <h1>{v.h1}</h1>
          <p>{v.gancho}</p>
          <div className="acciones"><a className="boton comprar" href="#empezar">{accion}</a><a className="boton contorno" href={wa} target="_blank" rel="noreferrer">Preguntar por WhatsApp</a></div>
        </div>
      </div></section>
      <section className="seccion"><div className="caja dos"><h2>{v.problema.h}</h2><div className="texto grande">{v.problema.p.map((t) => <p key={t}>{t}</p>)}</div></div></section>
      {v.bloques.map((b, i) => (
        <section className={`seccion${i % 2 === 0 ? ' suave' : ''}`} key={b.h}><div className="caja">
          <div className="titular ancha"><h2>{b.h}</h2>{b.p.map((t) => <p key={t}>{t}</p>)}</div>
          {b.puntos && <ul className={`razones${b.puntos.length === 4 ? ' pares' : ''}`}>{b.puntos.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>}
        </div></section>
      ))}
      {v.tecnologia && (
        <section className="seccion tecnica"><div className="caja dos">
          <div className="texto"><h2>{v.tecnologia.h}</h2><p>{v.tecnologia.p}</p></div>
          <dl>{v.tecnologia.piezas.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        </div></section>
      )}
      {v.muestras.length > 0 && (
        <section className="seccion"><div className="caja">
          <div className="titular"><h2>Esto ya lo hemos construido</h2><p>Páginas reales, en línea ahora mismo. Ábrelas, tócalas y piensa en tu negocio.</p></div>
          <div className="trabajos">{v.muestras.map((m) => <ProjectCard key={m} project={getProject(m)!} />)}</div>
        </div></section>
      )}
      <section className="seccion suave" id="empezar"><div className="caja compra">
        <div className="resumen">
          <h2>{v.cierre.h}</h2>
          <p>{v.cierre.p}</p>
          <dl>
            {p.mitades && <><dt className="hoy">Pagas hoy (50 %)</dt><dd className="hoy">{usd(aPagar(p))}</dd><dt>Al terminar (50 %)</dt><dd>{usd(aPagar(p))}</dd></>}
            <dt className={p.mitades ? '' : 'hoy'}>{p.mitades ? 'Precio total' : 'Pago único'}</dt><dd className={p.mitades ? '' : 'hoy'}>{usd(p.precio)}</dd>
            <dt>{p.slug === 'asesoria' ? 'Duración' : 'Entrega'}</dt><dd>{p.slug === 'asesoria' ? '1 hora' : p.entrega}</dd>
          </dl>
        </div>
        <CompraForm producto={p.slug} pregunta={p.preguntaNegocio} boton={`Pagar ${usd(aPagar(p))}`} precio={aPagar(p)} />
      </div></section>
      <section className="seccion"><div className="caja mitades">
        <div className="texto"><h2>Todo lo que te llevas</h2><p>{v.llevas}</p><ul className="lista">{p.incluye.map((x) => <li key={x}><Check aria-hidden="true" />{x}</li>)}</ul></div>
        <div className="texto"><h2>Antes de decidirte</h2><Preguntas items={preguntas} /><p>¿Te queda una duda? <a className="enlace" href={wa} target="_blank" rel="noreferrer">Escríbenos por WhatsApp</a>.</p></div>
      </div></section>
    </main>
  );
}
