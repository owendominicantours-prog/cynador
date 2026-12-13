import type { Pregunta } from '@/components/Preguntas';

export const preguntasVenta: Pregunta[] = [
  { q: '¿Cómo se paga?', a: 'Pagas el 50 % con tarjeta para empezar y el otro 50 % cuando la página está terminada. La auditoría y la asesoría cuestan US$50 y se pagan completas al pedirlas.' },
  { q: '¿En cuánto tiempo está lista?', a: 'La Página Esencial en 4 días. La Página Negocio y la Página Pro con CRM en 7 días. El plazo empieza cuando tenemos tu primer pago, tu logo, tus fotos y tus textos.' },
  { q: '¿Trabajan con WordPress o con código a medida?', a: 'Con los dos. WordPress es buena opción si quieres publicar tú mismo con frecuencia. Next.js, React y TypeScript convienen cuando buscas velocidad, funciones propias o un sistema que crezca. Te recomendamos uno según tu negocio.' },
  { q: '¿Y si no tengo logo, fotos ni textos?', a: 'Dínoslo antes de empezar. Con lo que nos cuentes de tu negocio escribimos los textos contigo y te decimos qué fotos hacen falta.' },
  { q: '¿Una sola página es suficiente?', a: 'Para muchos negocios, sí. La Página Esencial es larga y completa: presenta lo que vendes, responde dudas y lleva al contacto. Si ofreces servicios muy distintos o quieres salir en más búsquedas, te conviene la Negocio. Cada página adicional cuesta US$100.' },
  { q: '¿Por qué debería pagar por esto si tengo Instagram?', a: 'Porque en Instagram compites con todo lo que pasa alrededor y dependes de que te vean ese día. En tu página el cliente solo te ve a ti, encuentra el precio y la información, y Google puede enviarte gente que ya está buscando lo que vendes.' },
  { q: '¿El dominio y el alojamiento están incluidos?', a: 'El precio es por el diseño y el desarrollo. El dominio (tunegocio.com) y el alojamiento se pagan aparte y quedan a tu nombre. Te ayudamos a contratarlos.' },
  { q: '¿Voy a salir en Google?', a: 'Tu página sale preparada para que Google la encuentre y la entienda. El puesto exacto lo decide Google y depende de tu competencia, así que no garantizamos el primer lugar.' },
  { q: 'Ya tengo una página. ¿La pueden mejorar?', a: 'Sí. Empieza con la auditoría de US$50: te decimos qué falla y si conviene arreglarla o hacerla de nuevo.' },
  { q: '¿Trabajan fuera de República Dominicana?', a: 'Sí. Trabajamos por WhatsApp y videollamada con negocios de cualquier país.' },
  { q: 'Necesito algo que no está en los planes', a: 'Cuéntanoslo por WhatsApp o en el formulario de contacto. Te enviamos un precio a medida antes de que pagues nada.' },
];
export const faqSchema = (id: string, items: Pregunta[]) => ({ '@type': 'FAQPage', '@id': id, mainEntity: items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) });
