# Portafolio Digital Profesional Full Stack

Un portafolio moderno y profesional diseñado para ingenieros de sistemas y desarrolladores full stack, construido con las tecnologías más actuales.

## 🎯 Características Principales

- ✨ **Diseño Moderno y Responsive** - Mobile-first, se adapta a todos los dispositivos
- 🎨 **Animaciones Profesionales** - Framer Motion para transiciones suaves
- 🧩 **Full Stack Completo** - Frontend React + Backend Express
- 📧 **Formulario de Contacto Funcional** - Con validación y envío de emails
- 🔒 **Seguridad Implementada** - Helmet, Rate Limiting, Validación
- 🚀 **Optimizado para Vercel** - Deploy listo para producción
- 📱 **SEO Básico** - Meta tags y estructura HTML optimizada
- 🌙 **Dark Mode Premium** - Paleta de colores profesional

## 📦 Stack Tecnológico

### Frontend
- **React.js 18** - UI Library moderna
- **TypeScript** - Type-safe development
- **Vite** - Build tool ultra rápido
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animaciones avanzadas
- **React Icons** - Iconografía profesional

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Nodemailer** - SMTP para emails
- **Helmet** - Seguridad HTTP
- **Express Rate Limit** - Protección contra spam

### Deploy
- **Vercel** - Hosting optimizado

## 🚀 Inicio Rápido

### Requisitos Previos
- Node.js v18+
- npm o yarn
- Cuenta en Vercel (opcional, para deploy)

### Instalación Local

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd Yo
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env
```

Editar `.env` con tus valores:
```env
# Frontend
VITE_API_URL=http://localhost:5000

# Backend
PORT=5000
NODE_ENV=development

# Email (Gmail + App Password)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-email@gmail.com
SMTP_PASS=tu-app-password
CONTACT_EMAIL=tu-email@gmail.com
```

4. **Ejecutar en desarrollo**
```bash
npm run dev
```

El portafolio estará disponible en:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## 📝 Configuración de Email

### Con Gmail:
1. Habilitar 2FA en tu cuenta Google
2. Generar "App Password" en [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
3. Usar el App Password en `SMTP_PASS`

### Con otro proveedor SMTP:
Actualizar valores en `.env`:
- `SMTP_HOST`: Host del proveedor
- `SMTP_PORT`: Puerto (usualmente 587 o 465)
- `SMTP_USER`: Usuario/email
- `SMTP_PASS`: Contraseña

## 📂 Estructura del Proyecto

```
Yo/
├── client/                    # Frontend React
│   ├── src/
│   │   ├── components/       # Componentes reutilizables
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Projects.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Navigation.tsx
│   │   ├── animations/       # Variantes de Framer Motion
│   │   │   ├── variants.ts
│   │   │   └── hooks.ts
│   │   ├── assets/           # Imágenes y recursos
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── server/                    # Backend Express
│   ├── src/
│   │   ├── routes/
│   │   │   └── contact.ts    # Endpoint de contacto
│   │   ├── services/
│   │   │   └── emailService.ts
│   │   └── index.ts          # Servidor principal
│   ├── package.json
│   └── tsconfig.json
│
├── package.json              # Root package.json (workspaces)
├── .env.example
├── .gitignore
├── vercel.json              # Configuración de deploy
└── README.md
```

## 🎨 Paleta de Colores

- **Primario**: `#0F172A` - Azul oscuro/Slate
- **Secundario**: `#38BDF8` - Celeste moderno
- **Acento**: `#22C55E` - Verde tech
- **Fondo Claro**: `#F8FAFC` - Blanco roto

## 🔧 Personalización

### Cambiar información personal
Editar componentes en `client/src/components/`:
- `Hero.tsx` - Nombre y rol
- `About.tsx` - Descripción personal
- `Skills.tsx` - Tecnologías
- `Projects.tsx` - Proyectos
- `Experience.tsx` - Timeline
- `Footer.tsx` - Redes sociales

### Cambiar colores
Modificar `client/tailwind.config.js`:
```javascript
colors: {
  primary: '#0F172A',
  secondary: '#38BDF8',
  accent: '#22C55E',
  light: '#F8FAFC',
}
```

### Agregar secciones
1. Crear componente en `client/src/components/`
2. Importar en `App.tsx`
3. Agregar link en `Navigation.tsx`

## 🚀 Deploy en Vercel

### Opción 1: Con Git
```bash
# Push a GitHub
git push origin main

# En Vercel: Conectar repo y deploy automático
```

### Opción 2: Vercel CLI
```bash
# Instalar CLI
npm i -g vercel

# Deploy
vercel
```

### Configuración en Vercel Dashboard
1. Agregar variables de entorno (SMTP_*)
2. Configurar dominio personalizado (opcional)
3. Habilitar HTTPS automático

## 📊 Funcionalidades Implementadas

### ✅ Frontend
- [x] Hero section con rol animado
- [x] About me con descripción
- [x] Skills/Tecnologías
- [x] Portfolio de proyectos
- [x] Timeline de experiencia
- [x] Navegación suave
- [x] Responsive design
- [x] Animaciones Framer Motion
- [x] Dark mode

### ✅ Backend
- [x] API REST con Express
- [x] Validación de formularios
- [x] Envío de emails con Nodemailer
- [x] Rate limiting
- [x] Seguridad con Helmet
- [x] Manejo de errores
- [x] Health check endpoint

## 🔒 Seguridad

- ✅ Helmet para headers HTTP
- ✅ CORS configurado
- ✅ Rate limiting en formulario de contacto
- ✅ Validación de inputs del lado del servidor
- ✅ Sanitización de datos
- ✅ Variables de entorno sensibles

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🐛 Solución de Problemas

### "Cannot find module" errors
```bash
npm install
npm run build
```

### Email no envía
- Verificar credenciales SMTP en `.env`
- Verificar que Gmail tiene App Password habilitado
- Revisar logs del servidor

### Build fallida en Vercel
```bash
# Limpiar y reconstruir
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📚 Recursos Útiles

- [React Documentation](https://react.dev)
- [Framer Motion](https://www.framer.com/motion/)
- [Tailwind CSS](https://tailwindcss.com)
- [Express.js](https://expressjs.com)
- [Vercel Docs](https://vercel.com/docs)
- [TypeScript](https://www.typescriptlang.org)

## 📄 Licencia

Este proyecto es de código abierto. Siéntete libre de usar, modificar y distribuir según tus necesidades.

## 🙏 Créditos

Diseño y desarrollo creado como plantilla para profesionales en tecnología.

---

**¿Preguntas o sugerencias?** Abre un issue o contribuye al proyecto.
