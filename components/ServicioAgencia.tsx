import Link from 'next/link';
import { Check } from 'lucide-react';
import { CTA } from '@/components/CTA';
import { JsonLd } from '@/components/JsonLd';
import { Preguntas } from '@/components/Preguntas';
import { serviciosAgencia, type ServicioAgencia as Servicio } from '@/lib/agencia';
import { aPagar, getProducto, usd } from '@/lib/planes';
import { faqSchema } from '@/lib/preguntas';
import { absoluteUrl, breadcrumbSchema, ofertaSchema, schemaGraph, serviceSchema, webPageSchema } from '@/lib/seo';
import { whatsappUrl } from '@/lib/site-data';

export function ServicioAgencia({ s }: { s: Servicio }) {
  const path = `/servicios/${s.slug}`;
  const p = s.producto && getProducto(s.producto);
  const preguntas = s.faq.map(([q, a]) => ({ q, a }));
  const wa = `${whatsappUrl}?text=${encodeURIComponent(`Hola Cynador, me interesa: ${s.nombre}. Mi negocio es: `)}`;
  const i = serviciosAgencia.indexOf(s);
  const otros = [1, 2, 3, 4, 5, 6].map((n) => serviciosAgencia[(i + n) % serviciosAgencia.length]);
  return (
    <main>
      <JsonLd data={schemaGraph([
        webPageSchema({ path, name: s.titulo, description: s.gancho, mainEntityId: `${absoluteUrl(path)}#service` }),
        breadcrumbSchema(path, [{ name: 'Inicio', path: '/' }, { name: 'Servicios', path: '/servicios' }, { name: s.nombre, path }]),
        { ...serviceSchema({ path, name: s.nombre, description: s.gancho, audience: 'Negocios y empresas' }), ...(p ? { offers: ofertaSchema(p) } : {}) },
        faqSchema(`${absoluteUrl(path)}#preguntas`, preguntas),
      ])} />
      <section className="cabecera"><div className="caja">
        <nav className="migas" aria-label="Ruta"><Link href="/">Inicio</Link><span>/</span><Link href="/servicios">Servicios</Link></nav>
        <h1>{s.h1}</h1><p>{s.gancho}</p>
        <div className="acciones">
          {p && <Link className="boton comprar" href={`/comprar/${p.slug}`}>{p.mitades ? `Empezar con ${usd(aPagar(p))}` : `${p.slug === 'asesoria' ? 'Reservar reunión' : 'Pedir auditoría'} por ${usd(p.precio)}`}</Link>}
          <a className={`boton ${p ? 'contorno' : 'comprar'}`} href={wa} target="_blank" rel="noreferrer">Preguntar por WhatsApp</a>
        </div>
      </div></section>
      <section className="seccion"><div className="caja dos"><h2>{s.nombre} para vender más</h2><div className="texto grande">{s.texto.map((t) => <p key={t}>{t}</p>)}</div></div></section>
      <section className="seccion suave"><div className="caja mitades">
        <div className="texto"><h2>Qué incluye</h2><ul className="lista">{s.incluye.map((x) => <li key={x}><Check aria-hidden="true" />{x}</li>)}</ul></div>
        <div className="texto"><h2>Te conviene si…</h2><ul className="vinetas">{s.cuando.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div></section>
      <section className="seccion"><div className="caja dos"><h2>Preguntas frecuentes</h2><Preguntas items={preguntas} /></div></section>
      <section className="seccion suave"><div className="caja"><div className="titular"><h2>Otros servicios</h2></div><div className="servicios">{otros.map((o) => <Link className="servicio" key={o.slug} href={`/servicios/${o.slug}`}><h3>{o.nombre}</h3><p>{o.gancho}</p></Link>)}</div></div></section>
      <CTA />
    </main>
  );
}
