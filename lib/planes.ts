// Precios de Cynador. Los cobra pagos/server.mjs, que tiene los mismos importes: si cambias uno, cambia el otro.
export type Producto = {
  slug: 'esencial' | 'negocio' | 'pro' | 'auditoria' | 'asesoria';
  nombre: string;
  precio: number;
  mitades: boolean;
  entrega: string;
  para: string;
  incluye: string[];
  preguntaNegocio: string;
  destacado?: boolean;
};

export const planes: Producto[] = [
  {
    slug: 'esencial', nombre: 'Página Esencial', precio: 500, mitades: true, entrega: '4 días',
    para: 'Una página completa que explica lo que vendes y lleva al cliente a escribirte.',
    incluye: ['1 página larga con todas tus secciones: qué ofreces, por qué elegirte, fotos, preguntas y contacto', 'Diseño con tu logo, tus colores y tus fotos', 'Textos ordenados para vender', 'Botón de WhatsApp y formulario', 'Teléfono y computadora', 'Base lista para Google', '1 ronda de cambios'],
    preguntaNegocio: '¿A qué se dedica tu negocio?',
  },
  {
    slug: 'negocio', nombre: 'Página Negocio', precio: 800, mitades: true, entrega: '7 días', destacado: true,
    para: 'Cada servicio con su propia página, para que el cliente encuentre justo lo que busca.',
    incluye: ['Hasta 4 páginas', 'Todo lo de la Esencial', 'Catálogo o menú con precios', 'Formulario de citas, reservas o pedidos', 'Mapa, horarios y ficha de Google', 'Títulos y textos para las búsquedas de tu zona', '2 rondas de cambios'],
    preguntaNegocio: '¿A qué se dedica tu negocio?',
  },
  {
    slug: 'pro', nombre: 'Página Pro con CRM', precio: 2000, mitades: true, entrega: '7 días',
    para: 'Tu web vende, cobra y guarda a cada cliente para que ninguno se te pierda.',
    incluye: ['Hasta 8 páginas, en español e inglés', 'Todo lo de Negocio', 'Cobro con tarjeta o reservas en línea', 'CRM: contactos, pedidos y seguimiento', 'Panel para cambiar precios y productos tú mismo', 'Correos automáticos a tus clientes', 'Medición de visitas y ventas', '3 rondas de cambios'],
    preguntaNegocio: '¿A qué se dedica tu negocio?',
  },
];

export const servicios: Producto[] = [
  {
    slug: 'auditoria', nombre: 'Auditoría web y SEO', precio: 50, mitades: false, entrega: '2 días',
    para: 'Revisamos tu página y te decimos por qué no vende o no sale en Google.',
    incluye: ['Cómo te ve Google y qué páginas no encuentra', 'Velocidad y fallos en el teléfono', 'Qué frena al cliente antes de comprar', 'Lista de arreglos, ordenada por lo que más te conviene'],
    preguntaNegocio: '¿Cuál es la dirección de tu página?',
  },
  {
    slug: 'asesoria', nombre: 'Asesoría de marketing', precio: 50, mitades: false, entrega: '1 hora por videollamada',
    para: 'Una reunión digital para decidir cómo conseguir más clientes.',
    incluye: ['Videollamada de 1 hora', 'Revisamos tu negocio, tu oferta y tus precios', 'Qué hacer primero en Google, redes y WhatsApp', 'Resumen por escrito con los próximos pasos'],
    preguntaNegocio: '¿A qué se dedica tu negocio?',
  },
];

export const productos = [...planes, ...servicios];
export const getProducto = (slug: string) => productos.find((p) => p.slug === slug);
export const usd = (n: number) => `US$${n.toLocaleString('en-US')}`;
export const aPagar = (p: Producto) => (p.mitades ? p.precio / 2 : p.precio);
export const precioDesde = planes[0].precio;
export const paginaExtra = 100; // US$ por cada página adicional

// Desde cuánto sale cada servicio de /servicios y /soluciones.
export const desdeServicio: Record<string, Producto['slug']> = {
  'diseno-web-premium': 'esencial',
  'desarrollo-web-nextjs': 'negocio',
  'plataformas-y-sistemas-web': 'pro',
  'seo-tecnico': 'auditoria',
  'seo-programatico': 'auditoria',
  'ecommerce-y-reservas': 'pro',
};
export const productoDeServicio = (slug: string) => getProducto(desdeServicio[slug] || 'esencial')!;
