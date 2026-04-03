# 🎯 PERSONALIZACION RÁPIDA - 5 PASOS

## Paso 1: Personaliza tus Habilidades

**Archivo:** `src/components/SkillsModern.tsx` (líneas 10-35)

```tsx
// Encuentra este array y edítalo
const skills = [
  {
    name: 'React',           // ← Cambiar nombre
    level: 95,               // ← Cambiar % (0-100)
    category: 'frontend',    // ← Categoría: 'frontend', 'backend', 'tools'
    icon: '⚛️'              // ← Cambiar emoji
  },
  // ... 13 más (puedes agregar o quitar)
];
```

### Ejemplo Rápido:
```tsx
const skills = [
  { name: 'JavaScript', level: 95, category: 'frontend', icon: '📜' },
  { name: 'TypeScript', level: 90, category: 'frontend', icon: '🔷' },
  { name: 'Python', level: 85, category: 'backend', icon: '🐍' },
  { name: 'Docker', level: 80, category: 'tools', icon: '🐳' },
  // ... agrega más
];
```

---

## Paso 2: Personaliza tus Tecnologías

**Archivo:** `src/components/TechnologiesModern.tsx` (líneas 10-35)

```tsx
const technologies = [
  {
    name: 'React',
    category: 'frontend',    // Categoría: frontend, backend, database, devops
    icon: 'react',          // Nombre del icon de lucide-react
    color: '#3b82f6'        // Color en hex
  },
  // ... 15 más
];
```

### Icons disponibles en lucide-react:
```
Frontend: 'react', 'vuejs', 'code', 'layers'
Backend: 'server', 'database', 'terminal', 'cog'
Database: 'database', 'table', 'hard-drive'
DevOps: 'docker', 'git-branch', 'cloud', 'package'
```

---

## Paso 3: Personaliza tus Certificaciones

**Archivo:** `src/components/CertificationsModern.tsx` (líneas 10-90)

### 3A. Certificaciones:
```tsx
const certificaciones = [
  {
    id: 1,
    title: 'Full Stack Web Development',
    issuer: 'Universidad Nacional',
    date: '2024',
    description: 'Programa completo de desarrollo web...',
    image: '/images/cert1.jpg',  // ← Ruta de imagen
    category: 'certificacion'
  },
  // Agrega más certificados aquí
];
```

### 3B. Talleres Impartidos:
```tsx
const talleres = [
  {
    id: 4,
    title: 'Introducción a React',
    issuer: 'Mi Institución',
    date: '2024',
    description: 'Taller práctico de React...',
    image: '/images/taller1.jpg',
    category: 'taller',
    attendees: 40,          // ← # asistentes
    duration: '3 horas'     // ← Duración
  },
  // Agrega más talleres aquí
];
```

### 3C. Charlas & Conferencias:
```tsx
const charlas = [
  {
    id: 7,
    title: '"El futuro del desarrollo web"',
    issuer: 'Tech Conference',
    date: '2024',
    description: 'Charla sobre tendencias tecnológicas...',
    image: '/images/charla1.jpg',
    category: 'charla',
    duration: '1.5 horas'   // ← Solo duración
  },
  // Agrega más charlas aquí
];
```

---

## Paso 4: Cambia el Esquema de Colores (Opcional)

**Archivo:** `src/config.ts`

```tsx
export const colors = {
  // Dark Mode
  dark: {
    background: '#0a0a0a',    // ← Fondo
    text: '#ffffff',          // ← Texto
    bgSecondary: '#1a1a1a',   // ← Fondo secundario
    primary: '#3b82f6',       // ← Color principal (azul)
    secondary: '#a855f7',     // ← Color secundario (púrpura)
    accent: '#ec4899',        // ← Color acento (rosado)
    borderLight: '#333333',   // ← Border
  }
};
```

### Cambiar colores principales:
```tsx
export const colors = {
  dark: {
    // ... otros colores
    primary: '#0066ff',      // ← Tu azul personalizado
    secondary: '#ff6b00',    // ← Tu naranja
    accent: '#00cc88',       // ← Tu verde
  }
};
```

---

## Paso 5: Agrega tus Propias Imágenes

### Para Skills:
```
No necesitan imágenes (solo emojis)
```

### Para Technologies:
```
Usa icons de lucide-react (no necesitan archivos)
```

### Para Certificates/Talleres/Charlas:
1. Coloca tus imágenes en `public/images/`
2. Usa la ruta en el componente:
   ```tsx
   image: '/images/mi-certificado.jpg'
   ```

---

## 📋 Checklist Final

Después de personalizar:

- [ ] Edité mis skills en SkillsModern.tsx
- [ ] Edité mis tecnologías en TechnologiesModern.tsx
- [ ] Edité mis certificaciones en CertificationsModern.tsx
- [ ] Agregué/actualicé mis imágenes en public/images/
- [ ] Los cambios se ven en http://localhost:5176/
- [ ] Todo se ve bien en mobile
- [ ] No hay errores en la consola

---

## 🚀 Deploy (Cuando esté listo)

```bash
# 1. Optimizar
npm run build

# 2. Ver cómo se vería en producción
npm run preview

# 3. Deploy a Vercel/Netlify
vercel deploy
```

---

## 💡 Tips Importantes

### Agregar más items:
```tsx
// Simplemente agrega un nuevo objeto al array
const skills = [
  // ... items existentes
  { name: 'Nuevo Skill', level: 85, category: 'frontend', icon: '✨' }
];
```

### Cambiar orden:
```tsx
// Reordena los items en el array
const skills = [
  { name: 'Priority 1', ... },  // Aparecerá primero
  { name: 'Priority 2', ... },  // Aparecerá segundo
];
```

### Quitar items:
```tsx
// Simplemente comenta o borra la línea
// { name: 'Item viejo', ... }  // ← Comentado, no aparecerá
```

---

## ❓ Preguntas Comunes

**P: ¿Cómo cambio el color de un skill?**
A: En TechnologiesModern.tsx, usa un `color` diferente (hex code)

**P: ¿Cómo agrego más categorías?**
A: En SkillsModern.tsx, edita el array `categories`

**P: ¿Las imágenes deben ser JPG?**
A: Pueden ser JPG, PNG, WebP - lo que prefieras

**P: ¿Puedo tener más de 3 categorías de certificaciones?**
A: Sí, pero necesitarías modificar el componente (más avanzado)

**P: ¿Los cambios se ven en vivo?**
A: Sí! Vite recompila automáticamente cuando guardas

---

**¡Listo para personalizar! Abre los archivos y comienza.** ✨
