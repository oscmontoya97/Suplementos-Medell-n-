/*
 * Catálogo de Suplementos Medellín
 * ---------------------------------------------------------------
 * - Los 8 productos actuales son SINTÉTICOS, para probar el sitio:
 *   las marcas y los precios son inventados. Reemplázalos por los reales.
 * - Ofertas: agrega `offer: true` (y opcionalmente `offerNote`) a un
 *   producto para que aparezca la sección "Ofertas de la semana" con su
 *   cuenta regresiva. Sin ofertas, esa sección se oculta sola.
 * - Precio anterior: `compareAt` muestra el precio tachado y el % de descuento.
 * - Para usar una foto real, agrega `image: "assets/img/archivo.jpg"`.
 *   Si no hay imagen, el sitio dibuja un envase con el color `tone`.
 * - Precios en pesos colombianos (COP), sin puntos.
 */

window.STORE = {
  // Número de WhatsApp en formato internacional, sin "+" ni espacios.
  whatsapp: "573012837129",

  // Fecha y hora (hora de Colombia) en que terminan las ofertas de la semana.
  // Si se deja vacío, la cuenta regresiva apunta al próximo domingo a las 11:59 p. m.
  offersEnd: "",
};

window.CATEGORIES = [
  { id: "todos", label: "Todos" },
  { id: "proteinas", label: "Proteínas" },
  { id: "creatinas", label: "Creatinas" },
  { id: "pre-entrenos", label: "Pre-entrenos" },
  { id: "ganadores", label: "Ganadores de peso" },
  { id: "aminoacidos", label: "Aminoácidos" },
  { id: "vitaminas", label: "Vitaminas y salud" },
  { id: "combos", label: "Combos" },
];

window.GOALS = [
  { id: "musculo", label: "Ganar músculo", desc: "Proteínas y creatinas para construir masa magra.", icon: "💪" },
  { id: "energia", label: "Energía y rendimiento", desc: "Pre-entrenos para entrenar con todo.", icon: "⚡" },
  { id: "recuperacion", label: "Recuperación", desc: "Aminoácidos y glutamina para volver más fuerte.", icon: "🔄" },
  { id: "peso", label: "Subir de peso", desc: "Ganadores con calorías de calidad.", icon: "📈" },
  { id: "bienestar", label: "Bienestar", desc: "Vitaminas, omega 3 y colágeno para el día a día.", icon: "🌿" },
];

window.PRODUCTS = [
  // ---------------- PRODUCTOS SINTÉTICOS DE PRUEBA (reemplazar) ----------------
  {
    id: "whey-andes-2lb",
    name: "Whey Andes 2 lb",
    brand: "Andes Nutrition",
    category: "proteinas",
    goals: ["musculo", "recuperacion"],
    price: 159000,
    flavor: "Chocolate",
    size: "2 lb",
    tone: "#8a5a2b",
    desc: "Proteína de suero con 24 g de proteína por servicio. Fácil de mezclar y de buen sabor.",
    demo: true,
  },
  {
    id: "iso-volt-2lb",
    name: "Iso Volt Aislada 2 lb",
    brand: "Volt Labs",
    category: "proteinas",
    goals: ["musculo", "recuperacion"],
    price: 209000,
    flavor: "Vainilla",
    size: "2 lb",
    tone: "#2f6bff",
    desc: "Proteína aislada de rápida absorción, baja en grasa y en azúcar.",
    demo: true,
  },
  {
    id: "creatina-pura-300",
    name: "Creatina Pura 300 g",
    brand: "Prime Core",
    category: "creatinas",
    goals: ["musculo", "energia"],
    price: 99000,
    flavor: "Sin sabor",
    size: "300 g",
    tone: "#1e3a8a",
    desc: "Creatina monohidratada micronizada: 5 g por servicio, 60 servicios.",
    demo: true,
  },
  {
    id: "pre-rayo-30",
    name: "Pre Rayo 30 servicios",
    brand: "Volt Labs",
    category: "pre-entrenos",
    goals: ["energia"],
    price: 129000,
    flavor: "Limón",
    size: "30 servicios",
    tone: "#0ea5e9",
    desc: "Pre-entreno con cafeína, beta-alanina y citrulina para enfoque y bombeo.",
    demo: true,
  },
  {
    id: "mass-andes-6lb",
    name: "Mass Andes 6 lb",
    brand: "Andes Nutrition",
    category: "ganadores",
    goals: ["peso", "musculo"],
    price: 189000,
    flavor: "Fresa",
    size: "6 lb",
    tone: "#b91c1c",
    desc: "Ganador de peso con carbohidratos complejos y 50 g de proteína por servicio.",
    demo: true,
  },
  {
    id: "bcaa-recovery-30",
    name: "BCAA Recovery 30 servicios",
    brand: "Prime Core",
    category: "aminoacidos",
    goals: ["recuperacion"],
    price: 89000,
    flavor: "Maracuyá",
    size: "30 servicios",
    tone: "#f97316",
    desc: "Aminoácidos 2:1:1 con electrolitos para hidratarte y recuperarte.",
    demo: true,
  },
  {
    id: "omega-3-120",
    name: "Omega 3 120 cápsulas",
    brand: "Prime Core",
    category: "vitaminas",
    goals: ["bienestar"],
    price: 65000,
    flavor: "—",
    size: "120 cápsulas",
    tone: "#ca8a04",
    desc: "Aceite de pescado con EPA y DHA para el corazón y las articulaciones.",
    demo: true,
  },
  {
    id: "multi-activo-90",
    name: "Multi Activo 90 tabletas",
    brand: "Andes Nutrition",
    category: "vitaminas",
    goals: ["bienestar"],
    price: 79000,
    flavor: "—",
    size: "90 tabletas",
    tone: "#0f766e",
    desc: "Multivitamínico y minerales para personas que entrenan.",
    demo: true,
  },
];
