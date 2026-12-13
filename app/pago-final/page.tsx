import type { Metadata } from 'next';
import { PagoFinal } from '@/components/PagoFinal';

export const metadata: Metadata = { title: 'Pago final', robots: { index: false, follow: false } };
export default function PagoFinalPage() {
  return <main><div className="estrecha centro"><h1>Pago final de tu página</h1><p>Tu número de pedido está en el correo que recibiste al empezar.</p><PagoFinal /></div></main>;
}
