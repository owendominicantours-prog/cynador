'use client';

import { FormEvent, useEffect, useState } from 'react';

type Gtag = { gtag?: (...args: unknown[]) => void };

export function CompraForm({ producto, pregunta, boton, precio }: { producto: string; pregunta: string; boton: string; precio: number }) {
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has('cancelado')) {
      setError('El pago no se completó y no se te cobró nada. Puedes intentarlo otra vez.');
      document.getElementById('empezar')?.scrollIntoView();
    }
    // Al volver atrás desde la página de pago, el botón debe funcionar de nuevo.
    const volver = () => setEnviando(false);
    window.addEventListener('pageshow', volver);
    return () => window.removeEventListener('pageshow', volver);
  }, []);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEnviando(true); setError('');
    try {
      const r = await fetch('/api/comprar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ producto, ...Object.fromEntries(new FormData(e.currentTarget)) }) });
      const j = await r.json();
      if (!r.ok || !j.url) throw new Error(j.error);
      (window as typeof window & Gtag).gtag?.('event', 'begin_checkout', { currency: 'USD', value: precio, items: [{ item_id: producto }] });
      window.location.assign(j.url);
    } catch (err) {
      setError((err instanceof Error && err.message) || 'No pudimos abrir el pago. Escríbenos por WhatsApp.');
      setEnviando(false);
    }
  }

  return (
    <form className="form" onSubmit={enviar}>
      <input name="website" className="trampa" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="par">
        <label>Nombre<input name="name" required minLength={2} autoComplete="name" /></label>
        <label>WhatsApp<input name="phone" type="tel" required minLength={7} autoComplete="tel" /></label>
      </div>
      <label>Correo<input name="email" type="email" required autoComplete="email" /></label>
      <label>{pregunta}<input name="details" required minLength={3} /></label>
      {error && <p className="aviso mal" role="alert">{error}</p>}
      <button className="boton comprar ancho" type="submit" disabled={enviando}>{enviando ? 'Abriendo el pago…' : boton}</button>
      <small>Pagas con tarjeta en la página segura de Stripe. Al pagar aceptas las <a className="enlace" href="/condiciones">condiciones</a>.</small>
    </form>
  );
}
