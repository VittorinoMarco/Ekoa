import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { siteInfo } from '../data/content'
import { fadeUp, staggerContainer } from '../lib/motion'
import { Button } from '../components/ui/Button'

interface FormState {
  name: string
  email: string
  phone: string
  message: string
  privacy: boolean
}

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  message: '',
  privacy: false,
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setErrorMessage('')

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMessage('Compila tutti i campi obbligatori.')
      setStatus('error')
      return
    }

    if (!form.privacy) {
      setErrorMessage('Devi accettare l\'informativa privacy.')
      setStatus('error')
      return
    }

    setStatus('loading')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = (await response.json()) as { error?: string }

      if (!response.ok) {
        throw new Error(data.error ?? 'Invio non riuscito.')
      }

      setStatus('success')
      setForm(initialForm)
    } catch (error) {
      setStatus('error')
      setErrorMessage(error instanceof Error ? error.message : 'Errore durante l\'invio.')
    }
  }

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="grid gap-12 lg:grid-cols-2"
        >
          <motion.div variants={fadeUp}>
            <p className="mb-4 text-xs font-medium tracking-[0.2em] text-ekoa-text-muted uppercase">
              Contatti
            </p>
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl">
              Prenota una consulenza
            </h1>
            <p className="mb-8 max-w-md text-base leading-relaxed text-ekoa-text-muted">
              Compila il modulo e ti ricontatteremo al più presto per fissare un appuntamento
              o rispondere alle tue domande.
            </p>

            <div className="space-y-4 rounded-[var(--radius-card)] bg-ekoa-muted p-8 text-sm text-ekoa-text-muted">
              <p>{siteInfo.address}</p>
              <p>
                <a href={`mailto:${siteInfo.email}`} className="hover:text-ekoa-accent">
                  {siteInfo.email}
                </a>
              </p>
              <p>
                <a href={`tel:${siteInfo.phone.replace(/\s/g, '')}`} className="hover:text-ekoa-accent">
                  {siteInfo.phone}
                </a>
              </p>
              <p>{siteInfo.hours}</p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <form
              onSubmit={handleSubmit}
              className="rounded-[var(--radius-card-lg)] border border-black/5 bg-white p-8 shadow-sm"
            >
              <div className="space-y-5">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium">Nome *</span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-2xl border border-black/10 px-4 py-3 text-sm outline-none transition focus:border-ekoa-accent"
                    required
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium">Email *</span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-2xl border border-black/10 px-4 py-3 text-sm outline-none transition focus:border-ekoa-accent"
                    required
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium">Telefono</span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-2xl border border-black/10 px-4 py-3 text-sm outline-none transition focus:border-ekoa-accent"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium">Messaggio *</span>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    className="w-full resize-none rounded-2xl border border-black/10 px-4 py-3 text-sm outline-none transition focus:border-ekoa-accent"
                    required
                  />
                </label>

                <label className="flex items-start gap-3 text-sm text-ekoa-text-muted">
                  <input
                    type="checkbox"
                    checked={form.privacy}
                    onChange={(e) => setForm({ ...form, privacy: e.target.checked })}
                    className="mt-1"
                  />
                  <span>
                    Acconsento al trattamento dei dati personali ai sensi del GDPR per essere
                    ricontattato dalla clinica.
                  </span>
                </label>
              </div>

              {status === 'success' && (
                <p className="mt-5 rounded-2xl bg-ekoa-accent/10 px-4 py-3 text-sm text-ekoa-accent">
                  Messaggio inviato con successo. Ti ricontatteremo presto.
                </p>
              )}

              {status === 'error' && errorMessage && (
                <p className="mt-5 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">
                  {errorMessage}
                </p>
              )}

              <div className="mt-8">
                <Button type="submit" disabled={status === 'loading'} className="w-full justify-center">
                  {status === 'loading' ? 'Invio in corso...' : 'Invia richiesta'}
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
