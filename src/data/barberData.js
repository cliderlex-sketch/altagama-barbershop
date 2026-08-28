export const BUSINESS_INFO = {
  name: "Altagama Barbershop",
  slogan: "Cortes de Alta Precisión & Estilo Impecable",
  whatsappNumber: "51913258486",
  displayPhone: "+51 913 258 486",
  address: "Av. Principal #742, Lima, Perú",
  schedule: "Lun - Sáb: 9:30 AM - 9:00 PM | Dom: 10:00 AM - 6:00 PM",
  instagram: "@altagama_barbershop",
  rating: "4.9",
  reviewsCount: "520+"
};

export const SERVICES = [
  {
    id: "corte-clasico",
    name: "Corte Clásico Altagama",
    price: 25,
    duration: "35 min",
    badge: "Tradicional",
    description: "Corte a tijera o máquina tradicional, perfilado de patillas y nuca, lavado capilar y peinado con pomada premium.",
    icon: "Scissors"
  },
  {
    id: "fade-pro",
    name: "Degradado / Fade Pro",
    price: 30,
    duration: "45 min",
    badge: "Top Tendencia",
    description: "Low, Mid, High o Taper Fade con terminación en navaja 'Razor Finish', textura personalizada y fijación mate.",
    icon: "Sparkles"
  },
  {
    id: "barba-ritual",
    name: "Perfilado & Ritual de Barba",
    price: 20,
    duration: "30 min",
    badge: "Relax",
    description: "Tratamiento con toalla caliente, aceites esenciales aromáticos, delineado a navaja y bálsamo hidratante.",
    icon: "Flame"
  },
  {
    id: "combo-real",
    name: "Combo Real: Corte + Barba",
    price: 45,
    duration: "60 min",
    badge: "Recomendado ⭐",
    popular: true,
    description: "La experiencia completa: Corte o Fade a elección + Ritual de Barba + Exfoliación rápida y toalla caliente.",
    icon: "Crown"
  },
  {
    id: "corte-junior",
    name: "Corte Infantil / Junior",
    price: 20,
    duration: "30 min",
    badge: "Kids",
    description: "Para los pequeños reyes del hogar (hasta 12 años). Estilo moderno, paciencia y máxima dedicación.",
    icon: "Smile"
  },
  {
    id: "facial-black-mask",
    name: "Limpieza Facial Black Mask",
    price: 25,
    duration: "30 min",
    badge: "Cuidado Facial",
    description: "Vapor de ozono, mascarilla de carbón activado para extracción de puntos negros e hidratación con sérum.",
    icon: "ShieldCheck"
  }
];

export const BARBERS = [
  {
    id: "cualquiera",
    name: "Cualquier Profesional Disponible",
    role: "Primer Barbero Libre",
    experience: "Asignación rápida",
    avatar: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=400&q=80",
    badge: "⚡ Más Rápido",
    rating: 5.0,
    specialty: "Todos los estilos"
  },
  {
    id: "barbero-1",
    name: "César 'El Maestro'",
    role: "Master Barber",
    experience: "7 años de experiencia",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    badge: "⭐ Especialista en Fade",
    rating: 4.9,
    specialty: "Degradados militares, Skin Fade, Taper y Diseños a navaja"
  },
  {
    id: "barbero-2",
    name: "Alexander 'Style'",
    role: "Senior Barber & Stylist",
    experience: "5 años de experiencia",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    badge: "🧔 Experto en Barba",
    rating: 4.9,
    specialty: "Perfilado de barba tradicional, tijera clásica y visagismo"
  }
];

export const TIME_SLOTS = [
  { time: "09:30 AM", period: "mañana" },
  { time: "10:15 AM", period: "mañana" },
  { time: "11:00 AM", period: "mañana" },
  { time: "11:45 AM", period: "mañana" },
  { time: "12:30 PM", period: "mañana" },
  { time: "02:00 PM", period: "tarde" },
  { time: "02:45 PM", period: "tarde" },
  { time: "03:30 PM", period: "tarde" },
  { time: "04:15 PM", period: "tarde" },
  { time: "05:00 PM", period: "tarde" },
  { time: "05:45 PM", period: "tarde" },
  { time: "06:30 PM", period: "tarde" },
  { time: "07:15 PM", period: "noche" },
  { time: "08:00 PM", period: "noche" },
  { time: "08:40 PM", period: "noche" }
];

export const REVIEWS = [
  {
    id: 1,
    name: "Rodrigo Morales",
    comment: "La mejor barbería de la zona. El fade de César es una obra de arte y la atención con toalla caliente es de otro nivel.",
    stars: 5,
    date: "Hace 2 días"
  },
  {
    id: 2,
    name: "Carlos Mendoza",
    comment: "Excelente ambiente, música de primera y puntualidad estricta. El combo de corte + barba vale cada sol.",
    stars: 5,
    date: "Hace 4 días"
  },
  {
    id: 3,
    name: "Gianfranco Vega",
    comment: "Muy fácil reservar por la web. Llegué a mi hora y me atendieron al instante sin esperar.",
    stars: 5,
    date: "Hace 1 semana"
  }
];

export const FAQS = [
  {
    question: "¿Cómo confirman mi cita reservada?",
    answer: "Al presionar 'Reservar Cita', se abrirá WhatsApp con el mensaje estructurado de tu cita. Nuestro equipo te responderá en menos de 5 minutos confirmando la disponibilidad."
  },
  {
    question: "¿Qué métodos de pago aceptan?",
    answer: "Aceptamos efectivo, Yape, Plin, tarjetas de débito/crédito (Visa, Mastercard) y transferencias bancarias."
  },
  {
    question: "¿Qué pasa si llego tarde o necesito cancelar?",
    answer: "Damos una tolerancia de 10 minutos. Si necesitas reprogramar o cancelar, solo escríbenos por WhatsApp con anticipación."
  },
  {
    question: "¿Tienen estacionamiento?",
    answer: "Sí, contamos con espacio seguro para autos y motocicletas justo frente al local."
  }
];
