import { motion } from 'framer-motion'

export default function ContactSection() {
  return (
    <section id="contact" className="relative bg-yellow-accent py-24 lg:py-40 overflow-hidden">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute -top-32 -right-32 w-64 h-64 border-8 border-black-bg/10 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
        className="absolute -bottom-24 -left-24 w-48 h-48 border-8 border-black-bg/10 rounded-full"
      />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-[family-name:var(--font-display)] font-extrabold text-[15vw] lg:text-[120px] tracking-[-0.04em] text-black-bg leading-none mb-8"
        >
          CONTACT US<span className="text-white">!</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg lg:text-xl font-[family-name:var(--font-body)] text-black-bg/70 max-w-lg mb-12"
        >
          Got a project that needs some creative fire? Drop us a line.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <label className="block text-xs uppercase tracking-[0.15em] font-bold font-[family-name:var(--font-body)] text-black-bg mb-2">
                Name
              </label>
              <input
                type="text"
                className="w-full bg-transparent border-b-2 border-black-bg py-3 font-[family-name:var(--font-body)] text-black-bg placeholder:text-black-bg/30 focus:outline-none focus:bg-white/20 transition-colors px-2"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.15em] font-bold font-[family-name:var(--font-body)] text-black-bg mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full bg-transparent border-b-2 border-black-bg py-3 font-[family-name:var(--font-body)] text-black-bg placeholder:text-black-bg/30 focus:outline-none focus:bg-white/20 transition-colors px-2"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.15em] font-bold font-[family-name:var(--font-body)] text-black-bg mb-2">
                Message
              </label>
              <textarea
                rows={4}
                className="w-full bg-transparent border-b-2 border-black-bg py-3 font-[family-name:var(--font-body)] text-black-bg placeholder:text-black-bg/30 focus:outline-none focus:bg-white/20 transition-colors resize-none px-2"
                placeholder="Tell us about your project..."
              />
            </div>
            <motion.button
              whileHover={{ x: 4 }}
              type="submit"
              className="bg-black-bg text-white font-bold font-[family-name:var(--font-body)] px-12 py-4 text-sm uppercase tracking-[0.15em] hard-shadow-white hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all duration-200"
            >
              Send Message →
            </motion.button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="hidden lg:flex flex-col justify-center items-end"
          >
            <div className="text-right">
              <p className="text-black-bg/50 text-xs uppercase tracking-[0.2em] font-bold font-[family-name:var(--font-body)] mb-2">
                Based in
              </p>
              <p className="text-black-bg font-bold font-[family-name:var(--font-display)] text-3xl tracking-[-0.02em]">
                London
              </p>
              <p className="text-black-bg font-bold font-[family-name:var(--font-display)] text-3xl tracking-[-0.02em]">
                &amp; Berlin
              </p>

              <p className="text-black-bg/50 text-xs uppercase tracking-[0.2em] font-bold font-[family-name:var(--font-body)] mb-2 mt-12">
                Email
              </p>
              <p className="text-black-bg font-bold font-[family-name:var(--font-body)] text-lg">
                hello@minio.studio
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-2 bg-black-bg/10" />
    </section>
  )
}
