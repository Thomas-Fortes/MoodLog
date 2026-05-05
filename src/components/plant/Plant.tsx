import { motion, AnimatePresence } from 'framer-motion'
import { PlantSVG } from './PlantSVG'
import { STAGE_LABELS, DORMANCY_MESSAGES } from '../../lib/milestones'
import type { Plant as PlantType } from '../../types'

const spring = { type: 'spring', stiffness: 300, damping: 20 }

interface PlantProps {
  plant: PlantType
  size?: number
  showLabel?: boolean
  animate?: boolean
  onClick?: () => void
}

export function Plant({
  plant,
  size = 240,
  showLabel = true,
  animate = true,
  onClick,
}: PlantProps) {
  const dormancyMsg = DORMANCY_MESSAGES[Math.floor(Math.random() * DORMANCY_MESSAGES.length)]

  return (
    <div className="flex flex-col items-center gap-3" onClick={onClick}>
      <motion.div
        animate={
          animate && !plant.is_dormant
            ? { y: [0, -6, 0] }
            : {}
        }
        transition={
          animate
            ? { duration: 4, repeat: Infinity, ease: 'easeInOut' }
            : {}
        }
        className={onClick ? 'cursor-pointer' : undefined}
        whileHover={onClick ? { scale: 1.04 } : undefined}
        whileTap={onClick ? { scale: 0.97 } : undefined}
      >
        <PlantSVG
          species={plant.species}
          stage={plant.stage}
          isDormant={plant.is_dormant}
          size={size}
        />
      </motion.div>

      {showLabel && (
        <div className="flex flex-col items-center gap-1">
          <motion.span
            key={plant.stage}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-nunito font-bold text-sage text-sm uppercase tracking-wider"
          >
            {STAGE_LABELS[plant.stage]}
          </motion.span>

          {plant.is_dormant && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-lora italic text-muted text-sm"
            >
              {dormancyMsg}
            </motion.p>
          )}
        </div>
      )}
    </div>
  )
}

/* Celebration pulse — plays when a new point is awarded */
export function PlantCelebration({ plant, show }: { plant: PlantType; show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: [1, 1.06, 1], opacity: [0, 1, 1] }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={spring}
          className="relative"
        >
          <PlantSVG species={plant.species} stage={plant.stage} size={260} />
          {/* pulse ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-sage opacity-0"
            animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
            transition={{ duration: 0.8, repeat: 2 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
