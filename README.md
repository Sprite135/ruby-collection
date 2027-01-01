# Ruby Collection - Prototipo de catálogo (React)

Prototipo de página web en React + Vite para el catálogo de **Ruby Collection**.

## Qué incluye

- Catálogo con los 13 productos extraídos del PDF.
- Filtros por categoría, búsqueda y ordenamiento por precio/nombre.
- Vista de detalle por producto (modal) con tallas, precio y promo.
- "Pedido" simple en pantalla + botón para enviar el pedido por WhatsApp.
- Diseño responsive (móvil y escritorio).

## Ejecutar el proyecto

Requiere Node.js instalado.

```bash
npm install
npm run dev
```

Luego abre la URL que muestre Vite (normalmente `http://localhost:5173`).

## Personalizar

- **Número de WhatsApp:** edita la constante `WHATSAPP_NUMBER` en `src/App.jsx`.
- **Productos:** edita `src/data/products.js`.
- **Imágenes:** están en `public/images/` (se tomaron de las páginas del catálogo PDF).

## Nota

Este es un prototipo basado en la lectura del PDF del catálogo. Los colores/estampados se muestran como "varios" porque en el catálogo aparecen visualmente; se pueden detallar por producto en `src/data/products.js`.
