import type { Metadata } from 'next';
import { EstadoPedido } from '@/components/EstadoPedido';

export const metadata: Metadata = { title: 'Tu pedido', robots: { index: false, follow: false } };
export default function GraciasPage() { return <main><div className="estrecha centro"><EstadoPedido /></div></main>; }
