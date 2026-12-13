import type { Producto } from './planes';

// Texto de venta de cada página /comprar/<producto>. El cliente lo lee antes de pagar.
export type Venta = {
  h1: string;
  gancho: string;
  problema: { h: string; p: string[] };
  bloques: { h: string; p: string[]; puntos?: [string, string][] }[];
  tecnologia?: { h: string; p: string; piezas: [string, string][] };
  llevas: string;
  cierre: { h: string; p: string };
  faq: [string, string][];
  muestras: string[];
};

export const ventas: Record<Producto['slug'], Venta> = {
  esencial: {
    h1: 'Una página web que explica, convence y te trae el mensaje',
    gancho: 'Diseño propio, código limpio y textos que venden, todo en una sola página larga que el cliente recorre con el dedo hasta tu WhatsApp.',
    problema: { h: 'Un cliente te da unos segundos', p: [
      'Abre tu página en el teléfono, mientras hace otra cosa. Mira la primera pantalla y se pregunta tres cosas: ¿esto es lo que busco?, ¿parece gente seria?, ¿cómo les escribo? Si no encuentra la respuesta enseguida, vuelve a Google y entra en la siguiente.',
      'La Página Esencial está construida alrededor de esas tres preguntas. No es una plantilla a la que le cambiamos el logo. Es una página pensada, diseñada y programada para lo que tú vendes.',
    ] },
    bloques: [
      { h: 'Diseño: que tu negocio se vea del tamaño que quiere tener', p: ['El diseño no es decoración. Es lo que le dice al cliente dónde mirar, qué es importante y en quién puede confiar. Elegimos tipografía, colores, espacios y fotos para que tu marca se sienta segura y tu oferta se entienda sin esfuerzo.'], puntos: [
        ['Primera pantalla con fuerza', 'Qué haces, para quién y qué gana el cliente. Lo más importante, sin tener que bajar.'],
        ['Jerarquía visual', 'Títulos, imágenes y botones ordenados para guiar la vista hasta el contacto.'],
        ['Tu identidad', 'Tu logo, tus colores y tus fotos. Nadie va a tener una página igual a la tuya.'],
      ] },
      { h: 'Experiencia del cliente: cada paso tiene un motivo', p: ['Diseñamos el recorrido completo, desde que la persona llega hasta que te escribe. Quitamos lo que cansa y ponemos cada respuesta justo donde aparece la duda.'], puntos: [
        ['Se lee de corrido', 'Textos cortos, en el orden en que una persona decide: qué es, qué gano, por qué tú y qué hago ahora.'],
        ['Pensada para el pulgar', 'Botones grandes, letra cómoda y nada que se mueva cuando vas a tocarlo.'],
        ['WhatsApp con el mensaje escrito', 'El cliente toca una vez y ya te está diciendo qué quiere. Tú solo contestas.'],
      ] },
    ],
    tecnologia: { h: 'Código: lo que no se ve y hace que funcione', p: 'Trabajamos con Next.js y con WordPress. Te recomendamos uno u otro según lo que necesites, y te explicamos por qué en palabras normales.', piezas: [
      ['Next.js y React', 'La página llega casi armada al teléfono, por eso abre rápido. Ideal si quieres velocidad y que pueda crecer.'],
      ['WordPress', 'La opción conocida si quieres publicar textos y fotos tú mismo sin tocar código.'],
      ['HTML semántico', 'Google y los asistentes de inteligencia artificial entienden qué ofreces, dónde estás y cómo contactarte.'],
      ['Imágenes optimizadas', 'Fotos que se ven nítidas y pesan poco. Tu cliente no gasta sus datos esperando.'],
      ['Certificado y formulario protegido', 'Conexión segura y filtro contra mensajes basura.'],
    ] },
    llevas: 'Todo esto queda terminado y probado en 4 días:',
    cierre: { h: 'Tu página puede estar trabajando esta misma semana', p: 'Empiezas con US$250. Los otros US$250 los pagas cuando la has visto terminada en tu teléfono.' },
    faq: [
      ['¿Una sola página no es muy poco?', 'Es una página larga con todas las secciones que necesita un negocio para vender. Para un servicio concreto suele funcionar mejor que cinco páginas medio vacías. Si más adelante necesitas otras, se añaden por US$100 cada una.'],
      ['¿WordPress o Next.js?', 'Si quieres editar tú mismo cada semana, WordPress. Si lo que más te importa es velocidad y crecer, Next.js. Lo decidimos contigo en la primera conversación.'],
      ['¿Quién escribe los textos?', 'Los trabajamos contigo. Nos cuentas tu negocio por WhatsApp, aunque sea con notas de voz, y lo convertimos en textos que venden.'],
    ],
    muestras: ['caribbean-buggy', 'party-boat'],
  },
  negocio: {
    h1: 'Una web completa para que cada cliente encuentre justo lo que busca',
    gancho: 'Arquitectura, diseño y desarrollo a medida: cada servicio con su propia página, su propio mensaje y su propia oportunidad de aparecer en Google.',
    problema: { h: 'Quien vende de todo en una sola pantalla no destaca en nada', p: [
      'Una persona que necesita una limpieza dental no quiere leer sobre ortodoncia. Quien busca una cena para veinte no quiere el menú del día. Cada cliente llega con una pregunta distinta y espera una página que hable solo de eso.',
      'La Página Negocio separa tu oferta en páginas con intención. Cada una recibe a un tipo de cliente, responde sus dudas y lo lleva a pedir la cita, reservar o hacer el pedido.',
    ] },
    bloques: [
      { h: 'Arquitectura: primero el plano, después la pintura', p: ['Antes de diseñar decidimos qué páginas necesitas, qué búsqueda responde cada una y cómo se conectan. Es como el plano de una casa: si está mal, da igual lo bonitas que sean las cortinas.'], puntos: [
        ['Una página, una intención', 'Cada servicio importante tiene su espacio, con su título, sus fotos y sus preguntas.'],
        ['Menú que no hace pensar', 'El cliente llega a lo que busca en uno o dos toques.'],
        ['Enlaces que ayudan', 'Las páginas se recomiendan entre sí, para la persona y para Google.'],
      ] },
      { h: 'Diseño y experiencia: un sistema, no pantallas sueltas', p: ['Creamos un lenguaje visual para tu marca: cómo son los títulos, las tarjetas, los botones y las fotos. Así toda la web se siente de la misma empresa y cada página nueva nace con calidad.'], puntos: [
        ['Catálogo o menú que provoca', 'Fotos grandes, precios claros y la información que el cliente suele preguntar.'],
        ['Citas, reservas o pedidos sin fricción', 'Formularios cortos que piden solo lo necesario y te llegan ordenados.'],
        ['Confianza a la vista', 'Horarios, mapa, equipo y trabajos hechos, donde el cliente los necesita para decidir.'],
      ] },
      { h: 'SEO desde el código: que te encuentren en tu zona', p: ['El posicionamiento no se añade al final. Títulos, direcciones, datos estructurados, velocidad y textos se trabajan desde el primer día, para que Google sepa qué haces, dónde y para quién.'] },
    ],
    tecnologia: { h: 'La tecnología se elige por tu negocio, no por moda', p: 'Desarrollamos con Next.js y con WordPress, y conectamos las herramientas que ya usas.', piezas: [
      ['Next.js, React y TypeScript', 'Código moderno, rápido y con menos errores. Tu web puede sumar funciones sin rehacerse.'],
      ['WordPress a medida', 'Panel conocido para quien publica seguido, con un diseño propio y sin cargarlo de complementos.'],
      ['Datos estructurados', 'Etiquetas que le explican a Google tus servicios, precios, horarios y ubicación.'],
      ['Formularios e integraciones', 'Pedidos y citas directos a tu WhatsApp o a tu correo, sin copiar y pegar.'],
      ['Analítica', 'Sabrás cuántos entran, qué página miran y cuántos te escriben.'],
    ] },
    llevas: 'En 7 días tienes una web lista para vender:',
    cierre: { h: 'Deja de explicar lo mismo veinte veces al día', p: 'Empiezas con US$400. Tu web atiende las preguntas, tú atiendes a los clientes. Los otros US$400, cuando esté terminada.' },
    faq: [
      ['¿Puedo tener más de 4 páginas?', 'Sí. Cada página adicional cuesta US$100 e incluye su texto, su diseño y su preparación para Google.'],
      ['Ya tengo una web posicionada, ¿la pierdo?', 'No. Antes de tocar nada revisamos qué páginas te traen visitas, conservamos sus direcciones y redirigimos las que cambien.'],
      ['¿Puedo cambiar precios yo mismo?', 'Con WordPress, sí. Si además quieres un panel propio, cobro y control de clientes, te conviene la Página Pro con CRM.'],
    ],
    muestras: ['santo-domingo', 'casa-de-campo'],
  },
  pro: {
    h1: 'Tu web vende, cobra y recuerda a cada cliente',
    gancho: 'Más que una página: un sistema con diseño a medida, pago con tarjeta, CRM, panel propio y automatizaciones, desarrollado alrededor de tu forma de trabajar.',
    problema: { h: '¿Cuántas ventas se te han ido por no contestar a tiempo?', p: [
      'Un mensaje que se quedó abajo en el chat. Un cliente que dijo «te aviso» y nadie volvió a escribirle. Una transferencia que nunca llegó. No se ven en ninguna cuenta, pero son dinero.',
      'La Página Pro une tu web con lo que pasa detrás. Cada persona que pregunta queda registrada, cada pago queda confirmado y cada seguimiento tiene fecha. El negocio deja de depender de tu memoria.',
    ] },
    bloques: [
      { h: 'Un CRM que tu equipo sí va a usar', p: ['No te entregamos un programa lleno de botones que nadie entiende. El panel muestra lo que necesitas: quién preguntó, qué quiere, cuánto vale, en qué paso está y a quién toca escribirle hoy.'], puntos: [
        ['Contactos y pedidos juntos', 'La historia de cada cliente en una sola ficha.'],
        ['Etapas de venta claras', 'Nuevo, contactado, propuesta, ganado. Ves el dinero que está por entrar.'],
        ['Tú mandas en el contenido', 'Cambias precios, productos y fotos desde el panel, sin esperar a un programador.'],
      ] },
      { h: 'Pagar tiene que ser la parte más fácil', p: ['Diseñamos el camino de compra para que nadie se pierda: precio final a la vista, pocos campos y una confirmación inmediata. El cliente paga con tarjeta en una página segura y tú recibes el aviso.'], puntos: [
        ['Cobro en línea', 'Pago completo o depósito, según trabaje tu negocio.'],
        ['Reservas con disponibilidad', 'El cliente elige fecha y no se vende dos veces lo mismo.'],
        ['Correos que salen solos', 'Confirmación, recordatorio y agradecimiento con tu marca.'],
      ] },
      { h: 'Dos idiomas, dos mercados', p: ['La versión en inglés no es una traducción automática. Cambia la forma de vender, porque un visitante de Miami y uno de Santo Domingo no preguntan lo mismo. Cada idioma tiene sus direcciones y su preparación para Google.'] },
    ],
    tecnologia: { h: 'Ingeniería de verdad, explicada en español', p: 'Es la misma clase de tecnología que usamos en nuestras plataformas de reservas. Si tu negocio ya vive en WordPress, también podemos construir sobre él.', piezas: [
      ['Next.js, React y TypeScript', 'Una aplicación web rápida y sólida, preparada para crecer contigo.'],
      ['Base de datos propia', 'Tus clientes y pedidos son tuyos, ordenados y con copia de seguridad.'],
      ['Stripe y otras pasarelas', 'Cobro seguro. Los datos de la tarjeta nunca pasan por tu web.'],
      ['APIs e integraciones', 'Conectamos WhatsApp, correo, calendario y las herramientas que ya usas.'],
      ['Permisos y seguridad', 'Cada persona de tu equipo ve lo que le corresponde.'],
      ['Medición de ventas', 'Sabes de dónde vino cada cliente y qué canal te deja dinero.'],
    ] },
    llevas: 'Tu sistema completo, en 7 días:',
    cierre: { h: 'Construye una vez. Vende todos los días.', p: 'Empiezas con US$1,000 y pagas los otros US$1,000 cuando lo hayas probado funcionando, con tus productos y tus precios.' },
    faq: [
      ['¿Puedo cobrar con tarjeta en mi país?', 'Depende de dónde esté registrada tu empresa y de tu banco. Lo revisamos contigo antes de que pagues, y te decimos qué pasarela te conviene.'],
      ['¿Necesito saber de computadoras?', 'No. Si usas WhatsApp, puedes usar el panel. Te enseñamos en una videollamada cuando lo entregamos.'],
      ['¿Y si mi negocio necesita algo especial?', 'Cuéntanoslo antes de empezar. Desarrollamos funciones a medida y te damos el precio cerrado, sin sorpresas a mitad de camino.'],
    ],
    muestras: ['funjet-operador', 'proactivitis'],
  },
  auditoria: {
    h1: 'Descubre por qué tu página recibe visitas y no vende',
    gancho: 'Revisamos tu web por dentro y por fuera: código, velocidad, Google, diseño y experiencia del cliente. En 2 días sabes qué falla y qué arreglar primero.',
    problema: { h: 'Tu web no te avisa cuando pierde un cliente', p: [
      'Nadie te escribe para decirte «me fui porque el botón no funcionaba en mi teléfono» o «no encontré el precio». Simplemente se van. Tú ves que no vende y empiezas a probar cosas: otro color, otro anuncio, otro programador.',
      'La auditoría cambia las suposiciones por hechos. Recorremos tu página como un cliente, como Google y como un programador, y te decimos exactamente dónde se rompe.',
    ] },
    bloques: [
      { h: 'La revisamos con tres pares de ojos', p: ['Un problema de ventas casi nunca tiene una sola causa. Por eso miramos las tres a la vez.'], puntos: [
        ['Como tu cliente', 'Entramos desde un teléfono, buscamos un precio, llenamos el formulario y llegamos hasta el punto de compra. Apuntamos cada duda y cada tropiezo.'],
        ['Como Google', 'Qué páginas conoce, cuáles ignora, qué títulos se repiten y qué le impide entender lo que vendes.'],
        ['Como un programador', 'Código, peso de las imágenes, errores, enlaces rotos y seguridad básica. En WordPress, también versiones y complementos que frenan la web.'],
      ] },
      { h: 'Un informe para actuar, no para guardar', p: ['No vas a recibir cien páginas sacadas de una herramienta automática. Cada hallazgo viene con una captura, una explicación en español claro y lo que hay que hacer. Van en orden: primero lo que más dinero te está costando.', 'El informe es tuyo. Puedes dárselo a tu programador, arreglarlo tú o pedirnos que lo hagamos.'] },
    ],
    llevas: 'En 2 días recibes:',
    cierre: { h: 'Arregla lo que importa antes de gastar en lo que no', p: 'US$50, pago único. A veces evita una web nueva que no hacía falta. Otras veces confirma que sí, y te dice por qué.' },
    faq: [
      ['¿Revisan páginas hechas en WordPress, Wix o Shopify?', 'Sí. También las hechas a medida. Nos basta con la dirección para empezar.'],
      ['¿Necesitan mis contraseñas?', 'No. Trabajamos con lo que ve cualquier visitante. Si quieres que miremos tus datos de Google, nos invitas como lector.'],
      ['¿Incluye los arreglos?', 'Incluye la revisión y las instrucciones. Si quieres que los hagamos nosotros, te damos el precio aparte.'],
    ],
    muestras: [],
  },
  asesoria: {
    h1: 'Una hora para saber cómo conseguir más clientes',
    gancho: 'Reunión digital cara a cara para revisar tu negocio, tu oferta y tu presencia en internet. Sales con prioridades claras, no con una lista de palabras en inglés.',
    problema: { h: 'Todos te dicen algo distinto', p: [
      'Uno dice que hagas videos. Otro, que pagues anuncios. Tu primo, que necesitas una aplicación. Mientras tanto gastas tiempo y dinero en cosas sueltas que no se conectan.',
      'En esta reunión paramos y miramos el cuadro completo: qué vendes, a quién, cuánto ganas con cada cliente y por dónde te llegan hoy. Con eso se ve qué mover primero.',
    ] },
    bloques: [
      { h: 'Hablamos de negocio, no solo de marketing', p: ['Nosotros también vendemos por internet, todos los días. Te hablamos desde lo que hemos probado con nuestras propias páginas, incluido lo que no funcionó.'], puntos: [
        ['Tu oferta', 'Si se entiende, si el precio tiene sentido y qué te hace distinto del de al lado.'],
        ['Tu cliente', 'Dónde busca, qué le preocupa y qué necesita ver para decidirse.'],
        ['Tu camino de venta', 'Qué pasa desde que alguien te encuentra hasta que paga, y en qué punto se enfría.'],
        ['Tu web y tus redes', 'Las abrimos en pantalla durante la reunión y te decimos qué cambiaríamos.'],
      ] },
      { h: 'Te llevas un plan que puedes empezar mañana', p: ['Después de la videollamada recibes un resumen por escrito con los pasos en orden, quién puede hacer cada uno y qué dejar para más adelante. Si algo de lo que pensabas pagar no te conviene, te lo diremos.'] },
    ],
    llevas: 'Tu reunión incluye:',
    cierre: { h: 'Una buena decisión vale más que seis meses probando', p: 'US$50 por una hora completa. Puedes venir con tu socio o con tu equipo por el mismo precio.' },
    faq: [
      ['¿Cómo elijo la hora?', 'Después de pagar nos escribes por WhatsApp el día y la hora que te convienen, y te enviamos el enlace de la videollamada.'],
      ['¿Y si todavía no tengo negocio?', 'También sirve. Es el mejor momento para ordenar la idea antes de gastar.'],
      ['¿Puedo cambiar la fecha?', 'Sí, hasta 24 horas antes. Con ese mismo plazo puedes cancelar y te devolvemos el dinero.'],
    ],
    muestras: [],
  },
};
