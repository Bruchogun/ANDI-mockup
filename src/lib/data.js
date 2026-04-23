export const routes = [
  { path: '/', label: 'Inicio', showInNav: true },
  { path: '/tienda', label: 'Tienda', showInNav: true },
  { path: '/aprende', label: 'Aprende', showInNav: true },
  { path: '/contacto', label: 'Contacto', showInNav: true },
  { path: '/checkout', label: 'Compra', showInNav: false }
];

export const formatPrice = (value) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(value);

export const metrics = [
  { value: '500', label: 'usuarios activos como meta del piloto' },
  { value: '3', label: 'departamentos para el despliegue inicial' },
  { value: '80%', label: 'objetivo de satisfacción de usabilidad' }
];

export const personas = [
  {
    name: 'Olga, 67 años',
    title: 'Adulto mayor urbano',
    summary:
      'Necesita un sitio claro para comprar un equipo sencillo, recibir ayuda y empezar a usarlo sin miedo.',
    needs: ['Texto legible', 'Asesoría humana', 'Botones grandes']
  },
  {
    name: 'Jaime, 52 años',
    title: 'Habitante rural',
    summary:
      'Busca conectividad, batería duradera y un proceso de compra simple con acompañamiento remoto.',
    needs: ['Bajo consumo de datos', 'Soporte por voz o WhatsApp', 'Entrega clara']
  }
];

export const homeBenefits = [
  {
    eyebrow: 'Compra guiada',
    title: 'Menos opciones, mejores decisiones',
    text: 'La experiencia prioriza un catálogo breve, comprensible y adaptado a necesidades cotidianas.'
  },
  {
    eyebrow: 'Accesibilidad',
    title: 'Diseño pensado para personas reales',
    text: 'Contraste, tamaño, lenguaje simple y rutas directas para reducir ansiedad tecnológica.'
  },
  {
    eyebrow: 'Confianza',
    title: 'Soporte visible desde el primer clic',
    text: 'El acompañamiento aparece antes de pagar, durante la compra y después de la entrega.'
  }
];

export const shopBenefits = [
  'Compra asistida por WhatsApp o llamada',
  'Entrega con guía de primeros pasos',
  'Opciones seleccionadas para no abrumar',
  'Servicios añadidos para salud, familia y trámites'
];

export const products = [
  {
    id: 'celular-esencial',
    name: 'Celular Esencial',
    category: 'Dispositivo',
    badge: 'Más pedido',
    icon: 'A',
    tone: 'tone-coral',
    price: 389900,
    installment: 'Desde $32.492 / mes',
    description:
      'Pantalla amplia, batería duradera e interfaz amigable para mensajería, llamadas y tareas básicas.',
    details: ['Pantalla de alto contraste', 'WhatsApp listo', 'Guía impresa incluida']
  },
  {
    id: 'tablet-compania',
    name: 'Tablet Compañía',
    category: 'Dispositivo',
    badge: 'Familia',
    icon: 'B',
    tone: 'tone-forest',
    price: 549900,
    installment: 'Desde $45.825 / mes',
    description:
      'Ideal para videollamadas, aprendizaje y uso en casa con íconos grandes y acceso simplificado.',
    details: ['Pantalla grande', 'Modo lectura', 'Asistente de inicio']
  },
  {
    id: 'kit-rural',
    name: 'Kit Conexión Rural',
    category: 'Kit',
    badge: 'Bajo consumo',
    icon: 'C',
    tone: 'tone-sand',
    price: 629900,
    installment: 'Desde $52.492 / mes',
    description:
      'Equipo, accesorios y configuración pensada para contextos con conectividad variable y uso extendido.',
    details: ['Batería prolongada', 'Ajustes optimizados', 'Soporte de activación']
  },
  {
    id: 'ruta-salud',
    name: 'Ruta Salud Digital',
    category: 'Servicio',
    badge: 'Servicio',
    icon: 'D',
    tone: 'tone-sky',
    price: 79900,
    installment: 'Pago único',
    description:
      'Configuración guiada para citas médicas, contactos de emergencia y accesos rápidos a servicios.',
    details: ['Atención personalizada', 'Configuración inicial', 'Tutorial corto']
  },
  {
    id: 'acompanamiento-30',
    name: 'Acompañamiento 30 Días',
    category: 'Servicio',
    badge: 'Nuevo',
    icon: 'E',
    tone: 'tone-plum',
    price: 119900,
    installment: 'Pago único',
    description:
      'Seguimiento por un mes para resolver dudas de uso, practicar funciones y consolidar hábitos digitales.',
    details: ['Soporte semanal', 'Mensajes recordatorio', 'Resolución de dudas']
  }
];

export const tutorials = [
  {
    title: 'Primer uso sin miedo',
    text: 'Encender el equipo, reconocer botones y ajustar el tamaño del texto en pocos pasos.',
    meta: 'Video corto • 4 min'
  },
  {
    title: 'WhatsApp para hablar con la familia',
    text: 'Enviar audios, fotos y hacer videollamadas sin perderse entre menús complejos.',
    meta: 'Guía visual • 6 pasos'
  },
  {
    title: 'Citas médicas y servicios',
    text: 'Organizar accesos frecuentes y aprender la ruta más corta para trámites básicos.',
    meta: 'Tutorial práctico • 5 min'
  }
];

export const faqItems = [
  {
    question: '¿MDM Tec vende solo productos?',
    answer:
      'No. La propuesta integra producto, soporte y contenido educativo para que la compra termine en uso real.'
  },
  {
    question: '¿Cómo se reduce la barrera de desconfianza?',
    answer:
      'Con textos simples, asistencia visible, pasos cortos, demostraciones y canales familiares como WhatsApp.'
  },
  {
    question: '¿La tienda está pensada para móvil?',
    answer:
      'Sí. El mockup prioriza navegación táctil, bloques apilados y acciones claras para pantallas pequeñas.'
  }
];

export const contactChannels = [
  {
    name: 'WhatsApp Guiado',
    detail: 'Resuelve dudas de compra, configuración inicial y seguimiento después de la entrega.',
    action: 'Abrir conversación'
  },
  {
    name: 'Asesoría por llamada',
    detail: 'Ideal para personas que prefieren apoyo por voz durante la decisión de compra.',
    action: 'Solicitar llamada'
  },
  {
    name: 'Facebook Comunitario',
    detail: 'Canal útil para testimonios, anuncios, mensajes directos y tutoriales básicos.',
    action: 'Ir a la comunidad'
  }
];
