import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { Planes, Sueltos } from '@/components/Planes';
import { ServicioAgencia } from '@/components/ServicioAgencia';
import { getServicioAgencia, serviciosAgencia } from '@/lib/agencia';
import { productoDeServicio, usd } from '@/lib/planes';
import { CTA } from '@/components/CTA';
import { JsonLd } from '@/components/JsonLd';
import { getService, industries, markets, services } from '@/lib/site-data';
import { absoluteUrl, breadcrumbSchema, buildMetadata, schemaGraph, serviceSchema, webPageSchema } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return [...services, ...serviciosAgencia].map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const agencia = getServicioAgencia(slug);
  if (agencia) return buildMetadata({ title: agencia.titulo, description: agencia.gancho, path: `/servicios/${slug}`, keywords: [agencia.nombre, `${agencia.nombre} Punta Cana`, `${agencia.nombre} República Dominicana`] });
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({ title: service.name, description: service.description, path: `/servicios/${service.slug}`, keywords: [service.name, service.shortName, 'agencia especializada', 'página web para negocios'] });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const agencia = getServicioAgencia(slug);
  if (agencia) return <ServicioAgencia s={agencia} />;
  const service = getService(slug);
  if (!service) notFound();
  const path = `/servicios/${service.slug}`;
  const producto = productoDeServicio(service.slug);
  return (
    <main>
      <JsonLd data={schemaGraph([
        webPageSchema({ path, name: service.name, description: service.description, mainEntityId: `${absoluteUrl(path)}#service` }),
        breadcrumbSchema(path, [{ name: 'Inicio', path: '/' }, { name: 'Servicios', path: '/servicios' }, { name: service.name, path }]),
        serviceSchema({ path, name: service.name, description: service.description, audience: 'Negocios y empresas' }),
      ])} />
      <section className="cabecera"><div className="caja"><nav className="migas" aria-label="Ruta"><Link href="/">Inicio</Link><span>/</span><Link href="/servicios">Servicios</Link></nav><h1>{service.name}: {service.promise.charAt(0).toLowerCase() + service.promise.slice(1).replace(/\.$/, '')}</h1><p>{service.description}</p><div className="acciones"><Link className="boton comprar" href={`/comprar/${producto.slug}`}>{producto.mitades ? `Empezar con ${usd(producto.precio / 2)}` : `Pedir auditoría por ${usd(producto.precio)}`}</Link><Link className="boton contorno" href="/contacto">Hablar de mi proyecto</Link></div></div></section>
      <section className="seccion"><div className="caja dos"><h2>{service.eyebrow}</h2><div className="texto grande">{service.venta.map((t) => <p key={t}>{t}</p>)}</div></div></section>
      <section className="seccion suave"><div className="caja mitades"><div className="texto"><h2>Qué incluye</h2><ul className="lista">{service.deliverables.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul></div><div className="texto"><h2>Qué buscamos conseguir</h2><ul className="lista">{service.outcomes.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul></div></div></section>
      <section className="seccion"><div className="caja"><div className="titular"><h2>{producto.mitades ? 'Elige cómo quieres empezar' : 'Empieza por la auditoría'}</h2><p>{producto.mitades ? 'Pagas el 50 % para empezar y el otro 50 % cuando está terminada.' : 'Primero vemos qué necesita tu página. Con eso te damos el precio exacto del trabajo.'}</p></div>{producto.mitades ? <Planes /> : <Sueltos />}</div></section>
      <section className="seccion suave"><div className="caja"><div className="titular"><h2>Especialización por industria y mercado</h2><p>Cada negocio vende de una forma distinta. Busca el tuyo.</p></div><div className="enlaces">{markets.slice(0, 3).map((market) => <div key={market.slug}><b>{market.name}</b>{industries.map((industry) => <Link key={industry.slug} href={`/soluciones/${service.slug}/${market.slug}/${industry.slug}`}>{service.shortName} para {industry.name.toLowerCase()}</Link>)}</div>)}</div></div></section>
      <CTA />
    </main>
  );
}
