import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { whatsappQuoteUrl } from '@/lib/site-data';
import { aPagar, planes, usd } from '@/lib/planes';

export function CTA() {
  return (
    <section className="cierre">
      <div className="caja">
        <div><h2>El cliente que te busca hoy no va a esperar</h2><p>Empieza con {usd(aPagar(planes[0]))} y paga la otra mitad cuando tu página esté terminada. Si no sabes cuál elegir, cuéntanos qué vendes y te lo decimos.</p></div>
        <div className="acciones">
          <Link className="boton claro" href="/precios">Ver precios</Link>
          <a className="boton contorno" href={whatsappQuoteUrl} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" /> Preguntar por WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
