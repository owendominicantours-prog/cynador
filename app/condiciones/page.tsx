import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { contactEmail, contactPhoneDisplay } from '@/lib/site-data';
import { breadcrumbSchema, buildMetadata, schemaGraph, webPageSchema } from '@/lib/seo';

const title = 'Condiciones de compra';
const description = 'Cómo se paga, cuándo se entrega, cuántos cambios incluye y cuándo se devuelve el dinero al comprar una página web en Cynador.';
export const metadata: Metadata = buildMetadata({ title, description, path: '/condiciones' });

export default function CondicionesPage() {
  return (
    <main>
      <JsonLd data={schemaGraph([webPageSchema({ path: '/condiciones', name: title, description }), breadcrumbSchema('/condiciones', [{ name: 'Inicio', path: '/' }, { name: title, path: '/condiciones' }])])} />
      <section className="cabecera"><div className="estrecha"><h1>Condiciones de compra</h1><p>Lo que aceptas al pagar, en palabras sencillas.</p></div></section>
      <section className="seccion"><div className="estrecha texto">
        <h2>Pagos</h2>
        <p>Las páginas web se pagan en dos partes: 50 % para empezar y 50 % cuando la página está terminada, antes de publicarla con tu dominio. La auditoría y la asesoría se pagan completas al pedirlas.</p>
        <p>Los precios están en dólares estadounidenses. El pago con tarjeta lo procesa Stripe: nosotros no vemos ni guardamos el número de tu tarjeta.</p>
        <h2>Entrega</h2>
        <p>La Página Esencial se entrega en 4 días y las páginas Negocio y Pro en 7 días. El plazo empieza cuando tenemos tu primer pago, tu logo, tus fotos y tus textos. Si tardas en responder a una pregunta o en aprobar un cambio, el plazo se alarga ese mismo tiempo.</p>
        <h2>Cambios</h2>
        <p>La Esencial incluye 1 ronda de cambios, la Negocio 2 y la Pro 3. Una ronda es una lista con todo lo que quieres ajustar. Cada página adicional cuesta US$100. Si pides algo que no está en tu plan, te decimos el precio antes de hacerlo.</p>
        <h2>Devoluciones</h2>
        <p>Si cancelas antes de que empecemos a diseñar, te devolvemos el 100 % de lo pagado. Cuando ya te enseñamos el diseño, el primer 50 % cubre ese trabajo y no se devuelve. Si no podemos hacer tu página, te devolvemos todo.</p>
        <p>La asesoría se puede cambiar de fecha o cancelar con devolución completa hasta 24 horas antes de la reunión.</p>
        <h2>Dominio y alojamiento</h2>
        <p>El dominio y el alojamiento no están incluidos en el precio. Se contratan a tu nombre y te ayudamos a hacerlo.</p>
        <h2>De quién es la página</h2>
        <p>Cuando terminas de pagar, la página y su contenido son tuyos. Tú respondes de que las fotos, los textos y las marcas que nos envías se puedan usar.</p>
        <h2>Google y resultados</h2>
        <p>Dejamos la página preparada para Google, pero no garantizamos un puesto ni un número de ventas.</p>
        <h2>Tus datos</h2>
        <p>Usamos tu nombre, tu WhatsApp, tu correo y lo que nos cuentas de tu negocio para atender tu pedido. No los vendemos. Medimos las visitas con Google Analytics. Puedes pedirnos que borremos tus datos cuando quieras.</p>
        <h2>Contacto</h2>
        <p>Escríbenos a {contactEmail} o por WhatsApp al {contactPhoneDisplay}.</p>
      </div></section>
    </main>
  );
}
