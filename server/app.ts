import express, { type ErrorRequestHandler } from 'express'
import { rateLimit } from 'express-rate-limit'
import type { MessageStore } from './store.js'

function clean(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

export function createApp(store: MessageStore | null, onRender = false) {
  const app = express()
  if (onRender) app.set('trust proxy', 1)
  app.disable('x-powered-by')
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
    res.setHeader('X-Frame-Options', 'DENY')
    next()
  })

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Too many messages. Please try again in 15 minutes.' },
  })
  app.post('/api/contact', limiter, express.json({ limit: '16kb' }), async (req, res) => {
    if (!store) {
      return res.status(503).json({ error: 'The form is temporarily unavailable. Please use the email link instead.' })
    }
    if (!req.is('application/json')) {
      return res.status(415).json({ error: 'Please submit the contact form as JSON.' })
    }
    const name = clean(req.body?.name)
    const email = clean(req.body?.email)
    const message = clean(req.body?.message)

    if (!name || name.length > 80 || /[\r\n]/.test(name)) {
      return res.status(400).json({ error: 'Enter a name of up to 80 characters.' })
    }
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Enter a valid email address.' })
    }
    if (!message || message.length > 2000) {
      return res.status(400).json({ error: 'Enter a message of up to 2,000 characters.' })
    }
    await store.insert({ name, email, message, createdAt: new Date().toISOString() })
    return res.status(201).json({ ok: true })
  })
  app.use('/api', (_req, res) => res.status(404).json({ error: 'Unknown endpoint.' }))
  const handleError: ErrorRequestHandler = (err, _req, res, _next) => {
    if (err.status === 413) return res.status(413).json({ error: 'Message too large.' })
    if (err.status === 400) return res.status(400).json({ error: 'Invalid submission.' })
    console.error('Contact form failed', err.name)
    return res.status(500).json({ error: 'Unable to save your message. Please try again or use the email link.' })
  }
  app.use('/api', handleError)
  return app
}
