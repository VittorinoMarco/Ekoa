import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import rateLimit from 'express-rate-limit'
import { Resend } from 'resend'

const app = express()
const port = Number(process.env.PORT) || 3001

const resendApiKey = process.env.RESEND_API_KEY
const contactToEmail = process.env.CONTACT_TO_EMAIL
const contactFromEmail = process.env.CONTACT_FROM_EMAIL
const allowedOrigin = process.env.ALLOWED_ORIGIN || 'http://localhost:5173'

app.use(
  cors({
    origin: allowedOrigin,
    methods: ['POST'],
  }),
)
app.use(express.json({ limit: '32kb' }))

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Troppe richieste. Riprova tra un minuto.' },
})

app.post('/api/contact', limiter, async (req, res) => {
  const { name, email, phone, message, privacy } = req.body ?? {}

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Compila tutti i campi obbligatori.' })
  }

  if (!privacy) {
    return res.status(400).json({ error: 'Devi accettare l\'informativa privacy.' })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(String(email))) {
    return res.status(400).json({ error: 'Email non valida.' })
  }

  if (!resendApiKey || !contactToEmail || !contactFromEmail) {
    return res.status(503).json({
      error: 'Servizio email non configurato. Imposta le variabili env Resend.',
    })
  }

  try {
    const resend = new Resend(resendApiKey)

    await resend.emails.send({
      from: contactFromEmail,
      to: contactToEmail,
      replyTo: String(email),
      subject: `Nuova richiesta da ${String(name).trim()}`,
      html: `
        <h2>Nuova richiesta contatti — EKOA</h2>
        <p><strong>Nome:</strong> ${escapeHtml(String(name))}</p>
        <p><strong>Email:</strong> ${escapeHtml(String(email))}</p>
        <p><strong>Telefono:</strong> ${escapeHtml(String(phone || 'Non indicato'))}</p>
        <p><strong>Messaggio:</strong></p>
        <p>${escapeHtml(String(message)).replace(/\n/g, '<br>')}</p>
      `,
    })

    return res.json({ ok: true })
  } catch (error) {
    console.error('Resend error:', error)
    return res.status(500).json({ error: 'Invio email non riuscito.' })
  }
})

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

app.listen(port, () => {
  console.log(`EKOA API listening on http://localhost:${port}`)
})
