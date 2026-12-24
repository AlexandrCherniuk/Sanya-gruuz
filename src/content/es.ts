// Версия сайта: español. Та же структура и факты, что в ua.ts, цены в EUR те же, что в sl.ts.
// Перевод сделан Claude, носитель языка его пока не читал. Ставки ориентировочные, Александр их поправит.
import type { LangContent } from './types'

export const es: LangContent = {
  ui: {
    skip: 'Ir al formulario de solicitud',
    menu: 'Menú',
    nav: { services: 'Servicios', ukraine: 'Por Ucrania', international: 'Internacional', prices: 'Precios', contacts: 'Contacto' },
    menuGroups: { special: 'Vehículos especiales', cargo: 'Carga y tareas', europe: 'Europa', overseas: 'Asia y EE. UU.' },
    cta: 'Pedir precio',
    ctaShort: 'Presupuesto',
    call: 'Llamar',
    write: 'Escribir',
    breadcrumbHome: 'Inicio',
    city: 'Kiev',
    location: 'Ucrania · Polonia · Eslovenia',
    from: 'desde',
    more: 'Más',
    allServices: 'Todos los servicios',
    perKm: '€/km',
    orderVehicle: 'Solicitar',
    footerAbout:
      'Transporte de mercancías por Ucrania y al extranjero: de la furgoneta al tráiler, cargas especiales, portacoches, grúas. Transporte marítimo y aéreo desde Asia y EE. UU.',
    footerNote: 'Los precios de la web son orientativos. El precio exacto se lo da nuestro gestor logístico tras la solicitud y lo deja escrito en la orden de transporte.',
    rights: 'Todos los derechos reservados.',
    notFound: {
      title: 'Página no encontrada',
      text: 'Puede que se haya movido. Empiece por la página de inicio o envíe directamente una solicitud de transporte.',
    },
    routesHead: { route: 'Ruta', km: 'Distancia', bus: 'Furgoneta hasta 2 t', fura: 'Tráiler 22 t' },
    langSwitch: 'Idioma de la web',
    prev: 'Atrás',
    next: 'Siguiente',
    theme: 'Tema oscuro',
    units: { km: 'km', uah: '€' },
  },

  blocks: {
    truck: 'Poner en marcha el camión',
    trustStrip: [
      { title: 'De la furgoneta a la góndola', text: 'Vehículo según peso y volumen' },
      { title: 'Ucrania, Europa, Asia, EE. UU.', text: 'Carretera, mar, aire' },
      { title: 'Precio en la orden', text: 'Acordado antes de cargar' },
      { title: 'Un solo gestor', text: 'De la solicitud a la descarga' },
    ],
    transport: {
      eyebrow: 'Vehículos',
      title: 'El vehículo adecuado para su carga',
      sub: 'Medidas habituales de las cajas. Para cada encargo elegimos un vehículo con la carga útil, el volumen y el tipo de carga necesarios.',
    },
    steps: {
      eyebrow: 'Cómo trabajamos',
      title: 'Cuatro pasos hasta la entrega',
      sub: 'Un solo gestor logístico lleva su transporte, desde la primera llamada hasta la descarga.',
      items: [
        { title: 'Solicitud', text: 'Rellene el formulario, llame o escriba: desde dónde, hasta dónde y qué transportamos.' },
        { title: 'Presupuesto y orden', text: 'El gestor elige el vehículo y la ruta y le da el precio. Las condiciones quedan en la orden de transporte.' },
        { title: 'Carga', text: 'El vehículo llega a cargar a la hora acordada. El conductor se ocupa de sujetar bien la mercancía.' },
        { title: 'Entrega', text: 'Le informamos con regularidad de dónde está la carga. Estamos siempre localizables para resolver rápido cualquier imprevisto o problema.' },
      ],
      note: 'El pago completo se realiza antes de empezar la descarga. El gestor puede pedir un anticipo para reservar el vehículo.',
    },
    why: {
      eyebrow: 'Por qué nosotros',
      title: 'Su carga bajo control',
      sub: 'Sin promesas vacías: esto es lo que hacemos de verdad para que el transporte salga bien.',
      items: [
        { icon: 'check', title: 'Resolvemos cada problema', text: 'Con nuestra experiencia resolvemos la mayoría de las situaciones en ruta: documentos, permisos, esperas en la frontera y en la aduana.' },
        { icon: 'contract', title: 'El precio no cambia en ruta', text: 'La ruta, los plazos y el precio están en la orden antes de cargar.' },
        { icon: 'chat', title: 'Gestor siempre localizable', text: 'Teléfono, Viber, Telegram, WhatsApp. Le decimos dónde está el vehículo y cuándo llega.' },
        { icon: 'clock', title: 'Vehículo al momento', text: 'En el 95 % de los grupajes, el vehículo está en el punto de carga en 2 horas. Puede llamar al gestor cuando quiera: trabajamos día y noche.' },
        { icon: 'shield', title: 'Seguro de la carga', text: 'Aseguramos la carga contra daños con socios de confianza, con una cobertura de hasta 1.000.000 €.' },
        { icon: 'docs', title: 'Documentos para transporte internacional', text: 'CMR, documentos de acompañamiento y despacho mediante agente de aduanas en rutas internacionales.' },
      ],
    },
    routes: {
      eyebrow: 'Precios orientativos',
      title: 'Rutas habituales desde Kiev',
      sub: 'Cálculo con la tarifa mínima de un vehículo completo. El grupaje sale más barato.',
      note: 'Cálculo orientativo con la tarifa mínima. En el precio influyen el peso, el volumen, la carga y la demanda de la ruta. El importe exacto se lo da el gestor.',
      list: [
        { from: 'Kiev', to: 'Leópolis', km: 540 },
        { from: 'Kiev', to: 'Odesa', km: 475 },
        { from: 'Kiev', to: 'Dnipró', km: 480 },
        { from: 'Kiev', to: 'Járkov', km: 480 },
        { from: 'Kiev', to: 'Vínnytsia', km: 270 },
        { from: 'Kiev', to: 'Rivne', km: 330 },
        { from: 'Kiev', to: 'Chernivtsí', km: 530 },
        { from: 'Kiev', to: 'Úzhgorod', km: 790 },
      ],
    },
    faq: { eyebrow: 'Preguntas', title: 'Preguntas frecuentes' },
    clients: {
      eyebrow: 'Para quién transportamos',
      title: 'Nos confían su carga',
      sub: 'Transportamos para grandes empresas, pequeños negocios y particulares. Para cada carga encontramos el vehículo adecuado y la mejor ruta.',
      logosTitle: 'Entre nuestros clientes',
      items: [
        { icon: 'business', title: 'Pequeñas y medianas empresas', text: 'Entregas regulares, mercancía paletizada, reparto a clientes por toda Ucrania.' },
        { icon: 'store', title: 'Autónomos y tiendas online', text: 'Envíos de Asia, EE. UU. y Europa, entrega en almacén o directamente al comprador.' },
        { icon: 'factory', title: 'Fabricantes', text: 'Materia prima a la fábrica, producto terminado al distribuidor, maquinaria.' },
        { icon: 'build', title: 'Constructoras', text: 'Materiales de construcción, maquinaria en góndola, camión grúa y grúa móvil en la obra.' },
        { icon: 'agro', title: 'Agricultura', text: 'Maquinaria agrícola, cereal, fertilizantes, graneles en volquete.' },
        { icon: 'home', title: 'Particulares', text: 'Mudanza, muebles y electrodomésticos, coches desde Europa.' },
      ],
    },
    cta: {
      title: 'Calculamos el transporte de su carga',
      text: 'Déjenos su teléfono y la ruta. El gestor le llama, elige el vehículo y le da el precio.',
      button: 'Pedir precio',
      or: 'o escríbanos',
      orMobile: 'Escríbanos por',
    },
    related: 'Más servicios',
    cargoTitle: 'Qué transportamos',
    pricesTitle: 'Precios',
  },

  home: {
    meta: {
      title: 'Transporte España – Ucrania y Europa | GR Logistics',
      description:
        'Transporte de mercancías entre España, Europa y Ucrania y por toda Ucrania: furgoneta, tráiler, carga especial, portacoches. Marítimo y aéreo.',
    },
    eyebrow: 'Carretera · Aire · Mar',
    h1: 'Transporte de mercancías',
    h1Accent: 'por Ucrania y al extranjero',
    lead: 'Encontramos un vehículo para su carga y lo enviamos al punto de carga en 2 horas, esté donde esté. Viajamos por toda Ucrania y Europa, traemos carga por mar y aire desde Asia y EE. UU. y tramitamos la aduana.',
    bullets: ['Furgoneta desde 1,2 €/km, tráiler desde 1,5 €/km en Europa', 'Vehículo completo o grupaje en su dirección', 'Gestor disponible las 24 horas', 'Condiciones escritas en la orden'],
    faq: [
      {
        q: '¿Cómo sé cuánto cuesta el transporte?',
        a: 'Rellene el formulario o llámenos. El gestor revisa la ruta, el peso y el volumen, elige el vehículo y le da el precio. Con su visto bueno firmamos la orden de transporte y reservamos el vehículo para su fecha.',
      },
      {
        q: '¿De qué se compone el precio?',
        a: 'La base es la distancia y el tipo de vehículo. También cuentan el peso y el volumen, las particularidades (frágil, sobredimensionada), los puntos de carga, los mozos y la demanda de la ruta: un viaje sin carga de retorno cuesta más.',
      },
      {
        q: '¿Cómo puedo pagar menos?',
        a: 'Si su carga ocupa solo una parte del vehículo, conviene el grupaje: paga solo su espacio. A cambio, debe adaptarse a la fecha del viaje principal.',
      },
      {
        q: '¿Quién responde de la carga en ruta?',
        a: 'Según la orden, el transportista. Al cargar, el conductor revisa el estado y la sujeción. En viajes internacionales se aplica el seguro CMR; si lo desea, es posible un seguro ampliado.',
      },
      {
        q: '¿Cómo se paga?',
        a: 'La forma de pago se fija en la orden de transporte. El pago completo se realiza antes de empezar la descarga. El gestor puede pedir un anticipo para reservar el vehículo.',
      },
      {
        q: '¿Puedo pedir también mozos?',
        a: 'Sí. Ponemos personal para cargar y descargar y, en las mudanzas, también para desmontar muebles y embalar.',
      },
      {
        q: '¿Puedo viajar con la carga?',
        a: 'Sí, en furgonetas y camiones suele haber plaza de acompañante. Indíquelo en la solicitud para que elijamos el vehículo adecuado.',
      },
      {
        q: '¿Viajan también fuera de Ucrania?',
        a: 'Sí. Transportamos de Ucrania a países europeos y de vuelta, dentro de Europa, y traemos mercancía de Asia y EE. UU. por mar y aire.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Furgoneta',
      use: 'Mudanza, muebles, electrodomésticos, lotes pequeños',
      specs: [
        { label: 'Carga útil', value: '1–2 t' },
        { label: 'Volumen', value: 'hasta 20 m³' },
        { label: 'Espacio de carga, L×An×Al', value: 'hasta 4,8×2,2×2,2 m' },
        { label: 'Palés', value: 'hasta 8–10' },
      ],
      price: 'desde 1,3 €/km',
    },
    {
      id: 't5',
      name: 'Camión 5 t',
      use: 'Carga comercial, palés, mudanza de oficinas',
      specs: [
        { label: 'Carga útil', value: 'hasta 5 t' },
        { label: 'Volumen', value: 'hasta 36–45 m³' },
        { label: 'Espacio de carga, L×An×Al', value: 'hasta 7,2×2,45×2,5 m' },
        { label: 'Palés', value: 'hasta 15–18' },
      ],
      price: 'desde 1,7 €/km',
    },
    {
      id: 't10',
      name: 'Camión 10 t',
      use: 'Materiales de construcción, maquinaria, lotes mayores',
      specs: [
        { label: 'Carga útil', value: 'hasta 10 t' },
        { label: 'Volumen', value: 'hasta 50 m³' },
        { label: 'Espacio de carga, L×An×Al', value: 'hasta 9×2,45×2,7 m' },
        { label: 'Palés', value: 'hasta 22' },
      ],
      price: 'desde 2,1 €/km',
    },
    {
      id: 'fura',
      name: 'Tráiler (lona)',
      use: 'Cargas completas por Ucrania y a Europa',
      specs: [
        { label: 'Carga útil', value: 'hasta 22 t' },
        { label: 'Volumen', value: '86–92 m³' },
        { label: 'Espacio de carga, L×An×Al', value: '13,6×2,45×2,7 m' },
        { label: 'Palés', value: 'hasta 33–34' },
      ],
      price: 'desde 1,5 €/km',
    },
    {
      id: 'coupler',
      name: 'Camión con remolque (tándem)',
      use: 'Carga ligera y voluminosa, cuando importan los m³',
      specs: [
        { label: 'Carga útil', value: 'hasta 22 t' },
        { label: 'Volumen', value: '110–120 m³' },
        { label: 'Espacio de carga', value: '2 × 7,7 m' },
        { label: 'Palés', value: 'hasta 36–38' },
      ],
      price: 'desde 1,7 €/km',
    },
    {
      id: 'carrier',
      name: 'Portacoches',
      use: 'Coches nuevos y usados, varios por viaje',
      specs: [
        { label: 'Capacidad', value: 'hasta 8 turismos' },
        { label: 'Variantes', value: 'grúa plataforma, abierto, cerrado' },
        { label: 'También', value: 'motos, coches accidentados' },
      ],
      price: 'desde 0,9 €/km',
    },
    {
      id: 'lowbed',
      name: 'Góndola',
      use: 'Maquinaria de obra y agrícola, carga sobredimensionada',
      specs: [
        { label: 'Carga útil', value: 'hasta 400 t' },
        { label: 'Plataforma', value: 'baja, extensible' },
        { label: 'Permisos', value: 'los tramitamos para la ruta' },
      ],
      price: 'desde 2,1 €/km',
    },
    {
      id: 'manipulator',
      name: 'Camión grúa',
      use: 'Carga sin grúa móvil: bloques, quioscos, maquinaria',
      specs: [
        { label: 'Plataforma', value: '6–8 m' },
        { label: 'Grúa', value: 'de 3 a 7 t' },
        { label: 'Transporte', value: 'hasta 10 t' },
      ],
      price: 'desde 2,1 €/km',
    },
    {
      id: 'reefer',
      name: 'Camión frigorífico',
      use: 'Alimentos, medicamentos, flores a la temperatura correcta',
      specs: [
        { label: 'Carga útil', value: 'de 1,5 a 22 t' },
        { label: 'Temperatura', value: 'de −20 a +20 °C' },
        { label: 'Palés', value: 'hasta 33' },
      ],
      price: 'desde 1,7 €/km',
    },
    {
      id: 'tipper',
      name: 'Volquete / camión de cereal',
      use: 'Arena, grava, tierra, cereal, fertilizantes',
      specs: [
        { label: 'Volumen', value: '20–60 m³' },
        { label: 'Carga útil', value: 'hasta 25–40 t' },
        { label: 'Descarga', value: 'por vuelco' },
      ],
      price: 'desde 2,1 €/km',
    },
    {
      id: 'tanker',
      name: 'Cisterna',
      use: 'Líquidos alimentarios y técnicos, aceite, combustible',
      specs: [
        { label: 'Volumen', value: '20–40 m³' },
        { label: 'Tipos', value: 'alimentaria, química, combustible' },
      ],
      price: 'desde 2,1 €/km',
    },
    {
      id: 'crane',
      name: 'Grúa móvil',
      use: 'Elevación y montaje de cargas pesadas in situ',
      specs: [
        { label: 'Capacidad de la grúa', value: '25–50 t' },
        { label: 'Facturación', value: 'por horas, tiempo mínimo' },
      ],
      price: 'a consultar',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Transporte de mercancías por Ucrania',
        description:
          'Transporte entre ciudades de Ucrania: furgoneta hasta 2 t, camión 5–10 t, tráiler 22 t, carga especial. Desde 1,3 €/km, completo o grupaje.',
      },
      h1: 'Transporte de mercancías por Ucrania',
      lead: 'Viajamos entre todas las ciudades y pueblos de Ucrania: desde unas cajas en grupaje hasta un tráiler completo o una carga sobredimensionada en góndola.',
      bullets: ['Furgoneta, camión 5–10 t, tráiler 22 t', 'Vehículo completo o grupaje', 'Mozos si hacen falta'],
      sections: [
        {
          title: 'Qué hacemos',
          items: [
            'Transporte entre ciudades: Kiev, Leópolis, Odesa, Dnipró, Járkov, Vínnytsia, Úzhgorod y cualquier otra localidad',
            'Mudanzas completas de viviendas y oficinas',
            'Carga comercial: palés, maquinaria, materiales',
            'Grupaje para lotes pequeños',
            'Cargas sobredimensionadas, maquinaria, portacoches, camiones grúa, grúas móviles',
            'Camiones frigoríficos, volquetes y de cereal, cisternas',
          ],
        },
        {
          title: 'Cómo calculamos el precio',
          text: 'La tarifa depende del tipo de vehículo y de la distancia. También influyen el peso y el volumen, los puntos de carga, la necesidad de mozos y la demanda de la ruta. Las tarifas mínimas de la web son orientativas; el precio exacto se lo da el gestor tras la solicitud.',
        },
      ],
      faq: [
        {
          q: '¿Cuánto cuesta un transporte por Ucrania?',
          a: 'Una furgoneta completa hasta 2 t cuesta desde 1,3 €/km, un camión de 5 t desde 1,7, uno de 10 t desde 2,1 y un tráiler de 22 t desde 1,5 €/km. El precio exacto depende de la carga y la ruta.',
        },
        {
          q: '¿Cuánto tarda en llegar un vehículo?',
          a: 'Depende de los vehículos libres en la zona. A menudo encontramos uno para el mismo día o el siguiente; para una fecha fija es mejor reservar con antelación.',
        },
        {
          q: '¿Van también a localidades pequeñas y pueblos?',
          a: 'Sí, la dirección de carga y descarga puede ser cualquiera, salvo en zonas de combates activos.',
        },
        {
          q: '¿Puede viajar un acompañante con la carga?',
          a: 'Sí, en furgonetas y camiones suele haber plaza para un acompañante. Indíquelo en la solicitud.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Transporte internacional: Ucrania – Europa, Asia, EE. UU.',
        description:
          'Transporte de España y Europa a Ucrania y vuelta, viajes por Europa, importación de Asia y EE. UU. por mar y aire. Completo, grupaje, contenedores.',
      },
      h1: 'Transporte internacional de mercancías',
      lead: 'Transportamos de Ucrania a Europa y de vuelta, dentro de Europa, y organizamos la entrega de mercancía de Asia y EE. UU. por mar o aire.',
      bullets: ['Ucrania ↔ Europa, viajes dentro de la UE', 'Importación de Asia y EE. UU.: mar, aire', 'Documentos y aduana'],
      sections: [
        {
          title: 'Países',
          text: 'España, Francia, Polonia, Alemania, Chequia, Eslovaquia, Hungría, Rumanía, Bulgaria, Austria, Eslovenia, Croacia, Italia, Países Bajos, Bélgica, países bálticos y otros. Para cada ruta elegimos el vehículo y el modo de transporte.',
        },
        {
          title: 'De puerta a puerta',
          items: [
            'Vehículo según peso, volumen y tipo de carga',
            'Carga en la dirección del remitente',
            'CMR y documentos de acompañamiento, despacho mediante agente de aduanas',
            'Entrega hasta la puerta del destinatario',
          ],
        },
      ],
      faq: [
        {
          q: '¿Cómo se calcula el precio de un transporte internacional?',
          a: 'Por carretera, por kilómetro o a precio fijo por ruta: furgoneta hasta 2 t unos 1,2 €/km, tráiler 22 t 1,5 €/km, un palé en grupaje desde 0,4 €/km. Por mar y aire, por metro cúbico o kilogramo.',
        },
        {
          q: '¿Quién se ocupa de la aduana?',
          a: 'El despacho lo hace un agente de aduanas, socio nuestro. De usted necesitamos la factura, la lista de contenido y otros documentos de la mercancía.',
        },
        {
          q: '¿Puedo enviar un lote pequeño?',
          a: 'Sí, cualquier peso en grupaje. Desde China en contenedor de grupaje o en avión.',
        },
      ],
    },
  ],

  services: [
    // ——— In der Ukraine ———
    {
      slug: 'bus',
      group: 'ukraine',
      meta: {
        title: 'Furgoneta hasta 2 t por Ucrania desde 1,3 €/km',
        description:
          'Furgoneta hasta 2 t y 20 m³ para mudanzas, muebles y lotes pequeños. Completa o grupaje, posibilidad de viajar con la carga, mozos.',
      },
      card: { icon: 'bus', title: 'Furgoneta hasta 2 t', text: 'Mudanza, muebles, electrodomésticos, lotes pequeños', price: 'desde 1,3 €/km' },
      h1: 'Transporte en furgoneta hasta 2 toneladas',
      lead: 'Furgoneta tipo Sprinter, Crafter o Master: amplia, rápida y económica para cargas pequeñas por toda Ucrania.',
      bullets: ['Hasta 2 t y hasta 20 m³', 'Puede viajar con la carga', 'Mozos si hacen falta'],
      priceFrom: 'desde 1,3 €/km',
      intro: {
        title: 'Una furgoneta para cargas pequeñas',
        paragraphs: [
          'Para cargas de hasta 2 toneladas, la furgoneta es la opción más habitual. Es rápida en carretera, entra fácilmente en patios y portales, y 20 m³ bastan para mudar un piso o llevar un lote de mercancía a una tienda.',
          'El vehículo va a su dirección, el conductor sujeta la carga con correas y va directo al destino sin transbordo. Si hace falta, un acompañante viaja en la cabina y acuden mozos a cargar.',
        ],
      },
      cargo: {
        title: 'Qué transportamos en furgoneta',
        items: ['Enseres y muebles de mudanza', 'Electrodomésticos', 'Cajas, paquetes', 'Mercancía en 1–8 palés', 'Recambios', 'Equipamiento de tienda u oficina'],
      },
      sections: [
        {
          title: 'Cuándo basta una furgoneta',
          text: 'La furgoneta sirve para un piso de una o dos habitaciones, una oficina pequeña o un lote de hasta 2 toneladas. Si la carga ocupa menos de la mitad del espacio, le propondremos grupaje, que es más barato.',
        },
        {
          title: 'Qué incluye el precio',
          items: ['Llegada a su dirección', 'Correas para sujetar la carga', 'Plaza para un acompañante', 'Otro punto de carga, según acuerdo'],
        },
      ],
      prices: {
        title: 'Precios de la furgoneta',
        rows: [
          { label: 'Furgoneta completa hasta 2 t', value: 'desde 1,3 €/km' },
          { label: 'Enseres y muebles (mudanza)', value: 'desde 1,3 €/km' },
          { label: 'Grupaje', value: 'desde 0,4 €/km' },
          { label: 'Mozo de carga', value: 'desde 6 €/h', note: 'mínimo 2 horas' },
        ],
        note: 'Las tarifas son orientativas. El precio exacto se lo da el gestor tras la solicitud.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: '¿Cuánto cabe en una furgoneta?',
          a: 'Un espacio de hasta 20 m³ equivale más o menos al contenido de un estudio: armario, sofá, cama, frigorífico, lavadora y 15–20 cajas.',
        },
        {
          q: '¿Puedo viajar con la carga?',
          a: 'Sí, en la cabina suele haber una o dos plazas para acompañantes. Indíquelo en la solicitud.',
        },
        {
          q: '¿El conductor ayuda a cargar?',
          a: 'El conductor sujeta la carga. Para moverla es mejor pedir mozos: los ponemos tanto para cargar como para descargar.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Camión de 5 y 10 t por Ucrania desde 1,7 €/km',
        description:
          'Camiones de 5 t y 10 t para carga comercial, palés, maquinaria y materiales. Lona, isotermo, trampilla elevadora. Desde 1,7 €/km.',
      },
      card: { icon: 'truck', title: 'Camiones 5–10 t', text: 'Carga comercial, palés, maquinaria', price: 'desde 1,7 €/km' },
      h1: 'Transporte en camión de 5 y 10 toneladas',
      lead: 'Camiones medianos para empresas: lotes de mercancía, palés, maquinaria, materiales de construcción. Elegimos la caja según la carga y la forma de cargar.',
      bullets: ['Hasta 10 t y hasta 50 m³', 'Lona, isotermo, trampilla elevadora', 'Carga superior, lateral, trasera'],
      priceFrom: 'desde 1,7 €/km',
      intro: {
        title: 'Camiones para empresas',
        paragraphs: [
          'Los camiones de 5 y 10 toneladas cubren la mayoría de las necesidades de una empresa: abastecer el almacén, repartir a clientes, llevar maquinaria y materiales. En precio y capacidad están entre la furgoneta y el tráiler.',
          'Elegimos la caja según la mercancía: lona si se carga por el lateral o por arriba, caja cerrada si no tolera el polvo, isotermo o frigorífico para alimentos, trampilla elevadora si no hay carretilla en el lugar.',
        ],
      },
      cargo: {
        title: 'Qué transportamos',
        items: ['Mercancía en palés', 'Materiales de construcción', 'Maquinaria y máquinas herramienta', 'Generadores', 'Cables y productos siderúrgicos', 'Muebles y electrodomésticos en cantidad', 'Mercancía en cajas, sacos, big bags', 'Productos agrícolas'],
      },
      sections: [
        {
          title: 'Tipos de caja',
          items: ['Lona: versátil, se abre por completo', 'Caja metálica cerrada', 'Isotermo y frigorífico para alimentos', 'Trampilla elevadora para cargar sin carretilla'],
        },
        {
          title: 'Para empresas',
          text: 'Nos ocupamos de entregas regulares a almacenes y tiendas, del transporte del fabricante al cliente y del traslado de oficinas y almacenes. Las condiciones y la forma de pago van en el contrato.',
        },
      ],
      prices: {
        title: 'Precios de los camiones',
        rows: [
          { label: 'Camión hasta 5 t', value: 'desde 1,7 €/km' },
          { label: 'Camión hasta 10 t', value: 'desde 2,1 €/km' },
          { label: 'Grupaje', value: 'según acuerdo' },
        ],
        note: 'Las tarifas son orientativas. El precio depende del peso, el volumen, la caja y la ruta.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: '¿Qué camión necesito: 5 o 10 toneladas?',
          a: 'Guíese por el peso y el número de palés: hasta 15–18 palés y 5 t, el de cinco toneladas; hasta 22 palés y 10 t, el de diez. El gestor le aconseja según los datos de la carga.',
        },
        {
          q: '¿Tienen vehículos con trampilla elevadora?',
          a: 'Sí, si no hay carretilla en el lugar, buscamos un camión con trampilla. Indíquelo en la solicitud.',
        },
        {
          q: '¿Pueden transportar alimentos?',
          a: 'Sí, para alimentos elegimos un vehículo isotermo o frigorífico con la temperatura correcta.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Tráiler 22 t: cargas completas desde 1,5 €/km',
        description:
          'Tráiler 22 t, 86–92 m³, 33 palés, y tándem hasta 120 m³. Cargas completas por Ucrania y a Europa. Desde 1,5 €/km.',
      },
      card: { icon: 'trailer', title: 'Tráiler 22 t y tándem', text: 'Cargas completas, hasta 34 palés', price: 'desde 1,5 €/km' },
      h1: 'Carga completa en tráiler, 22 toneladas',
      lead: 'Semirremolques de lona y tándem para lotes grandes: hasta 22 toneladas, 34 palés o 120 m³ de carga ligera y voluminosa.',
      bullets: ['Hasta 22 t, 86–120 m³', 'Hasta 33–38 palés', 'La lona se abre por completo'],
      priceFrom: 'desde 1,5 €/km',
      intro: {
        title: 'Una carga completa en un solo vehículo',
        paragraphs: [
          'El tráiler es la forma más barata de transportar un lote grande: por tonelada o por palé paga menos que con un camión pequeño.',
          'Con tráileres vamos por toda Ucrania y a países europeos. Para carga ligera pero voluminosa ofrecemos tándem de hasta 120 m³; para alimentos, camiones frigoríficos.',
        ],
      },
      cargo: {
        title: 'Qué transportamos en tráiler',
        items: ['Mercancía en palés', 'Materiales de construcción', 'Estructuras de acero', 'Embalajes', 'Muebles', 'Cereal en big bags', 'Alimentos (refrigerados)', 'Carga ligera y voluminosa (tándem)'],
      },
      sections: [
        {
          title: 'Semirremolque o tándem',
          text: 'Un semirremolque estándar mide 13,6 m y ofrece 86–92 m³. Si la carga es ligera pero voluminosa, conviene el tándem: dos cajas de 7,7 m dan hasta 120 m³.',
        },
        {
          title: 'Formas de carga',
          items: ['Trasera, desde muelle', 'Lateral, con la lona abierta', 'Superior, sin postes ni travesaños', 'Varios puntos de carga o descarga'],
        },
      ],
      prices: {
        title: 'Precios del tráiler',
        rows: [
          { label: 'Tráiler 22 t (lona)', value: 'desde 1,5 €/km' },
          { label: 'Tándem hasta 120 m³', value: 'desde 1,7 €/km' },
          { label: 'Tráiler por Europa', value: 'desde 1,5 €/km' },
        ],
        note: 'Las tarifas son orientativas. El precio depende de la ruta, la temporada y la carga de retorno.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: '¿Cuántos palés caben en un tráiler?',
          a: 'En un semirremolque estándar de 13,6 m caben 33–34 europalés; en un tándem, hasta 36–38.',
        },
        {
          q: '¿Puedo cargar en un sitio y descargar en varios?',
          a: 'Sí, acordamos antes la ruta con varias paradas y la incluimos en el precio.',
        },
        {
          q: '¿Van al extranjero con tráiler?',
          a: 'Sí, viajamos a países europeos y de vuelta. La tarifa orientativa es de 1,5 €/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Transporte especial en góndola desde 2,1 €/km',
        description:
          'Cargas sobredimensionadas y pesadas hasta 400 t: maquinaria de obra y agrícola, equipos, módulos. Góndolas, plataformas, permisos y ruta.',
      },
      card: { icon: 'oversized', title: 'Transporte especial', text: 'Maquinaria y equipos hasta 400 t', price: 'desde 2,1 €/km' },
      h1: 'Transporte de cargas sobredimensionadas',
      lead: 'En góndolas y plataformas llevamos lo que no cabe en un vehículo normal: maquinaria, equipos, estructuras, palas de aerogenerador y transformadores. Por Ucrania y al extranjero. Tramitamos los permisos y planificamos la ruta.',
      bullets: ['Hasta 400 t', 'Góndolas y remolques extensibles', 'Permisos y ruta para su carga', 'Por Ucrania y al extranjero'],
      priceFrom: 'desde 2,1 €/km',
      cargo: {
        title: 'Qué transportamos',
        items: ['Excavadoras, cargadoras, buldóceres', 'Tractores y cosechadoras', 'Maquinaria de carreteras', 'Equipos industriales y líneas de producción', 'Estructuras de acero, depósitos', 'Quioscos, casetas, edificios modulares', 'Elementos de hormigón, losas', 'Palas de aerogenerador', 'Transformadores y equipos de energía'],
      },
      sections: [
        {
          title: 'Cómo funciona',
          items: [
            'Nos envía medidas, peso y fotos de la carga',
            'Elegimos la góndola o la plataforma',
            'Planificamos la ruta según puentes, tendidos y restricciones',
            'Tramitamos los permisos de transporte',
            'Si hace falta, organizamos escolta y grúa para la carga',
          ],
        },
      ],
      prices: {
        title: 'Precios del transporte especial',
        rows: [
          { label: 'Góndola por Ucrania', value: 'desde 2,1 €/km' },
          { label: 'Permisos y escolta', value: 'se calculan aparte' },
        ],
        note: 'Calculamos cada transporte por separado: el precio depende de las medidas, el peso y la ruta.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: '¿Qué es una carga sobredimensionada?',
          a: 'Una carga de más de 2,6 m de ancho, más de 4 m de alto con el vehículo, más de 22 m de largo o que supere el peso por eje permitido. Necesita permisos y una ruta autorizada.',
        },
        {
          q: '¿Cuánto tardan los permisos?',
          a: 'Depende de las medidas y la ruta. Por eso conviene contactar con antelación.',
        },
        {
          q: '¿Pueden traer maquinaria de Europa?',
          a: 'Sí, con góndolas vamos de España, Polonia, Alemania y otros países de la UE a Ucrania.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Transporte de coches a Ucrania y por Ucrania',
        description:
          'Transporte de coches en portacoches y grúa plataforma por Ucrania y desde Europa: turismos, motos, eléctricos, accidentados. Abierto y cerrado.',
      },
      card: { icon: 'car', title: 'Portacoches', text: 'Coches por Ucrania y desde Europa', price: 'desde 0,9 €/km' },
      h1: 'Transporte de coches',
      lead: 'Un solo coche va en grúa plataforma; varios, en portacoches: por Ucrania, de Europa a Ucrania y de vuelta.',
      bullets: ['Plataforma para 1–2 coches, portacoches hasta 8', 'Portacoches abiertos y cerrados', 'Coches accidentados y averiados'],
      priceFrom: 'desde 0,9 €/km',
      cargo: {
        title: 'Qué transportamos',
        items: ['Turismos', 'SUV y monovolúmenes', 'Coches eléctricos', 'Motos y quads', 'Coches accidentados', 'Coches nuevos de concesionario'],
      },
      sections: [
        {
          title: 'Variantes',
          items: ['Plataforma para uno o dos coches: rápido, sin esperar a completar la carga', 'Portacoches hasta 8 coches: más barato por coche', 'Portacoches cerrado para coches de valor y clásicos'],
        },
        {
          title: 'Desde Europa',
          text: 'Traemos coches de España, Lituania, Polonia, Alemania y otros países: de subasta, concesionario o particular. Ayudamos con los documentos para cruzar la frontera.',
        },
      ],
      prices: {
        title: 'Precios del transporte de coches',
        rows: [
          { label: 'Por Ucrania', value: 'desde 0,9 €/km' },
          { label: 'De Lituania a Ucrania', value: 'desde 850 €' },
        ],
        note: 'El precio depende del modelo, el peso, la ruta y el número de coches.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: '¿Transportan un coche que no anda?',
          a: 'Sí, lo cargamos con cabrestante. Describa el estado del coche en la solicitud.',
        },
        {
          q: '¿El coche va asegurado?',
          a: 'Según el contrato, responde el transportista. Si lo desea, es posible un seguro adicional.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Camión grúa en Kiev y por toda Ucrania',
        description:
          'Camión con caja de 6–8 m y grúa hasta 7 t: carga y transporte de bloques, quioscos, maquinaria y materiales sin una grúa móvil aparte.',
      },
      card: { icon: 'manipulator', title: 'Camión grúa', text: 'Carga y transporta solo', price: 'desde 2,1 €/km' },
      h1: 'Camión grúa',
      lead: 'Un camión con grúa propia carga, transporta y descarga incluso donde no hay carretilla ni grúa móvil.',
      bullets: ['Caja 6–8 m', 'Grúa de 3 a 7 t', 'Kiev, alrededores y toda Ucrania'],
      priceFrom: 'desde 2,1 €/km',
      cargo: {
        title: 'Qué transportamos',
        items: ['Materiales en palés', 'Anillos de hormigón, bloques, losas', 'Quioscos, casetas de obra', 'Generadores, maquinaria', 'Contenedores', 'Cajas fuertes y objetos pesados'],
      },
      sections: [
        {
          title: 'Por qué un camión grúa',
          text: 'No tiene que pedir la grúa y el camión por separado: un solo vehículo lo hace todo. En obras pequeñas ahorra tiempo y dinero.',
        },
      ],
      prices: {
        title: 'Precios',
        rows: [
          { label: 'Camión grúa (transporte)', value: 'desde 2,1 €/km' },
          { label: 'Trabajo en la ciudad', value: 'por horas, a consultar' },
        ],
        note: 'El precio depende de la capacidad de la grúa, el tiempo de trabajo y la distancia.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: '¿Cuánto levanta la grúa?',
          a: 'Depende de la grúa y del alcance: junto al camión, hasta 7 t; con el brazo extendido, mucho menos. Díganos el peso y la distancia del camión al punto de descarga y elegiremos el vehículo adecuado.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Alquiler de grúa móvil 25–50 t en Kiev y alrededores',
        description:
          'Grúa móvil para montaje, carga y elevación de cargas pesadas. Capacidad 25–50 t, facturación por horas, combinable con góndola.',
      },
      card: { icon: 'crane', title: 'Grúa móvil', text: 'Elevación y montaje hasta 50 t', price: 'a consultar' },
      h1: 'Alquiler de grúa móvil',
      lead: 'Grúa móvil de 25–50 toneladas para cargar, descargar y montar. Combinable con góndola o tráiler para el transporte.',
      bullets: ['25–50 t', 'Facturación por horas', 'Junto con el transporte'],
      cargo: {
        title: 'Para qué sirve',
        items: ['Cargar maquinaria en góndola', 'Montar estructuras de acero', 'Colocar equipos', 'Descargar materiales', 'Montar edificios modulares'],
      },
      sections: [
        {
          title: 'Qué necesitamos para el presupuesto',
          items: ['Peso y medidas de la carga', 'Distancia de la grúa al punto de montaje', 'Dirección y acceso', 'Tiempo de trabajo estimado'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: '¿Cómo se factura la grúa móvil?',
          a: 'Por horas, con un tiempo mínimo. El desplazamiento fuera de la ciudad se calcula aparte.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Mudanzas por Ucrania y a Europa',
        description:
          'Mudanza completa: furgoneta 15–20 m³, mozos desde 6 €/h, embalaje, a otra ciudad o al extranjero. Vehículo completo desde 1,3 €/km.',
      },
      card: { icon: 'moving', title: 'Mudanza', text: 'Vivienda, oficina, otra ciudad o extranjero', price: 'desde 1,3 €/km' },
      h1: 'Mudanzas de viviendas y oficinas',
      lead: 'Llevamos sus enseres, muebles y electrodomésticos a otra ciudad o a otro país. Si lo desea, mozos, embalaje y desmontaje de muebles.',
      bullets: ['Vehículo completo desde 1,3 €/km', 'Mozos desde 6 €/h', 'Por Ucrania y a Europa'],
      priceFrom: 'desde 1,3 €/km',
      intro: {
        title: 'Mudarse sin preocupaciones',
        paragraphs: [
          'Mudarse a otra ciudad es más que un vehículo. Hay que desmontar los muebles, embalar, sacarlo todo y meterlo con el mismo cuidado en el nuevo lugar. Hacemos tanto como quiera: desde solo el vehículo hasta la mudanza completa.',
          'Elegimos el vehículo según la cantidad: para un estudio basta una furgoneta de 15–20 m³; para más, hace falta un camión. Puede viajar con sus cosas o dejarlo todo en nuestras manos.',
        ],
      },
      cargo: {
        title: 'Qué mudamos',
        items: ['Muebles', 'Electrodomésticos', 'Efectos personales en cajas', 'Muebles y equipos de oficina', 'Documentos y archivos', 'Plantas de interior'],
      },
      sections: [
        {
          title: 'Mudanza completa',
          items: ['Vehículo según la cantidad', 'Personal para cargar y descargar', 'Desmontaje y montaje de muebles', 'Material de embalaje', 'Subida al piso'],
        },
        {
          title: 'Mudanza al extranjero',
          text: 'Llevamos enseres a España, Polonia, Alemania, Chequia, Eslovenia y otros países europeos y ayudamos con los documentos para la frontera. El precio se calcula en cada caso: según país, volumen y modalidad, vehículo completo o grupaje.',
        },
      ],
      prices: {
        title: 'Precios de la mudanza',
        rows: [
          { label: 'Vehículo completo 15–20 m³', value: 'desde 1,3 €/km' },
          { label: 'Grupaje', value: 'desde 0,4 €/km' },
          { label: 'Mozo de carga', value: 'desde 6 €/h', note: 'mínimo 2 horas' },
          { label: 'Mudanza a Europa', value: 'desde 0,3 €/km' },
        ],
        note: 'Las tarifas son orientativas. Le damos el precio exacto cuando conocemos el volumen.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: '¿Cómo sé qué vehículo necesito?',
          a: 'Anote los bultos grandes (armarios, sofá, electrodomésticos) y el número aproximado de cajas, o mande fotos por mensajería. El gestor elige el vehículo adecuado.',
        },
        {
          q: '¿Se puede hacer más barato?',
          a: 'Sí, en grupaje: paga solo el espacio que ocupan sus cosas. En ese caso la fecha depende del viaje principal.',
        },
        {
          q: '¿Puede viajar una mascota?',
          a: 'Consúltelo con el gestor: en algunos vehículos es posible con un acompañante.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Grupaje por Ucrania y a Europa',
        description:
          'Grupaje para lotes pequeños: paga solo su espacio. Por Ucrania desde 0,4 €/km, a Europa desde 0,4 €/km por palé.',
      },
      card: { icon: 'groupage', title: 'Grupaje', text: 'Paga solo su espacio', price: 'desde 0,4 €/km' },
      h1: 'Transporte en grupaje',
      lead: 'Un lote pequeño no necesita un vehículo propio. Añadimos su carga a un viaje en la misma dirección y paga solo el espacio que ocupa.',
      bullets: ['Sin peso mínimo', 'Por Ucrania y a Europa', 'Más barato que un vehículo completo'],
      priceFrom: 'desde 0,4 €/km',
      sections: [
        {
          title: 'Para quién',
          items: ['Unos pocos palés o cajas', 'Mudanza pequeña', 'Entregas pequeñas regulares', 'Cuando la fecha no corre prisa'],
        },
        {
          title: 'Qué tener en cuenta',
          text: 'El grupaje es más barato, pero la fecha de carga depende del viaje principal. Si la carga debe llegar un día concreto, es mejor un vehículo completo.',
        },
      ],
      prices: {
        title: 'Precios del grupaje',
        rows: [
          { label: 'Grupaje por Ucrania', value: 'desde 0,4 €/km' },
          { label: 'Palé hasta 300 kg a Europa', value: 'desde 0,4 €/km' },
        ],
        note: 'Las tarifas son orientativas y dependen de la ruta y el volumen.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: '¿Cuánto se ahorra con el grupaje?',
          a: 'Depende del volumen y la ruta. Cuanto menos espacio ocupa su carga, más ahorra frente a un vehículo completo.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Transporte de palés por Ucrania: de 1 a 34 palés',
        description:
          'Transporte de mercancía paletizada: furgoneta hasta 8–10 palés, camión hasta 22, tráiler hasta 34. Lona, isotermo, trampilla, carga lateral.',
      },
      card: { icon: 'pallet', title: 'Palés', text: 'De 1 a 34 palés por viaje', price: 'desde 1,3 €/km' },
      h1: 'Transporte de palés',
      lead: 'Desde un solo palé en grupaje hasta un tráiler completo con 34 palés. Elegimos el vehículo según el número de palés, el peso y la forma de carga.',
      bullets: ['1–34 palés', 'Trampilla elevadora y lona abierta', 'Isotermo para alimentos'],
      priceFrom: 'desde 1,3 €/km',
      cargo: {
        title: 'Qué transportamos en palés',
        items: ['Alimentos y bebidas', 'Materiales de construcción', 'Electrodomésticos', 'Mercancía para cadenas de tiendas', 'Material eléctrico, cables', 'Materia prima y producto terminado'],
      },
      sections: [
        {
          title: 'Cuántos palés caben',
          items: ['Furgoneta: hasta 8–10 palés', 'Camión 5 t: hasta 15–18 palés', 'Camión 10 t: hasta 22 palés', 'Tráiler: hasta 33–34 palés'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: '¿Puedo enviar un solo palé?',
          a: 'Sí, en grupaje con un vehículo que vaya en su dirección.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Transporte en Kiev: ciudad, alrededores, Ucrania',
        description:
          'Transporte en Kiev y alrededores: furgoneta desde 8 €/h, mozos, mudanza. De Kiev a toda Ucrania desde 1,3 €/km. Recogida en cualquier barrio.',
      },
      card: { icon: 'city', title: 'Transporte en Kiev', text: 'Ciudad, alrededores y viajes desde Kiev', price: 'desde 8 €/h' },
      h1: 'Transporte de mercancías en Kiev',
      lead: 'Transportamos por Kiev, a los alrededores o de Kiev a cualquier ciudad de Ucrania. Furgoneta, camión, mozos: según la tarea.',
      bullets: ['En la ciudad, por horas', 'Región de Kiev y toda Ucrania', 'Mozos y mudanzas'],
      priceFrom: 'desde 8 €/h',
      intro: {
        title: 'Furgoneta en Kiev',
        paragraphs: [
          'En la ciudad facturamos por horas: mínimo 2 horas y después el tiempo real. Fuera de la ciudad se aplica la tarifa por kilómetro.',
          'Vamos a ambas orillas del Dniéper y a Brovarí, Irpín, Bucha, Vyshneve, Borýspil y otras localidades de la región. Para viajes de Kiev a otras ciudades se aplican nuestras tarifas habituales por Ucrania.',
        ],
      },
      cargo: {
        title: 'Qué transportamos en Kiev',
        items: ['Mudanzas de viviendas y oficinas', 'Muebles y electrodomésticos de tiendas', 'Materiales de construcción', 'Mercancía a almacenes y tiendas', 'Retirada de muebles viejos', 'Maquinaria'],
      },
      sections: [
        {
          title: 'Cómo ahorrar',
          items: [
            'Reserve con antelación, sobre todo a fin de mes y en fin de semana',
            'Indique medidas y peso exactos para no pagar un espacio demasiado grande',
            'Tenga todo listo antes de que llegue el vehículo: la espera también se paga',
            'Deje los electrodomésticos y sanitarios en su embalaje original',
          ],
        },
      ],
      prices: {
        title: 'Precios en Kiev',
        rows: [
          { label: 'Furgoneta en la ciudad', value: 'desde 8 €/h', note: 'mínimo 2 horas' },
          { label: 'Camión 3–5 t en la ciudad', value: 'desde 13 €/h', note: 'mínimo 2 horas' },
          { label: 'Fuera de la ciudad', value: 'desde 0,4 €/km' },
          { label: 'Mozo de carga', value: 'desde 6 €/h' },
          { label: 'De Kiev a toda Ucrania', value: 'desde 1,3 €/km' },
        ],
        note: 'Las tarifas son orientativas. El precio exacto se lo da el gestor tras la solicitud.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: '¿Cómo se calcula un viaje por la ciudad?',
          a: 'Por horas: mínimo 2 horas y después el tiempo real. Si el vehículo sale de la ciudad, se suma la tarifa por kilómetro.',
        },
        {
          q: '¿Puedo pedir un vehículo para hoy?',
          a: 'A menudo sí, si hay alguno libre. Para asegurarse la hora, reserve con antelación.',
        },
        {
          q: '¿Trabajan también en la región de Kiev?',
          a: 'Sí: Brovarí, Borýspil, Irpín, Bucha, Vyshneve, Obújiv, Bila Tserkva y otras localidades.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Transporte frigorífico por Ucrania y a Europa',
        description:
          'Camiones frigoríficos de 1,5 a 22 t para alimentos y carga sensible a la temperatura. De −20 a +20 °C. Por Ucrania desde 1,7 €/km.',
      },
      card: { icon: 'reefer', title: 'Transporte frigorífico', text: 'Alimentos y carga sensible a la temperatura', price: 'desde 1,7 €/km' },
      h1: 'Transporte frigorífico',
      lead: 'Transportamos alimentos, medicamentos, flores y otra carga que necesita una temperatura constante: por Ucrania y a países europeos.',
      bullets: ['de 1,5 a 22 t', 'de −20 a +20 °C', 'Preenfriado antes de cargar'],
      priceFrom: 'desde 1,7 €/km',
      cargo: {
        title: 'Qué transportamos',
        items: ['Carne y pescado', 'Lácteos', 'Fruta y verdura', 'Congelados', 'Dulces', 'Medicamentos', 'Flores y plantas', 'Bebidas'],
      },
      sections: [
        {
          title: 'Cómo mantenemos la temperatura',
          items: [
            'Acordamos la temperatura antes de cargar y la escribimos en la orden de transporte',
            'El vehículo llega ya enfriado a la temperatura necesaria',
            'La temperatura se mantiene hasta la descarga',
          ],
        },
        {
          title: 'Isotermo o frigorífico',
          text: 'El isotermo solo conserva la temperatura, así que sirve para trayectos cortos y carga sin requisitos estrictos. El camión frigorífico lleva equipo de frío y mantiene la temperatura fijada también en largas distancias.',
        },
      ],
      prices: {
        title: 'Precios del transporte frigorífico',
        rows: [
          { label: 'Camión frigorífico hasta 5 t', value: 'desde 2,1 €/km' },
          { label: 'Tráiler frigorífico 22 t', value: 'desde 1,7 €/km' },
        ],
        note: 'Las tarifas son orientativas y dependen de la temperatura y la ruta.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: '¿Se pueden llevar juntos alimentos distintos?',
          a: 'Solo si necesitan la misma temperatura y no se transmiten olores. Indique en la solicitud de qué mercancía se trata.',
        },
        {
          q: '¿Hacen falta documentos para los alimentos?',
          a: 'Sí, para alimentos hacen falta los documentos de acompañamiento del remitente. En viajes internacionales se necesitan más; el gestor le dirá cuáles.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Transporte de graneles en volquete',
        description:
          'Arena, grava, tierra, cereal, fertilizantes: volquetes y camiones de cereal de 20–60 m³ por toda Ucrania. Desde 2,1 €/km, cargas completas.',
      },
      card: { icon: 'bulk', title: 'Graneles', text: 'Volquetes y camiones de cereal 20–60 m³', price: 'desde 2,1 €/km' },
      h1: 'Transporte de carga a granel',
      lead: 'Volquetes y camiones de cereal para áridos, cereal y fertilizantes. Cargas completas a la obra, al silo o al almacén.',
      bullets: ['Caja 20–60 m³', 'Volquetes y camiones de cereal', 'Por toda Ucrania'],
      priceFrom: 'desde 2,1 €/km',
      cargo: {
        title: 'Qué transportamos',
        items: ['Arena, gravilla, zahorra, grava', 'Tierra y tierra vegetal', 'Arcilla expandida', 'Trigo, maíz, cebada', 'Girasol, colza, soja', 'Fertilizantes minerales', 'Cemento, sal', 'Turba, carbón'],
      },
      sections: [
        {
          title: 'Vehículos',
          items: ['Volquete: para áridos y tierra', 'Camión de cereal: para cereal, oleaginosas y fertilizantes', 'Semirremolque basculante: para grandes volúmenes'],
        },
      ],
      prices: {
        title: 'Precios',
        rows: [{ label: 'Volquete / camión de cereal', value: 'desde 2,1 €/km' }],
        note: 'El precio depende del volumen, la distancia y el número de viajes.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: '¿Puedo pedir varios vehículos a la vez?',
          a: 'Sí, para grandes volúmenes mandamos varios vehículos al mismo punto de carga. Indique el volumen en la solicitud.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Transporte de líquidos en cisterna',
        description:
          'Líquidos alimentarios y técnicos, aceite, agua, combustible: cisternas de 20–40 m³ por Ucrania y a Europa. Cisterna según la carga.',
      },
      card: { icon: 'liquid', title: 'Líquidos', text: 'Cisternas 20–40 m³', price: 'desde 2,1 €/km' },
      h1: 'Transporte de líquidos',
      lead: 'Elegimos la cisterna según el tipo, las propiedades y el volumen del líquido: alimentaria, química o de combustible. Cargas completas por Ucrania y a la UE.',
      bullets: ['Cisternas 20–40 m³', 'alimentaria, química, combustible', 'Por Ucrania y a Europa'],
      priceFrom: 'desde 2,1 €/km',
      cargo: {
        title: 'Qué transportamos',
        items: ['Aceite vegetal', 'Leche y materia prima láctea', 'Melaza', 'Agua potable e industrial', 'Líquidos técnicos', 'Fertilizantes líquidos', 'Combustible y derivados del petróleo', 'Betún'],
      },
      sections: [
        {
          title: 'Tipos de cisterna',
          items: ['Alimentaria: acero inoxidable, para alimentos', 'Química: para líquidos técnicos y fertilizantes', 'Combustible: para derivados del petróleo', 'Betún: calefactada'],
        },
      ],
      prices: {
        title: 'Precios',
        rows: [{ label: 'Cisterna', value: 'desde 2,1 €/km' }],
        note: 'El precio depende del tipo de cisterna, el volumen y la ruta.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: '¿Hay que lavar la cisterna?',
          a: 'Para alimentos, la cisterna debe estar limpia y preparada para el producto. Acordamos antes los requisitos de lavado.',
        },
      ],
    },

    // ——— International ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Transporte entre Ucrania y Europa',
        description:
          'Transporte entre Ucrania y España, Polonia, Alemania, Chequia, Eslovenia y otros países. Furgoneta desde 1,2 €/km, tráiler desde 1,5 €/km.',
      },
      card: { icon: 'europe', title: 'Europa', text: 'Ucrania ↔ UE y viajes por Europa', price: 'desde 1,2 €/km' },
      h1: 'Transporte de mercancías Ucrania – Europa',
      lead: 'Transportamos de Ucrania a países de la UE y de vuelta, y también entre países europeos. En vehículo completo o en grupaje de cualquier peso.',
      bullets: ['Furgoneta, tráiler, góndola, portacoches', 'Grupaje de cualquier peso', 'CMR y aduana'],
      priceFrom: 'desde 1,2 €/km',
      intro: {
        title: 'Transporte entre Ucrania y la UE',
        paragraphs: [
          'Transportamos carga comercial, efectos personales, maquinaria y coches de Ucrania a países europeos y de vuelta. El vehículo completo conviene cuando importa la fecha; el grupaje, cuando el lote es pequeño y quiere ahorrar.',
          'Nos ocupamos de los documentos de frontera y del despacho mediante agente de aduanas. Usted entrega la carga en el punto de carga y el destinatario la recibe en su puerta.',
        ],
      },
      cargo: {
        title: 'Qué transportamos',
        items: ['Carga comercial', 'Palés y grupaje', 'Equipos y maquinaria', 'Enseres de mudanza', 'Coches', 'Carga sobredimensionada'],
      },
      sections: [
        {
          title: 'Países',
          text: 'España, Francia, Alemania, Austria, Polonia, Chequia, Eslovaquia, Hungría, Eslovenia, Croacia, Italia, Países Bajos, Bélgica, Lituania, Letonia, Estonia, Rumanía, Bulgaria y otros.',
        },
        {
          title: 'De puerta a puerta',
          items: ['Vehículo adecuado para su carga', 'Carga en su dirección', 'CMR y documentos de acompañamiento', 'Despacho mediante agente de aduanas', 'Entrega hasta la puerta del destinatario'],
        },
      ],
      prices: {
        title: 'Precios orientativos',
        rows: [
          { label: 'Furgoneta hasta 2 t', value: 'desde 1,2 €/km' },
          { label: 'Tráiler 22 t', value: 'desde 1,5 €/km' },
          { label: 'Palé hasta 300 kg (grupaje)', value: 'desde 0,4 €/km' },
          { label: 'Ucrania – Polonia, tráiler', value: 'desde 1.000 €' },
          { label: 'Ucrania – Alemania, tráiler', value: 'desde 2.000 €' },
        ],
        note: 'Los precios son orientativos: dependen del volumen, la ruta, la temporada y la carga de retorno.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: '¿Qué documentos necesito?',
          a: 'Para carga comercial: factura, lista de contenido y documentos de la mercancía; la CMR la emitimos nosotros. Para efectos personales la lista es más corta; el gestor le ayuda.',
        },
        {
          q: '¿Cuánto tarda la entrega a Europa?',
          a: 'Depende del país y de la espera en la frontera. El gestor le dirá el plazo previsto para su ruta.',
        },
        {
          q: '¿Transportan también por Europa sin pasar por Ucrania?',
          a: 'Sí, también organizamos transportes entre países de la UE.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Envíos de China a Ucrania por mar y aire',
        description:
          'De China de puerta a puerta: mar desde 55 días, aire desde 14 días. Grupaje y contenedores completos, aduana, entrega en la puerta.',
      },
      card: { icon: 'china', title: 'Envíos desde China', text: 'Mar y aire, de puerta a puerta', price: 'a consultar' },
      h1: 'Envíos desde China',
      lead: 'Recogemos la mercancía del proveedor en China, la traemos por mar o aire a través de Europa, tramitamos la aduana y la entregamos en su almacén.',
      bullets: ['Cualquier peso', 'Mar desde 55 días, aire desde 14', 'Aduana y entrega en la puerta'],
      priceFrom: 'a consultar',
      intro: {
        title: 'Importar de China de puerta a puerta',
        paragraphs: [
          'China es la principal fuente de mercancía para marketplaces, tiendas y fabricantes. Organizamos toda la cadena: del almacén del proveedor en China a su almacén en Ucrania.',
          'La elección depende de la urgencia y el presupuesto. El mar es más barato pero más lento; el avión, rápido pero más caro. Calculamos las dos opciones y le decimos cuál conviene a su mercancía.',
        ],
      },
      cargo: {
        title: 'Qué se trae de China',
        items: ['Maquinaria y máquinas herramienta', 'Electrónica', 'Materiales de construcción', 'Accesorios y recambios de coche', 'Muebles y herrajes', 'Electrodomésticos', 'Mercancía para marketplaces'],
      },
      sections: [
        {
          title: 'Modos de transporte',
          items: [
            'Mar: lo más barato, desde 55–60 días por puertos europeos (Gdansk, Gdynia, Constanza), después por carretera a Ucrania',
            'Aire: desde 14 días hasta Kiev, para carga urgente y de valor, varias veces más caro que el mar',
            'Contenedor completo (FCL) 20’ o 40’: paga el contenedor entero',
            'Contenedor de grupaje (LCL): su mercancía viaja con otras, paga sus metros cúbicos',
          ],
        },
        {
          title: 'Cómo funciona',
          items: [
            'Nos indica peso, volumen, tipo de mercancía, valor de factura y transporte deseado',
            'Acordamos la ruta, el plazo y el precio',
            'Recogemos la mercancía del proveedor, la revisamos y, si hace falta, la agrupamos en un almacén en China',
            'La enviamos por mar o aire',
            'Aduana en Ucrania: declaración, códigos arancelarios, pago de tasas',
            'Entregamos en su almacén o dirección, pago completo antes de la descarga',
          ],
        },
      ],
      prices: {
        title: 'De qué depende el precio',
        rows: [
          { label: 'Peso y volumen', value: 'kg o m³' },
          { label: 'Modo de transporte', value: 'mar / aire' },
          { label: 'Tipo de mercancía y aranceles', value: 'según el código arancelario' },
          { label: 'Seguro y embalaje', value: 'opcional' },
        ],
        note: 'Fijamos el precio tras calcular la ruta para su mercancía.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: '¿Cuál es el envío mínimo?',
          a: 'Cualquier peso, en grupaje. Con cantidades grandes conviene el contenedor completo.',
        },
        {
          q: '¿Mar o aire?',
          a: 'El mar es para compras planificadas y carga pesada: barato, pero desde 55 días. El avión, cuando la mercancía urge o es cara y ligera.',
        },
        {
          q: '¿Ayudan con la aduana?',
          a: 'Sí, el trámite lo lleva un agente de aduanas: declaración, clasificación de la mercancía, cálculo y pago de tasas.',
        },
        {
          q: '¿Transportan por ferrocarril?',
          a: 'No, no ofrecemos transporte ferroviario. Solo mar, aire y carretera.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Transporte marítimo en contenedor: FCL y LCL',
        description:
          'Transporte marítimo en contenedores de 20’ y 40’ y grupaje por puertos europeos, con entrega en Ucrania. Aduana de puerta a puerta.',
      },
      card: { icon: 'sea', title: 'Transporte marítimo', text: 'Contenedores FCL y LCL', price: 'por m³' },
      h1: 'Transporte marítimo en contenedor',
      lead: 'Lotes grandes por mar en contenedor o grupaje por puertos europeos, y después por carretera a su almacén.',
      bullets: ['Contenedores 20’, 40’, 40’ HC', 'Grupaje desde 1 m³', 'Del puerto al almacén, de puerta a puerta'],
      cargo: {
        title: 'Qué se envía por mar',
        items: ['Lotes grandes de mercancía', 'Materia prima', 'Maquinaria y máquinas herramienta', 'Carga sobredimensionada en contenedores open top', 'Alimentos en contenedores frigoríficos'],
      },
      sections: [
        {
          title: 'FCL o LCL',
          items: [
            'FCL (full container load): el contenedor entero es suyo, conviene desde 15–20 m³',
            'LCL (less than container load): paga sus metros cúbicos o toneladas, el resto lo ocupa carga de otros clientes',
          ],
        },
        {
          title: 'Tipos de contenedor',
          items: ['20’: hasta ~28 t, ~33 m³', '40’: hasta ~27 t, ~67 m³', '40’ High Cube: ~76 m³', 'Open Top para carga sobredimensionada, contenedores frigoríficos para alimentos'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: '¿Cuánto tarda el transporte marítimo?',
          a: 'De China a Ucrania desde 55–60 días, incluida la entrega desde el puerto europeo. El plazo exacto depende del puerto de carga y de los horarios de los barcos.',
        },
        {
          q: '¿Qué puertos usan?',
          a: 'Sobre todo Gdansk, Gdynia y Constanza; después la carga va por carretera a Ucrania.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Transporte aéreo a Ucrania',
        description:
          'Transporte aéreo por aeropuertos europeos y por carretera a Ucrania. Desde 14 días de China, para carga urgente y de valor. Precio por kg.',
      },
      card: { icon: 'air', title: 'Transporte aéreo', text: 'Carga urgente y de valor', price: 'por kg' },
      h1: 'Transporte aéreo',
      lead: 'Cuando necesita la mercancía rápido. En avión a aeropuertos europeos, después por carretera a la frontera, por la aduana y hasta su puerta.',
      bullets: ['Desde 14 días de China', 'Precio por kilogramo', 'Despacho de aduana'],
      cargo: {
        title: 'Qué se envía por aire',
        items: ['Electrónica', 'Recambios', 'Muestras', 'Productos sanitarios', 'Ropa y accesorios', 'Piezas urgentes'],
      },
      sections: [
        {
          title: 'Cuándo elegir el avión',
          text: 'El transporte aéreo cuesta varias veces más que el marítimo, pero es mucho más rápido. Conviene para carga ligera, de valor y urgente, cuando una parada costaría más que el envío.',
        },
        {
          title: 'Cómo se calcula el peso',
          text: 'Cuenta el mayor de dos pesos: el real o el volumétrico (volumen convertido en kilogramos). Por eso las cajas ligeras pero grandes cuestan más.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: '¿Qué no se puede enviar por aire?',
          a: 'Las mercancías peligrosas, algunas baterías y algunos líquidos tienen reglas especiales o no se admiten. Indique en la solicitud de qué mercancía se trata.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Transporte Ucrania – Polonia y Polonia – Ucrania',
        description:
          'Transporte a Polonia y desde Polonia: Varsovia, Breslavia, Poznan, Gdansk, Lublin. Tráiler desde 1.000 €, furgoneta desde 400 €, grupaje.',
      },
      card: { icon: 'flag', title: 'Polonia', text: 'Nuestra ruta más solicitada', price: 'desde 400 €' },
      h1: 'Transporte de mercancías Ucrania – Polonia',
      lead: 'Vamos a Polonia y volvemos cada semana: furgoneta, tráiler o grupaje. Varsovia, Breslavia, Poznan, Cracovia, Gdansk, Lublin y otras ciudades.',
      bullets: ['Furgoneta desde 400 €, tráiler desde 1.000 €', 'Grupaje de cualquier peso', 'CMR y aduana'],
      priceFrom: 'desde 400 €',
      cargo: {
        title: 'Qué transportamos',
        items: ['Mercancía en palés', 'Maquinaria', 'Muebles', 'Materiales de construcción', 'Efectos personales', 'Coches y maquinaria'],
      },
      sections: [
        {
          title: 'Ciudades',
          text: 'Varsovia, Cracovia, Breslavia, Poznan, Lodz, Gdansk, Gdynia, Szczecin, Lublin, Rzeszów, Chełm, Katowice y cualquier otra dirección en Polonia.',
        },
        {
          title: 'Por puertos polacos',
          text: 'Gdansk y Gdynia son las principales puertas de entrada de los contenedores marítimos de China. Recogemos el contenedor en el puerto y llevamos la carga por carretera a Ucrania.',
        },
      ],
      prices: {
        title: 'Precios orientativos',
        rows: [
          { label: 'Furgoneta hasta 2 t', value: 'desde 400 €' },
          { label: 'Tráiler 22 t', value: 'desde 1.000 €' },
          { label: 'Grupaje', value: 'desde 0,4 €/km por palé' },
        ],
        note: 'El precio depende de la ciudad, el volumen y la carga de retorno.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: '¿Cuánto tarda la entrega a Polonia?',
          a: 'Depende de la ciudad y de la espera en la frontera. El gestor le dirá el plazo previsto para su ruta.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: {
        title: 'Aduana y almacén en la frontera polaca',
        description: 'Despacho de importación y exportación, T1, EUR.1, TIR, almacenaje y transbordo en la frontera entre Ucrania y Polonia.',
      },
      card: { icon: 'docs', title: 'Aduana y almacén', text: 'Despacho, almacenaje, transbordo', price: 'a consultar' },
      h1: 'Aduana y almacén en la frontera polaca',
      lead: 'Con socios en la frontera polaca preparamos los documentos y almacenamos la carga para que siga sin demoras.',
      bullets: ['Importación, exportación, tránsito', 'T1, EUR.1, EX, TIR', 'Almacenaje, transbordo, consolidación'],
      sections: [
        {
          title: 'Despacho de aduana',
          items: [
            'Documento T1: tramitación y seguimiento del tránsito',
            'Importación: despacho a la entrada en la UE',
            'Documento EX: exportación de mercancía de la UE',
            'Certificado de origen EUR.1',
            'Declaración de tránsito para carga de fuera de la UE (China, EE. UU., Corea del Sur y otros)',
            'Cuaderno TIR: tramitación y seguimiento',
          ],
        },
        {
          title: 'Almacén y logística',
          items: ['Almacenaje', 'Transbordo', 'Agrupación y división de envíos', 'Búsqueda de transporte', 'Recogida de carga en aeropuertos y puertos', 'Venta de mercancía en tránsito'],
        },
        {
          title: 'Documentos y asesoramiento',
          items: ['Gestión completa de documentos de aduana y transporte', 'Asesoramiento en trámites aduaneros y comercio exterior'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        { q: '¿Cuánto cuesta el despacho de aduana?', a: 'Depende del trámite y de la carga. Escríbanos qué transporta y adónde, y le daremos el precio.' },
        { q: '¿Puedo pedir solo aduana o almacén, sin transporte?', a: 'Sí, el despacho y el almacenaje también se pueden pedir por separado.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: {
        title: 'Transporte de carga de Asia a Ucrania',
        description: 'Carga de Asia: China, Turquía, India, Vietnam. Contenedores marítimos y transporte aéreo con despacho de aduana.',
      },
      card: { icon: 'china', title: 'Asia', text: 'China, Turquía, India y otros', price: 'a consultar' },
      h1: 'Transporte de carga de Asia a Ucrania',
      lead: 'Traemos mercancía de países asiáticos por mar o aire: desde la recogida en el proveedor hasta su almacén en Ucrania.',
      bullets: ['China, Turquía, India, Vietnam', 'Mar FCL/LCL o aire', 'Despacho mediante agente de aduanas'],
      cargo: { title: 'Qué transportamos', items: ['Carga comercial', 'Palés', 'Maquinaria', 'Contenedores'] },
      sections: [{ title: 'Cómo transportamos', text: 'Por mar en contenedores completos o de grupaje, en avión si es urgente, y después por carretera por Ucrania.' }],
      vehicles: ['fura'],
      faq: [
        { q: '¿Cuánto cuesta un envío de Asia?', a: 'Calculamos cada envío por separado: según el país, el volumen, el peso y el modo de transporte.' },
        { q: '¿Qué documentos hacen falta?', a: 'Factura y documentos de la mercancía; del despacho se ocupa el agente de aduanas.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: {
        title: 'Transporte de carga EE. UU. – Ucrania',
        description: 'Carga de EE. UU. a Ucrania y a EE. UU.: contenedores marítimos y transporte aéreo con despacho de aduana.',
      },
      card: { icon: 'air', title: 'EE. UU.', text: 'Mar y aire, en ambas direcciones', price: 'a consultar' },
      h1: 'Transporte de carga EE. UU. – Ucrania',
      lead: 'Organizamos transportes entre EE. UU. y Ucrania por mar o aire, de puerta a puerta.',
      bullets: ['Mar: contenedores FCL y grupaje LCL', 'Avión para carga urgente', 'Despacho mediante agente de aduanas'],
      cargo: { title: 'Qué transportamos', items: ['Carga comercial', 'Palés', 'Maquinaria', 'Contenedores'] },
      sections: [{ title: 'Cómo transportamos', text: 'Por mar a través de puertos europeos o en avión, y después por carretera hasta su dirección.' }],
      vehicles: ['fura'],
      faq: [
        { q: '¿Cuánto cuesta un envío de EE. UU.?', a: 'Calculamos cada envío por separado: según el volumen, el peso, la ciudad y el modo de transporte.' },
        { q: '¿Qué documentos hacen falta?', a: 'Factura y documentos de la mercancía; del despacho se ocupa el agente de aduanas.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: {
        title: 'Carga de los Emiratos a Ucrania y vuelta',
        description:
          'Transporte EAU – Ucrania: Dubái, Sharjah, Abu Dabi. Contenedores FCL y LCL por el puerto de Jebel Ali, carga urgente en avión, aduana.',
      },
      card: { icon: 'sea', title: 'EAU', text: 'Dubái, mar y aire', price: 'a consultar' },
      h1: 'Transporte de carga EAU – Ucrania',
      lead: 'Recogemos la mercancía del proveedor en Dubái, Sharjah o Abu Dabi, la traemos por mar o aire, tramitamos la aduana y la entregamos en su almacén. También al revés: de Ucrania a los Emiratos.',
      bullets: ['Dubái, Sharjah, Abu Dabi', 'Mar FCL/LCL o aire', 'Aduana y entrega en la puerta'],
      priceFrom: 'a consultar',
      intro: {
        title: 'Importar de los Emiratos llave en mano',
        paragraphs: [
          'Los EAU son uno de los mayores centros comerciales del mundo. Por Dubái pasa mercancía de Asia, Oriente Medio y África, con miles de mayoristas y zonas francas.',
          'Nos ocupamos de toda la cadena: recogida en el proveedor, transporte por mar o aire, aduana y entrega en Ucrania. Calculamos las dos opciones y le decimos cuál conviene a su mercancía.',
        ],
      },
      cargo: {
        title: 'Qué se trae de los EAU',
        items: ['Electrónica y electrodomésticos', 'Recambios de coche y neumáticos', 'Maquinaria', 'Materiales de construcción', 'Mercancía para marketplaces', 'Alimentos y bebidas', 'Carga de zonas francas'],
      },
      sections: [
        {
          title: 'Modos de transporte',
          items: [
            'Mar: la opción principal para lotes grandes, contenedores del puerto de Jebel Ali (Dubái) por puertos europeos, después por carretera a Ucrania',
            'Contenedor completo (FCL) 20’ o 40’: paga el contenedor entero',
            'Grupaje (LCL): paga solo sus metros cúbicos',
            'Aire: para carga urgente, de valor y ligera por los aeropuertos de Dubái',
          ],
        },
        {
          title: 'Cómo funciona',
          items: [
            'Nos indica peso, volumen, tipo de mercancía, valor de factura y dirección del proveedor',
            'Acordamos la ruta, el plazo y el precio',
            'Recogemos la mercancía en el proveedor o la zona franca y la preparamos para el envío',
            'La enviamos por mar o aire',
            'Aduana en Ucrania mediante agente: declaración, códigos arancelarios, tasas',
            'Entregamos en su almacén o dirección',
          ],
        },
      ],
      prices: {
        title: 'De qué depende el precio',
        rows: [
          { label: 'Peso y volumen', value: 'kg o m³' },
          { label: 'Modo de transporte', value: 'mar / aire' },
          { label: 'Tipo de mercancía y aranceles', value: 'según el código arancelario' },
          { label: 'Seguro y embalaje', value: 'opcional' },
        ],
        note: 'Fijamos el precio tras calcular la ruta para su mercancía.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: '¿Cuánto cuesta un envío de los EAU?', a: 'Calculamos cada envío por separado: según el peso, el volumen, el modo de transporte y las tasas. Escríbanos qué transporta y lo calculamos.' },
        { q: '¿Mar o aire?', a: 'El mar es para lotes grandes y pesados: más barato, pero más lento. El avión, cuando la mercancía urge o es de valor y ligera.' },
        { q: '¿Ayudan con la aduana?', a: 'Sí, el trámite lo lleva un agente de aduanas: declaración, clasificación de la mercancía, cálculo y pago de tasas.' },
        { q: '¿Envían también de Ucrania a los EAU?', a: 'Sí, también organizamos la dirección contraria por mar o aire, con despacho de exportación.' },
        { q: '¿Qué documentos hacen falta?', a: 'Factura, lista de contenido y documentos de la mercancía. Los demás documentos de transporte y aduana los preparamos nosotros.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Transporte Ucrania – Eslovenia',
        description: 'Transporte a Eslovenia y desde Eslovenia: Liubliana, Maribor, Koper. Vehículo completo, grupaje, carga por el puerto de Koper.',
      },
      card: { icon: 'flag', title: 'Eslovenia', text: 'Liubliana, Maribor, puerto de Koper', price: 'a consultar' },
      h1: 'Transporte de mercancías Ucrania – Eslovenia',
      lead: 'Tenemos representación en Eslovenia, así que conocemos bien esta ruta. Transportamos entre Ucrania y Eslovenia y, a través de Eslovenia, al resto de Europa.',
      bullets: ['Liubliana, Maribor, Celje, Koper', 'Vehículo completo o grupaje', 'Carga por el puerto de Koper'],
      cargo: {
        title: 'Qué transportamos',
        items: ['Carga comercial', 'Palés', 'Maquinaria', 'Enseres de mudanza', 'Contenedores marítimos desde Koper'],
      },
      sections: [
        {
          title: 'Puerto de Koper',
          text: 'Koper es el puerto marítimo esloveno en el Adriático, por donde pasa parte de la carga de Asia a Europa Central. Organizamos el transporte del puerto a Ucrania o a otros países de la UE.',
        },
        {
          title: 'A través de Eslovenia',
          text: 'Eslovenia es un punto cómodo para viajes a Austria, Italia, Croacia y los Balcanes. Calculamos la ruta hasta su dirección.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: '¿Cuánto cuesta un transporte a Eslovenia?',
          a: 'Lo calculamos según la ruta: depende del volumen, la ciudad y la modalidad (completo o grupaje). Como referencia, un tráiler por Europa cuesta 1,5 €/km.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Precios de transporte por km en Ucrania y Europa',
      description:
        'Tarifas orientativas por Ucrania: furgoneta desde 1,3 €/km, 5 t desde 1,7, 10 t desde 2,1, tráiler desde 1,5. Precios para Europa, mozos y mudanza.',
    },
    h1: 'Precios del transporte de mercancías',
    lead: 'Tarifas orientativas para planificar el presupuesto. El precio exacto se lo da el gestor tras la solicitud y lo deja escrito en la orden de transporte.',
    ukraineTitle: 'Por Ucrania, vehículo completo',
    ukraineRows: [
      { label: 'Furgoneta hasta 2 t, hasta 20 m³', value: 'desde 1,3 €/km' },
      { label: 'Camión hasta 5 t', value: 'desde 1,7 €/km' },
      { label: 'Camión hasta 10 t', value: 'desde 2,1 €/km' },
      { label: 'Tráiler hasta 22 t', value: 'desde 1,5 €/km' },
      { label: 'Tándem hasta 120 m³', value: 'desde 1,7 €/km' },
      { label: 'Tráiler frigorífico 22 t', value: 'desde 1,7 €/km' },
      { label: 'Volquete / camión de cereal', value: 'desde 2,1 €/km' },
      { label: 'Cisterna', value: 'desde 2,1 €/km' },
      { label: 'Portacoches', value: 'desde 0,9 €/km' },
      { label: 'Camión grúa', value: 'desde 2,1 €/km' },
      { label: 'Góndola (carga sobredimensionada)', value: 'desde 2,1 €/km' },
      { label: 'Grúa móvil', value: 'a consultar' },
    ],
    extraTitle: 'Mudanza y servicios adicionales',
    extraRows: [
      { label: 'Mudanza, vehículo completo 15–20 m³', value: 'desde 1,3 €/km' },
      { label: 'Grupaje por Ucrania', value: 'desde 0,4 €/km' },
      { label: 'Mozo de carga', value: 'desde 6 €/h', note: 'mínimo 2 horas' },
    ],
    europeTitle: 'Europa',
    europeRows: [
      { label: 'Furgoneta hasta 2 t', value: 'desde 1,2 €/km' },
      { label: 'Tráiler 22 t', value: 'desde 1,5 €/km' },
      { label: 'Palé hasta 300 kg (grupaje)', value: 'desde 0,4 €/km' },
      { label: 'Ucrania – Polonia, tráiler', value: 'desde 1.000 €' },
      { label: 'Ucrania – Alemania, tráiler', value: 'desde 2.000 €' },
    ],
    note: 'Los precios son orientativos y pueden cambiar. El importe final depende de la carga, la ruta y la fecha.',
    factorsTitle: 'Qué influye en el precio',
    factors: [
      'Distancia y tipo de vehículo',
      'Peso, volumen y particularidades de la carga',
      'Número de puntos de carga y descarga',
      'Mozos, trampilla elevadora, espera',
      'Vehículos libres en la zona y cargas de retorno',
      'Urgencia',
    ],
    faq: [
      {
        q: '¿Por qué los precios ponen «desde»?',
        a: 'La tarifa «desde» es el mínimo de un vehículo completo en una ruta con demanda. Sin carga de retorno, con varias paradas o con mozos sale más caro.',
      },
      {
        q: '¿Puede cambiar el precio después de acordarlo?',
        a: 'No, si los datos de la carga y la ruta no cambian: escribimos el precio en la orden de transporte.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Contacto: teléfono, Viber, Telegram, WhatsApp',
      description: 'Teléfono, Viber, Telegram, WhatsApp y correo de GR Logistics. Kiev, Ucrania, y Eslovenia.',
    },
    h1: 'Contacto',
    lead: 'Llame o escríbanos por su aplicación preferida. Para el presupuesto, indique la ruta, el peso y el volumen de la carga.',
    aboutTitle: 'Quiénes somos',
    about: [
      'GR Logistics organiza transporte de mercancías por Ucrania y al extranjero: por carretera, mar y aire. Elegimos el vehículo según la carga: de la furgoneta al tráiler, góndola, portacoches o camión grúa. También tramitamos la aduana en Ucrania y en Europa.',
      'Estamos presentes en Ucrania, Polonia y Eslovenia. Trabajamos con empresas y particulares.',
    ],
    hours: 'Las solicitudes de la web nos llegan al instante a Telegram',
  },

  thanksPage: {
    meta: { title: 'Gracias por su solicitud', description: 'Solicitud recibida.' },
    h1: 'Gracias, hemos recibido su solicitud',
    lead: 'El gestor le llamará, concretará los detalles y le dará el precio. Si es urgente, llame o escriba.',
    next: 'Qué pasa ahora',
  },
}
