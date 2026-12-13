import { NextResponse } from 'next/server';
import { revisarPedido } from '@/lib/pedidos';
import { getProducto } from '@/lib/planes';

export const runtime = 'nodejs';
export async function GET(request: Request) {
  const codigo = new URL(request.url).searchParams.get('pedido') || '';
  if (!/^CYN-[A-Z0-9]{8}$/.test(codigo)) return NextResponse.json({ error: 'no_existe' }, { status: 404 });
  try {
    const p = await revisarPedido(codigo);
    const prod = p && getProducto(p.producto);
    if (!p || !prod) return NextResponse.json({ error: 'no_existe' }, { status: 404 });
    const hecho = (parte: string) => p.pagos.some((x) => x.parte === parte && x.estado === 'pagado');
    // Sin datos personales: solo el estado.
    return NextResponse.json({ producto: prod.slug, inicio: hecho('inicio') || hecho('completo'), final: hecho('final') || !prod.mitades }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (e) {
    console.error('[pedido]', (e as Error).message);
    return NextResponse.json({ error: 'sin_respuesta' }, { status: 503 });
  }
}
