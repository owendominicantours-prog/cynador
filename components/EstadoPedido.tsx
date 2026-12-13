'use client';

import { useEffect, useState } from 'react';
import { aPagar, getProducto, usd } from '@/lib/planes';
import { contactPhoneDisplay, whatsappUrl } from '@/lib/site-data';

type Estado = { producto: string; inicio: boolean; final: boolean };
type Gtag = { gtag?: (...args: unknown[]) => void };

export function EstadoPedido() {
  const [codigo, setCodigo] = useState('');
  const [estado, setEstado] = useState<Estado | null>(null);
  const [fase, setFase] = useState<'cargando' | 'listo' | 'espera' | 'no'>('cargando');

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get('pedido') || '';
    setCodigo(c);
    if (!/^CYN-[A-Z0-9]{8}$/.test(c)) { setFase('no'); return; }
    let vivo = true;
    (async () => {
      for (let i = 0; i < 10 && vivo; i++) {
        const r = await fetch(`/api/pedido?pedido=${c}`).catch(() => null);
        if (r?.status === 404) { if (vivo) setFase('no'); return; }
        const j = r?.ok ? await r.json() as Estado : null;
        if (j?.inicio) {
          if (!vivo) return;
          setEstado(j); setFase('listo');
          const marca = `cynador-${c}-${j.final ? 'final' : 'inicio'}`;
          try {
            if (!localStorage.getItem(marca)) {
              localStorage.setItem(marca, '1');
              const p = getProducto(j.producto)!;
              (window as typeof window & Gtag).gtag?.('event', 'purchase', { transaction_id: marca, currency: 'USD', value: aPagar(p), items: [{ item_id: p.slug, item_name: p.nombre }] });
            }
          } catch { /* sin almacenamiento: no se mide */ }
          return;
        }
        await new Promise((s) => setTimeout(s, 3000));
      }
      if (vivo) setFase('espera');
    })();
    return () => { vivo = false; };
  }, []);

  const p = estado && getProducto(estado.producto);
  const wa = `${whatsappUrl}?text=${encodeURIComponent(`Hola Cynador, mi pedido es ${codigo}. `)}`;
  if (fase === 'cargando') return <div aria-live="polite"><h1>Estamos confirmando tu pago…</h1></div>;
  if (fase === 'no') return <><h1>No encontramos ese pedido</h1><p>Si pagaste, escríbenos al {contactPhoneDisplay} y lo revisamos.</p><a className="boton contorno" href={whatsappUrl}>Escribir por WhatsApp</a></>;
  if (fase === 'espera' || !p) return <><h1>Tu pago todavía no aparece</h1><p>Puede tardar unos minutos. No pagues otra vez: te avisamos por correo en cuanto llegue. Tu pedido es {codigo}.</p><a className="boton contorno" href={wa}>Escribir por WhatsApp</a></>;
  return (
    <>
      <h1>Recibimos tu pago</h1>
      <p>Pedido <b>{codigo}</b> · {p.nombre} · {usd(aPagar(p))}</p>
      <p>{p.slug === 'asesoria' ? 'Escríbenos por WhatsApp el día y la hora que te convienen para la videollamada.'
        : p.slug === 'auditoria' ? 'Empezamos a revisar tu página. Recibes el informe en 2 días.'
          : estado!.final ? 'Tu página queda pagada por completo. Gracias por confiar en nosotros.'
            : `Ahora mándanos por WhatsApp tu logo, tus fotos y lo que quieres contar de tu negocio. En cuanto lo tengamos empiezan a contar los ${p.entrega}.`}</p>
      <a className="boton comprar" href={wa} target="_blank" rel="noreferrer">Seguir por WhatsApp</a>
    </>
  );
}
