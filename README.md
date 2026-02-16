# 🎨 SheetMetrics - Frontend

Interfaz de usuario moderna y premium para la plataforma SheetMetrics, construida con las últimas tecnologías web para ofrecer una experiencia de análisis de datos fluida e intuitiva.

---

## 🛠️ Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite
- **Lenguaje:** TypeScript
- **Estilos:** TailwindCSS
- **Componentes:** shadcn/ui (basado en Radix UI)
- **Gráficos:** Recharts
- **Iconos:** Lucide React
- **Enrutamiento:** React Router DOM v6
- **Cliente API:** Axios
- **Formularios:** React Hook Form + Zod
- **Notificaciones:** Sonner (Toast system)

---

## ✨ Características Implementadas

- **Landing Page:** Diseño profesional con secciones de marketing y CTAs.
- **Sistema de Autenticación:** Flujo completo de Registro y Login con manejo de JWT.
- **Rutas Protegidas:** Componente `ProtectedRoute` para asegurar que solo usuarios autenticados accedan al dashboard.
- **Dashboard:** Interfaz limpia con navegación lateral y superior, lista para mostrar KPIs y gráficos.
- **Upload Manager:** Zona de drag & drop para subir archivos Excel y CSV con validaciones de tamaño y formato.
- **Contexto Global:** `AuthContext` para gestionar el estado del usuario en toda la aplicación.
- **Manejo de Errores:** Interceptores de Axios para manejar tokens expirados y errores de API.

---

## 📂 Estructura del Proyecto

```
src/
├── components/
│   ├── ui/           # Componentes base de shadcn/ui
│   └── auth/         # Formularios y lógica de autenticación
├── contexts/         # Contextos de React (AuthContext)
├── pages/            # Páginas principales (Landing, Login, Dashboard, etc.)
├── lib/              # Configuraciones de librerías (axios, tailwind utils)
├── hooks/            # Hooks personalizados (useToast, useAuth)
├── types/            # Definiciones de tipos TypeScript
├── App.tsx           # Configuración de rutas y providers
└── main.tsx          # Punto de entrada de la aplicación
```

---

## ⚙️ Configuración

Crea un archivo `.env` en la raíz de `frontend-metrics/`:

```env
VITE_API_BASE_URL=http://localhost:3000
VITE_APP_NAME=SheetMetrics
```

---

## 🚀 Ejecución en Desarrollo

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`. Asegúrate de tener el backend corriendo en el puerto 3000.

---

## 📦 Construcción para Producción

```bash
# Compilar el proyecto
npm run build

# Previsualizar la construcción
npm run preview
```

---

## 🎨 Personalización de Estilos

Los estilos globales y las variables de tema (colores, fuentes) se encuentran en `src/index.css`. La configuración de Tailwind está en `tailwind.config.js`.

---

## 📝 Notas de Desarrollo

- Se utilizan **Path Aliases** (`@/*`) para simplificar los imports.
- Todos los componentes nuevos deben seguir el patrón de diseño de shadcn/ui.
- El sistema de toasts se activa mediante el hook `useToast()`.
