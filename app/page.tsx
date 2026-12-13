import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { CTA } from '@/components/CTA';
import { JsonLd } from '@/components/JsonLd';
import { Planes, Sueltos } from '@/components/Planes';
import { Preguntas } from '@/components/Preguntas';
import { ProjectCard } from '@/components/ProjectCard';
import { serviciosAgencia } from '@/lib/agencia';
import { faqSchema, preguntasVenta } from '@/lib/preguntas';
import { planes, usd } from '@/lib/planes';
import { getProject, proactivitisPlayStore, services, siteUrl, whatsappQuoteUrl } from '@/lib/site-data';
import { buildMetadata, itemListSchema, organizationId, projectsItemList, schemaGraph, servicesItemList, webPageSchema } from '@/lib/seo';

const title = 'Diseño web, desarrollo y SEO en República Dominicana';
const description = 'Cynador construye páginas web, tiendas, plataformas y sistemas SEO que traen clientes. Desde US$500, con el 50 % al empezar y el 50 % al terminar.';
export const metadata: Metadata = buildMetadata({ title, description, path: '/', keywords: ['agencia de marketing digital', 'diseño web', 'desarrollo web', 'agencia SEO', 'SEO programático', 'desarrollo de aplicaciones', 'páginas web República Dominicana', 'agencia de marketing digital Punta Cana'] });

const muestras = ['caribbean-buggy', 'santo-domingo', 'saona', 'party-boat'];
const quien = [
  ['Haces un servicio concreto y quieres que te escriban', 'Salón, taller, técnico, consultor, fotógrafo', planes[0]],
  ['Tienes varios servicios, un menú o un catálogo', 'Restaurante, clínica, abogado, tienda', planes[1]],
  ['Quieres cobrar en línea y no perder ningún cliente', 'Hotel, excursiones, inmobiliaria, empresa con vendedores', planes[2]],
] as const;

export default function Home() {
  return (
    <main>
      <JsonLd data={schemaGraph([
        webPageSchema({ path: '/', name: title, description, mainEntityId: organizationId }),
        itemListSchema({ path: '/', idSuffix: 'services', name: 'Servicios principales de Cynador', items: servicesItemList }),
        itemListSchema({ path: '/', idSuffix: 'featured-projects', name: 'Proyectos destacados de Cynador', items: projectsItemList.slice(0, 5) }),
        faqSchema(`${siteUrl}/#preguntas`, preguntasVenta),
      ])} />
      <section className="portada">
        <div className="caja">
          <div className="portada-texto">
            <h1>Diseño web que convierte visitas en clientes</h1>
            <p>Ahora mismo alguien busca en Google lo que tú vendes. Hacemos la página que ese cliente encuentra, entiende y usa para escribirte.</p>
            <div className="acciones">
              <a className="boton comprar" href="#precios">Quiero mi página</a>
              <a className="boton contorno" href={whatsappQuoteUrl} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" /> Preguntar por WhatsApp</a>
            </div>
            <p className="portada-nota">Desde US$500. Empiezas con la mitad y pagas el resto cuando está terminada.</p>
          </div>
          <div className="telefonos">
            <div className="telefono"><Image src="/projects/santo-domingo-m.webp" width={520} height={1125} unoptimized priority alt="Página de Santo Domingo Excursion en un teléfono" /></div>
            <div className="telefono"><Image src="/projects/saona-m.webp" width={520} height={1125} unoptimized priority alt="Página de Caribbean Saona Island en un teléfono" /></div>
            <div className="telefono"><Image src="/projects/party-boat-m.webp" width={520} height={1125} unoptimized priority alt="Página de Get Your Party Boat en un teléfono" /></div>
          </div>
        </div>
      </section>

      <section className="seccion">
        <div className="caja dos">
          <h2>Tu próximo cliente ya te está buscando. ¿Qué encuentra?</h2>
          <div className="texto grande">
            <p>Si no tienes página, encuentra a otro. Si tienes una que tarda, que no dice el precio o que no se lee en el teléfono, se va sin avisarte. Esa es la parte más cara: las ventas que pierdes sin enterarte.</p>
            <p>Una buena página hace lo mismo que tu mejor vendedor. Recibe al cliente, entiende lo que necesita, responde sus dudas y le pide que dé el paso. Y lo hace a las tres de la tarde, un domingo o mientras duermes.</p>
            <p>En Cynador unimos diseño, desarrollo y SEO para construir justo eso: un negocio que trabaja en internet, no un folleto colgado en la web.</p>
          </div>
        </div>
      </section>

      <section className="seccion suave" id="precios">
        <div className="caja">
          <div className="titular"><h2>Elige cómo quieres empezar</h2><p>Todas se diseñan para tu negocio, con tus fotos y con textos que ayudan a vender. Cambia hasta dónde quieres llegar.</p></div>
          <Planes />
          <p className="nota">El plazo empieza cuando tenemos tu primer pago, tu logo, tus fotos y la información de tu negocio. Página adicional: US$100. ¿Tienes otra idea? <Link className="enlace" href="/contacto">Cuéntanosla y te damos un precio a medida</Link>.</p>
        </div>
      </section>

      <section className="seccion">
        <div className="caja dos">
          <div className="texto"><h2>¿Cuál te conviene?</h2><p>Elige según lo que quieres que haga tu cliente. Puedes empezar con una y crecer después: no se tira nada.</p></div>
          <div className="quien">{quien.map(([caso, ejemplos, p]) => <Link key={p.slug} href={`/comprar/${p.slug}`}><b>{caso}</b><span>{ejemplos}</span><em>{p.nombre.replace('Página ', '')}, {usd(p.precio)}</em></Link>)}</div>
        </div>
      </section>

      <section className="seccion suave">
        <div className="caja">
          <div className="titular"><h2>Nosotros también vendemos por internet</h2><p>Detrás de Cynador hay negocios de excursiones y traslados que reciben clientes de muchos países. Cada idea que ponemos en tu página la probamos primero en las nuestras. Ábrelas y compruébalo.</p></div>
          <div className="trabajos">{muestras.map((s) => <ProjectCard key={s} project={getProject(s)!} />)}</div>
          <p className="mas"><Link className="boton contorno" href="/proyectos">Ver todos los proyectos</Link></p>
        </div>
      </section>

      <section className="seccion">
        <div className="caja dos">
          <div className="texto"><h2>Proactivitis: una web que se volvió plataforma</h2><div className="captura"><Image src="/projects/proactivitis.webp" width={1440} height={900} sizes="(max-width: 960px) 100vw, 480px" alt="Plataforma Proactivitis desarrollada por Cynador" /></div></div>
          <div className="texto grande">
            <p>En turismo cada viajero busca algo distinto: una actividad, un hotel, un idioma, una hora de vuelo. Proactivitis necesitaba responder a todos y, además, ordenar las reservas por dentro.</p>
            <p>Construimos un solo sistema con catálogo, reservas, pagos, contenido, SEO programático y una aplicación Android publicada en Google Play. Es la misma forma de pensar que aplicamos a un negocio pequeño: que el cliente encuentre, confíe y compre.</p>
            <p><Link className="enlace" href="/casos/proactivitis">Leer el caso completo</Link></p>
            <p><a className="enlace" href={proactivitisPlayStore} target="_blank" rel="noreferrer">Ver la aplicación en Google Play</a></p>
          </div>
        </div>
      </section>

      <section className="seccion suave">
        <div className="caja">
          <div className="titular"><h2>Todo lo que tu negocio necesita en internet</h2><p>No tienes que coordinar a un diseñador, un programador y alguien de SEO. Lo hacemos junto, para que cada pieza ayude a la otra.</p></div>
          <div className="servicios">{services.map((s) => <Link className="servicio" href={`/servicios/${s.slug}`} key={s.slug}><h3>{s.name}</h3><p>{s.promise}</p><p>{s.venta[0]}</p></Link>)}</div>
          <p className="mas texto"><span>También hacemos: {serviciosAgencia.map((s, i) => <span key={s.slug}>{i > 0 && ', '}<Link className="enlace" href={`/servicios/${s.slug}`}>{s.nombre.replace(/^Agencia de /, '').toLowerCase().replace(/seo/g, 'SEO').replace('google maps', 'Google Maps').replace('(ux)', '(UX)')}</Link></span>)}.</span></p>
        </div>
      </section>

      <section className="seccion tecnica">
        <div className="caja dos">
          <div className="texto"><h2>Tecnología con propósito</h2><p>El código, el diseño y la experiencia del cliente se trabajan a la vez. La tecnología no está para impresionar: está para que tu web abra rápido, sea fácil de usar y pueda crecer.</p></div>
          <dl>
            <div><dt>Next.js, React y TypeScript</dt><dd>Desarrollo a medida para webs rápidas, tiendas, reservas y plataformas.</dd></div>
            <div><dt>WordPress</dt><dd>Diseño propio sobre un panel conocido, para quien quiere publicar por su cuenta.</dd></div>
            <div><dt>Diseño UX/UI</dt><dd>Pantallas pensadas para el teléfono, con un camino claro hasta la compra.</dd></div>
            <div><dt>APIs, bases de datos y pagos</dt><dd>Tu web conectada con WhatsApp, correo, CRM, calendario y cobro con tarjeta.</dd></div>
            <div><dt>SEO e inteligencia artificial</dt><dd>Estructura que entienden Google y los asistentes que hoy recomiendan negocios.</dd></div>
          </dl>
        </div>
      </section>

      <section className="seccion">
        <div className="caja">
          <div className="titular"><h2>De una idea a una página que vende</h2><p>Sabes en qué punto estamos todo el tiempo, y no pagas la segunda mitad hasta ver tu página terminada.</p></div>
          <ol className="pasos cuatro">
            <li><h3>Descubrimos</h3><p>Pagas el 50 % y hablamos por WhatsApp. Queremos entender qué vendes, quién te compra y qué te preguntan siempre.</p></li>
            <li><h3>Diseñamos</h3><p>Ordenamos el mensaje y creamos la página con tu marca. Pides los cambios y los hacemos.</p></li>
            <li><h3>Construimos</h3><p>Programamos, medimos la velocidad y probamos en teléfonos y computadoras. La ves funcionando en un enlace privado.</p></li>
            <li><h3>Sale a vender</h3><p>Pagas el otro 50 %, la publicamos con tu dominio y se la presentamos a Google.</p></li>
          </ol>
        </div>
      </section>

      <section className="seccion suave">
        <div className="caja">
          <div className="titular"><h2>¿Ya tienes página y no vende?</h2><p>No la tires todavía. A veces el problema es un botón escondido o un título mal puesto. Por US$50 sabes qué está pasando.</p></div>
          <Sueltos />
        </div>
      </section>

      <section className="seccion">
        <div className="caja dos">
          <h2>Nacimos en República Dominicana. Trabajamos con todo el mundo.</h2>
          <div className="texto grande"><p>Entendemos el Caribe, el turismo y lo difícil que es ganarse la confianza de alguien que está a miles de kilómetros. Trabajamos por WhatsApp y videollamada, así que da igual si tu negocio está en Punta Cana, Santo Domingo, Miami, Panamá o Madrid.</p><p>Hablas siempre con quien hace tu página. En español claro, sin palabras raras y sin dejarte esperando una respuesta.</p></div>
        </div>
      </section>

      <section className="seccion suave" id="preguntas">
        <div className="caja dos"><h2>Lo que todos preguntan antes de empezar</h2><Preguntas items={preguntasVenta} /></div>
      </section>
      <CTA />
    </main>
  );
}
