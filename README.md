# Suplementos Medellín · Sitio web

Tienda online de **Suplementos Medellín**: ofertas de la semana, catálogo con filtros, carrito y pedidos por WhatsApp.
Sitio estático (HTML + CSS + JavaScript, sin dependencias), adaptable a celular, tableta y computador.

## Ver el sitio

- **Local:** abre `index.html` en el navegador.
- **Publicar gratis con GitHub Pages:** en el repositorio ve a *Settings → Pages*, elige la rama `main` y la carpeta `/ (root)`.

## Estructura

```
index.html            Página principal
css/styles.css        Estilos (paleta azul + neutros, responsive)
js/products.js        Datos de la tienda: WhatsApp, ofertas, catálogo, categorías y objetivos
js/app.js             Interactividad: filtros, búsqueda, carrito, vista rápida, cuenta regresiva
assets/img/           Imágenes (ofertas de la semana, favicon)
```

## Secciones

1. **Portada** con la oferta destacada y cuenta regresiva.
2. **Ofertas de la semana** (no incluyen envío).
3. **Compra por objetivo**: ganar músculo, energía, recuperación, subir de peso, bienestar.
4. **Catálogo** con categorías, filtros por marca, objetivo y precio, búsqueda, orden y vista en cuadrícula o lista.
5. **Vista rápida** de cada producto.
6. **Carrito** que se guarda en el navegador y arma el pedido para enviarlo por WhatsApp.
7. **Calculadora de proteína**, **preguntas frecuentes**, Instagram y WhatsApp.

## Cómo actualizar el contenido

Todo se edita en `js/products.js`:

- **WhatsApp:** el número está en `whatsapp: "573012837129"` (con el indicativo 57, sin `+` ni espacios).
- **Fin de las ofertas:** pon una fecha en `offersEnd` (por ejemplo `"2026-12-21T23:59:00-05:00"`). Si está vacío, cuenta hasta el domingo a las 11:59 p. m.
- **Ofertas:** marca un producto con `offer: true` (y si quieres `offerNote: "No incluye envío"`). Con al menos una oferta aparecen la sección "Ofertas de la semana", la cuenta regresiva y los enlaces a ofertas; sin ofertas se ocultan solos. Las fotos de las ofertas de diciembre siguen en `assets/img/` por si las quieres reutilizar.
- **Catálogo:** hoy tiene 6 combos (fotos y precios enviados por la tienda) y 2 productos MuscleTech con precio de prueba (`demo: true`). Las fotos de los combos tienen etiquetas de precio y vienen de otra tienda: reemplázalas por fotos propias o con permiso antes de publicar.
- **Categorías:** solo se muestran las que tienen productos.
- **Precio anterior:** usa `compareAt` para mostrar el precio tachado y el % de descuento.

## Logo

El logo oficial está en `assets/img/logo.png` (fondo transparente) y `assets/img/logo-sm.png` (versión liviana para el encabezado y el pie de página). El original con fondo negro está en `assets/img/logo-fondo-negro.png`. Como el logo es plateado y azul, el encabezado es oscuro para que se lea bien.
