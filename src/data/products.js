export const products = [
  {
    id: 'agenda-creative',
    name: 'Agenda Personalizada Creative',
    shortName: 'Agenda Creative',
    description: 'Tapa dura laminada, 200 páginas, papel 120g',
    longDescription:
      'Una agenda hecha para acompañarte todo el año. Encuadernación artesanal, tapa dura laminada mate y papel de 120g que se siente increíble al escribir. Cada ejemplar se personaliza a mano con tu nombre o frase favorita en nuestro estudio de Bogotá.',
    price: 85000,
    category: 'Agendas',
    badge: 'Favorito',
    badgeTone: 'mint',
    emoji: '📓',
    art: 'agenda',
    rating: '4.9',
    reviews: 128,
    includes: [
      'Tapa dura laminada mate',
      '200 páginas papel ecológico 120g',
      'Planificador mensual y semanal',
      '2 hojas de stickers',
      'Separador de cinta de seda',
      'Caja de regalo rígida',
    ],
  },
  {
    id: 'poster-botanico',
    name: 'Poster Ilustrado Botánico A3',
    shortName: 'Poster Botánico',
    description: 'Impresión fine art en papel algodón',
    longDescription:
      'Ilustración botánica original impresa en fine art sobre papel de algodón de 300g. Tonos tierra y verdes suaves que llenan de calma cualquier espacio. Formato A3, listo para enmarcar o colgar con pinzas de madera.',
    price: 38000,
    category: 'Posters',
    badge: null,
    badgeTone: null,
    emoji: '🖼️',
    art: 'poster',
    rating: '4.8',
    reviews: 96,
    includes: [
      'Impresión fine art 300g',
      'Papel algodón de archivo',
      'Formato A3 (29,7 × 42 cm)',
      'Tintas pigmentadas resistentes',
      'Borde blanco para enmarcar',
      'Tubo rígido de protección',
    ],
  },
  {
    id: 'kit-eventos',
    name: 'Kit Papelería para Eventos',
    shortName: 'Kit para Eventos',
    description: 'Invitaciones, menús y tarjetas personalizadas',
    longDescription:
      'Todo lo que necesitas para un evento inolvidable: invitaciones, menús, tarjetas de mesa y agradecimientos, coordinados en una misma paleta. Diseñamos contigo cada detalle y lo imprimimos en papeles texturizados de alta calidad.',
    price: 95000,
    category: 'Eventos',
    badge: null,
    badgeTone: null,
    emoji: '🎀',
    art: 'eventos',
    rating: '5.0',
    reviews: 74,
    includes: [
      '20 invitaciones personalizadas',
      '20 menús y tarjetas de mesa',
      'Sobre con sello de cera',
      'Cinta de seda a juego',
      'Papel texturizado premium',
      'Asesoría de diseño 1:1',
    ],
  },
  {
    id: 'planner-semanal',
    name: 'Planner Semanal de Escritorio',
    shortName: 'Planner Semanal',
    description: '52 hojas desprendibles, diseño minimalista',
    longDescription:
      'Cincuenta y dos hojas desprendibles para organizar tu semana sin ruido visual. Diseño minimalista con espacio para prioridades, pendientes y notas. El compañero perfecto para tu escritorio, con base rígida y encolado artesanal.',
    price: 65000,
    category: 'Planners',
    badge: 'Nuevo',
    badgeTone: 'pink',
    emoji: '🗓️',
    art: 'planner',
    rating: '4.9',
    reviews: 53,
    includes: [
      '52 hojas desprendibles',
      'Diseño semanal minimalista',
      'Base rígida reutilizable',
      'Papel marfil 100g',
      'Espacio para prioridades',
      'Encolado artesanal',
    ],
  },
  {
    id: 'cuaderno-bocetos',
    name: 'Cuaderno de Bocetos A5',
    shortName: 'Cuaderno A5',
    description: 'Hojas lisas marfil, encuadernación cosida',
    longDescription:
      'Hojas lisas color marfil de 160g y encuadernación cosida a mano que abre completamente en plano. Ideal para bocetos, ideas y journaling. Tamaño A5 para llevarlo a todas partes sin que pese.',
    price: 42000,
    category: 'Agendas',
    badge: null,
    badgeTone: null,
    emoji: '✏️',
    art: 'cuaderno',
    rating: '4.7',
    reviews: 41,
    includes: [
      'Hojas lisas marfil 160g',
      'Encuadernación cosida a mano',
      'Abre completamente en plano',
      'Formato A5 (148 × 210 mm)',
      'Cubierta flexible texturizada',
      'Cinta señaladora incluida',
    ],
  },
]

export const categories = ['Todos', 'Agendas', 'Posters', 'Eventos', 'Planners']

export const timeSlots = ['7:00 - 9:00 AM', '10:00 AM - 1:00 PM', '2:00 - 5:00 PM']

export const paymentMethods = ['Nequi', 'Daviplata', 'Bancolombia']

export const WHATSAPP_NUMBER = '573000000000'

export const findProduct = (id) => products.find((product) => product.id === id)
