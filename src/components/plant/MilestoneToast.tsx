import { motion, AnimatePresence } from 'framer-motion'
import { MILESTONES } from '../../lib/milestones'
import type { MilestoneType } from '../../types'
import { PetalConfetti } from '../ui/Confetti'

interface MilestoneToastProps {
  milestoneType: MilestoneType | null
  onClose: () => void
}

export function MilestoneToast({ milestoneType, onClose }: MilestoneToastProps) {
  const milestone = milestoneType
    ? MILESTONES.find((m) => m.type === milestoneType)
    : null

  return (
    <>
      <PetalConfetti active={!!milestone} />
      <AnimatePresence>
        {milestone && (
          <motion.div
            initial={{ y: 80, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 80, opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 350, damping: 22 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50"
          >
            <div
              className="card flex flex-col items-center gap-3 px-8 py-6 text-center max-w-xs mx-auto"
              style={{ boxShadow: '0 16px 48px rgba(76,175,130,0.25)' }}
            >
              <span className="text-5xl">{milestone.badge}</span>
              <div>
                <p className="font-nunito font-extrabold text-ink text-lg">{milestone.label} !</p>
                <p className="font-lora italic text-muted text-sm mt-1">{milestone.description}</p>
              </div>
              <button
                onClick={onClose}
                className="btn-primary px-5 py-2 text-sm mt-1"
              >
                Super !
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
