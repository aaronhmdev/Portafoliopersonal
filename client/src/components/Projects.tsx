import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer, hoverScale } from '@animations/variants'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  image: string
  demoUrl?: string
  codeUrl?: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Plataforma de compras completa con carrito, checkout y panel de administración.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
    image: '🛍️',
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Aplicación de gestión de tareas con autenticación y sincronización en tiempo real.',
    technologies: ['React', 'Firebase', 'TypeScript', 'Framer Motion'],
    image: '✅',
    demoUrl: '#',
    codeUrl: '#',
  },
  {
    id: 3,
    title: 'Analytics Dashboard',
    description: 'Dashboard interactivo con gráficos, métricas y exportación de reportes.',
    technologies: ['React', 'Chart.js', 'Express', 'PostgreSQL'],
    image: '📊',
    demoUrl: '#',
    codeUrl: '#',
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
        className="max-w-6xl mx-auto"
      >
        <motion.h2
          variants={fadeInUp}
          className="text-4xl sm:text-5xl font-bold mb-16 text-center text-white"
        >
          Proyectos Destacados
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={fadeInUp}
              custom={index}
              className="bg-primary rounded-lg overflow-hidden border border-slate-700 hover:border-secondary transition-all hover:shadow-lg hover:shadow-secondary/20"
              {...hoverScale}
            >
              {/* Imagen */}
              <div className="h-48 bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center text-7xl border-b border-slate-700">
                {project.image}
              </div>

              {/* Contenido */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-white">{project.title}</h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">{project.description}</p>

                {/* Tecnologías */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-slate-800 text-secondary text-xs rounded-full border border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Botones */}
                <div className="flex gap-4">
                  {project.demoUrl && (
                    <motion.a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      className="flex-1 flex items-center justify-center gap-2 bg-secondary text-primary px-4 py-2 rounded font-semibold hover:bg-sky-400 transition-colors text-sm"
                    >
                      <FiExternalLink /> Demo
                    </motion.a>
                  )}
                  {project.codeUrl && (
                    <motion.a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      className="flex-1 flex items-center justify-center gap-2 border border-secondary text-secondary px-4 py-2 rounded font-semibold hover:bg-secondary hover:text-primary transition-colors text-sm"
                    >
                      <FiGithub /> Código
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
