# 🎨 Guía de Componentes Reutilizables

Documentación de todos los componentes disponibles en el portafolio.

## 📋 Tabla de Contenidos

1. [Badge](#badge)
2. [Tag](#tag)
3. [Card](#card)
4. [Modal](#modal)
5. [Timeline](#timeline)
6. [Breadcrumb](#breadcrumb)
7. [Button](#button-styles)
8. [SkeletonLoader](#skeletonloader)
9. [ScrollProgress](#scrollprogress)

## Badge

Insignias destacadas para resaltar información importante.

### Uso Básico
```jsx
import { Badge } from '@components/Badge'

<Badge label="Nuevo" variant="secondary" />
<Badge label="Popular" variant="accent" pulse />
```

### Props
```typescript
interface BadgeProps {
  label: string
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error'
  animated?: boolean
  pulse?: boolean
}
```

### Variantes
```jsx
<Badge label="Primary" variant="primary" />
<Badge label="Secondary" variant="secondary" />
<Badge label="Accent" variant="accent" />
<Badge label="Success" variant="success" />
<Badge label="Warning" variant="warning" />
<Badge label="Error" variant="error" />
```

## Tag

Etiquetas para categorías, tecnologías, etc.

### Uso Básico
```jsx
import { Tag } from '@components/Tag'

<Tag label="React" variant="secondary" />
<Tag label="TypeScript" icon="⚙️" />
<Tag label="Remover" removable onRemove={() => console.log('removed')} />
```

### Props
```typescript
interface TagProps {
  label: string
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error'
  size?: 'sm' | 'md' | 'lg'
  removable?: boolean
  onRemove?: () => void
  icon?: React.ReactNode
}
```

### Ejemplos
```jsx
// Pequeño
<Tag label="New" size="sm" variant="accent" />

// Mediano con icono
<Tag label="React 18" size="md" icon="⚛️" />

// Grande removible
<Tag label="JavaScript" size="lg" removable onRemove={handleRemove} />
```

## Card

Componente de tarjeta flexible y reutilizable.

### Uso Básico
```jsx
import { Card } from '@components/Card'

<Card className="p-6">
  <h3 className="font-bold">Título</h3>
  <p className="text-gray-400">Contenido de la tarjeta</p>
</Card>
```

### Props
```typescript
interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  gradient?: string
  onClick?: () => void
}
```

### Ejemplos
```jsx
// Card básica
<Card>
  <div className="p-6">Contenido</div>
</Card>

// Card con hover effect
<Card hover className="p-6">
  <h3>Proyecto</h3>
  <p>Descripción del proyecto</p>
</Card>

// Card con gradiente personalizado
<Card gradient="from-purple-800 to-pink-700">
  <div className="p-6">Contenido especial</div>
</Card>

// Card clickeable
<Card onClick={() => navigate('/project')} className="cursor-pointer">
  <div className="p-6">Click aquí</div>
</Card>
```

## Modal

Componentes modales profesionales.

### Uso Básico
```jsx
import { Modal } from '@components/Modal'
import { useState } from 'react'

export function MyComponent() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Abrir Modal</button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Mi Modal"
      >
        <p>Contenido del modal</p>
      </Modal>
    </>
  )
}
```

### Props
```typescript
interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
  closeButton?: boolean
}
```

### Ejemplos
```jsx
// Modal pequeño
<Modal isOpen={isOpen} onClose={handleClose} title="Confirmar" size="sm">
  ¿Estás seguro?
</Modal>

// Modal sin botón cerrar
<Modal isOpen={isOpen} onClose={handleClose} title="Cargando..." closeButton={false}>
  <Spinner />
</Modal>

// Modal grande
<Modal isOpen={isOpen} onClose={handleClose} title="Galería" size="lg">
  <ImageGallery />
</Modal>
```

## Timeline

Línea de tiempo visual para mostrar eventos.

### Uso Básico
```jsx
import { Timeline } from '@components/Timeline'

const events = [
  {
    date: 'Enero 2024',
    title: 'Nuevo Proyecto',
    description: 'Lanzamiento de nuevo proyecto',
    icon: '🚀',
    color: 'from-blue-500'
  },
  {
    date: 'Febrero 2024',
    title: 'Milestone',
    description: 'Alcanzamos 1000 usuarios',
    icon: '⭐',
    color: 'from-yellow-500'
  }
]

<Timeline items={events} />
```

### Props
```typescript
interface TimelineItem {
  date: string
  title: string
  description: string
  icon: string
  color?: string
}

interface TimelineProps {
  items: TimelineItem[]
}
```

## Breadcrumb

Navegación tipo breadcrumb.

### Uso Básico
```jsx
import { Breadcrumb } from '@components/Breadcrumb'

const items = [
  { label: 'Home', href: '/' },
  { label: 'Proyectos', href: '/projects' },
  { label: 'Mi Proyecto' }
]

<Breadcrumb items={items} onNavigate={(href) => navigate(href)} />
```

### Props
```typescript
interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
  onNavigate?: (href: string) => void
}
```

## Button Styles

Botones profesionales con variantes.

### Primario
```jsx
<motion.button
  whileHover={{ scale: 1.05 }}
  className="px-6 py-3 bg-gradient-to-r from-secondary to-accent text-primary font-bold rounded-lg hover:shadow-lg transition"
>
  Click me
</motion.button>
```

### Secundario
```jsx
<motion.button
  whileHover={{ scale: 1.05 }}
  className="px-6 py-3 bg-slate-800 text-secondary border border-secondary/50 font-bold rounded-lg hover:bg-slate-700 transition"
>
  Click me
</motion.button>
```

### Outline
```jsx
<motion.button
  whileHover={{ scale: 1.05 }}
  className="px-6 py-3 text-secondary border-2 border-secondary font-bold rounded-lg hover:bg-secondary/10 transition"
>
  Click me
</motion.button>
```

## SkeletonLoader

Skeleton loaders para estados de carga.

### Uso
```jsx
import { SkeletonLoader } from '@components/SkeletonLoader'

{isLoading ? <SkeletonLoader /> : <Content />}
```

## ScrollProgress

Barra de progreso de scroll.

### Uso
```jsx
import { ScrollProgress } from '@components/ScrollProgress'

<ScrollProgress />
```

Se dibuja automáticamente en la parte superior de la página.

## 🎨 Utilidades de Animación

### Variants de Framer Motion

```javascript
// Importar
import { fadeInUp, slideInLeft, staggerContainer } from '@animations/variants'

// Usar
<motion.div
  initial="hidden"
  whileInView="visible"
  variants={fadeInUp}
>
  Contenido
</motion.div>
```

### Disponibles
- `fadeInUp` - Fade in con movimiento hacia arriba
- `fadeInDown` - Fade in hacia abajo
- `slideInLeft` - Slide desde la izquierda
- `slideInRight` - Slide desde la derecha
- `staggerContainer` - Contenedor para animaciones escalonadas
- `scaleIn` - Escala desde 0

## 🔧 Custom Hooks

### useScrollAnimation
```jsx
import { useScrollAnimation } from '@hooks/useScrollAnimation'

export function MyComponent() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div ref={ref}>
      {isVisible && <p>¡Visible!</p>}
    </div>
  )
}
```

### useTheme
```jsx
import { useTheme } from '@hooks/useTheme'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button onClick={toggleTheme}>
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  )
}
```

## 🛠️ Utilidades

```javascript
import {
  scrollToElement,
  isValidEmail,
  formatNumber,
  copyToClipboard,
  getRandomColor,
  debounce
} from '@utils/helpers'

// Scroll a elemento
scrollToElement('about')

// Validar email
if (isValidEmail(email)) { ... }

// Formatear número
formatNumber(1234567) // "1.234.567"

// Copiar al portapapeles
copyToClipboard('Texto a copiar')

// Color aleatorio
const color = getRandomColor()

// Debounce
const debouncedSearch = debounce(search, 300)
```

---

**Última actualización:** v2.0
**Componentes:** 20+
**Hooks:** 2
**Variantes de Animación:** 6+

