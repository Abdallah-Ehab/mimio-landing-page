import { motion } from 'framer-motion'
import FloatingDecorations from './FloatingDecorations'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-white pt-20 overflow-hidden">
      <FloatingDecorations />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-5rem)]">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative z-20 pt-12 lg:pt-0"
          >
            <p className="text-sm font-[family-name:var(--font-body)] uppercase tracking-[0.2em] text-black-bg/60 mb-6">
              If you&apos;re looking for a
            </p>

            <h1 className="font-[family-name:var(--font-display)] font-extrabold leading-[0.95] -ml-1">
              <span className="relative inline-block">
                <span className="relative z-10 text-[14vw] lg:text-[120px] tracking-[-0.04em] text-pink-accent italic">
                  creative
                </span>
                <span className="absolute -inset-x-4 inset-y-2 bg-yellow-accent -rotate-1 z-0" />
              </span>
              <br />
              <span className="text-[10vw] lg:text-[80px] tracking-[-0.03em] text-black-bg block mt-2">
                agency that
              </span>
              <span className="text-[10vw] lg:text-[80px] tracking-[-0.03em] text-black-bg block">
                actually gives
              </span>
              <span className="text-[10vw] lg:text-[80px] tracking-[-0.03em] text-black-bg block">
                a damn.
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 text-lg lg:text-xl font-[family-name:var(--font-body)] text-black-bg/70 leading-relaxed max-w-lg"
            >
              We&apos;re an independent creative studio crafting bold brand narratives,
              award-winning campaigns, and digital experiences that stop the scroll.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-10 flex flex-wrap gap-4 items-center"
            >
              <a
                href="#contact"
                className="inline-block bg-yellow-accent text-black-bg font-bold font-[family-name:var(--font-body)] px-10 py-4 text-sm uppercase tracking-[0.15em] hard-shadow hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all duration-200"
              >
                Start a Project
              </a>
              <a
                href="#work"
                className="inline-block border-2 border-black-bg text-black-bg font-bold font-[family-name:var(--font-body)] px-10 py-4 text-sm uppercase tracking-[0.15em] hover:bg-black-bg hover:text-white transition-all duration-200"
              >
                See Our Work
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="relative z-20"
          >
            <div className="relative">
              <div className="aspect-[4/5] bg-black-bg/5 overflow-hidden border-2 border-black-bg">
                <div className="w-full h-full bg-gradient-to-br from-yellow-accent/20 via-pink-accent/10 to-black-bg/10 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      {[...Array(9)].map((_, i) => (
                        <div
                          key={i}
                          className="aspect-square bg-black-bg/10 rounded-sm"
                          style={{ opacity: 1 - i * 0.08 }}
                        />
                      ))}
                    </div>
                    <p className="text-xs uppercase tracking-[0.2em] text-black-bg/40 font-[family-name:var(--font-body)]">
                      Team Photo
                    </p>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 1, type: 'spring', stiffness: 200 }}
                className="absolute -bottom-6 -left-6 w-32 h-32 bg-yellow-accent border-2 border-black-bg flex items-center justify-center rounded-full"
              >
                <div className="text-center">
                  <span className="block text-2xl font-extrabold font-[family-name:var(--font-display)] text-black-bg">20+</span>
                  <span className="block text-[10px] uppercase tracking-[0.1em] font-[family-name:var(--font-body)] text-black-bg font-bold leading-tight">Talented Creatives</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1.2 }}
                className="absolute -top-4 -right-4 w-20 h-20 border-2 border-pink-accent rounded-full flex items-center justify-center bg-white"
              >
                <span className="text-pink-accent text-2xl font-bold font-[family-name:var(--font-display)]">✦</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-black-bg rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-3 bg-black-bg rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
