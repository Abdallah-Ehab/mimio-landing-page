import { motion } from 'framer-motion'

const shapes = [
  { type: 'triangle', color: 'fill-yellow-accent', size: 24, x: '5%', y: '15%', delay: 0 },
  { type: 'circle', color: 'fill-pink-accent', size: 16, x: '90%', y: '25%', delay: 0.5 },
  { type: 'triangle', color: 'fill-yellow-accent', size: 18, x: '80%', y: '60%', delay: 1 },
  { type: 'circle', color: 'fill-pink-accent', size: 12, x: '15%', y: '70%', delay: 1.5 },
  { type: 'triangle', color: 'fill-yellow-accent', size: 30, x: '50%', y: '10%', delay: 0.3 },
  { type: 'arrow', color: 'stroke-pink-accent', size: 20, x: '70%', y: '80%', delay: 0.8 },
]

export default function FloatingDecorations() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {shapes.map((s, i) => {
        const Component = s.type === 'circle' ? CircleShape : s.type === 'arrow' ? ArrowShape : TriangleShape
        return (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: s.x, top: s.y }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: s.delay + 2, duration: 0.6 }}
          >
            <motion.div
              animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Component color={s.color} size={s.size} />
            </motion.div>
          </motion.div>
        )
      })}
    </div>
  )
}

function TriangleShape({ color, size }: { color: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={color}>
      <polygon points="12,2 22,22 2,22" />
    </svg>
  )
}

function CircleShape({ color, size }: { color: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={color}>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

function ArrowShape({ color, size }: { color: string; size: number }) {
  return (
    <svg width={size * 2} height={size} viewBox="0 0 40 20" className={color} fill="none" strokeWidth="2">
      <path d="M2 10h34M30 3l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
