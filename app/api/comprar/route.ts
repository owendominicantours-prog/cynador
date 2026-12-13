import { NextResponse } from 'next/server';
import { crearPagoFinal, crearPedido } from '@/lib/pedidos';
import { getProducto } from '@/lib/planes';
import { demasiados } from '@/lib/limite';

export const runtime = 'nodejs';
const clean = (v: unknown, max: number) => String(v || '').trim().slice(0, max);
const mal = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  try {
    if (demasiados(request)) return mal('Espera unos minutos e inténtalo de nuevo.', 429);
    const d = await request.json();
    if (clean(d.website, 50)) return mal('No pudimos abrir el pago.');
    if (d.pedido) {
      const codigo = clean(d.pedido, 20).toUpperCase();
      if (!/^CYN-[A-Z0-9]{8}$/.test(codigo)) return mal('Revisa el número de pedido.');
      const r = await crearPagoFinal(codigo);
      return 'url' in r ? NextResponse.json({ url: r.url }) : mal(r.error!, 404);
    }
    const producto = clean(d.producto, 20), nombre = clean(d.name, 120), telefono = clean(d.phone, 40), email = clean(d.email, 180), negocio = clean(d.details, 1500);
    if (!getProducto(producto)) return mal('Ese producto no existe.');
    if (nombre.length < 2 || telefono.replace(/\D/g, '').length < 7 || !/^\S+@\S+\.\S+$/.test(email) || negocio.length < 3) return mal('Revisa tu nombre, tu WhatsApp, tu correo y tu negocio.');
    const { codigo, url } = await crearPedido({ producto, nombre, telefono, email, negocio });
    return NextResponse.json({ url, codigo });
  } catch (e) {
    console.error('[comprar]', (e as Error).message);
    return mal('No pudimos abrir el pago con tarjeta. Escríbenos por WhatsApp y lo resolvemos.', 503);
  }
}
