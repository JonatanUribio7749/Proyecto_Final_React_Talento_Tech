# Electronova Store

## 📋 Resumen

Electronova Store es una tienda online de productos electrónicos y gadgets construida con **ReactJS** y **Vite**. Incluye:

* Portal público con catálogo, búsqueda, filtrado por categorías y paginación.
* Páginas de detalle de producto con imagen, descripción y funciones de carrito.
* Gestión de carrito de compras y confirmación de pedidos.
* Historial de órdenes para clientes y panel de administración para gestionar productos y pedidos.
* Autenticación con roles (cliente / administrador).
* SEO, accesibilidad y manejo completo de estados (carga, errores).

## 🎯 Consignas de la entrega final:

| Consigna                                                  | Estado       |
| --------------------------------------------------------- | ------------ |
| Listado de productos con filtrado y búsqueda              | ✅ Completado |
| Paginación del catálogo (8 ítems por página)              | ✅ Completado |
| Detalle de producto con imagen y fallback                 | ✅ Completado |
| Carrito de compras con modal de confirmación              | ✅ Completado |
| Historial de órdenes con badges de estado                 | ✅ Completado |
| Panel de Admin: CRUD de productos y gestión de órdenes    | ✅ Completado |
| Formulario controlado con validaciones inline             | ✅ Completado |
| Autenticación (AuthContext) y rutas protegidas            | ✅ Completado |
| SEO y accesibilidad (`<Head>`, `aria-labels`, `alt`)      | ✅ Completado |
| Manejo de estado con Redux Toolkit y Context API          | ✅ Completado |
| Integración con MockAPI para simulación de backend        | ✅ Completado |
| Diseño responsivo con React-Bootstrap y Styled-Components | ✅ Completado |
| Animaciones ligeras con Framer Motion                     | ✅ Completado |
| Toasts para feedback (react-toastify)                     | ✅ Completado |



------------------------------------
## 🛠️ Tecnologías utilizadas

* **Framework**: ReactJS (v18) con Vite
* **Ruteo**: react-router-dom
* **UI**: React-Bootstrap, styled-components, react-icons
* **Animaciones**: framer-motion
* **Estados**:

  * **Global**: Redux Toolkit (productos, órdenes)
  * **Contextos**: React Context (AuthContext, CartContext)
* **HTTP & APIs**: axios, MockAPI (servicio de datos ficticios)
* **Feedback & Notificaciones**: react-toastify
* **SEO**: react-helmet (`<Head>` personalizado en cada página)
* **Accesibilidad**: atributos `aria-`, `role`, `alt` en imágenes



------------------------------
## 🚀 Cómo ejecutar el proyecto


# Clonar repositorio
git clone <URL_DEL_REPO>
cd nombre-app

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
# Visitar: http://localhost:5173

# Compilar para producción
npm run build

# Servir build local (opcional)
npm run preview


--------------------
## 📝 Estructura de carpetas


src/
├── components/      # Layouts, Head, hooks, etc.
├── contexts/        # AuthContext, CartContext
├── pages/           # Páginas públicas y de admin
├── store/           # Redux slices y store
├── App.jsx          # Definición de rutas
└── main.jsx         # Punto de entrada (Vite)
```

---
