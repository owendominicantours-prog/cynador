import nodemailer from 'nodemailer';

export async function enviarCorreo({ para, asunto, texto, responderA, html }: { para?: string; asunto: string; texto: string; responderA?: string; html?: string }) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  const to = para || process.env.CONTACT_TO_EMAIL || user;
  if (!user || !pass || !to) throw new Error('correo_sin_configurar');
  const transporter = nodemailer.createTransport({
    ...(process.env.SELF_HOSTED === 'true'
      ? { host: 'smtp.gmail.com', port: 587, secure: false, requireTLS: true }
      : { service: 'gmail' }),
    auth: { user, pass },
  });
  await transporter.sendMail({
    from: `"${process.env.CONTACT_FROM_NAME || 'Cynador'}" <${user}>`, to, subject: asunto, text: texto,
    ...(html ? { html } : {}), ...(responderA ? { replyTo: responderA } : {}),
  });
}
