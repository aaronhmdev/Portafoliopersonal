# 🚀 Guía de Deploy - Portafolio Full Stack

## Opción 1: Deploy en Vercel (Recomendado)

### Paso 1: Preparar el Repositorio Git

```bash
# Inicializar git si no existe
git init

# Agregar archivos
git add .

# Commit inicial
git commit -m "feat: initial portfolio setup"

# Crear repositorio en GitHub
# 1. Ir a https://github.com/new
# 2. Crear repositorio "portfolio"
# 3. Copiar URL del repositorio

# Agregar remote
git remote add origin https://github.com/tuusuario/portfolio.git

# Push a main branch
git branch -M main
git push -u origin main
```

### Paso 2: Conectar a Vercel

**Opción A: Desde el Dashboard**
1. Ir a [vercel.com](https://vercel.com)
2. Conectar con GitHub
3. Seleccionar "Portfolio" repository
4. Vercel detectará automáticamente la estructura
5. Click en "Deploy"

**Opción B: Vercel CLI**
```bash
# Instalar CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Seguir las instrucciones interactivas
```

### Paso 3: Configurar Variables de Entorno

En Vercel Dashboard:
1. Ir a Project Settings → Environment Variables
2. Agregar las siguientes variables:

```
SMTP_HOST = smtp.gmail.com
SMTP_PORT = 587
SMTP_USER = tu-email@gmail.com
SMTP_PASS = tu-app-password
CONTACT_EMAIL = tu-email@gmail.com
NODE_ENV = production
```

### Paso 4: Configurar Dominio (Opcional)

1. En Vercel Dashboard → Settings → Domains
2. Agregar dominio personalizado
3. Seguir instrucciones de DNS

### Paso 5: Habilitar Auto-Deploy

```bash
# Vercel auto-deploya al hacer push a main
git add .
git commit -m "feat: update portfolio"
git push origin main

# El deploy se inicia automáticamente
```

## Opción 2: Deploy Manual con Vercel CLI

```bash
# Instalar dependencias
npm install

# Build del proyecto
npm run build

# Deploy en Vercel
vercel --prod

# Para preview
vercel
```

## Opción 3: Deploy con Netlify

### Paso 1: Build del Frontend

```bash
cd client
npm run build
```

### Paso 2: Deploy Backend (Alternativas)

**Con Railway.app:**
```bash
# 1. Crear cuenta en railway.app
# 2. Conectar GitHub
# 3. Crear nuevo proyecto desde Repo
# 4. Seleccionar server/
# 5. Agregar variables de entorno
# 6. Deploy automático
```

**Con Render.com:**
```bash
# 1. Crear cuenta en render.com
# 2. New → Web Service
# 3. Conectar GitHub
# 4. Seleccionar portfolio repo
# 5. Configurar:
#    - Build: npm run build
#    - Start: npm run start
# 6. Deploy
```

## Opción 4: Deploy en AWS Amplify

```bash
# 1. Conectar GitHub en AWS Amplify
# 2. Seleccionar repository
# 3. Amplify detecta estructura
# 4. Configurar build settings:
#    - Frontend: client/
#    - Backend: server/
# 5. Agregar env variables
# 6. Deploy
```

---

## Configuración de Email para Producción

### Recomendaciones por Proveedor

**Gmail (Gratuito):**
- ✅ Fácil de configurar
- ⚠️ Límite de 500 emails/día
- 📱 Requiere App Password

**SendGrid:**
- ✅ 100 emails gratis/día
- ✅ Confiable para producción
- 📝 Requiere cuenta premium para envío

**Mailgun:**
- ✅ 1000 emails gratis/mes
- ✅ API potente
- 📝 Configuración más compleja

**AWS SES:**
- ✅ Muy económico
- ✅ Escalable
- 📝 Requiere cuenta AWS

### Cambiar a Mailgun

```env
SMTP_HOST=smtp.mailgun.org
SMTP_PORT=587
SMTP_USER=postmaster@yourdomain.com
SMTP_PASS=tu-mailgun-api-key
```

---

## Testing en Producción

### Verificar Deploy

```bash
# Ver status de deployment
vercel status

# Ver logs
vercel logs

# Ver métricas
vercel analytics
```

### Testing del Formulario

1. Enviar mensaje desde el portafolio en producción
2. Verificar que llega el email
3. Revisar logs en Vercel
4. Probar con diferentes navegadores

### Testing de Performance

```bash
# Google PageSpeed Insights
# https://pagespeed.web.dev/

# WebPageTest
# https://www.webpagetest.org/

# GTmetrix
# https://gtmetrix.com/
```

---

## Monitoreo y Mantenimiento

### Habilitar Notificaciones

En Vercel Dashboard:
1. Settings → Notifications
2. Slack/Email para build failures
3. Performance alerts

### Logs y Debugging

```bash
# Ver logs en tiempo real
vercel logs --follow

# Ver errores del servidor
vercel logs --error

# Ver últimas 24 horas
vercel logs --since 24h
```

### Actualizaciones

```bash
# Actualizar dependencias
npm update

# Verificar seguridad
npm audit

# Fix vulnerabilidades
npm audit fix
```

---

## Troubleshooting Deploy

### Error: "Build failed"

```bash
# Limpiar build cache
vercel pull
vercel build

# Revisar logs
vercel logs
```

### Error: "Cannot find module"

```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Email no funciona en producción

1. Verificar variables de entorno en Vercel
2. Revisar logs: `vercel logs`
3. Verificar SMTP credentials
4. Revisar rate limiting

### CORS errors

```env
# En server/src/index.ts, verificar:
FRONTEND_URL=https://tudominio.com
```

---

## Configuración Final de Seguridad

### Headers de Seguridad

Ya incluido en `server/src/index.ts`:
- ✅ Helmet.js configurado
- ✅ CORS restrictivo
- ✅ Rate limiting en formulario
- ✅ Validación de inputs

### HTTPS

✅ Vercel proporciona HTTPS automático

### Certificados SSL

✅ Let's Encrypt integrado en Vercel

---

## Dominio Personalizado

### Agregar Dominio en Vercel

1. Comprar dominio (GoDaddy, Namecheap, etc.)
2. En Vercel → Settings → Domains
3. Click "Add domain"
4. Configurar nameservers en proveedor de dominio
5. Esperar propagación DNS (24-48h)

### Verificar DNS

```bash
# Verificar DNS
nslookup tudominio.com

# Debe apuntar a Vercel
```

---

## Checklist Final

- [ ] Git repository creado y configurado
- [ ] Código pushed a GitHub
- [ ] Vercel conectado al repositorio
- [ ] Variables de entorno configuradas
- [ ] Email SMTP funcionando
- [ ] Formulario de contacto testeado
- [ ] Performance verificado
- [ ] SEO básico ok
- [ ] Responsive design ok
- [ ] Animaciones funcionando
- [ ] Dominio configurado (opcional)
- [ ] Notificaciones habilitadas

---

## URLs Útiles

- [Vercel Dashboard](https://vercel.com/dashboard)
- [Vercel Docs](https://vercel.com/docs)
- [GitHub](https://github.com)
- [Gmail App Passwords](https://myaccount.google.com/apppasswords)
- [Railway](https://railway.app)
- [Render](https://render.com)

---

**¡Tu portafolio está listo para producción!** 🎉
