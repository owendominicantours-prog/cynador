import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomInt, randomUUID } from 'node:crypto';
import { addWebsiteLead, readCrmData, writeCrmData } from './crm-store';
import { notifyCommandCenter } from './command-center';
import { enviarCorreo } from './correo';
import { aPagar, getProducto, usd } from './planes';

export type Pago = { sesion: string; parte: 'inicio' | 'final' | 'completo'; estado: 'pendiente' | 'pagado' | 'vencido'; creado: string; pagado?: string; avisado?: boolean };
export type Pedido = { codigo: string; producto: string; nombre: string; telefono: string; email: string; negocio: string; leadId?: string; creado: string; pagos: Pago[] };

const PAGOS_URL = process.env.PAGOS_URL || 'http://cynador-pagos:8080';
const dir = () => process.env.CRM_STORAGE_DIR || '';
const archivo = () => path.join(dir(), 'pedidos.json');

// Cola en memoria: un solo proceso escribe este archivo.
let cola: Promise<unknown> = Promise.resolve();
function enCola<T>(fn: () => Promise<T>): Promise<T> {
  const r = cola.then(fn, fn);
  cola = r.catch(() => {});
  return r;
}
async function leer(): Promise<Pedido[]> {
  if (!dir()) throw new Error('Falta el almacen de pedidos');
  try { return JSON.parse(await readFile(archivo(), 'utf8')); }
  catch (e) { if ((e as { code?: string }).code === 'ENOENT') return []; throw e; }
}
async function guardar(p: Pedido[]) {
  await mkdir(dir(), { recursive: true });
  const t = `${archivo()}.${randomUUID()}.tmp`;
  await writeFile(t, JSON.stringify(p), { mode: 0o600 });
  await rename(t, archivo());
}
const LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const nuevoCodigo = () => 'CYN-' + Array.from({ length: 8 }, () => LETRAS[randomInt(LETRAS.length)]).join('');

async function pagos<T>(ruta: string, body?: unknown): Promise<T> {
  const r = await fetch(PAGOS_URL + ruta, {
    method: body ? 'POST' : 'GET',
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(20_000),
    cache: 'no-store',
  });
  if (!r.ok) throw new Error(`pagos ${r.status}`);
  return r.json() as Promise<T>;
}

export const buscarPedido = async (codigo: string) => (await leer()).find((p) => p.codigo === codigo);

export async function crearPedido(d: { producto: string; nombre: string; telefono: string; email: string; negocio: string }) {
  const prod = getProducto(d.producto)!;
  const parte = prod.mitades ? 'inicio' as const : 'completo' as const;
  const codigo = nuevoCodigo();
  // El contacto se guarda antes de pagar: si no termina el pago, se le puede escribir.
  const lead = await addWebsiteLead({
    name: d.nombre, company: d.negocio.slice(0, 80) || d.nombre, email: d.email, phone: d.telefono,
    service: `${prod.nombre} · ${usd(prod.precio)}`, budget: usd(prod.precio),
    details: `Fue a pagar ${usd(aPagar(prod))} (${codigo}). Negocio: ${d.negocio}`, source: 'Compra en Cynador.com',
  }).catch((e) => { console.error('CRM lead capture failed', (e as Error).message); return null; });
  const s = await pagos<{ id: string; url: string }>('/checkout', { producto: prod.slug, parte, pedido: codigo, email: d.email });
  const ahora = new Date().toISOString();
  await enCola(async () => guardar([{ ...d, codigo, leadId: lead?.id, creado: ahora, pagos: [{ sesion: s.id, parte, estado: 'pendiente', creado: ahora }] }, ...await leer()]));
  return { codigo, url: s.url };
}

export async function crearPagoFinal(codigo: string) {
  await revisarPedido(codigo);
  const p = await buscarPedido(codigo);
  const prod = p && getProducto(p.producto);
  if (!p || !prod?.mitades || !p.pagos.some((x) => x.parte === 'inicio' && x.estado === 'pagado')) return { error: 'No encontramos ese pedido.' };
  if (p.pagos.some((x) => x.parte === 'final' && x.estado === 'pagado')) return { error: 'Este pedido ya está pagado por completo.' };
  const abierto = p.pagos.find((x) => x.parte === 'final' && x.estado === 'pendiente');
  if (abierto) await pagos(`/vencer/${abierto.sesion}`, {}).catch(() => {}); // nunca dos pagos finales abiertos a la vez
  const s = await pagos<{ id: string; url: string }>('/checkout', { producto: prod.slug, parte: 'final', pedido: codigo, email: p.email });
  await enCola(async () => {
    const todos = await leer();
    todos.find((x) => x.codigo === codigo)!.pagos.push({ sesion: s.id, parte: 'final', estado: 'pendiente', creado: new Date().toISOString() });
    await guardar(todos);
  });
  return { url: s.url };
}

// Pregunta a Stripe por los pagos pendientes de un pedido. Nunca se fía de que el cliente haya vuelto a la página.
export async function revisarPedido(codigo: string) {
  const p = await buscarPedido(codigo);
  if (!p) return undefined;
  for (const pago of p.pagos.filter((x) => x.estado === 'pendiente' || (x.estado === 'pagado' && !x.avisado))) {
    const e = pago.estado === 'pagado' ? null : await pagos<{ estado: Pago['estado']; email: string; pedido: string }>(`/estado/${pago.sesion}`);
    if (e && (e.estado === 'pendiente' || e.pedido !== codigo)) continue;
    const avisar = await enCola(async () => {
      const todos = await leer();
      const q = todos.find((x) => x.codigo === codigo)!;
      const g = q.pagos.find((x) => x.sesion === pago.sesion)!;
      if (e && g.estado === 'pendiente') {
        g.estado = e.estado;
        if (e.estado === 'pagado') g.pagado = new Date().toISOString();
        if (!q.email && e.email) q.email = e.email;
      }
      const toca = g.estado === 'pagado' && !g.avisado;
      if (toca) g.avisado = true;
      await guardar(todos);
      return toca ? q : null;
    });
    if (avisar) await avisarPago(avisar, pago.parte);
  }
  return buscarPedido(codigo);
}

async function avisarPago(p: Pedido, parte: Pago['parte']) {
  const prod = getProducto(p.producto)!;
  const monto = usd(aPagar(prod));
  const que = parte === 'inicio' ? '50 % para empezar' : parte === 'final' ? '50 % final' : 'pago completo';
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://cynador.com';
  const tareas: Promise<unknown>[] = [
    notifyCommandCenter({
      kind: 'MESSAGE', sourceSite: 'cynador', sourceBrand: 'Cynador', externalId: `${p.codigo}-${parte}`,
      customer: { name: p.nombre, email: p.email, phone: p.telefono },
      title: `PAGADO ${monto} · ${prod.nombre}`, body: `${que}. Pedido ${p.codigo}. Negocio: ${p.negocio}`,
      priority: 'HIGH', message: { channel: 'website', pageUrl: `${site}/comprar/${prod.slug}` },
    }),
    enviarCorreo({
      asunto: `PAGADO ${monto} · ${prod.nombre} · ${p.nombre}`,
      responderA: p.email,
      texto: [`${p.nombre} pagó ${monto} (${que}).`, '', `Producto: ${prod.nombre}`, `Pedido: ${p.codigo}`, `WhatsApp: ${p.telefono}`, `Correo: ${p.email}`, `Negocio: ${p.negocio}`, `Entrega prometida: ${prod.entrega}`, ...(parte === 'inicio' ? ['', `Para cobrar el 50 % final, mándale este enlace:`, `${site}/pago-final?pedido=${p.codigo}`] : [])].join('\n'),
    }),
  ];
  if (p.email) {
    const siguiente = prod.slug === 'asesoria'
      ? 'Te escribimos por WhatsApp para acordar el día y la hora de la videollamada.'
      : prod.slug === 'auditoria'
        ? 'Empezamos a revisar tu página. Recibes el informe en 2 días.'
        : parte === 'inicio'
          ? `Te escribimos por WhatsApp para pedirte el logo, las fotos y los textos. La entrega es en ${prod.entrega} desde que los tengamos.`
          : 'Tu proyecto queda pagado por completo. Gracias por confiar en nosotros.';
    tareas.push(enviarCorreo({
      para: p.email, asunto: `Recibimos tu pago · Cynador ${p.codigo}`,
      texto: [`Hola, ${p.nombre}:`, '', `Recibimos tu pago de ${monto} por ${prod.nombre} (${que}).`, '', siguiente, '', `Tu número de pedido es ${p.codigo}.`, 'Si tienes una pregunta, escríbenos por WhatsApp al +1 (829) 475-6298 o responde a este correo.', '', 'Cynador', site].join('\n'),
    }));
  }
  if (p.leadId) tareas.push(marcarLead(p.leadId, prod.precio));
  for (const r of await Promise.allSettled(tareas)) if (r.status === 'rejected') console.error('[aviso de pago]', p.codigo, (r.reason as Error)?.message);
}
async function marcarLead(id: string, valor: number) {
  const d = await readCrmData();
  const l = d.leads.find((x) => x.id === id);
  if (!l) return;
  Object.assign(l, { stage: 'won', value: valor, nextAction: 'Pagó: pedir logo, fotos y textos', updatedAt: new Date().toISOString() });
  await writeCrmData(d);
}

// Repaso cada 2 minutos: confirma pagos de quien cerró la página antes de volver.
export async function repasarPendientes() {
  if (!dir()) return;
  const limite = Date.now() - 3 * 864e5;
  for (const p of await leer()) {
    if (p.pagos.some((x) => (x.estado === 'pendiente' && Date.parse(x.creado) > limite) || (x.estado === 'pagado' && !x.avisado))) {
      await revisarPedido(p.codigo).catch((e) => console.error('[repaso]', p.codigo, (e as Error).message));
    }
  }
}
