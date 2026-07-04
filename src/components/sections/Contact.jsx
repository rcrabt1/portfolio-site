import { useState } from 'react'

const FN_URL = import.meta.env.VITE_CONTACT_FN_URL

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errorMessage, setErrorMessage] = useState('')

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    setErrorMessage('')

    try {
      const res = await fetch(FN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (!res.ok) {
        setStatus('error')
        setErrorMessage(data.error || 'Something went wrong — try again.')
        return
      }

      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
      setErrorMessage('Network error — try again.')
    }
  }

  return (
    <section id="contact" className="bg-charcoal">
      <div className="max-w-xl mx-auto px-6 py-24">
        <p className="font-body text-xs font-medium uppercase tracking-[0.3em] text-sage mb-6 text-center">
          Contact
        </p>
        <p className="font-display text-2xl text-offwhite text-center mb-10">
          Have a role, a project, or just want to talk product? I'd love to hear from you.
        </p>

        {status === 'sent' ? (
          <p className="font-body text-sage text-center">
            Thanks for reaching out — I'll get back to you soon.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              required
              className="font-body text-sm bg-transparent border border-offwhite/20 rounded-lg px-4 py-3 text-offwhite placeholder:text-offwhite/40 focus:outline-none focus:border-sage"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              className="font-body text-sm bg-transparent border border-offwhite/20 rounded-lg px-4 py-3 text-offwhite placeholder:text-offwhite/40 focus:outline-none focus:border-sage"
            />
            <textarea
              name="message"
              placeholder="Message"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              className="font-body text-sm bg-transparent border border-offwhite/20 rounded-lg px-4 py-3 text-offwhite placeholder:text-offwhite/40 focus:outline-none focus:border-sage"
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="font-body text-sm font-medium bg-sage text-offwhite px-6 py-3 rounded-full hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            {status === 'error' && (
              <p className="font-body text-sm text-red-400">{errorMessage}</p>
            )}
          </form>
        )}
      </div>
    </section>
  )
}
