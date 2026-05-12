import { motion } from 'framer-motion'

const clients = [
  'NIKE', 'ADIDAS', 'APPLE', 'BBC', 'VOGUE',
  'SPOTIFY', 'PATAGONIA', 'ROLLING STONE',
]

export default function ClientLogos() {
  return (
    <section className="relative grain-overlay bg-black-bg py-16 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-xs uppercase tracking-[0.2em] text-white/40 font-[family-name:var(--font-body)] mb-10"
        >
          Trusted by industry leaders
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center justify-between gap-8 overflow-x-auto pb-4 no-scrollbar"
        >
          {clients.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex-shrink-0"
            >
              <span className="text-white/80 font-bold font-[family-name:var(--font-display)] text-lg lg:text-xl tracking-[-0.02em] hover:text-yellow-accent transition-colors cursor-default">
                {name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
