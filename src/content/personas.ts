// Persona-based landing configs. Each landing is a target for a specific Ads campaign.

import {
  Briefcase, Trophy, MapPinned, Heart,
  FileText, Wifi, Car, Clock, Users, Coffee, Bed, ShieldCheck, PawPrint, Home, Utensils,
  type LucideIcon,
} from "lucide-react";

export type PersonaKey = "trabajo" | "torneo" | "ruta9" | "familia";

export interface Benefit {
  icon: LucideIcon;
  title: string;
  text: string;
}

export interface Testimonial {
  // Shown only once the owner confirms the quote comes from a real guest.
  verified?: boolean;
  name: string;
  role: string;
  quote: string;
}

export interface PersonaFaq {
  q: string;
  a: string;
}

export interface PersonaConfig {
  key: PersonaKey;
  slug: string;            // URL slug under /alojamiento/
  icon: LucideIcon;
  // Selector card copy (home):
  cardTitle: string;
  cardLabel: string;       // "Viajantes", "Equipos", etc.
  cardChips: string[];     // 2 short chips shown on the card
  // Landing copy:
  eyebrow: string;
  title: string;
  subtitle: string;
  heroImage: string;
  whatsappMessage: string; // pre-filled WhatsApp text
  benefits: Benefit[];
  testimonials: Testimonial[];
  faqs: PersonaFaq[];
  // SEO:
  seoTitle: string;
  seoDescription: string;
  keywords: string;
}

// Number and link builder live in src/lib/whatsapp (single source of truth).

export const personas: Record<PersonaKey, PersonaConfig> = {
  trabajo: {
    key: "trabajo",
    slug: "trabajo",
    icon: Briefcase,
    cardTitle: "Vengo por trabajo",
    cardLabel: "Viajantes y empresas",
    cardChips: ["Factura A/B", "WiFi premium"],
    eyebrow: "Para viajantes y empresas",
    title: "El apart de los viajantes en Marcos Juárez",
    subtitle:
      "Llegás tarde, salís temprano, necesitás factura y WiFi que ande. Acá tenés todo eso, sin recepción ni esperas.",
    heroImage: "/images/gallery2.jpg",
    whatsappMessage:
      "Hola, vengo por trabajo a Marcos Juárez y necesito disponibilidad en Esmeralda Apart. ¿Pueden confirmarme precio y factura?",
    benefits: [
      { icon: FileText, title: "Factura A o B", text: "Para empresas y particulares. La enviamos por email una vez acreditado el pago." },
      { icon: Wifi, title: "WiFi para trabajar", text: "Conexión WiFi en cada departamento para videollamadas y trabajo remoto." },
      { icon: Clock, title: "Check-in 24 h sin esperas", text: "Acceso electrónico. Llegás de noche o de madrugada, entrás directo." },
      { icon: Car, title: "Cochera a coordinar", text: "Cochera privada previa coordinación y sujeta a disponibilidad." },
    ],
    testimonials: [
      { name: "Federico G.", role: "Viajante comercial · Rosario", quote: "Vengo cada 15 días. Llego a la 1 AM, entro solo, factura en la casilla al toque. Es lo más práctico que encontré." },
      { name: "Marina S.", role: "Gerente de zona · Buenos Aires", quote: "Reservé para todo el equipo. WiFi excelente, cochera asegurada y facturación impecable. Lo recomiendo a colegas." },
    ],
    faqs: [
      { q: "¿Emiten factura A o B?", a: "Sí, emitimos factura A o B para empresas y particulares. La enviamos por email una vez acreditado el pago; pasanos CUIT, razón social y condición frente al IVA." },
      { q: "¿Cómo es la tarifa para estadías largas?", a: "La tarifa depende de las fechas y la duración. Para estadías largas o reservas recurrentes, escribinos por WhatsApp y te pasamos el valor." },
      { q: "¿Puedo llegar fuera del horario de check-in?", a: "Sí, el check-in es 24 h con acceso electrónico. Te enviamos las instrucciones antes de llegar." },
      { q: "¿La cochera está garantizada?", a: "La coordinamos previo a tu llegada según disponibilidad. Estacionar frente al Apart también es seguro." },
    ],
    seoTitle: "Apart para viajantes en Marcos Juárez · Factura A/B | Esmeralda Apart",
    seoDescription:
      "Departamentos para viajantes en Marcos Juárez con factura A/B, WiFi, cochera a coordinar y check-in 24 h. Reservá directo.",
    keywords: "apart viajantes Marcos Juárez, apart con factura Marcos Juárez, alojamiento corporativo Marcos Juárez",
  },

  torneo: {
    key: "torneo",
    slug: "torneo",
    icon: Trophy,
    cardTitle: "Vengo a un torneo",
    cardLabel: "Equipos y deportistas",
    cardChips: ["Grupos", "Cochera"],
    eyebrow: "Para equipos y deportistas",
    title: "Tu base para el torneo en Marcos Juárez",
    subtitle:
      "Vienen en grupo, juegan temprano y necesitan descansar bien. Departamentos para hasta 4 personas, en el centro y con ingreso a cualquier hora.",
    heroImage: "/images/gallery3.jpg",
    whatsappMessage:
      "Hola, venimos a un torneo a Marcos Juárez. Somos un grupo y queremos consultar disponibilidad y tarifa.",
    benefits: [
      { icon: Users, title: "Espacios para grupos", text: "Departamentos para hasta 4 personas. Coordinamos varias unidades juntas." },
      { icon: Bed, title: "Descanso real entre partidos", text: "Aire acondicionado frío/calor y un ambiente tranquilo para recuperar energías." },
      { icon: Car, title: "Cochera a coordinar", text: "Cochera privada previa coordinación y sujeta a disponibilidad. También se puede estacionar frente al Apart." },
      { icon: Clock, title: "Check-in 24 h", text: "Acceso electrónico: llegan a la hora que sea y entran directo." },
    ],
    testimonials: [
      { name: "DT Equipo Sub-17", role: "Visitante · Liga Cordobesa", quote: "Reservamos para todo el plantel. Cocheras, espacio para hidratación, y descanso real entre partidos. Volvemos seguro." },
      { name: "Lucía P.", role: "Padel amateur · San Francisco", quote: "Vinimos por un torneo de fin de semana. Llegamos viernes a la noche y ya entramos solos. Cómodo y a metros del club." },
    ],
    faqs: [
      { q: "¿Tienen capacidad para todo el equipo?", a: "Sí, coordinamos varias unidades para grupos. Decinos cuántas personas y te armamos la mejor combinación." },
      { q: "¿Cómo es la tarifa si reservamos varias unidades?", a: "Depende de las fechas y de la cantidad de departamentos. Escribinos por WhatsApp con el tamaño del grupo y te pasamos el valor." },
      { q: "¿Están cerca de los predios deportivos?", a: "Sí, en el centro de Marcos Juárez, a minutos de los clubes y polideportivos principales." },
      { q: "¿Podemos hacer late check-out el día del partido?", a: "Depende de la disponibilidad de ese día. Consultanos al reservar." },
    ],
    seoTitle: "Alojamiento para torneos en Marcos Juárez | Esmeralda Apart",
    seoDescription:
      "Departamentos para equipos y deportistas en torneos en Marcos Juárez. Varias unidades para grupos, check-in 24 h y cochera a coordinar.",
    keywords: "alojamiento torneo Marcos Juárez, alojamiento para equipos Marcos Juárez, apart deportistas Marcos Juárez",
  },

  ruta9: {
    key: "ruta9",
    slug: "ruta-9",
    icon: MapPinned,
    cardTitle: "Viajo por Ruta 9",
    cardLabel: "Parada estratégica",
    cardChips: ["1 noche", "24 h"],
    eyebrow: "Parada estratégica · Au Ruta9",
    title: "Tu parada cómoda sobre la Au Ruta9",
    subtitle:
      "A pocos minutos de la autopista. Una parada pensada para viajeros de paso —desde Uruguay o en ruta hacia/desde el norte argentino, Cuyo o Chile—. Llegás a la hora que sea, descansás bien y al amanecer seguís viaje. Sin recepción, sin trámites.",
    heroImage: "/images/hero.jpg",
    whatsappMessage:
      "Hola, estoy viajando por la Au Ruta9 y necesito 1 noche en Esmeralda Apart (ida/regreso). ¿Tienen disponibilidad?",
    benefits: [
      { icon: MapPinned, title: "A minutos de Au Ruta9", text: "Salís de la autopista y en pocos minutos ya estás descansando." },
      { icon: Clock, title: "Acceso 24 h sin recepción", text: "Llegás a las 3 AM o a las 11 PM, da igual. Entrás solo con tu código." },
      { icon: Car, title: "Cochera a coordinar", text: "Cochera privada previa coordinación y sujeta a disponibilidad." },
      { icon: ShieldCheck, title: "Ideal para 1 noche", text: "Podés reservar una sola noche para cortar el viaje y seguir al día siguiente." },
    ],
    testimonials: [
      { name: "Carlos M.", role: "Camionero · Tucumán-Buenos Aires", quote: "Hago este tramo seguido. Encontré mi parada fija. Llego, duermo, sigo. Sin vueltas." },
      { name: "Familia Ruiz", role: "De vacaciones · Mendoza-Mar del Plata", quote: "Veníamos cansados con los chicos. Llegamos a las 11 de la noche y al toque estábamos descansando. Perfecto para cortar el viaje." },
    ],
    faqs: [
      { q: "¿A qué distancia están de la Au Ruta9?", a: "A pocos minutos del acceso a Marcos Juárez desde la autopista. Te pasamos la ubicación exacta al confirmar." },
      { q: "¿Puedo reservar solo 1 noche?", a: "Sí, podés reservar una sola noche para cortar el viaje." },
      { q: "¿Hay alguien si llego de madrugada?", a: "El check-in es 100% electrónico. Recibís un código y entrás solo, a cualquier hora." },
      { q: "¿Dónde dejo el auto?", a: "Coordinamos cochera privada según disponibilidad. Frente al Apart también es zona muy segura." },
      { q: "¿Puedo pagar desde Uruguay o en pesos uruguayos?", a: "Sí, aceptamos pagos en pesos uruguayos con Prex Uruguay. Escribinos por WhatsApp antes de confirmar para coordinar el pago." },
    ],
    seoTitle: "Apart sobre Ruta 9 en Marcos Juárez · Parada 24 h | Esmeralda Apart",
    seoDescription:
      "Departamentos a minutos de la Au Ruta9 en Marcos Juárez. Check-in 24 h, cochera a coordinar y estadías de 1 noche. Ideal para parar en el viaje.",
    keywords: "apart ruta 9 Marcos Juárez, parada ruta 9 Córdoba, alojamiento autopista 9, dormir en Marcos Juárez de paso",
  },

  familia: {
    key: "familia",
    slug: "familia",
    icon: Heart,
    cardTitle: "Visito familia",
    cardLabel: "Estadías cómodas",
    cardChips: ["Pet friendly", "Espacios amplios"],
    eyebrow: "Para visitas familiares",
    title: "Tu departamento cuando venís a visitar familia",
    subtitle:
      "Comodidad, privacidad y libertad. Tu base propia para venir a Marcos Juárez sin invadir a nadie, con la familia cerca y tu mascota incluida.",
    heroImage: "/images/gallery4.jpg",
    whatsappMessage:
      "Hola, vengo a visitar familia a Marcos Juárez y quiero consultar disponibilidad en Esmeralda Apart.",
    benefits: [
      { icon: Home, title: "Tu propio espacio", text: "Departamentos para hasta 4 personas. Vas y venís sin horarios, sin molestar a nadie." },
      { icon: PawPrint, title: "Pet friendly", text: "Tu mascota es parte de la familia. Recibimos mascotas pequeñas previa consulta." },
      { icon: Utensils, title: "Cocina equipada", text: "Heladera, anafe, microondas y vajilla completa. Comés cuando querés." },
      { icon: Coffee, title: "Cómodo y tranquilo", text: "Ambiente silencioso, blackout, AC y todo lo que necesitás para descansar de verdad." },
    ],
    testimonials: [
      { name: "Sofía R.", role: "De visita · Córdoba Capital", quote: "Vengo a ver a mis viejos cada 2 meses. Ya no quiero quedarme en otro lado. Privacidad total y a 5 cuadras de su casa." },
      { name: "Diego y Pau", role: "Visita con perro · Rosario", quote: "Buscábamos algo pet friendly y cómodo. Acá lo encontramos. Volvemos seguro." },
    ],
    faqs: [
      { q: "¿Aceptan mascotas?", a: "Sí, recibimos mascotas pequeñas previa consulta. Avisanos al reservar para coordinar el ingreso." },
      { q: "¿Cuántas personas entran cómodas?", a: "Hasta 4 personas por departamento. Si son más, coordinamos varias unidades según disponibilidad." },
      { q: "¿Está cerca del centro?", a: "Sí, en pleno centro de Marcos Juárez. A pocas cuadras de comercios, restaurantes y zonas residenciales." },
      { q: "¿Puedo recibir visitas?", a: "Sí, dentro del departamento. Pedimos respetar el descanso de los demás huéspedes." },
    ],
    seoTitle: "Departamento para visitar familia en Marcos Juárez · Pet Friendly | Esmeralda Apart",
    seoDescription:
      "Departamentos cómodos y pet friendly para tu visita familiar en Marcos Juárez. Tu propio espacio, cocina equipada y privacidad total.",
    keywords: "departamento para visita familiar Marcos Juárez, alojamiento pet friendly Marcos Juárez, apart familia Córdoba",
  },
};

export const personaList: PersonaConfig[] = [
  personas.trabajo,
  personas.torneo,
  personas.ruta9,
  personas.familia,
];

export { whatsappLink } from "@/lib/whatsapp";

