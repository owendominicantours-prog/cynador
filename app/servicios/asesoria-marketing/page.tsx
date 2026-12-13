import type { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { CTA } from '@/components/CTA';
import { JsonLd } from '@/components/JsonLd';
import { Preguntas } from '@/components/Preguntas';
import { faqSchema } from '@/lib/preguntas';
import { getProducto } from '@/lib/planes';
import { absoluteUrl, breadcrumbSchema, buildMetadata, ofertaSchema, schemaGraph, webPageSchema } from '@/lib/seo';

const p = getProducto('asesoria')!;
const path = '/servicios/asesoria-marketing';
const title = 'Asesoría de marketing para empresas por US$50';
const description = 'Reunión digital de 1 hora para decidir cómo conseguir más clientes en Google, redes y WhatsApp. US$50, con resumen por escrito.';
export const metadata: Metadata = buildMetadata({ title, description, path, keywords: ['asesoría de marketing', 'asesoría de marketing para empresas', 'consultoría marketing digital República Dominicana'] });
const preguntas = [{"q": "¿Cómo elijo la hora?", "a": "Después de pagar nos escribes por WhatsApp el día y la hora que te convienen y te enviamos el enlace de la videollamada."}, {"q": "¿Puedo llevar a mi equipo?", "a": "Sí. Pueden entrar varias personas a la misma videollamada por el mismo precio."}, {"q": "¿Puedo cambiar la fecha?", "a": "Sí, hasta 24 horas antes de la reunión. Con ese mismo plazo puedes cancelar y te devolvemos el dinero."}];

export default function Page() {
  return (
    <main>
      <JsonLd data={schemaGraph([
        webPageSchema({ path, name: title, description }),
        breadcrumbSchema(path, [{ name: 'Inicio', path: '/' }, { name: 'Servicios', path: '/servicios' }, { name: p.nombre, path }]),
        ofertaSchema(p),
        faqSchema(`${absoluteUrl(path)}#preguntas`, preguntas),
      ])} />
      <section className="cabecera"><div className="caja"><h1>Asesoría de marketing por US$50</h1><p>Una videollamada de 1 hora para revisar tu negocio y salir con un plan claro. Para empresas que empiezan y para las que ya venden.</p><div className="acciones"><Link className="boton comprar" href="/comprar/asesoria">Reservar reunión por US$50</Link></div></div></section>
      <section className="seccion"><div className="caja dos"><div className="texto"><h2>Qué recibes</h2><p>Después de la reunión te enviamos un resumen por escrito con lo que hay que hacer y en qué orden.</p></div><ul className="lista">{p.incluye.map((x) => <li key={x}><Check aria-hidden="true" />{x}</li>)}</ul></div></section>
      <section className="seccion suave"><div className="caja dos"><h2>De qué hablamos</h2><ul className="puntos"><li><h3>Tu oferta</h3><p>Qué vendes, a quién y por qué te eligen. Si el precio está bien puesto y bien explicado.</p></li><li><h3>De dónde vienen tus clientes</h3><p>Google, redes, recomendación o plataformas, y cuál te conviene reforzar.</p></li><li><h3>Tu página y tu WhatsApp</h3><p>Qué pasa desde que alguien te encuentra hasta que paga.</p></li><li><h3>En qué gastar</h3><p>Qué hacer tú mismo, qué pagar y qué dejar para después.</p></li></ul></div></section>
      <section className="seccion"><div className="caja dos"><h2>Preguntas</h2><Preguntas items={preguntas} /></div></section>
      <CTA />
    </main>
  );
}
