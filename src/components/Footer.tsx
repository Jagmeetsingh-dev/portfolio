import { ArrowUp } from 'lucide-react'
import { personal, navItems } from '../data/portfolio'

const socials = [
  { href: personal.socials.github, label: 'GitHub' },
  { href: personal.socials.linkedin, label: 'LinkedIn' },
  { href: personal.socials.twitter, label: 'Twitter' },
  { href: `mailto:${personal.email}`, label: 'Email' },
]

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative border-t border-white/15 bg-black">
      <div className="section-pad py-16">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
          {/* Brand statement */}
          <div>
            <p className="max-w-md font-display text-2xl font-bold uppercase leading-[1.05] tracking-tight text-white sm:text-3xl">
              Building software that solves real business problems.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {socials.map(({ href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer noopener"
                  className="font-mono text-xs uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="label">Navigate</h4>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() =>
                      document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="font-mono text-xs uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="label">Get In Touch</h4>
            <ul className="mt-5 space-y-3 font-mono text-xs uppercase tracking-[0.15em] text-white/50">
              <li>
                <a href={`mailto:${personal.email}`} className="transition-colors hover:text-white">
                  {personal.email}
                </a>
              </li>
              <li>{personal.location}</li>
            </ul>
            <button onClick={scrollTop} className="b-btn mt-7">
              <ArrowUp size={14} />
              Back To Top
            </button>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-7 sm:flex-row sm:items-center">
          <p className="label">
            © {new Date().getFullYear()} {personal.name}
          </p>
          <p className="label">React · TypeScript · Tailwind</p>
        </div>
      </div>
    </footer>
  )
}
