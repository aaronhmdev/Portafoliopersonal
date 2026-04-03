# 📖 Guía de Referencia Rápida

## 🚀 Comandos Básicos

### Desarrollo
```bash
# Iniciar todo (frontend + backend)
npm run dev

# Solo frontend
npm run client

# Solo backend
npm run server
```

### Build & Deploy
```bash
# Build completo
npm run build

# Verificar build
npm run preview
```

---

## 📁 Estructura de Carpetas

```
Yo/
├── client/              # Frontend
│   ├── src/
│   │   ├── components/  # Componentes React
│   │   ├── animations/  # Variantes Framer Motion
│   │   ├── api/         # Cliente HTTP
│   │   ├── App.tsx      # Componente raíz
│   │   ├── main.tsx     # Entry point
│   │   └── index.css    # Estilos globales
│   ├── index.html       # HTML template
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── server/              # Backend
│   ├── src/
│   │   ├── routes/      # Endpoints
│   │   ├── services/    # Lógica de negocio
│   │   └── index.ts     # Servidor principal
│   ├── package.json
│   └── tsconfig.json
│
├── package.json         # Root (workspaces)
├── .env.example
├── vercel.json
└── README.md
```

---

## 🧩 Componentes Principales

### Hero.tsx
Sección inicial con nombre, rol animado y CTA buttons.

**Personalizar:**
- Cambiar nombre y rol en `roles` array
- Editar descripción
- Actualizar URLs de botones

### About.tsx
Sección "Sobre Mí" con descripción personal.

**Personalizar:**
- Reemplazar texto de descripción
- Cambiar emoji/imagen
- Editar datos personales

### Skills.tsx
Grid de habilidades organizadas por categoría.

**Agregar habilidades:**
```typescript
const skills: Skill[] = [
  {
    category: '🎨 Frontend',
    items: ['HTML/CSS', 'JavaScript', 'React', 'Vue'],
  },
  // Agregar más aquí...
]
```

### Projects.tsx
Portafolio de proyectos con cartas.

**Agregar proyecto:**
```typescript
{
  id: 1,
  title: 'Mi Proyecto',
  description: 'Descripción...',
  technologies: ['React', 'Node'],
  image: '🏗️',
  demoUrl: '#',
  codeUrl: '#',
}
```

### Experience.tsx
Timeline de experiencia y educación.

**Estructura:**
- `type`: 'experience' | 'education'
- `title`: Puesto/Título
- `subtitle`: Empresa/Universidad
- `date`: Rango de fechas
- `description`: Detalles

### Contact.tsx
Formulario funcional de contacto.

**Funcionalidad incluida:**
- ✅ Validación cliente
- ✅ Envío a API
- ✅ Estados: loading, success, error
- ✅ Rate limiting servidor

---

## 🎨 Tailwind CSS

### Clases Principales

```html
<!-- Colores personalizados -->
<div class="bg-primary">      <!-- #0F172A -->
<div class="bg-secondary">    <!-- #38BDF8 -->
<div class="bg-accent">       <!-- #22C55E -->

<!-- Gradientes -->
<div class="bg-gradient-to-r from-secondary to-accent">

<!-- Responsive -->
<div class="text-base sm:text-lg md:text-xl lg:text-2xl">

<!-- Animaciones -->
<div class="animate-float">
<div class="animate-glow">
```

### Agregar Estilos Custom

En `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      myColor: '#FF00FF',
    },
    animation: {
      myAnimation: 'myAnimation 2s ease-in-out infinite',
    },
  },
}
```

---

## 🎬 Framer Motion

### Variantes Predefinidas

```typescript
import { fadeInUp, slideInLeft, scaleIn } from '@animations/variants'

<motion.div variants={fadeInUp}>
  Contenido animado
</motion.div>
```

### Crear Nueva Variante

```typescript
// En animations/variants.ts
export const myVariant: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

// Usar
<motion.div initial="hidden" animate="visible" variants={myVariant}>
```

### Animaciones Comunes

```typescript
// Hover scale
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}

// Tap animation
whileTap={{ scale: 0.92 }}

// Drag
drag
dragConstraints={ref}

// Scroll animation
whileInView={{ opacity: 1 }}
viewport={{ once: true }}
```

---

## 🔌 API / Backend

### Endpoint de Contacto

**POST** `/api/contact`

```json
{
  "name": "Nombre",
  "email": "email@ejemplo.com",
  "message": "Tu mensaje..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Mensaje enviado exitosamente"
}
```

### Error Codes

- `400`: Validación fallida
- `429`: Too many requests (rate limit)
- `500`: Error servidor

### Cliente API

```typescript
import { contactAPI } from '@api/client'

const response = await contactAPI.send({
  name: 'Juan',
  email: 'juan@email.com',
  message: 'Hola!',
})
```

---

## 🔧 Variables de Entorno

### Frontend (client)
```env
VITE_API_URL=http://localhost:5000
```

### Backend (server)
```env
PORT=5000
NODE_ENV=development
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-email@gmail.com
SMTP_PASS=tu-app-password
CONTACT_EMAIL=tu-email@gmail.com
```

---

## 📱 Responsive Design

### Mobile First

```typescript
// Base: mobile
<div className="text-sm">

// Tablets up
<div className="sm:text-base">

// Desktop up
<div className="md:text-lg">

// Large screens
<div className="lg:text-xl">
```

### Breakpoints

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

---

## 🚀 Performance

### Optimizaciones Incluidas

- ✅ Code splitting en Vite
- ✅ Image lazy loading
- ✅ Minified CSS y JS
- ✅ Scroll animations (once: true)
- ✅ Font optimization

### Mejoras Recomendadas

```typescript
// 1. Lazy load componentes
const Projects = lazy(() => import('./Projects'))

// 2. Usar memo para componentes pesados
export const HeavyComponent = memo(({ data }) => (...))

// 3. Debounce event handlers
import { useCallback } from 'react'
const handleScroll = useCallback(debounce(...), [])
```

---

## 🔒 Seguridad

### Implementado

- ✅ Helmet (seguridad HTTP)
- ✅ CORS configurado
- ✅ Rate limiting
- ✅ Validación inputs
- ✅ Sanitización de datos
- ✅ Variables de entorno secretas

### Best Practices

```typescript
// ✅ Validación servidor
function validateContactForm(data) {
  if (!data.email.includes('@')) return false
  if (data.message.length < 10) return false
  return true
}

// ✅ Sanitización
const clean = data.trim().substring(0, 5000)

// ✅ Rate limiting
const limiter = rateLimit({ windowMs: 1000, max: 5 })
```

---

## 🐛 Debugging

### Frontend
```typescript
// React DevTools
// - Inspeccionar componentes
// - Ver props y state
// - Identificar re-renders

// Console logs
console.log('Debug:', data)

// Network tab
// - Ver requests a API
// - Status codes
// - Response time
```

### Backend
```bash
# Ver logs en desarrollo
npm run server

# Logs en Vercel
vercel logs

# Errors
vercel logs --error
```

---

## 📦 Dependencias Principales

| Paquete | Versión | Propósito |
|---------|---------|----------|
| React | ^18.2.0 | UI Framework |
| Vite | ^5.0.0 | Build tool |
| TypeScript | ^5.2.2 | Type safety |
| Framer Motion | ^10.16.4 | Animaciones |
| Tailwind CSS | ^3.3.5 | Styling |
| Express | ^4.18.2 | Server web |
| Nodemailer | ^6.9.7 | SMTP emails |

---

## 🎯 Checklist de Personalizacion

- [ ] Cambiar nombre y foto en Hero
- [ ] Actualizar descripción personal
- [ ] Agregar skills reales
- [ ] Agregar proyectos personales
- [ ] Actualizar experiencia
- [ ] Configurar email SMTP
- [ ] Cambiar redes sociales
- [ ] Personalizar colores (opcional)
- [ ] Agregar CV descargable
- [ ] Testear formulario
- [ ] Verificar responsive
- [ ] Deploy en Vercel

---

## 🔗 Enlaces Útiles

- [React Docs](https://react.dev)
- [Framer Motion](https://www.framer.com/motion/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)
- [Express.js](https://expressjs.com)
- [TypeScript](https://www.typescriptlang.org)
- [Vercel Docs](https://vercel.com/docs)

---

**¡Listo para desarrollar tu portafolio! 🎉**
