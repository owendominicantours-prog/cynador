'use client';

import { FormEvent, useState } from 'react';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    setMessage('');
    const form = event.currentTarget;
    const query = new URLSearchParams(window.location.search);
    const body = {
      ...Object.fromEntries(new FormData(form)),
      service: ['servicio', 'mercado', 'industria'].map((key) => query.get(key)).filter(Boolean).join(' · '),
    };

    try {
      const response = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'No pudimos enviar el mensaje.');
      form.reset();
      (window as typeof window & { gtag?: (...args: unknown[]) => void }).gtag?.('event', 'generate_lead', { method: 'formulario' });
      setStatus('success');
      setMessage('Recibido. Te escribimos por WhatsApp.');
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'No pudimos enviar el mensaje.');
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <input name="website" className="trampa" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="par">
        <label>Nombre<input name="name" required minLength={2} autoComplete="name" /></label>
        <label>WhatsApp<input name="phone" type="tel" required minLength={7} autoComplete="tel" /></label>
      </div>
      <label>¿Qué vendes y qué necesitas?
        <textarea name="details" required minLength={5} rows={3} placeholder="Ej.: tengo un restaurante y quiero recibir reservas" />
      </label>
      {message && <p className={`aviso ${status === 'success' ? 'bien' : 'mal'}`} role="status">{message}</p>}
      <button className="boton comprar ancho" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Enviando…' : 'Pedir precio a medida'}</button>
      <small>Te respondemos por WhatsApp. No te compromete a nada.</small>
    </form>
  );
}
