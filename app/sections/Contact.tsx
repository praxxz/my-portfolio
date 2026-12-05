'use client'

import { useState } from 'react'

type FormState = { name: string; email: string; message: string }
type Status = 'idle' | 'sending' | 'sent' | 'error'

export default function Contact() {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<Status>('idle')

  function handleChange(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSend() {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
      return
    }

    setStatus('sending')
    const subject = encodeURIComponent(`Portfolio / Engineering Enquiry from ${form.name}`)
    const body = encodeURIComponent(
      `Hi Prathamesh,\n\n${form.message}\n\n---\nFrom: ${form.name}\nEmail: ${form.email}`
    )
    const mailtoLink = `mailto:prathameshtikone655@gmail.com?subject=${subject}&body=${body}`

    setTimeout(() => {
      window.location.href = mailtoLink
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 4000)
    }, 400)
  }

  return (
    <section id="contact" className="bg-obsidian py-24 md:py-32 px-6 sm:px-10 lg:px-16 border-b border-white/[0.1]">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-ash mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-terra" />
          <span>05 / OPEN TO AUTOMATION, ROBOTICS &amp; EMBEDDED ROLES</span>
        </div>

        <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[1.02] tracking-[-0.02em] text-bone font-normal">
          Something great starts with{' '}
          <span className="italic font-light">a hello.</span>
        </h2>

        <p className="mt-5 text-[15px] text-ash max-w-lg mx-auto leading-relaxed">
          Industrial automation, embedded IoT prototypes, robotics collaborations, or full-stack web &amp; mobile engineering.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="text-[14px] font-body text-bone underline underline-offset-4 decoration-white/30 hover:decoration-terra hover:text-terra transition-colors"
          >
            {showForm ? 'Hide message form ×' : "Let's connect ↗"}
          </button>

          <a
            href="mailto:prathameshtikone655@gmail.com"
            className="text-[13px] font-mono text-ash hover:text-bone transition-colors"
          >
            prathameshtikone655@gmail.com
          </a>

          <a
            href="tel:+919220923225"
            className="text-[13px] font-mono text-ash hover:text-bone transition-colors"
          >
            +91 9220923225
          </a>
        </div>

        {showForm && (
          <div className="mt-10 text-left border border-white/[0.1] bg-surface p-6 sm:p-8 max-w-xl mx-auto space-y-5">
            <div>
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                disabled={status === 'sending' || status === 'sent'}
                className="w-full bg-obsidian text-[14px] text-bone placeholder:text-dim py-3 px-4 border border-white/[0.1] focus:border-terra outline-none transition-colors"
              />
            </div>

            <div>
              <input
                type="email"
                placeholder="Email address"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                disabled={status === 'sending' || status === 'sent'}
                className="w-full bg-obsidian text-[14px] text-bone placeholder:text-dim py-3 px-4 border border-white/[0.1] focus:border-terra outline-none transition-colors"
              />
            </div>

            <div>
              <textarea
                placeholder="Your message"
                rows={4}
                value={form.message}
                onChange={(e) => handleChange('message', e.target.value)}
                disabled={status === 'sending' || status === 'sent'}
                className="w-full bg-obsidian text-[14px] text-bone placeholder:text-dim py-3 px-4 border border-white/[0.1] focus:border-terra outline-none transition-colors resize-none"
              />
            </div>

            {status === 'error' && (
              <p className="text-[12px] text-terra font-mono">
                Please fill in all fields before sending.
              </p>
            )}

            <button
              type="button"
              onClick={handleSend}
              disabled={status === 'sending' || status === 'sent'}
              className="w-full py-3 bg-bone text-obsidian text-[12px] font-mono uppercase tracking-[0.14em] font-medium hover:bg-terra transition-colors"
            >
              {status === 'sent'
                ? 'Mail Client Opened'
                : status === 'sending'
                ? 'Opening Mail Client...'
                : 'Send Message ↗'}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
