import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { addWebsiteLead } from '@/lib/crm-store';
import { notifyCommandCenter } from '@/lib/command-center';

export const runtime = 'nodejs';

function clean(value: unknown, max = 2000) {
  return String(value || '').trim().slice(0, max);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char] || char);
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    if (clean(data.website)) return NextResponse.json({ ok: true });

    const name = clean(data.name, 120);
    const company = clean(data.company, 160) || name;
    const email = clean(data.email, 180);
    const phone = clean(data.phone, 80);
    const service = clean(data.service, 160) || 'Página web';
    const budget = clean(data.budget, 100);
    const details = clean(data.details, 4000);

    if (name.length < 2 || details.length < 5 || phone.replace(/\D/g, '').length < 7 || (email && !/^\S+@\S+\.\S+$/.test(email))) {
      return NextResponse.json({ error: 'Revisa tu nombre, tu WhatsApp y cuéntanos qué necesitas.' }, { status: 400 });
    }

    const savedLead = await addWebsiteLead({
      name,
      company,
      email,
      phone,
      service,
      budget,
      details,
      source: 'Formulario de Cynador.com',
    }).catch((error) => {
      console.error('CRM lead capture failed', error);
      return null;
    });

    const notified = await notifyCommandCenter({
      kind: 'MESSAGE',
      sourceSite: 'cynador',
      sourceBrand: 'Cynador',
      externalId: `CYN-${Date.now()}`,
      customer: { name, email, phone },
      title: `${company} · ${service || 'Nuevo proyecto web'}`,
      body: `Presupuesto: ${budget || 'No indicado'}. ${details}`,
      priority: 'HIGH',
      message: { channel: 'website', pageUrl: 'https://cynador.com/contacto' },
    });

    const gmailUser = process.env.GMAIL_USER;
    const gmailPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
    const to = process.env.CONTACT_TO_EMAIL || gmailUser;

    // Si la solicitud ya quedó guardada o avisada, el cliente no debe ver un error por un fallo del correo.
    const received = Boolean(savedLead) || notified.status === 'sent';

    if (!gmailUser || !gmailPassword || !to) {
      if (received) return NextResponse.json({ ok: true });
      return NextResponse.json({ error: 'El correo todavía no está configurado. Escríbenos por WhatsApp.' }, { status: 503 });
    }

    const transporter = nodemailer.createTransport({
      ...(process.env.SELF_HOSTED === 'true'
        ? { host: 'smtp.gmail.com', port: 587, secure: false, requireTLS: true }
        : { service: 'gmail' }),
      auth: { user: gmailUser, pass: gmailPassword },
    });

    const mail = {
      from: `"${process.env.CONTACT_FROM_NAME || 'Cynador Web'}" <${gmailUser}>`,
      to,
      ...(email ? { replyTo: email } : {}),
      subject: `Nuevo proyecto Cynador — ${company}`,
      text: `Nombre: ${name}\nEmpresa: ${company}\nEmail: ${email}\nWhatsApp: ${phone}\nServicio: ${service}\nInversión: ${budget}\n\nProyecto:\n${details}`,
      html: `<div style="font-family:Arial,sans-serif;max-width:680px;margin:auto;color:#0a1728"><h1>Nuevo proyecto para Cynador</h1><table style="width:100%;border-collapse:collapse"><tr><td><b>Nombre</b></td><td>${escapeHtml(name)}</td></tr><tr><td><b>Empresa</b></td><td>${escapeHtml(company)}</td></tr><tr><td><b>Email</b></td><td>${escapeHtml(email)}</td></tr><tr><td><b>WhatsApp</b></td><td>${escapeHtml(phone)}</td></tr><tr><td><b>Servicio</b></td><td>${escapeHtml(service)}</td></tr><tr><td><b>Inversión</b></td><td>${escapeHtml(budget)}</td></tr></table><h2>Proyecto</h2><p style="white-space:pre-wrap">${escapeHtml(details)}</p></div>`,
    };
    try {
      await transporter.sendMail(mail);
    } catch (error) {
      if (!received) throw error;
      console.error('Cynador contact email failed (solicitud guardada)', (error as Error).message);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    const mailError = error as Error & { code?: string; command?: string; responseCode?: number };
    console.error('Cynador contact email failed', {
      code: mailError.code,
      command: mailError.command,
      responseCode: mailError.responseCode,
      message: mailError.message,
    });
    return NextResponse.json({ error: 'No pudimos enviar el mensaje. Inténtalo de nuevo.' }, { status: 500 });
  }
}
