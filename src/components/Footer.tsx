import { motion } from 'framer-motion'

const socialLinks = [
  { label: 'Instagram', href: '#' },
  { label: 'Twitter / X', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Behance', href: '#' },
  { label: 'Dribbble', href: '#' },
]

const footerLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#' },
  { label: 'Services', href: '#' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="relative grain-overlay bg-black-bg py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-3 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <a href="#" className="text-3xl font-bold font-[family-name:var(--font-display)] tracking-tight">
              <span className="text-white">MINIO</span>
              <span className="text-yellow-accent">.</span>
            </a>
            <p className="mt-4 text-white/40 text-sm font-[family-name:var(--font-body)] max-w-xs">
              An independent creative agency crafting bold narratives and award-winning digital experiences.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-white/40 text-xs uppercase tracking-[0.2em] font-bold font-[family-name:var(--font-body)] mb-6">
              Navigation
            </h4>
            <div className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-white/70 hover:text-yellow-accent transition-colors text-sm font-[family-name:var(--font-body)]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-white/40 text-xs uppercase tracking-[0.2em] font-bold font-[family-name:var(--font-body)] mb-6">
              Connect
            </h4>
            <div className="flex flex-col gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-white/70 hover:text-yellow-accent transition-colors text-sm font-[family-name:var(--font-body)]"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <p className="mt-8 text-white/30 text-xs font-[family-name:var(--font-body)]">
              hello@minio.studio
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 pt-8 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-4"
        >
          <p className="text-white/30 text-xs font-[family-name:var(--font-body)]">
            &copy; 2026 Minio Studio. All rights reserved.
          </p>
          <p className="text-white/20 text-xs font-[family-name:var(--font-body)]">
            Crafted with purpose in London &amp; Berlin
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
