import Link from 'next/link';
import { Brand } from '@/components/Brand';
import { contactEmail, contactPhoneDisplay, contactPhoneE164, whatsappQuoteUrl } from '@/lib/site-data';
import { productos } from '@/lib/planes';

export function Footer() {
  return (
    <footer className="pie">
      <div className="caja columnas">
        <div><Brand /><p>Páginas web, SEO y marketing para negocios. Desde República Dominicana, para cualquier país.</p></div>
        <div><b>Comprar</b>{productos.map((p) => <Link key={p.slug} href={`/comprar/${p.slug}`}>{p.nombre}</Link>)}</div>
        <div><b>Cynador</b>
          <Link href="/precios">Precios</Link>
          <Link href="/cuanto-cuesta-una-pagina-web">Cuánto cuesta una página web</Link>
          <Link href="/proyectos">Páginas que hicimos</Link>
          <Link href="/casos/proactivitis">Caso Proactivitis</Link>
          <Link href="/servicios">Servicios</Link>
          <Link href="/servicios/agencia-seo">Agencia SEO</Link>
          <Link href="/servicios/agencia-de-desarrollo-web">Agencia de desarrollo web</Link>
          <Link href="/servicios/landing-pages">Landing pages</Link>
          <Link href="/servicios/agencia-de-e-commerce">Tiendas online</Link>
          <Link href="/nosotros">Nosotros</Link>
          <Link href="/condiciones">Condiciones</Link>
        </div>
        <div><b>Contacto</b>
          <a href={whatsappQuoteUrl} target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={`tel:${contactPhoneE164}`}>{contactPhoneDisplay}</a>
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <Link href="/contacto">Pedir un precio a medida</Link>
        </div>
      </div>
      <div className="caja abajo">© 2026 Cynador</div>
    </footer>
  );
}
