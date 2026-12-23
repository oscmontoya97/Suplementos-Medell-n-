/*
 * Catálogo de Suplementos Medellín
 * ---------------------------------------------------------------
 * - Catálogo actual: 6 combos con los precios que envió la tienda y 2
 *   productos MuscleTech (Nitro Tech Whey Gold y Creatina Platinum) con
 *   precio de prueba (`demo: true`).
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
  // ---------------- COMBOS ----------------
  {
    id: "combo-creatine120-goldstandard-whey",
    name: "Combo Creatine 120 serv + Gold Standard 100% Whey 10 serv",
    brand: "Optimum Nutrition",
    category: "combos",
    goals: ["musculo", "recuperacion"],
    price: 250000,
    flavor: "Varios",
    size: "120 serv + 10 serv",
    image: "assets/img/combo-creatine120-goldstandard-whey.jpg",
    desc: "Creatina micronizada Optimum Nutrition de 120 servicios y proteína Gold Standard 100% Whey de 10 servicios.",
  },
  {
    id: "combo-carnivor-mass-creatine-animal-pak",
    name: "Combo Carnivor Mass 10 lb + Creatine Optimum 60 serv + Animal Pak",
    brand: "MuscleMeds",
    category: "combos",
    goals: ["peso", "musculo"],
    price: 552000,
    flavor: "Varios",
    size: "10 lb + 60 serv + Pak",
    image: "assets/img/combo-carnivor-mass-creatine-animal-pak.jpg",
    desc: "Ganador de peso Carnivor Mass de 10 lb, creatina Optimum Nutrition de 60 servicios y el multivitamínico Animal Pak.",
  },
  {
    id: "combo-carnivor-creatine-hydroxycut-c4",
    name: "Combo Carnivor 4 lb + Creatine Optimum 60 serv + Hydroxycut 60 gomas + C4 Ultimate 12 serv",
    brand: "MuscleMeds",
    category: "combos",
    goals: ["musculo", "energia"],
    price: 434000,
    flavor: "Varios",
    size: "4 lb + 60 serv + 60 gomas + 12 serv",
    image: "assets/img/combo-carnivor-creatine-hydroxycut-c4.jpg",
    desc: "Proteína aislada de res Carnivor de 4 lb, creatina Optimum Nutrition de 60 servicios, Hydroxycut Hardcore Ultra Shred en gomas y el pre-entreno C4 Ultimate.",
  },
  {
    id: "combo-gold-standard-amino-energy-no-xplode",
    name: "Combo Gold Standard 5 lb + Amino Energy 30 serv + NO Xplode 30 serv + obsequios",
    brand: "Optimum Nutrition",
    category: "combos",
    goals: ["musculo", "energia", "recuperacion"],
    price: 600000,
    flavor: "Varios",
    size: "5 lb + 30 serv + 30 serv",
    image: "assets/img/combo-gold-standard-amino-energy-no-xplode.jpg",
    desc: "Proteína Gold Standard 100% Whey de 5 lb, Amino Energy de 30 servicios, el pre-entreno NO Xplode de 30 servicios y obsequios.",
  },
  {
    id: "combo-gold-standard-isolate-creatine",
    name: "Combo Gold Standard Isolate 5 lb + Creatine Optimum 60 serv",
    brand: "Optimum Nutrition",
    category: "combos",
    goals: ["musculo", "recuperacion"],
    price: 580000,
    flavor: "Varios",
    size: "5 lb + 60 serv",
    image: "assets/img/combo-gold-standard-isolate-creatine.jpg",
    desc: "Proteína aislada Gold Standard 100% Isolate de 5 lb y creatina micronizada Optimum Nutrition de 60 servicios.",
  },
  {
    id: "combo-gold-standard-isolate-amino-energy",
    name: "Combo Gold Standard 100% Isolate 5 lb + Amino Energy 30 serv",
    brand: "Optimum Nutrition",
    category: "combos",
    goals: ["musculo", "energia", "recuperacion"],
    price: 590000,
    flavor: "Varios",
    size: "5 lb + 30 serv",
    image: "assets/img/combo-gold-standard-isolate-amino-energy.jpg",
    desc: "Proteína aislada Gold Standard 100% Isolate de 5 lb y Amino Energy de 30 servicios para energía y recuperación.",
  },

  // ---------------- PRODUCTOS MUSCLETECH (precio de prueba) ----------------
  {
    id: "nitrotech-whey-gold-2lb",
    name: "Nitro Tech Whey Gold 2 lb",
    brand: "MuscleTech",
    category: "proteinas",
    goals: ["musculo", "recuperacion"],
    price: 199000, // precio de prueba
    flavor: "Double rich chocolate",
    size: "2 lb",
    image: "assets/img/producto-nitrotech-whey-gold-2lb.jpg",
    tone: "#c9a227",
    desc: "Proteína de suero gourmet con 24 g de proteína y 5,4 g de BCAAs por servicio.",
    demo: true,
  },
  {
    id: "creatina-platinum-60",
    name: "Creatina Platinum 60 servicios",
    brand: "MuscleTech",
    category: "creatinas",
    goals: ["musculo", "energia"],
    price: 119000, // precio de prueba (era el de la oferta de diciembre)
    flavor: "Red berry",
    size: "60 servicios",
    image: "assets/img/producto-creatina-platinum.jpg",
    tone: "#1b1f2a",
    desc: "Creatina monohidratada micronizada y ultra pura: 5 g por servicio para fuerza, tamaño y recuperación.",
    demo: true,
  },
];
