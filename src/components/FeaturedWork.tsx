import { motion } from 'framer-motion'

const workItems = [
  { title: 'SPORT NATION', tag: 'Brand Identity', color: 'bg-yellow-accent', textColor: 'text-black-bg' },
  { title: 'CULTURE LAB', tag: 'Campaign', color: 'bg-pink-accent/20', textColor: 'text-black-bg' },
  { title: 'URBAN PULSE', tag: 'Digital Experience', color: 'bg-teal-accent/20', textColor: 'text-black-bg' },
  { title: 'RAW EDGE', tag: 'Art Direction', color: 'bg-black-bg', textColor: 'text-white' },
  { title: 'NOISE CANCEL', tag: 'Social Campaign', color: 'bg-yellow-accent/40', textColor: 'text-black-bg' },
  { title: 'FRONTIER', tag: 'Launch Campaign', color: 'bg-pink-accent/10', textColor: 'text-black-bg' },
]

export default function FeaturedWork() {
  return (
    <section id="work" className="bg-white py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <motion.h2
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="font-[family-name:var(--font-display)] font-extrabold text-[15vw] lg:text-[120px] tracking-[-0.04em] text-black-bg leading-none mb-16 -ml-1"
        >
          THE WORK<span className="text-yellow-accent">.</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`group relative ${item.color} border-2 border-black-bg overflow-hidden cursor-pointer`}
            >
              <div className="aspect-[4/3] flex items-center justify-center p-8">
                <div className="text-center">
                  <div className="grid grid-cols-4 gap-2 mb-6 opacity-40">
                    {[...Array(8)].map((_, j) => (
                      <div
                        key={j}
                        className={`aspect-square ${item.color === 'bg-black-bg' ? 'bg-white/10' : 'bg-black-bg/10'} rounded-sm`}
                      />
                    ))}
                  </div>
                  <span className={`inline-block text-[10px] uppercase tracking-[0.2em] font-bold font-[family-name:var(--font-body)] mb-3 ${item.textColor} opacity-60`}>
                    {item.tag}
                  </span>
                  <h3 className={`font-[family-name:var(--font-display)] font-bold text-2xl lg:text-3xl tracking-[-0.02em] ${item.textColor}`}>
                    {item.title}
                  </h3>
                </div>
              </div>

              <motion.div
                className="absolute inset-0 bg-black-bg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <span className="text-white font-[family-name:var(--font-display)] font-bold text-sm uppercase tracking-[0.15em]">
                  View Project →
                </span>
              </motion.div>

              {i % 2 === 0 && (
                <div className="absolute top-3 right-3 w-8 h-8 border-2 border-black-bg rounded-full flex items-center justify-center bg-white">
                  <span className="text-black-bg text-xs font-bold">→</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
