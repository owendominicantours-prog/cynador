import type { Producto } from './planes';

// Servicios de la web anterior de Cynador. Sus direcciones siguen en Google: no cambiar los slug.
export type ServicioAgencia = {
  slug: string;
  nombre: string;
  titulo: string;
  h1: string;
  gancho: string;
  texto: string[];
  incluye: string[];
  cuando: string[];
  faq: [string, string][];
  producto?: Producto['slug'];
};

export const serviciosAgencia: ServicioAgencia[] = [
  {
    slug: 'agencia-de-desarrollo-web', nombre: 'Agencia de desarrollo web', producto: 'negocio',
    titulo: 'Agencia de desarrollo web en República Dominicana',
    h1: 'Agencia de desarrollo web: no quieres una página, quieres vender más',
    gancho: 'Creamos páginas corporativas y tiendas en línea rápidas, claras y pensadas para que el visitante termine escribiéndote o comprando.',
    texto: [
      'Cuando alguien cambia de web o hace una desde cero, lo que busca es vender más. Por eso empezamos por tu cliente: qué busca, qué duda tiene y qué necesita ver para decidirse. El diseño viene después y trabaja para eso.',
      'Programamos tu página para que abra rápido en un teléfono con mala señal, que es donde muchos clientes te van a conocer. Cada sección tiene una tarea: explicar, dar confianza o llevar al siguiente paso.',
      'Conocemos el otro lado del mostrador. Nuestras propias páginas venden excursiones y traslados en República Dominicana, así que sabemos lo que pasa cuando un botón no se ve o un precio no aparece.',
    ],
    incluye: ['Diseño a la medida de tu marca', 'Versión para teléfono, tableta y computadora', 'Textos ordenados para vender', 'WhatsApp, formularios y mapa', 'Base técnica para Google', 'Medición de visitas y contactos'],
    cuando: ['Tu negocio todavía no tiene página', 'La que tienes no te trae clientes', 'Pagas anuncios y la gente entra y se va'],
    faq: [['¿Cuánto cuesta desarrollar una página web?', 'Desde US$500 por una página completa en una sola pantalla larga. Si necesitas varias páginas, catálogo, cobro o CRM, los planes son de US$800 y US$2,000.'], ['¿La página queda a mi nombre?', 'Sí. Cuando terminas de pagarla es tuya, y el dominio se registra a tu nombre.']],
  },
  {
    slug: 'agencia-seo', nombre: 'Agencia SEO', producto: 'auditoria',
    titulo: 'Agencia SEO en República Dominicana',
    h1: 'Agencia SEO: que te encuentren cuando buscan lo que vendes',
    gancho: 'SEO técnico y estratégico para que tu negocio aparezca en Google delante de personas que ya quieren comprar.',
    texto: [
      'Quien busca «dentista en Bávaro» o «taller cerca de mí» ya tiene la necesidad. No hay que convencerlo de que necesita algo: hay que estar ahí. Eso es el SEO, y por eso suele traer contactos más decididos que una publicación en redes.',
      'Trabajamos en tres frentes: que Google pueda leer tu página sin tropiezos, que cada servicio tenga el texto que tus clientes buscan y que otras páginas hablen de ti. Si falla uno, los otros dos rinden menos.',
      'El SEO toma tiempo. Te decimos desde el principio qué se puede esperar en tu caso y qué vamos a medir. No prometemos el primer puesto, porque ese lo decide Google.',
    ],
    incluye: ['Revisión técnica completa', 'Búsquedas que hacen tus clientes', 'Arreglo de títulos, textos y enlaces internos', 'Páginas nuevas para cada servicio', 'Ficha de Google Maps', 'Informe de posiciones y contactos'],
    cuando: ['Solo te encuentran si escriben el nombre de tu empresa', 'Dependes de pagar anuncios todos los meses', 'Perdiste visitas y no sabes por qué'],
    faq: [['¿En cuánto tiempo se ven resultados?', 'Los arreglos técnicos pueden notarse en semanas. Ganar posiciones en búsquedas con competencia suele tomar varios meses.'], ['¿Por dónde empiezo?', 'Por la auditoría de US$50. Con ella sabemos qué necesita tu página y te damos un precio exacto, sin vender trabajo que no hace falta.']],
  },
  {
    slug: 'consultoria-seo', nombre: 'Consultoría SEO', producto: 'asesoria',
    titulo: 'Consultoría SEO para empresas',
    h1: 'Consultoría SEO para aumentar tus ventas',
    gancho: 'Planeamos contigo una estrategia de Google basada en tu negocio, para que tú o tu equipo sepan exactamente qué hacer.',
    texto: [
      'No todas las empresas necesitan que otro haga el trabajo. A veces ya tienes programador, redactor o alguien que lleva la web, y lo que falta es dirección: qué hacer primero, qué dejar y cómo saber si está funcionando.',
      'En la consultoría revisamos tu página en vivo, miramos las búsquedas que te interesan y salimos con una lista de tareas en orden. Te la explicamos en palabras normales para que puedas llevarla a la práctica al día siguiente.',
    ],
    incluye: ['Videollamada de 1 hora', 'Revisión de tu página en pantalla', 'Búsquedas donde tienes oportunidad', 'Tareas en orden de importancia', 'Resumen por escrito'],
    cuando: ['Tienes equipo, pero falta un plan', 'Te dieron un presupuesto de SEO y quieres otra opinión', 'Vas a cambiar de web y no quieres perder tus posiciones'],
    faq: [['¿Cuánto cuesta la consultoría SEO?', 'La reunión de 1 hora cuesta US$50. Si después quieres acompañamiento mensual, te damos un precio según el trabajo.'], ['¿Necesito saber de SEO?', 'No. Traes tu negocio y tus dudas, y nosotros traducimos la parte técnica.']],
  },
  {
    slug: 'diagnostico-seo-gratuito', nombre: 'Diagnóstico SEO', producto: 'auditoria',
    titulo: 'Diagnóstico SEO de tu página web',
    h1: 'Diagnóstico SEO: descubre cómo te ve Google',
    gancho: 'Si tu negocio está estancado y tu competencia aparece en todas partes, aquí averiguas por qué.',
    texto: [
      'Probaste consejos de internet, herramientas o servicios que no dieron resultado. Es normal: sin diagnóstico se arregla lo que se ve, no lo que falla. Puede ser una página que Google ni siquiera conoce, un título repetido o un teléfono donde el botón no funciona.',
      'Miramos tu web como la ve Google y como la ve un cliente. Después te entregamos la lista de problemas y qué hacer con cada uno, empezando por lo que más te conviene.',
    ],
    incluye: ['Páginas que Google conoce y las que ignora', 'Títulos y textos repetidos o vacíos', 'Velocidad y fallos en el teléfono', 'Enlaces rotos y errores', 'Lista de arreglos en orden'],
    cuando: ['Tus visitas bajaron', 'Recibes visitas que no compran', 'Cambiaste de web y desapareciste'],
    faq: [['¿Cuánto cuesta el diagnóstico?', 'US$50, pago único. Recibes el informe completo en 2 días.'], ['¿Me obliga a contratar algo más?', 'No. El informe es tuyo y se lo puedes dar a cualquier programador.']],
  },
  {
    slug: 'agencia-de-e-commerce', nombre: 'Agencia de e-commerce', producto: 'pro',
    titulo: 'Agencia de e-commerce y tiendas online',
    h1: 'Agencia e-commerce: no quieres una tienda online, quieres vender más',
    gancho: 'Diseñamos tiendas en línea atractivas y fáciles de usar, con un solo objetivo: que el cliente llegue hasta el pago.',
    texto: [
      'Una tienda puede ser bonita y no vender. Se pierde dinero en detalles: fotos pequeñas, un envío que aparece al final, un formulario que pide demasiado. Revisamos ese camino paso a paso y quitamos lo que estorba.',
      'Tú controlas tus productos, precios y fotos desde un panel. Los pedidos llegan ordenados, el cliente recibe su confirmación y tú sabes qué se vendió y qué quedó a medias.',
    ],
    incluye: ['Catálogo con categorías y búsqueda', 'Pago con tarjeta', 'Panel para productos y precios', 'Correos de confirmación', 'Reglas de envío y devolución', 'Medición de ventas'],
    cuando: ['Vendes por Instagram y te cansa contestar lo mismo', 'Quieres cobrar sin perseguir transferencias', 'Tu tienda tiene visitas y pocos pedidos'],
    faq: [['¿Cuánto cuesta una tienda en línea?', 'La Página Pro con CRM cuesta US$2,000 e incluye catálogo, cobro con tarjeta y panel. Para catálogos muy grandes te damos un precio a medida.'], ['¿Puedo cobrar con tarjeta desde República Dominicana?', 'Sí. La forma de cobro depende de dónde está registrada tu empresa y de tu banco. Lo revisamos contigo antes de empezar.']],
  },
  {
    slug: 'seo-para-e-commerce', nombre: 'SEO para e-commerce', producto: 'auditoria',
    titulo: 'SEO para e-commerce y tiendas online',
    h1: 'SEO para e-commerce: posiciona tu tienda online en Google',
    gancho: 'Haz que tus productos aparezcan cuando alguien los busca, y no solo cuando pagas por anunciarlos.',
    texto: [
      'Cada producto es una oportunidad de salir en Google, pero la mayoría de las tiendas la desperdician: descripciones copiadas del fabricante, categorías sin texto y filtros que crean cientos de páginas iguales.',
      'Ordenamos tu catálogo para que Google sepa qué página mostrar en cada búsqueda. Trabajamos primero las categorías y los productos que más dinero te dejan.',
    ],
    incluye: ['Orden de categorías y filtros', 'Textos propios para lo que más vendes', 'Datos de producto, precio y disponibilidad para Google', 'Velocidad de la tienda', 'Medición de ventas que llegan de Google'],
    cuando: ['Tus productos no aparecen ni buscando el nombre exacto', 'Gastas en anuncios todo lo que ganas', 'Tienes muchas páginas y pocas visitas'],
    faq: [['¿Con qué plataformas trabajan?', 'Con tiendas hechas a medida y con las plataformas más usadas. Dinos cuál tienes y te confirmamos antes de que pagues.'], ['¿Cuánto cuesta?', 'Empezamos con la auditoría de US$50 y, con el informe, te damos el precio según el tamaño de tu catálogo.']],
  },
  {
    slug: 'seo-para-hoteles', nombre: 'SEO para hoteles', producto: 'auditoria',
    titulo: 'SEO para hoteles y agencias de viajes',
    h1: 'SEO para hoteles: posiciona tu alojamiento y aumenta tus reservas directas',
    gancho: 'Especialistas en turismo: hoteles, alojamientos y agencias de viajes que quieren depender menos de las plataformas.',
    texto: [
      'Cada reserva que entra por una plataforma deja una comisión por el camino. Una reserva directa deja ese dinero en tu hotel y, además, los datos del huésped para invitarlo a volver.',
      'El viajero busca por zona, por fecha y por plan: «hotel con playa en Las Terrenas», «dónde quedarse cerca del aeropuerto». Creamos páginas que responden a esas preguntas y llevan a la reserva.',
      'De esto sabemos por experiencia propia. Detrás de Cynador hay páginas de excursiones y traslados que trabajan todos los días con viajeros que llegan a República Dominicana.',
    ],
    incluye: ['Páginas por tipo de habitación y por zona', 'Textos en español e inglés', 'Ficha de Google y mapa', 'Camino a la reserva directa', 'Guías de la zona que atraen viajeros'],
    cuando: ['La mayoría de tus reservas paga comisión', 'Tu hotel no sale ni por su zona', 'Tu web no deja reservar desde el teléfono'],
    faq: [['¿Sirve para un alojamiento pequeño?', 'Sí. Un alojamiento pequeño suele tener más fácil destacar en búsquedas concretas de su zona.'], ['¿Hacen también la página del hotel?', 'Sí. Si hace falta, la hacemos con reservas y pago desde US$2,000.']],
  },
  {
    slug: 'geo-seo', nombre: 'Geo SEO y Google Maps', producto: 'auditoria',
    titulo: 'Geo SEO y fichas de Google Maps',
    h1: 'Geo SEO: haz que te encuentren en tu zona',
    gancho: 'Optimizamos tu ficha de Google Maps y tu página para que aparezcas cuando alguien busca cerca de ti.',
    texto: [
      'Cuando alguien busca un servicio en su zona, Google enseña primero el mapa. Si tu ficha está incompleta, con un teléfono viejo o sin fotos, ese cliente llama al de al lado.',
      'Dejamos tu ficha completa y coherente con tu página: categoría correcta, horarios, fotos reales, servicios y preguntas. También te enseñamos a pedir reseñas a tus clientes de verdad, sin comprarlas ni inventarlas.',
    ],
    incluye: ['Ficha de Google completa', 'Categorías y servicios correctos', 'Página por cada zona que atiendes', 'Mismos datos en todos los sitios', 'Forma sencilla de pedir reseñas'],
    cuando: ['Tienes local o atiendes a domicilio', 'Tu competencia sale en el mapa y tú no', 'Cambiaste de dirección o de teléfono'],
    faq: [['¿Puedo aparecer en varias ciudades?', 'En el mapa, donde tengas presencia real. En Google, con una página útil para cada zona que atiendes.'], ['¿Cuánto cuesta?', 'La auditoría de US$50 incluye la revisión de tu ficha. Con ella te damos el precio de los arreglos.']],
  },
  {
    slug: 'linkbuilding', nombre: 'Linkbuilding', producto: 'auditoria',
    titulo: 'Linkbuilding: estrategias de enlaces',
    h1: 'Linkbuilding: consigue enlaces que funcionan',
    gancho: 'Un enlace desde una página seria es una recomendación. Google las cuenta, y tus clientes también.',
    texto: [
      'No se trata de tener muchos enlaces, sino de que tengan sentido: prensa local, directorios de tu sector, proveedores, asociaciones y blogs que tu cliente sí lee. Cien enlaces de páginas vacías pueden hacerte daño.',
      'Primero creamos algo que merezca ser enlazado, como una guía, un dato propio o un recurso útil. Después lo presentamos a las páginas adecuadas. Es un trabajo más lento y mucho más seguro.',
    ],
    incluye: ['Revisión de los enlaces que ya tienes', 'Lista de páginas que pueden enlazarte', 'Contenido que vale la pena enlazar', 'Contacto con medios y sitios del sector', 'Seguimiento de enlaces conseguidos'],
    cuando: ['Tu página está bien hecha y no sube', 'Tu competencia tiene más menciones', 'Compraste enlaces y te preocupa el resultado'],
    faq: [['¿Venden paquetes de enlaces?', 'No. Los paquetes de enlaces comprados van contra las normas de Google y ponen en riesgo tu web.'], ['¿Cuánto cuesta?', 'Depende de tu sector. Empezamos con la auditoría de US$50 para ver si los enlaces son de verdad lo que te falta.']],
  },
  {
    slug: 'landing-pages', nombre: 'Landing pages', producto: 'esencial',
    titulo: 'Landing pages que venden, desde US$500',
    h1: 'Landing pages: lleva a tus usuarios al sitio indicado',
    gancho: 'Una sola página, una sola oferta y un solo botón. Ideal para anuncios, lanzamientos y servicios concretos.',
    texto: [
      'Si pagas un anuncio de un producto y mandas a la gente a tu portada, la obligas a buscar. Muchos no buscan: se van. Una landing page continúa la conversación del anuncio y responde a lo que la persona quería saber.',
      'La escribimos en el orden en que decide un cliente: qué es, qué gano, por qué confiar, cuánto cuesta y qué hago ahora. Medimos cuántos llegan y cuántos te escriben, para que sepas si el anuncio paga.',
    ],
    incluye: ['Página completa con tu oferta', 'Textos escritos para vender', 'Botón de WhatsApp y formulario', 'Carga rápida en el teléfono', 'Medición de contactos'],
    cuando: ['Vas a pagar anuncios', 'Lanzas un producto o un evento', 'Quieres vender un servicio en concreto'],
    faq: [['¿Cuánto cuesta una landing page?', 'US$500: pagas US$250 para empezar y US$250 cuando está terminada. Entrega en 4 días.'], ['¿Puedo tener varias?', 'Sí. Es buena idea hacer una por cada producto o campaña importante.']],
  },
  {
    slug: 'rediseno-de-websites', nombre: 'Rediseño de websites', producto: 'negocio',
    titulo: 'Rediseño de websites sin perder SEO',
    h1: 'Rediseño de websites sin perder lo que ya ganaste en Google',
    gancho: 'Renovamos tu página para que se vea actual y venda mejor, cuidando las direcciones y los textos que ya están posicionados.',
    texto: [
      'Un rediseño mal hecho puede borrar años de trabajo: cambian las direcciones, desaparecen textos y Google deja de encontrarte. Por eso empezamos con un inventario de lo que hoy te trae visitas.',
      'Conservamos esas páginas, redirigimos las que cambien y mejoramos el resto. Tu cliente ve una web nueva; Google sigue viendo el mismo sitio de confianza.',
    ],
    incluye: ['Inventario de páginas y posiciones', 'Diseño nuevo con tu marca', 'Direcciones conservadas o redirigidas', 'Textos mejorados', 'Comprobación después de publicar'],
    cuando: ['Tu página se ve vieja', 'No se lee bien en el teléfono', 'Ya no refleja lo que vendes'],
    faq: [['¿Cuánto cuesta rediseñar mi página?', 'Desde US$500, según la cantidad de páginas. Si tienes muchas, te damos un precio a medida.'], ['¿Mi página deja de funcionar mientras tanto?', 'No. La actual sigue en línea hasta que la nueva está probada y aprobada por ti.']],
  },
  {
    slug: 'diseno-de-experiencia-ux', nombre: 'Diseño de experiencia de usuario (UX)',
    titulo: 'Diseño de experiencia de usuario (UX)',
    h1: 'Diseño de experiencia de usuario: diseñamos conexiones',
    gancho: 'Hacemos que usar tu página o tu aplicación sea tan sencillo que nadie tenga que preguntar cómo se hace.',
    texto: [
      'Si un cliente no encuentra el precio, no pregunta: cierra. La experiencia de usuario consiste en encontrar esos momentos y resolverlos antes de que te cuesten una venta.',
      'Observamos cómo se mueve la gente por tu página, dibujamos un camino más corto y lo probamos antes de programarlo. Cambiar un dibujo es barato; cambiar un sistema terminado, no.',
    ],
    incluye: ['Análisis del recorrido actual', 'Puntos donde se van los clientes', 'Bocetos de las pantallas', 'Prototipo que se puede probar', 'Recomendaciones para tu programador'],
    cuando: ['Tus clientes llaman para preguntar cómo comprar', 'Vas a crear una aplicación', 'Mucha gente empieza y poca termina'],
    faq: [['¿Lo hacen para páginas que no construyeron ustedes?', 'Sí. Te entregamos las pantallas y las indicaciones para que las aplique tu equipo.'], ['¿Cuánto cuesta?', 'Depende de cuántas pantallas sean. Cuéntanos qué tienes y te enviamos el precio.']],
  },
  {
    slug: 'diseno-de-identidad', nombre: 'Diseño de identidad corporativa',
    titulo: 'Diseño de identidad corporativa',
    h1: 'Diseño de identidad corporativa: la personalidad de tu marca',
    gancho: 'Logo, colores y tipografía que hacen que tu negocio se reconozca en una tarjeta, en un letrero y en un teléfono.',
    texto: [
      'La gente decide si confía en un negocio en segundos, muchas veces por cómo se ve. Una identidad clara te ayuda a cobrar lo que vales y a que te recuerden después.',
      'Empezamos por lo que tu marca quiere decir y a quién. De ahí sale el logo y todo lo que lo acompaña, en archivos listos para imprenta, redes y página web.',
    ],
    incluye: ['Logo en todos los formatos', 'Colores y tipografías', 'Versiones para fondo claro y oscuro', 'Guía de uso sencilla', 'Aplicación en redes y papelería'],
    cuando: ['Abres un negocio nuevo', 'Tu logo no se lee en pequeño', 'Cada cosa que publicas parece de otra empresa'],
    faq: [['¿Se puede hacer junto con la página web?', 'Sí, y conviene: la página nace ya con la identidad nueva.'], ['¿Cuánto cuesta?', 'Depende de lo que necesites. Escríbenos y te damos un precio cerrado.']],
  },
  {
    slug: 'identidad-digital', nombre: 'Identidad digital', producto: 'asesoria',
    titulo: 'Identidad digital para personas y empresas',
    h1: 'Identidad digital: qué encuentran cuando buscan tu nombre',
    gancho: 'Ordenamos lo que internet dice de ti o de tu empresa para que la primera impresión juegue a tu favor.',
    texto: [
      'Antes de llamarte, muchos clientes escriben tu nombre en Google. Si encuentran perfiles abandonados, datos viejos o nada, dudan. Si encuentran una presencia clara, llegan convencidos.',
      'Revisamos tus perfiles, tu página y tus fichas, corregimos lo que se contradice y creamos lo que falta. Sirve para empresas y para profesionales que viven de su nombre.',
    ],
    incluye: ['Revisión de lo que aparece en Google', 'Perfiles con los mismos datos', 'Biografía y fotos adecuadas', 'Página personal o de empresa', 'Plan para mantenerla al día'],
    cuando: ['Eres médico, abogado, consultor o artista', 'Tus datos viejos siguen en internet', 'Otro negocio se llama parecido'],
    faq: [['¿Pueden borrar algo de internet?', 'Podemos pedir correcciones y crear contenido correcto. Quitar algo publicado por otros depende de quien lo publicó.'], ['¿Por dónde empezamos?', 'Por una asesoría de 1 hora (US$50), donde vemos juntos qué aparece y qué conviene hacer.']],
  },
  {
    slug: 'agencia-de-copywriting', nombre: 'Agencia de copywriting',
    titulo: 'Agencia de copywriting: textos que venden',
    h1: 'Agencia de copywriting: vende como si tuvieras rebajas, sin tenerlas',
    gancho: 'Una cosa son los textos que informan y otra los textos que posicionan y venden. Escribimos los segundos.',
    texto: [
      'Tu página puede ser hermosa y decir cosas que no le importan a nadie. «Somos una empresa líder» no vende. «Te lo entregamos mañana en tu puerta» sí.',
      'Hablamos contigo, leemos lo que preguntan tus clientes y lo convertimos en textos claros, con tu forma de hablar. Cada uno lleva a una acción: escribir, reservar o comprar.',
    ],
    incluye: ['Textos para tu página web', 'Descripciones de productos', 'Correos y mensajes de WhatsApp', 'Anuncios', 'Títulos para Google'],
    cuando: ['No sabes qué poner en tu página', 'Copiaste textos de otra empresa', 'Te leen y no te escriben'],
    faq: [['¿Los textos están incluidos en las páginas web?', 'Te ayudamos a ordenar y mejorar los textos de tu plan. Si hay que escribir mucho contenido desde cero, te decimos el precio antes.'], ['¿Escriben en inglés?', 'Sí, en español e inglés.']],
  },
  {
    slug: 'agencia-de-marketing-de-contenidos', nombre: 'Agencia de marketing de contenidos',
    titulo: 'Agencia de marketing de contenidos',
    h1: 'Agencia de marketing de contenidos: el mensaje correcto para cada cliente',
    gancho: 'Guías, artículos y páginas que responden a lo que tu cliente pregunta y lo acercan a comprarte.',
    texto: [
      'Escribir lo hace cualquiera. Escribir algo que aparece en Google, que se lee hasta el final y que termina en un contacto es otra cosa. La diferencia está en elegir bien los temas.',
      'Partimos de preguntas reales: las que te hacen por WhatsApp, las que se buscan en Google y las que frenan una venta. Cada contenido responde una y enlaza con el servicio que la resuelve.',
    ],
    incluye: ['Lista de temas con búsquedas reales', 'Calendario de publicación', 'Artículos y guías', 'Enlaces a tus servicios', 'Medición de visitas y contactos'],
    cuando: ['Tu blog está abandonado', 'Contestas lo mismo veinte veces al día', 'Tu producto necesita explicación'],
    faq: [['¿Cuántos artículos hacen falta?', 'Menos de los que crees. Diez buenos rinden más que cien parecidos.'], ['¿Cuánto cuesta?', 'Según la cantidad y el tema. Te enviamos una propuesta después de conocer tu negocio.']],
  },
  {
    slug: 'agencia-de-email-marketing', nombre: 'Agencia de email marketing',
    titulo: 'Agencia de email marketing',
    h1: 'Agencia de email marketing: véndele otra vez a quien ya te compró',
    gancho: 'Correos que se abren, se leen y traen ventas, enviados a personas que sí quieren recibirlos.',
    texto: [
      'Conseguir un cliente nuevo cuesta. El que ya te compró te conoce, y muchas veces solo necesita un recordatorio a tiempo. Con el correo esa lista es tuya y no depende de lo que decida una red social.',
      'Preparamos los correos que trabajan solos: bienvenida, carrito abandonado, agradecimiento y regreso. También las campañas de fechas especiales, con permiso del cliente y opción de darse de baja.',
    ],
    incluye: ['Orden y limpieza de tu lista', 'Diseño de correos con tu marca', 'Correos automáticos', 'Campañas por temporada', 'Informe de aperturas y ventas'],
    cuando: ['Tienes correos de clientes y no los usas', 'Vendes algo que se compra más de una vez', 'Mucha gente deja el pedido a medias'],
    faq: [['¿Pueden escribir a listas compradas?', 'No. Además de molestar, daña la reputación de tu correo y tus mensajes acaban en la carpeta de basura.'], ['¿Está incluido en algún plan?', 'La Página Pro con CRM incluye correos automáticos a tus clientes.']],
  },
  {
    slug: 'embudos-de-ventas', nombre: 'Embudos de ventas', producto: 'pro',
    titulo: 'Embudos de ventas para tu negocio',
    h1: 'Embudos de ventas: del primer clic al pago',
    gancho: 'Diseñamos el recorrido completo para que un desconocido se convierta en cliente sin que tengas que perseguirlo.',
    texto: [
      'Un embudo no es una página ni un truco. Es decidir qué ve la persona primero, qué le ofreces después y qué pasa si no compra hoy. La clave está en la estrategia, no en la herramienta.',
      'Unimos anuncio, página, WhatsApp y correo para que se hablen entre sí. El CRM te dice en qué paso está cada persona y a quién conviene escribirle hoy.',
    ],
    incluye: ['Mapa del recorrido de tu cliente', 'Página de entrada', 'Seguimiento por correo', 'CRM con cada contacto', 'Medición paso a paso'],
    cuando: ['Recibes muchos mensajes y cierras pocos', 'Se te olvida dar seguimiento', 'Vendes algo que se piensa antes de comprar'],
    faq: [['¿Funciona para negocios pequeños?', 'Sí. Muchas veces basta una página, un mensaje de seguimiento y un orden claro.'], ['¿Cuánto cuesta?', 'La base es la Página Pro con CRM, de US$2,000. Si tu recorrido es más sencillo, te recomendamos algo más barato.']],
  },
  {
    slug: 'estrategias-de-comunicacion', nombre: 'Estrategias de comunicación', producto: 'asesoria',
    titulo: 'Estrategias de comunicación digital',
    h1: 'Estrategias de comunicación: ¿la tuya da el resultado que esperas?',
    gancho: 'Definimos qué decir, a quién, por qué canal y cada cuánto, para dejar de publicar por publicar.',
    texto: [
      'Muchas empresas publican todos los días y no saben para qué. La estrategia empieza al revés: qué quieres vender, quién lo compra y qué necesita oír esa persona para confiar en ti.',
      'Con eso elegimos dos o tres mensajes y los canales donde está tu cliente. Menos ruido, más constancia y una forma clara de saber si funciona.',
    ],
    incluye: ['Definición de tu cliente', 'Mensajes principales', 'Canales y frecuencia', 'Plan de tres meses', 'Indicadores para medir'],
    cuando: ['Publicas mucho y vendes igual', 'Cada quien en tu empresa dice una cosa', 'Vas a lanzar algo nuevo'],
    faq: [['¿Cómo empezamos?', 'Con una asesoría de 1 hora por US$50. Sales con prioridades claras y un resumen por escrito.'], ['¿También la ejecutan?', 'Sí. Si quieres que hagamos el trabajo, te damos un precio a medida.']],
  },
  {
    slug: 'promociones-online', nombre: 'Promociones online', producto: 'esencial',
    titulo: 'Promociones online para negocios',
    h1: 'Promociones online: lleva la oferta a donde está tu cliente',
    gancho: 'Creamos la página, los textos y la medición de tu promoción para que sepas cuánto vendió.',
    texto: [
      'Una promoción funciona cuando se entiende en tres segundos: qué es, cuánto ahorro y hasta cuándo. Si hay que leer dos veces, se pierde.',
      'Preparamos una página solo para esa oferta, con fecha real, condiciones claras y un botón que lleva directo a comprar o a escribirte. Sin relojes falsos ni rebajas inventadas.',
    ],
    incluye: ['Página de la promoción', 'Textos y condiciones', 'Imágenes para redes', 'Botón de compra o WhatsApp', 'Resultado en números'],
    cuando: ['Llega una temporada alta', 'Quieres mover inventario', 'Abres un local o un servicio nuevo'],
    faq: [['¿En cuánto tiempo está lista?', 'En 4 días desde que tenemos la oferta, las fotos y el primer pago.'], ['¿Manejan los anuncios?', 'Podemos prepararlos contigo. El presupuesto del anuncio lo pagas tú directamente a la plataforma.']],
  },
  {
    slug: 'social-media', nombre: 'Social media',
    titulo: 'Social media: estrategia y gestión de redes',
    h1: 'Social media: estrategia y gestión de tu marca en redes',
    gancho: 'Redes sociales que llevan a tu WhatsApp o a tu página, no solo a un «me gusta».',
    texto: [
      'Los seguidores no pagan la renta. Las redes sirven cuando acercan a alguien a comprar: enseñan el producto en uso, responden dudas y dejan claro cómo pedirlo.',
      'Trabajamos con un plan mensual hecho para tu negocio, con fotos y videos tuyos. Todo conduce a un lugar donde se pueda cerrar la venta.',
    ],
    incluye: ['Plan mensual de publicaciones', 'Textos y diseño', 'Perfil y enlaces ordenados', 'Respuestas a preguntas frecuentes', 'Informe del mes'],
    cuando: ['Tus redes están abandonadas', 'Tienes seguidores y pocas ventas', 'No tienes tiempo para publicar'],
    faq: [['¿Cuánto cuesta al mes?', 'Depende de cuántas redes y publicaciones necesites. Te damos el precio antes de empezar.'], ['¿Necesito página web si tengo Instagram?', 'Te conviene. En Instagram compites con todo lo que pasa alrededor. En tu página el cliente solo te ve a ti, y Google también puede encontrarla.']],
  },
  {
    slug: 'reportes-de-campanas', nombre: 'Reportes de campañas', producto: 'auditoria',
    titulo: 'Reportes de campañas y retorno de inversión',
    h1: 'Reportes de campañas: mide el retorno de tu inversión',
    gancho: 'Sabrás cuánto gastaste, cuántos clientes llegaron y qué anuncio conviene apagar.',
    texto: [
      'Un informe lleno de impresiones y alcance no ayuda a decidir. Lo que necesitas saber es más simple: de cada dólar que pusiste, cuánto volvió.',
      'Conectamos tus anuncios con tu página, tus formularios y tu WhatsApp para saber de dónde viene cada contacto. Después te lo explicamos en una hoja que se entiende.',
    ],
    incluye: ['Medición instalada y probada', 'Coste por contacto y por venta', 'Comparación entre campañas', 'Qué apagar y qué reforzar', 'Informe fácil de leer'],
    cuando: ['Pagas anuncios y no sabes si funcionan', 'Tu agencia te manda números que no entiendes', 'Los datos no cuadran entre plataformas'],
    faq: [['¿Necesitan acceso a mis cuentas?', 'Solo como lectores. Tú das el permiso y lo quitas cuando quieras. Nunca te pediremos contraseñas.'], ['¿Cuánto cuesta?', 'La revisión inicial cuesta US$50. Los informes mensuales se cotizan según la cantidad de campañas.']],
  },
  {
    slug: 'seguridad-web', nombre: 'Seguridad web', producto: 'auditoria',
    titulo: 'Seguridad web para páginas y tiendas',
    h1: 'Seguridad web: protegemos tu servicio en línea',
    gancho: 'Revisamos, actualizamos y vigilamos tu página para que un problema técnico no te cueste clientes.',
    texto: [
      'Una página descuidada puede acabar mandando a tus clientes a sitios extraños o mostrando avisos de peligro. Cuando eso pasa, recuperar la confianza cuesta más que haberla cuidado.',
      'Buscamos versiones viejas, accesos que nadie usa y formularios desprotegidos. Dejamos copias de seguridad que se pueden restaurar y un plan por si algo falla.',
    ],
    incluye: ['Revisión de versiones y accesos', 'Certificado y formularios', 'Copias de seguridad probadas', 'Limpieza si hay infección', 'Vigilancia y avisos'],
    cuando: ['Tu página muestra anuncios raros', 'Nadie la actualiza desde hace años', 'Guardas datos de clientes'],
    faq: [['Mi página está infectada, ¿qué hago?', 'Escríbenos por WhatsApp cuanto antes y no borres nada: lo que hay ahora ayuda a encontrar por dónde entraron.'], ['¿Pueden garantizar que no pase nada?', 'Nadie puede. Sí podemos reducir mucho el riesgo y dejar copias para volver rápido.']],
  },
];

export const getServicioAgencia = (slug: string) => serviciosAgencia.find((s) => s.slug === slug);
