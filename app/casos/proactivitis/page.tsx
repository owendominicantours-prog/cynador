import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CTA } from '@/components/CTA';
import { JsonLd } from '@/components/JsonLd';
import { proactivitisPlayStore, projects } from '@/lib/site-data';
import { absoluteUrl, breadcrumbSchema, buildMetadata, organizationId, pageId, schemaGraph, websiteId, webPageSchema } from '@/lib/seo';

const title = 'Caso Proactivitis: plataforma, app Android y SEO a escala';
const description = 'Cómo Cynador construyó para Proactivitis una plataforma turística, una app Android, reservas y una arquitectura SEO de gran escala.';
const casePath = '/casos/proactivitis';
export const metadata: Metadata = buildMetadata({ title, description, path: casePath, image: '/projects/proactivitis.webp', type: 'article', keywords: ['caso de éxito SEO', 'Proactivitis app', 'SEO programático turismo', 'plataforma de reservas'] });

export default function ProactivitisCasePage() {
  const project = projects[0];
  const articleId = `${absoluteUrl(casePath)}#article`;
  const mobileAppId = `${proactivitisPlayStore}#application`;
  const webAppId = `${project.url}/#webapplication`;
  return (
    <main>
      <JsonLd data={schemaGraph([
        webPageSchema({ path: casePath, name: title, description, mainEntityId: articleId, primaryImage: project.image }),
        breadcrumbSchema(casePath, [{ name: 'Inicio', path: '/' }, { name: 'Proyectos', path: '/proyectos' }, { name: 'Caso Proactivitis', path: casePath }]),
        {
          '@type': 'Article',
          '@id': articleId,
          headline: 'Caso Proactivitis: de operación turística a ecosistema digital',
          description,
          image: absoluteUrl(project.image),
          datePublished: '2026-08-14T00:18:52-04:00',
          dateModified: '2026-12-12T21:00:00-04:00',
          author: { '@id': organizationId },
          publisher: { '@id': organizationId },
          isPartOf: { '@id': websiteId },
          mainEntityOfPage: { '@id': pageId(casePath) },
          about: { '@id': webAppId },
          mentions: [{ '@id': mobileAppId }, { '@id': webAppId }],
          inLanguage: 'es',
        },
        {
          '@type': 'MobileApplication',
          '@id': mobileAppId,
          name: 'Proactivitis',
          operatingSystem: 'Android',
          applicationCategory: 'TravelApplication',
          url: proactivitisPlayStore,
          creator: { '@id': organizationId },
        },
        {
          '@type': 'WebApplication',
          '@id': webAppId,
          name: 'Proactivitis',
          url: project.url,
          applicationCategory: 'TravelApplication',
          browserRequirements: 'Requires JavaScript and a modern web browser',
          creator: { '@id': organizationId },
        },
      ])} />
      <section className="cabecera"><div className="caja"><h1>Proactivitis: de operación turística a ecosistema digital</h1><p>Qué ocurre cuando una web deja de ser una presentación y se convierte en plataforma, aplicación Android, catálogo, vendedor, canal SEO y sistema de trabajo.</p><div className="acciones"><a className="boton comprar" href={project.url} target="_blank" rel="noreferrer">Visitar Proactivitis</a><a className="boton contorno" href={proactivitisPlayStore} target="_blank" rel="noreferrer">Ver la app en Google Play</a></div></div></section>
      <section className="seccion"><div className="caja"><div className="captura"><Image src={project.image} width={1440} height={900} sizes="(max-width: 1180px) 100vw, 1180px" alt="Portada de Proactivitis" /></div></div></section>
      <section className="seccion suave"><div className="caja dos"><h2>El desafío: vender cientos de experiencias sin depender de una sola página</h2><div className="texto grande"><p>El turismo contiene miles de combinaciones: destino, actividad, idioma, intención, traslado, disponibilidad y tipo de viajero. Una web corporativa tradicional no podía capturar esa demanda ni organizar toda la oferta.</p><p>La solución necesitaba funcionar para el viajero, para Google y para la operación al mismo tiempo.</p></div></div></section>
      <section className="seccion"><div className="caja dos"><h2>Lo que construimos</h2><ul className="puntos">
        <li><h3>Modelo de datos</h3><p>Productos, destinos, variantes, precios y relaciones que se administran desde un panel.</p></li>
        <li><h3>Arquitectura SEO</h3><p>Rutas comerciales, páginas principales, canonicals, sitemaps y contenido a escala en varios idiomas.</p></li>
        <li><h3>Reserva y venta</h3><p>Catálogo, disponibilidad, pago con tarjeta, confirmación y seguimiento.</p></li>
        <li><h3>Operación conectada</h3><p>Automatizaciones, correos, soporte y procesos internos en el mismo lugar.</p></li>
        <li><h3>Aplicación Android</h3><p>La app oficial de Proactivitis, publicada en Google Play, acerca las experiencias al viajero desde su teléfono.</p></li>
      </ul></div></section>
      <section className="seccion suave"><div className="caja dos"><h2>Un activo que trabaja incluso cuando nadie está publicando</h2><div className="texto grande"><p>Proactivitis recibe búsquedas muy concretas, vende sin pagar comisión a plataformas y puede añadir productos sin rehacer la web. La captación y la operación viven conectadas.</p><p>Tu negocio quizás no necesita algo tan grande. Pero la base es la misma que usamos en una Página Pro: catálogo, cobro y clientes en un solo lugar.</p><p><Link className="boton comprar" href="/comprar/pro">Ver la Página Pro con CRM</Link></p></div></div></section>
      <CTA />
    </main>
  );
}
