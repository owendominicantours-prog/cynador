import type { Metadata } from 'next';
import { CheckCircle2, Clock3, Mail, MessageCircle, Phone } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { JsonLd } from '@/components/JsonLd';
import { contactEmail, contactPhoneDisplay, contactPhoneE164, whatsappQuoteUrl } from '@/lib/site-data';
import { breadcrumbSchema, buildMetadata, schemaGraph, webPageSchema } from '@/lib/seo';

const title = 'Iniciar un proyecto web';
const description = 'Cuéntanos qué necesitas construir. Cynador diseña tu página web, la prepara para Google y te da un precio cerrado antes de empezar.';
export const metadata: Metadata = buildMetadata({ title, description, path: '/contacto', keywords: ['contactar agencia web', 'cotizar desarrollo web', 'proyecto SEO premium'] });

export default function ContactPage() {
  return (
    <main className="interior-main">
      <JsonLd data={schemaGraph([
        webPageSchema({ path: '/contacto', name: title, description, type: 'ContactPage' }),
        breadcrumbSchema('/contacto', [{ name: 'Inicio', path: '/' }, { name: 'Contacto', path: '/contacto' }]),
      ])} />
      <section className="contact-first">
        <div className="wrap contact-page-grid">
          <div className="contact-intro">
            <h1>Pide precio para tu <em>página web.</em></h1>
            <p>Cuéntanos qué vendes. Te respondemos con lo que necesitas y cuánto cuesta.</p>
          </div>
          <ContactForm />
          <div className="checklist-stack contact-direct">
            <a className="primary-btn" href={whatsappQuoteUrl} target="_blank" rel="noreferrer"><MessageCircle /> Escribir por WhatsApp ahora</a>
            <span><CheckCircle2 /> Propuesta con precio cerrado antes de empezar</span>
            <span><Clock3 /> Respuesta habitual en un día laborable</span>
            <a href={`tel:${contactPhoneE164}`}><Phone /> {contactPhoneDisplay}</a>
            <a href={`mailto:${contactEmail}`}><Mail /> {contactEmail}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
