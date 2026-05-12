import { motion } from 'framer-motion'

const posts = [
  {
    title: 'The Death of the Brief: Why We Killed the Creative Briefing',
    tag: 'Process',
    date: 'May 2026',
    color: 'bg-yellow-accent',
  },
  {
    title: 'How We Built a Brand for the Post-Attention Economy',
    tag: 'Strategy',
    date: 'Apr 2026',
    color: 'bg-pink-accent/15',
  },
  {
    title: 'Inside the Studio: A Day in the Life at Minio',
    tag: 'Culture',
    date: 'Mar 2026',
    color: 'bg-teal-accent/15',
  },
]

export default function BlogSection() {
  return (
    <section id="insights" className="bg-white py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-16"
        >
          <h2 className="font-[family-name:var(--font-display)] font-extrabold text-[12vw] lg:text-[80px] tracking-[-0.03em] text-black-bg leading-none">
            GET TO KNOW US<span className="text-yellow-accent">!</span>
          </h2>
          <a
            href="#"
            className="hidden lg:inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] font-bold font-[family-name:var(--font-body)] text-black-bg border-b-2 border-black-bg pb-1 hover:text-yellow-accent hover:border-yellow-accent transition-colors"
          >
            View All
          </a>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.15 }}
              className="group cursor-pointer"
            >
              <div className={`aspect-[4/3] ${post.color} border-2 border-black-bg mb-6 overflow-hidden relative`}>
                <div className="absolute inset-0 flex items-center justify-center opacity-30">
                  <div className="grid grid-cols-3 gap-2">
                    {[...Array(9)].map((_, j) => (
                      <div key={j} className="w-6 h-6 bg-black-bg/20 rounded-sm" />
                    ))}
                  </div>
                </div>
                <motion.div
                  className="absolute inset-0 bg-black-bg opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                />
                <span className="absolute top-4 left-4 bg-white text-black-bg text-[10px] uppercase tracking-[0.15em] font-bold font-[family-name:var(--font-body)] px-3 py-1.5 border border-black-bg">
                  {post.tag}
                </span>
              </div>

              <span className="text-xs uppercase tracking-[0.15em] text-black-bg/40 font-[family-name:var(--font-body)] font-bold">
                {post.date}
              </span>
              <h3 className="mt-2 font-[family-name:var(--font-display)] font-bold text-xl lg:text-2xl tracking-[-0.01em] text-black-bg group-hover:text-yellow-accent transition-colors leading-tight">
                {post.title}
              </h3>
              <span className="inline-flex items-center gap-1 mt-4 text-sm font-bold font-[family-name:var(--font-body)] uppercase tracking-[0.15em] text-black-bg group-hover:gap-3 transition-all">
                Read More →
              </span>
            </motion.article>
          ))}
        </div>

        <motion.a
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          href="#"
          className="mt-10 lg:hidden inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] font-bold font-[family-name:var(--font-body)] text-black-bg border-b-2 border-black-bg pb-1"
        >
          View All Articles
        </motion.a>
      </div>
    </section>
  )
}
