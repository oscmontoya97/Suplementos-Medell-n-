# Suplementos Medellín · Sitio web

Sitio sencillo de **Suplementos Medellín** con dos secciones, **Creatina** y **Proteína**. Cada producto tiene un botón **Comprar** que abre WhatsApp con el nombre y el precio del producto.
Es un sitio estático (HTML, CSS y JavaScript, sin dependencias) pensado primero para celular.

- **Sitio publicado:** https://oscmontoya97.github.io/Suplementos-Medell-n-/ (GitHub Pages, rama `main`, carpeta raíz). La dirección distingue mayúsculas.
- **Ver en local:** abre `index.html` en el navegador.

## Estructura

```
index.html        Página
css/styles.css    Estilos
js/products.js    Número de WhatsApp y productos
js/app.js         Pinta los productos y arma los enlaces de WhatsApp
assets/img/       Logo y fotos de productos
```

## Cómo agregar o cambiar productos

Edita `js/products.js`. Cada producto lleva:

- `segment`: `"creatina"` o `"proteina"`, según la sección donde aparece.
- `withCreatine: true`: para combos de proteína que también traen creatina. Muestra la etiqueta "Incluye creatina".
- `name`, `brand`, `price` (en pesos, sin puntos), `detail` (una línea corta) e `image` (foto cuadrada en `assets/img/`).
- `demo: true`: marca un precio de prueba que falta confirmar. Hoy lo tienen Nitro Tech Whey Gold y Creatina Platinum.

Las fotos de los combos vienen de una captura de otra tienda y conservan sus etiquetas de precio. Reemplázalas por fotos propias o con permiso.
