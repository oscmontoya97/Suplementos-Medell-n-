/*
 * Catálogo de Suplementos Medellín
 * ---------------------------------------------------------------
 * - Las OFERTAS (offer: true) son las reales de la semana.
 * - El resto del catálogo es CONTENIDO DE EJEMPLO: nombres, precios
 *   y disponibilidad deben reemplazarse por los reales de la tienda.
 * - Para usar una foto real, agrega `image: "assets/img/archivo.jpg"`.
 *   Si no hay imagen, el sitio dibuja un envase con el color `tone`.
 * - Precios en pesos colombianos (COP), sin puntos.
 */

window.STORE = {
  // Número de WhatsApp en formato internacional, sin "+" ni espacios.
  // PROVISIONAL: reemplazar por el número real de la tienda.
  whatsapp: "573000000000",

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
  // ---------------- OFERTAS REALES DE LA SEMANA ----------------
  {
    id: "creatina-platinum-60",
    name: "Creatina Platinum 60 servicios",
    brand: "MuscleTech",
    category: "creatinas",
    goals: ["musculo", "energia"],
    price: 119000,
    flavor: "Con sabor",
    size: "60 servicios",
    offer: true,
    offerNote: "No incluye envío",
    image: "assets/img/oferta-creatina-platinum.jpg",
    tone: "#1b1f2a",
    desc: "Creatina monohidratada micronizada y ultra pura: 5 g por servicio para apoyar fuerza, tamaño y recuperación.",
  },
  {
    id: "combo-nitrotech-creatina",
    name: "Combo Nitro Tech Whey Gold 2 lb + Creatina Platinum",
    brand: "MuscleTech",
    category: "combos",
    goals: ["musculo", "recuperacion"],
    price: 269000,
    flavor: "Chocolate",
    size: "2 lb + creatina",
    offer: true,
    offerNote: "No incluye envío",
    image: "assets/img/oferta-combo-nitrotech-creatina.jpg",
    tone: "#1b1f2a",
    desc: "Proteína Nitro Tech Whey Gold de 2 lb sabor chocolate (24 g de proteína y 5,4 g de BCAAs por servicio) más Creatina Platinum.",
  },

  // ---------------- CATÁLOGO DE EJEMPLO (reemplazar) ----------------
  { id: "nitrotech-whey-gold-5", name: "Nitro Tech Whey Gold 5 lb", brand: "MuscleTech", category: "proteinas", goals: ["musculo", "recuperacion"], price: 329000, flavor: "Chocolate", size: "5 lb", tone: "#c9a227", desc: "Proteína whey con aislado como fuente principal. 24 g de proteína por servicio.", demo: true },
  { id: "gold-standard-whey-2", name: "Gold Standard 100% Whey 2 lb", brand: "Optimum Nutrition", category: "proteinas", goals: ["musculo", "recuperacion"], price: 189000, compareAt: 209000, flavor: "Vainilla", size: "2 lb", tone: "#b8892b", desc: "Una de las proteínas whey más reconocidas del mundo. 24 g de proteína por servicio.", demo: true },
  { id: "iso100-2", name: "ISO100 Hydrolyzed 1.6 lb", brand: "Dymatize", category: "proteinas", goals: ["musculo", "recuperacion"], price: 219000, flavor: "Fudge brownie", size: "1.6 lb", tone: "#2a4e9b", desc: "Proteína aislada e hidrolizada de rápida absorción, baja en grasa y azúcar.", demo: true },
  { id: "syntha-6-5", name: "Syntha-6 5 lb", brand: "BSN", category: "proteinas", goals: ["musculo"], price: 289000, compareAt: 315000, flavor: "Cookies & cream", size: "5 lb", tone: "#4b5563", desc: "Mezcla de proteínas de liberación sostenida con textura cremosa.", demo: true },
  { id: "creatina-on-300", name: "Micronized Creatine 300 g", brand: "Optimum Nutrition", category: "creatinas", goals: ["musculo", "energia"], price: 109000, flavor: "Sin sabor", size: "300 g", tone: "#1e3a8a", desc: "Creatina monohidratada micronizada, sin sabor, fácil de mezclar.", demo: true },
  { id: "creatina-cell-tech", name: "Cell-Tech Creatine 3 lb", brand: "MuscleTech", category: "creatinas", goals: ["musculo", "peso"], price: 189000, flavor: "Ponche de frutas", size: "3 lb", tone: "#b91c1c", desc: "Fórmula de creatina con carbohidratos para máxima captación.", demo: true },
  { id: "c4-original", name: "C4 Original 30 servicios", brand: "Cellucor", category: "pre-entrenos", goals: ["energia"], price: 139000, compareAt: 155000, flavor: "Icy blue razz", size: "30 servicios", tone: "#0ea5e9", desc: "Pre-entreno con cafeína, beta-alanina y creatina nitrato.", demo: true },
  { id: "outlift", name: "Outlift 20 servicios", brand: "Nutrex", category: "pre-entrenos", goals: ["energia"], price: 159000, flavor: "Miami vice", size: "20 servicios", tone: "#db2777", desc: "Pre-entreno de dosis clínicas para enfoque y bombeo.", demo: true },
  { id: "serious-mass-6", name: "Serious Mass 6 lb", brand: "Optimum Nutrition", category: "ganadores", goals: ["peso", "musculo"], price: 199000, flavor: "Chocolate", size: "6 lb", tone: "#7c2d12", desc: "Ganador de peso con 1.250 calorías y 50 g de proteína por servicio.", demo: true },
  { id: "mass-tech-6", name: "Mass-Tech Extreme 2000 6 lb", brand: "MuscleTech", category: "ganadores", goals: ["peso"], price: 239000, compareAt: 259000, flavor: "Vainilla", size: "6 lb", tone: "#991b1b", desc: "Ganador de alto rendimiento con creatina y proteína de varias fuentes.", demo: true },
  { id: "bcaa-xtend", name: "Xtend BCAA 30 servicios", brand: "Scivation", category: "aminoacidos", goals: ["recuperacion"], price: 129000, flavor: "Mango", size: "30 servicios", tone: "#f97316", desc: "BCAAs 2:1:1 con electrolitos para hidratación y recuperación.", demo: true },
  { id: "glutamina-on", name: "Glutamina 300 g", brand: "Optimum Nutrition", category: "aminoacidos", goals: ["recuperacion"], price: 99000, flavor: "Sin sabor", size: "300 g", tone: "#0f766e", desc: "L-glutamina pura para apoyar la recuperación muscular.", demo: true },
  { id: "omega-3", name: "Omega 3 Fish Oil 100 cápsulas", brand: "Universal", category: "vitaminas", goals: ["bienestar"], price: 59000, flavor: "—", size: "100 cápsulas", tone: "#ca8a04", desc: "Ácidos grasos EPA y DHA para la salud cardiovascular.", demo: true },
  { id: "multivitaminico", name: "Opti-Men 90 tabletas", brand: "Optimum Nutrition", category: "vitaminas", goals: ["bienestar"], price: 129000, compareAt: 145000, flavor: "—", size: "90 tabletas", tone: "#2563eb", desc: "Multivitamínico completo para hombres activos.", demo: true },
  { id: "colageno", name: "Colágeno Hidrolizado 300 g", brand: "Universal", category: "vitaminas", goals: ["bienestar", "recuperacion"], price: 69000, flavor: "Frutos rojos", size: "300 g", tone: "#be185d", desc: "Colágeno hidrolizado con vitamina C para articulaciones, piel y cabello.", demo: true },
];
