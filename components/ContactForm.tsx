'use client';

import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, LoaderCircle } from 'lucide-react';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function ContactForm({ compact = false }: { compact?: boolean }) {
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
      setMessage('Recibido. Te escribimos por WhatsApp con los siguientes pasos.');
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'No pudimos enviar el mensaje.');
    }
  }

  return (
    <form className={`contact-form${compact ? ' compact' : ''}`} onSubmit={submit}>
      <input name="website" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="field-row">
        <label>Nombre<input name="name" required minLength={2} autoComplete="name" placeholder="Tu nombre" /></label>
        <label>WhatsApp<input name="phone" type="tel" required minLength={7} autoComplete="tel" placeholder="+1 829 000 0000" /></label>
      </div>
      <label>¿Qué vendes y qué necesitas?
        <textarea name="details" required minLength={5} rows={compact ? 2 : 3} placeholder="Ej.: tengo un restaurante y quiero recibir reservas" />
      </label>
      <button className="primary-btn full" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? <LoaderCircle className="spin" size={18} /> : <ArrowRight size={18} />}
        {status === 'sending' ? 'Enviando…' : 'Pedir precio'}
      </button>
      <p className="form-note">Te respondemos por WhatsApp. Sin compromiso.</p>
      {message && <p className={`form-status ${status}`} role="status">{status === 'success' && <CheckCircle2 size={17} />}{message}</p>}
    </form>
  );
}
