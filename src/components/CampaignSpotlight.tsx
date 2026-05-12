import { motion } from 'framer-motion'

export default function CampaignSpotlight() {
  return (
    <section className="relative bg-yellow-accent py-24 lg:py-40 overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(0,0,0,0.15) 20px, rgba(0,0,0,0.15) 40px)`,
        }}
      />

      <motion.div
        initial={{ rotate: -3 }}
        animate={{ rotate: 3 }}
        transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        className="absolute -top-12 -right-12 w-40 h-40 border-4 border-black-bg rounded-full opacity-20"
      />
      <motion.div
        initial={{ rotate: 5 }}
        animate={{ rotate: -5 }}
        transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        className="absolute -bottom-16 -left-16 w-56 h-56 border-4 border-black-bg opacity-10"
        style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
      />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block text-xs uppercase tracking-[0.2em] font-bold font-[family-name:var(--font-body)] text-black-bg/60 mb-4 bg-white px-4 py-2 border-2 border-black-bg">
              Featured Campaign
            </span>
            <h2 className="font-[family-name:var(--font-display)] font-extrabold text-[12vw] lg:text-[96px] tracking-[-0.04em] text-black-bg leading-none mt-6">
              NOISE
            </h2>
            <p className="font-[family-name:var(--font-display)] font-extrabold text-[8vw] lg:text-[64px] tracking-[-0.03em] text-black-bg/80 leading-none mt-2">
              CANCEL
            </p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8 text-lg font-[family-name:var(--font-body)] text-black-bg/70 leading-relaxed max-w-md"
            >
              Our award-winning campaign for Noise Cancel redefined what a social-first
              brand launch looks like. 12M+ impressions in 48 hours.
            </motion.p>

            <motion.a
              href="#"
              whileHover={{ x: 5 }}
              className="inline-flex items-center gap-2 mt-8 text-black-bg font-bold font-[family-name:var(--font-body)] text-sm uppercase tracking-[0.15em] border-b-2 border-black-bg pb-1"
            >
              View Case Study
              <span className="text-lg">→</span>
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/3] bg-black-bg border-4 border-black-bg relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-accent/30 via-pink-accent/20 to-black-bg/30" />
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent 15px, rgba(255,255,255,0.1) 15px, rgba(255,255,255,0.1) 30px)`,
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white/30 font-[family-name:var(--font-display)] font-extrabold text-[8vw] lg:text-[64px] tracking-[-0.04em]">
                  NC
                </span>
              </div>
            </div>

            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: 'spring' }}
              className="absolute -bottom-4 -right-4 w-24 h-24 bg-white border-2 border-black-bg flex items-center justify-center"
            >
              <motion.span
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="text-black-bg font-[family-name:var(--font-display)] font-bold text-lg"
              >
                ✦
              </motion.span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-0 left-0 right-0 h-1 bg-black-bg/20"
      />
    </section>
  )
}
