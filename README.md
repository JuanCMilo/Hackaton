# Creative House · Estudio de Diseño & Papelería

E-commerce mobile-first para un estudio de diseño y papelería de Bogotá. Flujo de 3 pantallas: catálogo, detalle de producto y resumen con envío del pedido por WhatsApp.

## Stack

- **React 19** + **Vite**
- **Tailwind CSS** (tema editorial pastel)
- **lucide-react** para iconografía
- **Fraunces** + **Plus Jakarta Sans** desde Google Fonts
- Ilustraciones de producto en SVG local (sin dependencias de imágenes externas)

## Ejecutar

```bash
npm install
npm run dev
```

Build de producción:

```bash
npm run build && npm run preview
```

## Funcionalidad

- **Catálogo**: búsqueda en tiempo real por nombre/descripción, filtros por categoría, cantidades por producto y barra flotante con ítems, subtotal y acceso al pedido.
- **Detalle**: favoritos y compartir funcionales, carrusel de imagen, selector de cantidad y footer fijo con add-to-cart.
- **Resumen**: edición de cantidades (al llegar a 0 el producto se elimina), datos de entrega, mensaje dedicatoria, método de pago y vista previa en vivo del mensaje de WhatsApp.
- **WhatsApp**: genera el pedido formateado con separador de miles colombiano, lo codifica con `encodeURIComponent()` y abre `https://wa.me/573000000000?text=...` en una pestaña nueva.

## Estructura

```
src/
├── App.jsx                  # Estado global del flujo (carrito, filtros, cliente, pago)
├── components/
│   ├── BottomNav.jsx        # Barra flotante + tab bar
│   ├── ProductArt.jsx       # Ilustraciones SVG editoriales
│   ├── ProductCard.jsx
│   ├── QuantityStepper.jsx
│   ├── Stepper.jsx          # 1 Selección · 2 Detalles · 3 Confirmar
│   └── Toast.jsx
├── data/products.js         # Catálogo, categorías, horarios y medios de pago
├── utils/
│   ├── format.js            # Formato COP ($85.000)
│   └── whatsapp.js          # buildWhatsAppMessage / buildWhatsAppUrl
└── views/
    ├── CatalogView.jsx
    ├── ProductDetailView.jsx
    └── CheckoutView.jsx
```

## Paleta

| Token | Hex |
| --- | --- |
| Fondo crema | `#FFF9F8` |
| Fondo exterior | `#EFE8E9` |
| Bordes | `#F2E2E4` |
| Rosa empolvado | `#FCEEEE` |
| Menta | `#CDECE0` / `#276B53` |
| Vino | `#824756` / `#3B282C` |
| Pago seleccionado | `#F3B3C3` |
| WhatsApp | `#1AC861` |

El contenedor se limita a `max-w-[430px]` y se centra con sombra suave en escritorio, ocupando el 100% del ancho en móvil.
