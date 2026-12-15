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

- **WhatsApp:** cambia `whatsapp: "573000000000"` por el número real (con 57, sin `+` ni espacios). ⚠️ Hoy es un número provisional.
- **Fin de las ofertas:** pon una fecha en `offersEnd` (por ejemplo `"2026-12-21T23:59:00-05:00"`). Si está vacío, cuenta hasta el domingo a las 11:59 p. m.
- **Ofertas:** productos con `offer: true`. Agrega la foto en `assets/img/` y ponla en `image`.
- **Catálogo:** los productos marcados con `demo: true` son **de ejemplo** (nombres y precios de referencia). Reemplázalos por los reales.
- **Precio anterior:** usa `compareAt` para mostrar el precio tachado y el % de descuento.

## Logo

El logo actual es **provisional** (hexágono con montañas + logotipo tipográfico). Para usar el logo oficial, guarda la imagen en `assets/img/logo.png` y reemplaza los `<svg class="logo__mark">` de `index.html` por `<img src="assets/img/logo.png" alt="Suplementos Medellín" class="logo__mark">`.
