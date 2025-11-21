import nodemailer from 'nodemailer'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const config = useRuntimeConfig()

  console.log('SMTP CONFIG:', {
    host: config.smtpHost,
    port: config.smtpPort,
    user: config.smtpUser,
  })

  const transporter = nodemailer.createTransport({
    host: config.smtpHost,                  // smtp.hostinger.com
    port: Number(config.smtpPort),         // 465
    secure: true,                          // 465 = SSL/TLS
    auth: {
      user: config.smtpUser,               // info@mohra-ksa.com
      pass: config.smtpPass                // باسورد الإيميل من Hostinger
    }
  })

  try {
    await transporter.verify()
    const info = await transporter.sendMail({
      from: config.smtpFrom,
      to: config.smtpTo || config.smtpUser,
      subject: body.subject || 'Test email',
      text: body.message || 'Test message'
    })

    console.log('Email sent:', info.messageId)

    return { success: true }
  } catch (error: any) {
    console.error('Email error:', error)
    throw createError({
      statusCode: 500,
      statusMessage: error?.message || 'Failed to send email',
      data: error
    })
  }
})
