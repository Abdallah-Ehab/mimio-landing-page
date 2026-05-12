import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex items-center justify-between h-20">
        <a href="#" className="text-2xl font-bold font-[family-name:var(--font-display)] tracking-tight">
          <span className={scrolled ? 'text-black-bg' : 'text-black-bg'}>MINIO</span>
          <span className="text-yellow-accent">.</span>
        </a>

        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium font-[family-name:var(--font-body)] uppercase tracking-[0.15em] text-black-bg hover:text-yellow-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
          <span className="text-sm font-medium font-[family-name:var(--font-body)] uppercase tracking-[0.15em] text-black-bg/50 cursor-pointer hover:text-black-bg transition-colors">
            EN / FR
          </span>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-black-bg transition-transform ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-black-bg transition-opacity ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-black-bg transition-transform ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium font-[family-name:var(--font-body)] uppercase tracking-[0.15em] text-black-bg"
                >
                  {link.label}
                </a>
              ))}
              <span className="text-sm font-medium font-[family-name:var(--font-body)] uppercase tracking-[0.15em] text-black-bg/50">
                EN / FR
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
