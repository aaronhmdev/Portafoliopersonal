import nodemailer from 'nodemailer'

export async function sendContactEmail(
  name: string,
  email: string,
  message: string
) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_PORT === '465',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  const mailOptions = {
    from: process.env.SMTP_USER,
    to: process.env.CONTACT_EMAIL,
    subject: `Nuevo mensaje de contacto de ${name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #38BDF8;">Nuevo mensaje de contacto</h2>
        
        <div style="background-color: #0F172A; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Nombre:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <hr style="border: none; border-top: 1px solid #334155; margin: 15px 0;">
          <p><strong>Mensaje:</strong></p>
          <p style="color: #D1D5DB; line-height: 1.6;">${message.replace(/\n/g, '<br>')}</p>
        </div>
        
        <footer style="color: #6B7280; font-size: 12px; margin-top: 20px;">
          <p>Este mensaje fue enviado desde tu portafolio web.</p>
        </footer>
      </div>
    `,
  }

  await transporter.sendMail(mailOptions)
}

export async function sendConfirmationEmail(
  email: string,
  name: string
) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_PORT === '465',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  const mailOptions = {
    from: process.env.SMTP_USER,
    to: email,
    subject: 'Recibimos tu mensaje',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #38BDF8;">¡Gracias por tu mensaje!</h2>
        
        <p style="color: #D1D5DB;">Hola <strong>${name}</strong>,</p>
        
        <p style="color: #D1D5DB; line-height: 1.6;">
          Hemos recibido tu mensaje exitosamente. Te responderé lo antes posible.
        </p>
        
        <div style="background-color: #22C55E; color: #0F172A; padding: 15px; border-radius: 8px; margin: 20px 0; text-align: center;">
          <p><strong>Tu mensaje ha sido enviado correctamente ✓</strong></p>
        </div>
        
        <footer style="color: #6B7280; font-size: 12px; margin-top: 20px;">
          <p>¡Esperamos hablar pronto!</p>
        </footer>
      </div>
    `,
  }

  await transporter.sendMail(mailOptions)
}
