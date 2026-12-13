import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Página no encontrada',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return <main><div className="estrecha centro"><h1>Esta página no existe</h1><p>Puede que la dirección haya cambiado.</p><div className="acciones"><Link className="boton comprar" href="/precios">Ver precios</Link><Link className="boton contorno" href="/">Ir al inicio</Link></div></div></main>;
}
