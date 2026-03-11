'use client'

import { useState } from 'react'

const contactInfo = [
  {
    label: 'Email',
    value: 'abilaji96@gmail.com',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    href: 'mailto:abilaji96@gmail.com',
  },
  {
    label: 'Phone',
    value: '+62 895-0663-5507',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    href: 'tel:+6289506635507',
  },
]

const socials = [
  { name: 'LinkedIn', icon: '/linkedin.svg', href: 'https://www.linkedin.com/in/abilaji/' },
  { name: 'Dribbble', icon: '/dribbble.svg', href: 'https://dribbble.com/abilaji' },
  { name: 'Instagram', icon: '/instagram.svg', href: 'https://www.instagram.com/rio_abilaji/' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const validate = () => {
    const newErrors = { name: '', email: '', message: '' }
    let isValid = true

    if (!form.name.trim()) {
      newErrors.name = 'Name is required.'
      isValid = false
    } else if (form.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.'
      isValid = false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
    if (!form.email.trim()) {
      newErrors.email = 'Email is required.'
      isValid = false
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = 'Enter a valid email (e.g. name@example.com).'
      isValid = false
    }

    if (!form.message.trim()) {
      newErrors.message = 'Message is required.'
      isValid = false
    } else if (form.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.'
      isValid = false
    } else if (form.message.trim().length > 370) {
      newErrors.message = 'Message cannot exceed 370 characters.'
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('loading')

    try {
      const res = await fetch('https://formspree.io/f/mvzwgwpy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      })

      if (res.ok) {
        setStatus('success')
        setTimeout(() => {
          setStatus('idle')
          setForm({ name: '', email: '', message: '' })
        }, 4000)
      } else {
        setStatus('error')
        setTimeout(() => setStatus('idle'), 4000)
      }
    } catch (err) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-40 bg-accent/5 rounded-full blur-[80px]" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-accent-3 tracking-widest uppercase">03 — Contact</span>
            <span className="flex-1 h-px bg-border max-w-xs" />
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-text">
            Say Hi, and Let's
            <br />
            <span className="text-gradient">Collaborate!</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Info */}
          <div>
            <p className="font-body text-text-2 text-lg leading-relaxed mb-10">
              If you have any ideas for apps and have a passion for solving problems and making a good impact, don't hesitate to reach out.
            </p>

            <div className="flex flex-col gap-4 mb-10">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="group flex items-center gap-4 p-4 rounded-xl bg-surface border border-border hover:border-accent/30 transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-mono text-xs text-muted mb-0.5">{item.label}</p>
                    <p className="font-body text-sm text-text font-medium">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div>
              <p className="font-mono text-xs text-muted uppercase tracking-widest mb-4">Follow my journey on:</p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl bg-surface border border-border flex items-center justify-center hover:border-accent/30 hover:shadow-[0_0_20px_rgba(79,156,249,0.15)] hover:bg-card transition-all duration-300"
                    title={s.name}
                  >
                    <img
                      src={s.icon}
                      alt={s.name}
                      className="w-7 h-7 object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">

            {/* Name */}
            <div>
              <label htmlFor="name" className="block font-mono text-xs text-muted uppercase tracking-wider mb-2">
                Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className={`w-full px-4 py-3.5 bg-surface border rounded-xl font-body text-sm text-text placeholder:text-muted focus:outline-none transition-colors ${errors.name
                    ? 'border-red-500/60 focus:border-red-500'
                    : 'border-border focus:border-accent/50'
                  }`}
              />
              {errors.name && (
                <p className="font-mono text-xs text-red-400 mt-1.5">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block font-mono text-xs text-muted uppercase tracking-wider mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="name@example.com"
                className={`w-full px-4 py-3.5 bg-surface border rounded-xl font-body text-sm text-text placeholder:text-muted focus:outline-none transition-colors ${errors.email
                    ? 'border-red-500/60 focus:border-red-500'
                    : 'border-border focus:border-accent/50'
                  }`}
              />
              {errors.email && (
                <p className="font-mono text-xs text-red-400 mt-1.5">{errors.email}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="message" className="block font-mono text-xs text-muted uppercase tracking-wider">
                  Message
                </label>
                <span className={`font-mono text-xs transition-colors ${form.message.length > 370
                    ? 'text-red-400'
                    : form.message.length > 300
                      ? 'text-amber-400'
                      : 'text-muted'
                  }`}>
                  {form.message.length}/370
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                rows={5}
                maxLength={370}
                className={`w-full px-4 py-3.5 bg-surface border rounded-xl font-body text-sm text-text placeholder:text-muted focus:outline-none transition-colors resize-none ${errors.message
                    ? 'border-red-500/60 focus:border-red-500'
                    : 'border-border focus:border-accent/50'
                  }`}
              />
              {errors.message && (
                <p className="font-mono text-xs text-red-400 mt-1.5">{errors.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === 'loading'}
              style={{ backgroundColor: status === 'idle' || status === 'loading' ? '#1e6acd' : undefined }}
              className={`w-full py-4 rounded-xl font-display font-bold text-sm transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed disabled:scale-100 ${status === 'success'
                  ? 'bg-accent-3 text-bg'
                  : status === 'error'
                    ? 'bg-red-500/80 text-white'
                    : 'text-bg hover:opacity-90 hover:shadow-lg hover:shadow-accent/20'
                }`}
            >
              {status === 'loading' && (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Sending...
                </span>
              )}
              {status === 'success' && '✓ Message Sent!'}
              {status === 'error' && '✕ Failed, Try Again'}
              {status === 'idle' && 'Send Message'}
            </button>

          </form>
        </div>
      </div>
    </section>
  )
}