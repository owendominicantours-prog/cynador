'use client';

import { FormEvent, useEffect, useState } from 'react';

export function PagoFinal() {
  const [codigo, setCodigo] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    setCodigo((new URLSearchParams(window.location.search).get('pedido') || '').slice(0, 12));
    const volver = () => setEnviando(false);
    window.addEventListener('pageshow', volver);
    return () => window.removeEventListener('pageshow', volver);
  }, []);
  async function enviar(e: FormEvent) {
    e.preventDefault(); setEnviando(true); setError('');
    try {
      const r = await fetch('/api/comprar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pedido: codigo.trim().toUpperCase() }) });
      const j = await r.json();
      if (!r.ok || !j.url) throw new Error(j.error);
      window.location.assign(j.url);
    } catch (err) { setError((err instanceof Error && err.message) || 'No pudimos abrir el pago.'); setEnviando(false); }
  }
  return (
    <form className="form ancho" onSubmit={enviar}>
      <label>Número de pedido<input value={codigo} onChange={(e) => setCodigo(e.target.value)} required placeholder="CYN-XXXXXXXX" autoCapitalize="characters" /></label>
      {error && <p className="aviso mal" role="alert">{error}</p>}
      <button className="boton comprar ancho" type="submit" disabled={enviando}>{enviando ? 'Abriendo el pago…' : 'Pagar el 50 % final'}</button>
      <small>Pagas con tarjeta en la página segura de Stripe.</small>
    </form>
  );
}
