import { motion } from 'framer-motion'
import { PlantSVG } from '../plant/PlantSVG'
import { STAGE_LABELS } from '../../lib/milestones'
import { MOOD_EMOJI } from '../../lib/plantData'
import type { FriendWithPlant } from '../../types'

interface FriendPlantProps {
  friend: FriendWithPlant
  onWater: () => void
}

export function FriendPlantCard({ friend, onWater }: FriendPlantProps) {
  const { profile, plant, todayMood, wateredToday } = friend
  const stage = plant?.stage ?? 0
  const species = plant?.species ?? 'monstera'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="card flex flex-col items-center gap-3 relative"
    >
      {/* mood badge */}
      {todayMood && (
        <div className="absolute top-3 right-3 flex flex-col items-end gap-1">
          <span className="text-lg">{MOOD_EMOJI[todayMood.mood]}</span>
          {todayMood.mood_caption && (
            <span
              className="text-xs font-nunito rounded-full px-2 py-0.5 text-white max-w-[100px] text-right leading-tight"
              style={{ backgroundColor: '#7C5CBF' }}
            >
              {todayMood.mood_caption}
            </span>
          )}
        </div>
      )}

      {/* plant */}
      <PlantSVG
        species={species}
        stage={stage}
        isDormant={plant?.is_dormant}
        size={120}
      />

      {/* name & stage */}
      <div className="text-center">
        <p className="font-nunito font-bold text-ink text-sm">{profile.name}</p>
        <p className="font-nunito text-xs text-muted">{STAGE_LABELS[stage]}</p>
      </div>

      {/* water button */}
      {!plant?.is_dormant && (
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onWater}
          disabled={wateredToday}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-nunito font-bold transition-all ${
            wateredToday
              ? 'bg-sage-light text-sage cursor-default'
              : 'bg-white border-2 border-stone-200 text-muted hover:border-sage hover:text-sage'
          }`}
        >
          {wateredToday ? (
            <>💧 Arrosé·e</>
          ) : (
            <>
              <WateringIcon />
              Arroser
            </>
          )}
        </motion.button>
      )}

      {plant?.is_dormant && (
        <p className="text-xs font-lora italic text-muted text-center">en pause 🌫</p>
      )}
    </motion.div>
  )
}

function WateringIcon() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
      <path d="M8 12c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4" />
      <path d="M12 8V6M12 18v-2M6 12H4M20 12h-2" />
    </svg>
  )
}
