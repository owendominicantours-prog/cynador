// cynador-pagos: servicio interno de cobro. Solo conoce los precios de Cynador y solo lee sus propias sesiones.
// No tiene puerto público: lo llama la web de Cynador por la red interna. Sin dependencias.
// Claves: STRIPE_SECRET_KEY (env-file) o PAGOS_KEY_FILE (JSON con stripeKey, para pruebas). Nunca se imprimen.
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';

const key = process.env.PAGOS_KEY_FILE ? JSON.parse(readFileSync(process.env.PAGOS_KEY_FILE, 'utf8')).stripeKey : process.env.STRIPE_SECRET_KEY;
const live = /^(sk|rk)_live_/.test(key || '');
if (!live && !/^(sk|rk)_test_/.test(key || '')) { console.error('Sin clave de Stripe valida.'); process.exit(1); }
if (live !== (process.env.PAGOS_MODO === 'live')) { console.error('El modo no coincide con la clave.'); process.exit(1); }
const SITE = process.env.PAGOS_SITE || 'https://cynador.com';

// Importes en centavos. La web nunca manda el precio: manda el producto y la parte.
export const PRODUCTOS = {
  esencial: { nombre: 'Página Esencial', total: 50000, mitades: true },
  negocio: { nombre: 'Página Negocio', total: 80000, mitades: true },
  pro: { nombre: 'Página Pro con CRM', total: 200000, mitades: true },
  auditoria: { nombre: 'Auditoría web y SEO', total: 5000 },
  asesoria: { nombre: 'Asesoría de marketing por videollamada', total: 5000 },
};
function importe(producto, parte) {
  const p = Object.hasOwn(PRODUCTOS, producto) ? PRODUCTOS[producto] : null;
  if (!p) return null;
  if (p.mitades) {
    if (parte === 'inicio') return { cents: p.total / 2, texto: `${p.nombre}: 50 % para empezar` };
    if (parte === 'final') return { cents: p.total / 2, texto: `${p.nombre}: 50 % final` };
    return null;
  }
  return parte === 'completo' ? { cents: p.total, texto: p.nombre } : null;
}
async function stripe(method, path, params, idem) {
  const r = await fetch('https://api.stripe.com' + path, {
    method,
    headers: { Authorization: `Bearer ${key}`, 'Stripe-Version': '2024-06-20', ...(params ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}), ...(idem ? { 'Idempotency-Key': idem } : {}) },
    body: params ? new URLSearchParams(params).toString() : undefined,
    signal: AbortSignal.timeout(15000),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j?.error?.code || j?.error?.type || `stripe_${r.status}`), { param: j?.error?.param });
  if (j.livemode !== live) throw new Error('modo_distinto');
  return j;
}
const send = (res, code, v) => { res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(v)); };

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    if (req.method === 'GET' && url.pathname === '/health') return send(res, 200, { ok: true, live });
    if (req.method === 'POST' && url.pathname === '/checkout') {
      let raw = ''; for await (const c of req) { raw += c; if (raw.length > 4000) return send(res, 413, { error: 'grande' }); }
      const { producto, parte, pedido, email } = JSON.parse(raw);
      const i = importe(producto, parte);
      if (!i || !/^CYN-[A-Z0-9]{8}$/.test(pedido || '')) return send(res, 400, { error: 'pedido_no_valido' });
      const meta = { site: 'cynador', sourceSite: 'cynador', brand: 'Cynador', pedido, producto, parte };
      const params = {
        mode: 'payment', locale: 'es', 'payment_method_types[0]': 'card',
        'adaptive_pricing[enabled]': 'false', // se cobra en dólares, el precio exacto de la web, sin recargo por cambio de moneda
        'line_items[0][quantity]': '1', 'line_items[0][price_data][currency]': 'usd', 'line_items[0][price_data][unit_amount]': String(i.cents),
        'line_items[0][price_data][product_data][name]': `Cynador · ${i.texto}`,
        success_url: `${SITE}/gracias?pedido=${pedido}`,
        cancel_url: parte === 'final' ? `${SITE}/pago-final?pedido=${pedido}` : `${SITE}/comprar/${producto}?cancelado=1`,
        'payment_intent_data[description]': `Cynador · ${i.texto} · ${pedido}`,
        'payment_intent_data[statement_descriptor_suffix]': 'CYNADOR',
      };
      for (const [k, v] of Object.entries(meta)) { params[`metadata[${k}]`] = v; params[`payment_intent_data[metadata][${k}]`] = v; }
      if (email && /^\S+@\S+\.\S+$/.test(email)) params.customer_email = email;
      const s = await stripe('POST', '/v1/checkout/sessions', params);
      return send(res, 200, { id: s.id, url: s.url, cents: i.cents, live });
    }
    const m = /^\/estado\/(cs_(?:live|test)_[A-Za-z0-9]+)$/.exec(url.pathname);
    if (req.method === 'GET' && m) {
      const s = await stripe('GET', `/v1/checkout/sessions/${m[1]}`);
      if (s.metadata?.site !== 'cynador') return send(res, 404, { error: 'no_existe' });
      return send(res, 200, { estado: s.payment_status === 'paid' ? 'pagado' : s.status === 'expired' ? 'vencido' : 'pendiente', cents: s.amount_total, pedido: s.metadata.pedido, producto: s.metadata.producto, parte: s.metadata.parte, email: s.customer_details?.email || '', live });
    }
    const x = /^\/vencer\/(cs_(?:live|test)_[A-Za-z0-9]+)$/.exec(url.pathname); // cierra una sesión propia sin pagar (pruebas)
    if (req.method === 'POST' && x) {
      const s = await stripe('GET', `/v1/checkout/sessions/${x[1]}`);
      if (s.metadata?.site !== 'cynador') return send(res, 404, { error: 'no_existe' });
      return send(res, 200, { estado: (await stripe('POST', `/v1/checkout/sessions/${x[1]}/expire`, {})).status });
    }
    send(res, 404, { error: 'no_existe' });
  } catch (e) { console.error('pagos:', e.message, e.param || ''); send(res, 502, { error: 'pago_no_disponible' }); }
}).listen(Number(process.env.PAGOS_PORT || 8080), process.env.PAGOS_HOST || '0.0.0.0', () => console.log('cynador-pagos', live ? 'LIVE' : 'TEST'));
