# 🎯 INICIO RÁPIDO - 5 Minutos para Ver tu Portafolio v2.0

Sigue estos pasos para ver tu portafolio funcionando en 5 minutos.

## ⚡ Paso 1: Verificar Requisitos (30 segundos)

Abre terminal y escribe:
```bash
node --version
```

Deberías ver: `v18.0.0` o superior

Si no tienes Node.js, descárgalo: [nodejs.org](https://nodejs.org)

## 📥 Paso 2: Navegar a la Carpeta (30 segundos)

```bash
cd "c:\Users\USER\Desktop\Portafolio\Yo"
```

## 🔧 Paso 3: Instalar Dependencias del Frontend (1 minuto)

```bash
cd client
npm install
```

Espera a que termine (~1 minuto). Verás muchas líneas descargándose.

## 🌐 Paso 4: Instalar Dependencias del Backend (1 minuto)

En otra terminal:
```bash
cd server
npm install
```

## 🚀 Paso 5: Iniciar Frontend (1 minuto)

Vuelve a la terminal del client:
```bash
npm run dev
```

Deberías ver:
```
  ➜  Local:   http://localhost:5173/
```

## 🔙 Paso 6: Iniciar Backend (otro segundo)

En la otra terminal (del server):
```bash
npm run dev
```

Deberías ver:
```
Server running on port 3001
```

## ✅ Paso 7: Abrir en Navegador

Abre: [http://localhost:5173](http://localhost:5173)

¡Ves tu portafolio! 🎉

---

## 🎮 Próximos Pasos

### Personalizar Nombre
1. Abre `client/src/components/Hero.tsx`
2. Busca "Tu Nombre Aquí"
3. Reemplaza con tu nombre

### Cambiar Roles
1. En el mismo archivo `Hero.tsx`
2. Busca `const roles = [`
3. Cambia los roles a los tuyos

### Cambiar Colores
1. Abre `client/tailwind.config.js`
2. Busca `colors: {`
3. Cambia los valores HEX

### Agregar Proyectos
1. Abre `client/src/components/ProjectsGallery.tsx`
2. Busca `const projects = [`
3. Agrega tus proyectos al array

## 🔗 Configurar Email (Opcional)

Si quieres que funcione el formulario de contacto:

1. Abre `server/.env`
2. Rellena tus datos SMTP:
```env
SMTP_USER=tu_email@gmail.com
SMTP_PASS=contraseña_app
```

3. Guarda y reinicia el backend

## 📱 Ver en Mobile

1. En DevTools (F12)
2. Presiona Ctrl+Shift+M
3. Selecciona diferentes dispositivos
4. Todo se adapta automáticamente

## 🐛 Si Algo No Funciona

### Puerto 5173 en uso
```bash
npm run dev -- --port 3000
```

### Errores de instalación
```bash
npm cache clean --force
npm install
```

### Las animaciones se ven lentas
- Limpia caché: Ctrl+Shift+Del
- Recarga página: F5
- Intenta en otro navegador

## 🎨 Personalización Rápida

### Cambiar Logo
En `Navigation.tsx`:
```tsx
<span>Dev</span>  // ← Cambia esto
```

### Cambiar Descripción
En `Hero.tsx`:
```tsx
<p>Tu descripción aquí</p>  // ← Cambia esto
```

### Cambiar Links de Redes
En `Footer.tsx`:
```tsx
href="https://github.com/tu-usuario"  // ← Actualiza
```

## 📊 Verificar que Todo Funciona

✅ Portafolio carga en [localhost:5173](http://localhost:5173)
✅ Navegación smooth scroll funciona
✅ Las animaciones se ven suave
✅ Responsive en mobile (Ctrl+Shift+M)
✅ Botones tienen hover effects
✅ Formulario de contacto aparece

## 🚀 Siguiente Paso: Deploy

Cuando quieras poner online:

### Vercel (Recomendado para Frontend)
1. Push a GitHub
2. Crea cuenta en [vercel.com](https://vercel.com)
3. Conecta repositorio
4. Deploy automático ✅

### Railway (para Backend)
1. Crea cuenta en [railway.app](https://railway.app)
2. Conecta GitHub
3. Deploy automático ✅

## 📚 Documentación Completa

Tenemos 3 guías adicionales:
- `README_MEJORADO.md` - Documentación técnica completa
- `GUIA_INSTALACION.md` - Instalación detallada
- `GUIA_COMPONENTES.md` - Referencia de componentes
- `CHANGELOG_v2.md` - Todos los cambios en v2.0

## 💡 Tips Profesionales

### Development Mode
- Usa `npm run dev` para desarrollo
- Edita archivos y se actualizan automáticamente (Hot Reload)
- Abre DevTools (F12) para inspeccionar

### Production Build
```bash
cd client
npm run build
npm run preview  # Ver build localmente
```

### Debug de Animaciones
- Abre DevTools
- Ve a Inspector
- Pausas las animaciones en el panel Animations

### Lighthouse Check
1. DevTools (F12)
2. Pestaña Lighthouse
3. Click en "Analyze page load"
4. Deberías obtener 90+

## 🎯 Checklist Inicial

- [x] Node.js instalado
- [x] Dependencias instaladas (npm install)
- [x] Frontend iniciado (npm run dev)
- [x] Backend iniciado (npm run dev)
- [x] Portafolio visible en localhost:5173
- [x] Nombre personalizado
- [x] Roles personalizados
- [x] Colores cambiados (opcional)

## ❓ FAQ Rápido

**P: ¿Qué puerto usa el frontend?**
R: 5173 (por defecto en Vite)

**P: ¿Qué puerto usa el backend?**
R: 3001 (configurable en server/.env)

**P: ¿Puedo cambiar los puertos?**
R: Sí, en vite.config.ts y server/.env

**P: ¿El código es seguro?**
R: Sí, usa Zod para validar, Helmet para headers, CORS configurado

**P: ¿Puedo agregar más secciones?**
R: Sí, crea nuevos componentes en src/components/

## 🎉 Éxito!

Si llegaste aquí, ¡tu portafolio está funcionando! 🚀

**Próximas acciones:**
1. Personaliza con tus datos
2. Agrega tus proyectos
3. Configura tu dominio
4. ¡Comparte con el mundo!

---

## 📞 Soporte

¿Tienes dudas? Revisa:
1. [GUIA_INSTALACION.md](GUIA_INSTALACION.md)
2. [README_MEJORADO.md](README_MEJORADO.md)
3. [GUIA_COMPONENTES.md](GUIA_COMPONENTES.md)
4. [CHANGELOG_v2.md](CHANGELOG_v2.md)

¡Happy Coding! ✨

---

**Última actualización:** v2.0
**Componentes:** 20+
**Librerías:** 28+
**Animaciones:** 100+

---

## 5️⃣ PASOS PARA EMPEZAR

### Paso 1: Instalar dependencias
```bash
cd Yo
npm install
```
⏱️ Toma 2-3 minutos

### Paso 2: Configurar variables de entorno
```bash
# Copiar archivo de ejemplo
cp .env.example .env

# Editar .env con tus credenciales
# (Ver instrucciones de email abajo)
```

### Paso 3: Iniciar desarrollo
```bash
npm run dev
```

### Paso 4: Personalizar información
Edita estos archivos con tu información:
- `client/src/components/Hero.tsx` - Tu nombre y rol
- `client/src/components/About.tsx` - Tu descripción
- `client/src/components/Skills.tsx` - Tus habilidades
- `client/src/components/Projects.tsx` - Tus proyectos
- `client/src/components/Experience.tsx` - Tu experiencia
- `client/src/components/Footer.tsx` - Tus redes

### Paso 5: Abre en navegador
```
http://localhost:5173
```

---

## ⚙️ CONFIGURACIÓN DE EMAIL

El formulario de contacto es **100% funcional** con Nodemailer.

### Opción A: Usar Gmail (Recomendado)

**Paso 1: Habilitar 2FA en Google**
1. Ir a [myaccount.google.com](https://myaccount.google.com)
2. Security (Seguridad)
3. Two-Step Verification (Verificación en 2 pasos)
4. Habilitar

**Paso 2: Crear App Password**
1. Ir a [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
2. Seleccionar: Mail & Windows PC
3. Copiar contraseña generada

**Paso 3: Configurar .env**
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu-email@gmail.com
SMTP_PASS=tu-app-password-aqui
CONTACT_EMAIL=tu-email@gmail.com
```

### Opción B: Usar otro proveedor

```env
# Mailgun
SMTP_HOST=smtp.mailgun.org
SMTP_PORT=587
SMTP_USER=postmaster@tu-dominio.mailgun.org
SMTP_PASS=tu-api-key

# SendGrid
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=SG.tu-api-key
```

---

## 🎨 PERSONALIZAR TU PORTAFOLIO

### Cambiar nombre y foto

**Archivo: `client/src/components/Hero.tsx`**

```typescript
// Cambiar nombre
<motion.h1 className="text-6xl font-bold">
  Juan Pérez    ← Aquí
</motion.h1>

// Cambiar roles (cada 3 segundos)
const roles = [
  'Ingeniero de Sistemas',
  'Full Stack Developer',
  'Desarrollador Web',
  'Tu rol personalizado aquí'
]

// Cambiar emoji
<div className="text-5xl">👨‍💻</div>  ← Aquí
```

### Cambiar descripción

**Archivo: `client/src/components/About.tsx`**

```typescript
<p className="text-gray-300 text-lg">
  Aquí tu descripción personal. Cuéntale al mundo 
  sobre ti, tus pasiones y tus objetivos.
</p>
```

### Agregar tus habilidades

**Archivo: `client/src/components/Skills.tsx`**

```typescript
const skills: Skill[] = [
  {
    category: '🎨 Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],  ← Agrega aquí
  },
  // ...
]
```

### Agregar tus proyectos

**Archivo: `client/src/components/Projects.tsx`**

```typescript
const projects: Project[] = [
  {
    id: 4,  // Nuevo ID
    title: 'Mi Proyecto Increíble',
    description: 'Descripción de qué hace...',
    technologies: ['React', 'Node.js', 'MongoDB'],
    image: '🎯',  // Emoji o URL de imagen
    demoUrl: 'https://mi-proyecto.com',
    codeUrl: 'https://github.com/mi-usuario/proyecto',
  },
]
```

### Actualizar redes sociales

**Archivo: `client/src/components/Footer.tsx`**

```typescript
const socialLinks = [
  { icon: FiGithub, url: 'https://github.com/TU_USUARIO', label: 'GitHub' },
  { icon: FiLinkedin, url: 'https://linkedin.com/in/TU_PERFIL', label: 'LinkedIn' },
  { icon: FiMail, url: 'mailto:tu@email.com', label: 'Email' },
]
```

---

## 🧪 TESTING FORMUL ARIO

Una vez configurado el email:

1. Abre http://localhost:5173
2. Scroll hasta "Déjame un Mensaje"
3. Completa el formulario
4. Click "Enviar Mensaje"
5. ✅ Deberías recibir 2 emails:
   - Uno en tu email (del usuario)
   - Uno de confirmación

---

## 📁 ESTRUCTURA IMPORTANTE

```
Yo/
├── client/                  # Frontend React
│   ├── src/
│   │   ├── components/     # Aquí personalizas
│   │   ├── animations/     # Efectos
│   │   └── api/            # Conexión backend
│   └── index.html
│
├── server/                 # Backend Express
│   └── src/
│       └── index.ts        # API principal
│
└── .env                    # Variables secretas
    (NO SUBIR A GIT)
```

---

## 🚀 DEPLOY A VERCEL (Bonus)

Una vez personalizado, puedes hacer deploy gratis:

### Opción 1: Con Git
```bash
git init
git add .
git commit -m "feat: mi portafolio"
git remote add origin https://github.com/TU_USUARIO/portfolio.git
git push -u origin main
```

Luego en [vercel.com](https://vercel.com):
1. Click "Import Project"
2. Selecciona tu repositorio
3. Vercel auto-detecta la estructura
4. Agregar variables de entorno (.env)
5. Click "Deploy"

### Opción 2: Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

---

## 📊 COMANDOS ÚTILES

```bash
# Iniciar en desarrollo (ambos frontend + backend)
npm run dev

# Solo frontend
npm run client

# Solo backend
npm run server

# Build para producción
npm run build

# Preview del build
npm run preview
```

---

## 🆘 SOLUCIÓN DE PROBLEMAS

### "Cannot find module" error
```bash
rm -rf node_modules package-lock.json
npm install
```

### Email no funciona
```
✅ Verificar .env tiene valores correctos
✅ Verificar SMTP_PASS es App Password (no contraseña)
✅ Revisar logs del servidor (npm run server)
✅ Probar credenciales en Google
```

### Animaciones lentas
```
✅ Actualizar navegador (Ctrl + Shift + R)
✅ Verificar performance en DevTools
✅ Revisar si hay demasiados efectos
```

### Responsive no funciona
```
✅ Revisar viewport en DevTools (F12)
✅ Verificar breakpoints de Tailwind
✅ Limpiar cache del navegador
```

---

## 📚 DOCUMENTACIÓN COMPLETA

Para más detalles:
- 📖 **README.md** - Documentación completa
- 🚀 **DEPLOYMENT.md** - Cómo hacer deploy
- 📋 **QUICK_REFERENCE.md** - Referencia rápida
- 🎨 **CUSTOMIZE.mjs** - Datos personalizables

---

## 🎯 CHECKLIST

- [ ] npm install completado
- [ ] .env configurado con email SMTP
- [ ] Información personal actualizada
- [ ] Proyectos agregados
- [ ] Habilidades actualizadas
- [ ] Redes sociales configuradas
- [ ] Formulario testeado
- [ ] Responsive verificado
- [ ] Listo para deploy

---

## ✅ ¡LISTO!

Tu portafolio:
✨ Está personalizado
🎨 Se ve profesional
⚡ Es rápido
📱 Es responsive
💼 Está listo para usar
🚀 Puede deployarse en Vercel

### Próximos pasos:
1. Personaliza completamente tu información
2. Testea el formulario
3. Haz deploy en Vercel
4. Comparte tu portafolio

---

**¡Felicidades! 🎉 Tu portafolio profesional está listo.**

¿Preguntas? Revisa la documentación incluida.

**¡A por ello! 🚀**
