import { motion } from 'framer-motion'

const publications = [
  'COMMUNICATION ARTS', 'THE DRUM', 'ADWEEK', 'IT\'S NICE THAT',
  'D&AD', 'AIGA EYE ON DESIGN', 'CAMPAIGN', 'CREATIVE REVIEW',
]

export default function PressSection() {
  return (
    <section className="relative grain-overlay bg-black-bg py-20 lg:py-28 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-xs uppercase tracking-[0.2em] text-white/40 font-[family-name:var(--font-body)] mb-12"
        >
          As Featured In
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8"
        >
          {publications.map((pub, i) => (
            <motion.span
              key={pub}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="text-white/60 font-bold font-[family-name:var(--font-display)] text-sm lg:text-base tracking-[-0.01em] hover:text-white/90 transition-colors cursor-default"
            >
              {pub}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
