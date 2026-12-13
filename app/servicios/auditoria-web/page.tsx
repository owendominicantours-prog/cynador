import type { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { CTA } from '@/components/CTA';
import { JsonLd } from '@/components/JsonLd';
import { Preguntas } from '@/components/Preguntas';
import { faqSchema } from '@/lib/preguntas';
import { getProducto } from '@/lib/planes';
import { absoluteUrl, breadcrumbSchema, buildMetadata, ofertaSchema, schemaGraph, webPageSchema } from '@/lib/seo';

const p = getProducto('auditoria')!;
const path = '/servicios/auditoria-web';
const title = 'Auditoría web y SEO por US$50';
const description = 'Revisamos tu página web y te decimos por qué no vende o no sale en Google. Informe con la lista de arreglos en 2 días, por US$50.';
export const metadata: Metadata = buildMetadata({ title, description, path, keywords: ['auditoría web', 'auditoría SEO', 'auditoría SEO precio', 'revisar mi página web'] });
const preguntas = [{"q": "¿Necesitan mis contraseñas?", "a": "No. Trabajamos con lo que ve cualquier visitante. Si quieres que miremos tus datos de Google, nos invitas como lector y puedes quitarnos el acceso después."}, {"q": "¿El precio incluye los arreglos?", "a": "No. Incluye la revisión y la lista de arreglos. Si quieres que los hagamos nosotros, te decimos el precio aparte."}, {"q": "¿Sirve para una tienda en línea?", "a": "Sí. En ese caso revisamos también el camino hasta el pago, sin completar ninguna compra."}];

export default function Page() {
  return (
    <main>
      <JsonLd data={schemaGraph([
        webPageSchema({ path, name: title, description }),
        breadcrumbSchema(path, [{ name: 'Inicio', path: '/' }, { name: 'Servicios', path: '/servicios' }, { name: p.nombre, path }]),
        ofertaSchema(p),
        faqSchema(`${absoluteUrl(path)}#preguntas`, preguntas),
      ])} />
      <section className="cabecera"><div className="caja"><h1>Auditoría web y SEO por US$50</h1><p>¿Tienes visitas y nadie compra? ¿No apareces en Google? Revisamos tu página y en 2 días sabes qué falla y qué arreglar primero.</p><div className="acciones"><Link className="boton comprar" href="/comprar/auditoria">Pedir auditoría por US$50</Link></div></div></section>
      <section className="seccion"><div className="caja dos"><div className="texto"><h2>Qué recibes</h2><p>Un informe que puedes entender sin saber de programación y que puedes darle a cualquier programador.</p></div><ul className="lista">{p.incluye.map((x) => <li key={x}><Check aria-hidden="true" />{x}</li>)}</ul></div></section>
      <section className="seccion suave"><div className="caja dos"><h2>Qué revisamos</h2><ul className="puntos"><li><h3>En Google</h3><p>Qué páginas conoce, cuáles ignora y cómo se ve tu negocio en los resultados.</p></li><li><h3>En el teléfono</h3><p>Si carga rápido, si algo se corta y si los botones funcionan.</p></li><li><h3>En la venta</h3><p>Dónde se pierde el cliente: precio escondido, formulario largo, textos que no se entienden.</p></li><li><h3>En la seguridad básica</h3><p>Certificado, enlaces rotos y páginas que dan error.</p></li></ul></div></section>
      <section className="seccion"><div className="caja dos"><h2>Preguntas</h2><Preguntas items={preguntas} /></div></section>
      <CTA />
    </main>
  );
}
