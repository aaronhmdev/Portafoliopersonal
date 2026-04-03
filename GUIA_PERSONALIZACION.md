# 📝 QUÉ CAMBIAR PARA PERSONALIZARLO

## 🎯 Tu Portfolio está Listo - Solo Personaliza Estos 3 Archivos

### 1️⃣ **Cambiar Proyectos** (Archivo: `ProjectsShowcaseNew.tsx`)
📁 Ruta: `client/src/components/ProjectsShowcaseNew.tsx`

**Busca esta línea (línea ~15):**
```typescript
const projectsData: Project[] = [
```

**Dentro encontrarás 3 proyectos, cambia para cada uno:**

```typescript
{
  id: 1,
  title: 'TU TITULO DEL PROYECTO',
  description: 'Descripción corta (1-2 líneas)',
  fullDescription: 'Descripción completa y detallada del proyecto...',
  technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'MongoDB'],
  image: 'AQUI VA LA URL DE LA IMAGEN',
  gradient: 'from-blue-500 to-cyan-500',  // Colores del hover
  link: 'https://tu-proyecto-link.com',
  github: 'https://github.com/usuario/tu-repo',
  features: [
    'Característica 1 del proyecto',
    'Característica 2 del proyecto',
    'Característica 3 del proyecto',
    'Característica 4 del proyecto',
    'Característica 5 del proyecto',
    'Característica 6 del proyecto',
  ],
  impact: 'Impacto o logro que consiguió (ej: 10k usuarios, 50% más eficiencia)',
}
```

**Propiedades a cambiar:**
- `title` - Nombre del proyecto
- `description` - 1-2 líneas del proyecto
- `fullDescription` - Párrafo largo y completo (200+ caracteres)
- `technologies` - Lista de tecnologías usadas (5+)
- `image` - URL de imagen de Unsplash o tu servidor
- `link` - Link al proyecto en vivo
- `github` - Link al repositorio
- `features` - 6 características principales
- `impact` - Logros o impacto del proyecto
- `gradient` - Colores en el hover (opcional)

**URLs de Imágenes Gratis:**
```
Unsplash: https://images.unsplash.com/photo-{ID}?w=400&h=300&fit=crop
Pexels: https://images.pexels.com/photos/{ID}/pexels-photo-{ID}.jpeg?w=400
```

---

### 2️⃣ **Cambiar Colores** (Archivo: `themeStore.ts`)
📁 Ruta: `client/src/store/themeStore.ts`

**Para Tema Oscuro (línea ~12):**
```typescript
dark: {
  bg: '#0a0a0a',              // Fondo (mantén como está)
  bgSecondary: '#1a1a1a',     // Fondo secundario
  bgLight: '#303030',          // Fondo claro
  text: '#ffffff',             // Texto (blanco)
  textSecondary: '#d1d5db',   // Texto secundario (gris claro)
  primary: '#3b82f6',          // Color principal (CAMBIAR AQUÍ)
  secondary: '#a855f7',        // Color secundario (CAMBIAR AQUÍ)
  accent: '#ec4899',           // Color acentuado (CAMBIAR AQUÍ)
  ...
}
```

**Para Tema Claro (línea ~31):**
```typescript
light: {
  bg: '#ffffff',              // Fondo blanco (mantén como está)
  bgSecondary: '#f9fafb',     // Fondo secundario
  bgLight: '#e5e7eb',          // Fondo claro
  text: '#000000',             // Texto negro (mantén como está)
  textSecondary: '#374151',   // Texto secundario
  primary: '#2563eb',          // Color principal (CAMBIAR AQUÍ)
  secondary: '#9333ea',        // Color secundario (CAMBIAR AQUÍ)
  accent: '#db2777',           // Color acentuado (CAMBIAR AQUÍ)
  ...
}
```

**Colores recomendados:**
- Azul: `#3b82f6` (dark) o `#2563eb` (light)
- Púrpura: `#a855f7` (dark) o `#9333ea` (light)
- Rosa: `#ec4899` (dark) o `#db2777` (light)
- Verde: `#10b981` (dark) o `#059669` (light)
- Naranja: `#f59e0b` (dark) o `#d97706` (light)

---

### 3️⃣ **Cambiar Textos del Navbar** (Archivo: `EnhancedNavigation.tsx`)
📁 Ruta: `client/src/components/EnhancedNavigation.tsx`

**Busca (línea ~12):**
```typescript
const navItems = [
  { label: 'Inicio', id: 'hero' },
  { label: 'Habilidades', id: 'skills' },
  { label: 'Servicios', id: 'services' },
  { label: 'Proyectos', id: 'projects' },
  { label: 'Certificados', id: 'certificates' },
  { label: 'Contacto', id: 'contact' },
]
```

**Solo cambia `label` (el texto visible):**
```typescript
const navItems = [
  { label: 'Inicio', id: 'hero' },                    // ← Cambiar aquí
  { label: 'Mis Habilidades', id: 'skills' },         // ← O aquí
  { label: 'Lo que Ofrezco', id: 'services' },        // ← O aquí
  { label: 'Mis Trabajos', id: 'projects' },          // ← O aquí
  { label: 'Mis Certificados', id: 'certificates' }, // ← O aquí
  { label: 'Ponte en Contacto', id: 'contact' },     // ← O aquí
]
```

**⚠️ NO CAMBIES el `id`, solo el `label`**

---

### 4️⃣ **BONIFICACIÓN: Cambiar Otros Textos**

#### En `Hero.tsx` (Sección de Inicio)
📁 `client/src/components/Hero.tsx`

**Línea ~4:** Cambia los roles que rotan:
```typescript
const roles = [
  'Tu Rol 1',
  'Tu Rol 2', 
  'Tu Rol 3',
  'Tu Rol 4',
]
```

**Línea ~132:** Cambia el badge (e.g., "👨‍💼 Product Manager" en lugar de "👨‍🎓 Estudiante")

**Línea ~135:** Cambia el título principal

**Línea ~143:** Cambia la descripción

---

## 🎨 Colores para Copiar y Pegar

### Paletas Recomendadas:

**Azul Profesional:**
```
Dark: #3b82f6 (azul brillante)
Light: #2563eb (azul más oscuro)
```

**Púrpura Moderno:**
```
Dark: #a855f7 (púrpura vibrante)
Light: #9333ea (púrpura más oscuro)
```

**Verde Fresco:**
```
Dark: #10b981 (verde brillante)
Light: #059669 (verde más oscuro)
```

**Rosa Atractivo:**
```
Dark: #ec4899 (rosa vibrante)
Light: #db2777 (rosa más oscuro)
```

---

## 📸 Dónde Conseguir Imágenes

### Opciones Gratis:

1. **Unsplash** (https://unsplash.com)
   - Más de 2 millones de fotos gratis
   - Busca "web development", "coding", etc.
   - URL: `https://images.unsplash.com/photo-{ID}?w=400&h=300&fit=crop`

2. **Pexels** (https://pexels.com)
   - Fotos gratis de alta calidad
   - Descarga la imagen y sube a tu servidor

3. **Pixabay** (https://pixabay.com)
   - Otra opción excelente para stock photos

4. **Tu Propia Carpeta**
   - Sube las imágenes a una carpeta `public/` en tu proyecto
   - URL: `/tu-imagen.jpg`

---

## 🔄 Pasos Simples

1. **Abre** `ProjectsShowcaseNew.tsx`
2. **Copia** un proyecto completo 3 veces
3. **Cambia** los datos de cada uno
4. **Guarda** y recarga el navegador (F5)
5. **Listo!** ✨

---

## ✅ Checklist

Antes de considerar tu portfolio como "listo":

- [ ] Cambié los 3 proyectos con mis datos reales
- [ ] Cambié las imágenes de los proyectos
- [ ] Cambié los colores (si quise)
- [ ] Cambié los textos del navbar (si quise)
- [ ] Cambié los textos del Hero (si quise)
- [ ] Probé que todo funcione
- [ ] Probé en móvil
- [ ] Cambié a tema claro y oscuro (funciona?)
- [ ] Clickeé en "Ver Proyecto" (se abre la modal?)
- [ ] Navegué por el navbar (funciona?)

---

## 🆘 Si Algo No Funciona

1. **Servidor muestra error:** Reinicia con `npx vite --host`
2. **Los cambios no se ven:** Presiona F5 (reload) o Ctrl+Shift+R (reload duro)
3. **Syntax error:** Asegúrate de cerrar todas las comas y comillas
4. **Modal no se abre:** Verifica que `ProjectModal.tsx` exista

---

## 🚀 ¡Listo para Publicar!

Una vez que personalices tu portfolio:

1. Cambia el contenido
2. Prueba en móvil
3. Comparte el link: `http://192.168.1.6:5176/` o tu dominio
4. ¡Éxito! 🎉

---

**Tu portfolio está en:** `http://localhost:5176/`
**Archivos en:** `C:\Users\USER\Desktop\Portafolio\Yo\client\src\`
