import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle2, AlertCircle, ArrowUpRight } from 'lucide-react'
import { personal } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import { fadeUp, stagger, viewport } from './motion'
import { submitToWebezio } from '../lib/webezio'

const channels = [
  { label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
  { label: 'LinkedIn', value: '/in/jagmeetsingh', href: personal.socials.linkedin },
  { label: 'GitHub', value: '@jagmeetsingh', href: personal.socials.github },
  { label: 'Twitter / X', value: '@jagmeetsingh', href: personal.socials.twitter },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSending(true)
    setError(null)
    try {
      // Submissions land in the Webezio Labs inbox and create a CRM contact.
      await submitToWebezio('contact', { ...form })
      setSent(true)
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setSent(false), 4000)
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong — please try again.',
      )
    } finally {
      setSending(false)
    }
  }

  const inputClass =
    'w-full border border-white/20 bg-transparent px-4 py-3.5 text-sm text-white placeholder:text-white/45 transition-colors focus:border-white focus:outline-none'

  return (
    <section id="contact" className="relative border-t border-white/10 py-24 sm:py-32">
      <div className="section-pad">
        <SectionHeading
          index="03 — Contact"
          eyebrow="Get In Touch"
          title={"Let's build\nsomething great"}
          align="left"
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left: channels */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <motion.p variants={fadeUp} className="label">
              {personal.location}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-6 border-t border-white/15">
              {channels.map(({ label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between border-b border-white/15 py-5 transition-colors hover:bg-white/[0.03]"
                >
                  <div>
                    <p className="label">{label}</p>
                    <p className="mt-1.5 font-display text-lg text-white">{value}</p>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="text-white/30 transition-colors group-hover:text-white"
                  />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: form */}
          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            onSubmit={handleSubmit}
            className="border border-white/15 p-7 sm:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="label mb-2 block">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="email" className="label mb-2 block">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className={inputClass}
                />
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="message" className="label mb-2 block">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project or role..."
                className={`${inputClass} resize-none`}
              />
            </div>
            <button
              type="submit"
              disabled={sent || sending}
              className="b-btn-solid mt-7 w-full disabled:cursor-not-allowed disabled:opacity-70"
            >
              {sent ? (
                <>
                  <CheckCircle2 size={16} />
                  Message Sent
                </>
              ) : sending ? (
                <>
                  <Send size={16} />
                  Sending…
                </>
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </button>
            {error && (
              <p
                role="alert"
                className="mt-4 flex items-center gap-2 text-sm text-red-400"
              >
                <AlertCircle size={15} />
                {error}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
