# 🔧 TROUBLESHOOTING GUIDE

Guía completa para resolver problemas comunes.

## 🚨 Problemas Comunes y Soluciones

### 1️⃣ Error: "Port 5173 already in use"

**Síntoma:** Al ejecutar `npm run dev`, obtienes error de puerto en uso.

**Soluciones:**

```bash
# Opción A: Usar puerto diferente
npm run dev -- --port 3000

# Opción B: Matar el proceso en el puerto
# Windows PowerShell:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Opción C: Reiniciar completamente
# Cierra todas las terminales y vuelve a iniciar
```

---

### 2️⃣ Error: "npm install fails" o "dependencies not found"

**Síntoma:** Errores durante `npm install`.

**Soluciones:**

```bash
# Paso 1: Limpiar caché
npm cache clean --force

# Paso 2: Eliminar node_modules y package-lock
rm -r node_modules
del package-lock.json

# Paso 3: Reinstalar
npm install

# Si sigue sin funcionar, intenta con yarn:
yarn install
```

---

### 3️⃣ Error: "localhost:5173 no responde"

**Síntoma:** La página no carga o dice "no se puede acceder".

**Soluciones:**

```bash
# Verificar que Vite está corriendo
# Deberías ver en terminal:
# ➜  Local:   http://localhost:5173/

# Si no ves eso, el servidor no inició. Intenta:
npm run dev

# Si aún no funciona:
# 1. Cierra todas las terminales
# 2. Navega a la carpeta client
# 3. npm install
# 4. npm run dev
```

---

### 4️⃣ Las animaciones se ven "jerky" o lentas

**Síntoma:** Las animaciones saltan o no son fluidas.

**Soluciones:**

```bash
# 1. Limpiar caché del navegador
# Presiona: Ctrl+Shift+Delete
# Limpia: Cookies, Caché, historial

# 2. Recargar página
F5  # O Ctrl+R

# 3. Probar en navegador diferente
# Chrome, Firefox, Edge

# 4. Verificar performance
# DevTools (F12) → Performance tab
# Graba y analiza

# 5. Actualizar Framer Motion
npm update framer-motion
```

---

### 5️⃣ Error: TypeScript "Cannot find module"

**Síntoma:** Error como `Cannot find module '@components/Hero'`

**Soluciones:**

```bash
# Verificar vite.config.ts tiene alias:
# resolve: { alias: { '@': '/src', ... } }

# Si falta, agregar:
import react from '@vitejs/plugin-react-swc'
import path from 'path'

export default {
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@animations': path.resolve(__dirname, './src/animations'),
    },
  },
}

# Luego: npm run dev
```

---

### 6️⃣ Error: "CORS policy" en fetch

**Síntoma:** Error en DevTools: `Access to XMLHttpRequest... has been blocked by CORS`

**Soluciones:**

**Backend (server/server.ts):**
```typescript
import cors from 'cors'

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))

// Añade DESPUÉS de middleware
app.use(express.json())
app.use(cors())
```

**Verificar:**
- ✅ CORS en backend habilitado
- ✅ URL correcta en axios
- ✅ Backend running en puerto 3001

---

### 7️⃣ Email no se envía desde Contact Form

**Síntoma:** Formulario se envía pero no llega email.

**Soluciones:**

```bash
# 1. Verificar credenciales SMTP en server/.env
# Deben ser correctas:
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu_email@gmail.com
SMTP_PASS=contraseña_app_16_caracteres

# 2. Generar contraseña de app en Gmail:
# - Ir a myaccount.google.com/security
# - Habilitar "Verificación en dos pasos"
# - Crear "Contraseña de aplicación"
# - Copiar y pegar en .env

# 3. Reiniciar backend
npm run dev

# 4. Probar envío
# Abre formulario de contacto
# Intenta enviar

# 5. Revisar logs
# Mira la terminal del backend para errores
```

---

### 8️⃣ Cambios en código no se actualizan

**Síntoma:** Editas un archivo pero los cambios no aparecen.

**Soluciones:**

```bash
# 1. Hot Reload debe estar activo
# Edita un archivo .tsx
# Guarda (Ctrl+S)
# Debería actualizar automáticamente

# Si no funciona:

# 2. Limpiar caché
Ctrl+Shift+Delete

# 3. Recargar página
F5

# 4. Reiniciar dev server
# Terminal: Ctrl+C
# npm run dev
```

---

### 9️⃣ Error: "Module build failed"

**Síntoma:** Error de compilación TypeScript.

**Soluciones:**

```bash
# 1. Verificar sintaxis
# Busca errores en el archivo señalado

# 2. Verificar imports
# ¿El path es correcto?
// ✅ Correcto
import { Hero } from '@components/Hero'

// ❌ Incorrecto
import { Hero } from '@components/components/Hero'

# 3. Verificar extensión .tsx
# Los componentes React deben ser .tsx, no .ts

# 4. Limpiar y reconstruir
npm run dev
```

---

### 🔟 Responsive no funciona en mobile

**Síntoma:** Diseño se ve mal en celular o tablet.

**Soluciones:**

```bash
# 1. Verificar viewport en index.html
<meta name="viewport" content="width=device-width, initial-scale=1.0">

# 2. Probar en DevTools
# F12 → Ctrl+Shift+M → Seleccionar dispositivo

# 3. Verificar breakpoints Tailwind
# sm: 640px
# md: 768px
# lg: 1024px
# xl: 1280px

# 4. Ver el sitio en teléfono real
# Navega a: http://[tu-ip-local]:5173
# Ejemplo: http://192.168.1.100:5173
```

---

## 🎯 Problemas de Desarrollo

### Build lento

**Solución:**
```bash
# Análisis de bundle
npm run build -- --analyze

# Optimizar:
# - Lazy loading de componentes
# - Tree shaking
# - Code splitting
```

### Memory leak

**Solución:**
```bash
# Verificar en DevTools:
# F12 → Memory tab
# Busca aumento constante de memoria

# Soluciones comunes:
# - Limpiar event listeners
# - Cancelar requests pendientes
# - Limpiar timers/intervals
```

### Renderizaciones innecesarias

**Solución:**
```typescript
// Usa React.memo para componentes costosos
export const HeavyComponent = React.memo(function HeavyComponent(props) {
  return <div>{props.children}</div>
})

// O useMemo para values
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b])
```

---

## 🌐 Problemas de Deploy

### Vercel - Build fails

**Soluciones:**

```bash
# 1. Verificar variables de entorno
# Settings → Environment Variables
# Agregar: VITE_API_URL=https://tu-backend.com

# 2. Verificar scripts en package.json
{
  "scripts": {
    "build": "vite build",
    "preview": "vite preview"
  }
}

# 3. Monorepo config
# Añadir vercel.json:
{
  "buildCommand": "cd client && npm run build",
  "outputDirectory": "client/dist"
}
```

### Railway - Backend no inicia

**Soluciones:**

```bash
# 1. Verificar variables de entorno
# Variables en panel de Railway
PORT=3001
SMTP_HOST=smtp.gmail.com
# ... etc

# 2. Verificar start script
{
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}

# 3. Logs
# Railway Dashboard → Logs
# Ver qué error específico hay
```

---

## 📱 Problemas Específicos de Features

### Carrusel Swiper no funciona

```typescript
// Verificar imports
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCoverflow } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-coverflow'

// Verificar que Swiper está en package.json
// "swiper": "^11.0.3"
```

### Toast notifications no aparecen

```typescript
// Verificar import de Sonner
import { toast } from 'sonner'

// Usar correctamente
toast.success('Éxito!')
toast.error('Error')
toast.loading('Cargando...')

// Verificar que Sonner está en package.json
// "sonner": "^1.3.1"
```

### Form validation no funciona

```typescript
// Verificar Zod schema
import { z } from 'zod'

const schema = z.object({
  email: z.string().email('Email inválido'),
  message: z.string().min(10, 'Mínimo 10 caracteres')
})

// Verificar React Hook Form
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

const { register, formState: { errors } } = useForm({
  resolver: zodResolver(schema)
})
```

---

## 🔍 Debugging Tips

### Ver logs en terminal backend
```bash
# Agrega console.log en server.ts
console.log('Request recibido:', req.body)

# O usa debugger
# node --inspect dist/server.js
```

### Ver estado React en DevTools
```bash
# Instala React DevTools Extension
# Chrome: React Developer Tools
# Firefox: React Developer Tools

# Inspecciona componentes
# Ve props, state, hooks
```

### Network requests
```bash
# DevTools (F12) → Network tab
# Hacer request
# Ver Status, Response, Headers
# Verificar que status es 200, 201, etc
```

---

## 📞 Cuando Nada Funciona

### Reset Completo
```bash
# 1. Elimina carpetas
rm -r node_modules client/node_modules server/node_modules
rm package-lock.json client/package-lock.json server/package-lock.json

# 2. Reinstala
npm install
cd client && npm install
cd ../server && npm install

# 3. Limpia caché navegador
Ctrl+Shift+Delete

# 4. Corre dev servers
npm run dev (en client y server)
```

### Restore a Estado Anterior
```bash
# Si hiciste un git commit:
git log --oneline    # Ver histórico
git checkout <hash>  # Volver a ese commit

# Si no, intenta restaurar desde último backup
```

---

## ✅ Checklist de Diagnóstico

Antes de pedir ayuda, verifica:

- [ ] Node.js 18+ instalado (`node --version`)
- [ ] npm actualizado (`npm --version`)
- [ ] node_modules eliminados y reinstalados
- [ ] .env file configurado correctamente
- [ ] Vite dev server corriendo sin errores
- [ ] Backend corriendo en puerto 3001
- [ ] Frontend accesible en localhost:5173
- [ ] Caché del navegador limpio
- [ ] No hay errores en DevTools Console
- [ ] No hay errores en DevTools Network

---

## 📝 Reporte de Bug

Si aún no funciona, reporta con:

```
**Ambiente:**
- OS: Windows/Mac/Linux
- Node: v18.x.x
- npm: v9.x.x

**Pasos para reproducir:**
1. npm install
2. npm run dev
3. Acceso http://localhost:5173

**Error exacto:**
[Pega el error completo]

**Screenshots:**
[Si aplica, adjunta screenshots]

**Última acción:**
[Qué hiciste antes del error]
```

---

**¡La mayoría de problemas se resuelven con:**
1. Limpiar node_modules
2. npm install
3. Limpiar caché navegador
4. Reiniciar dev servers

¡Suerte! 🚀

