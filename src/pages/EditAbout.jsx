import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const FN_URL = import.meta.env.VITE_UPDATE_CONTENT_FN_URL

export default function EditAbout() {
  const [password, setPassword] = useState('')
  const [content, setContent] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | saving | saved | error
  const [message, setMessage] = useState('')

  useEffect(() => {
    supabase
      .from('site_content')
      .select('content')
      .eq('id', 'about')
      .single()
      .then(({ data, error }) => {
        if (error) {
          setStatus('error')
          setMessage('Could not load current content.')
          return
        }
        setContent(data.content)
      })
  }, [])

  async function handleSave(e) {
    e.preventDefault()
    setStatus('saving')
    setMessage('')

    try {
      const res = await fetch(FN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: 'about', password, content }),
      })
      const data = await res.json()

      if (!res.ok) {
        setStatus('error')
        setMessage(data.error || 'Something went wrong.')
        return
      }

      setStatus('saved')
      setMessage('Saved — the About section is now updated.')
    } catch {
      setStatus('error')
      setMessage('Network error — try again.')
    }
  }

  return (
    <div className="min-h-screen bg-offwhite">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <h1 className="font-display text-3xl text-charcoal mb-2">Edit About Section</h1>
        <p className="font-body text-sm text-charcoal/60 mb-8">
          Paragraphs are separated by a blank line. Changes go live immediately — no redeploy needed.
        </p>

        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <label className="font-body text-sm font-medium text-charcoal">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full border border-hairline rounded-lg px-3 py-2 font-body text-sm"
              required
            />
          </label>

          <label className="font-body text-sm font-medium text-charcoal">
            Content
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={20}
              className="mt-1 w-full border border-hairline rounded-lg px-3 py-2 font-body text-sm leading-relaxed"
            />
          </label>

          <button
            type="submit"
            disabled={status === 'saving'}
            className="self-start font-body text-sm font-medium bg-sage text-offwhite px-6 py-3 rounded-full hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {status === 'saving' ? 'Saving…' : 'Save changes'}
          </button>

          {message && (
            <p
              className={`font-body text-sm ${status === 'error' ? 'text-red-600' : 'text-sage'}`}
            >
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
