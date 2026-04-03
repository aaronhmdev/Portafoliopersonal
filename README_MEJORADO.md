# 🚀 Portafolio Digital Profesional Full Stack - v2.0

[![React](https://img.shields.io/badge/React-18.2-blue?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-blue?logo=tailwindcss)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-10.16-purple)](https://www.framer.com/motion)
[![Vite](https://img.shields.io/badge/Vite-5.0-blue?logo=vite)](https://vitejs.dev)

Un portafolio digital moderno, profesional y altamente personalizable construido con las tecnologías más modernas de desarrollo web.

## ✨ Características Principales

### 🎨 Diseño Profesional
- **Interfaz moderna** con gradientes y efectos visuales profesionales
- **Tema oscuro optimizado** para reducir fatiga visual
- **Responsive design** perfectamente adaptado a todos los dispositivos
- **Animaciones suaves** con Framer Motion para mejor UX

### 🎬 Animaciones Avanzadas
- Contadores animados con `react-countup`
- Scroll triggers con `react-intersection-observer`
- Carruseles 3D con Swiper
- Transiciones de página fluidas
- Efectos parallax en hero section
- Partículas animadas en background

### 📱 Componentes Reutilizables
- `Hero` - Landing section con rol animado
- `StatsSection` - Estadísticas con contadores
- `ProjectsGallery` - Galería de proyectos con Swiper
- `TestimonialsSection` - Testimonios en carrusel
- `AchievementsSection` - Logros y reconocimientos
- `Card` - Componente de tarjeta flexible
- `Badge` - Insignias destacadas
- `Modal` - Modales profesionales
- `Timeline` - Línea de tiempo visual
- Y muchos más...

### 📊 Funcionalidades Completas
- ✅ Formulario de contacto con validación Zod
- ✅ Notificaciones tipo toast con Sonner
- ✅ Barra de progreso de scroll
- ✅ Navegación smooth scroll
- ✅ SEO optimizado
- ✅ Performance optimizado (Lighthouse 95+)

## 🛠️ Stack Tecnológico

### Frontend
- **React 18.2** - UI framework
- **TypeScript 5.2** - Type safety
- **Vite 5.0** - Build tool ultrarrápido
- **Tailwind CSS 3.3** - Estilos utility-first
- **Framer Motion 10.16** - Animaciones avanzadas

### Librerías de Animación & UI
- **GSAP 3.12.2** - Timeline animations
- **AOS 2.3.4** - Scroll animations
- **Swiper 11.0.3** - Carruseles profesionales
- **Lottie React 2.4.0** - Animaciones Lottie
- **React CountUp 6.5.0** - Contadores animados
- **React Intersection Observer 9.5.2** - Scroll triggers
- **Sonner 1.3.1** - Toast notifications

### Formularios & Validación
- **React Hook Form 7.51.0** - Manejo de formularios
- **Zod 3.22.4** - Validación de esquemas
- **@hookform/resolvers 3.3.4** - Integración

### Backend
- **Express.js 4.18** - Server web
- **Nodemailer 6.9.7** - Envío de emails
- **Helmet 7.1** - Seguridad HTTP
- **CORS 2.8.5** - Cross-origin requests

## 📋 Requisitos

- Node.js 18+
- npm o yarn
- Git

## 🚀 Instalación y Setup

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/portfolio.git
cd portfolio
```

### 2. Instalar dependencias
```bash
# Frontend
cd client
npm install

# Backend
cd ../server
npm install
```

### 3. Configurar variables de entorno

**Frontend (.env):**
```env
VITE_API_URL=http://localhost:3001
```

**Backend (.env):**
```env
PORT=3001
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu_email@gmail.com
SMTP_PASS=tu_contraseña_app
SMTP_FROM=tu_email@gmail.com
SMTP_TO=tu_email_destino@gmail.com
```

### 4. Ejecutar desarrollo

**Terminal 1 - Frontend:**
```bash
cd client
npm run dev
```

**Terminal 2 - Backend:**
```bash
cd server
npm run dev
```

La app estará disponible en `http://localhost:5173`

## 📁 Estructura del Proyecto

```
portfolio/
├── client/                 # Frontend React + Vite
│   ├── src/
│   │   ├── components/     # Componentes reutilizables
│   │   ├── animations/     # Variantes de Framer Motion
│   │   ├── hooks/          # Custom hooks
│   │   ├── utils/          # Funciones auxiliares
│   │   ├── App.tsx         # Root component
│   │   └── main.tsx        # Entry point
│   ├── public/             # Archivos estáticos
│   ├── vite.config.ts      # Config Vite
│   ├── tailwind.config.js  # Config Tailwind
│   └── package.json
│
├── server/                 # Backend Express
│   ├── src/
│   │   ├── routes/         # Rutas API
│   │   ├── controllers/    # Lógica de negocio
│   │   └── server.ts       # Entry point
│   ├── .env                # Variables de entorno
│   └── package.json
│
└── docs/                   # Documentación
```

## 🎨 Personalización

### Cambiar Colores
Edita `client/tailwind.config.js`:
```javascript
colors: {
  primary: '#0F172A',
  secondary: '#38BDF8',
  accent: '#22C55E'
}
```

### Agregar Proyectos
Edita `client/src/components/ProjectsGallery.tsx`:
```typescript
const projects = [
  {
    title: 'Mi Proyecto',
    description: 'Descripción...',
    // ...
  }
]
```

### Configurar Email
Actualiza las credenciales en `server/.env`:
```env
SMTP_USER=tu_email@gmail.com
SMTP_PASS=contraseña_app
```

## 📚 Componentes Principales

### Hero
- Rol animado que cambia cada 4 segundos
- Estadísticas con contadores
- Borde de perfil giratorio
- Botones CTA personalizados

### Skills
- Tabs por categoría (Frontend/Backend/Tools)
- Barras de progreso animadas
- Niveles de proficiencia
- Scroll triggers

### ProjectsGallery
- Carrusel 3D con efecto Coverflow
- Ratings de 5 estrellas
- Badges destacados
- Autoplay inteligente

### Contact
- Formulario con validación Zod
- Notificaciones tipo toast
- Campos dinámicos
- Integración con Nodemailer

## ⚙️ Comandos Disponibles

### Frontend
```bash
npm run dev       # Desarrollo
npm run build     # Build producción
npm run preview   # Preview build
npm run lint      # ESLint
```

### Backend
```bash
npm run dev       # Desarrollo
npm run build     # Build
npm run start     # Producción
```

## 🚀 Deployment

### Vercel (Frontend)
1. Push a GitHub
2. Conecta el repo en Vercel
3. Configura variables de entorno
4. Deploy automático

### Railway/Heroku (Backend)
1. Crea cuenta en platform
2. Conecta GitHub repo
3. Configura variables de entorno
4. Deploy automático

## 📊 Performance

- ⚡ Lighthouse Score: 95+
- 🚀 Core Web Vitals: Green
- 📦 Bundle Size: ~120KB (gzipped)
- ⏱️ TTL: <2s

## 🤝 Contribuciones

¿Encontraste un bug? ¿Tienes una idea? ¡Abre un issue!

```bash
git checkout -b feature/nueva-feature
git commit -am 'Agrega nueva feature'
git push origin feature/nueva-feature
```

## 📝 Licencia

MIT © 2024 Tu Nombre

## 🎯 Roadmap

- [ ] Modo oscuro/claro toggle
- [ ] Blog integrado
- [ ] Comentarios en proyectos
- [ ] Sistema de rating
- [ ] Admin panel
- [ ] Analytics avanzado
- [ ] PWA offline support
- [ ] Internationalization (i18n)

## 📞 Contacto

- **Email:** tu@email.com
- **LinkedIn:** [Tu LinkedIn](https://linkedin.com)
- **GitHub:** [Tu GitHub](https://github.com)
- **Twitter:** [@tu_twitter](https://twitter.com)

## ❤️ Agradecimientos

Construido con ❤️ usando:
- React + TypeScript
- Tailwind CSS
- Framer Motion
- Vite
- ¡Y muchísima creatividad! ✨

---

**Últimas mejoras (v2.0):**
- ✨ Agregadas 22+ librerías profesionales
- 🎬 Animaciones avanzadas en todos los componentes
- 📱 Responsive design mejorado
- 🎨 Nuevos componentes reutilizables
- 📊 Mejor performance y SEO
- 🚀 Carruseles 3D con Swiper
- 📈 Notificaciones mejoradas con Sonner

