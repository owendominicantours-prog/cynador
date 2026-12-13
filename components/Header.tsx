import Link from 'next/link';
import { Brand } from '@/components/Brand';
import { whatsappQuoteUrl } from '@/lib/site-data';

const enlaces = [['/precios', 'Precios'], ['/proyectos', 'Páginas que hicimos'], ['/servicios', 'Servicios'], ['/nosotros', 'Nosotros']] as const;

export function Header() {
  return (
    <header className="cab">
      <div className="caja">
        <Link href="/"><Brand /></Link>
        <nav aria-label="Principal">
          {enlaces.map(([href, texto]) => <Link key={href} href={href}>{texto}</Link>)}
          <a className="boton contorno" href={whatsappQuoteUrl} target="_blank" rel="noreferrer">WhatsApp</a>
        </nav>
        <details className="menu">
          <summary>Menú</summary>
          <div>
            {/* Enlaces normales: al cambiar de página el menú queda cerrado. */}
            {enlaces.map(([href, texto]) => <a key={href} href={href}>{texto}</a>)}
            <a href="/contacto">Contacto</a>
            <a className="boton contorno" href={whatsappQuoteUrl} target="_blank" rel="noreferrer">Escribir por WhatsApp</a>
          </div>
        </details>
      </div>
    </header>
  );
}
