import type { Metadata } from 'next';
import Link from 'next/link';
import { CTA } from '@/components/CTA';
import { JsonLd } from '@/components/JsonLd';
import { serviciosAgencia } from '@/lib/agencia';
import { Sueltos } from '@/components/Planes';
import { productoDeServicio, usd } from '@/lib/planes';
import { services } from '@/lib/site-data';
import { absoluteUrl, breadcrumbSchema, buildMetadata, itemListSchema, schemaGraph, servicesItemList, webPageSchema } from '@/lib/seo';

const title = 'Diseño web, desarrollo y SEO';
const description = 'Servicios de diseño web, desarrollo Next.js, plataformas, aplicaciones, e-commerce, SEO técnico y SEO programático. Páginas desde US$500.';
export const metadata: Metadata = buildMetadata({ title, description, path: '/servicios', keywords: ['servicios de diseño web', 'desarrollo Next.js', 'SEO técnico', 'SEO programático', 'plataformas web'] });

export default function ServicesPage() {
  return (
    <main>
      <JsonLd data={schemaGraph([
        webPageSchema({ path: '/servicios', name: title, description, type: 'CollectionPage', mainEntityId: `${absoluteUrl('/servicios')}#itemlist` }),
        breadcrumbSchema('/servicios', [{ name: 'Inicio', path: '/' }, { name: 'Servicios', path: '/servicios' }]),
        itemListSchema({ path: '/servicios', name: 'Servicios de Cynador', items: servicesItemList }),
      ])} />
      <section className="cabecera"><div className="caja"><h1>Diseñamos, desarrollamos y posicionamos negocios en internet</h1><p>No necesitas seis proveedores que no se hablan entre ellos. Aquí la estrategia, el diseño, el código y Google los trabaja el mismo equipo, desde la primera idea hasta tu primer cliente.</p></div></section>
      <section className="seccion"><div className="caja"><div className="titular"><h2>Diseño web, desarrollo y SEO</h2></div><div className="servicios">{services.map((service) => <Link className="servicio" href={`/servicios/${service.slug}`} key={service.slug}><h3>{service.name}</h3><p>{service.description}</p><p>{service.venta[0]}</p><em>Desde {usd(productoDeServicio(service.slug).precio)}</em></Link>)}</div></div></section>
      <section className="seccion suave"><div className="caja"><div className="titular"><h2>Si no sabes por dónde empezar</h2><p>Una auditoría o una reunión te ahorran gastar en lo que no necesitas.</p></div><Sueltos /></div></section>
      <section className="seccion"><div className="caja"><div className="titular"><h2>Marketing digital para tu negocio</h2><p>Para que te encuentren, te recuerden y vuelvan a comprarte.</p></div><div className="servicios">{serviciosAgencia.map((s) => <Link className="servicio" href={`/servicios/${s.slug}`} key={s.slug}><h3>{s.nombre}</h3><p>{s.gancho}</p></Link>)}</div></div></section>
      <CTA />
    </main>
  );
}
