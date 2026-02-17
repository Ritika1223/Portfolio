import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import emailjs from '@emailjs/browser'

const EMAILJS_SERVICE = 'service_odwl7as'
const EMAILJS_TEMPLATE = 'template_db1n8d8'
const EMAILJS_PUBLIC_KEY = 'UcsRAsk6jlWBlAJKJ'

// Initialize EmailJS so sendForm works 
emailjs.init(EMAILJS_PUBLIC_KEY)

const ICONS = {
  github: (
    <path fill="currentColor" fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
  ),
  linkedin: (
    <path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  ),
  email: (
    <>
      <path fill="currentColor" d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
      <path fill="currentColor" d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
    </>
  ),
}

export default function Contact({ data }) {
  const [form, setForm] = useState({ from_name: '', from_email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const ref = useRef(null)
  const formRef = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  if (!data) return null

  const { heading, subheading, successMessage, social, formLabels } = data
  const labels = formLabels || {}
  const nameLabel = labels.nameLabel ?? 'Name'
  const emailLabel = labels.emailLabel ?? 'Email'
  const messageLabel = labels.messageLabel ?? 'Message'
  const namePlaceholder = labels.namePlaceholder ?? 'Your name'
  const emailPlaceholder = labels.emailPlaceholder ?? 'your@email.com'
  const messagePlaceholder = labels.messagePlaceholder ?? 'Your message...'
  const submitLabel = labels.submitLabel ?? 'Send Message'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    const formEl = formRef.current
    if (!formEl) {
      setError('Form not ready. Please try again.')
      return
    }
    setLoading(true)
    try {
      await emailjs.sendForm(EMAILJS_SERVICE, EMAILJS_TEMPLATE, formEl, {
        publicKey: EMAILJS_PUBLIC_KEY,
      })
      setSent(true)
      setForm({ from_name: '', from_email: '', message: '' })
    } catch (err) {
      const message =
        err?.text ||
        err?.message ||
        (typeof err === 'string' ? err : 'Could not send. Please try again or email ritichaudhary112@gmail.com directly.')
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (error) setError(null)
  }

  return (
    <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6 bg-gray-100 dark:bg-gray-900/50">
      <div ref={ref} className="max-w-2xl mx-auto">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          {heading}
        </motion.h2>
        <motion.p
          className="text-gray-600 dark:text-gray-400 mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {subheading}
        </motion.p>

        {sent ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-lg font-medium text-black dark:text-white py-8"
          >
            {successMessage}
          </motion.p>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="from_name" className="block text-sm font-medium text-black dark:text-white mb-2">
                {nameLabel}
              </label>
              <input
                id="from_name"
                name="from_name"
                type="text"
                required
                value={form.from_name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 text-black dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-black/20 dark:focus:ring-white/30 focus:border-transparent outline-none transition"
                placeholder={namePlaceholder}
              />
            </div>
            <div>
              <label htmlFor="from_email" className="block text-sm font-medium text-black dark:text-white mb-2">
                {emailLabel}
              </label>
              <input
                id="from_email"
                name="from_email"
                type="email"
                required
                value={form.from_email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 text-black dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-black/20 dark:focus:ring-white/30 focus:border-transparent outline-none transition"
                placeholder={emailPlaceholder}
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-black dark:text-white mb-2">
                {messageLabel}
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-white/20 bg-white dark:bg-white/5 text-black dark:text-white placeholder-gray-500 focus:ring-2 focus:ring-black/20 dark:focus:ring-white/30 focus:border-transparent outline-none transition resize-none"
                placeholder={messagePlaceholder}
              />
            </div>
            {error && (
              <p className="text-sm text-red-600 dark:text-red-400" role="alert">
                {error}
              </p>
            )}
            <motion.button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-semibold rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              whileHover={!loading ? { scale: 1.01 } : {}}
              whileTap={!loading ? { scale: 0.99 } : {}}
            >
              {loading ? 'Sending...' : submitLabel}
            </motion.button>
          </form>
          </motion.div>
        )}

        {social?.length > 0 && (
          <motion.div
            className="flex gap-6 justify-center mt-12"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {social.map((s) => (
              <motion.a
                key={s.name}
                href={s.url}
                target={s.icon === 'email' ? undefined : '_blank'}
                rel={s.icon === 'email' ? undefined : 'noopener noreferrer'}
                className="w-12 h-12 rounded-full border-2 border-gray-300 dark:border-white/30 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label={s.name}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  {ICONS[s.icon] || null}
                </svg>
              </motion.a>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
