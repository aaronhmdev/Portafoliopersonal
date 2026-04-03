import { Router, Request, Response } from 'express'
import { sendContactEmail, sendConfirmationEmail } from '../services/emailService.js'
import rateLimit from 'express-rate-limit'

const router = Router()

// Rate limiting: máximo 5 mensajes por hora por IP
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hora
  max: 5,
  message: 'Demasiados mensajes enviados desde esta IP, intenta más tarde.',
  standardHeaders: true,
  legacyHeaders: false,
})

interface ContactRequest extends Request {
  body: {
    name: string
    email: string
    message: string
  }
}

// Validación básica
function validateContactForm(data: any) {
  const errors: string[] = []

  if (!data.name || data.name.trim().length < 2) {
    errors.push('El nombre es requerido (mínimo 2 caracteres)')
  }

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push('Email inválido')
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.push('El mensaje es requerido (mínimo 10 caracteres)')
  }

  return errors
}

// Endpoint para contacto
router.post('/contact', contactLimiter, async (req: ContactRequest, res: Response) => {
  try {
    const { name, email, message } = req.body

    // Validación
    const validationErrors = validateContactForm(req.body)
    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validación fallida',
        errors: validationErrors,
      })
    }

    // Sanitización básica
    const sanitizedName = name.trim().substring(0, 100)
    const sanitizedEmail = email.trim().toLowerCase()
    const sanitizedMessage = message.trim().substring(0, 5000)

    // Enviar email al propietario
    await sendContactEmail(sanitizedName, sanitizedEmail, sanitizedMessage)

    // Enviar confirmación al usuario
    await sendConfirmationEmail(sanitizedEmail, sanitizedName)

    res.status(200).json({
      success: true,
      message: 'Mensaje enviado exitosamente',
    })
  } catch (error) {
    console.error('Error sending contact email:', error)
    res.status(500).json({
      success: false,
      message: 'Error al enviar el mensaje. Intenta más tarde.',
    })
  }
})

export default router
