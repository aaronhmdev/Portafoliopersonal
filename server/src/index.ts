import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import contactRoutes from './routes/contact.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const NODE_ENV = process.env.NODE_ENV || 'development'

// Middleware de seguridad
app.use(helmet())

// CORS - Permitir requests desde el frontend
app.use(
  cors({
    origin: process.env.NODE_ENV === 'production' 
      ? process.env.FRONTEND_URL 
      : ['http://localhost:5173', 'http://localhost:3000'],
    credentials: true,
  })
)

// Body parsers
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ limit: '10mb', extended: true }))

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    environment: NODE_ENV,
  })
})

// Routes
app.use('/api', contactRoutes)

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint no encontrado',
    path: req.path,
  })
})

// Error Handler
app.use((err: any, req: any, res: any, next: any) => {
  console.error('Error:', err)
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Error interno del servidor',
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════╗
║  Portfolio Server Running 🚀       ║
╠════════════════════════════════════╣
║  Port: ${PORT}
║  Environment: ${NODE_ENV}
║  URL: http://localhost:${PORT}
╚════════════════════════════════════╝
  `)
})

export default app
