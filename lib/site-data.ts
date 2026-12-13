import {
  Blocks,
  Bot,
  Building2,
  Code2,
  Database,
  Globe2,
  Hotel,
  KeyRound,
  Landmark,
  LineChart,
  Plane,
  Search,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  Store,
  Utensils,
} from 'lucide-react';

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://cynador.com';
export const contactPhoneE164 = '+18294756298';
export const contactPhoneDisplay = '+1 (829) 475-6298';
export const whatsappNumber = contactPhoneE164.replace('+', '');
export const contactEmail = 'cynador@gmail.com';
export const whatsappUrl = `https://wa.me/${whatsappNumber}`;
export const whatsappQuoteUrl = `${whatsappUrl}?text=${encodeURIComponent('Hola Cynador, quiero una página web. Mi negocio es: ')}`;
export const proactivitisPlayStore = 'https://play.google.com/store/apps/details?id=com.proactivitis.app';

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  promise: string;
  description: string;
  venta: string[];
  deliverables: string[];
  outcomes: string[];
  icon: typeof Code2;
};

export const services: Service[] = [
  {
    slug: 'diseno-web-premium',
    name: 'Diseño web premium',
    shortName: 'Diseño web',
    eyebrow: 'La percepción cambia el precio',
    promise: 'Una presencia digital imposible de confundir con una plantilla.',
    description:
      'Dirección de arte, arquitectura de conversión y una experiencia visual a la medida de tu marca, para que tu negocio se vea profesional y venda más.',
    venta: [
      'Tu página es la primera visita que un cliente hace a tu negocio. En pocos segundos decide si eres serio, si entiende lo que vendes y si vale la pena escribirte. Diseñamos cada pantalla para que esas tres respuestas sean sí.',
      'Nada de plantillas con tu logo pegado encima. Partimos de tu marca, de tus fotos y de lo que preguntan tus clientes, y con eso ordenamos la página: primero lo que convence, después el detalle y siempre a la vista la forma de contactarte.',
      'Cuando un negocio se ve bien presentado, puede cobrar lo que vale. El cliente deja de comparar solo por precio y empieza a comparar por confianza.',
    ],
    deliverables: ['Estrategia y arquitectura', 'Diseño UX/UI a medida', 'Sistema visual responsive', 'Prototipo y dirección de contenido'],
    outcomes: ['Mayor percepción de valor', 'Mensaje comercial más claro', 'Mejor calidad de oportunidades'],
    icon: Globe2,
  },
  {
    slug: 'desarrollo-web-nextjs',
    name: 'Desarrollo web con Next.js',
    shortName: 'Desarrollo web',
    eyebrow: 'Código construido para durar',
    promise: 'Velocidad, control y capacidad de crecer sin reconstruirlo todo.',
    description:
      'Desarrollamos productos web con código moderno, rendimiento medible, componentes reutilizables y una base técnica preparada para SEO.',
    venta: [
      'Una página lenta se paga todos los días: la gente se va antes de ver tu oferta. Con Next.js tu web abre rápido en el teléfono, aguanta visitas y llega a Google bien estructurada.',
      'El código queda ordenado para crecer. Hoy puedes empezar con una página y mañana añadir reservas, cobro, otro idioma o un panel, sin tirar lo anterior ni pagar dos veces por lo mismo.',
      'Probamos antes de publicar: formularios, enlaces, distintos tamaños de pantalla y seguridad básica. Tú recibes algo que funciona, no una lista de pendientes.',
    ],
    deliverables: ['Next.js y TypeScript', 'CMS o panel de gestión', 'Integraciones y APIs', 'QA, seguridad y despliegue'],
    outcomes: ['Carga más rápida', 'Menos dependencia técnica', 'Escalabilidad real'],
    icon: Code2,
  },
  {
    slug: 'plataformas-y-sistemas-web',
    name: 'Plataformas y sistemas web',
    shortName: 'Plataformas web',
    eyebrow: 'Más que una página',
    promise: 'El sistema que conecta ventas, operaciones, datos y clientes.',
    description:
      'Construimos motores de reserva, directorios, marketplaces, áreas privadas y herramientas internas alrededor del proceso real del negocio.',
    venta: [
      'Si tu negocio vive entre libretas, hojas de cálculo y chats, estás perdiendo ventas que ni siquiera ves. Un pedido sin contestar, un cliente sin seguimiento, una fecha reservada dos veces.',
      'Construimos el sistema alrededor de tu forma de trabajar: quién recibe el pedido, quién lo confirma, cómo se cobra y qué ve el cliente. Todo en un solo lugar y con permisos para cada persona de tu equipo.',
      'Lo que hoy haces a mano empieza a hacerse solo: confirmaciones, recordatorios, informes. Tú te quedas con lo que de verdad necesita tu atención.',
    ],
    deliverables: ['Descubrimiento funcional', 'Base de datos y permisos', 'Pagos y automatizaciones', 'Paneles y analítica'],
    outcomes: ['Procesos conectados', 'Menos trabajo manual', 'Nuevas fuentes de ingresos'],
    icon: Blocks,
  },
  {
    slug: 'seo-tecnico',
    name: 'SEO técnico y arquitectura',
    shortName: 'SEO técnico',
    eyebrow: 'Visibilidad construida desde la base',
    promise: 'Una web que Google puede descubrir, entender y priorizar.',
    description:
      'Auditoría, arquitectura de información, indexación, datos estructurados, rendimiento y estrategia de contenido conectada con demanda real.',
    venta: [
      'Puedes tener el mejor servicio de tu ciudad y ser invisible. Si Google no puede leer tu página, no la enseña, y el cliente termina en la de otro.',
      'Revisamos lo que no se ve a simple vista: páginas que Google ignora, títulos repetidos, errores, velocidad y enlaces que no llevan a ninguna parte. Cada hallazgo viene con su solución y su prioridad.',
      'Es un trabajo que se acumula. A diferencia de un anuncio, una posición bien ganada sigue trayendo visitas cuando dejas de pagar.',
    ],
    deliverables: ['Auditoría técnica', 'Arquitectura semántica', 'Schema y sitemaps', 'Medición e indexación'],
    outcomes: ['Mayor cobertura orgánica', 'Mejor calidad técnica', 'Crecimiento acumulativo'],
    icon: Search,
  },
  {
    slug: 'seo-programatico',
    name: 'SEO programático',
    shortName: 'SEO programático',
    eyebrow: 'Miles de oportunidades, un sistema',
    promise: 'Cobertura orgánica a escala sin publicar miles de páginas vacías.',
    description:
      'Diseñamos modelos de datos, plantillas editoriales y controles de calidad para cubrir servicios, mercados e intenciones de búsqueda de forma útil.',
    venta: [
      'Tus clientes no buscan todos lo mismo. Buscan por ciudad, por modelo, por problema o por fecha. El SEO programático crea una página útil para cada una de esas búsquedas, con orden y sin copiar y pegar.',
      'Esta misma web es un ejemplo: conecta servicios, negocios y países para responder a búsquedas concretas. Lo aplicamos también en plataformas de turismo con miles de rutas, hoteles y excursiones.',
      'La clave es la calidad. Cada página necesita un motivo para existir y un dato que no esté en las demás. Si no lo tiene, es mejor no publicarla.',
    ],
    deliverables: ['Investigación de patrones', 'Modelo de contenido', 'Generación controlada', 'Hubs e interlinking'],
    outcomes: ['Cobertura de long tail', 'Publicación eficiente', 'Autoridad temática'],
    icon: Database,
  },
  {
    slug: 'ecommerce-y-reservas',
    name: 'E-commerce y reservas',
    shortName: 'E-commerce',
    eyebrow: 'De la intención al pago',
    promise: 'Menos fricción entre descubrir, confiar, reservar y pagar.',
    description:
      'Experiencias de compra y reserva conectadas con inventario, disponibilidad, pagos, notificaciones y seguimiento comercial.',
    venta: [
      'El mejor momento para vender es cuando el cliente ya se decidió, y muchas veces eso pasa a las once de la noche. Si tu web no deja pagar o reservar a esa hora, mañana habrá cambiado de idea.',
      'Creamos tiendas y sistemas de reserva que atienden solos: el cliente elige, ve el precio final, paga y recibe su confirmación. A ti te llega el pedido completo, sin diez mensajes de ida y vuelta.',
      'Trabajamos con reservas y cobros en línea en nuestros propios negocios de turismo. Conocemos los detalles que hacen que una compra se termine o se abandone.',
    ],
    deliverables: ['Catálogo y checkout', 'Stripe y métodos de pago', 'Reservas y disponibilidad', 'Correos transaccionales'],
    outcomes: ['Venta directa', 'Mejor conversión', 'Operación centralizada'],
    icon: ShoppingBag,
  },
];

export type Industry = {
  slug: string;
  name: string;
  singular: string;
  challenge: string;
  conversion: string;
  proof: string;
  icon: typeof Hotel;
};

export const industries: Industry[] = [
  { slug: 'hoteles', name: 'Hoteles y resorts', singular: 'hotel', challenge: 'dependencia de OTAs y una experiencia de reserva fragmentada', conversion: 'reservas directas', proof: 'motor de reserva, habitaciones, experiencias y SEO por destino', icon: Hotel },
  { slug: 'tours', name: 'Tours y excursiones', singular: 'operador turístico', challenge: 'catálogos difíciles de encontrar y demasiadas ventas manuales', conversion: 'reservas de experiencias', proof: 'catálogo, disponibilidad, pagos y páginas por actividad', icon: Plane },
  { slug: 'transporte', name: 'Transporte y rent car', singular: 'empresa de transporte', challenge: 'cotizaciones lentas y rutas sin páginas de captación', conversion: 'solicitudes y reservas', proof: 'rutas, flota, cotizador y automatización', icon: KeyRound },
  { slug: 'inmobiliarias', name: 'Inmobiliarias', singular: 'firma inmobiliaria', challenge: 'propiedades dispersas y leads de baja intención', conversion: 'consultas calificadas', proof: 'inventario, filtros, proyectos y captación por zona', icon: Building2 },
  { slug: 'restaurantes', name: 'Restaurantes y hospitality', singular: 'restaurante', challenge: 'una presencia genérica que no transmite la experiencia', conversion: 'reservas y eventos', proof: 'menú, reservas, ubicaciones y experiencias privadas', icon: Utensils },
  { slug: 'clinicas', name: 'Clínicas y salud', singular: 'clínica', challenge: 'baja confianza digital y procesos de cita poco claros', conversion: 'citas calificadas', proof: 'especialidades, profesionales, seguridad y agenda', icon: Stethoscope },
  { slug: 'abogados', name: 'Firmas legales', singular: 'firma legal', challenge: 'servicios complejos explicados sin diferenciación', conversion: 'consultas de alto valor', proof: 'áreas de práctica, autoridad, casos y contacto seguro', icon: Landmark },
  { slug: 'constructoras', name: 'Construcción y arquitectura', singular: 'constructora', challenge: 'portafolios que se ven bien pero no generan oportunidades', conversion: 'proyectos y licitaciones', proof: 'casos, capacidades, procesos y captación B2B', icon: Building2 },
  { slug: 'servicios-profesionales', name: 'Servicios profesionales', singular: 'empresa de servicios', challenge: 'una propuesta difícil de comparar y demostrar', conversion: 'reuniones comerciales', proof: 'oferta, autoridad, metodología y casos', icon: ShieldCheck },
  { slug: 'retail', name: 'Retail y marcas', singular: 'marca', challenge: 'experiencia desconectada entre catálogo, marca y compra', conversion: 'ventas y distribuidores', proof: 'e-commerce, catálogo, contenidos y analítica', icon: Store },
  { slug: 'saas', name: 'SaaS y tecnología', singular: 'empresa tecnológica', challenge: 'productos potentes explicados con mensajes demasiado técnicos', conversion: 'demos y usuarios', proof: 'producto, onboarding, documentación y captación', icon: Bot },
  { slug: 'empresas-b2b', name: 'Empresas B2B', singular: 'empresa B2B', challenge: 'ciclos largos sin contenido que ayude a decidir', conversion: 'oportunidades calificadas', proof: 'soluciones, industrias, casos y recursos comerciales', icon: LineChart },
];

export type Market = {
  slug: string;
  name: string;
  region: string;
  language: string;
  angle: string;
};

export const markets: Market[] = [
  { slug: 'republica-dominicana', name: 'República Dominicana', region: 'Caribe', language: 'español', angle: 'competir por demanda local e internacional con una operación digital propia' },
  { slug: 'santo-domingo', name: 'Santo Domingo', region: 'República Dominicana', language: 'español', angle: 'diferenciarse en el principal mercado corporativo del país' },
  { slug: 'punta-cana', name: 'Punta Cana', region: 'República Dominicana', language: 'español e inglés', angle: 'convertir demanda turística internacional en reservas directas' },
  { slug: 'miami', name: 'Miami', region: 'Estados Unidos', language: 'inglés y español', angle: 'comunicar valor en un mercado competitivo, bilingüe y orientado a resultados' },
  { slug: 'new-york', name: 'New York', region: 'Estados Unidos', language: 'inglés y español', angle: 'construir autoridad en un mercado saturado y de alta exigencia' },
  { slug: 'puerto-rico', name: 'Puerto Rico', region: 'Caribe', language: 'español e inglés', angle: 'unir captación local con oportunidades de Estados Unidos' },
  { slug: 'mexico', name: 'México', region: 'Latinoamérica', language: 'español', angle: 'escalar servicios y comercio en uno de los mercados digitales más grandes de la región' },
  { slug: 'cancun', name: 'Cancún', region: 'México', language: 'español e inglés', angle: 'reducir intermediación y captar viajeros antes de su llegada' },
  { slug: 'colombia', name: 'Colombia', region: 'Latinoamérica', language: 'español', angle: 'convertir una audiencia digital madura en oportunidades medibles' },
  { slug: 'panama', name: 'Panamá', region: 'Centroamérica', language: 'español', angle: 'proyectar confianza regional desde un hub internacional' },
  { slug: 'costa-rica', name: 'Costa Rica', region: 'Centroamérica', language: 'español e inglés', angle: 'vender experiencias y servicios de alto valor a mercados internacionales' },
  { slug: 'espana', name: 'España', region: 'Europa', language: 'español', angle: 'competir con una experiencia rápida, accesible y técnicamente sólida' },
  { slug: 'chile', name: 'Chile', region: 'Latinoamérica', language: 'español', angle: 'presentar una oferta premium a compradores digitales exigentes' },
  { slug: 'peru', name: 'Perú', region: 'Latinoamérica', language: 'español', angle: 'capturar búsquedas comerciales con contenido útil y diferenciación visual' },
  { slug: 'ecuador', name: 'Ecuador', region: 'Latinoamérica', language: 'español', angle: 'transformar confianza local en un canal digital de adquisición' },
  { slug: 'guatemala', name: 'Guatemala', region: 'Centroamérica', language: 'español', angle: 'ganar visibilidad en categorías con espacio para líderes digitales' },
  { slug: 'canada', name: 'Canadá', region: 'Norteamérica', language: 'inglés y francés', angle: 'presentar servicios con estándares internacionales de rendimiento y confianza' },
  { slug: 'caribe', name: 'el Caribe', region: 'Caribe', language: 'multilingüe', angle: 'conectar mercados insulares con viajeros y compradores globales' },
];

export type Project = {
  slug: string;
  name: string;
  url: string;
  image: string;
  category: string;
  summary: string;
  featured?: boolean;
  metrics?: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: 'proactivitis',
    name: 'Proactivitis',
    url: 'https://proactivitis.com',
    image: '/projects/proactivitis.webp',
    category: 'Plataforma + app Android + SEO programático',
    summary: 'Excursiones y traslados en República Dominicana: catálogo, reservas, pagos en línea y aplicación Android.',
    featured: true,
  },
  { slug: 'casa-de-campo', name: 'Casa de Campo Experiences', url: 'https://casadecampoexperiences.com', image: '/projects/casadecampo.webp', category: 'Experiencias premium', summary: 'Excursiones y traslados para huéspedes de Casa de Campo, en español e inglés.' },
  { slug: 'caribbean-buggy', name: 'Caribbean Buggy', url: 'https://www.caribbeanboggie.com', image: '/projects/caribbean-buggy.webp', category: 'Reservas de excursiones', summary: 'El cliente elige cuántos van, ve el precio y reserva su buggy.' },
  { slug: 'buggy-and-cenote', name: 'BuggyAndCenote.com', url: 'https://www.buggyandcenote.com', image: '/projects/buggy-and-cenote.webp', category: 'E-commerce turístico + reservas', summary: 'Reserva en tres pasos, con precio por vehículo, varios idiomas y pago en línea.' },
  { slug: 'puj-transfer', name: 'PUJ Transfer', url: 'https://pujtransfer.com', image: '/projects/pujtransfer.webp', category: 'Transporte y cotización', summary: 'Cotizador de traslados privados desde el aeropuerto de Punta Cana.' },
  { slug: 'saona', name: 'Saona', url: 'https://caribbeansaonaisland.com', image: '/projects/saona.webp', category: 'Destino y excursiones', summary: 'Excursiones a Isla Saona: compartida, lancha privada o yate.' },
  { slug: 'party-boat', name: 'Get Your Party Boat', url: 'https://www.getyourpartyboat.com', image: '/projects/party-boat.webp', category: 'Experiencias y reservas', summary: 'Fiestas en barco en Punta Cana y Sosúa, compartidas o privadas.' },
  { slug: 'santo-domingo', name: 'Santo Domingo Excursion', url: 'https://santodomingoexcursion.com', image: '/projects/santo-domingo.webp', category: 'SEO de destino', summary: 'Excursiones a la capital con recogida según el hotel del cliente.' },
  { slug: 'dominican-proactivitis', name: 'Dominican Proactivitis', url: 'https://www.dominicanproactivitis.com', image: '/projects/dominican-proactivitis.webp', category: 'Portal turístico', summary: 'Portal en inglés de traslados y excursiones con precios a la vista.' },
  { slug: 'funjet-operador', name: 'FunjetOperador', url: 'https://www.funjettouroperador.com', image: '/projects/funjet-operador.webp', category: 'Tours, traslados y SEO programático', summary: 'Traslados y excursiones con cotizador, cuentas de clientes y reservas en línea.' },
  { slug: 'shuttle-punta-cana', name: 'Shuttle Punta Cana', url: 'https://shuttlepuntacana.com', image: '/projects/shuttle-punta-cana.webp', category: 'Traslados y cobro con tarjeta', summary: 'Página en inglés para viajeros de Estados Unidos. El cliente ve el precio y paga su traslado en la misma página.' },
  { slug: 'forever-shining', name: 'Forever Shining', url: '', image: '/projects/forevershining.png', category: 'Catálogo y marca', summary: 'Catálogo en línea para una marca de producto.' },
];

export const totalProgrammaticPages = services.length * industries.length * markets.length;

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}

export function getMarket(slug: string) {
  return markets.find((market) => market.slug === slug);
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function solutionPath(service: Service, market: Market, industry: Industry) {
  return `/soluciones/${service.slug}/${market.slug}/${industry.slug}`;
}
