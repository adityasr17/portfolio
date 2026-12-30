import { useState, type FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2, LoaderCircle, Mail, Phone, Send } from 'lucide-react'
import { profile } from './profile'

export function Contact() {
  const [status, setStatus] = useState<'ready' | 'sending' | 'sent' | 'error'>('ready')
  const [error, setError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        // The free Render service can take about a minute to wake after idle.
        signal: AbortSignal.timeout(90000),
      })
      const result = response.headers.get('content-type')?.includes('application/json')
        ? await response.json()
        : null
      if (!response.ok || !result?.ok) {
        setError(result?.error || 'Couldn’t confirm delivery. Please wait a minute and try again, or use the email link.')
        setStatus('error')
        return
      }
      form.reset()
      setStatus('sent')
    } catch {
      setError('Couldn’t reach the server. Please check your connection and try again.')
      setStatus('error')
    }
  }

  return <section className="section contact" id="contact" aria-labelledby="contact-title">
    <div className="container split">
      <div>
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title">Let’s talk<span>.</span></h2>
        <p className="body-text">I’m looking for software engineering roles. If you’re hiring or want to talk about a project, I’d love to hear from you.</p>
        <div className="contact-links">
          {profile.email && <a href={`mailto:${profile.email}`}><Mail size={18}/>{profile.email}</a>}
          <a href={'tel:' + profile.phone.replaceAll(' ', '')}><Phone size={18}/>{profile.phone}</a>
          {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={17}/></a>}
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={17}/></a>}
        </div>
      </div>
      <div className="form-card" aria-live="polite">
        {status === 'sent' ? <div className="success">
          <CheckCircle2 size={42}/>
          <h3>Message received!</h3>
          <p>Thanks for getting in touch.</p>
          <button className="button secondary" onClick={() => setStatus('ready')}>Send another message</button>
        </div> : <form onSubmit={submit}>
          <label>Name<input name="name" autoComplete="name" placeholder="Your name" required maxLength={80}/></label>
          <label>Email<input name="email" autoComplete="email" placeholder="you@example.com" type="email" required maxLength={254}/></label>
          <label className="wide">Message<textarea name="message" placeholder="Tell me about your idea…" rows={5} required maxLength={2000}/></label>
          {status === 'error' && <p className="wide error" role="alert">{error}</p>}
          <button className="wide button primary" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? <>Sending… <LoaderCircle className="spinning" size={18}/></> : <>Send message <Send size={17}/></>}
          </button>
        </form>}
      </div>
    </div>
  </section>
}
