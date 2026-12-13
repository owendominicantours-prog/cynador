import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { whatsappQuoteUrl } from '@/lib/site-data';

export function CTA() {
  return (
    <section className="portal-cta">
      <div className="portal-visual" aria-hidden="true">
        <Image src="/visuals/sections/final-cta-portal.png" width={1600} height={1000} alt="" />
      </div>
      <div className="wrap portal-content">
        <span className="kicker">Cuéntanos tu proyecto</span>
        <h2>¿Cuánto cuesta<br />tu <em>página web?</em></h2>
        <p>Depende de lo que necesites. Dinos qué vendes y qué quieres lograr, y te respondemos con una propuesta clara y su precio. Preguntar no te compromete.</p>
        <div className="cta-actions"><a className="primary-btn" href={whatsappQuoteUrl} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Pedir precio por WhatsApp</a><Link className="ghost-btn" href="/contacto">Dejar mis datos <ArrowRight size={17} /></Link></div>
      </div>
    </section>
  );
}
