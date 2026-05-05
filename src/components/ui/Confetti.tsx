import { motion, AnimatePresence } from 'framer-motion'

const COLORS = ['#4CAF82', '#FF7B6B', '#7C5CBF', '#FBBF24', '#E8F5EE', '#FED7D7']

interface ConfettiProps {
  active: boolean
  count?: number
}

export function Confetti({ active, count = 40 }: ConfettiProps) {
  if (!active) return null

  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: -10,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    size: Math.random() * 10 + 6,
    vx: (Math.random() - 0.5) * 4,
    vy: Math.random() * 3 + 2,
    rotation: Math.random() * 360,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
            }}
            initial={{ y: '-10vh', x: `${p.x}vw`, opacity: 1, rotate: 0 }}
            animate={{
              y: '110vh',
              x: `${p.x + p.vx * 30}vw`,
              opacity: [1, 1, 0],
              rotate: p.rotation + 360,
            }}
            transition={{
              duration: Math.random() * 1.5 + 1.5,
              delay: Math.random() * 0.5,
              ease: 'easeIn',
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}

interface PetalConfettiProps {
  active: boolean
}

export function PetalConfetti({ active }: PetalConfettiProps) {
  const petals = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: i % 2 === 0 ? '#FF7B6B' : '#4CAF82',
    size: Math.random() * 14 + 8,
    delay: Math.random() * 1.5,
  }))

  if (!active) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full opacity-80"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size * 0.6,
            backgroundColor: p.color,
            borderRadius: '50% 0 50% 0',
          }}
          initial={{ y: '-5vh', rotate: 0, opacity: 0.8 }}
          animate={{
            y: '105vh',
            x: [0, 20, -15, 10, 0],
            rotate: [0, 45, -30, 60, 90],
            opacity: [0.8, 0.8, 0.4, 0],
          }}
          transition={{
            duration: Math.random() * 2 + 2,
            delay: p.delay,
            ease: 'easeIn',
          }}
        />
      ))}
    </div>
  )
}
