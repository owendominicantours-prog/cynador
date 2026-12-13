// Freno simple por IP para formularios públicos.
const golpes = new Map<string, number[]>();
export function demasiados(request: Request, max = 8, minutos = 10) {
  const ip = (request.headers.get('x-forwarded-for') || '').split(',').pop()!.trim() || 'sin-ip';
  const ahora = Date.now();
  const lista = (golpes.get(ip) || []).filter((t) => ahora - t < minutos * 60_000);
  lista.push(ahora);
  if (golpes.size > 5000) golpes.clear();
  golpes.set(ip, lista);
  return lista.length > max;
}
