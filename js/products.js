/*
 * Productos de Suplementos Medellín
 * ---------------------------------------------------------------
 * El sitio muestra dos segmentos: "creatina" y "proteina".
 * Cada producto va en UN segmento (campo `segment`). Si un combo de
 * proteína también trae creatina, ponle `withCreatine: true` y la tarjeta
 * muestra la etiqueta "Incluye creatina".
 *
 * - price: pesos colombianos (COP), sin puntos.
 * - image: foto en assets/img/ (cuadrada, ideal 720 x 720).
 * - demo: true marca un precio de prueba que falta confirmar.
 * - El botón "Comprar" abre WhatsApp con el nombre y el precio del producto.
 */

window.STORE = {
  // Número de WhatsApp en formato internacional, sin "+" ni espacios.
  whatsapp: "573012837129",
};

window.PRODUCTS = [
  // ---------------- CREATINA ----------------
  {
    id: "creatina-platinum-60",
    segment: "creatina",
    name: "Creatina Platinum 60 servicios",
    brand: "MuscleTech",
    price: 119000, // precio de prueba
    detail: "5 g por servicio · sabor red berry",
    image: "assets/img/producto-creatina-platinum.jpg",
    demo: true,
  },
  {
    id: "combo-creatine120-goldstandard-whey",
    segment: "creatina",
    name: "Combo Creatine 120 serv + Gold Standard 100% Whey 10 serv",
    brand: "Optimum Nutrition",
    price: 250000,
    detail: "Creatina de 120 servicios + proteína de 10 servicios",
    image: "assets/img/combo-creatine120-goldstandard-whey.jpg",
  },

  // ---------------- PROTEÍNA ----------------
  {
    id: "nitrotech-whey-gold-2lb",
    segment: "proteina",
    name: "Nitro Tech Whey Gold 2 lb",
    brand: "MuscleTech",
    price: 199000, // precio de prueba
    detail: "24 g de proteína por servicio · chocolate",
    image: "assets/img/producto-nitrotech-whey-gold-2lb.jpg",
    demo: true,
  },
  {
    id: "combo-gold-standard-isolate-creatine",
    segment: "proteina",
    withCreatine: true,
    name: "Combo Gold Standard Isolate 5 lb + Creatine Optimum 60 serv",
    brand: "Optimum Nutrition",
    price: 580000,
    detail: "Proteína aislada de 5 lb + creatina de 60 servicios",
    image: "assets/img/combo-gold-standard-isolate-creatine.jpg",
  },
  {
    id: "combo-gold-standard-isolate-amino-energy",
    segment: "proteina",
    name: "Combo Gold Standard 100% Isolate 5 lb + Amino Energy 30 serv",
    brand: "Optimum Nutrition",
    price: 590000,
    detail: "Proteína aislada de 5 lb + Amino Energy de 30 servicios",
    image: "assets/img/combo-gold-standard-isolate-amino-energy.jpg",
  },
  {
    id: "combo-gold-standard-amino-energy-no-xplode",
    segment: "proteina",
    name: "Combo Gold Standard 5 lb + Amino Energy 30 serv + NO Xplode 30 serv + obsequios",
    brand: "Optimum Nutrition",
    price: 600000,
    detail: "Proteína de 5 lb + Amino Energy + pre-entreno NO Xplode + obsequios",
    image: "assets/img/combo-gold-standard-amino-energy-no-xplode.jpg",
  },
  {
    id: "combo-carnivor-creatine-hydroxycut-c4",
    segment: "proteina",
    withCreatine: true,
    name: "Combo Carnivor 4 lb + Creatine Optimum 60 serv + Hydroxycut 60 gomas + C4 Ultimate 12 serv",
    brand: "MuscleMeds",
    price: 434000,
    detail: "Proteína de res de 4 lb + creatina + Hydroxycut + pre-entreno C4",
    image: "assets/img/combo-carnivor-creatine-hydroxycut-c4.jpg",
  },
  {
    id: "combo-carnivor-mass-creatine-animal-pak",
    segment: "proteina",
    withCreatine: true,
    name: "Combo Carnivor Mass 10 lb + Creatine Optimum 60 serv + Animal Pak",
    brand: "MuscleMeds",
    price: 552000,
    detail: "Ganador de peso de 10 lb + creatina + multivitamínico Animal Pak",
    image: "assets/img/combo-carnivor-mass-creatine-animal-pak.jpg",
  },
];
