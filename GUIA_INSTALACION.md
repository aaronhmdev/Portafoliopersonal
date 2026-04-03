# 📦 GUÍA DE INSTALACIÓN - Portafolio v2.0

Esta guía te ayudará a instalar y ejecutar el portafolio en tu máquina local.

## ⚙️ Requisitos Previos

Asegúrate de tener instalado:
- **Node.js 18+** (descarga desde [nodejs.org](https://nodejs.org))
- **npm** (incluido con Node.js)
- **Git** (opcional, para clonar)
- **Un editor de código** (VS Code recomendado)

## 📥 Paso 1: Descargar el Proyecto

### Opción A: Usando Git
```bash
git clone https://github.com/tu-usuario/portfolio.git
cd portfolio
```

### Opción B: Descarga directa
1. Descarga el ZIP del proyecto
2. Extrae en tu carpeta deseada
3. Abre terminal en esa carpeta

## 🔧 Paso 2: Instalar Dependencias

### Instalar Frontend
```bash
cd client
npm install
```

Esto descargará todas las librerías necesarias (puede tardar 2-3 minutos).

### Instalar Backend
```bash
cd ../server
npm install
```

## 🔐 Paso 3: Configurar Variables de Entorno

### Archivo .env en la carpeta `server/`

Crea un archivo `.env` en la carpeta `server`:

```env
# Puerto del servidor
PORT=3001

# SMTP Configuration (para envío de emails)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu_email@gmail.com
SMTP_PASS=contraseña_app
SMTP_FROM=tu_email@gmail.com
SMTP_TO=donde_recibes_emails@gmail.com

# Seguridad
NODE_ENV=development
```

### ¿Cómo obtener contraseña de aplicación Gmail?

1. Ve a [myaccount.google.com/security](https://myaccount.google.com/security)
2. Habilita "Verificación en dos pasos"
3. Ve a "Contraseñas de aplicación"
4. Selecciona "Correo" y "Windows"
5. Copia la contraseña generada

## 🚀 Paso 4: Ejecutar en Desarrollo

### Terminal 1 - Frontend (Vite):
```bash
cd client
npm run dev
```

Verás:
```
  ➜  Local:   http://localhost:5173/
```

### Terminal 2 - Backend (Express):
```bash
cd server
npm run dev
```

Verás:
```
Server running on port 3001
```

## ✅ Verificar que Todo Funciona

1. Abre [http://localhost:5173](http://localhost:5173)
2. Deberías ver el portafolio con todas las animaciones
3. Intenta enviar el formulario de contacto
4. Deberías recibir el email

## 🛠️ Troubleshooting

### Error: "Port 5173 already in use"
```bash
# Cambiar puerto
npm run dev -- --port 3000
```

### Error: "npm install fails"
```bash
# Limpiar caché
npm cache clean --force
npm install
```

### Email no se envía
- Verifica credenciales SMTP en `.env`
- Comprueba que la contraseña de app es correcta
- Habilita "Aplicaciones menos seguras" si usas una cuenta antigua

### Las animaciones no funcionan
- Limpia el caché del navegador (Ctrl+Shift+Del)
- Recarga la página (F5)
- Intenta en otro navegador

## 📝 Personalizar el Portafolio

### Cambiar nombre y datos personales

**Archivo:** `client/src/components/Hero.tsx`
```typescript
<motion.h1 className="...">
  Tu Nombre Aquí  // ← Cambiar aquí
</motion.h1>
```

### Cambiar roles

**Archivo:** `client/src/components/Hero.tsx`
```typescript
const roles = [
  'Tu Rol 1',
  'Tu Rol 2', 
  'Tu Rol 3'
]
```

### Agregar proyectos

**Archivo:** `client/src/components/ProjectsGallery.tsx`
```typescript
const projects = [
  {
    id: 1,
    title: 'Mi Proyecto',
    description: 'Descripción del proyecto',
    image: '/proyecto.png',
    tags: ['React', 'TypeScript'],
    featured: true,
    rating: 5,
    link: 'https://proyecto.com'
  }
]
```

### Cambiar colores

**Archivo:** `client/tailwind.config.js`
```javascript
colors: {
  primary: '#0F172A',      // Fondo principal
  secondary: '#38BDF8',    // Azul claro
  accent: '#22C55E'        // Verde
}
```

## 🔄 Comandos Útiles

```bash
# Frontend
npm run dev      # Inicia servidor desarrollo
npm run build    # Build para producción
npm run preview  # Preview del build
npm run lint     # Ejecuta ESLint

# Backend
npm run dev      # Inicia servidor con nodemon
npm run build    # Compila TypeScript
npm run start    # Ejecuta versión compilada
```

## 📱 Testear Responsive

El portafolio es completamente responsive. Para testear:

1. Abre DevTools (F12)
2. Usa Toggle Device Toolbar (Ctrl+Shift+M)
3. Selecciona diferentes dispositivos
4. Verifica que todo se adapta correctamente

## 🌐 Preparar para Producción

### Build Frontend
```bash
cd client
npm run build
```

Esto creará una carpeta `dist/` lista para deploy.

### Build Backend
```bash
cd server
npm run build
npm run start
```

## 🚀 Deploy

### Vercel (Frontend)
1. Push a GitHub
2. Crea cuenta en [vercel.com](https://vercel.com)
3. Conecta tu repositorio
4. Deploy automático ✅

### Railway/Render (Backend)
1. Crea cuenta en [railway.app](https://railway.app)
2. Conecta GitHub
3. Configura variables de entorno
4. Deploy automático ✅

## 📊 Verificar Performance

```bash
# Lighthouse (dentro de DevTools)
1. Abre DevTools (F12)
2. Ve a Lighthouse
3. Genera reporte
4. Deberías obtener 90+
```

## ❓ FAQ

**P: ¿Cómo cambio el logo?**
R: Edita `client/src/components/Navigation.tsx`

**P: ¿Puedo agregar más secciones?**
R: Sí, crea nuevos componentes en `client/src/components/`

**P: ¿Cómo agrego comentarios/blog?**
R: Necesitarías una base de datos (MongoDB, PostgreSQL)

**P: ¿Es gratis deployar?**
R: Sí, Vercel y Railway tienen planes gratuitos

## 🎉 ¡Éxito!

Si seguiste todos los pasos, tu portafolio debería estar funcionando perfectamente.

**Próximos pasos:**
1. ✅ Personaliza con tus datos
2. ✅ Agrega tus proyectos
3. ✅ Configura el dominio personalizado
4. ✅ ¡Comparte con el mundo!

## 🤝 Soporte

¿Problemas? Contacto:
- **Email:** soporte@ejemplo.com
- **Discord:** [Tu servidor]
- **GitHub Issues:** Abre un issue

---

Happy Coding! 🚀✨
