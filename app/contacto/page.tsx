import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/ContactForm';
import { JsonLd } from '@/components/JsonLd';
import { contactEmail, contactPhoneDisplay, contactPhoneE164, whatsappQuoteUrl } from '@/lib/site-data';
import { breadcrumbSchema, buildMetadata, schemaGraph, webPageSchema } from '@/lib/seo';

const title = 'Iniciar un proyecto web';
const description = 'Cuéntanos qué necesitas construir. Cynador trabaja diseño, desarrollo web y SEO, y te da el precio y el plazo antes de empezar.';
export const metadata: Metadata = buildMetadata({ title, description, path: '/contacto', keywords: ['contactar agencia web', 'cotizar desarrollo web', 'proyecto SEO premium'] });

export default function ContactPage() {
  return (
    <main>
      <JsonLd data={schemaGraph([
        webPageSchema({ path: '/contacto', name: title, description, type: 'ContactPage' }),
        breadcrumbSchema('/contacto', [{ name: 'Inicio', path: '/' }, { name: 'Contacto', path: '/contacto' }]),
      ])} />
      <div className="caja compra">
        <div className="resumen">
          <h1>Cuéntanos tu proyecto</h1>
          <p className="detalle">Cuéntanos el objetivo, aunque la idea todavía no esté clara. Te respondemos con una conversación honesta sobre lo que te conviene, el precio y el plazo, antes de que pagues nada.</p>
          <p className="detalle">También por <a className="enlace" href={whatsappQuoteUrl} target="_blank" rel="noreferrer">WhatsApp</a>, en el <a className="enlace" href={`tel:${contactPhoneE164}`}>{contactPhoneDisplay}</a> o en <a className="enlace" href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
          <p className="detalle">¿Buscas una página normal? <Link className="enlace" href="/precios">Mira los precios fijos</Link>.</p>
        </div>
        <ContactForm />
        <div className="solo-movil">
          <a className="boton contorno ancho" href={whatsappQuoteUrl} target="_blank" rel="noreferrer">Escribir por WhatsApp</a>
          <Link className="boton contorno ancho" href="/precios">Ver precios fijos</Link>
        </div>
      </div>
    </main>
  );
}
